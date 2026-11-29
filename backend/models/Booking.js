const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    booking_id: {
        type: String,
        required: true,
        unique: true
    },
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    facility_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Facility',
        required: true
    },
    slot_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'TimeSlot',
        required: true
    },
    booking_date: {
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
    amount: {
        type: Number,
        required: true
    },
    booking_status: {
        type: String,
        enum: ['confirmed', 'cancelled', 'completed'],
        default: 'confirmed'
    },
    payment_status: {
        type: String,
        enum: ['paid', 'pending', 'refunded'],
        default: 'paid'
    }
}, {
    timestamps: true
});

// Indexes for faster queries
bookingSchema.index({ user_id: 1 });
bookingSchema.index({ facility_id: 1 });
bookingSchema.index({ booking_date: 1 });
bookingSchema.index({ booking_status: 1 });
bookingSchema.index({ booking_id: 1 });

module.exports = mongoose.model('Booking', bookingSchema);
