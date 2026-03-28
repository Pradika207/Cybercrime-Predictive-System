import express from 'express';
import axios from 'axios';
import { Prediction } from '../models/Prediction.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { fraudType, amount, time, location } = req.body;
    
    // Forward to Python ML Microservice
    const mlUrl = process.env.ML_SERVICE_URL || 'http://127.0.0.1:5002';
    const response = await axios.post(`${mlUrl}/predict`, {
      fraudType,
      amount,
      time,
      location
    });

    const insights = [];
    const recommendations = [];

    // Dynamically generate insights
    if (amount > 20000) insights.push("High transaction amount detected.");
    if (time < 6 || time > 22) insights.push("Unusual temporal pattern (outside peak hours).");
    if (response.data.riskLevel === 'High') insights.push("Location flagged as severe historical risk hotspot.");
    if (insights.length === 0) insights.push("Pattern matches normalized traffic baseline.");

    // Dynamically generate recommendations
    if (response.data.riskLevel === 'High') {
      recommendations.push("Immediate algorithmic block recommended.", "Alert internal fraud investigation unit.");
    } else if (response.data.riskLevel === 'Medium') {
      recommendations.push("Send OTP verification matrix.", "Delay transaction execution by 3 minutes.");
    } else {
      recommendations.push("Approve transaction normally.");
    }

    const result = {
      riskScore: Math.round(response.data.riskScore * 100), // converting float to whole number
      riskLevel: response.data.riskLevel,
      probability: response.data.probability,
      insights,
      recommendations
    };

    // Save Prediction
    const predictionRecord = new Prediction({
      inputData: { fraudType, amount, time, location },
      result
    });
    await predictionRecord.save();

    res.json(result);
  } catch (err) {
    console.error('ML Service Error:', err.message);
    res.status(500).json({ error: 'Failed to communicate with ML Model.' });
  }
});

export default router;
