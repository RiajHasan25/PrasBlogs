const router = require('express').Router();

const { sendContactMessage } = require('../controllers/contactController');

const validate = require('../middlewares/validate');
const { contactSchema } = require('../validators/contactValidator');


router.post('/', validate(contactSchema), sendContactMessage);


module.exports = router;