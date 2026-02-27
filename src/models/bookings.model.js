const db = require('../config/db');

const PREDEFINED_USER_ID = 1;

async function listBookings() {
  const [rows] = await db.query(
    `SELECT b.id, b.user_id, b.service_id, b.status_id,
            bs.status_name AS status,
            b.booking_datetime, b.notes, b.created_at, b.updated_at,
            s.name AS service_name
     FROM bookings b
     JOIN services s ON s.id = b.service_id
     JOIN booking_status bs ON bs.id = b.status_id
     WHERE b.user_id = ?
     ORDER BY b.created_at DESC`,
    [PREDEFINED_USER_ID]
  );
  return rows;
}

async function getBooking(id) {
  const [rows] = await db.query(
    `SELECT b.id, b.user_id, b.service_id, b.status_id,
            bs.status_name AS status,
            b.booking_datetime, b.notes, b.created_at, b.updated_at,
            s.name AS service_name
     FROM bookings b
     JOIN services s ON s.id = b.service_id
     JOIN booking_status bs ON bs.id = b.status_id
     WHERE b.id = ? AND b.user_id = ?`,
    [id, PREDEFINED_USER_ID]
  );
  return rows[0] || null;
}

async function createBooking({ service_id, booking_datetime, notes }) {
  // status_id = 1 => Scheduled
  const [result] = await db.query(
    'INSERT INTO bookings (user_id, service_id, status_id, booking_datetime, notes) VALUES (?,?,?,?,?)',
    [PREDEFINED_USER_ID, service_id, 1, booking_datetime, notes || null]
  );
  return getBooking(result.insertId);
}

async function updateBookingStatus(id, status_id) {
  await db.query(
    'UPDATE bookings SET status_id = ? WHERE id = ? AND user_id = ?',
    [status_id, id, PREDEFINED_USER_ID]
  );
  return getBooking(id);
}

async function cancelBooking(id) {
  // Cancelled = 3, but only if currently Scheduled = 1
  await db.query(
    'UPDATE bookings SET status_id = 3 WHERE id = ? AND user_id = ? AND status_id = 1',
    [id, PREDEFINED_USER_ID]
  );
  return getBooking(id);
}

module.exports = { listBookings, getBooking, createBooking, updateBookingStatus, cancelBooking };