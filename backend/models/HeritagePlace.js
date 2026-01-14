const mongoose = require('mongoose');
const HeritagePlaceSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    region: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
        enum: ['Temple', 'Art', 'History', 'Craft', 'Nature', 'Other']
    },
    images: [{
        type: String
    }],
    location: {
        lat: Number,
        lng: Number,
        address: String
    },
    history: String,
    architecturalStyle: String,
    visitingHours: String,
    entryFee: String,
    featured: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});
module.exports = mongoose.model('HeritagePlace', HeritagePlaceSchema);
