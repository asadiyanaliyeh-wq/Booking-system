const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');

router.get('/protected', protect, (req, res) => {
  res.json({
    message: 'این روت حفاظت‌شده است!',
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
    },
  });
});

module.exports = router;