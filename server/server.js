import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import dashboardRoutes from './routes/dashboard.js';
import predictRoutes from './routes/predict.js';
import analyticsRoutes from './routes/analytics.js';
import modelRoutes from './routes/model.js';
import extraRoutes from './routes/extras.js';

dotenv.config();
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/predict', predictRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/model', modelRoutes);
app.use('/api', extraRoutes);

// Socket.io Handle Realtime
io.on('connection', (socket) => {
  console.log('Client connected for realtime updates:', socket.id);

  // Push live updates every 15 seconds as a demo
  const intervalId = setInterval(() => {
    socket.emit('live_fraud_update', {
      type: 'Push Alert',
      location: 'Random Cluster',
      risk: 'High',
      timestamp: new Date()
    });
  }, 15000);

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
    clearInterval(intervalId);
  });
});

// Database and Server Start
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ccpis')
  .then(() => {
    console.log('MongoDB connected successfully');
    const PORT = process.env.PORT || 5000;
    server.listen(PORT, () => {
      console.log(`Backend Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });
