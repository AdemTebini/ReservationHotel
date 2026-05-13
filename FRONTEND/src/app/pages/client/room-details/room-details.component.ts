import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HotelService } from '@core/services/hotel.service';
import { ReservationService } from '@core/services/reservation.service';
import { AuthService } from '@core/services/auth.service';
import { ToastService } from '@core/services/toast.service';
import { Room } from '@core/models/hotel.model';

@Component({
  selector: 'app-room-details',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  template: `
    <div class="bg-luxury-cream min-h-screen" *ngIf="room">
      
      <!-- ── Image Gallery Header ────────────────────────────── -->
      <section class="relative h-[70vh] flex overflow-hidden">
        <div class="flex-1 relative group cursor-pointer" *ngFor="let img of room.images; let i = index">
          <img [src]="img" class="w-full h-full object-cover transition-slow group-hover:scale-105" [alt]="room.name"
               onerror="this.src='https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1920'">
          <div class="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all"></div>
        </div>
        
        <!-- Overlay Info -->
        <div class="absolute inset-x-0 bottom-0 p-12 bg-gradient-to-t from-luxury-blue/80 to-transparent text-white">
          <div class="container mx-auto px-6">
            <div class="flex flex-col md:flex-row justify-between items-end gap-8 animate-slide-up">
              <div class="space-y-4">
                <span class="text-xs font-black uppercase tracking-[0.3em] text-luxury-gold">{{ room.type }} Collection</span>
                <h1 class="text-6xl md:text-7xl font-serif tracking-tight leading-none">{{ room.name }}</h1>
                <div class="flex items-center gap-6 text-sm font-bold opacity-80 uppercase tracking-widest">
                  <span class="flex items-center gap-2"><span class="material-icons text-luxury-gold">king_bed</span> {{ room.bedType }}</span>
                  <span class="flex items-center gap-2"><span class="material-icons text-luxury-gold">person</span> {{ room.capacity }} Guests</span>
                  <span class="flex items-center gap-2"><span class="material-icons text-luxury-gold">square_foot</span> {{ room.size }}</span>
                </div>
              </div>
              <div class="glass p-8 rounded-3xl text-luxury-blue text-center min-w-[200px]">
                <span class="text-[10px] font-black uppercase tracking-widest opacity-60 block mb-1">Starting from</span>
                <span class="text-4xl font-black tracking-tighter">\${{ room.price }}</span>
                <span class="text-xs font-black opacity-60 ml-1">/ NIGHT</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ── Main Content ────────────────────────────────────── -->
      <section class="py-24">
        <div class="container mx-auto px-6">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-16">
            
            <!-- Left: Description & Amenities -->
            <div class="lg:col-span-8 space-y-16 animate-fade-in">
              <div class="space-y-8">
                <h2 class="text-4xl font-serif border-b border-slate-100 pb-8">The <span class="italic text-luxury-gold">Experience</span></h2>
                <p class="text-xl text-slate-500 font-medium leading-relaxed first-letter:text-5xl first-letter:font-serif first-letter:text-luxury-gold first-letter:mr-3 first-letter:float-left">
                  {{ room.description }}
                </p>
                <p class="text-lg text-slate-500 font-medium leading-relaxed">
                  Every detail has been meticulously curated to provide an atmosphere of sophisticated tranquility. From the hand-selected Italian linens to the bespoke artworks adorning the walls, your stay at LuxeStay is designed to be an unforgettable journey into refined luxury.
                </p>
              </div>

              <div class="space-y-10">
                <h2 class="text-3xl font-serif">Curated <span class="italic text-luxury-gold">Amenities</span></h2>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
                  @for (amenity of room.amenities; track amenity) {
                    <div class="flex items-center gap-4 group">
                      <div class="w-12 h-12 rounded-2xl bg-white flex items-center justify-center shadow-premium group-hover:bg-luxury-gold group-hover:text-white transition-all duration-500">
                        <span class="material-icons text-xl">{{ getIconForAmenity(amenity) }}</span>
                      </div>
                      <span class="text-xs font-black uppercase tracking-widest text-slate-600">{{ amenity }}</span>
                    </div>
                  }
                </div>
              </div>

              <!-- Policies Card -->
              <div class="bg-white/50 p-10 rounded-[2.5rem] border border-white space-y-6">
                <h3 class="text-xl font-serif italic text-luxury-gold">House Etiquette</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm font-bold text-slate-500">
                  <div class="flex items-center gap-4">
                    <span class="material-icons text-luxury-gold">login</span>
                    <span>Check-in from 15:00</span>
                  </div>
                  <div class="flex items-center gap-4">
                    <span class="material-icons text-luxury-gold">logout</span>
                    <span>Check-out by 11:00</span>
                  </div>
                  <div class="flex items-center gap-4">
                    <span class="material-icons text-luxury-gold">smoke_free</span>
                    <span>No smoking allowed in suites</span>
                  </div>
                  <div class="flex items-center gap-4">
                    <span class="material-icons text-luxury-gold">pets</span>
                    <span>Pets are welcome upon request</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right: Booking Form Widget -->
            <div class="lg:col-span-4">
              <div class="sticky top-32 space-y-8 animate-slide-up">
                <div class="bg-luxury-blue p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
                  <!-- Decorative Element -->
                  <div class="absolute top-0 right-0 w-32 h-32 bg-luxury-gold/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                  
                  <h3 class="text-2xl font-serif mb-8 border-b border-white/10 pb-6">Secure Your <span class="italic text-luxury-gold">Stay</span></h3>
                  
                  <form [formGroup]="bookingForm" (ngSubmit)="onReserve()" class="space-y-6">
                    <div class="space-y-2">
                      <label class="text-[10px] font-black uppercase tracking-[0.2em] text-white/50 ml-1">Arrival Date</label>
                      <input type="date" formControlName="checkIn" 
                             class="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent transition-all">
                    </div>
                    <div class="space-y-2">
                      <label class="text-[10px] font-black uppercase tracking-[0.2em] text-white/50 ml-1">Departure Date</label>
                      <input type="date" formControlName="checkOut" 
                             class="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent transition-all">
                    </div>
                    <div class="space-y-2">
                      <label class="text-[10px] font-black uppercase tracking-[0.2em] text-white/50 ml-1">Guests</label>
                      <select formControlName="guests" 
                              class="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-luxury-gold focus:border-transparent transition-all appearance-none cursor-pointer">
                        @for (n of guestOptions; track n) {
                          <option [value]="n" class="text-luxury-blue">{{ n }} Guests</option>
                        }
                      </select>
                    </div>

                    <!-- Price Calc Preview -->
                    <div class="py-6 space-y-3 border-t border-white/10 mt-8" *ngIf="calculatedPrice > 0">
                      <div class="flex justify-between text-xs font-bold text-white/60 uppercase tracking-widest">
                        <span>\${{ room.price }} x {{ stayNights }} Nights</span>
                        <span>\${{ room.price * stayNights }}</span>
                      </div>
                      <div class="flex justify-between text-xs font-bold text-white/60 uppercase tracking-widest">
                        <span>Luxury Service Fee</span>
                        <span>\${{ serviceFee }}</span>
                      </div>
                      <div class="flex justify-between text-xl font-black text-luxury-gold pt-4 border-t border-white/5">
                        <span>Total Investment</span>
                        <span>\${{ calculatedPrice }}</span>
                      </div>
                    </div>

                    <button type="submit" [disabled]="bookingForm.invalid" 
                            class="w-full btn-premium py-5 mt-6 text-xs uppercase tracking-[0.3em] shadow-2xl">
                      Confirm Reservation
                    </button>
                  </form>
                </div>

                <!-- Assistance Card -->
                <div class="bg-white p-8 rounded-[2.5rem] shadow-premium border border-slate-100 flex items-center gap-6 group hover:border-luxury-gold transition-all duration-500">
                  <div class="w-16 h-16 rounded-2xl bg-luxury-cream flex items-center justify-center group-hover:bg-luxury-gold group-hover:text-white transition-all">
                    <span class="material-icons text-3xl">support_agent</span>
                  </div>
                  <div>
                    <h4 class="text-sm font-black uppercase tracking-widest text-luxury-blue">Need Assistance?</h4>
                    <p class="text-xs font-bold text-slate-400 mt-1">Our concierge is available 24/7.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  `
})
export class RoomDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private hotelService = inject(HotelService);
  private reservationService = inject(ReservationService);
  private authService = inject(AuthService);
  private toastService = inject(ToastService);
  private fb = inject(FormBuilder);

  room?: Room;
  bookingForm = this.fb.group({
    checkIn: ['', Validators.required],
    checkOut: ['', Validators.required],
    guests: [1, Validators.required]
  });

  calculatedPrice = 0;
  stayNights = 0;
  serviceFee = 50;

  get guestOptions() {
    return Array.from({ length: this.room?.capacity || 4 }, (_, i) => i + 1);
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id) {
        this.hotelService.getRoomById(id).subscribe(room => {
          if (room) {
            this.room = room;
            this.setupInitialDates();
          } else {
            this.router.navigate(['/rooms']);
          }
        });
      }
    });

    this.bookingForm.valueChanges.subscribe(() => {
      this.calculateTotal();
    });
  }

  setupInitialDates() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 2);
    
    this.bookingForm.patchValue({
      checkIn: today.toISOString().split('T')[0],
      checkOut: tomorrow.toISOString().split('T')[0]
    });
    this.calculateTotal();
  }

  calculateTotal() {
    const { checkIn, checkOut } = this.bookingForm.value;
    if (checkIn && checkOut && this.room) {
      const start = new Date(checkIn);
      const end = new Date(checkOut);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      this.stayNights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (this.stayNights > 0) {
        this.calculatedPrice = (this.room.price * this.stayNights) + this.serviceFee;
      } else {
        this.calculatedPrice = 0;
      }
    }
  }

  onReserve() {
    if (!this.authService.isAuthenticated()) {
      this.toastService.info('Please log in to make a reservation');
      this.router.navigate(['/auth/login'], { queryParams: { returnUrl: this.router.url } });
      return;
    }

    if (this.bookingForm.valid && this.room) {
      const reservation = {
        userId: this.authService.currentUser()!.id,
        roomId: this.room.id,
        checkIn: this.bookingForm.value.checkIn!,
        checkOut: this.bookingForm.value.checkOut!,
        guests: Number(this.bookingForm.value.guests),
        totalPrice: this.calculatedPrice,
        status: 'pending' as const,
        paymentMethod: 'Credit Card (Mock)',
        createdAt: new Date().toISOString(),
        roomName: this.room.name,
        roomType: this.room.type
      };

      this.reservationService.createReservation(reservation).subscribe(() => {
        this.toastService.success('Reservation request sent successfully!');
        this.router.navigate(['/profile']);
      });
    }
  }

  getIconForAmenity(amenity: string): string {
    const am = amenity.toLowerCase();
    if (am.includes('wifi')) return 'wifi';
    if (am.includes('pool')) return 'pool';
    if (am.includes('spa')) return 'spa';
    if (am.includes('park')) return 'local_parking';
    if (am.includes('gym') || am.includes('fitness')) return 'fitness_center';
    if (am.includes('restaur') || am.includes('dining')) return 'restaurant';
    if (am.includes('minibar')) return 'local_bar';
    if (am.includes('tv')) return 'tv';
    if (am.includes('coffee') || am.includes('nespresso')) return 'coffee';
    if (am.includes('terrace')) return 'deck';
    if (am.includes('bathroom') || am.includes('toiletries')) return 'bathtub';
    return 'star';
  }
}
