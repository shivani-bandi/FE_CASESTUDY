import { useNavigate } from 'react-router-dom';
import api from '../api';
import Navbar from '../components/Navbar';

export default function ThankYou({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // Clear local session even if backend is unreachable
    }
    onLogout();
    navigate('/');
  };

  return (
    <div>
      <Navbar user={user} onLogout={onLogout} />
      <div className="page-wrapper">
        <div className="card thankyou-card">
          <h1>Thank You, {user?.fullName || 'Guest'}!</h1>
          <p className="subtitle">Your details have been submitted successfully.</p>
          <div className="center-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => navigate('/user-details')}
            >
              User Details
            </button>
            <button
              type="button"
              className="btn-danger"
              onClick={handleLogout}
            >
              Logout Application
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
