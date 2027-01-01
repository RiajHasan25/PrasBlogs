const Contact = require('../models/contactModel');


const sendContactMessage = async (req, res) => {
  await Contact.create(req.validated.body);

  return res.status(201).json({
    message: 'Message received. Thank you.',
  });
};


module.exports = {
  sendContactMessage,
};
