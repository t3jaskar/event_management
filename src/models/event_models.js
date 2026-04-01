const db = require("../config/db");

// Create Event
const createEvent = async (
  title,
  description,
  date,
  time,
  location,
  category,
  price,
  isPrivate,
  userId
) => {
  const query = `
    INSERT INTO events 
    (title, description, date, time, location, category, price, is_private, user_id)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const [result] = await db.execute(query, [
    title,
    description,
    date,
    time,
    location,
    category,
    price,
    isPrivate,
    userId,
  ]);

  return result;
};

// Get all events
const getAllEvents = async () => {
  const query = "SELECT * FROM events";
  const [rows] = await db.execute(query);
  return rows;
};

// Update events
const updateEvent = async (id, title, description, date, location, userId) => {
  const query = `
    UPDATE events 
    SET title=?, description=?, date=?, location=? 
    WHERE id=? AND user_id=?
  `;
  const [result] = await db.execute(query, [
    title,
    description,
    date,
    location,
    id,
    userId,
  ]);
  return result;
};

//delete events model
const deleteEvent = async (id, userId) => {
  const query = "DELETE FROM events WHERE id=? AND user_id=?";
  const [result] = await db.execute(query, [id, userId]);
  return result;
};

//search
const searchEvents = async (filters) => {
  let query = "SELECT * FROM events WHERE is_private = false";
  let values = [];

  if (filters.location) {
    query += " AND location = ?";
    values.push(filters.location);
  }

  if (filters.category) {
    query += " AND category = ?";
    values.push(filters.category);
  }

  if (filters.date) {
    query += " AND date = ?";
    values.push(filters.date);
  }

  if (filters.keyword) {
    query += " AND (title LIKE ? OR description LIKE ?)";
    values.push(`%${filters.keyword}%`, `%${filters.keyword}%`);
  }

  const [rows] = await db.execute(query, values);
  return rows;
};

module.exports = {
  createEvent,
  getAllEvents,
  updateEvent,
  deleteEvent,
  searchEvents,
};