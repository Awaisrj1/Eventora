
const Event = require('../models/Event');
const mongoose = require('mongoose');
const Booking = require('../models/Bookings');

// Get all events
exports.getAllEvents = async (req, res) => {
    try {
        const filters = {};
        filters.isDeleted = { $ne: true };

        if (req.query.category) {
            filters.category = req.query.category;
        }

        if (req.query.ticketPrice) {
            filters.ticketPrice = req.query.ticketPrice;
        }

        if (req.query.title) {
           filters.title = {
                $regex: req.query.title,
                $options: 'i'
            };
        }

        const events = await Event.find(filters);
        res.status(200).json(events);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Get a single event by ID
exports.getEventById = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({message: 'Invalid event ID'});
        }
       const event = await Event.findOne({_id: req.params.id,isDeleted: { $ne: true }});

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        res.status(200).json(event);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Create a new event
exports.createEvent = async (req, res) => {
    const {
        title, description, date, location, category,
        totalSeats, availableSeats, ticketPrice, imageUrl
    } = req.body;

    try {
        const event = await Event.create({
            title,
            description,
            date,
            location,
            category,
            totalSeats,
            availableSeats: totalSeats, // Initially, available seats are equal to total seats
            ticketPrice,
            imageUrl,
            createdBy: req.user._id
        });

        res.status(201).json(event);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Update an event
exports.updateEvent = async (req, res) => {
    try {
        const {
            title, description, date, location, category,
            totalSeats, ticketPrice, imageUrl
        } = req.body;

        const event = await Event.findOneAndUpdate(
           { _id: req.params.id,
             isDeleted: { $ne: true }
            },
            {
                title,
                description,
                date,
                location,
                category,
                totalSeats,
                ticketPrice,
                imageUrl
            },
            { new: true, runValidators: true }
        );

        if (!event) {
            return res.status(404).json({ message: 'Event not found' });
        }

        res.status(200).json(event);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Delete Event (Soft Delete)
exports.deleteEvent = async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
            message: 'Invalid event ID'
            });
        }
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({
                message: 'Event not found'
            });
        }

        if (event.isDeleted) {
            return res.status(400).json({
                message: 'Event already deleted'
            });
        }

        event.isDeleted = true;
        await event.save();

        await Booking.updateMany(
            {
                eventId: event._id,
                status: { $ne: 'cancelled' }
            },
            {
                $set: { status: 'cancelled' }
            }
        );

        res.status(200).json({
            message: 'Event deleted and all related bookings cancelled successfully'
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
