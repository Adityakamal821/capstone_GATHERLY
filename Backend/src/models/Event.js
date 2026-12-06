import mongoose from 'mongoose';
const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, required: true, maxlength: 5000 },
  category: { type: String, required: true, enum: ['Technology','Music','Sports','Education','Cultural','Business','Workshop','Gaming','Other'] },
  image: { type: String, default: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1200' },
  venue: { type: String, required: true }, location: { type: String, required: true },
  startsAt: { type: Date, required: true }, endsAt: { type: Date, required: true },
  price: { type: Number, min: 0, required: true }, capacity: { type: Number, min: 1, required: true },
  ticketsSold: { type: Number, default: 0, min: 0 },
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  status: { type: String, enum: ['pending','approved','rejected','cancelled'], default: 'pending', index: true },
  rejectionReason: { type: String, default: '' }
}, { timestamps: true });
eventSchema.index({ title: 'text', description: 'text', location: 'text' });
export default mongoose.model('Event', eventSchema);
