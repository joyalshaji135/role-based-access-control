// config/database.js
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const DB_NAME = process.env.DB_NAME;
    const conn = await mongoose.connect(process.env.MONGODB_URI + DB_NAME);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

module.exports = connectDB;