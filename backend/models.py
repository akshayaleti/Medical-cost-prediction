from sqlalchemy import Column, Integer, String, Float
from database import Base


class PredictionRecord(Base):
    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True, index=True)
    age = Column(Integer)
    gender = Column(String)
    bmi = Column(Float)
    smoker = Column(String)
    diabetes = Column(Integer)
    hypertension = Column(Integer)
    heart_disease = Column(Integer)
    asthma = Column(Integer)
    physical_activity_level = Column(String)
    daily_steps = Column(Integer)
    sleep_hours = Column(Float)
    stress_level = Column(Integer)
    doctor_visits_per_year = Column(Integer)
    hospital_admissions = Column(Integer)
    medication_count = Column(Integer)
    insurance_type = Column(String)
    insurance_coverage_pct = Column(Float)
    city_type = Column(String)
    previous_year_cost = Column(Float)

    annual_medical_cost = Column(Float)  # The predicted cost
