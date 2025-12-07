import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../App';
import { 
  Activity, 
  Heart, 
  Thermometer, 
  Droplets,
  TrendingUp,
  TrendingDown,
  FileText,
  Stethoscope,
  Bell,
  Calendar,
  Clock,
  AlertCircle,
  CheckCircle,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './Dashboard.css';

// Sample data
const heartRateData = [
  { time: '00:00', value: 72 },
  { time: '04:00', value: 68 },
  { time: '08:00', value: 75 },
  { time: '12:00', value: 82 },
  { time: '16:00', value: 78 },
  { time: '20:00', value: 74 },
  { time: '23:59', value: 70 },
];

const bloodPressureData = [
  { time: 'Mon', systolic: 120, diastolic: 80 },
  { time: 'Tue', systolic: 118, diastolic: 78 },
  { time: 'Wed', systolic: 122, diastolic: 82 },
  { time: 'Thu', systolic: 119, diastolic: 79 },
  { time: 'Fri', systolic: 121, diastolic: 81 },
  { time: 'Sat', systolic: 117, diastolic: 77 },
  { time: 'Sun', systolic: 120, diastolic: 80 },
];

const recentActivities = [
  { id: 1, icon: FileText, title: 'Blood Report Analyzed', desc: 'AI found 2 items requiring attention', time: '10 min ago', color: 'warning' },
  { id: 2, icon: Stethoscope, title: 'Dr. AI Cardiologist', desc: 'Consultation completed successfully', time: '1 hour ago', color: 'success' },
  { id: 3, icon: Bell, title: 'Medication Reminder', desc: 'Take Vitamin D3 - 1000 IU', time: '2 hours ago', color: 'primary' },
  { id: 4, icon: Activity, title: 'Heart Rate Alert', desc: 'Elevated heart rate detected during exercise', time: '3 hours ago', color: 'danger' },
];

const upcomingReminders = [
  { id: 1, title: 'Morning Medication', time: '08:00 AM', type: 'medication' },
  { id: 2, title: 'Blood Sugar Check', time: '10:00 AM', type: 'checkup' },
  { id: 3, title: 'Dr. Consultation', time: '02:00 PM', type: 'appointment' },
  { id: 4, title: 'Evening Walk', time: '06:00 PM', type: 'activity' },
];

const quickActions = [
  { icon: Stethoscope, label: 'Talk to AI Doctor', path: '/ai-doctors', color: 'violet' },
  { icon: FileText, label: 'Analyze Report', path: '/report-analyzer', color: 'secondary' },
  { icon: Activity, label: 'Health Monitor', path: '/health-monitor', color: 'success' },
  { icon: AlertCircle, label: 'Emergency SOS', path: '/emergency', color: 'danger' },
];

function Dashboard() {
  const { user } = useAuth();
  const [showNotifications, setShowNotifications] = React.useState(false);
  const notifications = [
    { id: 1, title: 'Medication Reminder', message: 'Take Vitamin D3 at 10:00 AM', time: '2 min ago', read: false },
    { id: 2, title: 'Lab Report Ready', message: 'Your blood test results are available', time: '1 hour ago', read: false },
    { id: 3, title: 'Appointment Reminder', message: 'Dr. Consultation at 2:00 PM today', time: '3 hours ago', read: false },
  ];
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="welcome-section">
          <h1>Welcome back, {user?.name || 'User'}! 👋</h1>
          <p>Here's your health overview for today</p>
        </div>
        <div className="header-actions">
          <div className="notification-wrapper">
            <button 
              className="notification-btn" 
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <Bell size={20} />
              {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
            </button>
            {showNotifications && (
              <div className="notifications-dropdown">
                <div className="notifications-header">
                  <h3>Notifications</h3>
                  <button onClick={() => setShowNotifications(false)}>×</button>
                </div>
                <div className="notifications-list">
                  {notifications.map(notif => (
                    <div key={notif.id} className={`notification-item ${notif.read ? 'read' : ''}`}>
                      <div className="notification-content">
                        <h4>{notif.title}</h4>
                        <p>{notif.message}</p>
                        <span className="notification-time">{notif.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="date-display">
            <Calendar size={18} />
            <span>{new Date().toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </div>
      </div>

      {/* AI Health Summary Card */}
      <div className="ai-summary-card">
        <div className="ai-summary-header">
          <div className="ai-icon">
            <Sparkles size={24} />
          </div>
          <div>
            <h3>AI Health Summary</h3>
            <p>Based on your latest health data</p>
          </div>
        </div>
        <div className="ai-summary-content">
          <p>
            Your overall health score is <strong>87/100</strong>. Your heart rate has been stable, 
            and blood pressure readings are within normal range. Consider increasing water intake 
            and maintaining your current exercise routine.
          </p>
        </div>
        <div className="ai-summary-actions">
          <Link to="/ai-doctors" className="btn btn-primary">
            <Stethoscope size={18} />
            Consult AI Doctor
          </Link>
          <Link to="/health-monitor" className="btn btn-secondary">
            View Details
          </Link>
        </div>
      </div>

      {/* Vital Stats */}
      <div className="vital-stats-grid">
        <div className="vital-card heart-rate">
          <div className="vital-header">
            <div className="vital-icon">
              <Heart size={24} />
            </div>
            <div className="vital-trend up">
              <TrendingUp size={16} />
              <span>2%</span>
            </div>
          </div>
          <div className="vital-value">
            <span className="number">72</span>
            <span className="unit">bpm</span>
          </div>
          <div className="vital-label">Heart Rate</div>
          <div className="vital-status normal">Normal</div>
          <div className="vital-sparkline">
            <ResponsiveContainer width="100%" height={40}>
              <AreaChart data={heartRateData}>
                <defs>
                  <linearGradient id="heartGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="value" stroke="#f43f5e" fill="url(#heartGradient)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="vital-card blood-pressure">
          <div className="vital-header">
            <div className="vital-icon">
              <Activity size={24} />
            </div>
            <div className="vital-trend down">
              <TrendingDown size={16} />
              <span>3%</span>
            </div>
          </div>
          <div className="vital-value">
            <span className="number">120/80</span>
            <span className="unit">mmHg</span>
          </div>
          <div className="vital-label">Blood Pressure</div>
          <div className="vital-status normal">Optimal</div>
        </div>

        <div className="vital-card temperature">
          <div className="vital-header">
            <div className="vital-icon">
              <Thermometer size={24} />
            </div>
            <div className="vital-trend stable">
              <span>Stable</span>
            </div>
          </div>
          <div className="vital-value">
            <span className="number">98.6</span>
            <span className="unit">°F</span>
          </div>
          <div className="vital-label">Temperature</div>
          <div className="vital-status normal">Normal</div>
        </div>

        <div className="vital-card oxygen">
          <div className="vital-header">
            <div className="vital-icon">
              <Droplets size={24} />
            </div>
            <div className="vital-trend up">
              <TrendingUp size={16} />
              <span>1%</span>
            </div>
          </div>
          <div className="vital-value">
            <span className="number">98</span>
            <span className="unit">%</span>
          </div>
          <div className="vital-label">Oxygen Level</div>
          <div className="vital-status excellent">Excellent</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="quick-actions-grid">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Link key={action.path} to={action.path} className={`quick-action-card ${action.color}`}>
                <div className="action-icon">
                  <Icon size={28} />
                </div>
                <span>{action.label}</span>
                <ChevronRight size={20} className="arrow" />
              </Link>
            );
          })}
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        <div className="chart-container">
          <div className="chart-header">
            <h3>Heart Rate Trend</h3>
            <select className="chart-select">
              <option>Today</option>
              <option>This Week</option>
              <option>This Month</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={heartRateData}>
              <defs>
                <linearGradient id="colorHeart" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#14b8a6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="time" stroke="rgba(255,255,255,0.5)" fontSize={12} />
              <YAxis stroke="rgba(255,255,255,0.5)" fontSize={12} domain={[60, 90]} />
              <Tooltip 
                contentStyle={{ 
                  background: 'rgba(15, 23, 42, 0.9)', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px'
                }}
              />
              <Area type="monotone" dataKey="value" stroke="#14b8a6" fill="url(#colorHeart)" strokeWidth={3} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <div className="chart-header">
            <h3>Blood Pressure</h3>
            <select className="chart-select">
              <option>This Week</option>
              <option>This Month</option>
              <option>3 Months</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={bloodPressureData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="time" stroke="rgba(255,255,255,0.5)" fontSize={12} />
              <YAxis stroke="rgba(255,255,255,0.5)" fontSize={12} domain={[60, 140]} />
              <Tooltip 
                contentStyle={{ 
                  background: 'rgba(15, 23, 42, 0.9)', 
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '8px'
                }}
              />
              <Line type="monotone" dataKey="systolic" stroke="#f43f5e" strokeWidth={3} dot={{ fill: '#f43f5e', r: 4 }} />
              <Line type="monotone" dataKey="diastolic" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="bottom-section">
        {/* Recent Activities */}
        <div className="activities-card">
          <div className="section-header">
            <h3>Recent Activities</h3>
            <Link to="/health-records" className="view-all">View All</Link>
          </div>
          <div className="activities-list">
            {recentActivities.map((activity) => {
              const Icon = activity.icon;
              return (
                <div key={activity.id} className="activity-item">
                  <div className={`activity-icon ${activity.color}`}>
                    <Icon size={18} />
                  </div>
                  <div className="activity-content">
                    <h4>{activity.title}</h4>
                    <p>{activity.desc}</p>
                  </div>
                  <span className="activity-time">
                    <Clock size={14} />
                    {activity.time}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Reminders */}
        <div className="reminders-card">
          <div className="section-header">
            <h3>Today's Schedule</h3>
            <Link to="/medications" className="view-all">Manage</Link>
          </div>
          <div className="reminders-list">
            {upcomingReminders.map((reminder) => (
              <div key={reminder.id} className="reminder-item">
                <div className={`reminder-checkbox ${reminder.id === 1 ? 'completed' : ''}`}>
                  {reminder.id === 1 ? <CheckCircle size={20} /> : <div className="checkbox" />}
                </div>
                <div className="reminder-content">
                  <h4>{reminder.title}</h4>
                  <span className="reminder-time">{reminder.time}</span>
                </div>
                <span className={`reminder-type ${reminder.type}`}>{reminder.type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

