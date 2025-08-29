import { Router } from "express";
import asyncHandler from "express-async-handler";
import CardsData from "../DB/Models/Products/ProductData.js";
import errorHandler from "../ErrorHandling/errorMiddleware.js";

const router = Router();

router.use(errorHandler);

router.get(
  "/products",
  asyncHandler(async (req, res) => {
    res.json({ success: true, products: CardsData });
  })
);

router.get(
  "/products/:id",
  asyncHandler(async (req, res) => {
    const productId = parseInt(req.params.id, 10);
    const product = CardsData.find((product) => product.id === productId);

    if (product) {
      res.json({ success: true, product });
    } else {
      res.status(404).json({ success: false, message: "Product not found" });
    }
  })
);

export default router;
