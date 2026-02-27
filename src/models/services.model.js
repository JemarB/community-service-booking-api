const db = require('../config/db');

async function listServices() {
  const [rows] = await db.query('SELECT * FROM services ORDER BY created_at DESC');
  return rows;
}

async function getService(id) {
  const [rows] = await db.query('SELECT * FROM services WHERE id = ?', [id]);
  return rows[0] || null;
}

async function createService(data) {
  const { name, description, price, estimated_minutes, is_available } = data;
  const [result] = await db.query(
    'INSERT INTO services (name, description, price, estimated_minutes, is_available) VALUES (?,?,?,?,?)',
    [name, description, price, estimated_minutes, is_available ? 1 : 0]
  );
  return getService(result.insertId);
}

async function updateService(id, data) {
  const { name, description, price, estimated_minutes, is_available } = data;
  await db.query(
    'UPDATE services SET name=?, description=?, price=?, estimated_minutes=?, is_available=? WHERE id=?',
    [name, description, price, estimated_minutes, is_available ? 1 : 0, id]
  );
  return getService(id);
}

async function deleteService(id) {
  const [result] = await db.query('DELETE FROM services WHERE id=?', [id]);
  return result.affectedRows > 0;
}

module.exports = { listServices, getService, createService, updateService, deleteService };
