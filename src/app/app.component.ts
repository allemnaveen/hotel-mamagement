// app.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { RouterOutlet } from '@angular/router';
// Import your standalone components
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
@Component({
  selector: 'app-root',
  standalone: true, // <-- mark as standalone
  imports: [
    CommonModule,      // for *ngFor
    RouterModule,      // for routerLink
    Navbar,   // for <app-navbar>
    Footer,    // for <app-footer>
    RouterOutlet
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'hotel-management';
  hotels = [
    { _id: '1', name: 'Grandiose Hotel', stars: 5, location: 'Paris', image: 'assets/hotel1.jpg' },
    { _id: '2', name: 'Seaside Resort', stars: 4, location: 'Malibu', image: 'assets/hotel2.jpg' },
    { _id: '3', name: 'Mountain Retreat', stars: 5, location: 'Switzerland', image: 'assets/hotel3.jpg' }
  ];

  constructor(private router: Router) {}

  viewHotel(id: string) {
    this.router.navigate(['/hotel', id]);
  }
}
