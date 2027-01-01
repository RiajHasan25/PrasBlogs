require('dotenv').config(); 

const mongoose = require('mongoose');
const app = require('./app');
const { connectDatabase } = require('./config/databaseConfig');


const PORT = process.env.PORT || 5000;

let server; // Assigned once the server starts listening
let isShuttingDown = false; // Prevents shutdown from running twice

// ==========================================
// 🛑 3. GRACEFUL SHUTDOWN
// ==========================================
// exitCode: 0 = intentional stop, 1 = stopped due to an error
const shutdown = (reason, error, exitCode = 1) => {
  if (isShuttingDown) return;
  isShuttingDown = true;

  console.error(`💥 ${reason}. Shutting down...`);
  if (error) console.error(error);

  // Force exit if connections don't close within 10 seconds
  // unref() = this timer alone won't keep the process alive
  setTimeout(() => process.exit(exitCode), 10_000).unref();

  const closeDatabase = async () => {
    try {
      await mongoose.connection.close();
    } finally {
      process.exit(exitCode);
    }
  };

  // Server never started, so only the database needs closing
  if (!server) return closeDatabase();

  // Stop accepting new requests, finish active ones, then close the database
  server.close(closeDatabase);
};

process.on('uncaughtException', (err) => shutdown('UNCAUGHT EXCEPTION', err));
process.on('unhandledRejection', (err) => shutdown('UNHANDLED REJECTION', err));
process.on('SIGTERM', () => shutdown('SIGTERM received', null, 0)); // Sent by hosting platforms
process.on('SIGINT', () => shutdown('SIGINT received', null, 0)); // Sent by Ctrl + C


const startServer = async () => {
  await connectDatabase(process.env.MONGODB_URI);

  server = app.listen(PORT, () => {
    console.log(`🚀 Pra'sBlogs API running at http://localhost:${PORT}`);
  });

  server.on('error', (err) => shutdown('Server error', err));
};

startServer().catch((err) => shutdown('Failed to start server', err));



// - `connectDatabase(process.env.MONGODB_URI)` call টা যোগ হলো, `await` সহ। আগে database, পরে server
// - Database fail করলে `startServer` reject হবে, `.catch()` shutdown করে দেবে। অর্ধেক-চলা server থাকবে না
// - `server.on('error')` যোগ হলো, port busy থাকলে এখন ধরা পড়বে
// - `closeDatabase`-এ `try/finally`: database close করতে গিয়ে error হলেও process আটকে থাকবে না

