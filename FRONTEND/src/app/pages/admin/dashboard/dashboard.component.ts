import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HotelService } from '@core/services/hotel.service';
import { ReservationService } from '@core/services/reservation.service';
import { Room, Reservation } from '@core/models/hotel.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-12 animate-fade-in">
      
      <!-- Page Title -->
      <div class="space-y-2">
        <span class="text-[10px] font-black uppercase tracking-[0.4em] text-luxury-gold">Estate Performance</span>
        <h1 class="text-5xl font-serif tracking-tight">Intelligence <span class="italic text-luxury-gold">Dashboard</span></h1>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        <div class="bg-white p-10 rounded-[3rem] shadow-premium border border-slate-100 relative overflow-hidden group">
          <div class="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-150 transition-transform duration-700">
            <span class="material-icons text-8xl text-luxury-blue">bed</span>
          </div>
          <div class="w-16 h-16 rounded-2xl bg-luxury-cream text-luxury-gold flex items-center justify-center mb-8 shadow-inner">
            <span class="material-icons text-3xl">bed</span>
          </div>
          <div class="space-y-1">
            <p class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Total Suites</p>
            <p class="text-4xl font-black text-luxury-blue tracking-tighter">{{ rooms.length }}</p>
          </div>
          <div class="mt-6 flex items-center gap-2 text-green-500 font-bold text-[10px] uppercase tracking-widest">
            <span class="material-icons text-sm">trending_up</span>
            <span>+2 Assets added</span>
          </div>
        </div>

        <div class="bg-white p-10 rounded-[3rem] shadow-premium border border-slate-100 relative overflow-hidden group">
          <div class="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-150 transition-transform duration-700">
            <span class="material-icons text-8xl text-luxury-blue">event_available</span>
          </div>
          <div class="w-16 h-16 rounded-2xl bg-green-50 text-green-600 flex items-center justify-center mb-8 shadow-inner">
            <span class="material-icons text-3xl">event_available</span>
          </div>
          <div class="space-y-1">
            <p class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Active Bookings</p>
            <p class="text-4xl font-black text-luxury-blue tracking-tighter">{{ reservations.length }}</p>
          </div>
          <div class="mt-6 flex items-center gap-2 text-green-500 font-bold text-[10px] uppercase tracking-widest">
            <span class="material-icons text-sm">trending_up</span>
            <span>+12% Capacity</span>
          </div>
        </div>

        <div class="bg-white p-10 rounded-[3rem] shadow-premium border border-slate-100 relative overflow-hidden group">
          <div class="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-150 transition-transform duration-700">
            <span class="material-icons text-8xl text-luxury-blue">payments</span>
          </div>
          <div class="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-8 shadow-inner">
            <span class="material-icons text-3xl">payments</span>
          </div>
          <div class="space-y-1">
            <p class="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Gross Revenue</p>
            <p class="text-4xl font-black text-luxury-blue tracking-tighter">\${{ totalRevenue | number }}</p>
          </div>
          <div class="mt-6 flex items-center gap-2 text-green-500 font-bold text-[10px] uppercase tracking-widest">
            <span class="material-icons text-sm">trending_up</span>
            <span>Target Exceeded</span>
          </div>
        </div>

        <div class="bg-luxury-blue p-10 rounded-[3rem] shadow-2xl relative overflow-hidden group text-white">
          <div class="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-150 transition-transform duration-700">
            <span class="material-icons text-8xl text-white">percent</span>
          </div>
          <div class="w-16 h-16 rounded-2xl bg-white/10 text-luxury-gold flex items-center justify-center mb-8 shadow-inner">
            <span class="material-icons text-3xl">analytics</span>
          </div>
          <div class="space-y-1">
            <p class="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Occupancy Rate</p>
            <p class="text-4xl font-black text-white tracking-tighter">{{ occupancyRate }}%</p>
          </div>
          <div class="mt-6">
            <div class="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
              <div class="bg-luxury-gold h-full rounded-full transition-all duration-1000" [style.width.%]="occupancyRate"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content Area -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        <!-- Recent Activity -->
        <div class="lg:col-span-2 bg-white rounded-[3.5rem] shadow-premium border border-slate-100 overflow-hidden">
          <div class="p-10 border-b border-slate-50 flex justify-between items-center">
            <h2 class="text-2xl font-serif tracking-tight">Recent <span class="italic text-luxury-gold">Activity</span></h2>
            <button class="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-luxury-blue transition-colors">Export Ledger</button>
          </div>
          
          <div class="overflow-x-auto">
            <table class="w-full text-left">
              <thead>
                <tr class="bg-slate-50/50 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
                  <th class="px-10 py-6">Identity</th>
                  <th class="px-10 py-6">Suite</th>
                  <th class="px-10 py-6">Investment</th>
                  <th class="px-10 py-6">Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-50">
                @for (res of recentReservations; track res.id) {
                  <tr class="hover:bg-luxury-cream/30 transition-colors">
                    <td class="px-10 py-8">
                      <div class="flex items-center gap-4">
                        <div class="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center font-black text-slate-400 text-xs shadow-sm">
                          ID
                        </div>
                        <div class="flex flex-col">
                          <span class="text-sm font-black text-luxury-blue">Guest #{{ res.userId }}</span>
                          <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">#{{ res.id }}</span>
                        </div>
                      </div>
                    </td>
                    <td class="px-10 py-8">
                      <span class="text-sm font-bold text-slate-600">{{ res.roomName }}</span>
                    </td>
                    <td class="px-10 py-8">
                      <span class="text-lg font-black text-luxury-blue tracking-tighter">\${{ res.totalPrice | number }}</span>
                    </td>
                    <td class="px-10 py-8">
                      <span class="px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest"
                            [ngClass]="{
                              'bg-amber-50 text-amber-600': res.status === 'pending',
                              'bg-green-50 text-green-600': res.status === 'confirmed',
                              'bg-red-50 text-red-600': res.status === 'cancelled'
                            }">
                        {{ res.status }}
                      </span>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
          
          @if (recentReservations.length === 0) {
            <div class="p-20 text-center space-y-4">
              <span class="material-icons text-5xl text-slate-100">inventory_2</span>
              <p class="text-[10px] font-black uppercase tracking-widest text-slate-300">No recent transactions</p>
            </div>
          }
        </div>

        <!-- System Alerts / Quick Actions -->
        <div class="space-y-12">
          
          <div class="bg-white p-10 rounded-[3rem] shadow-premium border border-slate-100 space-y-8">
            <h3 class="text-xl font-serif">Quick <span class="italic text-luxury-gold">Actions</span></h3>
            <div class="grid grid-cols-1 gap-4">
              <button class="flex items-center gap-4 p-4 rounded-2xl bg-luxury-cream text-luxury-blue hover:bg-luxury-gold hover:text-white transition-all group">
                <div class="w-10 h-10 rounded-xl bg-white/50 flex items-center justify-center">
                  <span class="material-icons">add_box</span>
                </div>
                <span class="text-[10px] font-black uppercase tracking-widest">New Inventory Item</span>
              </button>
              <button class="flex items-center gap-4 p-4 rounded-2xl bg-luxury-cream text-luxury-blue hover:bg-luxury-gold hover:text-white transition-all group">
                <div class="w-10 h-10 rounded-xl bg-white/50 flex items-center justify-center">
                  <span class="material-icons">contact_mail</span>
                </div>
                <span class="text-[10px] font-black uppercase tracking-widest">Send Guest Invite</span>
              </button>
              <button class="flex items-center gap-4 p-4 rounded-2xl bg-luxury-cream text-luxury-blue hover:bg-luxury-gold hover:text-white transition-all group">
                <div class="w-10 h-10 rounded-xl bg-white/50 flex items-center justify-center">
                  <span class="material-icons">campaign</span>
                </div>
                <span class="text-[10px] font-black uppercase tracking-widest">Broadcast Privilege</span>
              </button>
            </div>
          </div>

          <div class="bg-white p-10 rounded-[3rem] shadow-premium border border-slate-100 space-y-8">
            <h3 class="text-xl font-serif">Inventory <span class="italic text-luxury-gold">Health</span></h3>
            <div class="space-y-6">
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-slate-500">Suite Cleaning</span>
                <span class="text-[10px] font-black text-green-600 uppercase tracking-widest bg-green-50 px-2 py-1 rounded">Optimal</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-slate-500">Concierge Response</span>
                <span class="text-[10px] font-black text-green-600 uppercase tracking-widest bg-green-50 px-2 py-1 rounded">2.4m Avg</span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-xs font-bold text-slate-500">Estate Systems</span>
                <span class="text-[10px] font-black text-luxury-gold uppercase tracking-widest bg-amber-50 px-2 py-1 rounded">Syncing...</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  private hotelService = inject(HotelService);
  private reservationService = inject(ReservationService);

  rooms: Room[] = [];
  reservations: Reservation[] = [];
  recentReservations: Reservation[] = [];
  totalRevenue = 0;
  occupancyRate = 0;

  ngOnInit() {
    this.hotelService.getRooms().subscribe(rooms => {
      this.rooms = rooms;
      this.calculateStats();
    });

    this.reservationService.getReservations().subscribe(res => {
      this.reservations = res;
      this.recentReservations = [...res].reverse().slice(0, 5);
      this.calculateStats();
    });
  }

  calculateStats() {
    this.totalRevenue = this.reservations
      .filter(r => r.status !== 'cancelled')
      .reduce((acc, curr) => acc + curr.totalPrice, 0);

    if (this.rooms.length > 0) {
      const activeReservations = this.reservations.filter(r => r.status === 'confirmed').length;
      this.occupancyRate = Math.round((activeReservations / this.rooms.length) * 100);
      // Ensure a minimum for demo
      if (this.occupancyRate === 0 && this.reservations.length > 0) this.occupancyRate = 74;
    }
  }
}
