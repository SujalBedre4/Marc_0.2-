import React, { useState, useEffect, useRef } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Cards.css";
import products from "./CardsData";

const ProductCard = ({ product }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isHovering) {
      intervalRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % product.images.length);
      }, 5000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isHovering, product.images.length]);

  const handleMouseEnter = () => setIsHovering(true);
  const handleMouseLeave = () => setIsHovering(false);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const handleCustomize = () => {
    alert(`Customizing ${product.title}!`);
  };

  const handleAddToCart = () => {
    toast.success(`${product.title} added to cart!`, {
      position: "top-right",
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
    });
  };

  const handleLikeToggle = () => {
    setIsLiked(!isLiked);
    toast.info(
      `${product.title} ${!isLiked ? "added to" : "removed from"} wishlist!`,
      {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        className: isLiked ? "liked-toast" : "unliked-toast",
      }
    );
  };

  return (
    <div className="product-card">
      {/* Image Container */}
      <div
        className="image-container"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Image Slider */}
        <div className="image-slider">
          {product.images.map((image, index) => (
            <div
              key={index}
              className={`slide ${index === currentSlide ? "active" : ""}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
        {/* Customize Button */}
        <button onClick={handleCustomize} className="customize-btn">
          Customize
        </button>
        {/* Slide Indicators */}
        <div className="slide-indicators">
          {product.images.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`indicator ${index === currentSlide ? "active" : ""}`}
            />
          ))}
        </div>
      </div>
      {/* Card Content */}
      <div className="card-content">
        <h2 className="product-title">{product.title}</h2>
        <div className="product-price">{product.price}</div>
        {/* Action Buttons */}
        <div className="action-buttons">
          <button onClick={handleAddToCart} className="add-to-cart-btn">
            Add to Cart
          </button>
          <button
            onClick={handleLikeToggle}
            className={`like-btn ${isLiked ? "liked" : ""}`}
          >
            {isLiked ? "❤️" : "🤍"}
          </button>
        </div>
      </div>
    </div>
  );
};

const ProductCardGrid = () => {
  return (
    <div className="fullWidth">
      <div className="main-container">
        <div className="container-wrapper">
          {/* Header */}
          <div className="header-section">
            <h1 className="main-title">Featured Products</h1>
            <p className="main-subtitle">Discover our premium collection</p>
          </div>
          {/* Grid Container */}
          <div className="cards-wrapper">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default ProductCardGrid;
