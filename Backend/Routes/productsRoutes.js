const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// GET /api/products - Get all products
router.get('/', productController.getAllProducts);

// GET /api/products/:id - Get single product by ID
router.get('/:id', productController.getProductById);

// POST /api/products - Create new product (admin)
router.post('/', productController.createProduct);

// PUT /api/products/:id - Update product (admin)
router.put('/:id', productController.updateProduct);

// DELETE /api/products/:id - Delete product (admin)
router.delete('/:id', productController.deleteProduct);

module.exports = router;