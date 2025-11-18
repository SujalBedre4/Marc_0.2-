import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Cards.css";
import { useDispatch, useSelector } from "react-redux";
import { listProduct } from "../../../Store/Reducer/Products/ProductAction";
import Loader from "../../Shared/Loader";
import Message from "../../Shared/Alert";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isHovering && product.images && product.images.length > 0) {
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
  }, [isHovering, product.images]);

  const handleMouseEnter = () => setIsHovering(true);
  const handleMouseLeave = () => setIsHovering(false);
  const goToSlide = (index) => setCurrentSlide(index);

  const handleCustomize = () => {
    toast.info(`Customizing ${product.title}!`, {
      position: "top-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: true,
      draggable: true,
      progress: undefined,
    });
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

  const handleCardClick = () => {
    navigate(`/products/${product._id}`);
  };

  return (
    <div className="product-card" onClick={handleCardClick} style={{ cursor: "pointer" }}>
      {/* Image Container */}
      <div
        className="image-container"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Image Slider */}
        <div className="image-slider">
          {product.images &&
            product.images.map((image, index) => (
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
        <button onClick={(e) => { e.stopPropagation(); handleCustomize(); }} className="customize-btn">
          Customize
        </button>
        {/* Slide Indicators */}
        <div className="slide-indicators">
          {product.images &&
            product.images.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`indicator ${
                  index === currentSlide ? "active" : ""
                }`}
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
          <button onClick={(e) => { e.stopPropagation(); handleAddToCart(); }} className="add-to-cart-btn">
            Add to Cart
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); handleLikeToggle(); }}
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
  const dispatch = useDispatch();
  const {
    loading,
    products = [],
    error,
  } = useSelector((state) => state.productList);

  useEffect(() => {
    dispatch(listProduct());
  }, [dispatch]);

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader />
      </div>
    );

  if (error)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Message variant="danger">{error}</Message>
      </div>
    );

  return (
    <>
      <div className="fullWidth">
        <div className="main-container">
          <div className="container-wrapper">
            {/* Header */}
            <div className="header-section">
              <h1 className="main-title">Featured Products</h1>
              <p className="main-subtitle">Discover our premium collection</p>
            </div>
            {/* Grid Container */}
            <div className="cards-wrapper grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-center px-4">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <ToastContainer />
    </>
  );
};

export default ProductCardGrid;
