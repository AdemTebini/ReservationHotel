import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReservationService } from '@core/services/reservation.service';
import { ToastService } from '@core/services/toast.service';
import { Reservation } from '@core/models/hotel.model';

@Component({
  selector: 'app-manage-bookings',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-12 animate-fade-in">
      
      <!-- Page Title -->
      <div class="space-y-2">
        <span class="text-[10px] font-black uppercase tracking-[0.4em] text-luxury-gold">Reservation Ledger</span>
        <h1 class="text-5xl font-serif tracking-tight">Active <span class="italic text-luxury-gold">Journeys</span></h1>
      </div>

      <!-- Bookings Table -->
      <div class="bg-white rounded-[3.5rem] shadow-premium border border-slate-100 overflow-hidden">
        <div class="p-10 border-b border-slate-50 flex justify-between items-center">
          <div class="flex gap-4">
            <button class="px-6 py-3 rounded-xl bg-luxury-blue text-white text-[10px] font-black uppercase tracking-widest shadow-lg">All Records</button>
            <button class="px-6 py-3 rounded-xl bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest hover:bg-luxury-cream hover:text-luxury-blue transition-all">Pending Approval</button>
          </div>
          <div class="relative group">
            <span class="material-icons absolute left-4 top-1/2 -translate-y-1/2 text-slate-300">search</span>
            <input type="text" placeholder="Search Identity or Suite..." 
                   class="pl-12 pr-6 py-3 bg-slate-50 border border-slate-100 rounded-xl text-[10px] font-black uppercase tracking-widest text-luxury-blue focus:outline-none focus:ring-2 focus:ring-luxury-gold transition-all w-64">
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left">
            <thead>
              <tr class="bg-slate-50/50 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
                <th class="px-10 py-6">Identity & Reference</th>
                <th class="px-10 py-6">Curated Suite</th>
                <th class="px-10 py-6">Timeline</th>
                <th class="px-10 py-6">Investment</th>
                <th class="px-10 py-6">Status</th>
                <th class="px-10 py-6 text-right">Operations</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              @for (res of reservations; track res.id) {
                <tr class="hover:bg-luxury-cream/30 transition-colors group">
                  <td class="px-10 py-8">
                    <div class="flex flex-col space-y-1">
                      <span class="text-sm font-black text-luxury-blue italic font-serif">Guest Identity #{{ res.userId }}</span>
                      <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ref: #{{ res.id }}</span>
                    </div>
                  </td>
                  <td class="px-10 py-8">
                    <div class="flex flex-col">
                      <span class="text-sm font-black text-slate-600">{{ res.roomName }}</span>
                      <span class="text-[9px] font-bold text-luxury-gold uppercase tracking-widest">{{ res.roomType }} Collection</span>
                    </div>
                  </td>
                  <td class="px-10 py-8">
                    <div class="flex items-center gap-3 text-slate-500 font-bold text-xs">
                      <span class="material-icons text-sm opacity-30">calendar_today</span>
                      <span>{{ res.checkIn | date:'shortDate' }} — {{ res.checkOut | date:'shortDate' }}</span>
                    </div>
                  </td>
                  <td class="px-10 py-8">
                    <span class="text-lg font-black text-luxury-blue tracking-tighter">\${{ res.totalPrice | number }}</span>
                  </td>
                  <td class="px-10 py-8">
                    <span class="px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-widest inline-flex items-center gap-2"
                          [ngClass]="{
                            'bg-amber-50 text-amber-600': res.status === 'pending',
                            'bg-green-50 text-green-600': res.status === 'confirmed',
                            'bg-red-50 text-red-600': res.status === 'cancelled'
                          }">
                      <div class="w-1.5 h-1.5 rounded-full animate-pulse" [ngClass]="{
                        'bg-amber-600': res.status === 'pending',
                        'bg-green-600': res.status === 'confirmed',
                        'bg-red-600': res.status === 'cancelled'
                      }"></div>
                      {{ res.status }}
                    </span>
                  </td>
                  <td class="px-10 py-8 text-right">
                    <div class="flex justify-end gap-2">
                      @if (res.status === 'pending') {
                        <button (click)="updateStatus(res.id!, 'confirmed')" 
                                class="w-10 h-10 rounded-xl bg-green-50 text-green-600 hover:bg-green-600 hover:text-white transition-all flex items-center justify-center shadow-sm">
                          <span class="material-icons text-sm">check</span>
                        </button>
                        <button (click)="updateStatus(res.id!, 'cancelled')" 
                                class="w-10 h-10 rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all flex items-center justify-center shadow-sm">
                          <span class="material-icons text-sm">close</span>
                        </button>
                      } @else {
                        <button (click)="deleteBooking(res.id!)" 
                                class="w-10 h-10 rounded-xl bg-slate-50 text-slate-300 hover:text-red-500 transition-all flex items-center justify-center">
                          <span class="material-icons text-sm">delete_outline</span>
                        </button>
                      }
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
          
          @if (reservations.length === 0) {
            <div class="p-24 text-center space-y-4">
              <div class="w-24 h-24 bg-luxury-cream rounded-[2rem] flex items-center justify-center mx-auto mb-8">
                <span class="material-icons text-5xl text-slate-200">history_edu</span>
              </div>
              <h3 class="text-2xl font-serif tracking-tight text-slate-300 italic">No records found in the ledger</h3>
            </div>
          }
        </div>
      </div>

    </div>
  `
})
export class ManageBookingsComponent implements OnInit {
  private reservationService = inject(ReservationService);
  private toastService = inject(ToastService);

  reservations: Reservation[] = [];

  ngOnInit() {
    this.loadBookings();
  }

  loadBookings() {
    this.reservationService.getReservations().subscribe(res => {
      this.reservations = [...res].reverse();
    });
  }

  updateStatus(id: string, status: 'confirmed' | 'cancelled') {
    this.reservationService.updateReservationStatus(id, status).subscribe(() => {
      this.toastService.success(`Status updated to ${status}`);
      this.loadBookings();
    });
  }

  deleteBooking(id: string) {
    if (confirm('Are you sure you want to purge this record from history?')) {
      this.reservationService.deleteReservation(id).subscribe(() => {
        this.toastService.success('Record purged successfully');
        this.loadBookings();
      });
    }
  }
}
