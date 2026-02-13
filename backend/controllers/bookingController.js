const TimeSlot = require('../models/TimeSlot');
const Service = require('../models/Service');
const Booking = require('../models/Booking');

const getAllAvailableTimeSlots = async (req, res) => {
  try {
    const { serviceId } = req.params;

    const now = new Date();

    const slots = await TimeSlot.find({
      service: serviceId,
      isBooked: false,
      date: { $gte: now },
    })
      .sort({ date: 1, startTime: 1 }) 
      .populate('service', 'title duration price');

    res.json(slots);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'خطا در دریافت تایم‌های آزاد' });
  }
};


const createTimeSlots = async (req, res) => {
  try {
    const { serviceId, date, startTimes } = req.body;

    if (!serviceId || !date || !Array.isArray(startTimes) || startTimes.length === 0) {
      return res.status(400).json({ message: 'اطلاعات ناقص است' });
    }

    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ message: 'سرویس یافت نشد' });
    }

    const createdSlots = [];

    for (const startTime of startTimes) {
      const [hours, minutes] = startTime.split(':').map(Number);
      const startDateTime = new Date(date);
      startDateTime.setHours(hours, minutes, 0, 0);

      const endDateTime = new Date(startDateTime.getTime() + service.duration * 60 * 1000);
      const endTime = endDateTime.toTimeString().slice(0, 5); 

      const existing = await TimeSlot.findOne({
        service: serviceId,
        date,
        startTime,
      });

      if (existing) {
        continue; 
      }

      const slot = await TimeSlot.create({
        service: serviceId,
        date,
        startTime,
        endTime,
        isBooked: false,
      });

      createdSlots.push(slot);
    }

    res.status(201).json({
      message: `${createdSlots.length} اسلات ایجاد شد`,
      slots: createdSlots,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const createBooking = async (req, res) => {
  try {
    const { serviceId, timeSlotId, notes } = req.body;
    const userId = req.user._id; 

    const service = await Service.findById(serviceId);
    if (!service) return res.status(404).json({ message: 'سرویس یافت نشد' });

    const slot = await TimeSlot.findById(timeSlotId);
    if (!slot || slot.service.toString() !== serviceId || slot.isBooked) {
      return res.status(400).json({ message: 'اسلات موجود نیست یا قبلاً رزرو شده' });
    }

    const existingBooking = await Booking.findOne({ user: userId, timeSlot: timeSlotId });
    if (existingBooking) {
      return res.status(400).json({ message: 'این اسلات قبلاً توسط شما رزرو شده' });
    }

    const booking = await Booking.create({
      user: userId,
      service: serviceId,
      timeSlot: timeSlotId,
      date: slot.date,
      startTime: slot.startTime,
      endTime: slot.endTime,
      notes,
      status: 'pending',
    });

    slot.isBooked = true;
    await slot.save();

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('service', 'title duration price')
      .populate('timeSlot', 'date startTime endTime')
      .sort({ date: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) return res.status(404).json({ message: 'رزرو یافت نشد' });
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'این رزرو متعلق به شما نیست' });
    }
    if (booking.status === 'cancelled') {
      return res.status(400).json({ message: 'رزرو قبلاً لغو شده' });
    }


    const slot = await TimeSlot.findById(booking.timeSlot);
    if (slot) {
      slot.isBooked = false;
      await slot.save();
    }

    booking.status = 'cancelled';
    await booking.save();

    res.json({ message: 'رزرو با موفقیت لغو شد', booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({})
      .populate('user', 'name email')
      .populate('service', 'title price duration')
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message || 'خطا در دریافت رزروها' });
  }
};


const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['pending', 'confirmed', 'cancelled'].includes(status)) {
      return res.status(400).json({ message: 'وضعیت نامعتبر است' });
    }

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: 'رزرو یافت نشد' });
    }

    if (status === 'cancelled' && booking.status !== 'cancelled') {
      const slot = await TimeSlot.findById(booking.timeSlot);
      if (slot) {
        slot.isBooked = false;
        await slot.save();
      }
    }

    booking.status = status;
    await booking.save();

    res.json({ message: `وضعیت به ${status} تغییر یافت`, booking });
  } catch (error) {
    res.status(500).json({ message: error.message || 'خطا در بروزرسانی وضعیت' });
  }
};

const createTimeSlotsForService = async (req, res) => {
  try {
    const { serviceId, slots } = req.body;
  

    if (!serviceId || !Array.isArray(slots) || slots.length === 0) {
      return res.status(400).json({ message: 'serviceId و آرایه slots الزامی است' });
    }

    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ message: 'سرویس یافت نشد' });
    }

    const createdSlots = [];
    const errors = [];

    for (const slotData of slots) {
      const { date, startTime, endTime } = slotData;

      const existing = await TimeSlot.findOne({
        service: serviceId,
        date,
        startTime,
      });

      if (existing) {
        errors.push(`اسلات ${startTime} در تاریخ ${date} قبلاً وجود دارد`);
        continue;
      }

      const slot = await TimeSlot.create({
        service: serviceId,
        date: new Date(date),
        startTime,
        endTime,
        isBooked: false,
      });

      createdSlots.push(slot);
    }

    if (createdSlots.length === 0 && errors.length > 0) {
      return res.status(400).json({ message: 'هیچ اسلاتی ایجاد نشد', errors });
    }

    res.status(201).json({
      message: `${createdSlots.length} اسلات ایجاد شد`,
      slots: createdSlots,
      errors: errors.length > 0 ? errors : undefined,
    });
  } catch (error) {
    console.error('خطا در ایجاد اسلات‌ها:', error);
    res.status(500).json({ message: 'خطای سرور در ایجاد اسلات‌ها' });
  }
};

module.exports = {
  getAllAvailableTimeSlots,
  createTimeSlots,
  createBooking,
  getMyBookings,
  getAllBookings,
  cancelBooking,
  updateBookingStatus,
  createTimeSlotsForService,
};
