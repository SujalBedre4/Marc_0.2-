import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../DB/Models/UserData/UserSchema.js";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret_key";
// Bcrypt configuration
const saltRounds = 10;
// Helper function to validate email format
const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

// Signup endpoint
router.post("/signup", async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    // Validate input
    if (!firstName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format.",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters.",
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email is already in use.",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    // console.log("Hashed password:", hashedPassword);
    // Create new user
    const newUser = new User({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    // Generate JWT token for immediate login after signup
    const token = jwt.sign({ id: newUser._id }, JWT_SECRET, {
      expiresIn: "1h",
    });

    return res.status(201).json({
      success: true,
      message: "User created successfully.",
      token,
      user: {
        id: newUser._id,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.error("Error during signup:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error. Please try again later.",
    });
  }
});

// Login endpoint
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required.",
      });
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    // Compare passwords
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password.",
      });
    }

    // Generate JWT token
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "1h" });

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Error during login:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error. Please try again later.",
    });
  }
});

// Email validation endpoint
router.post("/validate", async (req, res) => {
  const { email } = req.body;

  try {
    // Validate email format
    if (!email || !isValidEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format.",
      });
    }

    // Check if email is already in use
    const user = await User.findOne({ email });
    if (user) {
      return res.status(409).json({
        success: false,
        message: "Email is already in use.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Email is valid and available.",
    });
  } catch (error) {
    console.error("Error during email validation:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error. Please try again later.",
    });
  }
});

// Temporary route to check a user's password hash
// router.get("/check-user/:email", async (req, res) => {
//   try {
//     const user = await User.findOne({ email: req.params.email });
//     if (!user) {
//       return res.status(404).json({ message: "User not found." });
//     }
//     return res.json({ passwordHash: user.password });
//   } catch (error) {
//     console.error("Error fetching user:", error);
//     return res.status(500).json({ message: "Internal server error." });
//   }
// });

// Debug route to manually hash a password
// router.get("/debug-hash/:password", async (req, res) => {
//   try {
//     const testHash = await bcrypt.hash(req.params.password, 10);
//     console.log("Manual hash for password:", testHash);
//     return res.json({ manualHash: testHash });
//   } catch (error) {
//     console.error("Error hashing password:", error);
//     return res.status(500).json({ message: "Internal server error." });
//   }
// });

export default router;
