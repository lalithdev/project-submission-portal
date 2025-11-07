import { useState } from 'react';
import { Button } from "./ui/Button";
import { Input } from './ui/input';
import { Eye, EyeOff, X, User, Lock, Shield } from 'lucide-react';
import '../styles/components/Auth.css';

export function LoginPage({ onLogin }) {
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!studentId || !password || !captcha) {
      setError('Please fill in all fields');
      return;
    }

    if (captcha !== '9 2 x 7 6 m') {
      setError('Invalid verification code');
      return;
    }

    onLogin();
  };

  return (
    <div className="auth-container">
      {/* Toast Messages */}
      {showSuccess && (
        <div className="toast success">
          <div className="toast-content">
            <svg viewBox="0 0 24 24" className="toast-icon">
              <path fill="currentColor" d="M20 6L9 17l-5-5 1.41-1.42L9 14.17l9.59-9.58L20 6z"/>
            </svg>
            <span>Logged out successfully</span>
            <button className="toast-close" onClick={() => setShowSuccess(false)}>
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="toast error">
          <div className="toast-content">
            <X className="toast-icon" />
            <span>{error}</span>
            <button className="toast-close" onClick={() => setError('')}>
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      <div className="auth-card">
        <div className="auth-logo">
          <img src="/logo.png" alt="Logo" className="auth-logo-img" />
        </div>

        <div className="auth-header">
          <h1>Project Submission</h1>
          <h2>Portal</h2>
          <p className="auth-subtitle">Student Login</p>
        </div>

        <form onSubmit={handleLogin} className="auth-form">
          <div className="form-group">
            <label>
              <User size={18} className="input-icon" />
              Student ID
            </label>
            <Input
              type="text"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="Enter your Student ID"
              className="input-with-icon"
            />
          </div>

          <div className="form-group">
            <label>
              <Lock size={18} className="input-icon" />
              Password
            </label>
            <div className="password-input">
              <Input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="input-with-icon"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="password-toggle"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>
              <Shield size={18} className="input-icon" />
              Security Verification
            </label>
            <div className="captcha-group">
              <div className="captcha-code" aria-label="Verification code">
                9 2 x 7 6 m
              </div>
              <Input
                type="text"
                value={captcha}
                onChange={(e) => setCaptcha(e.target.value)}
                placeholder="Enter code above"
                className="captcha-input"
              />
            </div>
          </div>

          <Button 
            type="submit"
            className="button-primary button-full button-lg"
          >
            Sign In
          </Button>

          <div className="auth-links">
            <a href="#forgot-password">Forgot Password?</a>
            <span className="auth-divider">•</span>
            <a href="#register">Register Account</a>
          </div>
        </form>

        <footer className="auth-footer">
          <p>© 2024 Project Submission Portal. All rights reserved.</p>
          <p className="auth-support">Need help? Contact <a href="mailto:support@projectportal.edu">support@projectportal.edu</a></p>
        </footer>
      </div>
    </div>
  );
}
