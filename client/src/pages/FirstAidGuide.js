import React, { useState } from 'react';
import { Cross, Search, Heart, Flame, Droplets, AlertTriangle, Zap, Bug, ThermometerSun, Wind, ChevronRight } from 'lucide-react';
import './FirstAidGuide.css';

const categories = [
  { id: 'cardiac', name: 'Cardiac Emergency', icon: Heart, color: 'rose', guides: ['CPR', 'Heart Attack', 'Choking'] },
  { id: 'burns', name: 'Burns & Scalds', icon: Flame, color: 'amber', guides: ['Minor Burns', 'Severe Burns', 'Chemical Burns'] },
  { id: 'bleeding', name: 'Bleeding & Wounds', icon: Droplets, color: 'red', guides: ['Cuts', 'Deep Wounds', 'Nosebleeds'] },
  { id: 'fractures', name: 'Fractures & Sprains', icon: AlertTriangle, color: 'violet', guides: ['Broken Bones', 'Sprains', 'Dislocations'] },
  { id: 'shock', name: 'Shock & Fainting', icon: Zap, color: 'cyan', guides: ['Fainting', 'Shock', 'Seizures'] },
  { id: 'bites', name: 'Bites & Stings', icon: Bug, color: 'emerald', guides: ['Snake Bites', 'Insect Stings', 'Animal Bites'] },
  { id: 'heat', name: 'Heat & Cold', icon: ThermometerSun, color: 'orange', guides: ['Heat Stroke', 'Hypothermia', 'Frostbite'] },
  { id: 'breathing', name: 'Breathing Problems', icon: Wind, color: 'blue', guides: ['Asthma Attack', 'Drowning', 'Allergic Reaction'] },
];

const cprSteps = [
  { step: 1, title: 'Check Responsiveness', desc: 'Tap the person and shout "Are you OK?" If no response, call 911 immediately.' },
  { step: 2, title: 'Call for Help', desc: 'Call 911 or ask someone nearby to call. Get an AED if available.' },
  { step: 3, title: 'Position Hands', desc: 'Place the heel of your hand on the center of the chest, between the nipples.' },
  { step: 4, title: 'Begin Compressions', desc: 'Push hard and fast, at least 2 inches deep, at 100-120 compressions per minute.' },
  { step: 5, title: 'Give Rescue Breaths', desc: 'After 30 compressions, give 2 rescue breaths. Tilt head back, lift chin, pinch nose.' },
  { step: 6, title: 'Continue CPR', desc: 'Repeat 30 compressions and 2 breaths until help arrives or person responds.' },
];

function FirstAidGuide() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="first-aid-guide">
      <div className="page-header">
        <h1>First Aid Guide</h1>
        <p>Emergency instructions for common medical situations</p>
      </div>

      {/* Search */}
      <div className="search-section">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search first aid procedures..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Emergency Banner */}
      <div className="emergency-banner">
        <AlertTriangle size={24} />
        <div>
          <h3>In case of serious emergency, call 911 immediately</h3>
          <p>These guides are for informational purposes and should not replace professional medical care.</p>
        </div>
      </div>

      {/* Categories */}
      <div className="categories-grid">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <div 
              key={cat.id} 
              className={`category-card ${cat.color}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              <div className="category-icon">
                <Icon size={28} />
              </div>
              <h3>{cat.name}</h3>
              <ul>
                {cat.guides.map((guide, i) => (
                  <li key={i}>{guide}</li>
                ))}
              </ul>
              <ChevronRight size={20} className="arrow" />
            </div>
          );
        })}
      </div>

      {/* CPR Guide Featured */}
      <div className="featured-guide">
        <div className="guide-header">
          <div className="guide-icon">
            <Heart size={28} />
          </div>
          <div>
            <h2>CPR - Cardiopulmonary Resuscitation</h2>
            <p>Life-saving technique for cardiac emergencies</p>
          </div>
        </div>

        <div className="steps-list">
          {cprSteps.map((item) => (
            <div key={item.step} className="step-card">
              <div className="step-number">{item.step}</div>
              <div className="step-content">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="guide-tips">
          <h4>Remember:</h4>
          <ul>
            <li>Push hard and fast - don't be afraid to apply pressure</li>
            <li>Allow chest to fully recoil between compressions</li>
            <li>Minimize interruptions to chest compressions</li>
            <li>If you're not trained in CPR, hands-only CPR is still effective</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default FirstAidGuide;

