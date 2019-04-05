const mongoose = require('mongoose');

const assetSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Asset name is required'],
    trim: true,
  },
  type: {
    type: String,
    required: true,
    enum: ['room', 'desk', 'equipment', 'vehicle', 'parking', 'other'],
  },
  icon: {
    type: String,
    default: '📦',
  },
  capacity: {
    type: Number,
    default: null,
  },
  location: {
    type: String,
    default: '',
  },
  active: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Asset', assetSchema);
