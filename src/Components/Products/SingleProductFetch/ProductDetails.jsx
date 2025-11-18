import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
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
import { toast } from "react-toastify";
import { getProductDetails } from "../../../Store/Reducer/Products/ProductAction";
import Loader from "../../Shared/Loader";
import Message from "../../Shared/Alert";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);

  const {
    loading,
    product,
    error,
  } = useSelector((state) => state.productDetails);

  useEffect(() => {
    dispatch(getProductDetails(id));
  }, [dispatch, id]);

  const nextImage = () => {
    if (product?.images && product.images.length > 0) {
      setSelectedImage((prev) => (prev + 1) % product.images.length);
    }
  };

  const prevImage = () => {
    if (product?.images && product.images.length > 0) {
      setSelectedImage(
        (prev) => (prev - 1 + product.images.length) % product.images.length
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

  const handleAddToCart = () => {
    if (product) {
      toast.success(`${product.title} added to cart!`, {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  const handleBuyNow = () => {
    if (product) {
      toast.success(`Proceeding to checkout with ${product.title}!`, {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  const handleCustomize = () => {
    if (product) {
      toast.info(`Opening customization options for ${product.title}!`, {
        position: "top-right",
        autoClose: 2000,
      });
    }
  };

  // Add safety checks
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto p-6 bg-white">Loading product...</div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto p-6 bg-white">
        <Message variant="danger">{error}</Message>
        <button 
          onClick={() => navigate(-1)} 
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 mt-4"
        >
          Go Back
        </button>
      </div>
    );
  }

  // Add safety check for product
  if (!product) {
    return (
      <div className="max-w-7xl mx-auto p-6 bg-white">Product not found</div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="relative bg-gray-100 rounded-lg overflow-hidden aspect-square">
            {product.images && product.images[selectedImage] ? (
              <img
                src={product.images[selectedImage].src}
                alt={product.title || "Product"}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                No image available
              </div>
            )}
            {product.images && product.images.length > 1 && (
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
          {product.images && product.images.length > 1 && (
            <div className="flex flex-col space-y-4">
              {/* Thumbnail Images */}
              <div className="flex space-x-2">
                {product.images.map((image, index) => (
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
                      src={image.src}
                      alt={`${product.title || "Product"} ${index + 1}`}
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
              {product.title || "Product Name"}
            </h1>
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center space-x-1">
                {renderStars(product.rating || 0)}
                <span className="text-sm text-gray-600 ml-2">
                  {product.rating || 0} ({product.reviews || 0} reviews)
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-3xl font-bold text-gray-900">
                {product.price || 0}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-xl text-gray-500 line-through">
                    {product.originalPrice}
                  </span>
                  <span className="bg-red-100 text-red-800 text-sm font-medium px-2.5 py-0.5 rounded">
                    {Math.round(
                      ((parseFloat(product.originalPrice.replace(/[^0-9.-]+/g,"")) - 
                        parseFloat(product.price.replace(/[^0-9.-]+/g,""))) /
                        parseFloat(product.originalPrice.replace(/[^0-9.-]+/g,""))) *
                        100
                    )}
                    % OFF
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Size Selection */}
          {product.sizes && product.sizes.length > 0 && (
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Size</h3>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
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
              <button 
                onClick={handleBuyNow}
                className="w-full bg-blue-600 text-white py-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
              >
                <Zap size={20} />
                <span>Buy Now</span>
              </button>
            </div>
            <div className="cart-button">
              <button 
                onClick={handleAddToCart}
                className="w-full border border-gray-300 text-gray-700 py-4 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
              >
                <ShoppingCart size={20} />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
          {/* Customize button section */}
          <div className="customize-button-section mb-8">
            <button 
              onClick={handleCustomize}
              className="w-full border-2 border-blue-600 text-blue-600 py-4 rounded-lg font-medium hover:bg-blue-50 transition-colors flex items-center justify-center space-x-2 "
            >
              <Scissors size={20} />
              <span>Customize Your Product</span>
            </button>
          </div>

          {/* Features */}
          {product.features && product.features.length > 0 && (
            <div className="border-t pt-6">
              <h3 className="font-medium text-gray-900 mb-3">Key Features</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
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
            {product.description ||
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
            {product.reviews && product.reviewsList && product.reviewsList.length > 0 ? (
              product.reviewsList.map((review, index) => (
                <div key={index} className="border-b pb-6 last:border-b-0">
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

export default ProductDetails;
