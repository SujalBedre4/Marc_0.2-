import React from "react";
import Products from "../../../../Backend/DB/Models/Products/ProductData.js";
import {
  Row,
  Col,
  ListGroup,
  Button,
  Image,
  ListGroupItem,
} from "react-bootstrap";

const ProductDetails = ({ match }) => {
  const productId = Products.find(
    (product) => product._id === parseInt(match.params.id)
  );
  return (
    <div>
      <Row>
        <Col md={6}>
          <Image
            src={productId.images[0].src}
            alt={productId.images[0].alt}
            fluid
          />
        </Col>
        <Col md={3}>
          <ListGroup variant="flush">
            <ListGroupItem>
              <h4>{productId.name}</h4>
            </ListGroupItem>

            <ListGroupItem>
              <p>{productId.description}</p>
            </ListGroupItem>
            <ListGroupItem>
              <p>
                <strong>Price:</strong> ${productId.price}
              </p>
            </ListGroupItem>
            <Button variant="primary">Add to Cart</Button>
          </ListGroup>
        </Col>
        <Col></Col>
      </Row>
    </div>
  );
};

export default ProductDetails;
