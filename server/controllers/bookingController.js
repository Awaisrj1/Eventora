
const Booking = require('../models/Bookings');
const OTP = require('../models/OTP');
const Event = require('../models/Event');
const { sendOTPEmail, sendBookingEmail } = require('../utils/mail');

const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

// Send booking OTP
exports.sendBookingOTP = async (req, res) => {
    try {
        const otp = generateOTP();

        await OTP.findOneAndDelete({
            email: req.user.email,
            action: 'event_booking'
        });

        await OTP.create({
            email: req.user.email,
            otp,
            action: 'event_booking'
        });

        await sendOTPEmail(req.user.email, otp, 'event_booking');

        res.status(200).json({
            message: 'OTP sent to your email for booking confirmation.'
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Book an event
exports.bookEvent = async (req, res) => {
    try {
        const { eventId, otp } = req.body;

        const otpRecord = await OTP.findOne({
            email: req.user.email,
            otp,
            action: 'event_booking'
        });

        if (!otpRecord) {
            return res.status(400).json({ message: 'Invalid OTP' });
        }

        const event = await Event.findById(eventId);

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        if (event.availableSeats <= 0) {
            return res.status(400).json({
                message: 'No available seats for this event'
            });
        }

        const existingBooking = await Booking.findOne({
            userId: req.user._id,
            eventId: eventId
        });

        if (existingBooking) {
            return res.status(400).json({
                message: 'You have already booked this event'
            });
        }

        const newBooking = await Booking.create({
            userId: req.user._id,
            eventId: eventId,
            status: 'pending',
            paymentStatus: 'not_paid',
            amount: event.ticketPrice
        });

        await OTP.deleteMany({
            email: req.user.email,
            action: 'event_booking'
        });

        res.status(201).json({
            message: 'Event booked successfully. Please check your email for confirmation.',
            booking: newBooking
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get my bookings
exports.getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({userId: req.user._id}).populate('eventId');

        res.status(200).json(bookings);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Confirm booking
exports.confirmBooking = async (req, res) => {
    try {
        const paymentStatus = req.body.paymentStatus;

        if (paymentStatus !== 'paid') {
            return res.status(400).json({
                message: 'Payment not completed'
            });
        }

        const booking = await Booking.findById(req.params.id)
            .populate('eventId')
            .populate('userId');

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found'
            });
        }

        if (booking.paymentStatus === 'paid') {
            return res.status(400).json({
                message: 'Booking already confirmed'
            });
        }

        const event = await Event.findById(booking.eventId._id);

        if (!event) {
            return res.status(404).json({
                message: 'Event not found'
            });
        }

        if (event.availableSeats <= 0) {
            return res.status(400).json({
                message: 'No available seats for this event'
            });
        }

        booking.status = 'confirmed';
        booking.paymentStatus = 'paid';

        await booking.save();

        event.availableSeats -= 1;
        await event.save();

        await sendBookingEmail(
            req.user.email,
            event.title,
            booking._id
        );

        res.status(200).json({
            message: 'Booking confirmed and email sent successfully'
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Cancel booking
exports.cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({message: 'Booking not found'});
        }

        if (booking.userId.toString() !== req.user._id.toString()) {
            return res.status(403).json({message: 'Not authorized to cancel this booking'});
        }

        if (booking.status === 'cancelled') {
            return res.status(400).json({message: 'Booking already cancelled'});
        }

        booking.status = 'cancelled';
        await booking.save();

        if (booking.paymentStatus === 'paid') {
            const event = await Event.findById(booking.eventId._id);
            event.availableSeats += 1;
            await event.save();
        }
    
        await booking.remove();
        res.status(200).json({
            message: 'Booking cancelled successfully'
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
