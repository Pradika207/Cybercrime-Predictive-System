import express from 'express';
import { FraudReport } from '../models/FraudReport.js';
import { Prediction } from '../models/Prediction.js';

const router = express.Router();

// 6. Search & Filters
router.get('/search', async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) return res.json({ results: [] });
    // basic dummy search
    const results = await FraudReport.find({ type: { $regex: query, $options: 'i' } }).limit(10);
    res.json({ results });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/filter', async (req, res) => {
  try {
    const { region, fraudType } = req.query;
    let queryObj = {};
    if (region) queryObj.location = { $regex: region, $options: 'i' };
    if (fraudType) queryObj.type = fraudType;
    
    const results = await FraudReport.find(queryObj).limit(20);
    res.json({ results });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// 7. Export Feature
router.get('/export', async (req, res) => {
  try {
    const predictions = await Prediction.find({}).sort({ timestamp: -1 }).limit(100);
    // basic export
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', 'attachment; filename=dashboard_data.json');
    res.json(predictions);
  } catch (err) {
    res.status(500).json({ error: 'Server error on export' });
  }
});

export default router;
