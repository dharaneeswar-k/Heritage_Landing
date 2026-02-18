const mongoose = require('mongoose');
const HotelSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    placeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'HeritagePlace',
        required: true
    },
    description: {
        type: String,
        required: true
    },
    pricePerNight: {
        type: Number,
        required: true
    },
    images: [{
        type: String
    }],
    rating: {
        type: Number,
        default: 4.5
    },
    amenities: [{
        type: String
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
});
module.exports = mongoose.model('Hotel', HotelSchema);
