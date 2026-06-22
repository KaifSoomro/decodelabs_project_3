const mongoose = require('mongoose');

async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('\x1b[31m%s\x1b[0m', '❌ Error: MONGODB_URI is not defined in backend/.env file');
    process.exit(1);
  }

  try {
    await mongoose.connect(uri);
    console.log('\x1b[32m%s\x1b[0m', '✅ MongoDB Connected Successfully!');
    return true;
  } catch (error) {
    console.error('\x1b[31m%s\x1b[0m', `❌ MongoDB connection failed: ${error.message}`);
    process.exit(1);
  }
}

module.exports = { connectDB };
