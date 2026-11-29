const mongoose = require('mongoose');

const facilitySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    sport_type: {
        type: String,
        required: true,
        enum: ['football', 'cricket', 'basketball', 'badminton', 'tennis', 'multi-sport']
    },
    location: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String
    },
    price_per_hour: {
        type: Number,
        required: true
    },
    image: {
        type: String
    },
    status: {
        type: String,
        enum: ['active', 'inactive'],
        default: 'active'
    }
}, {
    timestamps: true
});

// Indexes for faster queries
facilitySchema.index({ sport_type: 1 });
facilitySchema.index({ status: 1 });

module.exports = mongoose.model('Facility', facilitySchema);
