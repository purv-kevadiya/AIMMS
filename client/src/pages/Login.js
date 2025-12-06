import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight,
  Heart,
  Shield,
  Activity,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../App';
import axios from 'axios';
import './Auth.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password
      });

      if (response.data.success) {
        localStorage.setItem('aimms_token', response.data.token);
        login(response.data.user);
        navigate('/');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Demo login for testing
  const handleDemoLogin = () => {
    login({
      id: 'demo-user',
      name: 'John Doe',
      email: 'john@example.com'
    });
    navigate('/');
  };

  return (
    <div className="auth-page">
      <div className="auth-background">
        <div className="bg-gradient-1" />
        <div className="bg-gradient-2" />
        <div className="bg-gradient-3" />
      </div>

      <div className="auth-container">
        <div className="auth-left">
          <div className="brand">
            <div className="brand-logo">
              <Sparkles size={40} />
            </div>
            <h1>AIMMS</h1>
            <p>AI Medical Management System</p>
          </div>

          <div className="features-list">
            <div className="feature-item">
              <div className="feature-icon">
                <Heart size={24} />
              </div>
              <div>
                <h4>24/7 Health Monitoring</h4>
                <p>Real-time vital signs tracking</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <Activity size={24} />
              </div>
              <div>
                <h4>AI-Powered Analysis</h4>
                <p>Smart medical report analysis</p>
              </div>
            </div>
            <div className="feature-item">
              <div className="feature-icon">
                <Shield size={24} />
              </div>
              <div>
                <h4>Secure & Private</h4>
                <p>Your data is fully encrypted</p>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-right">
          <div className="auth-form-container">
            <div className="auth-header">
              <h2>Welcome Back</h2>
              <p>Sign in to access your health dashboard</p>
            </div>

            {error && (
              <div className="auth-error">
                <AlertCircle size={18} />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label>Email Address</label>
                <div className="input-wrapper">
                  <Mail size={20} />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Password</label>
                <div className="input-wrapper">
                  <Lock size={20} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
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
              </div>

              <div className="form-options">
                <label className="remember-me">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
                <Link to="/forgot-password" className="forgot-link">
                  Forgot password?
                </Link>
              </div>

              <button type="submit" className="auth-btn primary" disabled={loading}>
                {loading ? (
                  <span className="loading-spinner" />
                ) : (
                  <>
                    Sign In
                    <ArrowRight size={20} />
                  </>
                )}
              </button>

              <div className="divider">
                <span>or</span>
              </div>

              <button type="button" className="auth-btn demo" onClick={handleDemoLogin}>
                <Sparkles size={20} />
                Try Demo Account
              </button>
            </form>

            <p className="auth-footer">
              Don't have an account?{' '}
              <Link to="/register">Create Account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;

