import express from 'express';

const router = express.Router();

router.get('/hotspots', async (req, res) => {
  try {
    const hotspots = [
        { name: "T Nagar", lat: 13.0405, lon: 80.2337, count: 45, intensity: 0.9 },
        { name: "Anna Nagar", lat: 13.0850, lon: 80.2101, count: 30, intensity: 0.7 },
        { name: "Adyar", lat: 13.0033, lon: 80.2550, count: 15, intensity: 0.5 },
        { name: "Mount Road", lat: 13.0633, lon: 80.2661, count: 35, intensity: 0.8 },
        { name: "Guindy", lat: 13.0067, lon: 80.2206, count: 25, intensity: 0.6 },
        { name: "Velachery", lat: 12.9791, lon: 80.2185, count: 40, intensity: 0.75 }
    ];
    res.json(hotspots);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

router.get('/heatmap', async (req, res) => {
  try {
    res.json({ message: 'Heatmap data successfully generated.' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
