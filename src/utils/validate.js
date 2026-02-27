function requireFields(body, fields) {
  const missing = fields.filter((f) => body[f] === undefined || body[f] === null || String(body[f]).trim() === '');
  return missing;
}

function isPositiveNumber(n) {
  const x = Number(n);
  return Number.isFinite(x) && x > 0;
}

module.exports = { requireFields, isPositiveNumber };
