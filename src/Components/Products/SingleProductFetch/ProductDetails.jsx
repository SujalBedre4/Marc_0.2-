import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Row,
  Col,
  ListGroup,
  Button,
  Image,
  ListGroupItem,
  Carousel,
} from "react-bootstrap";
import { getProductDetails } from "../../../Store/Reducer/Products/ProductAction";
import Loader from "../../Shared/Loader";
import Message from "../../Shared/Alert";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    loading,
    product,
    error,
  } = useSelector((state) => state.productDetails);

  useEffect(() => {
    dispatch(getProductDetails(id));
  }, [dispatch, id]);

  const handleAddToCart = () => {
    console.log("Added to cart:", product);
    // Add your cart logic here
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "400px" }}>
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">
        <Message variant="danger">{error}</Message>
        <Button onClick={() => navigate(-1)} className="mt-3">
          Go Back
        </Button>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mt-5">
        <Message variant="info">Product not found</Message>
        <Button onClick={() => navigate(-1)} className="mt-3">
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <Button onClick={() => navigate(-1)} className="mb-3">
        ← Back to Products
      </Button>
      
      <Row>
        <Col md={6}>
          {product.images && product.images.length > 0 ? (
            <Carousel>
              {product.images.map((image, index) => (
                <Carousel.Item key={index}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fluid
                    className="d-block w-100"
                  />
                </Carousel.Item>
              ))}
            </Carousel>
          ) : (
            <Image
              src="/images/placeholder.png"
              alt="No image"
              fluid
            />
          )}
        </Col>
        
        <Col md={6}>
          <ListGroup variant="flush">
            <ListGroupItem>
              <h2>{product.title}</h2>
            </ListGroupItem>

            <ListGroupItem>
              <p>{product.description}</p>
            </ListGroupItem>

            {product.features && product.features.length > 0 && (
              <ListGroupItem>
                <h5>Features:</h5>
                <ul>
                  {product.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
              </ListGroupItem>
            )}

            <ListGroupItem>
              <h4 className="text-primary">{product.price}</h4>
            </ListGroupItem>

            <ListGroupItem>
              <Button 
                variant="primary" 
                onClick={handleAddToCart}
                className="w-100"
              >
                Add to Cart
              </Button>
            </ListGroupItem>
          </ListGroup>
        </Col>
      </Row>
    </div>
  );
};

export default ProductDetails;
