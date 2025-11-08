import React, { useState } from "react";
import {
  Star,
  Heart,
  Share2,
  ShoppingCart,
  Zap,
  ChevronLeft,
  ChevronRight,
  Scissors,
} from "lucide-react";
import products from "./Hamp/productData";
import reviews from "./Hamp/reviewData";
import "./Hamp/ProductsPage.css";
import ColorDisplay from "./Hamp/ColorDisplay";

const ProductPage = () => {
  const [selectedProduct, setSelectedProduct] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);

  // Add safety checks
  if (!products || products.length === 0) {
    return (
      <div className="max-w-7xl mx-auto p-6 bg-white">Loading products...</div>
    );
  }

  const currentProduct = products[selectedProduct];

  // Add safety check for currentProduct
  if (!currentProduct) {
    return (
      <div className="max-w-7xl mx-auto p-6 bg-white">Product not found</div>
    );
  }

  const nextImage = () => {
    if (currentProduct.images && currentProduct.images.length > 0) {
      setSelectedImage((prev) => (prev + 1) % currentProduct.images.length);
    }
  };

  const prevImage = () => {
    if (currentProduct.images && currentProduct.images.length > 0) {
      setSelectedImage(
        (prev) =>
          (prev - 1 + currentProduct.images.length) %
          currentProduct.images.length
      );
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        size={16}
        className={
          i < Math.floor(rating)
            ? "fill-yellow-400 text-yellow-400"
            : "text-gray-300"
        }
      />
    ));
  };

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white">
      {/* Product Selection Tabs */}
      <div className="mb-8">
        <div className="flex space-x-4 border-b">
          {products.map((product, index) => (
            <button
              key={product.id}
              onClick={() => {
                setSelectedProduct(index);
                setSelectedImage(0);
              }}
              className={`px-6 py-3 font-medium transition-colors ${
                selectedProduct === index
                  ? "border-b-2 border-blue-600 text-blue-600"
                  : "text-gray-600 hover:text-blue-600"
              }`}
            >
              {product.name
                ? product.name.split(" ").slice(0, 2).join(" ")
                : "Product"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="relative bg-gray-100 rounded-lg overflow-hidden aspect-square">
            {currentProduct.images && currentProduct.images[selectedImage] ? (
              <img
                src={currentProduct.images[selectedImage]}
                alt={currentProduct.name || "Product"}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                No image available
              </div>
            )}
            {currentProduct.images && currentProduct.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-colors"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-colors"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
            <div className="absolute top-4 right-4 flex space-x-2">
              <button className="bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-colors">
                <Heart size={20} className="text-gray-600" />
              </button>
              <button className="bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-colors">
                <Share2 size={20} className="text-gray-600" />
              </button>
            </div>
          </div>
          {currentProduct.images && currentProduct.images.length > 1 && (
            <div className="flex flex-col space-y-4">
              {/* Thumbnail Images */}
              <div className="flex space-x-2">
                {currentProduct.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-1 aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                      selectedImage === index
                        ? "border-blue-600"
                        : "border-gray-200"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${currentProduct.name || "Product"} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {currentProduct.name || "Product Name"}
            </h1>
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center space-x-1">
                {renderStars(currentProduct.rating || 0)}
                <span className="text-sm text-gray-600 ml-2">
                  {currentProduct.rating || 0} ({currentProduct.reviews || 0}{" "}
                  reviews)
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-3xl font-bold text-gray-900">
                Rs.{currentProduct.price || 0}
              </span>
              {currentProduct.originalPrice && (
                <>
                  <span className="text-xl text-gray-500 line-through">
                    Rs.{currentProduct.originalPrice}
                  </span>
                  <span className="bg-red-100 text-red-800 text-sm font-medium px-2.5 py-0.5 rounded">
                    {Math.round(
                      ((currentProduct.originalPrice - currentProduct.price) /
                        currentProduct.originalPrice) *
                        100
                    )}
                    % OFF
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Size Selection */}
          {currentProduct.sizes && currentProduct.sizes.length > 0 && (
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Size</h3>
              <div className="flex flex-wrap gap-2">
                {currentProduct.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-lg transition-colors ${
                      selectedSize === size
                        ? "border-blue-600 bg-blue-50 text-blue-600"
                        : "border-gray-300 text-gray-700 hover:border-gray-400"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Colors */}
          {currentProduct.colors && currentProduct.colors.length > 0 && (
            <div>
              <h3 className="font-medium text-gray-900 mb-3">
                Available Colors
              </h3>
              <ColorDisplay colors={currentProduct.colors} />
            </div>
          )}

          {/* Quantity */}
          <div>
            <h3 className="font-medium text-gray-900 mb-3">Quantity</h3>
            <div className="flex items-center space-x-4">
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-gray-100 transition-colors"
                >
                  -
                </button>
                <span className="px-4 py-2 border-x border-gray-300">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 hover:bg-gray-100 transition-colors"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-4 pt-4 flex action-buttons gap-2">
            <div className="buy-now-button">
              <button className="w-full bg-blue-600 text-white py-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
                <Zap size={20} />
                <span>Buy Now</span>
              </button>
            </div>
            <div className="cart-button">
              <button className="w-full border border-gray-300 text-gray-700 py-4 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2">
                <ShoppingCart size={20} />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
          {/* Customize button section */}
          <div className="customize-button-section mb-8">
            <button className="w-full border-2 border-blue-600 text-blue-600 py-4 rounded-lg font-medium hover:bg-blue-50 transition-colors flex items-center justify-center space-x-2 ">
              <Scissors size={20} />
              <span>Customize Your Product</span>
            </button>
          </div>

          {/* Features */}
          {currentProduct.features && currentProduct.features.length > 0 && (
            <div className="border-t pt-6">
              <h3 className="font-medium text-gray-900 mb-3">Key Features</h3>
              <ul className="space-y-2">
                {currentProduct.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-center space-x-2 text-sm text-gray-600"
                  >
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Description Section */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Product Description
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {currentProduct.description ||
              "No description available for this product."}
          </p>
        </div>

        {/* Reviews Section */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Customer Reviews
            </h2>
            <button className="text-blue-600 hover:text-blue-700 font-medium">
              Write a Review
            </button>
          </div>

          <div className="space-y-6">
            {reviews && reviews.length > 0 ? (
              reviews.map((review) => (
                <div key={review.id} className="border-b pb-6 last:border-b-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-gray-900">
                        {review.name}
                      </span>
                      {review.verified && (
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                          Verified
                        </span>
                      )}
                    </div>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                  <div className="flex items-center space-x-1 mb-2">
                    {renderStars(review.rating)}
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </div>
              ))
            ) : (
              <div className="text-gray-500 text-center py-8">
                No reviews available yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
