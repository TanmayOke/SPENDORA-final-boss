import mongoose from 'mongoose';

const DB_STATES = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

/**
 * Connect to MongoDB using MONGO_URI when configured.
 * Logs a warning instead of exiting when MongoDB is unavailable during early UI phases.
 */
export async function connectDatabase() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.warn('[db] MONGO_URI is not set; skipping MongoDB connection.');
    return false;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000,
    });
    console.log(`[db] Connected to MongoDB (${mongoose.connection.name})`);
    return true;
  } catch (err) {
    console.warn(`[db] MongoDB connection unavailable: ${err.message}`);
    return false;
  }
}

export function getDatabaseStatus() {
  return DB_STATES[mongoose.connection.readyState] || 'unknown';
}
