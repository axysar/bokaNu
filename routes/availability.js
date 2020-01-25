const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const Asset = require('../models/Asset');

/**
 * GET /api/availability?date=2020-01-25&type=room
 *
 * Returns all assets of the given type with their
 * bookings for that day, so the frontend can show
 * which time slots are free.
 */
router.get('/', async (req, res) => {
  try {
    const { date, type } = req.query;

    if (!date) {
      return res.status(400).json({ error: 'date is required' });
    }

    // get all assets of this type (or all if no type)
    const filter = { active: true };
    if (type) filter.type = type;

    const assets = await Asset.find(filter).lean();

    // get all bookings for that date
    const dayStart = new Date(date);
    const dayEnd = new Date(date);
    dayEnd.setDate(dayEnd.getDate() + 1);

    const bookings = await Booking.find({
      asset: { $in: assets.map((a) => a._id) },
      date: { $gte: dayStart, $lt: dayEnd },
      status: 'confirmed',
    }).lean();

    // group bookings by asset
    const result = assets.map((asset) => {
      const assetBookings = bookings
        .filter((b) => b.asset.toString() === asset._id.toString())
        .map((b) => ({
          startTime: b.startTime,
          duration: b.duration,
          bookedBy: b.bookedBy,
        }));

      return {
        ...asset,
        bookings: assetBookings,
        bookedSlots: assetBookings.length,
      };
    });

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
