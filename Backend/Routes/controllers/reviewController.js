// filepath: /home/keren/Marc_0.2/Backend/controllers/reviewController.js
const Review = require('../models/Review');

const reviewController = {
  // Get all reviews
  getAllReviews: async (req, res) => {
    try {
      const reviews = await Review.findAll();
      res.json({
        success: true,
        data: reviews,
        count: reviews.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to fetch reviews',
        message: error.message
      });
    }
  },

  // Get reviews by product ID
  getReviewsByProduct: async (req, res) => {
    try {
      const { productId } = req.params;
      const reviews = await Review.findByProductId(productId);
      
      res.json({
        success: true,
        data: reviews,
        count: reviews.length
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to fetch product reviews',
        message: error.message
      });
    }
  },

  // Create new review
  createReview: async (req, res) => {
    try {
      const reviewData = req.body;
      const newReview = await Review.create(reviewData);
      
      res.status(201).json({
        success: true,
        data: newReview,
        message: 'Review created successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: 'Failed to create review',
        message: error.message
      });
    }
  },

  // Update review
  updateReview: async (req, res) => {
    try {
      const { id } = req.params;
      const updateData = req.body;
      
      const updatedReview = await Review.update(id, updateData);
      
      if (!updatedReview) {
        return res.status(404).json({
          success: false,
          error: 'Review not found'
        });
      }

      res.json({
        success: true,
        data: updatedReview,
        message: 'Review updated successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: 'Failed to update review',
        message: error.message
      });
    }
  },

  // Delete review
  deleteReview: async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await Review.delete(id);
      
      if (!deleted) {
        return res.status(404).json({
          success: false,
          error: 'Review not found'
        });
      }

      res.json({
        success: true,
        message: 'Review deleted successfully'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Failed to delete review',
        message: error.message
      });
    }
  }
};

module.exports = reviewController;