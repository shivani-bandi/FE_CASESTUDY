import {
  getUserDetailsByUserId,
  saveUserDetails,
} from '../models/userDetailsModel.js';

export const getDetails = (req, res) => {
  const details = getUserDetailsByUserId(req.user.id) || null;
  res.json({ details });
};

export const saveDetails = (req, res) => {
  const { age, phone, gender, city, hobbies } = req.body;

  if (!age || Number(age) <= 18) {
    return res.status(400).json({ message: 'Age must be greater than 18.' });
  }
  if (!/^\d{10}$/.test(String(phone || ''))) {
    return res.status(400).json({ message: 'Phone number must be exactly 10 digits.' });
  }
  if (!gender) {
    return res.status(400).json({ message: 'Please select a gender.' });
  }
  if (!city?.trim() || /\d/.test(city)) {
    return res.status(400).json({ message: 'City is required and cannot contain numbers.' });
  }
  if (!hobbies?.trim()) {
    return res.status(400).json({ message: 'Please enter your hobbies.' });
  }

  const saved = saveUserDetails(req.user.id, {
    age: Number(age),
    phone: String(phone),
    gender,
    city: city.trim(),
    hobbies: hobbies.trim(),
  });

  res.json({ message: 'User details saved', details: saved });
};
