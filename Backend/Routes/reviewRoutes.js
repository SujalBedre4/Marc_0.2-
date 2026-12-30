import { Router } from 'express';
const router = Router();
import { getAllReviews, getReviewsByProduct, createReview, updateReview, deleteReview } from '../controllers/reviewController';

// GET /api/reviews - Get all reviews
router.get('/', getAllReviews);

// GET /api/reviews/product/:productId - Get reviews for specific product
router.get('/product/:productId', getReviewsByProduct);

// POST /api/reviews - Create new review
router.post('/', createReview);

// PUT /api/reviews/:id - Update review
router.put('/:id', updateReview);

// DELETE /api/reviews/:id - Delete review
router.delete('/:id', deleteReview);

export default router;