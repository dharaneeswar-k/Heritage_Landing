const mongoose = require('mongoose');
const Hotel = require('../models/Hotel');
const HeritagePlace = require('../models/HeritagePlace');
require('dotenv').config({ path: '../.env' });
const debugHotels = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/heritage_db');
        console.log("Connected to DB");
        const placeId = '6995ec87e22978dfb85022f1'; 
        if (!mongoose.Types.ObjectId.isValid(placeId)) {
            console.log(`INVALID PLACE ID FORMAT: ${placeId}`);
        } else {
            const place = await HeritagePlace.findById(placeId);
            if (!place) {
                console.log(`Place with ID ${placeId} NOT FOUND.`);
            } else {
                console.log(`Place FOUND: ${place.name}`);
            }
            const hotels = await Hotel.find({ placeId: placeId });
            console.log(`Hotels found for ID ${placeId}: ${hotels.length}`);
        }
        console.log("\n--- VALID PLACE IDs ---");
        const allPlaces = await HeritagePlace.find({}, '_id name').limit(3);
        allPlaces.forEach(p => console.log(`${p.name}: ${p._id}`));
        mongoose.disconnect();
    } catch (err) {
        console.error("Error:", err);
    }
};
debugHotels();
