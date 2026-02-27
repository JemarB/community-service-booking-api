function errorHandler(err, req, res, next) {
  console.error(err);

  const status = err.statusCode || 500;

  res.status(status).json({
    error: status === 500 ? 'Server error' : 'Request error',
    detail: err.message || 'An unexpected error occurred'
  });
}

module.exports = errorHandler;