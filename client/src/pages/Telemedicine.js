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
  const [sortBy, setSortBy] = useState('recommended');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    priceRange: 'all',
    rating: 'all',
    experience: 'all'
  });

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
          <button 
            className="control-btn end-call" 
            onClick={() => {
              if (window.confirm('End call?')) {
                setInCall(false);
                setIsMuted(false);
                setIsVideoOff(false);
              }
            }}
          >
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
        <button 
          className="filter-btn"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter size={18} />
          Filters
        </button>
        {showFilters && (
          <div className="filters-panel">
            <h4>Filter Doctors</h4>
            <div className="filter-group">
              <label>Price Range</label>
              <select 
                value={filters.priceRange}
                onChange={(e) => setFilters({...filters, priceRange: e.target.value})}
              >
                <option value="all">All Prices</option>
                <option value="0-500">₹0 - ₹500</option>
                <option value="500-1000">₹500 - ₹1000</option>
                <option value="1000+">₹1000+</option>
              </select>
            </div>
            <div className="filter-group">
              <label>Minimum Rating</label>
              <select 
                value={filters.rating}
                onChange={(e) => setFilters({...filters, rating: e.target.value})}
              >
                <option value="all">All Ratings</option>
                <option value="4.5">4.5+</option>
                <option value="4.7">4.7+</option>
                <option value="4.9">4.9+</option>
              </select>
            </div>
            <div className="filter-group">
              <label>Experience</label>
              <select 
                value={filters.experience}
                onChange={(e) => setFilters({...filters, experience: e.target.value})}
              >
                <option value="all">All</option>
                <option value="10+">10+ years</option>
                <option value="15+">15+ years</option>
                <option value="20+">20+ years</option>
              </select>
            </div>
            <button className="apply-filters-btn" onClick={() => setShowFilters(false)}>
              Apply Filters
            </button>
          </div>
        )}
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
          <select 
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="recommended">Sort by: Recommended</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Rating: High to Low</option>
            <option value="experience">Experience</option>
          </select>
        </div>
        <div className="doctors-list">
          {doctors
            .filter(doctor => {
              if (selectedSpec && doctor.specialty !== specializations.find(s => s.id === selectedSpec)?.name) return false;
              if (searchTerm && !doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) && 
                  !doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase())) return false;
              if (filters.priceRange === '0-500' && doctor.fee > 500) return false;
              if (filters.priceRange === '500-1000' && (doctor.fee < 500 || doctor.fee > 1000)) return false;
              if (filters.priceRange === '1000+' && doctor.fee < 1000) return false;
              if (filters.rating !== 'all' && doctor.rating < parseFloat(filters.rating)) return false;
              return true;
            })
            .sort((a, b) => {
              if (sortBy === 'price-low') return a.fee - b.fee;
              if (sortBy === 'price-high') return b.fee - a.fee;
              if (sortBy === 'rating') return b.rating - a.rating;
              if (sortBy === 'experience') {
                const aExp = parseInt(a.experience);
                const bExp = parseInt(b.experience);
                return bExp - aExp;
              }
              return 0;
            })
            .map((doctor) => (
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
                  <span className="fee">₹{doctor.fee.toLocaleString('en-IN')}</span>
                  <span className="availability">
                    <Clock size={14} /> {doctor.nextAvailable}
                  </span>
                </div>
                <div className="action-buttons">
                  <button 
                    className="btn-video"
                    onClick={() => {
                      const confirmCall = window.confirm(`Start video consultation with ${doctor.name}?`);
                      if (confirmCall) {
                        setInCall(true);
                      }
                    }}
                  >
                    <Video size={18} />
                    Video Consult
                  </button>
                  <button 
                    className="btn-schedule"
                    onClick={() => {
                      const date = prompt('Enter preferred date (DD/MM/YYYY):');
                      const time = prompt('Enter preferred time (HH:MM):');
                      if (date && time) {
                        alert(`Appointment scheduled with ${doctor.name} on ${date} at ${time}`);
                      }
                    }}
                  >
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

