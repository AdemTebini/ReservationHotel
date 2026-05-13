import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HotelService } from '@core/services/hotel.service';
import { Room, HotelInfo } from '@core/models/hotel.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  template: `
    <div class="relative min-h-screen overflow-hidden">
      
      <!-- ── Hero Section ────────────────────────────────────── -->
      <section class="relative h-screen flex items-center justify-center overflow-hidden">
        <!-- Background Image with Parallax-like Zoom -->
        <div class="absolute inset-0 z-0">
          <img src="images/hero-bg.jpg" 
               class="w-full h-full object-cover animate-slow-zoom scale-110" alt="LuxeStay Exterior"
               onerror="this.src='https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1920'">
          <div class="absolute inset-0 bg-gradient-to-b from-luxury-blue/40 via-transparent to-luxury-blue/80"></div>
        </div>

        <div class="container mx-auto px-6 relative z-10 text-center text-white space-y-8 animate-slide-up">
          <div class="space-y-4">
            <span class="text-[12px] font-black uppercase tracking-[0.4em] text-luxury-gold drop-shadow-md">Since 1924 · Monaco</span>
            <h1 class="text-6xl md:text-8xl font-serif leading-tight">Your Private <br> <span class="italic text-luxury-gold">Sanctuary</span></h1>
            <p class="max-w-2xl mx-auto text-lg text-slate-200 font-medium tracking-wide opacity-90">
              Where timeless elegance meets Mediterranean charm. Experience a new standard of luxury at Hotel LuxeStay.
            </p>
          </div>

          <!-- Search Availability Bar -->
          <div class="max-w-5xl mx-auto mt-12 glass p-2 rounded-[2.5rem] shadow-2xl animate-scale-up">
            <form [formGroup]="searchForm" (ngSubmit)="onSearch()" 
                  class="flex flex-col md:flex-row items-center gap-2 p-2">
              
              <div class="flex-1 w-full grid grid-cols-1 md:grid-cols-3 gap-2">
                <!-- Check-in -->
                <div class="relative group px-6 py-3 border-r border-slate-200/20 text-left">
                  <label class="block text-[10px] font-black uppercase tracking-widest text-luxury-blue/60 mb-1">Arrival</label>
                  <input type="date" formControlName="checkIn" 
                         class="bg-transparent border-none p-0 text-luxury-blue font-black focus:ring-0 w-full text-sm">
                </div>
                <!-- Check-out -->
                <div class="relative group px-6 py-3 border-r border-slate-200/20 text-left">
                  <label class="block text-[10px] font-black uppercase tracking-widest text-luxury-blue/60 mb-1">Departure</label>
                  <input type="date" formControlName="checkOut" 
                         class="bg-transparent border-none p-0 text-luxury-blue font-black focus:ring-0 w-full text-sm">
                </div>
                <!-- Guests -->
                <div class="relative group px-6 py-3 text-left">
                  <label class="block text-[10px] font-black uppercase tracking-widest text-luxury-blue/60 mb-1">Travelers</label>
                  <select formControlName="guests" 
                          class="bg-transparent border-none p-0 text-luxury-blue font-black focus:ring-0 w-full text-sm appearance-none cursor-pointer">
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                  </select>
                </div>
              </div>

              <button type="submit" class="w-full md:w-auto btn-premium px-12 py-5 rounded-3xl text-sm uppercase tracking-[0.2em] shadow-xl">
                Check Availability
              </button>
            </form>
          </div>
        </div>
      </section>

      <!-- ── Signature Accommodations ──────────────────────────── -->
      <section id="portfolio" class="py-32 bg-white relative scroll-mt-32">
        <div class="container mx-auto px-6">
          <div class="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div class="max-w-2xl space-y-4">
              <span class="text-xs font-black uppercase tracking-[0.3em] text-luxury-gold">Exclusive Portfolio</span>
              <h2 class="text-5xl font-serif">Signature <span class="italic">Accommodations</span></h2>
              <p class="text-slate-500 font-medium">Handcrafted retreats designed for those who seek the extraordinary. Each room is a masterpiece of comfort and style.</p>
            </div>
            <a routerLink="/rooms" class="text-xs font-black uppercase tracking-widest text-luxury-blue border-b-2 border-luxury-gold pb-2 hover:text-luxury-gold transition-colors">
              Explore All Suites
            </a>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            @for (room of featuredRooms; track room.id) {
              <div class="card-premium group cursor-pointer" [routerLink]="['/rooms', room.id]">
                <div class="relative h-[300px] overflow-hidden">
                  <img [src]="room.images[0]" class="w-full h-full object-cover transition-slow group-hover:scale-110" [alt]="room.name"
                       onerror="this.src='https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=1000'">
                  <div class="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all"></div>
                  <div class="absolute top-6 left-6">
                    <span class="glass px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-luxury-blue">
                      \${{ room.price }} / Night
                    </span>
                  </div>
                </div>
                <div class="p-8 space-y-4">
                  <div class="flex justify-between items-start">
                    <div>
                      <span class="text-[10px] font-black uppercase tracking-widest text-luxury-gold mb-1 block">{{ room.type }}</span>
                      <h3 class="text-xl font-serif">{{ room.name }}</h3>
                    </div>
                  </div>
                  <div class="flex items-center gap-4 text-xs font-bold text-slate-400">
                    <span class="flex items-center gap-1.5"><span class="material-icons text-sm">person</span> {{ room.capacity }}</span>
                    <span class="flex items-center gap-1.5"><span class="material-icons text-sm">square_foot</span> {{ room.size }}</span>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- ── Services & Amenities (The Experience) ───────────── -->
      <section id="privileges" class="min-h-screen py-24 relative overflow-hidden text-white scroll-mt-32 flex items-center">
        <!-- Atmospheric background (always visible; matches hero treatment) -->
        <div class="absolute inset-0 z-0 pointer-events-none">
          <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=1920"
               class="w-full h-full object-cover"
               alt=""
               aria-hidden="true"
               onerror="this.src='https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1920'">
          <div class="absolute inset-0 bg-luxury-blue/88"></div>
          <div class="absolute inset-0 bg-gradient-to-b from-luxury-blue/40 via-transparent to-luxury-blue/90"></div>
        </div>
        <div class="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-1/2 z-[1] pointer-events-none"></div>

        <div class="container mx-auto px-6 relative z-10">
          <div class="text-center mb-16 md:mb-20 space-y-4">
            <span class="text-xs font-black uppercase tracking-[0.3em] text-luxury-gold">The Experience</span>
            <h2 class="text-5xl font-serif text-white">Unrivaled <span class="italic">Privileges</span></h2>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8 items-stretch">
            <div class="flex flex-col items-center justify-start text-center gap-5 group h-full">
              <div class="w-20 h-20 shrink-0 rounded-3xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-500 group-hover:bg-luxury-gold group-hover:border-luxury-gold group-hover:rotate-[15deg] group-hover:text-white">
                <span class="material-icons text-3xl leading-none">spa</span>
              </div>
              <span class="text-xs font-black uppercase tracking-widest text-white/90 leading-snug max-w-[12rem]">Signature Spa</span>
            </div>
            <div class="flex flex-col items-center justify-start text-center gap-5 group h-full">
              <div class="w-20 h-20 shrink-0 rounded-3xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-500 group-hover:bg-luxury-gold group-hover:border-luxury-gold group-hover:rotate-[15deg] group-hover:text-white">
                <span class="material-icons text-3xl leading-none">restaurant</span>
              </div>
              <span class="text-xs font-black uppercase tracking-widest text-white/90 leading-snug max-w-[12rem]">Michelin Dining</span>
            </div>
            <div class="flex flex-col items-center justify-start text-center gap-5 group h-full">
              <div class="w-20 h-20 shrink-0 rounded-3xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-500 group-hover:bg-luxury-gold group-hover:border-luxury-gold group-hover:rotate-[15deg] group-hover:text-white">
                <span class="material-icons text-3xl leading-none">pool</span>
              </div>
              <span class="text-xs font-black uppercase tracking-widest text-white/90 leading-snug max-w-[12rem]">Infinity Pool</span>
            </div>
            <div class="flex flex-col items-center justify-start text-center gap-5 group h-full">
              <div class="w-20 h-20 shrink-0 rounded-3xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-500 group-hover:bg-luxury-gold group-hover:border-luxury-gold group-hover:rotate-[15deg] group-hover:text-white">
                <span class="material-icons text-3xl leading-none">fitness_center</span>
              </div>
              <span class="text-xs font-black uppercase tracking-widest text-white/90 leading-snug max-w-[12rem]">Elite Gym</span>
            </div>
            <div class="flex flex-col items-center justify-start text-center gap-5 group h-full">
              <div class="w-20 h-20 shrink-0 rounded-3xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-500 group-hover:bg-luxury-gold group-hover:border-luxury-gold group-hover:rotate-[15deg] group-hover:text-white">
                <span class="material-icons text-3xl leading-none">support_agent</span>
              </div>
              <span class="text-xs font-black uppercase tracking-widest text-white/90 leading-snug max-w-[12rem]">24/7 Concierge</span>
            </div>
            <div class="flex flex-col items-center justify-start text-center gap-5 group h-full">
              <div class="w-20 h-20 shrink-0 rounded-3xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white transition-all duration-500 group-hover:bg-luxury-gold group-hover:border-luxury-gold group-hover:rotate-[15deg] group-hover:text-white">
                <span class="material-icons text-3xl leading-none">local_bar</span>
              </div>
              <span class="text-xs font-black uppercase tracking-widest text-white/90 leading-snug max-w-[12rem]">Rooftop Bar</span>
            </div>
          </div>
        </div>
      </section>

      <!-- ── Our Legacy ────────────────────────────────────── -->
      <section id="legacy" class="min-h-screen py-24 bg-luxury-cream/60 scroll-mt-32 flex items-center">
        <div class="container mx-auto px-6">
          <div class="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div class="space-y-6">
              <span class="text-xs font-black uppercase tracking-[0.3em] text-luxury-gold">Our Legacy</span>
              <h2 class="text-5xl font-serif">A Century of <span class="italic">Crafted Stays</span></h2>
              <p class="text-slate-500 font-medium leading-relaxed">
                From a coastal villa in 1924 to a global benchmark in hospitality, LuxeStay has
                shaped moments of elegance, discretion, and unforgettable journeys.
              </p>
              <p class="text-slate-500 font-medium leading-relaxed">
                Every suite tells a story of refined design and timeless rituals, curated for
                guests who value the art of arrival.
              </p>
            </div>
            <div class="relative h-[420px] rounded-[3rem] overflow-hidden shadow-premium">
              <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&q=80&w=1400"
                   class="w-full h-full object-cover" alt="LuxeStay heritage"
                   onerror="this.src='https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1920'">
              <div class="absolute inset-0 bg-gradient-to-t from-luxury-blue/40 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </section>


    </div>
  `
})
export class HomeComponent implements OnInit {
  private hotelService = inject(HotelService);
  private fb = inject(FormBuilder);
  
  featuredRooms: Room[] = [];
  hotelInfo?: HotelInfo;

  searchForm = this.fb.group({
    checkIn: [new Date().toISOString().split('T')[0], Validators.required],
    checkOut: ['', Validators.required],
    guests: ['2', Validators.required]
  });

  ngOnInit() {
    this.hotelService.getRooms().subscribe(rooms => {
      this.featuredRooms = rooms.slice(0, 4);
    });
    this.hotelService.getHotelInfo().subscribe(info => {
      this.hotelInfo = info;
    });
  }

  onSearch() {
    if (this.searchForm.valid) {
      console.log('Searching availability...', this.searchForm.value);
    }
  }
}
