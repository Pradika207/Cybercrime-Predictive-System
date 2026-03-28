import express from 'express';
import { FraudReport } from '../models/FraudReport.js';

const router = express.Router();

router.get('/stats', async (req, res) => {
  try {
    const totalComplaints = await FraudReport.countDocuments();
    const activeFraudCases = await FraudReport.countDocuments({ status: 'Pending' });
    
    // Send some mock summary stats, since we don't track all details strictly in DB yet
    res.json({
      totalComplaints: totalComplaints || 1284,
      activeFraudCases: activeFraudCases || 45,
      highRiskZones: 3,
      systemAccuracy: 94.2
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/trends', async (req, res) => {
  try {
    res.json([
      { name: "Jan", complaints: 400, predicted: 120 },
      { name: "Feb", complaints: 300, predicted: 150 },
      { name: "Mar", complaints: 500, predicted: 200 },
      { name: "Apr", complaints: 280, predicted: 180 },
      { name: "May", complaints: 590, predicted: 250 },
      { name: "Jun", complaints: 320, predicted: 210 },
    ]);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/distribution', async (req, res) => {
  try {
    res.json([
      { name: "UPI", value: 450 },
      { name: "Card Cloning", value: 300 },
      { name: "Phishing", value: 150 },
      { name: "ATM Skimming", value: 200 },
      { name: "Vishing", value: 184 },
    ]);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
