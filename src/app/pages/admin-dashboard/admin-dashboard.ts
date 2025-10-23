import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingService } from '../../services/booking';
import { HotelService } from '../../services/hotel';
import { RoomService } from '../../services/room';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.scss']
})
export class AdminDashboardComponent implements OnInit {
  hotels: any[] = [];
  bookings: any[] = [];

  constructor(
    private hotelService: HotelService,
    private bookingService: BookingService,
    private roomService: RoomService
  ) {}

  ngOnInit() {
    this.hotelService.getAll().subscribe((res: any) => (this.hotels = res));
    this.bookingService.getAll().subscribe((res: any) => (this.bookings = res));
  }
}
