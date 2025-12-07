import React, { useState, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import HealthMonitor from './pages/HealthMonitor';
import ReportAnalyzer from './pages/ReportAnalyzer';
import AIDoctors from './pages/AIDoctors';
import Medications from './pages/Medications';
import SymptomChecker from './pages/SymptomChecker';
import EmergencySOS from './pages/EmergencySOS';
import MentalHealth from './pages/MentalHealth';
import HealthRecords from './pages/HealthRecords';
import DrugInteraction from './pages/DrugInteraction';
import NutritionPlanner from './pages/NutritionPlanner';
import VaccinationTracker from './pages/VaccinationTracker';
import FirstAidGuide from './pages/FirstAidGuide';
import LabBooking from './pages/LabBooking';
import Telemedicine from './pages/Telemedicine';
import InsuranceClaim from './pages/InsuranceClaim';
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import './App.css';

// Auth Context
export const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('aimms_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('aimms_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('aimms_user');
    localStorage.removeItem('aimms_token');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <Router>
        <div className="app">
          {user && (
            <Sidebar 
              collapsed={sidebarCollapsed} 
              onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} 
            />
          )}
          <main className={`main-content ${sidebarCollapsed ? 'expanded' : ''} ${!user ? 'no-sidebar' : ''}`}>
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
              <Route path="/register" element={user ? <Navigate to="/" replace /> : <Register />} />
              <Route path="/forgot-password" element={user ? <Navigate to="/" replace /> : <ForgotPassword />} />
              
              {/* Protected Routes */}
              <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/health-monitor" element={<ProtectedRoute><HealthMonitor /></ProtectedRoute>} />
              <Route path="/report-analyzer" element={<ProtectedRoute><ReportAnalyzer /></ProtectedRoute>} />
              <Route path="/ai-doctors" element={<ProtectedRoute><AIDoctors /></ProtectedRoute>} />
              <Route path="/medications" element={<ProtectedRoute><Medications /></ProtectedRoute>} />
              <Route path="/symptom-checker" element={<ProtectedRoute><SymptomChecker /></ProtectedRoute>} />
              <Route path="/emergency" element={<ProtectedRoute><EmergencySOS /></ProtectedRoute>} />
              <Route path="/mental-health" element={<ProtectedRoute><MentalHealth /></ProtectedRoute>} />
              <Route path="/health-records" element={<ProtectedRoute><HealthRecords /></ProtectedRoute>} />
              <Route path="/drug-interaction" element={<ProtectedRoute><DrugInteraction /></ProtectedRoute>} />
              <Route path="/nutrition" element={<ProtectedRoute><NutritionPlanner /></ProtectedRoute>} />
              <Route path="/vaccinations" element={<ProtectedRoute><VaccinationTracker /></ProtectedRoute>} />
              <Route path="/first-aid" element={<ProtectedRoute><FirstAidGuide /></ProtectedRoute>} />
              <Route path="/lab-booking" element={<ProtectedRoute><LabBooking /></ProtectedRoute>} />
              <Route path="/telemedicine" element={<ProtectedRoute><Telemedicine /></ProtectedRoute>} />
              <Route path="/insurance" element={<ProtectedRoute><InsuranceClaim /></ProtectedRoute>} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthContext.Provider>
  );
}

export default App;
