// server.js
import express, { application } from "express";
import { connect } from "mongoose";
import { json } from "body-parser";
import cors from "cors";
import User, { findOne } from "./userSchema";
import { sign } from "jsonwebtoken";

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = "your_jwt_secret_key"; // Change this to a secure secret key

connect();

app.use(cors());
app.use(json());


app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid password" });
    }
  } 
})

app.post("/api/signup", async (req, res)=>{
  const { fullName ,email, password } = req.body;

  try{
    const existingUser = await User.find
    
  }
})
