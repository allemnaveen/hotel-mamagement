import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
  number: String,
  type: String,
  price: Number,
  available: { type: Boolean, default: true },
  hotelId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hotel' }
});

export default mongoose.model('Room', roomSchema);
