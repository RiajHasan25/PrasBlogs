const router = require('express').Router();

const { subscribeNewsletter } = require('../controllers/newsletterController');

const validate = require('../middlewares/validate');
const { newsletterSchema } = require('../validators/newsletterValidator');


router.post('/', validate(newsletterSchema), subscribeNewsletter);


module.exports = router;
