const mongoose = require("mongoose");
require("dotenv").config();

const connection = mongoose.connect(process.env.MONGO_URI || process.env.MONGO_ATLAS_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
}).catch(err => {
  console.error("Database connection error:", err.message);
  console.log("⚠️  Running without database - some features may not work");
});

// Export the connection promise
module.exports = { connection };