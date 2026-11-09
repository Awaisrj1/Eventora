const express = require('express');
const router = express.Router();
const {protect , admin} = require('../middleware/auth');
const {bookEvent , sendBookingOTP , getMyBookings , confirmBooking , cancelBooking} = require('../controllers/bookingController');

// @route booking functions
// @route book an event
router.post('/', protect , bookEvent);
// @route send booking otp
router.post('/send-otp', protect, sendBookingOTP);
// @route get my bookings
router.get('/my' , protect , getMyBookings);
// @route confirm booking || admin only
router.put('/:id/confirm', protect , admin , confirmBooking);
// @route cancel booking by user
router.delete('/:id', protect , cancelBooking);

module.exports = router;