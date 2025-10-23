import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { HotelDetailComponent } from './pages/hotel-detail/hotel-detail';
import { BookingComponent } from './pages/booking/booking';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard';
import { adminGuard } from './guards/admin-guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'hotel/:id', component: HotelDetailComponent },
  { path: 'booking/:id', component: BookingComponent },
  {
    path: 'admin',
    component: AdminDashboardComponent,
    canActivate: [adminGuard]
  },
  { path: '**', redirectTo: '' }
];
