const { z } = require('zod');


const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters.')
    .max(100, 'Name cannot exceed 100 characters.'),

  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(254, 'Email cannot exceed 254 characters.')
    .email('Please provide a valid email address.'),

  subject: z
    .string()
    .trim()
    .min(3, 'Subject must be at least 3 characters.')
    .max(160, 'Subject cannot exceed 160 characters.'),

  message: z
    .string()
    .trim()
    .min(10, 'Message must be at least 10 characters.')
    .max(5000, 'Message cannot exceed 5000 characters.'),
});


module.exports = {
  contactSchema,
};
