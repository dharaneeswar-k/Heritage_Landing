const mongoose = require('mongoose');
const TrailSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    places: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'HeritagePlace'
    }],
    duration: String,
    season: String,
    theme: String,
    image: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});
module.exports = mongoose.model('Trail', TrailSchema);
