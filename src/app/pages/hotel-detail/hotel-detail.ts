import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { HotelService } from '../../services/hotel';

@Component({
  selector: 'app-hotel-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './hotel-detail.html',
  styleUrls: ['./hotel-detail.scss']
})
export class HotelDetailComponent implements OnInit {
  hotel: any;

  constructor(
    private route: ActivatedRoute,
    private hotelService: HotelService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.hotelService.getById(id).subscribe((res: any) => (this.hotel = res));
  }

  bookRoom(id: string) {
    this.router.navigate(['/booking', id]);
  }
}
