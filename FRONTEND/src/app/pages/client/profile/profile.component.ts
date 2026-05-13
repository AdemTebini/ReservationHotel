import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { ReservationService } from '@core/services/reservation.service';
import { HotelService } from '@core/services/hotel.service';
import { ToastService } from '@core/services/toast.service';
import { Reservation, Room } from '@core/models/hotel.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="bg-luxury-cream min-h-screen py-32">
      <div class="container mx-auto px-6">
        
        <div class="max-w-6xl mx-auto space-y-12">
          
          <!-- Profile Header Card -->
          <div class="bg-white p-12 rounded-[3rem] shadow-premium border border-slate-100 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
            <!-- Background Decoration -->
            <div class="absolute top-0 right-0 w-64 h-64 bg-luxury-cream rounded-full -mr-32 -mt-32 blur-3xl opacity-50"></div>
            
            <div class="relative">
              <div class="w-40 h-40 rounded-[2.5rem] bg-luxury-blue text-white flex items-center justify-center text-5xl font-black shadow-2xl rotate-3">
                {{ user?.name?.charAt(0) }}
              </div>
              <div class="absolute -bottom-2 -right-2 w-10 h-10 bg-luxury-gold rounded-2xl flex items-center justify-center text-white shadow-lg">
                <span class="material-icons text-lg">verified</span>
              </div>
            </div>

            <div class="flex-1 text-center md:text-left space-y-4">
              <span class="text-[10px] font-black uppercase tracking-[0.4em] text-luxury-gold">Member of Excellence</span>
              <h1 class="text-5xl font-serif tracking-tight">{{ user?.name }}</h1>
              <div class="flex flex-wrap justify-center md:justify-start gap-6 text-sm font-bold text-slate-400">
                <span class="flex items-center gap-2"><span class="material-icons text-luxury-gold text-lg">mail</span> {{ user?.email }}</span>
                <span class="flex items-center gap-2"><span class="material-icons text-luxury-gold text-lg">phone</span> {{ user?.phone }}</span>
                <span class="flex items-center gap-2"><span class="material-icons text-luxury-gold text-lg">history</span> Member since 2024</span>
              </div>
            </div>

            <button class="btn-premium px-10 py-4 text-[10px] uppercase tracking-widest">
              Edit Preferences
            </button>
          </div>

          <!-- Bookings Section -->
          <div class="space-y-8">
            <div class="flex justify-between items-end">
              <div class="space-y-2">
                <h2 class="text-3xl font-serif tracking-tight">Your <span class="italic text-luxury-gold">Journeys</span></h2>
                <p class="text-slate-400 font-bold text-xs uppercase tracking-widest">Managing {{ reservations.length }} reservations</p>
              </div>
              <a routerLink="/rooms" class="btn-premium bg-white !text-luxury-blue border border-slate-100 hover:border-luxury-gold px-8 py-3 text-[10px] uppercase tracking-widest shadow-sm">
                Reserve New Suite
              </a>
            </div>

            @if (reservations.length === 0) {
              <div class="bg-white p-20 rounded-[3rem] text-center border border-dashed border-slate-200">
                <div class="w-20 h-20 bg-luxury-cream rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <span class="material-icons text-4xl text-slate-300">explore</span>
                </div>
                <h3 class="text-2xl font-serif mb-2">No active journeys</h3>
                <p class="text-slate-400 font-medium max-w-sm mx-auto mb-10">Your next extraordinary experience is just a few clicks away. Explore our collections and find your perfect suite.</p>
                <a routerLink="/rooms" class="btn-premium px-12 py-4 text-xs uppercase tracking-widest">Discover Rooms</a>
              </div>
            }

            <div class="grid grid-cols-1 gap-8">
              @for (res of reservations; track res.id) {
                <div class="bg-white rounded-[2.5rem] shadow-premium border border-slate-100 overflow-hidden flex flex-col md:flex-row group transition-all duration-500 hover:shadow-hover">
                  <div class="md:w-1/4 h-64 md:h-auto overflow-hidden relative">
                    <img [src]="getRoomImage(res.roomId)" class="w-full h-full object-cover transition-slow group-hover:scale-110" alt="Suite">
                    <div class="absolute inset-0 bg-black/10"></div>
                  </div>
                  
                  <div class="flex-1 p-10 flex flex-col justify-between space-y-8">
                    <div class="flex flex-col md:flex-row justify-between items-start gap-4">
                      <div class="space-y-2">
                        <div class="flex items-center gap-3">
                          <span class="text-[10px] font-black uppercase tracking-[0.2em] text-luxury-gold">{{ res.roomType }} Collection</span>
                          <span class="px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest"
                                [ngClass]="{
                                  'bg-amber-50 text-amber-600': res.status === 'pending',
                                  'bg-green-50 text-green-600': res.status === 'confirmed',
                                  'bg-red-50 text-red-600': res.status === 'cancelled'
                                }">
                            {{ res.status }}
                          </span>
                        </div>
                        <h3 class="text-3xl font-serif tracking-tight text-luxury-blue">{{ res.roomName }}</h3>
                        <p class="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Ref: #{{ res.id }}</p>
                      </div>
                      <div class="text-right">
                        <span class="text-[10px] font-black uppercase tracking-widest text-slate-400 block mb-1">Total Investment</span>
                        <span class="text-3xl font-black text-luxury-blue tracking-tighter">\${{ res.totalPrice }}</span>
                      </div>
                    </div>

                    <div class="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-y border-slate-50">
                      <div class="space-y-1">
                        <span class="text-[9px] font-black uppercase tracking-widest text-slate-400">Check-In</span>
                        <p class="text-sm font-bold text-slate-700">{{ res.checkIn | date:'mediumDate' }}</p>
                      </div>
                      <div class="space-y-1">
                        <span class="text-[9px] font-black uppercase tracking-widest text-slate-400">Check-Out</span>
                        <p class="text-sm font-bold text-slate-700">{{ res.checkOut | date:'mediumDate' }}</p>
                      </div>
                      <div class="space-y-1">
                        <span class="text-[9px] font-black uppercase tracking-widest text-slate-400">Guests</span>
                        <p class="text-sm font-bold text-slate-700">{{ res.guests }} People</p>
                      </div>
                      <div class="space-y-1">
                        <span class="text-[9px] font-black uppercase tracking-widest text-slate-400">Reserved On</span>
                        <p class="text-sm font-bold text-slate-700">{{ res.createdAt | date:'shortDate' }}</p>
                      </div>
                    </div>

                    <div class="flex justify-between items-center pt-2">
                      <div class="flex items-center gap-2 text-green-600">
                        <span class="material-icons text-lg">verified_user</span>
                        <span class="text-[10px] font-black uppercase tracking-widest">Guaranteed Rate</span>
                      </div>
                      @if (res.status !== 'cancelled') {
                        <button (click)="cancelReservation(res.id!)" 
                                class="text-[10px] font-black uppercase tracking-widest text-red-400 hover:text-red-600 transition-colors flex items-center gap-2">
                          <span class="material-icons text-sm">cancel</span> Discard Reservation
                        </button>
                      }
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>

        </div>
      </div>
    </div>
  `
})
export class ProfileComponent implements OnInit {
  private authService = inject(AuthService);
  private reservationService = inject(ReservationService);
  private hotelService = inject(HotelService);
  private toastService = inject(ToastService);

  user = this.authService.currentUser();
  reservations: Reservation[] = [];
  rooms: Room[] = [];

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    if (this.user) {
      this.reservationService.getUserReservations(this.user.id).subscribe(res => {
        this.reservations = res.reverse();
      });
      this.hotelService.getRooms().subscribe(rooms => {
        this.rooms = rooms;
      });
    }
  }

  getRoomImage(roomId: string): string {
    return this.rooms.find(r => r.id === roomId)?.images[0] || '';
  }

  cancelReservation(id: string) {
    if (confirm('Are you sure you want to discard this reservation? This action cannot be undone.')) {
      this.reservationService.updateReservationStatus(id, 'cancelled').subscribe(() => {
        this.toastService.success('Reservation discarded successfully');
        this.loadData();
      });
    }
  }
}
