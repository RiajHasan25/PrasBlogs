// ==========================================
// 🚨 1. CUSTOM ERROR CLASS
// ==========================================
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);

    if (!Number.isInteger(statusCode) || statusCode < 400 || statusCode > 599) {
      throw new TypeError('Invalid HTTP status code.');
    }

    this.statusCode = statusCode;
    this.status = statusCode < 500 ? 'fail' : 'error';
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
