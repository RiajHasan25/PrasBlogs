const Subscriber = require('../models/subscriberModel');


const subscribeNewsletter = async (req, res) => {
  const { email } = req.validated.body;

  await Subscriber.create({ email });

  return res.status(201).json({
    message: 'Subscription received.',
  });
};


module.exports = {
  subscribeNewsletter,
};
