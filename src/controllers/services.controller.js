const Services = require('../models/services.model');
const { requireFields, isPositiveNumber } = require('../utils/validate');

async function list(req, res, next) {
  try {
    const rows = await Services.listServices();
    res.json(rows);
  } catch (e) { next(e); }
}

async function getOne(req, res, next) {
  try {
    const row = await Services.getService(req.params.id);
    if (!row) return res.status(404).json({ error: 'Service not found' });
    res.json(row);
  } catch (e) { next(e); }
}

async function create(req, res, next) {
  try {
    const missing = requireFields(req.body, ['name', 'description', 'price', 'estimated_minutes', 'is_available']);
    if (missing.length) return res.status(400).json({ error: 'Missing fields', missing });

    if (!isPositiveNumber(req.body.price) || !Number.isInteger(Number(req.body.estimated_minutes))) {
      return res.status(400).json({ error: 'Invalid price or estimated_minutes' });
    }

    const created = await Services.createService(req.body);
    res.status(201).json(created);
  } catch (e) { next(e); }
}

async function update(req, res, next) {
  try {
    const existing = await Services.getService(req.params.id);
    if (!existing) return res.status(404).json({ error: 'Service not found' });

    const missing = requireFields(req.body, ['name', 'description', 'price', 'estimated_minutes', 'is_available']);
    if (missing.length) return res.status(400).json({ error: 'Missing fields', missing });

    if (!isPositiveNumber(req.body.price) || !Number.isInteger(Number(req.body.estimated_minutes))) {
      return res.status(400).json({ error: 'Invalid price or estimated_minutes' });
    }

    const updated = await Services.updateService(req.params.id, req.body);
    res.json(updated);
  } catch (e) { next(e); }
}

async function remove(req, res, next) {
  try {
    const ok = await Services.deleteService(req.params.id);
    if (!ok) return res.status(404).json({ error: 'Service not found' });
    res.json({ message: 'Service deleted' });
  } catch (e) { next(e); }
}

module.exports = { list, getOne, create, update, remove };
