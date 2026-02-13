const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

const {
  createReview,
  getReviewsByService,
  getAllReviewsAdmin,
  approveReview,
  deleteReview,
} = require('../controllers/reviewController');

router.post('/', protect, createReview);                   
router.get('/service/:serviceId', getReviewsByService);     

router.get('/admin/all', protect, admin, getAllReviewsAdmin);
router.put('/admin/:id/approve', protect, admin, approveReview);
router.delete('/admin/:id', protect, admin, deleteReview);

module.exports = router;