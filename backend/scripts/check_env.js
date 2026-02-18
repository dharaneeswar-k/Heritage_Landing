const path = require('path');
const envPath = path.resolve(__dirname, '../.env');
console.log('Loading .env from:', envPath);
require('dotenv').config({ path: envPath });
console.log('MONGO_URI Length:', process.env.MONGO_URI ? process.env.MONGO_URI.length : 'Undefined');
console.log('First 20 chars:', process.env.MONGO_URI ? process.env.MONGO_URI.substring(0, 20) : 'N/A');
