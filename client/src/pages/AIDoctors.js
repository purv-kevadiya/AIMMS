import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Mic, 
  Paperclip, 
  Phone, 
  Video,
  MoreVertical,
  Star,
  Clock,
  Languages,
  Award,
  ArrowLeft,
  Sparkles,
  Bot,
  User,
  Heart,
  Brain,
  Eye,
  Bone,
  Baby,
  Pill,
  Stethoscope,
  Activity,
  Smile,
  Shield
} from 'lucide-react';
import './AIDoctors.css';

const aiDoctors = [
  {
    id: 'general',
    name: 'Dr. Rajesh Kumar',
    specialty: 'MBBS, MD - General Medicine',
    icon: Stethoscope,
    color: 'primary',
    rating: 4.9,
    consultations: '50K+',
    languages: ['English', 'Hindi', 'Tamil'],
    description: 'Your first point of contact for any health concern. Expert in diagnosing common conditions and preventive care.',
    available: true
  },
  {
    id: 'cardio',
    name: 'Dr. Priya Sharma',
    specialty: 'MBBS, MD - Cardiology',
    icon: Heart,
    color: 'rose',
    rating: 4.9,
    consultations: '35K+',
    languages: ['English', 'Hindi', 'Marathi'],
    description: 'Specialist in heart health, cardiovascular diseases, blood pressure, and cholesterol management.',
    available: true
  },
  {
    id: 'neuro',
    name: 'Dr. Amit Patel',
    specialty: 'MBBS, MD - Neurology',
    icon: Brain,
    color: 'violet',
    rating: 4.8,
    consultations: '28K+',
    languages: ['English', 'Hindi', 'Gujarati'],
    description: 'Expert in brain, spine, and nervous system disorders including headaches, seizures, and memory issues.',
    available: true
  },
  {
    id: 'ortho',
    name: 'Dr. Vikram Singh',
    specialty: 'MBBS, MS - Orthopedics',
    icon: Bone,
    color: 'amber',
    rating: 4.9,
    consultations: '42K+',
    languages: ['English', 'Hindi', 'Punjabi'],
    description: 'Specialist in bones, joints, muscles, and sports injuries. Expert in arthritis and spine problems.',
    available: true
  },
  {
    id: 'derma',
    name: 'Dr. Anjali Reddy',
    specialty: 'MBBS, MD - Dermatology',
    icon: Smile,
    color: 'cyan',
    rating: 4.8,
    consultations: '38K+',
    languages: ['English', 'Hindi', 'Telugu'],
    description: 'Expert in skin, hair, and nail conditions. Specializes in acne, eczema, and cosmetic dermatology.',
    available: true
  },
  {
    id: 'ophthal',
    name: 'Dr. Meera Nair',
    specialty: 'MBBS, MS - Ophthalmology',
    icon: Eye,
    color: 'blue',
    rating: 4.9,
    consultations: '25K+',
    languages: ['English', 'Hindi', 'Malayalam'],
    description: 'Eye care specialist for vision problems, eye diseases, and surgical consultations.',
    available: true
  },
  {
    id: 'pedia',
    name: 'Dr. Sunita Desai',
    specialty: 'MBBS, MD - Pediatrics',
    icon: Baby,
    color: 'emerald',
    rating: 4.9,
    consultations: '45K+',
    languages: ['English', 'Hindi', 'Gujarati'],
    description: 'Child health expert from newborn to adolescent. Specializes in growth, development, and childhood diseases.',
    available: true
  },
  {
    id: 'psych',
    name: 'Dr. Arjun Menon',
    specialty: 'MBBS, MD - Psychiatry',
    icon: Activity,
    color: 'indigo',
    rating: 4.8,
    consultations: '30K+',
    languages: ['English', 'Hindi', 'Malayalam'],
    description: 'Mental health expert for anxiety, depression, stress, and other psychological conditions.',
    available: true
  },
];

const sampleMessages = [
  {
    id: 1,
    type: 'bot',
    content: "Hello! I'm Dr. AI General, your virtual healthcare assistant. I'm here to help you with any health concerns you may have. How can I assist you today?",
    time: '10:00 AM'
  },
  {
    id: 2,
    type: 'user',
    content: "Hi Doctor, I've been having persistent headaches for the past few days along with mild fever. Should I be concerned?",
    time: '10:01 AM'
  },
  {
    id: 3,
    type: 'bot',
    content: `I understand you're experiencing headaches and mild fever. Let me ask you a few questions to better understand your condition:

1. **Duration**: How many days have you had these symptoms?
2. **Headache Location**: Is the pain in a specific area (front, back, sides) or all over?
3. **Fever Range**: What's your temperature reading?
4. **Other Symptoms**: Do you have any of these - body aches, sore throat, runny nose, or fatigue?
5. **Recent Activities**: Any recent travel or exposure to sick individuals?

Based on your symptoms, this could be a viral infection, which is common and usually resolves on its own. However, I want to make sure we're not missing anything important.`,
    time: '10:01 AM'
  },
  {
    id: 4,
    type: 'user',
    content: "The headache started 3 days ago, mostly at the front of my head. Fever is around 100°F. I also have body aches and fatigue.",
    time: '10:02 AM'
  },
  {
    id: 5,
    type: 'bot',
    content: `Thank you for those details. Based on your symptoms:

**Likely Diagnosis**: Viral Infection (possibly seasonal flu or a similar viral illness)

**Why I think this**:
- Frontal headache with fever
- Body aches and fatigue
- 3-day duration is typical for viral infections

**Recommended Actions**:

✅ **Rest**: Get plenty of sleep to help your body fight the infection

✅ **Hydration**: Drink lots of water, herbal tea, and clear soups

✅ **Fever Management**: Paracetamol (500mg) every 6 hours if fever is above 100°F

✅ **Steam Inhalation**: Can help if you develop congestion

⚠️ **See a Doctor In-Person If**:
- Fever exceeds 103°F (39.4°C)
- Symptoms worsen after 5 days
- You develop severe headache, stiff neck, or rash
- Difficulty breathing or chest pain

Would you like me to explain anything in more detail, or do you have other symptoms to discuss?`,
    time: '10:03 AM'
  }
];

function AIDoctors() {
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [messages, setMessages] = useState(sampleMessages);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputMessage.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      type: 'user',
      content: inputMessage,
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
    };

    setMessages([...messages, newMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: messages.length + 2,
        type: 'bot',
        content: "Thank you for your message. I'm analyzing your query and will provide a detailed response shortly. In the meantime, please ensure you're taking proper rest and staying hydrated. Is there anything specific you'd like me to focus on?",
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 2000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="ai-doctors">
      {!selectedDoctor ? (
        <>
          <div className="page-header">
            <h1>AI Doctor Consultations</h1>
            <p>Chat with specialized AI doctors 24/7 for instant medical guidance</p>
          </div>

          {/* AI Disclaimer */}
          <div className="ai-disclaimer">
            <Shield size={20} />
            <p>
              Our AI doctors provide general health information and guidance. For emergencies or serious conditions, 
              please consult a real healthcare professional or visit your nearest hospital.
            </p>
          </div>

          {/* Doctors Grid */}
          <div className="doctors-grid">
            {aiDoctors.map((doctor) => {
              const Icon = doctor.icon;
              return (
                <div 
                  key={doctor.id} 
                  className={`doctor-card ${doctor.color}`}
                  onClick={() => setSelectedDoctor(doctor)}
                >
                  <div className="doctor-header-square">
                    <div className="doctor-avatar-square">
                      <Icon size={32} />
                    </div>
                    <div className="doctor-name-square">
                      <h3>{doctor.name}</h3>
                      <p className="specialty">{doctor.specialty}</p>
                    </div>
                    <div className="availability">
                      <span className="status-dot" />
                      Available
                    </div>
                  </div>
                  <div className="doctor-info">
                    <p className="description">{doctor.description}</p>
                  </div>
                  <div className="doctor-stats">
                    <div className="stat">
                      <Star size={14} />
                      <span>{doctor.rating}</span>
                    </div>
                    <div className="stat">
                      <Clock size={14} />
                      <span>{doctor.consultations} consults</span>
                    </div>
                  </div>
                  <div className="doctor-languages">
                    <Languages size={14} />
                    <span>{doctor.languages.join(', ')}</span>
                  </div>
                  <button className="consult-btn">
                    <Sparkles size={18} />
                    Start Consultation
                  </button>
                </div>
              );
            })}
          </div>

          {/* Features */}
          <div className="doctors-features">
            <div className="feature">
              <div className="feature-icon">
                <Clock size={24} />
              </div>
              <h4>24/7 Available</h4>
              <p>Consult anytime, anywhere</p>
            </div>
            <div className="feature">
              <div className="feature-icon">
                <Shield size={24} />
              </div>
              <h4>Private & Secure</h4>
              <p>Your data is encrypted</p>
            </div>
            <div className="feature">
              <div className="feature-icon">
                <Award size={24} />
              </div>
              <h4>Expert AI Models</h4>
              <p>Trained on medical data</p>
            </div>
            <div className="feature">
              <div className="feature-icon">
                <Languages size={24} />
              </div>
              <h4>Multi-Language</h4>
              <p>Support in many languages</p>
            </div>
          </div>
        </>
      ) : (
        /* Chat Interface */
        <div className="chat-container">
          <div className="chat-header">
            <button className="back-btn" onClick={() => setSelectedDoctor(null)}>
              <ArrowLeft size={20} />
            </button>
            <div className="chat-doctor-info">
              <div className={`chat-avatar ${selectedDoctor.color}`}>
                {React.createElement(selectedDoctor.icon, { size: 24 })}
              </div>
              <div>
                <h3>{selectedDoctor.name}</h3>
                <span className="online-status">
                  <span className="status-dot" />
                  Online
                </span>
              </div>
            </div>
            <div className="chat-actions">
              <button className="action-btn">
                <Phone size={20} />
              </button>
              <button className="action-btn">
                <Video size={20} />
              </button>
              <button className="action-btn">
                <MoreVertical size={20} />
              </button>
            </div>
          </div>

          <div className="chat-messages">
            {messages.map((message) => (
              <div key={message.id} className={`message ${message.type}`}>
                <div className="message-avatar">
                  {message.type === 'bot' ? (
                    <Bot size={20} />
                  ) : (
                    <User size={20} />
                  )}
                </div>
                <div className="message-content">
                  <div className="message-bubble">
                    {message.content.split('\n').map((line, i) => {
                      if (line.startsWith('**') && line.includes('**:')) {
                        const parts = line.split('**');
                        return <p key={i}><strong>{parts[1]}</strong>{parts[2]}</p>;
                      } else if (line.startsWith('✅') || line.startsWith('⚠️')) {
                        return <p key={i} className="checklist-item">{line}</p>;
                      } else if (line.match(/^\d\./)) {
                        return <p key={i} className="list-item">{line}</p>;
                      }
                      return <p key={i}>{line}</p>;
                    })}
                  </div>
                  <span className="message-time">{message.time}</span>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="message bot">
                <div className="message-avatar">
                  <Bot size={20} />
                </div>
                <div className="message-content">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-input-container">
            <div className="quick-prompts">
              <button className="quick-prompt">🩺 Check symptoms</button>
              <button className="quick-prompt">💊 Medicine advice</button>
              <button className="quick-prompt">🔬 Explain my report</button>
              <button className="quick-prompt">🏥 When to see doctor</button>
            </div>
            <div className="chat-input">
              <button className="input-action">
                <Paperclip size={20} />
              </button>
              <textarea
                placeholder="Describe your symptoms or ask a health question..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                rows={1}
              />
              <button className="input-action">
                <Mic size={20} />
              </button>
              <button 
                className="send-btn"
                onClick={handleSendMessage}
                disabled={!inputMessage.trim()}
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AIDoctors;

