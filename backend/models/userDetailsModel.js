import db from '../config/db.js';

export const getUserDetailsByUserId = (userId) => {
  return db
    .prepare(
      'SELECT age, phone, gender, city, hobbies FROM user_details WHERE user_id = ?'
    )
    .get(userId);
};

export const saveUserDetails = (userId, { age, phone, gender, city, hobbies }) => {
  db.prepare(`
    INSERT INTO user_details (user_id, age, phone, gender, city, hobbies)
    VALUES (?, ?, ?, ?, ?, ?)
    ON CONFLICT(user_id) DO UPDATE SET
      age = excluded.age,
      phone = excluded.phone,
      gender = excluded.gender,
      city = excluded.city,
      hobbies = excluded.hobbies
  `).run(userId, age, phone, gender, city, hobbies);

  return getUserDetailsByUserId(userId);
};
