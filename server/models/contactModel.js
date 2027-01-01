const mongoose = require('mongoose');
const validator = require('validator');

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required.'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters.'],
      maxlength: [100, 'Name cannot exceed 100 characters.'],
    },

    email: {
      type: String,
      required: [true, 'Email is required.'],
      lowercase: true,
      trim: true,
      maxlength: [254, 'Email cannot exceed 254 characters.'],
      validate: {
        validator: validator.isEmail,
        message: 'Please provide a valid email address.',
      },
    },

    subject: {
      type: String,
      required: [true, 'Subject is required.'],
      trim: true,
      minlength: [3, 'Subject must be at least 3 characters.'],
      maxlength: [160, 'Subject cannot exceed 160 characters.'],
    },

    message: {
      type: String,
      required: [true, 'Message is required.'],
      trim: true,
      minlength: [10, 'Message must be at least 10 characters.'],
      maxlength: [5000, 'Message cannot exceed 5000 characters.'],
    },
  },
  {
    timestamps: true,
  },
);
// Reuse the existing Contact model if already registered to prevent
// OverwriteModelError during hot reloads (e.g., in Next.js / Nodemon).
// Otherwise, create and register a new model using contactSchema.
const Contact = mongoose.models.Contact || mongoose.model('Contact', contactSchema);

module.exports = Contact;

