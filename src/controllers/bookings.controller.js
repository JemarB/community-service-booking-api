const Bookings = require('../models/bookings.model');
const Services = require('../models/services.model');
const { requireFields } = require('../utils/validate');

async function list(req, res, next) {
  try {
    const rows = await Bookings.listBookings();
    res.json(rows);
  } catch (e) { next(e); }
}

async function getOne(req, res, next) {
  try {
    const row = await Bookings.getBooking(req.params.id);
    if (!row) return res.status(404).json({ error: 'Booking not found' });
    res.json(row);
  } catch (e) { next(e); }
}

async function create(req, res, next) {
  try {
    const missing = requireFields(req.body, ['service_id', 'booking_datetime']);
    if (missing.length) return res.status(400).json({ error: 'Missing fields', missing });

    const service = await Services.getService(req.body.service_id);
    if (!service) return res.status(400).json({ error: 'Invalid service_id (service not found)' });

    if (!service.is_available) return res.status(400).json({ error: 'Service is not available' });

    // booking_datetime should be a MySQL DATETIME string e.g. "2026-02-26 14:30:00"
    const created = await Bookings.createBooking(req.body);
    res.status(201).json(created);
  } catch (e) { next(e); }
}

async function updateStatus(req, res, next) {
  try {
    const { status_id } = req.body;
    if (!status_id) return res.status(400).json({ error: 'Missing status_id' });

    const updated = await Bookings.updateBookingStatus(req.params.id, Number(status_id));
    if (!updated) return res.status(404).json({ error: 'Booking not found' });

    res.json(updated);
  } catch (e) { next(e); }
}

async function cancel(req, res, next) {
  try {
    const updated = await Bookings.cancelBooking(req.params.id);
    if (!updated) return res.status(404).json({ error: 'Booking not found' });

    // If it was not Scheduled, status will remain unchanged; keep message clear
    res.json(updated);
  } catch (e) { next(e); }
}

module.exports = { list, getOne, create, updateStatus, cancel };