const AppError = require('../utils/AppError');

// ==========================================
// 1. REUSABLE VALIDATION MIDDLEWARE
// ==========================================
const validate = (schema, source = 'body') => {
  return async (req, res, next) => {
    const result = await schema.safeParseAsync(req[source]);

    // Handle validation errors
    if (!result.success) {
      const error = new AppError('Validation failed.', 400);

      error.responseBody = {
        status: 'fail',
        message: 'Please check the submitted data.',
        errors: result.error.issues.map((issue) => ({
          field: issue.path.length ? issue.path.join('.') : source,
          message: issue.message,
        })),
      };

      return next(error);
    }

    // Store sanitized and validated data
    req.validated = req.validated || {};
    req.validated[source] = result.data;

    return next();
  };
};

module.exports = validate;
