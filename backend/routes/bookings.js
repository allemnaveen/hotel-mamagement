import express from 'express';
import Booking from '../models/booking.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate({
        path: 'roomId',
        model: 'Room',
        populate: { path: 'hotelId', model: 'Hotel' } // populate hotel inside room
      });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

export default router;
