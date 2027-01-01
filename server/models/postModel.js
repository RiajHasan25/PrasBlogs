const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: [true, 'Post slug is required.'],
      unique: true,
      trim: true,
      lowercase: true,
    },

    title: {
      type: String,
      default: '',
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters.'],
    },

    published: {
      type: Boolean,
      default: true,
    },

    likes: {
      type: Number,
      default: 0,
      min: [0, 'Likes cannot be negative.'],
    },
  },
  {
    timestamps: true,
  },
);

const Post = mongoose.models.Post || mongoose.model('Post', postSchema);

module.exports = Post;
