// filepath: /home/keren/Marc_0.2/Backend/DB/seedProducts.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./Models/Products/ProductData.js";

// Load environment variables
dotenv.config({ path: "../.env" });

const seedProducts = [
  {
    title: "Premium Shirt",
    price: "$129.99",
    description:
      "Experience ultimate comfort and style with our Premium Shirt. Crafted with high-quality materials and innovative design for all-day wear.",
    features: ["Breathable", "Lightweight", "Durable", "Eco-friendly"],
    images: [
      { src: "/images/shirt-front.png", alt: "Premium Shirt - Front View" },
      { src: "/images/shirt-side.png", alt: "Premium Shirt - Side View" },
      { src: "/images/shirt-back.png", alt: "Premium Shirt - Back View" },
      { src: "/images/shirt-detail.png", alt: "Premium Shirt - Detail View" },
    ],
  },
  {
    title: "Premium Shirt (Blue)",
    price: "$139.99",
    description:
      "Experience ultimate comfort and style with our Premium Shirt (Blue). Crafted with high-quality materials and innovative design for all-day wear.",
    features: ["Breathable", "Lightweight", "Durable", "Eco-friendly"],
    images: [
      {
        src: "/images/shirt-blue-front.png",
        alt: "Premium Shirt (Blue) - Front View",
      },
      {
        src: "/images/shirt-blue-side.png",
        alt: "Premium Shirt (Blue) - Side View",
      },
      {
        src: "/images/shirt-blue-back.png",
        alt: "Premium Shirt (Blue) - Back View",
      },
      {
        src: "/images/shirt-blue-detail.png",
        alt: "Premium Shirt (Blue) - Detail View",
      },
    ],
  },
  {
    title: "Premium Shirt (Red)",
    price: "$139.99",
    description:
      "Experience ultimate comfort and style with our Premium Shirt (Red). Crafted with high-quality materials and innovative design for all-day wear.",
    features: ["Breathable", "Lightweight", "Durable", "Eco-friendly"],
    images: [
      {
        src: "/images/shirt-red-front.png",
        alt: "Premium Shirt (Red) - Front View",
      },
      {
        src: "/images/shirt-red-side.png",
        alt: "Premium Shirt (Red) - Side View",
      },
      {
        src: "/images/shirt-red-back.png",
        alt: "Premium Shirt (Red) - Back View",
      },
      {
        src: "/images/shirt-red-detail.png",
        alt: "Premium Shirt (Red) - Detail View",
      },
    ],
  },
  {
    title: "Premium Shirt (Green)",
    price: "$139.99",
    description:
      "Experience ultimate comfort and style with our Premium Shirt (Green). Crafted with high-quality materials and innovative design for all-day wear.",
    features: ["Breathable", "Lightweight", "Durable", "Eco-friendly"],
    images: [
      {
        src: "/images/shirt-green-front.png",
        alt: "Premium Shirt (Green) - Front View",
      },
      {
        src: "/images/shirt-green-side.png",
        alt: "Premium Shirt (Green) - Side View",
      },
      {
        src: "/images/shirt-green-back.png",
        alt: "Premium Shirt (Green) - Back View",
      },
      {
        src: "/images/shirt-green-detail.png",
        alt: "Premium Shirt (Green) - Detail View",
      },
    ],
  },
];

const seedDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI not found in .env file");
    }
    
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

   
    await Product.deleteMany({});
    console.log("Cleared existing products");

    
    const products = await Product.insertMany(seedProducts);
    console.log(`Successfully seeded ${products.length} products`);

    await mongoose.connection.close();
    console.log("Database connection closed");
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDB();
