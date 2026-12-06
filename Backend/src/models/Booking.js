import mongoose from 'mongoose';
const bookingSchema = new mongoose.Schema({
  bookingCode: { type: String, unique: true, index: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true, index: true },
  quantity: { type: Number, required: true, min: 1, max: 10 },
  totalAmount: { type: Number, required: true, min: 0 },
  status: { type: String, enum: ['confirmed','cancelled'], default: 'confirmed' },
  qrData: { type: String, required: true }
}, { timestamps: true });
export default mongoose.model('Booking', bookingSchema);
