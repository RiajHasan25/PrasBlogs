const router = require('express').Router();

const {
  getPosts,
  getPostLikes,
  likePost,
} = require('../controllers/postController');

const validate = require('../middlewares/validate');
const { postParamsSchema } = require('../validators/postValidator');

router.get('/', getPosts);

router.get('/:slug/likes', validate(postParamsSchema, 'params'), getPostLikes);

router.post('/:slug/like', validate(postParamsSchema, 'params'), likePost);

module.exports = router;