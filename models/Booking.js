const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  asset: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Asset',
    required: true,
  },
  bookedBy: {
    type: String,
    required: [true, 'Name is required'],
    trim: true,
  },
  date: {
    type: Date,
    required: [true, 'Date is required'],
  },
  startTime: {
    type: String,
    required: true,
  },
  duration: {
    type: Number,
    required: true,
    default: 60,
  },
  notes: {
    type: String,
    default: '',
    trim: true,
  },
  status: {
    type: String,
    enum: ['confirmed', 'cancelled'],
    default: 'confirmed',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// prevent double booking same asset at same time
bookingSchema.index(
  { asset: 1, date: 1, startTime: 1 },
  { unique: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
