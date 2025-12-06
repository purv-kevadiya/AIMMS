import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight,
  User,
  Phone,
  Calendar,
  AlertCircle,
  CheckCircle
} from 'lucide-react';
import { useAuth } from '../App';
import axios from 'axios';
import './Auth.css';

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', formData);

      if (response.data.success) {
        localStorage.setItem('aimms_token', response.data.token);
        login(response.data.user);
        navigate('/');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const passwordStrength = () => {
    const password = formData.password;
    if (password.length === 0) return 0;
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    return strength;
  };

  const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong'];
  const strengthColors = ['#ef4444', '#f59e0b', '#14b8a6', '#10b981'];

  return (
    <div className="auth-page">
      <div className="auth-background">
        <div className="bg-gradient-1" />
        <div className="bg-gradient-2" />
        <div className="bg-gradient-3" />
      </div>

      <div className="auth-container register">
        <div className="auth-left">
          <div className="brand">
            <div className="brand-logo">
              <Sparkles size={40} />
            </div>
            <h1>AIMMS</h1>
            <p>AI Medical Management System</p>
          </div>

          <div className="register-benefits">
            <h3>Why Join AIMMS?</h3>
            <ul>
              <li><CheckCircle size={18} /> Free 24/7 health monitoring</li>
              <li><CheckCircle size={18} /> AI-powered medical report analysis</li>
              <li><CheckCircle size={18} /> Chat with AI doctors anytime</li>
              <li><CheckCircle size={18} /> Secure health records storage</li>
              <li><CheckCircle size={18} /> Smart medication reminders</li>
              <li><CheckCircle size={18} /> Emergency SOS feature</li>
            </ul>
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-form-container">
            <div className="auth-header">
              <h2>Create Account</h2>
              <p>Join AIMMS for better health management</p>
            </div>

            {/* Progress Steps */}
            <div className="register-steps">
              <div className={`step ${step >= 1 ? 'active' : ''}`}>
                <span>1</span>
                <p>Personal Info</p>
              </div>
              <div className="step-line" />
              <div className={`step ${step >= 2 ? 'active' : ''}`}>
                <span>2</span>
                <p>Security</p>
              </div>
            </div>

            {error && (
              <div className="auth-error">
                <AlertCircle size={18} />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
              {step === 1 && (
                <>
                  <div className="form-group">
                    <label>Full Name</label>
                    <div className="input-wrapper">
                      <User size={20} />
                      <input
                        type="text"
                        name="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Email Address</label>
                    <div className="input-wrapper">
                      <Mail size={20} />
                      <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Phone Number</label>
                      <div className="input-wrapper">
                        <Phone size={20} />
                        <input
                          type="tel"
                          name="phone"
                          placeholder="Phone number"
                          value={formData.phone}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Date of Birth</label>
                      <div className="input-wrapper">
                        <Calendar size={20} />
                        <input
                          type="date"
                          name="dateOfBirth"
                          value={formData.dateOfBirth}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                  </div>

                  <button 
                    type="button" 
                    className="auth-btn primary"
                    onClick={() => setStep(2)}
                  >
                    Continue
                    <ArrowRight size={20} />
                  </button>
                </>
              )}

              {step === 2 && (
                <>
                  <div className="form-group">
                    <label>Password</label>
                    <div className="input-wrapper">
                      <Lock size={20} />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        placeholder="Create a password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                      />
                      <button
                        type="button"
                        className="toggle-password"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                    {formData.password && (
                      <div className="password-strength">
                        <div className="strength-bar">
                          {[...Array(4)].map((_, i) => (
                            <div 
                              key={i} 
                              className={`strength-segment ${i < passwordStrength() ? 'active' : ''}`}
                              style={{ backgroundColor: i < passwordStrength() ? strengthColors[passwordStrength() - 1] : '' }}
                            />
                          ))}
                        </div>
                        <span style={{ color: strengthColors[passwordStrength() - 1] }}>
                          {strengthLabels[passwordStrength() - 1] || 'Very Weak'}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="form-group">
                    <label>Confirm Password</label>
                    <div className="input-wrapper">
                      <Lock size={20} />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="confirmPassword"
                        placeholder="Confirm your password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="terms-checkbox">
                    <input type="checkbox" id="terms" required />
                    <label htmlFor="terms">
                      I agree to the <a href="/terms">Terms of Service</a> and{' '}
                      <a href="/privacy">Privacy Policy</a>
                    </label>
                  </div>

                  <div className="form-buttons">
                    <button 
                      type="button" 
                      className="auth-btn secondary"
                      onClick={() => setStep(1)}
                    >
                      Back
                    </button>
                    <button type="submit" className="auth-btn primary" disabled={loading}>
                      {loading ? (
                        <span className="loading-spinner" />
                      ) : (
                        <>
                          Create Account
                          <ArrowRight size={20} />
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
            </form>

            <p className="auth-footer">
              Already have an account?{' '}
              <Link to="/login">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;

