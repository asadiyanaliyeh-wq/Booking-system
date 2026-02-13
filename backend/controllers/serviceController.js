const Service = require('../models/Service');
const Review = require('../models/Review');  
const Booking = require('../models/Booking');
const TimeSlot = require('../models/TimeSlot');


const getServices = async (req, res) => {
  try {
    const servicesWithRating = await Service.aggregate([
      {
        $lookup: {
          from: 'reviews',
          let: { serviceId: '$_id' },
          pipeline: [
            { $match: { $expr: { $eq: ['$service', '$$serviceId'] } } },
            { $match: { isApproved: true } },
          ],
          as: 'approvedReviews',
        },
      },
      {
        $addFields: {
          averageRating: {
            $cond: {
              if: { $gt: [{ $size: '$approvedReviews' }, 0] },
              then: { $round: [{ $divide: [{ $sum: '$approvedReviews.rating' }, { $size: '$approvedReviews' }] }, 1] },
              else: 0,
            },
          },
          reviewCount: { $size: '$approvedReviews' },
        },
      },
      { $project: { approvedReviews: 0 } },
      { $sort: { createdAt: -1 } },
    ]);

    res.json(servicesWithRating);
  } catch (error) {
    console.error('خطا در getServices:', error.stack);
    res.status(500).json({ message: 'خطا در دریافت خدمات' });
  }
};


const getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({ message: 'سرویس یافت نشد' });
    }

    // میانگین امتیاز و تعداد نظرات
    const approvedReviews = await Review.find({
      service: service._id,
      isApproved: true,
    });

    const avgRating = approvedReviews.length > 0
      ? approvedReviews.reduce((sum, r) => sum + r.rating, 0) / approvedReviews.length
      : 0;

    const serviceWithRating = {
      ...service.toObject(),
      averageRating: avgRating.toFixed(1),
      reviewCount: approvedReviews.length,
    };

    res.json(serviceWithRating);
  } catch (error) {
    console.error('خطا در getServiceById:', error.stack);
    res.status(500).json({ message: 'خطا در دریافت سرویس', error: error.message });
  }
};


const createService = async (req, res) => {
  try {
    const { title, description, duration, price, image } = req.body;

    if (!title || !description || !duration || !price) {
      return res.status(400).json({ message: 'عنوان، توضیحات، مدت زمان و قیمت اجباری هستند' });
    }

    const service = await Service.create({
      title,
      description,
      duration: Number(duration),
      price: Number(price),
      image: image || '',
    });

    res.status(201).json(service);
  } catch (error) {
    res.status(400).json({ message: error.message || 'خطا در ایجاد سرویس' });
  }
};


const deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({ message: 'سرویس یافت نشد' });
    }

    const activeBookings = await Booking.countDocuments({
      service: req.params.id,
      status: { $in: ['pending', 'confirmed'] },
    });

    if (activeBookings > 0) {
      return res.status(400).json({
        message: 'این سرویس دارای رزرو فعال است و نمی‌توان آن را حذف کرد',
      });
    }

    await Service.findByIdAndDelete(req.params.id);
    await TimeSlot.deleteMany({ service: req.params.id });

    res.json({ message: 'سرویس با موفقیت حذف شد' });
  } catch (error) {
    res.status(500).json({ message: error.message || 'خطا در حذف سرویس' });
  }
};

module.exports = {
  getServices,
  getServiceById,
  createService,
  deleteService,
};