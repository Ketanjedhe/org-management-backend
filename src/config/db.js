import mongoose from "mongoose";

export const connectDB = async () => {
  console.log("DEBUG: Loading .env variable...");
  console.log("DEBUG MONGO_URI =", process.env.MONGO_URI);

  try {
    if (!process.env.MONGO_URI) {
      console.error("❌ ERROR: MONGO_URI is missing in .env");
      return;
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("DB Error:", error);
  }
};
