import { Schema, model } from "mongoose";

const imageSchema = new Schema(
  {
    url: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const reviewSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

const productSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, required: true, trim: true },
    images: { type: [imageSchema], default: [] },
    category: { type: String, required: true },
    reviews: { type: [reviewSchema], default: [] },
    numReviews: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const ProductModel = model("Product", productSchema);

export default ProductModel;
