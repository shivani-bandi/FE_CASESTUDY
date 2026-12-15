import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import Navbar from '../components/Navbar';

export default function UserDetails({ user, onLogout }) {
  const navigate = useNavigate();

  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('');
  const [city, setCity] = useState('');
  const [hobbies, setHobbies] = useState('');
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');

  useEffect(() => {
    api
      .get('/user-details')
      .then((res) => {
        const d = res.data?.details;
        if (d) {
          setAge(String(d.age));
          setPhone(d.phone);
          setGender(d.gender);
          setCity(d.city);
          setHobbies(d.hobbies);
        }
      })
      .catch(() => {
        // Ignore if not yet saved
      });
  }, []);

  const validate = () => {
    const newErrors = {};
    if (!age || Number(age) <= 18) {
      newErrors.age = 'Age must be greater than 18.';
    }
    if (!/^\d{10}$/.test(phone)) {
      newErrors.phone = 'Phone number must be exactly 10 digits.';
    }
    if (!gender) {
      newErrors.gender = 'Please select a gender.';
    }
    if (!city.trim() || /\d/.test(city)) {
      newErrors.city = 'City is required and cannot contain numbers.';
    }
    if (!hobbies.trim()) {
      newErrors.hobbies = 'Please enter your hobbies.';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await api.post('/user-details', {
        age: Number(age),
        phone,
        gender,
        city: city.trim(),
        hobbies: hobbies.trim(),
      });
      setErrors({});
      setApiError('');
      navigate('/welcome');
    } catch (err) {
      setApiError(
        err.response?.data?.message || 'Failed to save details. Is the backend running?'
      );
    }
  };

  return (
    <div>
      <Navbar user={user} onLogout={onLogout} />
      <div className="page-wrapper">
        <div className="card form-card">
          <h1>User Details</h1>
          <form onSubmit={handleSubmit} noValidate>
            <label>
              Age (greater than 18)
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Enter age"
              />
              {errors.age && <p className="error">{errors.age}</p>}
            </label>

            <label>
              Phone Number (10 digits)
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter 10-digit phone number"
              />
              {errors.phone && <p className="error">{errors.phone}</p>}
            </label>

            <label>
              Gender
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              {errors.gender && <p className="error">{errors.gender}</p>}
            </label>

            <label>
              City
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Enter city"
              />
              {errors.city && <p className="error">{errors.city}</p>}
            </label>

            <label>
              Hobbies
              <input
                type="text"
                value={hobbies}
                onChange={(e) => setHobbies(e.target.value)}
                placeholder="e.g., Reading, Music, Traveling"
              />
              {errors.hobbies && <p className="error">{errors.hobbies}</p>}
            </label>

            {apiError && <p className="error">{apiError}</p>}
            <button type="submit" className="btn-primary full-width">
              Submit &amp; Continue
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
