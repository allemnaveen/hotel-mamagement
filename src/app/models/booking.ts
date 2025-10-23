export interface Booking {
    _id?: string;
    userId: string;
    roomId: string;
    checkIn: Date;
    checkOut: Date;
    guests: number;
    totalPrice: number;
  }
  