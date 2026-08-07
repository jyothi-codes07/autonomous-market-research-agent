// Catches requests to routes that don't exist
function notFound(req, res, next) {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`
  });
}

// Centralized error handler - any controller that calls next(err),
// or throws inside an async route wrapped in try/catch, ends up here.
// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  console.error("❌ Error:", err.message);

  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Server Error",
    ...(process.env.NODE_ENV !== "production" && { stack: err.stack })
  });
}

module.exports = { notFound, errorHandler };
