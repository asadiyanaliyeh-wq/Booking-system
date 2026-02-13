const express = require('express');
const router = express.Router();
const {
  getAvailableTimeSlots,
  createTimeSlots,
  createBooking,
  getMyBookings,
  cancelBooking,
  updateBookingStatus,
  getAllBookings,
  createTimeSlotsForService,
  getAllAvailableTimeSlots,
} = require('../controllers/bookingController');

const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

router.get('/timeslots/:serviceId/all', getAllAvailableTimeSlots);
router.post('/', protect, createBooking);
router.get('/my', protect, getMyBookings);
router.put('/:id/cancel', protect, cancelBooking);



router.put('/:id/status', protect, admin, updateBookingStatus);
router.post('/timeslots', protect, admin, createTimeSlots);
router.get('/all', protect, admin, getAllBookings);
router.post('/timeslots/admin', protect, admin, createTimeSlotsForService);

module.exports = router;