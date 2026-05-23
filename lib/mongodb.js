import mongoose from 'mongoose';

const uri = process.env.MONGODB_URI || 'YOUR_MONGODB_CONNECTION_STRING';

if (!uri) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}

let isConnected = false;

export async function connectToDatabase() {
  if (isConnected) {
    return;
  }
  try {
    await mongoose.connect(uri);
    isConnected = true;
    console.log('db connected');
    } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
}
