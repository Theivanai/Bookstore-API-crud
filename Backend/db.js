const mongoose = require("mongoose");

mongoose.set('strictQuery', true);

const connectToDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/books", {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
  }
};

module.exports = connectToDB;
