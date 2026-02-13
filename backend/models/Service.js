const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'عنوان سرویس الزامی است'],
      trim: true,
      minlength: [3, 'عنوان باید حداقل ۳ کاراکتر باشد'],
    },
    description: {
      type: String,
      required: [true, 'توضیحات الزامی است'],
      trim: true,
    },
    duration: {
      type: Number, 
      required: [true, 'مدت زمان الزامی است'],
      min: [5, 'حداقل مدت زمان ۵ دقیقه'],
    },
    price: {
      type: Number,
      required: [true, 'قیمت الزامی است'],
      min: [0, 'قیمت نمی‌تواند منفی باشد'],
    },
    image: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Service', serviceSchema);