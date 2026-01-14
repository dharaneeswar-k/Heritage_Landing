const mongoose = require('mongoose');
const EventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    date: {
        type: Date
    },
    endDate: {
        type: Date
    },
    description: {
        type: String,
        required: true
    },
    location: String,
    images: [{
        type: String
    }],
    type: {
        type: String,
        enum: ['Festival', 'Event', 'Ceremony']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});
module.exports = mongoose.model('Event', EventSchema);
