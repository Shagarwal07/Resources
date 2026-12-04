const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

let memoryServer = null;
let activeMode = "disconnected";

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return { mode: activeMode };
  }

  const uri = process.env.MONGODB_URI && process.env.MONGODB_URI.trim();
  if (uri) {
    await mongoose.connect(uri);
    activeMode = "mongodb-uri";
    return { mode: activeMode };
  }

  memoryServer = await MongoMemoryServer.create();
  await mongoose.connect(memoryServer.getUri());
  activeMode = "mongodb-memory-server";
  return { mode: activeMode };
}

async function disconnectDB() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
  activeMode = "disconnected";
}

function getDbMode() {
  return activeMode;
}

module.exports = { connectDB, disconnectDB, getDbMode };
