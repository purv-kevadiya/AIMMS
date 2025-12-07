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
  const [verificationStep, setVerificationStep] = useState(0); // 0: not started, 1: code sent, 2: verified
  const [verificationCode, setVerificationCode] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [sendingCode, setSendingCode] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const sendVerificationCode = async () => {
    // Validate email field
    if (!formData.email || formData.email.trim() === '') {
      setError('Please enter your email address');
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setError('Please enter a valid email address');
      return;
    }
    
    setError('');
    setSendingCode(true);
    try {
      const response = await axios.post('http://localhost:5000/api/auth/send-verification', {
        email: formData.email.trim()
      });
      if (response.data.success) {
        setCodeSent(true);
        setVerificationStep(1);
        setError('');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send verification code to your email');
    } finally {
      setSendingCode(false);
    }
  };

  const verifyCode = async () => {
    if (verificationCode.length !== 4) {
      setError('Please enter a 4-digit code');
      return;
    }
    
    setError('');
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/auth/verify-code', {
        email: formData.email.trim(),
        code: verificationCode
      });
      if (response.data.success) {
        setVerificationStep(2);
        setStep(2); // Move to password step
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid verification code');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setError('');

    // Validate all required fields
    if (!formData.name || formData.name.trim() === '') {
      setError('Please enter your full name');
      return;
    }
    
    if (formData.name.trim().length < 2) {
      setError('Name must be at least 2 characters long');
      return;
    }
    
    if (!formData.email || formData.email.trim() === '') {
      setError('Please enter your email address');
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setError('Please enter a valid email address');
      return;
    }
    
    if (!formData.phone || formData.phone.trim() === '') {
      setError('Please enter your phone number');
      return;
    }
    
    // Phone validation
    const phoneRegex = /^(\+91|91|0)?[6-9]\d{9}$/;
    const cleanedPhone = formData.phone.replace(/\s+/g, '');
    if (!phoneRegex.test(cleanedPhone)) {
      setError('Please enter a valid Indian phone number');
      return;
    }
    
    if (!formData.dateOfBirth || formData.dateOfBirth.trim() === '') {
      setError('Please enter your date of birth');
      return;
    }
    
    // Date of birth validation
    const dob = new Date(formData.dateOfBirth);
    const today = new Date();
    if (dob >= today) {
      setError('Date of birth must be in the past');
      return;
    }
    
    // Age validation
    const age = today.getFullYear() - dob.getFullYear();
    const monthDiff = today.getMonth() - dob.getMonth();
    if (age < 13 || (age === 13 && monthDiff < 0)) {
      setError('You must be at least 13 years old to register');
      return;
    }
    
    if (!formData.password || formData.password.trim() === '') {
      setError('Please enter your password');
      return;
    }
    
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }
    
    if (!formData.confirmPassword || formData.confirmPassword.trim() === '') {
      setError('Please confirm your password');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (verificationStep !== 2) {
      setError('Please verify your email first');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', {
        ...formData,
        verificationCode
      });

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
                          required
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
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {verificationStep === 0 && (
                    <button 
                      type="button" 
                      className="auth-btn primary"
                      onClick={sendVerificationCode}
                      disabled={sendingCode || !formData.email.trim()}
                    >
                      {sendingCode ? (
                        <span className="loading-spinner" />
                      ) : (
                        <>
                          Send Email Verification Code
                          <ArrowRight size={20} />
                        </>
                      )}
                    </button>
                  )}

                  {verificationStep === 1 && (
                    <div className="form-group">
                      <label>Enter 4-Digit Verification Code</label>
                      <div className="input-wrapper">
                        <input
                          type="text"
                          maxLength="4"
                          placeholder="0000"
                          value={verificationCode}
                          onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ''))}
                          style={{ paddingLeft: '1rem', textAlign: 'center', letterSpacing: '0.5rem', fontSize: '1.25rem', fontWeight: '600' }}
                        />
                      </div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--neutral-400)', marginTop: '0.5rem', textAlign: 'center' }}>
                        Check your email inbox for the verification code (also check spam folder)
                      </p>
                      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                        <button 
                          type="button" 
                          className="auth-btn secondary"
                          onClick={() => {
                            setVerificationStep(0);
                            setVerificationCode('');
                            setCodeSent(false);
                          }}
                          style={{ flex: 1 }}
                        >
                          Change Email
                        </button>
                        <button 
                          type="button" 
                          className="auth-btn primary"
                          onClick={verifyCode}
                          disabled={verificationCode.length !== 4 || loading}
                          style={{ flex: 1 }}
                        >
                          {loading ? (
                            <span className="loading-spinner" />
                          ) : (
                            'Verify Code'
                          )}
                        </button>
                      </div>
                    </div>
                  )}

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
                        placeholder="Create a password (min 8 characters)"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        minLength="8"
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
                    <button 
                      type="button" 
                      className="auth-btn primary" 
                      onClick={handleSubmit}
                      disabled={loading || verificationStep !== 2 || !formData.password || formData.password.length < 8 || !formData.confirmPassword || formData.password !== formData.confirmPassword}
                    >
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

