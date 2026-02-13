const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'کاربر الزامی است'],
    },
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
      required: [true, 'سرویس الزامی است'],
    },
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
    },
    rating: {
      type: Number,
      required: [true, 'امتیاز الزامی است'],
      min: [1, 'حداقل امتیاز ۱ است'],
      max: [5, 'حداکثر امتیاز ۵ است'],
    },
    comment: {
      type: String,
      trim: true,
      maxlength: [500, 'نظر حداکثر ۵۰۰ کاراکتر می‌تواند باشد'],
    },
    isApproved: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

reviewSchema.index({ user: 1, service: 1 }, { unique: true });

reviewSchema.index({ service: 1, isApproved: 1 });

module.exports = mongoose.model('Review', reviewSchema);