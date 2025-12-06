import React, { useState } from 'react';
import { 
  AlertTriangle, 
  Phone, 
  MapPin, 
  Heart,
  Ambulance,
  Hospital,
  User,
  Clock,
  Shield,
  PhoneCall,
  MessageCircle,
  Share2,
  Navigation,
  AlertCircle,
  Zap
} from 'lucide-react';
import './EmergencySOS.css';

const emergencyContacts = [
  { id: 1, name: 'Emergency Services', number: '911', icon: AlertTriangle, color: 'danger', primary: true },
  { id: 2, name: 'Dr. Smith (Primary)', number: '+1 555-0123', icon: User, color: 'primary' },
  { id: 3, name: 'City Hospital', number: '+1 555-0456', icon: Hospital, color: 'blue' },
  { id: 4, name: 'Family (John)', number: '+1 555-0789', icon: Heart, color: 'rose' },
];

const nearbyHospitals = [
  { id: 1, name: 'City General Hospital', distance: '0.8 km', time: '3 min', emergency: true, rating: 4.8 },
  { id: 2, name: 'St. Mary Medical Center', distance: '1.2 km', time: '5 min', emergency: true, rating: 4.6 },
  { id: 3, name: 'Community Health Clinic', distance: '2.1 km', time: '8 min', emergency: false, rating: 4.4 },
];

const emergencyTypes = [
  { id: 'cardiac', name: 'Heart Attack', icon: Heart, color: 'rose' },
  { id: 'breathing', name: 'Breathing Problem', icon: Zap, color: 'cyan' },
  { id: 'accident', name: 'Accident/Injury', icon: AlertCircle, color: 'amber' },
  { id: 'other', name: 'Other Emergency', icon: AlertTriangle, color: 'violet' },
];

function EmergencySOS() {
  const [sosActivated, setSosActivated] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [selectedEmergency, setSelectedEmergency] = useState(null);

  const activateSOS = () => {
    setSosActivated(true);
    let count = 5;
    const interval = setInterval(() => {
      count--;
      setCountdown(count);
      if (count === 0) {
        clearInterval(interval);
        // Trigger emergency call
      }
    }, 1000);
  };

  const cancelSOS = () => {
    setSosActivated(false);
    setCountdown(5);
  };

  return (
    <div className="emergency-sos">
      <div className="page-header">
        <h1>Emergency SOS</h1>
        <p>Quick access to emergency services and contacts</p>
      </div>

      {/* Main SOS Button */}
      <div className="sos-section">
        {!sosActivated ? (
          <button className="sos-button" onClick={activateSOS}>
            <div className="sos-pulse" />
            <div className="sos-content">
              <AlertTriangle size={48} />
              <span>SOS</span>
              <p>Hold for Emergency</p>
            </div>
          </button>
        ) : (
          <div className="sos-activated">
            <div className="countdown-ring">
              <svg viewBox="0 0 100 100">
                <circle 
                  cx="50" 
                  cy="50" 
                  r="45" 
                  fill="none" 
                  stroke="rgba(239, 68, 68, 0.2)" 
                  strokeWidth="8"
                />
                <circle 
                  cx="50" 
                  cy="50" 
                  r="45" 
                  fill="none" 
                  stroke="#ef4444" 
                  strokeWidth="8"
                  strokeDasharray={`${(countdown / 5) * 283} 283`}
                  transform="rotate(-90 50 50)"
                />
              </svg>
              <div className="countdown-number">{countdown}</div>
            </div>
            <h2>Calling Emergency Services...</h2>
            <p>Tap cancel to stop</p>
            <button className="cancel-btn" onClick={cancelSOS}>
              Cancel
            </button>
          </div>
        )}

        <div className="sos-info">
          <div className="info-item">
            <MapPin size={18} />
            <span>Location will be shared automatically</span>
          </div>
          <div className="info-item">
            <Clock size={18} />
            <span>Average response time: 5-8 minutes</span>
          </div>
        </div>
      </div>

      {/* Emergency Type Selection */}
      <div className="emergency-types">
        <h2>Select Emergency Type</h2>
        <div className="types-grid">
          {emergencyTypes.map((type) => {
            const Icon = type.icon;
            return (
              <button
                key={type.id}
                className={`type-card ${type.color} ${selectedEmergency === type.id ? 'selected' : ''}`}
                onClick={() => setSelectedEmergency(type.id)}
              >
                <div className="type-icon">
                  <Icon size={28} />
                </div>
                <span>{type.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions-section">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <button className="action-card call">
            <PhoneCall size={24} />
            <span>Call 911</span>
          </button>
          <button className="action-card ambulance">
            <Ambulance size={24} />
            <span>Request Ambulance</span>
          </button>
          <button className="action-card share">
            <Share2 size={24} />
            <span>Share Location</span>
          </button>
          <button className="action-card message">
            <MessageCircle size={24} />
            <span>Text Emergency</span>
          </button>
        </div>
      </div>

      {/* Emergency Contacts */}
      <div className="contacts-section">
        <h2>Emergency Contacts</h2>
        <div className="contacts-list">
          {emergencyContacts.map((contact) => {
            const Icon = contact.icon;
            return (
              <div key={contact.id} className={`contact-card ${contact.primary ? 'primary' : ''}`}>
                <div className={`contact-icon ${contact.color}`}>
                  <Icon size={20} />
                </div>
                <div className="contact-info">
                  <h4>{contact.name}</h4>
                  <span>{contact.number}</span>
                </div>
                <button className="call-btn">
                  <Phone size={18} />
                  Call
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Nearby Hospitals */}
      <div className="hospitals-section">
        <h2>Nearby Hospitals</h2>
        <div className="hospitals-list">
          {nearbyHospitals.map((hospital) => (
            <div key={hospital.id} className="hospital-card">
              <div className="hospital-icon">
                <Hospital size={24} />
              </div>
              <div className="hospital-info">
                <div className="hospital-header">
                  <h4>{hospital.name}</h4>
                  {hospital.emergency && (
                    <span className="emergency-badge">24/7 ER</span>
                  )}
                </div>
                <div className="hospital-meta">
                  <span><MapPin size={14} /> {hospital.distance}</span>
                  <span><Clock size={14} /> {hospital.time}</span>
                  <span>⭐ {hospital.rating}</span>
                </div>
              </div>
              <button className="navigate-btn">
                <Navigation size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Medical ID */}
      <div className="medical-id">
        <div className="medical-id-header">
          <Shield size={24} />
          <div>
            <h3>Medical ID</h3>
            <p>Critical health information for first responders</p>
          </div>
        </div>
        <div className="medical-id-content">
          <div className="id-item">
            <span className="label">Blood Type</span>
            <span className="value">O Positive</span>
          </div>
          <div className="id-item">
            <span className="label">Allergies</span>
            <span className="value warning">Penicillin, Peanuts</span>
          </div>
          <div className="id-item">
            <span className="label">Medications</span>
            <span className="value">Metformin, Lisinopril</span>
          </div>
          <div className="id-item">
            <span className="label">Conditions</span>
            <span className="value">Type 2 Diabetes, Hypertension</span>
          </div>
        </div>
        <button className="edit-btn">Edit Medical ID</button>
      </div>
    </div>
  );
}

export default EmergencySOS;

