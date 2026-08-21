# Medical Cost Prediction App

This is a full-stack application that provides an AI-driven analysis for estimating annual medical expenses based on various health, lifestyle, and demographic metrics.

It features a premium, responsive React frontend (using Vite) and a powerful FastAPI backend (with SQLite and SQLAlchemy) to save prediction records.

## Project Structure

- **`frontend/`**: The React/Vite application. It handles the UI and dynamic form submissions.
- **`backend/`**: The FastAPI application. It exposes the `/predict` endpoint, validates data using Pydantic, and saves the history to a SQLite database (`medical_cost.db`) via SQLAlchemy and Alembic.

## Prerequisites

Make sure you have the following installed:
- [Node.js & npm](https://nodejs.org/) (for the frontend)
- [Python 3.10+](https://www.python.org/) (for the backend)
- [Poetry](https://python-poetry.org/) (Optional but recommended for the backend, or just use `pip`)

## Getting Started

### The Easy Way (One-click Run)

If you are on Linux or macOS, you can run both servers simultaneously using the provided startup script:

```bash
# Make the script executable (only needed once)
chmod +x start.sh

# Run the app
./start.sh
```
*Note: Press `Ctrl+C` to cleanly stop both servers.*

Once running, open your browser to [http://localhost:5173](http://localhost:5173).

---

### The Manual Way (Running separately)

If you prefer to run the components independently, follow these steps:

#### 1. Start the Backend API

**Using Pip:**
```bash
cd backend
# Create and activate a virtual environment (optional but recommended)
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn main:app --reload --port 8000
```

**Using Poetry:**
```bash
cd backend
poetry install
poetry run uvicorn main:app --reload --port 8000
```

*The API will be available at `http://localhost:8000`.*

#### 2. Start the Frontend App

Open a new terminal window:

```bash
cd frontend

# Install Node dependencies (only needed once)
npm install

# Start the development server
npm run dev
```

*The UI will be available at `http://localhost:5173`.*

## Available Features

- **Dynamic Data Entry**: Submit age, BMI, smoking status, and 16 other health metrics.
- **Premium Glassmorphism UI**: Beautiful, fully responsive design with hover states and micro-animations.
- **Cost Prediction**: Retrieves estimated costs from the API in real-time.
- **Data Persistence**: Automatically stores every prediction request along with the calculated cost in a local SQLite database using SQLAlchemy ORM.
- **AI Insurance Recommendations**: Leverages Google's Gemini AI to analyze predicted costs and patient profiles to provide tailored health insurance and financial strategies.

## Tech Stack
- **Frontend**: React, Vite, Vanilla CSS, `react-markdown`
- **Backend**: Python, FastAPI, Uvicorn, Pydantic, `python-dotenv`
- **Database**: SQLite, SQLAlchemy, Alembic
- **AI & Machine Learning**: `google-generativeai` (Gemini API), `joblib`, `pandas`, `scikit-learn` (ML modeling & inference)
- **Code Quality**: Black, Bandit
