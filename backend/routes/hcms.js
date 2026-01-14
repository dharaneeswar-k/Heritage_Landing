const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { check, validationResult } = require('express-validator');
const HeritagePlace = require('../models/HeritagePlace');
const Trail = require('../models/Trail');
const Event = require('../models/Event');
router.get('/places', auth, async (req, res) => {
    try {
        const places = await HeritagePlace.find().sort({ createdAt: -1 });
        res.json(places);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
router.post('/places', [auth, [check('name', 'Name is required').not().isEmpty()]], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    try {
        const newPlace = new HeritagePlace(req.body);
        const place = await newPlace.save();
        res.json(place);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
router.put('/places/:id', auth, async (req, res) => {
    try {
        let place = await HeritagePlace.findById(req.params.id);
        if (!place) return res.status(404).json({ msg: 'Place not found' });
        place = await HeritagePlace.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
        res.json(place);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
router.delete('/places/:id', auth, async (req, res) => {
    try {
        await HeritagePlace.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Place removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
router.get('/events', auth, async (req, res) => {
    try {
        const events = await Event.find().sort({ date: 1 });
        res.json(events);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
router.post('/events', [auth, [check('title', 'Title is required').not().isEmpty()]], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    try {
        const newEvent = new Event(req.body);
        const event = await newEvent.save();
        res.json(event);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
router.put('/events/:id', auth, async (req, res) => {
    try {
        let event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ msg: 'Event not found' });
        event = await Event.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
        res.json(event);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
router.delete('/events/:id', auth, async (req, res) => {
    try {
        await Event.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Event removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
router.get('/trails', auth, async (req, res) => {
    try {
        const trails = await Trail.find().sort({ createdAt: -1 });
        res.json(trails);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
router.post('/trails', [auth, [check('title', 'Title is required').not().isEmpty()]], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    try {
        const newTrail = new Trail(req.body);
        const trail = await newTrail.save();
        res.json(trail);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
router.put('/trails/:id', auth, async (req, res) => {
    try {
        let trail = await Trail.findById(req.params.id);
        if (!trail) return res.status(404).json({ msg: 'Trail not found' });
        trail = await Trail.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
        res.json(trail);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
router.delete('/trails/:id', auth, async (req, res) => {
    try {
        await Trail.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Trail removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
const Season = require('../models/Season');
router.get('/seasons', auth, async (req, res) => {
    try {
        const seasons = await Season.find();
        res.json(seasons);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
router.post('/seasons', [auth, [check('name', 'Name is required').not().isEmpty()]], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    try {
        const newSeason = new Season(req.body);
        const season = await newSeason.save();
        res.json(season);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
router.put('/seasons/:id', auth, async (req, res) => {
    try {
        let season = await Season.findById(req.params.id);
        if (!season) return res.status(404).json({ msg: 'Season not found' });
        season = await Season.findByIdAndUpdate(req.params.id, { $set: req.body }, { new: true });
        res.json(season);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
router.delete('/seasons/:id', auth, async (req, res) => {
    try {
        await Season.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Season removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});
module.exports = router;
