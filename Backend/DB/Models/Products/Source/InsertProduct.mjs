import productData from "./AnotherProduct.js";
import connectDB from "../../../Connection/MongoDB.js";
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: String,
    price: Number,
    description: String,
    category: String,
  },
  {
    collection: "products",
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productSchema);

async function saveProductData() {
  try {
    console.log("Starting product data insertion...");
    console.log("Product data length:", productData?.length);

    // Connect to MongoDB
    await connectDB();

    // Insert the products
    const result = await Product.insertMany(productData);
    console.log(`${result.length} products inserted successfully.`);
  } catch (error) {
    console.error("Error inserting data:", error.message);
  } finally {
    // Close the connection
    await mongoose.connection.close();
    console.log("MongoDB connection closed.");
  }
}

// Actually call the function
saveProductData()
  .then(() => {
    console.log("Script completed successfully");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Script failed:", error);
    process.exit(1);
  });
