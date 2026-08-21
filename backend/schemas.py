from pydantic import BaseModel


class PredictionRequest(BaseModel):
    age: int
    gender: str
    bmi: float
    smoker: str
    diabetes: int
    hypertension: int
    heart_disease: int
    asthma: int
    physical_activity_level: str
    daily_steps: int
    sleep_hours: float
    stress_level: int
    doctor_visits_per_year: int
    hospital_admissions: int
    medication_count: int
    insurance_type: str
    insurance_coverage_pct: float
    city_type: str
    previous_year_cost: float


class PredictionResponse(BaseModel):
    annual_medical_cost: float


class RecommendationResponse(BaseModel):
    recommendations: str


class RecommendationRequest(PredictionRequest):
    predicted_cost: float
