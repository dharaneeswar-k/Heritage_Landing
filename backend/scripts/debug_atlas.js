const fs = require('fs');
const log = (msg) => {
    console.log(msg);
    fs.appendFileSync('debug_results.txt', msg + '\n');
};
const debugAtlas = async () => {
    try {
        fs.writeFileSync('debug_results.txt', 'Starting Debug...\n');
        log("Attempting to connect to Atlas...");
        const uri = process.env.MONGO_URI;
        if (!uri) {
            log("MONGO_URI not found in .env");
            return;
        }
        log(`URI found: ${uri.split('@')[1]}`);
        await mongoose.connect(uri);
        log("Connected to Atlas!");
        const bookingCount = await Booking.countDocuments();
        log(`Total Bookings in DB: ${bookingCount}`);
        if (bookingCount > 0) {
            const bookings = await Booking.find().limit(3);
            log("Sample Bookings: " + JSON.stringify(bookings, null, 2));
        } else {
            log("No bookings found in this database.");
        }
        mongoose.disconnect();
    } catch (err) {
        log("Connection Error: " + err);
    }
};
debugAtlas();
