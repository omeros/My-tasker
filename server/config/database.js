// database.js
const mongoose = require('mongoose');
require('dotenv').config();

const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const dbName = process.env.DB_NAME || 'task_db';

let connection = null;

async function connectDB() {
  try {
    await mongoose.connect(`${uri}/${dbName}`, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    connection = mongoose.connection;
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error.message);
    throw error;
  }
}

function getDB() {
  if (!connection) {
    throw new Error('Database not initialized. Call connectDB first.');
  }
  return connection.db;
}

async function closeDB() {
  if (connection) {
    await mongoose.connection.close();
    console.log('MongoDB connection closed');
  }
}

module.exports = {
  connectDB,
  getDB,
  closeDB,
};