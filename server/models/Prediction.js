import mongoose from 'mongoose';

const predictionSchema = new mongoose.Schema({
  inputData: {
    fraudType: String,
    amount: Number,
    time: Number,
    location: String
  },
  result: {
    riskScore: Number,
    riskLevel: String,
    probability: Number
  },
  timestamp: { type: Date, default: Date.now }
});

export const Prediction = mongoose.model('Prediction', predictionSchema);
