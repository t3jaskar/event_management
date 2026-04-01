const db = require("../config/db");

// Create User
const createUser = async (name, email, password) => {
  const query = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
  const [result] = await db.execute(query, [name, email, password]);
  return result;
};

// Find user by email
const findUserByEmail = async (email) => {
  const query = "SELECT * FROM users WHERE email = ?";
  const [rows] = await db.execute(query, [email]);
  return rows;
};

module.exports = {
  createUser,
  findUserByEmail,
};