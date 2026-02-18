const express = require('express');
const router = express.Router();
const Hotel = require('../models/Hotel');
const Booking = require('../models/Booking');
router.get('/', async (req, res) => {
    try {
        const hotels = await Hotel.find().populate('placeId', 'name region');
        res.json(hotels);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
router.get('/places/:placeId', async (req, res) => {
    try {
        const hotels = await Hotel.find({ placeId: req.params.placeId });
        res.json(hotels);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
router.get('/:id', async (req, res) => {
    try {
        const hotel = await Hotel.findById(req.params.id).populate('placeId');
        if (!hotel) return res.status(404).json({ message: 'Hotel not found' });
        res.json(hotel);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
router.post('/book', async (req, res) => {
    const booking = new Booking({
        hotelId: req.body.hotelId,
        customerName: req.body.customerName,
        email: req.body.email,
        phone: req.body.phone,
        age: req.body.age,
        checkIn: req.body.checkIn,
        checkOut: req.body.checkOut,
        guests: req.body.guests,
        purpose: req.body.purpose
    });
    try {
        const newBooking = await booking.save();
        res.status(201).json(newBooking);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});
router.get('/admin/all', async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate({
                path: 'hotelId',
                populate: { path: 'placeId', select: 'name' }
            })
            .sort({ createdAt: -1 });
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
router.post('/:id/status', async (req, res) => {
    try {
        console.log(`Update Status Request (POST): ID=${req.params.id}, Body=`, req.body);
        res.header("Access-Control-Allow-Origin", "http://127.0.0.1:5500");
        res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
        const { status } = req.body;
        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        if (!booking) return res.status(404).json({ message: 'Booking not found' });
        res.json(booking);
    } catch (err) {
        console.error("Update Status Error:", err);
        res.status(500).json({ message: err.message });
    }
});
router.post('/hotels', async (req, res) => {
    const hotel = new Hotel({
        name: req.body.name,
        placeId: req.body.placeId,
        description: req.body.description,
        pricePerNight: req.body.pricePerNight,
        imageUrl: req.body.imageUrl,
        amenities: req.body.amenities, 
        rating: req.body.rating || 4.5
    });
    try {
        const newHotel = await hotel.save();
        res.status(201).json(newHotel);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});
module.exports = router;
