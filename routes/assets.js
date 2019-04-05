const express = require('express');
const router = express.Router();
const Asset = require('../models/Asset');

// GET /api/assets — list all
router.get('/', async (req, res) => {
  try {
    const filter = { active: true };
    if (req.query.type) {
      filter.type = req.query.type;
    }
    const assets = await Asset.find(filter).sort({ name: 1 });
    res.json(assets);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/assets — create
router.post('/', async (req, res) => {
  try {
    const asset = new Asset(req.body);
    await asset.save();
    res.status(201).json(asset);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
