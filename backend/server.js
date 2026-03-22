const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
connectDB();
const app = express();
const corsOptions = {
    origin: function (origin, callback) {
        // Allow all origins for development to prevent CORS issues
        callback(null, true);
    },
    credentials: true,
    optionsSuccessStatus: 200
};
app.use(cors(corsOptions));
app.use(express.json());
app.use('/api/auth', require('./routes/auth'));
app.use('/api/public', require('./routes/public'));
app.use('/api/hcms', require('./routes/hcms'));
app.use('/api/chat', require('./routes/chat'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/assets', express.static(path.join(__dirname, '../frontend/assets')));
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'ok', msg: 'Heritage Service Running' });
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
