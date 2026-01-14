const mongoose = require('mongoose');
const SeasonSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        enum: ['Summer', 'Monsoon', 'Winter']
    },
    months: String,
    description: String,
    bestRegions: [String],
    image: String
});
module.exports = mongoose.model('Season', SeasonSchema);
