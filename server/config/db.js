const mongoose = require('mongoose');
const { seedIfEmpty } = require('../seed');

let memoryServer = null;

async function connectDB() {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/hrm';
  const isProd = process.env.NODE_ENV === 'production';

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: isProd ? 5000 : 2000 });
    console.log(`MongoDB connected`);
    await seedIfEmpty();
  } catch (err) {
    if (isProd && process.env.MONGO_URI) {
      throw err;
    }
    console.warn(`Local MongoDB unreachable (${err.message}). Starting MongoMemoryServer...`);
    const { MongoMemoryServer } = require('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
    const memUri = memoryServer.getUri();
    await mongoose.connect(memUri);
    console.log(`MongoMemoryServer connected: ${memUri}`);
    await seedIfEmpty();
  }
}

async function disconnectDB() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}

module.exports = { connectDB, disconnectDB };
