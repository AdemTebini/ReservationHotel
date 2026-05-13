import { Routes } from '@angular/router';
import { ClientLayoutComponent } from './layouts/client-layout/client-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { adminGuard } from './core/guards/admin.guard';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    component: ClientLayoutComponent,
    children: [
      { 
        path: '', 
        loadComponent: () => import('./pages/client/home/home.component').then(m => m.HomeComponent) 
      },
      { 
        path: 'rooms', 
        loadComponent: () => import('./pages/client/rooms/rooms.component').then(m => m.RoomsComponent) 
      },
      { 
        path: 'rooms/:id', 
        loadComponent: () => import('./pages/client/room-details/room-details.component').then(m => m.RoomDetailsComponent) 
      },
      { 
        path: 'profile', 
        loadComponent: () => import('./pages/client/profile/profile.component').then(m => m.ProfileComponent), 
        canActivate: [authGuard] 
      }
    ]
  },
  {
    path: 'auth',
    children: [
      { path: 'login', loadComponent: () => import('./pages/auth/login/login.component').then(m => m.LoginComponent) },
      { path: 'register', loadComponent: () => import('./pages/auth/register/register.component').then(m => m.RegisterComponent) }
    ]
  },
  {
    path: 'admin',
    component: AdminLayoutComponent,
    canActivate: [adminGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./pages/admin/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'rooms', loadComponent: () => import('./pages/admin/manage-rooms/manage-rooms.component').then(m => m.ManageRoomsComponent) },
      { path: 'bookings', loadComponent: () => import('./pages/admin/manage-bookings/manage-bookings.component').then(m => m.ManageBookingsComponent) },
      { path: 'users', loadComponent: () => import('./pages/admin/manage-users/manage-users.component').then(m => m.ManageUsersComponent) }
    ]
  },
  { path: '**', redirectTo: '' }
];
