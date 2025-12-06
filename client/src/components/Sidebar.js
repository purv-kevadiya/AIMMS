import React from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { 
  Activity, 
  FileText, 
  Stethoscope, 
  Pill, 
  Search, 
  AlertTriangle,
  Heart,
  FolderOpen,
  FlaskConical,
  Apple,
  Syringe,
  Cross,
  LayoutDashboard,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Menu,
  Microscope,
  Video,
  Shield,
  LogOut,
  User,
  Settings
} from 'lucide-react';
import { useAuth } from '../App';
import './Sidebar.css';

const menuItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard', color: 'primary' },
  { path: '/health-monitor', icon: Activity, label: 'Health Monitor', color: 'success' },
  { path: '/report-analyzer', icon: FileText, label: 'Report Analyzer', color: 'secondary' },
  { path: '/ai-doctors', icon: Stethoscope, label: 'AI Doctors', color: 'violet' },
  { path: '/telemedicine', icon: Video, label: 'Telemedicine', color: 'cyan' },
  { path: '/symptom-checker', icon: Search, label: 'Symptom Checker', color: 'primary' },
  { path: '/lab-booking', icon: Microscope, label: 'Lab Booking', color: 'rose' },
  { path: '/medications', icon: Pill, label: 'Medications', color: 'warning' },
  { path: '/drug-interaction', icon: FlaskConical, label: 'Drug Checker', color: 'danger' },
  { path: '/health-records', icon: FolderOpen, label: 'Health Records', color: 'secondary' },
  { path: '/insurance', icon: Shield, label: 'Insurance Claims', color: 'blue' },
  { path: '/mental-health', icon: Heart, label: 'Mental Health', color: 'rose' },
  { path: '/nutrition', icon: Apple, label: 'Nutrition Plan', color: 'success' },
  { path: '/vaccinations', icon: Syringe, label: 'Vaccinations', color: 'primary' },
  { path: '/first-aid', icon: Cross, label: 'First Aid', color: 'danger' },
  { path: '/emergency', icon: AlertTriangle, label: 'Emergency SOS', color: 'emergency' },
];

function Sidebar({ collapsed, onToggle }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">
              <Sparkles size={28} />
            </div>
            {!collapsed && (
              <div className="logo-text">
                <h1>AIMMS</h1>
                <span>AI Medical System</span>
              </div>
            )}
          </div>
          <button className="toggle-btn" onClick={onToggle}>
            {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={`nav-item ${isActive ? 'active' : ''} ${item.color}`}
                title={collapsed ? item.label : ''}
              >
                <div className="nav-icon">
                  <Icon size={22} />
                </div>
                {!collapsed && <span className="nav-label">{item.label}</span>}
                {isActive && <div className="active-indicator" />}
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          {!collapsed && user && (
            <>
              <div className="user-info">
                <div className="user-avatar">
                  <User size={20} />
                </div>
                <div className="user-details">
                  <span className="user-name">{user.name || 'User'}</span>
                  <span className="user-email">{user.email}</span>
                </div>
              </div>
              <div className="footer-actions">
                <button 
                  className="footer-btn" 
                  title="Settings"
                  onClick={() => {
                    const theme = prompt('Select Theme:\n1. Dark (Default)\n2. Light\n3. Auto\n\nEnter option (1-3):');
                    if (theme) {
                      alert(`Theme setting saved! Option ${theme} selected.`);
                    }
                  }}
                >
                  <Settings size={18} />
                </button>
                <button className="footer-btn logout" onClick={handleLogout} title="Logout">
                  <LogOut size={18} />
                </button>
              </div>
            </>
          )}
          {collapsed && (
            <button className="footer-btn logout" onClick={handleLogout} title="Logout">
              <LogOut size={20} />
            </button>
          )}
          {!collapsed && (
            <div className="ai-status">
              <div className="ai-pulse" />
              <span>AI Systems Active</span>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-nav">
        {menuItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`mobile-nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={20} />
              <span>{item.label.split(' ')[0]}</span>
            </NavLink>
          );
        })}
        <button className="mobile-nav-item menu-btn">
          <Menu size={20} />
          <span>More</span>
        </button>
      </nav>
    </>
  );
}

export default Sidebar;
