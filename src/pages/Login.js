// c:\Users\OSIKA\Desktop\HUNTEX\LnBsite\src\pages\Login.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import '../styles/Login.css';

const Login = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [name, setName] = useState('');
  const [showPhoneForm, setShowPhoneForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { loginWithPhone, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handlePhoneSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (typeof loginWithPhone !== 'function') {
      setError('loginWithPhone is not available. Check AuthContext.');
      return;
    }
    try {
      setLoading(true);
      const result = await loginWithPhone(phoneNumber, name);
      if (result && result.success) navigate('/');
      else setError(result?.message || 'Login failed');
    } catch (err) {
      setError(err?.message || 'Unexpected error');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    const { credential } = credentialResponse;
    const decoded = jwtDecode(credential);
    const result = await loginWithGoogle(credential, decoded.name, decoded.email);
    if (result.success) {
      navigate('/');
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <h2 className="login-title">LnB</h2>
          <p className="login-subtitle">Find or provide local services</p>
        </div>

        {!showPhoneForm ? (
          <div className="login-actions">
            <button
              onClick={() => setShowPhoneForm(true)}
              className="btn btn-primary btn-block"
            >
              Login with Phone Number
            </button>

            <div className="login-divider">
              <div className="divider-line" />
              <span className="divider-text">or</span>
              <div className="divider-line" />
            </div>

            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => setError('Google login failed. Please try again.')}
              theme="outline"
              size="large"
              width="100%"
            />

            <button className="btn btn-outline btn-block btn-icon">
              <svg className="icon" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.666-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.787-.94 1.324-2.245 1.171-3.54-1.133.052-2.506.754-3.32 1.69-.731.844-1.377 2.194-1.207 3.488 1.26.091 2.544-.624 3.356-1.638z" />
              </svg>
              Continue with Apple
            </button>
          </div>
        ) : (
          <form onSubmit={handlePhoneSubmit} className="login-form">
            <div className="form-field">
              <label className="label">Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input"
              />
            </div>

            <div className="form-field">
              <label className="label">Phone Number</label>
              <input
                type="tel"
                required
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                className="input"
                placeholder="+1 (555) 123-4567"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`btn btn-primary btn-block ${loading ? 'btn-disabled' : ''}`}
            >
              {loading ? 'Please wait...' : 'Continue'}
            </button>

            {error && <div className="error-text">{error}</div>}

            <button
              type="button"
              onClick={() => setShowPhoneForm(false)}
              className="btn btn-link btn-block"
            >
              Back to other options
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;