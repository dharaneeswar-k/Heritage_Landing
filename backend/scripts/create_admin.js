const mongoose = require('mongoose');
const User = require('../models/User');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });
const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log('MongoDB Connected');
        let admin = await User.findOne({ username: 'admin' });
        if (admin) {
            console.log('Admin user already exists. Updating password...');
            admin.password = 'admin123'; 
            await admin.save();
            console.log('Admin password updated to: admin123');
        } else {
            console.log('Creating admin user...');
            admin = new User({
                username: 'admin',
                password: 'admin123',
                role: 'admin'
            });
            await admin.save();
            console.log('Admin user created with password: admin123');
        }
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};
createAdmin();
