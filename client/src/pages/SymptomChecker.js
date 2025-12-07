import React, { useState } from 'react';
import { 
  Search, 
  ChevronRight, 
  AlertCircle,
  CheckCircle,
  AlertTriangle,
  Info,
  Sparkles,
  User,
  Calendar,
  Clock,
  Stethoscope
} from 'lucide-react';
import './SymptomChecker.css';

const bodyParts = [
  { id: 'head', name: 'Head', symptoms: ['Headache', 'Dizziness', 'Migraine', 'Scalp pain'] },
  { id: 'eyes', name: 'Eyes', symptoms: ['Blurred vision', 'Eye pain', 'Redness', 'Watery eyes'] },
  { id: 'ears', name: 'Ears', symptoms: ['Ear pain', 'Hearing loss', 'Ringing', 'Discharge'] },
  { id: 'nose', name: 'Nose', symptoms: ['Runny nose', 'Congestion', 'Sneezing', 'Nosebleeds'] },
  { id: 'throat', name: 'Throat', symptoms: ['Sore throat', 'Difficulty swallowing', 'Hoarseness'] },
  { id: 'chest', name: 'Chest', symptoms: ['Chest pain', 'Shortness of breath', 'Cough', 'Palpitations'] },
  { id: 'abdomen', name: 'Abdomen', symptoms: ['Stomach pain', 'Nausea', 'Bloating', 'Diarrhea'] },
  { id: 'back', name: 'Back', symptoms: ['Lower back pain', 'Upper back pain', 'Spine stiffness'] },
  { id: 'skin', name: 'Skin', symptoms: ['Rash', 'Itching', 'Dryness', 'Discoloration'] },
  { id: 'joints', name: 'Joints', symptoms: ['Joint pain', 'Swelling', 'Stiffness', 'Limited mobility'] },
];

const sampleDiagnosis = {
  symptoms: ['Headache', 'Fever', 'Fatigue', 'Body aches'],
  possibleConditions: [
    {
      name: 'Viral Infection (Flu)',
      probability: 78,
      severity: 'mild',
      description: 'Common viral infection affecting the respiratory system.',
      symptoms: ['Fever', 'Headache', 'Body aches', 'Fatigue', 'Cough'],
      recommendations: ['Rest and hydration', 'Over-the-counter pain relievers', 'Monitor symptoms']
    },
    {
      name: 'Common Cold',
      probability: 65,
      severity: 'mild',
      description: 'Upper respiratory viral infection.',
      symptoms: ['Runny nose', 'Sneezing', 'Mild headache', 'Sore throat'],
      recommendations: ['Rest', 'Warm fluids', 'Decongestants if needed']
    },
    {
      name: 'COVID-19',
      probability: 35,
      severity: 'moderate',
      description: 'Coronavirus disease. Consider getting tested.',
      symptoms: ['Fever', 'Cough', 'Fatigue', 'Loss of taste/smell'],
      recommendations: ['Get tested', 'Isolate', 'Monitor oxygen levels']
    }
  ],
  urgencyLevel: 'low',
  aiRecommendation: 'Based on your symptoms, this appears to be a viral infection. Rest and home care should help. However, seek immediate medical attention if you experience difficulty breathing, persistent chest pain, or fever above 103°F.'
};

function SymptomChecker() {
  const [step, setStep] = useState(1);
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [duration, setDuration] = useState('');
  const [severity, setSeverity] = useState('');
  const [showResults, setShowResults] = useState(false);

  const allSymptoms = bodyParts.flatMap(part => 
    part.symptoms.map(s => ({ name: s, bodyPart: part.name }))
  );

  const filteredSymptoms = allSymptoms.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleSymptom = (symptom) => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(prev => prev.filter(s => s !== symptom));
    } else {
      setSelectedSymptoms(prev => [...prev, symptom]);
    }
  };

  const handleAnalyze = () => {
    setShowResults(true);
  };

  if (showResults) {
    return (
      <div className="symptom-checker">
        <div className="page-header">
          <h1>AI Diagnosis Results</h1>
          <p>Based on your reported symptoms</p>
        </div>

        {/* Selected Symptoms */}
        <div className="selected-symptoms-card">
          <h3>Your Symptoms</h3>
          <div className="symptoms-tags">
            {sampleDiagnosis.symptoms.map((s, i) => (
              <span key={i} className="symptom-tag">{s}</span>
            ))}
          </div>
          <div className="symptom-meta">
            <span><Clock size={14} /> Duration: 2-3 days</span>
            <span><AlertCircle size={14} /> Severity: Moderate</span>
          </div>
        </div>

        {/* Urgency Level */}
        <div className={`urgency-card ${sampleDiagnosis.urgencyLevel}`}>
          <div className="urgency-icon">
            {sampleDiagnosis.urgencyLevel === 'low' && <CheckCircle size={28} />}
            {sampleDiagnosis.urgencyLevel === 'medium' && <AlertTriangle size={28} />}
            {sampleDiagnosis.urgencyLevel === 'high' && <AlertCircle size={28} />}
          </div>
          <div className="urgency-content">
            <h3>Urgency Level: Low</h3>
            <p>Home care and monitoring recommended. No immediate medical attention required.</p>
          </div>
        </div>

        {/* Possible Conditions */}
        <div className="conditions-section">
          <h3>Possible Conditions</h3>
          <div className="conditions-list">
            {sampleDiagnosis.possibleConditions.map((condition, index) => (
              <div key={index} className="condition-card">
                <div className="condition-header">
                  <div className="condition-info">
                    <h4>{condition.name}</h4>
                    <span className={`severity-badge ${condition.severity}`}>
                      {condition.severity} severity
                    </span>
                  </div>
                  <div className="probability">
                    <div className="probability-bar">
                      <div 
                        className="probability-fill" 
                        style={{ width: `${condition.probability}%` }}
                      />
                    </div>
                    <span>{condition.probability}% match</span>
                  </div>
                </div>
                <p className="condition-desc">{condition.description}</p>
                <div className="condition-symptoms">
                  <strong>Common symptoms:</strong>
                  <span>{condition.symptoms.join(', ')}</span>
                </div>
                <div className="condition-recommendations">
                  <strong>Recommendations:</strong>
                  <ul>
                    {condition.recommendations.map((rec, i) => (
                      <li key={i}>{rec}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Recommendation */}
        <div className="ai-recommendation">
          <div className="ai-header">
            <Sparkles size={24} />
            <h3>AI Recommendation</h3>
          </div>
          <p>{sampleDiagnosis.aiRecommendation}</p>
          <div className="recommendation-actions">
            <button className="btn btn-primary">
              <Stethoscope size={18} />
              Consult AI Doctor
            </button>
            <button className="btn btn-secondary" onClick={() => setShowResults(false)}>
              Check Again
            </button>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="disclaimer">
          <Info size={18} />
          <p>
            This is an AI-based assessment and not a medical diagnosis. 
            Always consult with a healthcare professional for accurate diagnosis and treatment.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="symptom-checker">
      <div className="page-header">
        <h1>AI Symptom Checker</h1>
        <p>Describe your symptoms and get instant AI-powered health insights</p>
      </div>

      {/* Progress Steps */}
      <div className="progress-steps">
        <div className={`step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
          <span className="step-number">1</span>
          <span className="step-label">Select Symptoms</span>
        </div>
        <div className="step-line" />
        <div className={`step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
          <span className="step-number">2</span>
          <span className="step-label">Add Details</span>
        </div>
        <div className="step-line" />
        <div className={`step ${step >= 3 ? 'active' : ''}`}>
          <span className="step-number">3</span>
          <span className="step-label">Get Results</span>
        </div>
      </div>

      {step === 1 && (
        <div className="step-content">
          {/* Search */}
          <div className="symptom-search">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search symptoms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Selected Symptoms */}
          {selectedSymptoms.length > 0 && (
            <div className="selected-symptoms">
              <h3>Selected Symptoms ({selectedSymptoms.length})</h3>
              <div className="symptoms-tags">
                {selectedSymptoms.map((s, i) => (
                  <span 
                    key={i} 
                    className="symptom-tag active"
                    onClick={() => toggleSymptom(s)}
                  >
                    {s} ×
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Body Parts */}
          {searchTerm ? (
            <div className="search-results">
              <h3>Search Results</h3>
              <div className="symptoms-grid">
                {filteredSymptoms.map((s, i) => (
                  <button
                    key={i}
                    className={`symptom-btn ${selectedSymptoms.includes(s.name) ? 'selected' : ''}`}
                    onClick={() => toggleSymptom(s.name)}
                  >
                    {s.name}
                    <span className="body-part">{s.bodyPart}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="body-parts-grid">
              {bodyParts.map((part) => (
                <div key={part.id} className="body-part-card">
                  <h4>{part.name}</h4>
                  <div className="symptoms-list">
                    {part.symptoms.map((s, i) => (
                      <button
                        key={i}
                        className={`symptom-btn ${selectedSymptoms.includes(s) ? 'selected' : ''}`}
                        onClick={() => toggleSymptom(s)}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          <button 
            className="btn btn-primary continue-btn"
            onClick={() => setStep(2)}
            disabled={selectedSymptoms.length === 0}
          >
            Continue
            <ChevronRight size={20} />
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="step-content">
          <div className="details-form">
            <div className="form-group">
              <label>How long have you had these symptoms?</label>
              <div className="duration-options">
                {['Less than 24 hours', '1-3 days', '4-7 days', 'More than a week'].map((d) => (
                  <button
                    key={d}
                    className={`option-btn ${duration === d ? 'selected' : ''}`}
                    onClick={() => setDuration(d)}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>How severe are your symptoms?</label>
              <div className="severity-options">
                {['Mild', 'Moderate', 'Severe'].map((s) => (
                  <button
                    key={s}
                    className={`option-btn ${severity === s ? 'selected' : ''}`}
                    onClick={() => setSeverity(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Additional Information (Optional)</label>
              <textarea 
                placeholder="Any other details about your symptoms, recent activities, or medical history..."
                rows={4}
              />
            </div>
          </div>

          <div className="step-actions">
            <button className="btn btn-secondary" onClick={() => setStep(1)}>
              Back
            </button>
            <button className="btn btn-primary" onClick={handleAnalyze}>
              <Sparkles size={18} />
              Analyze Symptoms
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default SymptomChecker;

