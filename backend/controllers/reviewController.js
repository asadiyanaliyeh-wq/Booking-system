const Review = require('../models/Review');
const Booking = require('../models/Booking');
const Service = require('../models/Service');


const createReview = async (req, res) => {
  try {
    const { serviceId, bookingId, rating, comment } = req.body;
    const userId = req.user._id;

    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ message: 'سرویس یافت نشد' });
    }

    let booking = null;
    if (bookingId) {
      booking = await Booking.findById(bookingId);
      if (!booking) {
        return res.status(404).json({ message: 'رزرو یافت نشد' });
      }
      if (booking.user.toString() !== userId.toString()) {
        return res.status(403).json({ message: 'این رزرو متعلق به شما نیست' });
      }
      if (booking.status !== 'confirmed') {
        return res.status(400).json({ message: 'فقط رزروهای تأییدشده می‌توانند نظر دهند' });
      }
    }

    if (bookingId) {
      const existingReview = await Review.findOne({ user: userId, booking: bookingId });
      if (existingReview) {
        return res.status(400).json({ message: 'شما قبلاً برای این رزرو نظر داده‌اید' });
      }
    }

    const review = await Review.create({
      user: userId,
      service: serviceId,
      booking: bookingId || null, 
      rating,
      comment,
    });

    res.status(201).json(review);
  } catch (error) {
    console.error('خطا در createReview:', error);   
    res.status(500).json({ message: error.message || 'خطای سرور در ثبت نظر' });
  }
};


const getReviewsByService = async (req, res) => {
  try {
    const reviews = await Review.find({ service: req.params.serviceId })
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    const avgRating =
      reviews.length > 0
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        : 0;

    res.json({
      reviews,
      averageRating: avgRating.toFixed(1),
      totalReviews: reviews.length,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllReviewsAdmin = async (req, res) => {
  try {
    const reviews = await Review.find({})
      .populate('user', 'name email')
      .populate('service', 'title')
      .populate('booking', 'date startTime endTime')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const approveReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { isApproved: true },
      { new: true }
    );

    if (!review) {
      return res.status(404).json({ message: 'نظر یافت نشد' });
    }

    res.json({ message: 'نظر تأیید شد', review });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const deleteReview = async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);

    if (!review) {
      return res.status(404).json({ message: 'نظر یافت نشد' });
    }

    res.json({ message: 'نظر حذف شد' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createReview,
  getReviewsByService,
  getAllReviewsAdmin,
  approveReview,
  deleteReview,
};