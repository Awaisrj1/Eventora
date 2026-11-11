const express = require('express');
const router = express.Router();
const {protect , admin} = require('../middleware/auth');
const {bookEvent , sendBookingOTP , getMyBookings , confirmBooking , cancelBooking , payForBooking, rejectBooking ,getAllBookings} = require('../controllers/bookingController');

// @route booking functions
// @route book an event
router.post('/', protect , bookEvent);
// @route send booking otp
router.post('/send-otp', protect, sendBookingOTP);
// @route get my bookings
router.get('/my' , protect , getMyBookings);
// @route get all bookings || admin only
router.get('/all', protect, admin, getAllBookings);
// @route only logged-in user can make payment
router.post('/:id/pay', protect, payForBooking);
// @route confirm booking || admin only
router.put('/:id/confirm', protect , admin , confirmBooking);
// @route Rejection for Booking 
router.put('/:id/reject', protect, admin, rejectBooking);
// @route cancel booking by user
router.delete('/:id', protect , cancelBooking);

module.exports = router;