const { z } = require('zod');

// ==========================================
// 1. NEWSLETTER VALIDATION SCHEMA
// ==========================================
const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, 'Email cannot exceed 254 characters.')
    .email('Please provide a valid email address.'),
});

// ==========================================
// 2. EXPORT VALIDATION
// ==========================================
module.exports = {
  newsletterSchema,
};
