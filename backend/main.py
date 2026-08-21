from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
import os
import joblib
import pandas as pd
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

from database import engine, get_db
import models
import schemas

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Medical Cost Prediction API")

# Load the ML model
MODEL_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), "medical_cost_model.joblib")
model = joblib.load(MODEL_PATH)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/predict", response_model=schemas.PredictionResponse)
def predict_cost(request: schemas.PredictionRequest, db: Session = Depends(get_db)):
    # Convert request data to DataFrame for the model
    input_data = pd.DataFrame([request.model_dump()])
    
    # Make prediction using the loaded model
    prediction = float(model.predict(input_data)[0])

    # Save to database
    db_record = models.PredictionRecord(
        **request.model_dump(), annual_medical_cost=prediction
    )
    db.add(db_record)
    db.commit()
    db.refresh(db_record)

    return schemas.PredictionResponse(annual_medical_cost=prediction)


@app.post("/recommendations", response_model=schemas.RecommendationResponse)
def get_recommendations(request: schemas.RecommendationRequest):
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        raise HTTPException(status_code=500, detail="GEMINI_API_KEY not found in .env")

    genai.configure(api_key=api_key)
    
    # Initialize the model
    try:
        model = genai.GenerativeModel('gemini-3.1-flash-lite')
        
        system_prompt = """
            You are an expert US health insurance and financial advisor.

    Given a patient's profile and predicted annual medical cost:

    * **Search the web for currently available US health insurance plans** that fit their state, age, healthcare needs, and budget.
    * Prefer official insurer, Healthcare.gov, Medicare.gov, and other reliable sources.
    * Compare plans by **premium, deductible, out-of-pocket maximum, coverage, network, copays/coinsurance, and major exclusions**.
    * Recommend the **3–5 best plans**, prioritizing total expected annual cost and financial protection rather than the cheapest premium.
    * Consider **ACA Marketplace plans, employer insurance, Medicare/Medicaid, HSA-eligible plans, and supplemental/super plans** when applicable.
    * Never invent prices or benefits. If pricing depends on location or personal details, state that clearly.
    * Give concise, actionable recommendations with the **plan name, estimated cost, coverage, why it fits, and source**.
    * End with the best **financial strategy** for the patient's projected medical expenses.

    Return only a simple Markdown list with 3–5 recommendations.

        """
        
        patient_data_str = "\n".join([f"- {k}: {v}" for k, v in request.model_dump().items()])
        
        prompt = f"{system_prompt}\n\nPatient Data:\n{patient_data_str}"
        
        response = model.generate_content(prompt)
        
        return schemas.RecommendationResponse(recommendations=response.text)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# Mount static files (the built frontend assets)
static_path = os.path.join(os.path.dirname(__file__), "static")
if os.path.exists(static_path):
    app.mount("/assets", StaticFiles(directory=os.path.join(static_path, "assets")), name="assets")

    # Serve the main index.html for all other non-API routes
    @app.get("/{full_path:path}")
    async def serve_frontend(full_path: str):
        if full_path.startswith("predict") or full_path.startswith("recommendations") or full_path.startswith("docs") or full_path.startswith("openapi.json"):
            return {"detail": "Not Found"}
        index_file = os.path.join(static_path, "index.html")
        if os.path.exists(index_file):
            return FileResponse(index_file)
        return {"message": "Frontend not built or static directory missing"}
else:
    @app.get("/")
    def read_root():
        return {"message": "Welcome to Medical Cost Prediction API (Frontend not built)"}
