const mongoose = require("mongoose");

const connectDB = async () => {
  // Read the MongoDB URI from environment variables
  const mongoURL = process.env.MONGO_URL;

  if (!mongoURL) {
    console.error("Error: MONGO_URL is not defined. Set it in your environment variables.");
    process.exit(1);  
  }

  try {
    const conn = await mongoose.connect(mongoURL); // options optional in Mongoose 6+
    console.log(`MongoDB connected successfully`);
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1); // exit process with failure
  }
};

module.exports = connectDB;
