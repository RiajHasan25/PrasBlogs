const Post = require('../models/postModel');
const AppError = require('../utils/AppError');

// ==========================================
// 1. GET ALL PUBLISHED POSTS
// ==========================================
const getPosts = async (req, res) => {
  const posts = await Post.find({ published: true })
    .sort({ createdAt: -1 })
    .lean();

  return res.status(200).json(posts);
};

// ==========================================
// 2. GET POST LIKE COUNT
// ==========================================
const getPostLikes = async (req, res) => {
  const { slug } = req.validated.params;

  const post = await Post.findOne({
    slug,
    published: true,
  })
    .select('likes')
    .lean();

  if (!post) {
    throw new AppError('Post not found.', 404);
  }

  return res.status(200).json({
    likes: post.likes,
  });
};

// ==========================================
// 3. LIKE A POST
// ==========================================
const likePost = async (req, res) => {
  const { slug } = req.validated.params;

  const post = await Post.findOneAndUpdate(
    {
      slug,
      published: true,
    },
    {
      $inc: { likes: 1 },
    },
    {
      new: true,
      runValidators: true,
    },
  )
    .select('slug likes')
    .lean();

  if (!post) {
    throw new AppError('Post not found.', 404);
  }

  return res.status(200).json({
    slug: post.slug,
    likes: post.likes,
  });
};


module.exports = {
  getPosts,
  getPostLikes,
  likePost,
};
