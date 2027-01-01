const AppError = require('../utils/AppError');

// 🚫 2. RESOURCE NOT FOUND HANDLER
const notFoundMiddleware = (req, res, next) => {
  // next(new AppError(`Can't find ${req.originalUrl}`, 404));
  next(new AppError('Route not found.', 404));
};

module.exports = notFoundMiddleware;
