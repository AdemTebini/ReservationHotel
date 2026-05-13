import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { HotelService } from '@core/services/hotel.service';
import { Room } from '@core/models/hotel.model';

@Component({
  selector: 'app-rooms',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  template: `
    <div class="bg-luxury-cream min-h-screen py-32">
      <div class="container mx-auto px-6">
        
        <!-- Header -->
        <div class="max-w-3xl mb-20 space-y-6">
          <span class="text-xs font-black uppercase tracking-[0.3em] text-luxury-gold">The Collection</span>
          <h1 class="text-6xl font-serif">Exquisite <span class="italic text-luxury-gold">Retreats</span></h1>
          <p class="text-lg text-slate-500 font-medium leading-relaxed">
            From intimate sanctuaries to palatial suites, discover the perfect setting for your Mediterranean escape.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          <!-- Filters Sidebar -->
          <aside class="lg:col-span-3 space-y-8">
            <div class="bg-white p-8 rounded-[2.5rem] shadow-premium border border-slate-100 sticky top-32">
              <h2 class="text-xl font-serif mb-8 border-b border-slate-50 pb-4">Refine Selection</h2>
              
              <form [formGroup]="filterForm" class="space-y-8">
                <!-- Price Range -->
                <div class="space-y-4">
                  <label class="text-[10px] font-black uppercase tracking-widest text-slate-400">Nightly Rate</label>
                  <select formControlName="priceRange" class="input-premium py-3 text-sm font-bold">
                    <option value="all">All Rates</option>
                    <option value="under500">Under $500</option>
                    <option value="500-1000">$500 - $1,000</option>
                    <option value="over1000">Over $1,000</option>
                  </select>
                </div>

                <!-- Room Type -->
                <div class="space-y-4">
                  <label class="text-[10px] font-black uppercase tracking-widest text-slate-400">Suite Category</label>
                  <div class="flex flex-col gap-3">
                    @for (type of ['Single', 'Double', 'Suite', 'Presidential']; track type) {
                      <label class="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" [value]="type" 
                               class="w-5 h-5 rounded-lg border-slate-200 text-luxury-gold focus:ring-luxury-gold/20 transition-all">
                        <span class="text-sm font-bold text-slate-600 group-hover:text-luxury-blue transition-colors">{{ type }}</span>
                      </label>
                    }
                  </div>
                </div>

                <!-- Capacity -->
                <div class="space-y-4">
                  <label class="text-[10px] font-black uppercase tracking-widest text-slate-400">Capacity</label>
                  <div class="flex gap-2">
                    @for (cap of [1, 2, 3, 4]; track cap) {
                      <button type="button" 
                              class="w-10 h-10 rounded-xl border border-slate-100 flex items-center justify-center text-xs font-black transition-all hover:bg-luxury-gold hover:text-white"
                              [class.bg-luxury-blue]="filterForm.get('capacity')?.value === cap"
                              [class.text-white]="filterForm.get('capacity')?.value === cap"
                              (click)="filterForm.patchValue({capacity: cap})">
                        {{ cap }}
                      </button>
                    }
                  </div>
                </div>

                <button type="button" (click)="resetFilters()" 
                        class="w-full text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-red-500 transition-colors pt-4 border-t border-slate-50">
                  Clear All Filters
                </button>
              </form>
            </div>
          </aside>

          <!-- Room Grid -->
          <main class="lg:col-span-9">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              @for (room of filteredRooms; track room.id) {
                <div class="card-premium group" [routerLink]="['/rooms', room.id]">
                  <div class="relative h-[400px] overflow-hidden">
                    <img [src]="room.images[0]" class="w-full h-full object-cover transition-slow group-hover:scale-110" [alt]="room.name"
                         onerror="this.src='https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=1000'">
                    <div class="absolute inset-0 bg-gradient-to-t from-luxury-blue/60 to-transparent"></div>
                    
                    <!-- Availability Badge -->
                    <div class="absolute top-6 right-6">
                      <span class="px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest"
                            [ngClass]="room.isAvailable ? 'bg-green-500/20 text-green-100 backdrop-blur-md' : 'bg-red-500/20 text-red-100 backdrop-blur-md'">
                        {{ room.isAvailable ? 'Ready' : 'Reserved' }}
                      </span>
                    </div>

                    <div class="absolute bottom-8 left-8 text-white space-y-2">
                      <span class="text-[10px] font-black uppercase tracking-[0.2em] text-luxury-gold">{{ room.type }}</span>
                      <h3 class="text-3xl font-serif">{{ room.name }}</h3>
                    </div>
                  </div>
                  
                  <div class="p-8">
                    <div class="flex justify-between items-center mb-6">
                      <div class="space-y-1">
                        <span class="text-[10px] font-black uppercase tracking-widest text-slate-400 block">From</span>
                        <span class="text-2xl font-black text-luxury-blue tracking-tighter">\${{ room.price }}<span class="text-xs text-slate-400 ml-1">/ NIGHT</span></span>
                      </div>
                      <div class="flex items-center gap-4 text-xs font-bold text-slate-500 bg-slate-50 px-4 py-2 rounded-2xl">
                        <span class="flex items-center gap-1.5"><span class="material-icons text-sm">person</span> {{ room.capacity }}</span>
                        <span class="flex items-center gap-1.5"><span class="material-icons text-sm">king_bed</span> {{ room.bedType }}</span>
                      </div>
                    </div>
                    
                    <p class="text-slate-500 font-medium text-sm line-clamp-2 leading-relaxed mb-8">
                      {{ room.description }}
                    </p>
                    
                    <div class="flex flex-wrap gap-2 mb-8">
                      @for (amenity of room.amenities.slice(0, 3); track amenity) {
                        <span class="text-[9px] font-black uppercase tracking-widest px-3 py-1.5 bg-luxury-cream text-luxury-blue rounded-lg">
                          {{ amenity }}
                        </span>
                      }
                      @if (room.amenities.length > 3) {
                        <span class="text-[9px] font-black uppercase tracking-widest px-3 py-1.5 bg-slate-50 text-slate-400 rounded-lg">
                          +{{ room.amenities.length - 3 }} More
                        </span>
                      }
                    </div>

                    <button class="w-full btn-premium py-4 text-xs uppercase tracking-widest shadow-lg">
                      Explore Suite Details
                    </button>
                  </div>
                </div>
              }
            </div>
          </main>

        </div>
      </div>
    </div>
  `
})
export class RoomsComponent implements OnInit {
  private hotelService = inject(HotelService);
  private fb = inject(FormBuilder);
  
  allRooms: Room[] = [];
  filteredRooms: Room[] = [];
  
  filterForm = this.fb.group({
    priceRange: ['all'],
    type: this.fb.control<string[]>([]),
    capacity: this.fb.control<number | null>(null)
  });

  ngOnInit() {
    this.hotelService.getRooms().subscribe(rooms => {
      this.allRooms = rooms;
      this.filteredRooms = rooms;
    });

    this.filterForm.valueChanges.subscribe(() => {
      this.applyFilters();
    });
  }

  applyFilters() {
    const { priceRange, capacity } = this.filterForm.value;
    
    this.filteredRooms = this.allRooms.filter(room => {
      // Price filter
      let matchesPrice = true;
      if (priceRange === 'under500') matchesPrice = room.price < 500;
      else if (priceRange === '500-1000') matchesPrice = room.price >= 500 && room.price <= 1000;
      else if (priceRange === 'over1000') matchesPrice = room.price > 1000;

      // Capacity filter
      let matchesCapacity = true;
      if (capacity) matchesCapacity = room.capacity === capacity;

      return matchesPrice && matchesCapacity;
    });
  }

  resetFilters() {
    this.filterForm.reset({
      priceRange: 'all',
      type: [],
      capacity: null
    });
  }
}
