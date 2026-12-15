import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import api from '../api';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const successMessage = location.state?.message;

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    try {
      const res = await api.post('/auth/login', {
        email: email.trim(),
        password,
      });
      setError('');
      onLogin(res.data.user);
      navigate('/user-details');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Is the backend running?');
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="card auth-card">
        <h1>Login</h1>
        {successMessage && <p className="success">{successMessage}</p>}

        <form onSubmit={handleSubmit} noValidate>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
            />
          </label>

          {error && <p className="error">{error}</p>}
          <button type="submit" className="btn-primary full-width">
            Login
          </button>
        </form>

        <p className="switch-text">
          Don&apos;t have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}
