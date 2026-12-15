import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';

export default function Welcome({ user, onLogout }) {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios
      .get('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to fetch data from API.');
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <Navbar user={user} onLogout={onLogout} />
      <div className="page-wrapper">
        <div className="card table-card">
          <h1>Welcome, {user?.fullName || 'Guest'}</h1>

          {loading && <p>Loading...</p>}
          {error && <p className="error">{error}</p>}

          {!loading && !error && (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>City</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((item) => (
                    <tr key={item.id}>
                      <td>{item.id}</td>
                      <td>{item.name}</td>
                      <td>{item.username}</td>
                      <td>{item.email}</td>
                      <td>{item.phone}</td>
                      <td>{item.address?.city}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="right-actions">
            <button
              type="button"
              className="btn-primary"
              onClick={() => navigate('/thank-you')}
            >
              Continue to Thank You
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
