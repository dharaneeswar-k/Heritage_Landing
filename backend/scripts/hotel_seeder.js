const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const mongoose = require('mongoose');
const Hotel = require('../models/Hotel');
const HeritagePlace = require('../models/HeritagePlace');
const seedHotels = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB");
        const places = await HeritagePlace.find();
        if (places.length === 0) {
            console.log("No places found. Seed places first.");
            process.exit(1);
        }
        await Hotel.deleteMany({});
        console.log("Cleared existing hotels");
        const hotelData = [];
        const hotelTypes = ['Residency', 'Inn', 'Palace', 'Grand', 'Suites', 'Heritage Stay', 'Villas', 'Guest House'];
        const adjectives = ['Royal', 'Grand', 'Classic', 'Cozy', 'Imperial', 'Majestic', 'Serene', 'Elite'];
        for (const place of places) {
            const hotelCount = Math.floor(Math.random() * 4) + 5;
            for (let i = 1; i <= hotelCount; i++) {
                const randomType = hotelTypes[Math.floor(Math.random() * hotelTypes.length)];
                const randomAdj = adjectives[Math.floor(Math.random() * adjectives.length)];
                hotelData.push({
                    name: `${randomAdj} ${place.name} ${randomType} ${i}`,
                    placeId: place._id,
                    description: `Experience a luxurious stay at ${place.name} with top-notch amenities. Perfect for families and solo travelers alike.`,
                    pricePerNight: Math.floor(Math.random() * 5000) + 1200, 
                    images: [`https://loremflickr.com/800/600/hotel,luxury?lock=${place._id}${i}`],
                    rating: (Math.random() * 1.5 + 3.5).toFixed(1), 
                    amenities: ["Free Wi-Fi", "Breakfast", "AC", "Parking", "Pool", "Spa"].sort(() => 0.5 - Math.random()).slice(0, 4)
                });
            }
        }
        await Hotel.insertMany(hotelData);
        console.log(`Seeded ${hotelData.length} hotels successfully`);
        mongoose.disconnect();
    } catch (err) {
        console.error("Seeding failed:", err);
    }
};
seedHotels();
