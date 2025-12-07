import React, { useState } from 'react';
import { FlaskConical, Plus, X, AlertTriangle, CheckCircle, Info, Search, Pill } from 'lucide-react';
import './DrugInteraction.css';

const commonDrugs = ['Metformin', 'Lisinopril', 'Amlodipine', 'Aspirin', 'Atorvastatin', 'Omeprazole', 'Ibuprofen', 'Acetaminophen'];

const sampleInteractions = [
  { drug1: 'Aspirin', drug2: 'Ibuprofen', severity: 'moderate', description: 'Taking these together may increase the risk of gastrointestinal bleeding.' },
  { drug1: 'Metformin', drug2: 'Alcohol', severity: 'major', description: 'Alcohol can increase the risk of lactic acidosis when combined with metformin.' },
];

function DrugInteraction() {
  const [drugs, setDrugs] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [showResults, setShowResults] = useState(false);

  const addDrug = (drug) => {
    if (drug && !drugs.includes(drug)) {
      setDrugs([...drugs, drug]);
      setInputValue('');
    }
  };

  const removeDrug = (drug) => {
    setDrugs(drugs.filter(d => d !== drug));
  };

  const checkInteractions = () => {
    setShowResults(true);
  };

  return (
    <div className="drug-interaction">
      <div className="page-header">
        <h1>Drug Interaction Checker</h1>
        <p>Check for potential interactions between your medications</p>
      </div>

      <div className="checker-card">
        <div className="input-section">
          <h3>Enter your medications</h3>
          <div className="drug-input">
            <Search size={20} />
            <input
              type="text"
              placeholder="Type medication name..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addDrug(inputValue)}
            />
            <button className="add-btn" onClick={() => addDrug(inputValue)}>
              <Plus size={20} />
            </button>
          </div>

          <div className="quick-add">
            <span>Quick add:</span>
            {commonDrugs.filter(d => !drugs.includes(d)).slice(0, 5).map((drug) => (
              <button key={drug} onClick={() => addDrug(drug)}>{drug}</button>
            ))}
          </div>

          {drugs.length > 0 && (
            <div className="selected-drugs">
              {drugs.map((drug) => (
                <span key={drug} className="drug-tag">
                  <Pill size={14} />
                  {drug}
                  <button onClick={() => removeDrug(drug)}><X size={14} /></button>
                </span>
              ))}
            </div>
          )}

          {drugs.length >= 2 && (
            <button className="btn btn-primary check-btn" onClick={checkInteractions}>
              <FlaskConical size={18} />
              Check Interactions
            </button>
          )}
        </div>

        {showResults && (
          <div className="results-section">
            <h3>Interaction Results</h3>
            
            <div className="interaction-card moderate">
              <div className="interaction-header">
                <AlertTriangle size={20} />
                <span className="severity">Moderate Interaction</span>
              </div>
              <div className="interaction-drugs">
                <span className="drug">Aspirin</span>
                <span className="plus">+</span>
                <span className="drug">Ibuprofen</span>
              </div>
              <p>Taking these together may increase the risk of gastrointestinal bleeding. Consider using alternative pain relief options.</p>
              <div className="recommendation">
                <strong>Recommendation:</strong> Avoid taking together. Consult your doctor for alternatives.
              </div>
            </div>

            <div className="interaction-card safe">
              <div className="interaction-header">
                <CheckCircle size={20} />
                <span className="severity">No Known Interaction</span>
              </div>
              <div className="interaction-drugs">
                <span className="drug">Metformin</span>
                <span className="plus">+</span>
                <span className="drug">Lisinopril</span>
              </div>
              <p>No significant interactions found. These medications can generally be taken together safely.</p>
            </div>

            <div className="disclaimer">
              <Info size={18} />
              <p>This tool provides general information only. Always consult your healthcare provider or pharmacist for personalized advice.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DrugInteraction;

