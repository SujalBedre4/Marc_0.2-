import { Router } from "express";
import asyncHandler from "express-async-handler";
import Product from "../DB/Models/Products/ProductData.js";
import errorHandler from "../ErrorHandling/errorMiddleware.js";

const router = Router();

router.use(errorHandler);

// Get all products
router.get(
  "/products",
  asyncHandler(async (req, res) => {
    const products = await Product.find({});
    res.json({ success: true, products });
  })
);

// Get product by ID
router.get(
  "/products/:id",
  asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id);

    if (product) {
      res.json({ success: true, product });
    } else {
      res.status(404).json({ success: false, message: "Product not found" });
    }
  })
);

// Create new product
router.post(
  "/products",
  asyncHandler(async (req, res) => {
    const { title, price, description, features, images } = req.body;

    const product = await Product.create({
      title,
      price,
      description,
      features,
      images,
    });

    res.status(201).json({ success: true, product });
  })
);

// Update product by ID
router.put(
  "/products/:id",
  asyncHandler(async (req, res) => {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (product) {
      res.json({ success: true, product });
    } else {
      res.status(404).json({ success: false, message: "Product not found" });
    }
  })
);

// Delete product by ID
router.delete(
  "/products/:id",
  asyncHandler(async (req, res) => {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (product) {
      res.json({ success: true, message: "Product deleted successfully" });
    } else {
      res.status(404).json({ success: false, message: "Product not found" });
    }
  })
);

export default router;
