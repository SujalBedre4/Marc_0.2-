import mongoose from "mongoose";
import { config } from "dotenv";

config();

// console.log("MongoDB URI:", process.env.MONGODB_URI);

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error(`MongoDB's dotenv error ${error.message}`);
    }

    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    process.exit(1);
  }
};

export default connectDB;
