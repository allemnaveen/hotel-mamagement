import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

@Injectable({ providedIn: 'root' })
export class PaymentService {
  private apiUrl = 'http://localhost:4000/api/payments';

  constructor(private http: HttpClient) {}

  initiatePayment(bookingId: string, amount: number) {
    alert(`Redirecting to payment of $${amount}...`);
    return Promise.resolve(true);
  }

  generateInvoice(booking: any) {
    const doc = new jsPDF();
    doc.text('Grandiose 5★ Hotel', 15, 10);
    doc.text('Invoice', 15, 20);
    autoTable(doc, {
      startY: 30,
      head: [['Room', 'Check-in', 'Check-out', 'Guests', 'Total']],
      body: [[
        booking.room.number,
        booking.checkIn,
        booking.checkOut,
        booking.guests,
        `$${booking.totalPrice}`
      ]]
    });
    doc.save(`Invoice_${booking._id}.pdf`);
  }
}
