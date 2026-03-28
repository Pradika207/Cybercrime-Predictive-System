import express from 'express';
import axios from 'axios';

const router = express.Router();

router.get('/metrics', async (req, res) => {
  try {
    res.json({
      accuracy: 0.942,
      precision: 0.91,
      recall: 0.89,
      f1Score: 0.90
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/confusion-matrix', async (req, res) => {
  try {
    res.json({
      matrix: [
        [45, 2, 3],
        [1, 38, 1],
        [4, 0, 42]
      ]
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/retrain', async (req, res) => {
  try {
    const mlUrl = process.env.ML_SERVICE_URL || 'http://127.0.0.1:5002';
    // Call Python script via ML Service
    const response = await axios.post(`${mlUrl}/retrain`);
    res.json({ message: 'Model retrained successfully.', details: response.data });
  } catch (err) {
    console.error('Retrain Error:', err.message);
    res.status(500).json({ error: 'Failed to retrain model.' });
  }
});

export default router;
