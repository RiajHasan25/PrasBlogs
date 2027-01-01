const mongoose = require('mongoose');
const validator = require('validator');

const subscriberSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, 'Email is required.'],
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: [254, 'Email cannot exceed 254 characters.'],
      validate: {
        validator: validator.isEmail,
        message: 'Please provide a valid email address.',
      },
    },
  },
  {
    timestamps: true,
  },
);

const Subscriber =
  mongoose.models.Subscriber || mongoose.model('Subscriber', subscriberSchema);

module.exports = Subscriber;
