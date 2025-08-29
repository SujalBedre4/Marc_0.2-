import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import path from "path"; // Add this line
import connectDB from "./DB/Connection/MongoDB.js";
import authAPI from "./Routes/authAPI.js";
import productAPI from "./Routes/ProductsAPI.js";
import errorHandler from "./ErrorHandling/errorMiddleware.js";

const app = express();
const PORT = process.env.PORT || 5001;

// Connect to MongoDB
connectDB();

// Destructure json and urlencoded from bodyParser
const { json, urlencoded } = bodyParser;

// For CORS and JSON parsing
app.use(cors());
app.use(json());
app.use(urlencoded({ extended: true }));

// Serve static files from the "public" directory
app.use("/images", express.static(path.join("public", "images"))); // <-- Add this line

app.get("/", async (req, res) => {
  res.send("Welcome to the backend server!");
});



// Routes API
app.use("/api/auth", authAPI);
app.use("/api/products", productAPI);

app.get("/test", (req, res) => {
  res.send("Server is working!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
