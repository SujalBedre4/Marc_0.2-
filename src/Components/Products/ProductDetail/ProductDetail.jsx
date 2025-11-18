// filepath: /home/keren/Marc_0.2/src/Components/Products/ProductDetail/ProductDetail.jsx
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import "./ProductDetail.css";
import Loader from "../../Shared/Loader";
import Message from "../../Shared/Alert";
import { getProductDetails } from "../../../Store/Reducer/Products/ProductAction";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  const {
    loading,
    product,
    error,
  } = useSelector((state) => state.productDetails);

  useEffect(() => {
    dispatch(getProductDetails(id));
  }, [dispatch, id]);

  const handleAddToCart = () => {
    toast.success(`${product.title} added to cart!`, {
      position: "top-right",
      autoClose: 3000,
    });
  };

  const handleCustomize = () => {
    toast.info(`Customizing ${product.title}!`, {
      position: "top-right",
      autoClose: 2000,
    });
  };

  const handleLikeToggle = () => {
    setIsLiked(!isLiked);
    toast.info(
      `${product.title} ${!isLiked ? "added to" : "removed from"} wishlist!`,
      {
        position: "top-right",
        autoClose: 3000,
      }
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Message variant="danger">{error}</Message>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Message variant="info">Product not found</Message>
      </div>
    );
  }

  return (
    <div className="product-detail-container">
      <button onClick={() => navigate(-1)} className="back-button">
        ← Back to Products
      </button>

      <div className="product-detail-content">
        {/* Image Gallery */}
        <div className="product-gallery">
          <div className="main-image">
            <img
              src={product.images?.[currentImageIndex]?.src}
              alt={product.images?.[currentImageIndex]?.alt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="thumbnail-gallery">
            {product.images?.map((image, index) => (
              <div
                key={index}
                className={`thumbnail ${
                  index === currentImageIndex ? "active" : ""
                }`}
                onClick={() => setCurrentImageIndex(index)}
              >
                <img src={image.src} alt={image.alt} />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="product-info">
          <h1 className="product-detail-title">{product.title}</h1>
          <div className="product-detail-price">{product.price}</div>
          
          <div className="product-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          {product.features && product.features.length > 0 && (
            <div className="product-features">
              <h3>Features</h3>
              <ul>
                {product.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="product-actions">
            <button onClick={handleAddToCart} className="btn-add-to-cart">
              Add to Cart
            </button>
            <button onClick={handleCustomize} className="btn-customize">
              Customize
            </button>
            <button
              onClick={handleLikeToggle}
              className={`btn-like ${isLiked ? "liked" : ""}`}
            >
              {isLiked ? "❤️" : "🤍"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
