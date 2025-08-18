import { connect } from "mongoose";
import { config } from "dotenv";

// Load environment variables from .env file
config();

// Debugging: Log the environment variables to ensure they are loaded
console.log("MongoDB URI:", process.env.MONGODB_URI);

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MongoDB URI is not defined in the environment variables.");
    }

    const conn = await connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("MongoDB Connected: " + conn.connection.host);
  } catch (error) {
    console.error("MongoDB Connection Error: ", error.message);
    process.exit(1);
  }
};

export default connectDB;
