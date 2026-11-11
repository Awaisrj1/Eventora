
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
            action: 'event_booking',
            createdAt: {
                $gt: new Date(Date.now() - 5 * 60 * 1000)
            }
        });

        if (!otpRecord) {
            return res.status(400).json({ message: 'Invalid OTP' });
        }

        const event = await Event.findOne({
            _id: eventId,
            isDeleted: { $ne: true }
        });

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
            eventId: eventId,
            status: { $ne: 'cancelled' }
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
            message: 'Booking created successfully. Please complete payment to proceed.',
            booking: newBooking
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Pay for booking (Demo Payment)
exports.payForBooking = async (req, res) => {
    try {
        const booking = await Booking.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user._id,
                status: 'pending',
                paymentStatus: 'not_paid'
            },
            {
                $set: { paymentStatus: 'paid' }
            },
            { new: true }
        );

        if (!booking) {
            const existingBooking = await Booking.findOne({
                _id: req.params.id,
                userId: req.user._id
            });

            if (!existingBooking) {
                return res.status(404).json({
                    message: 'Booking not found'
                });
            }

            return res.status(400).json({
                message: 'Booking is already paid or cannot be paid'
            });
        }

        const event = await Event.findOneAndUpdate(
            {
                _id: booking.eventId,
                isDeleted: { $ne: true },
                availableSeats: { $gt: 0 }
            },
            {
                $inc: { availableSeats: -1 }
            },
            { new: true }
        );

        if (!event) {
            booking.paymentStatus = 'not_paid';
            await booking.save();

            return res.status(400).json({
                message: 'No available seats for this event'
            });
        }

        res.status(200).json({
            message: 'Payment successful. Waiting for admin approval.',
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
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
        const booking = await Booking.findById(req.params.id)
            .populate('eventId')
            .populate('userId');

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found'
            });
        }

        if (booking.status !== 'pending' || booking.paymentStatus !== 'paid') {
            return res.status(400).json({
                message: 'Only pending and paid bookings can be approved'
            });
        }

        if (booking.isApproved) {
            return res.status(400).json({message: 'Booking already approved'});
        }

        const event = await Event.findOne({
            _id: booking.eventId._id,
            isDeleted: { $ne: true }
        });

        if (!event) {
            return res.status(404).json({
                message: 'Event not found or deleted'
            });
        }

        booking.status = 'confirmed';
        booking.isApproved = true;
        booking.approvedBy = req.user._id;
        booking.approvedAt = new Date();

        await booking.save();

        await sendBookingEmail(booking.userId.email, booking.userId.name, event.title);

        res.status(200).json({
            message: 'Booking approved and confirmation email sent successfully',
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Rejected Reason
exports.rejectBooking = async (req, res) => {
    try {
        const { rejectionReason } = req.body;

        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found'
            });
        }

        if (booking.status !== 'pending' || booking.paymentStatus !== 'paid') {
            return res.status(400).json({
                message: 'Only pending and paid bookings can be rejected'
            });
        }

        const event = await Event.findById(booking.eventId);

        booking.status = 'cancelled';
        booking.rejectionReason = rejectionReason || 'Rejected by admin';
        booking.paymentStatus = 'refunded';

        await booking.save();

        if (event && !event.isDeleted) {
            event.availableSeats += 1;
            await event.save();
        }

        res.status(200).json({
            message: 'Booking rejected and demo refund recorded',
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};




// Cancel booking
exports.cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({
                message: 'Booking not found'
            });
        }

        if (booking.userId.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: 'Not authorized to cancel this booking'
            });
        }

        if (booking.status === 'cancelled') {
            return res.status(400).json({
                message: 'Booking already cancelled'
            });
        }

        booking.status = 'cancelled';

        if (booking.paymentStatus === 'paid') {
            const event = await Event.findById(booking.eventId);

            if (event && !event.isDeleted) {
                event.availableSeats += 1;
                await event.save();
            }
        }

        await booking.save();

        res.status(200).json({
            message: 'Booking cancelled successfully',
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
