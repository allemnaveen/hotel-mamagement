import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { HotelService, Hotel } from '../../services/hotel';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent implements OnInit {
  hotels: Hotel[] = [];

  constructor(private hotelService: HotelService, private router: Router) {}

  ngOnInit() {
    this.hotelService.getAll().subscribe((res: any[]) => {
      this.hotels = res; // each _id will be a proper MongoDB ObjectId
    });
  }

  viewHotel(id: string) {
    this.router.navigate(['/hotel', id]);
  }
}
