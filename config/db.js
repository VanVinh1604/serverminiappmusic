const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://fluttermuscis:vinh123456@cluster0.3nodvia.mongodb.net/?appName=Cluster0"
    );
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ MongoDB error", err);
    process.exit(1);
  }
};

module.exports = connectDB;
