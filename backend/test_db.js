const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const Booking = require('./models/Booking');
const log = (msg) => {
    console.log(msg);
    fs.appendFileSync('db_test_result.txt', msg + '\n');
};
const testDB = async () => {
    try {
        fs.writeFileSync('db_test_result.txt', 'Starting DB Test...\n');
        const uri = process.env.MONGO_URI;
        if (!uri) {
            log("MONGO_URI NOT FOUND!");
            return;
        }
        log(`URI Found: ${uri.split('@')[1]}`);
        await mongoose.connect(uri);
        log("Connected to MongoDB!");
        const count = await Booking.countDocuments();
        log(`Booking Count: ${count}`);
        if (count > 0) {
            const bookings = await Booking.find().limit(2);
            log("Sample: " + JSON.stringify(bookings, null, 2));
        }
        mongoose.disconnect();
    } catch (e) {
        log("Error: " + e);
    }
};
testDB();
