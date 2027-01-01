const AppError = require('../utils/AppError');

// ==========================================
// 1. DATABASE ERROR HELPERS
// ==========================================

// Handle MongoDB duplicate key errors
const handleDuplicateFieldsDB = (error) => {
  const field = Object.keys(error.keyPattern || error.keyValue || {})[0];

  if (field === 'email') {
    return new AppError('This email is already subscribed.', 409);
  }

  if (field) {
    return new AppError(`A record with this ${field} already exists.`, 409);
  }

  return new AppError('Duplicate field value. Please use another value.', 409);
};

// Handle invalid MongoDB values
const handleCastErrorDB = (error) => {
  return new AppError(`Invalid value for ${error.path}.`, 400);
};

// Handle Mongoose validation errors
const handleValidationErrorDB = (error) => {
  const errors = Object.values(error.errors).map((item) => ({
    field: item.path,
    message: item.message,
  }));

  const appError = new AppError('Database validation failed.', 400);

  appError.responseBody = {
    status: 'fail',
    message: 'Validation failed.',
    errors,
  };

  return appError;
};

// ==========================================
// 2. DATABASE CONNECTION ERROR HANDLER
// ==========================================
const handleDatabaseConnectionError = (error) => {
  const databaseErrorNames = [
    'MongooseServerSelectionError',
    'MongoServerSelectionError',
    'MongoNetworkError',
    'MongoNetworkTimeoutError',
    'MongoTopologyClosedError',
    'MongoPoolClearedError',
  ];

  if (databaseErrorNames.includes(error.name)) {
    return new AppError('Database service is temporarily unavailable.', 503);
  }

  return error;
};

// ==========================================
// 3. NORMALIZE ERRORS
// ==========================================
const normalizeError = (error) => {
  if (error.code === 11000) {
    return handleDuplicateFieldsDB(error);
  }

  if (error.name === 'CastError') {
    return handleCastErrorDB(error);
  }

  if (error.name === 'ValidationError') {
    return handleValidationErrorDB(error);
  }

  return handleDatabaseConnectionError(error);
};

// ==========================================
// 4. SEND ERROR RESPONSE
// ==========================================
const sendErrorResponse = (error, res) => {
  const statusCode = (error.isOperational && Number.isInteger(error.statusCode)) ? error.statusCode : 500;

  // Preserve custom response bodies
  if (error.isOperational && error.responseBody) {
    return res.status(statusCode).json(error.responseBody);
  }

  // Send safe operational errors
  if (error.isOperational) {
    return res.status(statusCode).json({
      status: error.status,
      message: error.message,
    });
  }

  // Hide unexpected internal errors
  return res.status(500).json({
    status: 'error',
    message: 'Something went wrong. Please try again later.',
  });
};

// ==========================================
// 5. GLOBAL ERROR HANDLER
// ==========================================
const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const error = normalizeError(err);

  const statusCode =
    error.isOperational && Number.isInteger(error.statusCode)
      ? error.statusCode
      : 500;

  // Log unexpected server errors
  if (statusCode >= 500) {
    console.error('[ERROR]', error);
  }

  return sendErrorResponse(error, res);
};

module.exports = errorHandler;