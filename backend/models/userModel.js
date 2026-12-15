import db from '../config/db.js';

export const findUserByEmail = (email) => {
  return db
    .prepare('SELECT * FROM users WHERE LOWER(email) = LOWER(?)')
    .get(email);
};

export const createUser = (fullName, email, passwordHash) => {
  const result = db
    .prepare('INSERT INTO users (full_name, email, password_hash) VALUES (?, ?, ?)')
    .run(fullName, email, passwordHash);

  return { id: Number(result.lastInsertRowid), fullName, email };
};
