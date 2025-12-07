import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Heart, 
  Thermometer, 
  Droplets,
  Wind,
  Footprints,
  Flame,
  Moon,
  Bell,
  Settings,
  RefreshCw,
  Wifi,
  WifiOff,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  RadialBarChart,
  RadialBar
} from 'recharts';
import './HealthMonitor.css';

// Simulate real-time data
const generateVitalData = () => ({
  heartRate: Math.floor(Math.random() * 20) + 65,
  bloodPressure: { systolic: Math.floor(Math.random() * 15) + 115, diastolic: Math.floor(Math.random() * 10) + 75 },
  oxygenLevel: Math.floor(Math.random() * 4) + 95,
  temperature: (Math.random() * 0.8 + 97.8).toFixed(1),
  respiratoryRate: Math.floor(Math.random() * 6) + 12,
  steps: Math.floor(Math.random() * 500) + 6500,
  calories: Math.floor(Math.random() * 200) + 1800,
  sleepHours: (Math.random() * 2 + 6).toFixed(1)
});

const initialHistoryData = Array(24).fill(null).map((_, i) => ({
  time: `${String(i).padStart(2, '0')}:00`,
  heartRate: Math.floor(Math.random() * 25) + 60,
  oxygen: Math.floor(Math.random() * 5) + 94,
  systolic: Math.floor(Math.random() * 15) + 115,
  diastolic: Math.floor(Math.random() * 10) + 75,
}));

const alertHistory = [
  { id: 1, type: 'warning', message: 'Elevated heart rate detected (92 bpm)', time: '2 hours ago', resolved: true },
  { id: 2, type: 'info', message: 'Daily step goal achieved!', time: '4 hours ago', resolved: true },
  { id: 3, type: 'warning', message: 'Low oxygen level (93%)', time: '6 hours ago', resolved: true },
  { id: 4, type: 'success', message: 'Blood pressure normalized', time: '8 hours ago', resolved: true },
];

function HealthMonitor() {
  const [vitals, setVitals] = useState(generateVitalData());
  const [historyData, setHistoryData] = useState(initialHistoryData);
  const [isConnected, setIsConnected] = useState(true);
  const [selectedMetric, setSelectedMetric] = useState('heartRate');
  const [refreshing, setRefreshing] = useState(false);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (isConnected) {
        setVitals(generateVitalData());
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isConnected]);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setVitals(generateVitalData());
      setRefreshing(false);
    }, 1000);
  };

  const healthScore = 87;
  const healthScoreData = [{ name: 'Score', value: healthScore, fill: '#14b8a6' }];

  return (
    <div className="health-monitor">
      <div className="page-header">
        <div>
          <h1>Live Health Monitor</h1>
          <p>Real-time 24/7 health tracking and vital signs monitoring</p>
        </div>
        <div className="header-controls">
          <div className={`connection-status ${isConnected ? 'connected' : 'disconnected'}`}>
            {isConnected ? <Wifi size={18} /> : <WifiOff size={18} />}
            <span>{isConnected ? 'Connected' : 'Disconnected'}</span>
          </div>
          <button 
            className="control-btn" 
            onClick={() => {
              const settings = prompt('Settings:\n1. Alert Thresholds\n2. Update Frequency\n3. Data Retention\n\nEnter option (1-3) or Cancel:');
              if (settings) {
                alert(`Settings option ${settings} selected. This feature will be implemented soon.`);
              }
            }}
            title="Settings"
          >
            <Settings size={20} />
          </button>
          <button 
            className={`control-btn ${refreshing ? 'refreshing' : ''}`} 
            onClick={handleRefresh}
            disabled={refreshing}
          >
            <RefreshCw size={20} />
          </button>
        </div>
      </div>

      {/* Health Score Card */}
      <div className="health-score-section">
        <div className="health-score-card">
          <div className="score-chart">
            <ResponsiveContainer width="100%" height={200}>
              <RadialBarChart 
                cx="50%" 
                cy="50%" 
                innerRadius="60%" 
                outerRadius="90%" 
                data={healthScoreData}
                startAngle={180}
                endAngle={0}
              >
                <RadialBar
                  background={{ fill: 'rgba(255,255,255,0.1)' }}
                  dataKey="value"
                  cornerRadius={10}
                />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="score-value">
              <span className="number">{healthScore}</span>
              <span className="label">Health Score</span>
            </div>
          </div>
          <div className="score-details">
            <h3>Overall Health Status</h3>
            <p>Your health metrics are looking great! Keep maintaining your healthy lifestyle.</p>
            <div className="score-breakdown">
              <div className="breakdown-item">
                <span>Cardiovascular</span>
                <div className="progress-bar">
                  <div className="progress" style={{ width: '90%' }} />
                </div>
                <span>90%</span>
              </div>
              <div className="breakdown-item">
                <span>Respiratory</span>
                <div className="progress-bar">
                  <div className="progress" style={{ width: '85%' }} />
                </div>
                <span>85%</span>
              </div>
              <div className="breakdown-item">
                <span>Activity Level</span>
                <div className="progress-bar">
                  <div className="progress" style={{ width: '78%' }} />
                </div>
                <span>78%</span>
              </div>
              <div className="breakdown-item">
                <span>Sleep Quality</span>
                <div className="progress-bar">
                  <div className="progress" style={{ width: '82%' }} />
                </div>
                <span>82%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Real-time Vitals Grid */}
      <div className="vitals-grid">
        <div className="vital-monitor-card heart-rate">
          <div className="vital-monitor-header">
            <div className="vital-monitor-icon pulse">
              <Heart size={24} />
            </div>
            <span className="vital-status normal">Normal</span>
          </div>
          <div className="vital-monitor-value">
            <span className="number">{vitals.heartRate}</span>
            <span className="unit">BPM</span>
          </div>
          <div className="vital-monitor-label">Heart Rate</div>
          <div className="vital-monitor-range">
            <span>Normal: 60-100 bpm</span>
          </div>
          <div className="live-indicator">
            <span className="pulse-dot" />
            <span>LIVE</span>
          </div>
        </div>

        <div className="vital-monitor-card blood-pressure">
          <div className="vital-monitor-header">
            <div className="vital-monitor-icon">
              <Activity size={24} />
            </div>
            <span className="vital-status normal">Optimal</span>
          </div>
          <div className="vital-monitor-value">
            <span className="number">{vitals.bloodPressure.systolic}/{vitals.bloodPressure.diastolic}</span>
            <span className="unit">mmHg</span>
          </div>
          <div className="vital-monitor-label">Blood Pressure</div>
          <div className="vital-monitor-range">
            <span>Normal: 120/80 mmHg</span>
          </div>
          <div className="live-indicator">
            <span className="pulse-dot" />
            <span>LIVE</span>
          </div>
        </div>

        <div className="vital-monitor-card oxygen">
          <div className="vital-monitor-header">
            <div className="vital-monitor-icon">
              <Droplets size={24} />
            </div>
            <span className="vital-status excellent">Excellent</span>
          </div>
          <div className="vital-monitor-value">
            <span className="number">{vitals.oxygenLevel}</span>
            <span className="unit">%</span>
          </div>
          <div className="vital-monitor-label">Oxygen Saturation</div>
          <div className="vital-monitor-range">
            <span>Normal: 95-100%</span>
          </div>
          <div className="live-indicator">
            <span className="pulse-dot" />
            <span>LIVE</span>
          </div>
        </div>

        <div className="vital-monitor-card temperature">
          <div className="vital-monitor-header">
            <div className="vital-monitor-icon">
              <Thermometer size={24} />
            </div>
            <span className="vital-status normal">Normal</span>
          </div>
          <div className="vital-monitor-value">
            <span className="number">{vitals.temperature}</span>
            <span className="unit">°F</span>
          </div>
          <div className="vital-monitor-label">Body Temperature</div>
          <div className="vital-monitor-range">
            <span>Normal: 97.8-99.1°F</span>
          </div>
          <div className="live-indicator">
            <span className="pulse-dot" />
            <span>LIVE</span>
          </div>
        </div>

        <div className="vital-monitor-card respiratory">
          <div className="vital-monitor-header">
            <div className="vital-monitor-icon">
              <Wind size={24} />
            </div>
            <span className="vital-status normal">Normal</span>
          </div>
          <div className="vital-monitor-value">
            <span className="number">{vitals.respiratoryRate}</span>
            <span className="unit">breaths/min</span>
          </div>
          <div className="vital-monitor-label">Respiratory Rate</div>
          <div className="vital-monitor-range">
            <span>Normal: 12-20 breaths/min</span>
          </div>
          <div className="live-indicator">
            <span className="pulse-dot" />
            <span>LIVE</span>
          </div>
        </div>

        <div className="vital-monitor-card steps">
          <div className="vital-monitor-header">
            <div className="vital-monitor-icon">
              <Footprints size={24} />
            </div>
            <span className="vital-status good">On Track</span>
          </div>
          <div className="vital-monitor-value">
            <span className="number">{vitals.steps.toLocaleString()}</span>
            <span className="unit">steps</span>
          </div>
          <div className="vital-monitor-label">Daily Steps</div>
          <div className="vital-monitor-progress">
            <div className="progress-bar">
              <div className="progress" style={{ width: `${(vitals.steps / 10000) * 100}%` }} />
            </div>
            <span>{Math.round((vitals.steps / 10000) * 100)}% of goal</span>
          </div>
        </div>

        <div className="vital-monitor-card calories">
          <div className="vital-monitor-header">
            <div className="vital-monitor-icon">
              <Flame size={24} />
            </div>
            <span className="vital-status good">Good</span>
          </div>
          <div className="vital-monitor-value">
            <span className="number">{vitals.calories.toLocaleString()}</span>
            <span className="unit">kcal</span>
          </div>
          <div className="vital-monitor-label">Calories Burned</div>
          <div className="vital-monitor-progress">
            <div className="progress-bar calories">
              <div className="progress" style={{ width: `${(vitals.calories / 2500) * 100}%` }} />
            </div>
            <span>{Math.round((vitals.calories / 2500) * 100)}% of goal</span>
          </div>
        </div>

        <div className="vital-monitor-card sleep">
          <div className="vital-monitor-header">
            <div className="vital-monitor-icon">
              <Moon size={24} />
            </div>
            <span className="vital-status good">Good</span>
          </div>
          <div className="vital-monitor-value">
            <span className="number">{vitals.sleepHours}</span>
            <span className="unit">hours</span>
          </div>
          <div className="vital-monitor-label">Last Night's Sleep</div>
          <div className="vital-monitor-progress">
            <div className="progress-bar sleep">
              <div className="progress" style={{ width: `${(vitals.sleepHours / 8) * 100}%` }} />
            </div>
            <span>{Math.round((vitals.sleepHours / 8) * 100)}% of goal</span>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="monitor-charts">
        <div className="chart-card main-chart">
          <div className="chart-header">
            <h3>24-Hour Vital Signs History</h3>
            <div className="chart-tabs">
              <button 
                className={`chart-tab ${selectedMetric === 'heartRate' ? 'active' : ''}`}
                onClick={() => setSelectedMetric('heartRate')}
              >
                Heart Rate
              </button>
              <button 
                className={`chart-tab ${selectedMetric === 'oxygen' ? 'active' : ''}`}
                onClick={() => setSelectedMetric('oxygen')}
              >
                Oxygen
              </button>
              <button 
                className={`chart-tab ${selectedMetric === 'bloodPressure' ? 'active' : ''}`}
                onClick={() => setSelectedMetric('bloodPressure')}
              >
                Blood Pressure
              </button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            {selectedMetric === 'bloodPressure' ? (
              <LineChart data={historyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="time" stroke="rgba(255,255,255,0.5)" fontSize={12} />
                <YAxis stroke="rgba(255,255,255,0.5)" fontSize={12} domain={[60, 160]} />
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(15, 23, 42, 0.95)', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px'
                  }}
                />
                <Line type="monotone" dataKey="systolic" stroke="#f43f5e" strokeWidth={2} dot={false} name="Systolic" />
                <Line type="monotone" dataKey="diastolic" stroke="#3b82f6" strokeWidth={2} dot={false} name="Diastolic" />
              </LineChart>
            ) : (
              <AreaChart data={historyData}>
                <defs>
                  <linearGradient id="colorMetric" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="time" stroke="rgba(255,255,255,0.5)" fontSize={12} />
                <YAxis 
                  stroke="rgba(255,255,255,0.5)" 
                  fontSize={12} 
                  domain={selectedMetric === 'heartRate' ? [50, 100] : [90, 100]} 
                />
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(15, 23, 42, 0.95)', 
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '8px'
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey={selectedMetric} 
                  stroke="#14b8a6" 
                  fill="url(#colorMetric)" 
                  strokeWidth={2} 
                />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>

        <div className="alerts-card">
          <div className="chart-header">
            <h3>Recent Alerts</h3>
            <button className="view-all-btn">View All</button>
          </div>
          <div className="alerts-list">
            {alertHistory.map((alert) => (
              <div key={alert.id} className={`alert-item ${alert.type}`}>
                <div className="alert-icon">
                  {alert.type === 'warning' && <AlertTriangle size={18} />}
                  {alert.type === 'success' && <CheckCircle size={18} />}
                  {alert.type === 'info' && <Bell size={18} />}
                </div>
                <div className="alert-content">
                  <p>{alert.message}</p>
                  <span>{alert.time}</span>
                </div>
                {alert.resolved && <span className="resolved-badge">Resolved</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HealthMonitor;

