import React, { useState } from 'react';
import { 
  Pill, 
  Plus, 
  Clock, 
  Calendar,
  Bell,
  CheckCircle,
  AlertTriangle,
  Edit,
  Trash2,
  Sun,
  Moon,
  Sunrise,
  Sunset
} from 'lucide-react';
import './Medications.css';

const medications = [
  {
    id: 1,
    name: 'Metformin',
    dosage: '500mg',
    frequency: 'Twice daily',
    time: ['08:00 AM', '08:00 PM'],
    category: 'Diabetes',
    color: 'blue',
    remaining: 45,
    totalDays: 60,
    nextDose: '08:00 PM',
    takenToday: true,
    instructions: 'Take with meals'
  },
  {
    id: 2,
    name: 'Lisinopril',
    dosage: '10mg',
    frequency: 'Once daily',
    time: ['09:00 AM'],
    category: 'Blood Pressure',
    color: 'rose',
    remaining: 28,
    totalDays: 30,
    nextDose: 'Tomorrow 09:00 AM',
    takenToday: true,
    instructions: 'Take on empty stomach'
  },
  {
    id: 3,
    name: 'Vitamin D3',
    dosage: '1000 IU',
    frequency: 'Once daily',
    time: ['10:00 AM'],
    category: 'Supplement',
    color: 'amber',
    remaining: 90,
    totalDays: 90,
    nextDose: 'Tomorrow 10:00 AM',
    takenToday: true,
    instructions: 'Take with fatty food'
  },
  {
    id: 4,
    name: 'Omeprazole',
    dosage: '20mg',
    frequency: 'Once daily',
    time: ['07:00 AM'],
    category: 'Digestive',
    color: 'emerald',
    remaining: 14,
    totalDays: 30,
    nextDose: 'Tomorrow 07:00 AM',
    takenToday: false,
    instructions: 'Take 30 min before breakfast'
  }
];

const schedule = [
  { time: '07:00 AM', icon: Sunrise, meds: ['Omeprazole'], status: 'missed' },
  { time: '08:00 AM', icon: Sun, meds: ['Metformin'], status: 'taken' },
  { time: '09:00 AM', icon: Sun, meds: ['Lisinopril'], status: 'taken' },
  { time: '10:00 AM', icon: Sun, meds: ['Vitamin D3'], status: 'taken' },
  { time: '08:00 PM', icon: Moon, meds: ['Metformin'], status: 'upcoming' }
];

function Medications() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [medicationsList, setMedicationsList] = useState(medications);
  const [editingMed, setEditingMed] = useState(null);

  return (
    <div className="medications">
      <div className="page-header">
        <div>
          <h1>Medication Manager</h1>
          <p>Track your medications and never miss a dose</p>
        </div>
        <button 
          className="btn btn-primary" 
          onClick={() => {
            const name = prompt('Enter medication name:');
            const dosage = prompt('Enter dosage:');
            const frequency = prompt('Enter frequency (e.g., "Once daily"):');
            if (name && dosage && frequency) {
              const newMed = {
                id: medicationsList.length + 1,
                name,
                dosage,
                frequency,
                time: ['08:00 AM'],
                category: 'General',
                color: 'blue',
                remaining: 30,
                totalDays: 30,
                nextDose: 'Tomorrow 08:00 AM',
                takenToday: false,
                instructions: 'Take as directed'
              };
              setMedicationsList([...medicationsList, newMed]);
              alert('Medication added successfully!');
            }
          }}
        >
          <Plus size={20} />
          Add Medication
        </button>
      </div>

      {/* Today's Schedule */}
      <div className="schedule-section">
        <h2>Today's Schedule</h2>
        <div className="schedule-timeline">
          {schedule.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className={`schedule-item ${item.status}`}>
                <div className="schedule-time">
                  <Icon size={18} />
                  <span>{item.time}</span>
                </div>
                <div className="schedule-line">
                  <div className="line-dot" />
                  {index < schedule.length - 1 && <div className="line" />}
                </div>
                <div className="schedule-content">
                  <div className="schedule-meds">
                    {item.meds.map((med, i) => (
                      <span key={i} className="med-badge">{med}</span>
                    ))}
                  </div>
                  <div className="schedule-status">
                    {item.status === 'taken' && (
                      <span className="status taken">
                        <CheckCircle size={14} /> Taken
                      </span>
                    )}
                    {item.status === 'missed' && (
                      <span className="status missed">
                        <AlertTriangle size={14} /> Missed
                      </span>
                    )}
                    {item.status === 'upcoming' && (
                      <span className="status upcoming">
                        <Clock size={14} /> Upcoming
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Medications Grid */}
      <div className="medications-grid">
        <h2>My Medications</h2>
        <div className="meds-grid">
          {medicationsList.map((med) => (
            <div key={med.id} className={`med-card ${med.color}`}>
              <div className="med-header">
                <div className="med-icon">
                  <Pill size={24} />
                </div>
                <div className="med-actions">
                  <button 
                    className="action-btn"
                    onClick={() => {
                      const newName = prompt('Enter medication name:', med.name);
                      const newDosage = prompt('Enter dosage:', med.dosage);
                      if (newName && newDosage) {
                        setMedicationsList(medicationsList.map(m => 
                          m.id === med.id ? { ...m, name: newName, dosage: newDosage } : m
                        ));
                      }
                    }}
                  >
                    <Edit size={16} />
                  </button>
                  <button 
                    className="action-btn danger"
                    onClick={() => {
                      if (window.confirm(`Delete ${med.name}?`)) {
                        setMedicationsList(medicationsList.filter(m => m.id !== med.id));
                      }
                    }}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <div className="med-info">
                <h3>{med.name}</h3>
                <span className="dosage">{med.dosage}</span>
                <span className="category">{med.category}</span>
              </div>
              <div className="med-schedule">
                <div className="schedule-info">
                  <Clock size={14} />
                  <span>{med.frequency}</span>
                </div>
                <div className="schedule-times">
                  {med.time.map((t, i) => (
                    <span key={i} className="time-badge">{t}</span>
                  ))}
                </div>
              </div>
              <div className="med-progress">
                <div className="progress-header">
                  <span>Supply Remaining</span>
                  <span>{med.remaining} days</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress" 
                    style={{ width: `${(med.remaining / med.totalDays) * 100}%` }}
                  />
                </div>
                {med.remaining <= 7 && (
                  <span className="refill-warning">
                    <AlertTriangle size={14} />
                    Refill soon
                  </span>
                )}
              </div>
              <div className="med-footer">
                <span className="next-dose">
                  <Bell size={14} />
                  Next: {med.nextDose}
                </span>
                {med.takenToday ? (
                  <span className="taken-badge">
                    <CheckCircle size={14} />
                    Taken today
                  </span>
                ) : (
                  <button 
                    className="take-btn"
                    onClick={() => {
                      setMedicationsList(medicationsList.map(m => 
                        m.id === med.id ? { ...m, takenToday: true } : m
                      ));
                    }}
                  >
                    Mark as Taken
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="med-stats">
        <div className="stat-card">
          <div className="stat-icon success">
            <CheckCircle size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">95%</span>
            <span className="stat-label">Adherence Rate</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon primary">
            <Pill size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">4</span>
            <span className="stat-label">Active Medications</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon warning">
            <Calendar size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">2</span>
            <span className="stat-label">Refills Needed</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon info">
            <Bell size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">8</span>
            <span className="stat-label">Reminders/Day</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Medications;

