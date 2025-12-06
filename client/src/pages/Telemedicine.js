import React, { useState } from 'react';
import { 
  Video, 
  Phone, 
  Calendar, 
  Clock, 
  Star, 
  Search,
  Filter,
  ChevronRight,
  Globe,
  Award,
  CheckCircle,
  Play,
  Users,
  MessageCircle,
  Mic,
  MicOff,
  VideoOff,
  PhoneOff,
  Monitor,
  Settings
} from 'lucide-react';
import './Telemedicine.css';

const specializations = [
  { id: 'general', name: 'General Physician', icon: '👨‍⚕️' },
  { id: 'cardio', name: 'Cardiologist', icon: '❤️' },
  { id: 'derma', name: 'Dermatologist', icon: '🧴' },
  { id: 'ortho', name: 'Orthopedic', icon: '🦴' },
  { id: 'neuro', name: 'Neurologist', icon: '🧠' },
  { id: 'gynec', name: 'Gynecologist', icon: '👩‍⚕️' },
  { id: 'pedia', name: 'Pediatrician', icon: '👶' },
  { id: 'psych', name: 'Psychiatrist', icon: '🧘' },
];

const doctors = [
  { 
    id: 1, 
    name: 'Dr. Sarah Johnson', 
    specialty: 'General Physician',
    experience: '15 years',
    rating: 4.9,
    reviews: 2340,
    fee: 500,
    languages: ['English', 'Hindi'],
    nextAvailable: '10:30 AM Today',
    avatar: '👩‍⚕️',
    verified: true,
    consultations: '5000+'
  },
  { 
    id: 2, 
    name: 'Dr. Michael Chen', 
    specialty: 'Cardiologist',
    experience: '20 years',
    rating: 4.8,
    reviews: 1890,
    fee: 800,
    languages: ['English', 'Mandarin'],
    nextAvailable: '2:00 PM Today',
    avatar: '👨‍⚕️',
    verified: true,
    consultations: '3500+'
  },
  { 
    id: 3, 
    name: 'Dr. Priya Sharma', 
    specialty: 'Dermatologist',
    experience: '12 years',
    rating: 4.9,
    reviews: 3120,
    fee: 600,
    languages: ['English', 'Hindi', 'Tamil'],
    nextAvailable: '11:00 AM Today',
    avatar: '👩‍⚕️',
    verified: true,
    consultations: '4200+'
  },
];

const upcomingAppointments = [
  { id: 1, doctor: 'Dr. Sarah Johnson', specialty: 'General Physician', date: 'Today', time: '2:30 PM', status: 'upcoming' },
  { id: 2, doctor: 'Dr. Michael Chen', specialty: 'Cardiologist', date: 'Tomorrow', time: '10:00 AM', status: 'scheduled' },
];

function Telemedicine() {
  const [selectedSpec, setSelectedSpec] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [inCall, setInCall] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);

  if (inCall) {
    return (
      <div className="video-call-screen">
        <div className="call-header">
          <div className="call-info">
            <span className="call-duration">🔴 23:45</span>
            <h3>Consultation with Dr. Sarah Johnson</h3>
          </div>
          <button className="settings-btn"><Settings size={20} /></button>
        </div>

        <div className="video-container">
          <div className="main-video">
            <div className="video-placeholder doctor">
              <span>👩‍⚕️</span>
              <p>Dr. Sarah Johnson</p>
            </div>
          </div>
          <div className="self-video">
            <div className="video-placeholder self">
              <span>👤</span>
              <p>You</p>
            </div>
          </div>
        </div>

        <div className="call-controls">
          <button 
            className={`control-btn ${isMuted ? 'active' : ''}`}
            onClick={() => setIsMuted(!isMuted)}
          >
            {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
          </button>
          <button 
            className={`control-btn ${isVideoOff ? 'active' : ''}`}
            onClick={() => setIsVideoOff(!isVideoOff)}
          >
            {isVideoOff ? <VideoOff size={24} /> : <Video size={24} />}
          </button>
          <button className="control-btn">
            <Monitor size={24} />
          </button>
          <button className="control-btn">
            <MessageCircle size={24} />
          </button>
          <button className="control-btn end-call" onClick={() => setInCall(false)}>
            <PhoneOff size={24} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="telemedicine">
      <div className="page-header">
        <div>
          <h1>Telemedicine</h1>
          <p>Consult with verified doctors via video call from anywhere</p>
        </div>
      </div>

      {/* Upcoming Appointments */}
      {upcomingAppointments.length > 0 && (
        <div className="upcoming-section">
          <h2>Upcoming Appointments</h2>
          <div className="appointments-list">
            {upcomingAppointments.map((apt) => (
              <div key={apt.id} className="appointment-card">
                <div className="apt-info">
                  <div className="apt-avatar">👨‍⚕️</div>
                  <div>
                    <h4>{apt.doctor}</h4>
                    <p>{apt.specialty}</p>
                  </div>
                </div>
                <div className="apt-time">
                  <span className="date">{apt.date}</span>
                  <span className="time">{apt.time}</span>
                </div>
                <button 
                  className="join-btn"
                  onClick={() => apt.status === 'upcoming' && setInCall(true)}
                >
                  {apt.status === 'upcoming' ? (
                    <><Play size={16} /> Join Now</>
                  ) : (
                    <><Clock size={16} /> Waiting</>
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search */}
      <div className="search-section">
        <div className="search-bar">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search doctors by name or specialty..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="filter-btn">
          <Filter size={18} />
          Filters
        </button>
      </div>

      {/* Specializations */}
      <div className="specs-section">
        <h2>Select Specialization</h2>
        <div className="specs-grid">
          {specializations.map((spec) => (
            <button
              key={spec.id}
              className={`spec-card ${selectedSpec === spec.id ? 'active' : ''}`}
              onClick={() => setSelectedSpec(spec.id === selectedSpec ? null : spec.id)}
            >
              <span className="spec-icon">{spec.icon}</span>
              <span>{spec.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Doctors List */}
      <div className="doctors-section">
        <div className="section-header">
          <h2>Available Doctors</h2>
          <select className="sort-select">
            <option>Sort by: Recommended</option>
            <option>Price: Low to High</option>
            <option>Rating: High to Low</option>
            <option>Experience</option>
          </select>
        </div>
        <div className="doctors-list">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="doctor-card">
              <div className="doctor-main">
                <div className="doctor-avatar">
                  <span>{doctor.avatar}</span>
                  {doctor.verified && <CheckCircle className="verified-badge" size={16} />}
                </div>
                <div className="doctor-info">
                  <div className="doctor-header">
                    <h3>{doctor.name}</h3>
                    <div className="doctor-rating">
                      <Star size={14} /> {doctor.rating}
                      <span>({doctor.reviews})</span>
                    </div>
                  </div>
                  <p className="specialty">{doctor.specialty}</p>
                  <div className="doctor-meta">
                    <span><Award size={14} /> {doctor.experience}</span>
                    <span><Users size={14} /> {doctor.consultations} consultations</span>
                    <span><Globe size={14} /> {doctor.languages.join(', ')}</span>
                  </div>
                </div>
              </div>
              <div className="doctor-actions">
                <div className="fee-info">
                  <span className="fee">₹{doctor.fee}</span>
                  <span className="availability">
                    <Clock size={14} /> {doctor.nextAvailable}
                  </span>
                </div>
                <div className="action-buttons">
                  <button className="btn-video">
                    <Video size={18} />
                    Video Consult
                  </button>
                  <button className="btn-schedule">
                    <Calendar size={18} />
                    Schedule
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="features-section">
        <div className="feature">
          <div className="feature-icon">
            <Video size={24} />
          </div>
          <h4>HD Video Calls</h4>
          <p>Crystal clear video consultations</p>
        </div>
        <div className="feature">
          <div className="feature-icon">
            <CheckCircle size={24} />
          </div>
          <h4>Verified Doctors</h4>
          <p>All doctors are verified</p>
        </div>
        <div className="feature">
          <div className="feature-icon">
            <Clock size={24} />
          </div>
          <h4>24/7 Available</h4>
          <p>Consult anytime, anywhere</p>
        </div>
        <div className="feature">
          <div className="feature-icon">
            <MessageCircle size={24} />
          </div>
          <h4>Free Follow-up</h4>
          <p>7-day free follow-up chat</p>
        </div>
      </div>
    </div>
  );
}

export default Telemedicine;

