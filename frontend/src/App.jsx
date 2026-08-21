import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

function App() {
  const [formData, setFormData] = useState({
    age: 30,
    gender: 'Male',
    bmi: 25.0,
    smoker: 'No',
    diabetes: 0,
    hypertension: 0,
    heart_disease: 0,
    asthma: 0,
    physical_activity_level: 'Medium',
    daily_steps: 8000,
    sleep_hours: 7.5,
    stress_level: 5,
    doctor_visits_per_year: 2,
    hospital_admissions: 0,
    medication_count: 1,
    insurance_type: 'Private',
    insurance_coverage_pct: 80,
    city_type: 'Urban',
    previous_year_cost: 1200.5
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [aiRecommendations, setAiRecommendations] = useState("");
  const [loadingAi, setLoadingAi] = useState(false);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    let parsedValue = value;
    
    if (type === 'number' || ['diabetes', 'hypertension', 'heart_disease', 'asthma'].includes(name)) {
      parsedValue = value === '' ? '' : Number(value);
    }
    
    setFormData(prev => ({ ...prev, [name]: parsedValue }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAiRecommendations("");
    try {
      const response = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (response.ok) {
        setPrediction(data.annual_medical_cost);
      } else {
        console.error('Prediction failed', data);
        alert('Prediction failed. Please check console for details.');
      }
    } catch (error) {
      console.error('Error submitting form', error);
      alert('Network error. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  const handleAskAi = async () => {
    setLoadingAi(true);
    try {
      const response = await fetch('http://localhost:8000/recommendations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, predicted_cost: prediction })
      });
      const data = await response.json();
      if (response.ok) {
        setAiRecommendations(data.recommendations);
      } else {
        console.error('AI failed', data);
        alert('Failed to get AI recommendations.');
      }
    } catch (error) {
      console.error('Error fetching AI recommendations', error);
      alert('Network error.');
    } finally {
      setLoadingAi(false);
    }
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-brand">MedicalAI</div>
      </nav>

      <main className="main-content">
        <h1 className="hero-title">Predictive Cost Analysis</h1>
        <p className="hero-subtitle">
          MedicalAI is a predictive platform for healthcare providers
          digitising, standardising, and enforcing cost-critical processes.
        </p>

        <div className="app-container">
          <div className="form-section">
        <form className="form-sections-container" onSubmit={handleSubmit}>
          
          <div className="form-category">
            <h3>Demographics</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Age</label>
                <input type="number" name="age" value={formData.age} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Gender</label>
                <select name="gender" value={formData.gender} onChange={handleChange}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <div className="form-group">
                <label>City Type</label>
                <select name="city_type" value={formData.city_type} onChange={handleChange}>
                  <option value="Urban">Urban</option>
                  <option value="Semi-Urban">Semi-Urban</option>
                  <option value="Rural">Rural</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-category">
            <h3>Lifestyle</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>BMI</label>
                <input type="number" step="0.1" name="bmi" value={formData.bmi} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Smoker</label>
                <select name="smoker" value={formData.smoker} onChange={handleChange}>
                  <option value="Yes">Yes</option>
                  <option value="No">No</option>
                </select>
              </div>
              <div className="form-group">
                <label>Physical Activity</label>
                <select name="physical_activity_level" value={formData.physical_activity_level} onChange={handleChange}>
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
              <div className="form-group">
                <label>Daily Steps</label>
                <input type="number" name="daily_steps" value={formData.daily_steps} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Sleep Hours</label>
                <input type="number" step="0.1" name="sleep_hours" value={formData.sleep_hours} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Stress Level (1-10)</label>
                <input type="number" min="1" max="10" name="stress_level" value={formData.stress_level} onChange={handleChange} />
              </div>
            </div>
          </div>

          <div className="form-category">
            <h3>Health Conditions</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Diabetes</label>
                <select name="diabetes" value={formData.diabetes} onChange={handleChange}>
                  <option value={1}>Yes</option>
                  <option value={0}>No</option>
                </select>
              </div>
              <div className="form-group">
                <label>Hypertension</label>
                <select name="hypertension" value={formData.hypertension} onChange={handleChange}>
                  <option value={1}>Yes</option>
                  <option value={0}>No</option>
                </select>
              </div>
              <div className="form-group">
                <label>Heart Disease</label>
                <select name="heart_disease" value={formData.heart_disease} onChange={handleChange}>
                  <option value={1}>Yes</option>
                  <option value={0}>No</option>
                </select>
              </div>
              <div className="form-group">
                <label>Asthma</label>
                <select name="asthma" value={formData.asthma} onChange={handleChange}>
                  <option value={1}>Yes</option>
                  <option value={0}>No</option>
                </select>
              </div>
            </div>
          </div>

          <div className="form-category">
            <h3>Healthcare Utilization</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Doctor Visits/Year</label>
                <input type="number" name="doctor_visits_per_year" value={formData.doctor_visits_per_year} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Hospital Admissions</label>
                <input type="number" name="hospital_admissions" value={formData.hospital_admissions} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Medication Count</label>
                <input type="number" name="medication_count" value={formData.medication_count} onChange={handleChange} />
              </div>
            </div>
          </div>

          <div className="form-category">
            <h3>Financial & Insurance</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Insurance Type</label>
                <select name="insurance_type" value={formData.insurance_type} onChange={handleChange}>
                  <option value="Private">Private</option>
                  <option value="Government">Government</option>
                  <option value="None">None</option>
                </select>
              </div>
              <div className="form-group">
                <label>Coverage %</label>
                <input type="number" name="insurance_coverage_pct" value={formData.insurance_coverage_pct} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Previous Year Cost</label>
                <input type="number" step="0.01" name="previous_year_cost" value={formData.previous_year_cost} onChange={handleChange} />
              </div>
            </div>
          </div>

          <div className="submit-container">
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Predicting...' : 'Predict Cost'}
            </button>
          </div>
        </form>
      </div>

      <div className="results-section">
        {prediction !== null ? (
          <div className="prediction-card">
            <div className="prediction-title">Estimated Annual Cost</div>
            <div className="prediction-value">
              ${prediction.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            {!aiRecommendations && (
              <button 
                onClick={handleAskAi} 
                className="demo-btn" 
                style={{ marginTop: '2rem' }}
                disabled={loadingAi}
              >
                {loadingAi ? 'Asking AI...' : 'Ask AI for Recommendations'}
              </button>
            )}
            {aiRecommendations && (
              <div className="ai-recommendations">
                <h4>AI Recommendations</h4>
                <div className="ai-text">
                  <ReactMarkdown>{aiRecommendations}</ReactMarkdown>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="prediction-card">
            <div className="prediction-title" style={{ color: 'var(--text-secondary)' }}>
              Fill out the form to get a prediction
            </div>
          </div>
        )}
      </div>
    </div>
  </main>
</>
  );
}

export default App;
