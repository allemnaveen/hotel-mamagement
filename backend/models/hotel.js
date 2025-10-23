import mongoose from 'mongoose';

const hotelSchema = new mongoose.Schema({
  name: { type: String, required: true },
  stars: { type: Number, required: true },
  location: String,
  description: String
});

export default mongoose.model('Hotel', hotelSchema);
