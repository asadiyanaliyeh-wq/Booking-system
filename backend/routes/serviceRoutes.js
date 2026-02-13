const express = require('express');
const router = express.Router();

const {
  getServices,
  getServiceById,
  createService,
  deleteService,         
} = require('../controllers/serviceController');

const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

router.get('/', getServices);
router.get('/:id', getServiceById);

router.post('/', protect, admin, createService);
router.delete('/:id', protect, admin, deleteService);   

module.exports = router;