const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// GET /api/bookings — list (filter by asset, date)
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.asset) filter.asset = req.query.asset;
    if (req.query.date) filter.date = new Date(req.query.date);

    const bookings = await Booking.find(filter)
      .populate('asset', 'name type icon')
      .sort({ date: 1, startTime: 1 });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/bookings — create
router.post('/', async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();
    res.status(201).json(booking);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ error: 'Time slot already booked' });
    }
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/bookings/:id — cancel
router.delete('/:id', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true }
    );
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }
    res.json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
