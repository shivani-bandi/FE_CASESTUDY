import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Navbar({ user, onLogout }) {
  const [open, setOpen] = useState(false);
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
    <header className="navbar">
      <span className="brand">USER PORTFOLIO</span>
      <div className="user-menu">
        <button
          type="button"
          className="user-btn"
          onClick={() => setOpen((prev) => !prev)}
        >
          {user?.fullName || 'User'} &#9662;
        </button>
        {open && (
          <div className="dropdown">
            <button type="button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
