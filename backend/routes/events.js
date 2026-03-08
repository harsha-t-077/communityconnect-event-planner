const express = require('express');
const Event = require('../models/Event');
const User = require('../models/User');
const auth = require('../middleware/auth');
const router = express.Router();

// Create Event
router.post('/', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const newEvent = new Event({
            ...req.body,
            organizerId: req.user.id,
            organizerName: user.name
        });
        const savedEvent = await newEvent.save();

        // Add to user's created events
        user.createdEvents.push(savedEvent._id);
        await user.save();

        res.status(201).json(savedEvent);
    } catch (err) {
        console.error('CRITICAL Event Creation Error:', err);
        const errorMsg = err.name === 'ValidationError'
            ? Object.values(err.errors).map(e => e.message).join(', ')
            : err.message;
        res.status(500).json({ message: errorMsg || 'Server error' });
    }
});

// Get All Events (with Search/Filter)
router.get('/', async (req, res) => {
    try {
        const { title, category, date, sort } = req.query;
        let query = {};

        if (title) query.title = { $regex: title, $options: 'i' };
        if (category) query.category = category;
        if (date) {
            const start = new Date(date);
            const end = new Date(date);
            end.setHours(23, 59, 59, 999);
            query.date = { $gte: start, $lte: end };
        }

        let events = Event.find(query);

        if (sort === 'upcoming') {
            events = events.sort({ date: 1 });
        } else {
            events = events.sort({ createdAt: -1 });
        }

        const results = await events.populate('organizerId', 'name');
        res.json(results);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Get Single Event
router.get('/:id', async (req, res) => {
    try {
        const event = await Event.findById(req.params.id).populate('organizerId', 'name').populate('attendees', 'name email');
        if (!event) return res.status(404).json({ message: 'Event not found' });
        res.json(event);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Update Event
router.put('/:id', auth, async (req, res) => {
    try {
        let event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: 'Event not found' });

        if (event.organizerId.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(event);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Delete Event
router.delete('/:id', auth, async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: 'Event not found' });

        if (event.organizerId.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await Event.findByIdAndDelete(req.params.id);

        // Remove from user's created events
        await User.findByIdAndUpdate(req.user.id, { $pull: { createdEvents: req.params.id } });

        res.json({ message: 'Event removed' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// RSVP to Event
router.post('/:id/rsvp', auth, async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: 'Event not found' });

        if (event.attendees.includes(req.user.id)) {
            return res.status(400).json({ message: 'Already RSVPed' });
        }

        if (event.maxParticipants && event.attendees.length >= event.maxParticipants) {
            return res.status(400).json({ message: 'Event is full' });
        }

        event.attendees.push(req.user.id);
        await event.save();

        await User.findByIdAndUpdate(req.user.id, { $push: { joinedEvents: req.params.id } });

        res.json({ message: 'RSVP successful' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Cancel RSVP
router.post('/:id/cancel-rsvp', auth, async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: 'Event not found' });

        event.attendees = event.attendees.filter(id => id.toString() !== req.user.id);
        await event.save();

        await User.findByIdAndUpdate(req.user.id, { $pull: { joinedEvents: req.params.id } });

        res.json({ message: 'RSVP cancelled' });
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Get My Created Events
router.get('/my/created', auth, async (req, res) => {
    try {
        const events = await Event.find({ organizerId: req.user.id });
        res.json(events);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Get My Joined Events
router.get('/my/joined', auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate('joinedEvents');
        res.json(user.joinedEvents);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
