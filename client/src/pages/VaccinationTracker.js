import React from 'react';
import { Syringe, Calendar, CheckCircle, Clock, AlertCircle, Plus, Download, Bell } from 'lucide-react';
import './VaccinationTracker.css';

const vaccinations = [
  { id: 1, name: 'COVID-19 Booster', date: '2024-10-15', status: 'completed', nextDue: null },
  { id: 2, name: 'Flu Shot', date: '2024-09-20', status: 'completed', nextDue: '2025-09' },
  { id: 3, name: 'Tetanus (Tdap)', date: '2020-05-10', status: 'completed', nextDue: '2030-05' },
  { id: 4, name: 'Hepatitis B (Dose 3)', date: null, status: 'upcoming', nextDue: '2025-01-15' },
  { id: 5, name: 'Shingles Vaccine', date: null, status: 'recommended', nextDue: null },
];

const familyMembers = [
  { id: 1, name: 'John (You)', avatar: '👨', vaccines: 12, pending: 1 },
  { id: 2, name: 'Jane (Spouse)', avatar: '👩', vaccines: 10, pending: 2 },
  { id: 3, name: 'Alex (Child)', avatar: '👦', vaccines: 8, pending: 3 },
];

function VaccinationTracker() {
  return (
    <div className="vaccination-tracker">
      <div className="page-header">
        <div>
          <h1>Vaccination Tracker</h1>
          <p>Keep track of your immunizations and upcoming vaccines</p>
        </div>
        <div className="header-actions">
          <button 
            className="btn btn-secondary"
            onClick={() => {
              alert('Exporting vaccination records...\n\nYour records will be downloaded as a PDF file.');
            }}
          >
            <Download size={18} />
            Export Records
          </button>
          <button 
            className="btn btn-primary"
            onClick={() => {
              const name = prompt('Enter vaccine name:');
              const date = prompt('Enter date (DD/MM/YYYY):');
              if (name && date) {
                alert(`Vaccine added:\n${name}\nDate: ${date}\n\nRecord saved successfully!`);
              }
            }}
          >
            <Plus size={18} />
            Add Vaccine
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="vaccine-stats">
        <div className="stat-card">
          <div className="stat-icon completed">
            <CheckCircle size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">12</span>
            <span className="stat-label">Completed</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon upcoming">
            <Clock size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">2</span>
            <span className="stat-label">Upcoming</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon recommended">
            <Bell size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">3</span>
            <span className="stat-label">Recommended</span>
          </div>
        </div>
      </div>

      {/* Family Members */}
      <div className="family-section">
        <h2>Family Members</h2>
        <div className="family-grid">
          {familyMembers.map((member) => (
            <div key={member.id} className="family-card">
              <span className="member-avatar">{member.avatar}</span>
              <div className="member-info">
                <h4>{member.name}</h4>
                <p>{member.vaccines} vaccines • {member.pending} pending</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Vaccination List */}
      <div className="vaccines-section">
        <h2>Vaccination History</h2>
        <div className="vaccines-list">
          {vaccinations.map((vaccine) => (
            <div key={vaccine.id} className={`vaccine-card ${vaccine.status}`}>
              <div className="vaccine-icon">
                <Syringe size={20} />
              </div>
              <div className="vaccine-info">
                <h4>{vaccine.name}</h4>
                {vaccine.date && (
                  <span className="vaccine-date">
                    <Calendar size={14} /> Administered: {vaccine.date}
                  </span>
                )}
                {vaccine.nextDue && (
                  <span className="next-due">Next due: {vaccine.nextDue}</span>
                )}
              </div>
              <div className="vaccine-status">
                {vaccine.status === 'completed' && (
                  <span className="status-badge completed">
                    <CheckCircle size={14} /> Completed
                  </span>
                )}
                {vaccine.status === 'upcoming' && (
                  <span className="status-badge upcoming">
                    <Clock size={14} /> Upcoming
                  </span>
                )}
                {vaccine.status === 'recommended' && (
                  <span className="status-badge recommended">
                    <AlertCircle size={14} /> Recommended
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default VaccinationTracker;

