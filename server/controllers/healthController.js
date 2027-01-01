const mongoose = require('mongoose');

// ==========================================
// 1. DATABASE HEALTH CHECK
// ==========================================

// readyState: 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting

const getHealth = (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;

  return res.status(databaseConnected ? 200 : 503).json({
    status: databaseConnected ? 'ok' : 'unavailable',
    database: databaseConnected ? 'connected' : 'disconnected',
  });
};


module.exports = {
  getHealth,
};
