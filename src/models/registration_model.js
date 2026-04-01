const db = require("../config/db");

const registerForEvent = async (userId, eventId, ticketCount) => {
  const query = `
    INSERT INTO registrations (user_id, event_id, ticket_count)
    VALUES (?, ?, ?)
  `;
  const [result] = await db.execute(query, [
    userId,
    eventId,
    ticketCount,
  ]);
  return result;
};
const getUserRegistrations = async (userId) => {
  const query = `
    SELECT e.id, e.title, e.description, e.date, e.location, r.ticket_count
    FROM registrations r
    JOIN events e ON r.event_id = e.id
    WHERE r.user_id = ?
  `;

  const [rows] = await db.execute(query, [userId]);
  return rows;
};

module.exports = {
  registerForEvent,
  getUserRegistrations,
};