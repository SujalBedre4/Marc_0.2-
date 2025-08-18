import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import connectDB from "./DB/MongoDBConnect.js";
import userSchema from "./DB/UserSchema.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Destructure json and urlencoded from bodyParser
const { json, urlencoded } = bodyParser;

// For CORS and JSON parsing
app.use(cors());
app.use(json());
app.use(urlencoded({ extended: true }));

app.get("/", async (req, res) => {
  res.send("Welcome to the backend server!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
