import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HotelService } from '@core/services/hotel.service';
import { ToastService } from '@core/services/toast.service';
import { Room } from '@core/models/hotel.model';

@Component({
  selector: 'app-manage-rooms',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="space-y-12 animate-fade-in">
      
      <!-- Page Title -->
      <div class="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div class="space-y-2">
          <span class="text-[10px] font-black uppercase tracking-[0.4em] text-luxury-gold">Estate Management</span>
          <h1 class="text-5xl font-serif tracking-tight">Suite <span class="italic text-luxury-gold">Inventory</span></h1>
        </div>
        <button (click)="openForm()" class="btn-premium px-10 py-5 text-xs uppercase tracking-widest shadow-2xl flex items-center gap-3">
          <span class="material-icons text-xl">add_box</span>
          Register New Asset
        </button>
      </div>

      <!-- Add/Edit Form Overlay -->
      <div *ngIf="showForm" class="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-luxury-blue/40 backdrop-blur-md animate-fade-in">
        <div class="bg-white w-full max-w-4xl rounded-[3.5rem] shadow-2xl overflow-hidden relative animate-scale-up">
          <div class="p-12 border-b border-slate-50 flex justify-between items-center bg-luxury-blue text-white">
            <h2 class="text-3xl font-serif tracking-tight">{{ editingRoom ? 'Refine' : 'Register' }} <span class="italic text-luxury-gold">Suite Asset</span></h2>
            <button (click)="closeForm()" class="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center hover:bg-red-500 transition-all group">
              <span class="material-icons text-white">close</span>
            </button>
          </div>
          
          <div class="p-12 max-h-[70vh] overflow-y-auto custom-scrollbar">
            <form [formGroup]="roomForm" (ngSubmit)="onSubmit()" class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Asset Designation (Name)</label>
                <input formControlName="name" type="text" class="input-premium" placeholder="e.g., Monaco Royal Suite">
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Asset Category</label>
                <select formControlName="type" class="input-premium appearance-none cursor-pointer">
                  <option value="Single">Single Collection</option>
                  <option value="Double">Double Collection</option>
                  <option value="Suite">Suite Collection</option>
                  <option value="Presidential">Presidential Collection</option>
                </select>
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Nightly Investment ($)</label>
                <input formControlName="price" type="number" class="input-premium" placeholder="450">
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Occupancy Capacity</label>
                <input formControlName="capacity" type="number" class="input-premium" placeholder="2">
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Bed Configuration</label>
                <input formControlName="bedType" type="text" class="input-premium" placeholder="King Size">
              </div>
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Spatial Dimensions (m²)</label>
                <input formControlName="size" type="text" class="input-premium" placeholder="45m²">
              </div>
              <div class="md:col-span-2 space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Visual Asset URL</label>
                <input formControlName="imageUrl" type="text" class="input-premium" placeholder="https://images.unsplash.com/...">
              </div>
              <div class="md:col-span-2 space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Asset Narrative (Description)</label>
                <textarea formControlName="description" rows="4" class="input-premium py-6" placeholder="A sanctuary of..."></textarea>
              </div>
              
              <div class="md:col-span-2 pt-8 flex justify-end gap-6">
                <button type="button" (click)="closeForm()" class="px-10 py-5 text-xs font-black uppercase tracking-widest text-slate-400 hover:text-red-500 transition-colors">Discard Changes</button>
                <button type="submit" [disabled]="roomForm.invalid" class="btn-premium px-12 py-5 text-xs uppercase tracking-widest shadow-2xl">
                  {{ editingRoom ? 'Commit Changes' : 'Authorize Registration' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <!-- Assets Table -->
      <div class="bg-white rounded-[3.5rem] shadow-premium border border-slate-100 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left">
            <thead>
              <tr class="bg-slate-50/50 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
                <th class="px-10 py-6">Asset Details</th>
                <th class="px-10 py-6">Category</th>
                <th class="px-10 py-6">Investment</th>
                <th class="px-10 py-6">Status</th>
                <th class="px-10 py-6 text-right">Operations</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-50">
              @for (room of rooms; track room.id) {
                <tr class="hover:bg-luxury-cream/30 transition-colors group">
                  <td class="px-10 py-8">
                    <div class="flex items-center gap-6">
                      <div class="w-24 h-24 rounded-3xl overflow-hidden shadow-lg group-hover:scale-110 transition-transform duration-500">
                        <img [src]="room.images[0]" class="w-full h-full object-cover">
                      </div>
                      <div class="flex flex-col space-y-1">
                        <span class="text-base font-black text-luxury-blue">{{ room.name }}</span>
                        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{{ room.size }} · {{ room.bedType }}</span>
                      </div>
                    </div>
                  </td>
                  <td class="px-10 py-8">
                    <span class="text-[10px] font-black uppercase tracking-widest text-luxury-gold bg-luxury-gold/5 px-3 py-1.5 rounded-lg">{{ room.type }}</span>
                  </td>
                  <td class="px-10 py-8">
                    <span class="text-xl font-black text-luxury-blue tracking-tighter">\${{ room.price }}</span>
                  </td>
                  <td class="px-10 py-8">
                    <div class="flex items-center gap-2">
                      <div class="w-2 h-2 rounded-full" [ngClass]="room.isAvailable ? 'bg-green-500' : 'bg-red-500'"></div>
                      <span class="text-[10px] font-black uppercase tracking-widest" [ngClass]="room.isAvailable ? 'text-green-600' : 'text-red-600'">
                        {{ room.isAvailable ? 'Ready' : 'Reserved' }}
                      </span>
                    </div>
                  </td>
                  <td class="px-10 py-8 text-right">
                    <div class="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button (click)="editRoom(room)" class="w-12 h-12 rounded-2xl bg-white shadow-premium flex items-center justify-center text-slate-400 hover:text-luxury-blue hover:scale-110 transition-all">
                        <span class="material-icons text-xl">edit</span>
                      </button>
                      <button (click)="deleteRoom(room.id!)" class="w-12 h-12 rounded-2xl bg-white shadow-premium flex items-center justify-center text-slate-400 hover:text-red-500 hover:scale-110 transition-all">
                        <span class="material-icons text-xl">delete_outline</span>
                      </button>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>

    </div>
  `
})
export class ManageRoomsComponent implements OnInit {
  private hotelService = inject(HotelService);
  private toastService = inject(ToastService);
  private fb = inject(FormBuilder);

  rooms: Room[] = [];
  showForm = false;
  editingRoom: Room | null = null;

  roomForm: FormGroup = this.fb.group({
    name: ['', Validators.required],
    type: ['Single', Validators.required],
    price: [0, [Validators.required, Validators.min(1)]],
    capacity: [1, [Validators.required, Validators.min(1)]],
    bedType: ['', Validators.required],
    size: ['', Validators.required],
    description: ['', Validators.required],
    imageUrl: ['', Validators.required]
  });

  ngOnInit() {
    this.loadRooms();
  }

  loadRooms() {
    this.hotelService.getRooms().subscribe(rooms => this.rooms = rooms);
  }

  openForm() {
    this.showForm = true;
    this.editingRoom = null;
    this.roomForm.reset({ type: 'Single', price: 100, capacity: 1 });
  }

  closeForm() {
    this.showForm = false;
    this.editingRoom = null;
  }

  editRoom(room: Room) {
    this.showForm = true;
    this.editingRoom = room;
    this.roomForm.patchValue({
      ...room,
      imageUrl: room.images[0]
    });
  }

  deleteRoom(id: string) {
    if (confirm('Are you sure you want to discard this asset from the portfolio?')) {
      this.hotelService.deleteRoom(id).subscribe(() => {
        this.toastService.success('Asset discarded successfully');
        this.loadRooms();
      });
    }
  }

  onSubmit() {
    if (this.roomForm.invalid) return;

    const formData = this.roomForm.value;
    const roomData: Room = {
      id: this.editingRoom?.id || '',
      name: formData.name,
      type: formData.type,
      price: formData.price,
      capacity: formData.capacity,
      bedType: formData.bedType,
      size: formData.size,
      description: formData.description,
      images: [formData.imageUrl],
      amenities: this.editingRoom?.amenities || ['WiFi', 'Minibar', 'Smart TV'],
      isAvailable: this.editingRoom?.isAvailable ?? true
    };

    if (this.editingRoom) {
      this.hotelService.updateRoom(roomData).subscribe(() => {
        this.toastService.success('Asset refined successfully');
        this.closeForm();
        this.loadRooms();
      });
    } else {
      this.hotelService.addRoom(roomData).subscribe(() => {
        this.toastService.success('New asset registered successfully');
        this.closeForm();
        this.loadRooms();
      });
    }
  }
}
