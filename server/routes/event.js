const express = require('express');
const router = express.Router();
const {protect, admin} = require('../middleware/auth');
const {getAllEvents, getEventById, createEvent, updateEvent, deleteEvent} = require('../controllers/eventController');

// get all events
router.get('/', getAllEvents);

// get a single event by id
router.get('/:id', getEventById);

// create a new event (admin only)
router.post('/', protect, admin, createEvent);

// update an event by id (admin only)
router.put('/:id', protect, admin, updateEvent);

// delete an event by id (admin only)
router.delete('/:id', protect, admin, deleteEvent);

module.exports = router;