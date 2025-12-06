import React, { useState } from 'react';
import { 
  Heart, 
  Smile, 
  Frown, 
  Meh, 
  Sun,
  Moon,
  Wind,
  Music,
  BookOpen,
  MessageCircle,
  TrendingUp,
  Calendar,
  Award,
  Play,
  Pause
} from 'lucide-react';
import './MentalHealth.css';

const moodOptions = [
  { id: 'great', icon: '😊', label: 'Great', color: 'emerald' },
  { id: 'good', icon: '🙂', label: 'Good', color: 'primary' },
  { id: 'okay', icon: '😐', label: 'Okay', color: 'amber' },
  { id: 'low', icon: '😔', label: 'Low', color: 'rose' },
  { id: 'bad', icon: '😢', label: 'Bad', color: 'red' },
];

const exercises = [
  { id: 1, name: 'Deep Breathing', duration: '5 min', icon: Wind, category: 'Relaxation' },
  { id: 2, name: 'Guided Meditation', duration: '10 min', icon: Moon, category: 'Meditation' },
  { id: 3, name: 'Body Scan', duration: '15 min', icon: Heart, category: 'Mindfulness' },
  { id: 4, name: 'Gratitude Journal', duration: '5 min', icon: BookOpen, category: 'Journaling' },
];

const resources = [
  { id: 1, title: 'Managing Anxiety', type: 'Article', time: '5 min read' },
  { id: 2, title: 'Sleep Better Tonight', type: 'Guide', time: '8 min read' },
  { id: 3, title: 'Stress Relief Techniques', type: 'Video', time: '12 min watch' },
  { id: 4, title: 'Building Resilience', type: 'Course', time: '30 min' },
];

const weeklyMoods = [
  { day: 'Mon', mood: 'good' },
  { day: 'Tue', mood: 'great' },
  { day: 'Wed', mood: 'okay' },
  { day: 'Thu', mood: 'good' },
  { day: 'Fri', mood: 'great' },
  { day: 'Sat', mood: 'good' },
  { day: 'Sun', mood: null },
];

function MentalHealth() {
  const [selectedMood, setSelectedMood] = useState(null);
  const [playingExercise, setPlayingExercise] = useState(null);
  const [moodNote, setMoodNote] = useState('');

  return (
    <div className="mental-health">
      <div className="page-header">
        <h1>Mental Wellness</h1>
        <p>Track your mood and access mental health resources</p>
      </div>

      {/* Mood Tracker */}
      <div className="mood-tracker">
        <h2>How are you feeling today?</h2>
        <div className="mood-options">
          {moodOptions.map((mood) => (
            <button
              key={mood.id}
              className={`mood-btn ${mood.color} ${selectedMood === mood.id ? 'selected' : ''}`}
              onClick={() => setSelectedMood(mood.id)}
            >
              <span className="mood-emoji">{mood.icon}</span>
              <span className="mood-label">{mood.label}</span>
            </button>
          ))}
        </div>
        {selectedMood && (
          <div className="mood-note">
            <textarea
              placeholder="How are you feeling? (optional)"
              value={moodNote}
              onChange={(e) => setMoodNote(e.target.value)}
              rows={3}
            />
            <button 
              className="save-mood-btn btn btn-primary"
              onClick={() => {
                alert(`Mood saved: ${moodOptions.find(m => m.id === selectedMood)?.label}\n\nThank you for tracking your mood!`);
                setMoodNote('');
                setSelectedMood(null);
              }}
            >
              Save Entry
            </button>
          </div>
        )}
      </div>

      {/* Stats Cards */}
      <div className="wellness-stats">
        <div className="stat-card">
          <div className="stat-icon emerald">
            <TrendingUp size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-value">Good</span>
            <span className="stat-label">Weekly Mood Average</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon primary">
            <Calendar size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-value">12</span>
            <span className="stat-label">Day Streak</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon violet">
            <Award size={24} />
          </div>
          <div className="stat-content">
            <span className="stat-value">5</span>
            <span className="stat-label">Exercises Completed</span>
          </div>
        </div>
      </div>

      {/* Weekly Mood Chart */}
      <div className="mood-chart">
        <h3>This Week's Mood</h3>
        <div className="week-moods">
          {weeklyMoods.map((day, index) => (
            <div key={index} className="day-mood">
              <div className={`mood-indicator ${day.mood || 'empty'}`}>
                {day.mood ? moodOptions.find(m => m.id === day.mood)?.icon : '·'}
              </div>
              <span>{day.day}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Exercises */}
      <div className="exercises-section">
        <h2>Quick Exercises</h2>
        <div className="exercises-grid">
          {exercises.map((exercise) => {
            const Icon = exercise.icon;
            return (
              <div key={exercise.id} className="exercise-card">
                <div className="exercise-icon">
                  <Icon size={24} />
                </div>
                <div className="exercise-info">
                  <h4>{exercise.name}</h4>
                  <span className="exercise-meta">
                    {exercise.category} • {exercise.duration}
                  </span>
                </div>
                <button 
                  className="play-btn"
                  onClick={() => {
                    if (playingExercise === exercise.id) {
                      setPlayingExercise(null);
                    } else {
                      setPlayingExercise(exercise.id);
                    }
                  }}
                >
                  {playingExercise === exercise.id ? <Pause size={20} /> : <Play size={20} />}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Companion */}
      <div className="ai-companion">
        <div className="companion-header">
          <div className="companion-avatar">
            <Heart size={28} />
          </div>
          <div>
            <h3>AI Wellness Companion</h3>
            <p>Talk to our supportive AI companion anytime</p>
          </div>
        </div>
        <div className="companion-preview">
          <p>"Hi! I'm here to listen and support you. How can I help you today?"</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => alert('AI Wellness Companion\n\nThis feature will open a chat interface where you can talk to our supportive AI companion about your mental health and wellness.\n\nFeature coming soon!')}
        >
          <MessageCircle size={18} />
          Start Conversation
        </button>
      </div>

      {/* Resources */}
      <div className="resources-section">
        <h2>Wellness Resources</h2>
        <div className="resources-grid">
          {resources.map((resource) => (
            <div key={resource.id} className="resource-card">
              <div className="resource-type">{resource.type}</div>
              <h4>{resource.title}</h4>
              <span className="resource-time">{resource.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Crisis Support */}
      <div className="crisis-support">
        <div className="crisis-content">
          <h3>Need Immediate Support?</h3>
          <p>If you're in crisis or need immediate help, please reach out to these resources:</p>
          <div className="crisis-numbers">
            <a href="tel:988" className="crisis-btn">
              988 Suicide & Crisis Lifeline
            </a>
            <a href="tel:741741" className="crisis-btn secondary">
              Text HOME to 741741
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MentalHealth;

