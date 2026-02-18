const express = require('express');
const router = express.Router();
const HeritagePlace = require('../models/HeritagePlace');
const Trail = require('../models/Trail');
const Event = require('../models/Event');
const Season = require('../models/Season');
router.get('/places', async (req, res) => {
    try {
        const places = await HeritagePlace.find().sort({ date: -1 });
        res.json(places);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
router.get('/places/featured', async (req, res) => {
    try {
        const places = await HeritagePlace.find({ featured: true }).limit(6);
        res.json(places);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
router.get('/places/:id', async (req, res) => {
    try {
        const place = await HeritagePlace.findById(req.params.id);
        if (!place) {
            return res.status(404).json({ msg: 'Place not found' });
        }
        res.json(place);
    } catch (err) {
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Place not found' });
        }
        res.status(500).send('Server Error');
    }
});
router.get('/trails', async (req, res) => {
    try {
        const trails = await Trail.find().populate('places', ['name', 'location']);
        res.json(trails);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
router.get('/trails/:id', async (req, res) => {
    try {
        const trail = await Trail.findById(req.params.id).populate('places', ['name', 'location']);
        if (!trail) {
            return res.status(404).json({ msg: 'Trail not found' });
        }
        res.json(trail);
    } catch (err) {
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Trail not found' });
        }
        res.status(500).send('Server Error');
    }
});
router.get('/events', async (req, res) => {
    try {
        const events = await Event.find().sort({ date: 1 });
        res.json(events);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
router.get('/events/:id', async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) {
            return res.status(404).json({ msg: 'Event not found' });
        }
        res.json(event);
    } catch (err) {
        if (err.kind === 'ObjectId') {
            return res.status(404).json({ msg: 'Event not found' });
        }
        res.status(500).send('Server Error');
    }
});
router.get('/seasons', async (req, res) => {
    try {
        const seasons = await Season.find();
        res.json(seasons);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
module.exports = router;
