const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { seedIfEmpty } = require('../seed');

let memoryServer = null;

async function connectDB() {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/hrm';
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 2000 });
    console.log(`MongoDB connected: ${uri}`);
    await seedIfEmpty();
  } catch (err) {
    console.warn(`Local MongoDB unreachable (${err.message}). Starting MongoMemoryServer...`);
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
