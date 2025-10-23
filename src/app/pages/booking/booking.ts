import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { BookingService } from '../../services/booking';
import { PaymentService } from '../../services/payment';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './booking.html',
  styleUrls: ['./booking.scss']
})
export class BookingComponent implements OnInit {
  booking: any;

  constructor(
    private route: ActivatedRoute,
    private bookingService: BookingService,
    private paymentService: PaymentService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.bookingService.getById(id).subscribe({
      next: res => this.booking = res,
      error: err => console.error('Booking not found', err)
    });
  }

  async pay() {
    const success = await this.paymentService.initiatePayment(this.booking._id, this.booking.totalPrice);
    if (success) {
      this.paymentService.generateInvoice(this.booking);
      alert('Payment Successful! Invoice Downloaded.');
    }
  }
}
