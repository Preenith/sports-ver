const mongoose = require('mongoose');

const timeSlotSchema = new mongoose.Schema({
    facility_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Facility',
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    start_time: {
        type: String,
        required: true
    },
    end_time: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['available', 'booked', 'unavailable'],
        default: 'available'
    }
}, {
    timestamps: true
});

// Compound index for unique slots and faster queries
timeSlotSchema.index({ facility_id: 1, date: 1, start_time: 1, end_time: 1 }, { unique: true });
timeSlotSchema.index({ facility_id: 1 });
timeSlotSchema.index({ date: 1 });
timeSlotSchema.index({ status: 1 });

module.exports = mongoose.model('TimeSlot', timeSlotSchema);
