import http from 'http';
import dotenv from 'dotenv';
import app from './app.js';
import { connectDB } from './config/db.js';

dotenv.config();

const PORT = parseInt(process.env.PORT, 10) || 5000;
const HOST = '0.0.0.0';

let server;

const startServer = async () => {
  // Attempt DB connection
  await connectDB();

  server = http.createServer(app);

  server.listen(PORT, HOST, () => {
    console.log(`===============================================`);
    console.log(`🚀 Portfolio REST API Server running`);
    console.log(`📡 URL:        http://localhost:${PORT}`);
    console.log(`🌐 Bound Host: ${HOST}`);
    console.log(`⚙️  Mode:       ${process.env.NODE_ENV || 'development'}`);
    console.log(`🩺 Health:     http://localhost:${PORT}/api/health`);
    console.log(`===============================================`);
  });
};

const gracefulShutdown = (signal) => {
  console.log(`\n[System] Received ${signal}. Shutting down gracefully...`);
  if (server) {
    server.close(() => {
      console.log('[System] HTTP server closed.');
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

startServer();
