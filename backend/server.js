const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
connectDB();
const app = express();
app.use(express.json());
app.use(cors());
app.use('/api/auth', require('./routes/auth'));
app.use('/api/public', require('./routes/public'));
app.use('/api/hcms', require('./routes/hcms'));
app.use('/api/chat', require('./routes/chat'));
app.use('/assets', express.static(path.join(__dirname, '../frontend/assets')));
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: 'ok', msg: 'Heritage Service Running' });
});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
