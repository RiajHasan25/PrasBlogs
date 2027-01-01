const mongoose = require('mongoose');

const connectDatabase = async (uri) => {
  if (!uri) {
    throw new Error('MONGODB_URI is not defined.');
  }

  const { connection } = await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000, // Give up after 5s instead of hanging
  });

  console.log(`📡 Database connected: ${connection.host}`);
};

module.exports = { connectDatabase };
