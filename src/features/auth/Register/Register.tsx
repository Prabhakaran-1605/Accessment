import React, { useMemo, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { registerUser } from '../authSlice';
import './Register.css';

const Register: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    password: '',
    confirmPassword: '',
  });

  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showPasswordRules, setShowPasswordRules] = useState(false);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const authError = useAppSelector((state) => state.auth.error);

  const passwordChecks = useMemo(() => {
    const password = formData.password;

    return {
      minLength: password.length >= 6,
      hasLetter: /[A-Za-z]/.test(password),
      hasNumber: /\d/.test(password),
      hasSymbol: /[^A-Za-z0-9]/.test(password),
    };
  }, [formData.password]);

  const isPasswordValid =
    passwordChecks.minLength &&
    passwordChecks.hasLetter &&
    passwordChecks.hasNumber &&
    passwordChecks.hasSymbol;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.name || !formData.username || !formData.password || !formData.confirmPassword) {
      setError('All fields are required');
      return;
    }

    if (!isPasswordValid) {
      setError('Password must have at least 6 characters, 1 alphabet, 1 number and 1 symbol');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      await dispatch(
        registerUser({
          name: formData.name,
          username: formData.username,
          password: formData.password,
        })
      );

      navigate('/login');
    } catch {
      // authError from redux will be shown
    }
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <div className="register-header">
          <h2>Create Account</h2>
          <p>Join Social Feed</p>
        </div>

        {(error || authError) && (
          <div className="register-error">
            {error || authError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="register-form">
          <div className="register-group">
            <label>Full Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="register-group">
            <label>Username</label>
            <input
              type="text"
              value={formData.username}
              onChange={(e) =>
                setFormData({ ...formData, username: e.target.value })
              }
              placeholder="Choose a username"
              required
            />
          </div>

          <div className="register-group password-group">
            <label>Password</label>

            <div className="password-input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                onFocus={() => setShowPasswordRules(true)}
                onBlur={() => setTimeout(() => setShowPasswordRules(false), 150)}
                placeholder="Enter password"
                required
              />

              <button
                type="button"
                className="eye-button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M3 3L21 21"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M10.58 10.58C10.21 10.95 10 11.46 10 12C10 13.1 10.9 14 12 14C12.54 14 13.05 13.79 13.42 13.42"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M9.36 5.37C10.2 5.13 11.09 5 12 5C17 5 21 12 21 12C20.39 13.14 19.56 14.14 18.57 14.96"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M6.53 6.53C4.35 8 3 10.19 3 12C3 12 7 19 12 19C13.81 19 15.45 18.47 16.93 17.6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M2 12C2 12 5.64 5 12 5C18.36 5 22 12 22 12C22 12 18.36 19 12 19C5.64 19 2 12 2 12Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="3"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                )}
              </button>
            </div>

            {showPasswordRules && (
              <div className="password-rules-popup">
                <p className="rules-title">Password must contain:</p>
                <p className={passwordChecks.minLength ? 'valid' : 'invalid'}>
                  {passwordChecks.minLength ? '✓' : '✗'} Minimum 6 characters
                </p>
                <p className={passwordChecks.hasLetter ? 'valid' : 'invalid'}>
                  {passwordChecks.hasLetter ? '✓' : '✗'} At least 1 alphabet
                </p>
                <p className={passwordChecks.hasNumber ? 'valid' : 'invalid'}>
                  {passwordChecks.hasNumber ? '✓' : '✗'} At least 1 number
                </p>
                <p className={passwordChecks.hasSymbol ? 'valid' : 'invalid'}>
                  {passwordChecks.hasSymbol ? '✓' : '✗'} At least 1 symbol
                </p>
              </div>
            )}
          </div>

          <div className="register-group password-group">
            <label>Confirm Password</label>

            <div className="password-input-wrapper">
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    confirmPassword: e.target.value,
                  })
                }
                placeholder="Confirm password"
                required
              />

              <button
                type="button"
                className="eye-button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
              >
                {showConfirmPassword ? (
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M3 3L21 21"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M10.58 10.58C10.21 10.95 10 11.46 10 12C10 13.1 10.9 14 12 14C12.54 14 13.05 13.79 13.42 13.42"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M9.36 5.37C10.2 5.13 11.09 5 12 5C17 5 21 12 21 12C20.39 13.14 19.56 14.14 18.57 14.96"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M6.53 6.53C4.35 8 3 10.19 3 12C3 12 7 19 12 19C13.81 19 15.45 18.47 16.93 17.6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M2 12C2 12 5.64 5 12 5C18.36 5 22 12 22 12C22 12 18.36 19 12 19C5.64 19 2 12 2 12Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="3"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <button type="submit" className="register-button">
            Register
          </button>

          <div className="register-footer">
            <Link to="/login">Already have an account? Login</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;