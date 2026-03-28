import mongoose from 'mongoose';

const fraudReportSchema = new mongoose.Schema({
  type: { type: String, required: true },
  amount: { type: Number, required: true },
  time: { type: Number, required: true },
  location: { type: String },
  coordinates: {
    lat: { type: Number },
    lng: { type: Number }
  },
  status: { type: String, default: 'Pending' }
}, { timestamps: true });

export const FraudReport = mongoose.model('FraudReport', fraudReportSchema);
