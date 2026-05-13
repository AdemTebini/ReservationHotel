import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="flex min-h-screen bg-[#f1f3f6]">
      
      <!-- Sidebar -->
      <aside class="w-80 bg-luxury-blue text-white flex flex-col sticky top-0 h-screen shadow-2xl z-50">
        <div class="p-10">
          <a routerLink="/" class="flex items-center gap-4 group">
            <div class="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center group-hover:bg-luxury-gold transition-all duration-500">
              <span class="material-icons text-luxury-gold group-hover:text-white">auto_awesome</span>
            </div>
            <div class="flex flex-col">
              <span class="font-serif text-2xl font-black leading-none">LuxeStay</span>
              <span class="text-[10px] font-black uppercase tracking-[0.3em] text-luxury-gold">Control Center</span>
            </div>
          </a>
        </div>

        <nav class="flex-1 px-6 space-y-2 py-6">
          <a routerLink="/admin/dashboard" routerLinkActive="bg-white/10 border-luxury-gold" 
             class="flex items-center gap-4 px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest text-white/60 hover:text-white hover:bg-white/5 transition-all border-l-4 border-transparent">
            <span class="material-icons text-xl">dashboard</span> Dashboard
          </a>
          <a routerLink="/admin/rooms" routerLinkActive="bg-white/10 border-luxury-gold" 
             class="flex items-center gap-4 px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest text-white/60 hover:text-white hover:bg-white/5 transition-all border-l-4 border-transparent">
            <span class="material-icons text-xl">bed</span> Inventory
          </a>
          <a routerLink="/admin/bookings" routerLinkActive="bg-white/10 border-luxury-gold" 
             class="flex items-center gap-4 px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest text-white/60 hover:text-white hover:bg-white/5 transition-all border-l-4 border-transparent">
            <span class="material-icons text-xl">book_online</span> Reservations
          </a>
          <a routerLink="/admin/users" routerLinkActive="bg-white/10 border-luxury-gold" 
             class="flex items-center gap-4 px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest text-white/60 hover:text-white hover:bg-white/5 transition-all border-l-4 border-transparent">
            <span class="material-icons text-xl">people</span> Members
          </a>
        </nav>

        <div class="p-8 border-t border-white/5 space-y-6">
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 rounded-xl bg-luxury-gold text-white flex items-center justify-center font-bold shadow-lg">
              {{ authService.currentUser()?.name?.charAt(0) }}
            </div>
            <div class="flex flex-col">
              <span class="text-xs font-black">{{ authService.currentUser()?.name }}</span>
              <span class="text-[9px] font-black uppercase tracking-widest text-white/40">Super Admin</span>
            </div>
          </div>
          <button (click)="logout()" class="w-full flex items-center gap-3 px-6 py-3 rounded-xl bg-red-500/10 text-red-400 text-[10px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all">
            <span class="material-icons text-lg">logout</span> Terminate Session
          </button>
        </div>
      </aside>

      <!-- Main Content -->
      <main class="flex-1 flex flex-col min-h-screen">
        <header class="h-24 bg-white border-b border-slate-200 flex items-center justify-between px-12 sticky top-0 z-40">
          <div class="flex items-center gap-4">
            <h2 class="text-sm font-black uppercase tracking-[0.2em] text-slate-400">System Status:</h2>
            <div class="flex items-center gap-2">
              <div class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span class="text-[10px] font-black uppercase tracking-widest text-green-600">Operational</span>
            </div>
          </div>
          <div class="flex items-center gap-8">
            <button class="relative p-2 text-slate-400 hover:text-luxury-blue transition-colors">
              <span class="material-icons">notifications_none</span>
              <span class="absolute top-0 right-0 w-2 h-2 bg-luxury-gold rounded-full border-2 border-white"></span>
            </button>
            <div class="w-px h-8 bg-slate-100"></div>
            <span class="text-[10px] font-black uppercase tracking-widest text-slate-400">{{ today | date:'fullDate' }}</span>
          </div>
        </header>

        <div class="p-12 flex-1">
          <router-outlet></router-outlet>
        </div>
      </main>

    </div>
  `
})
export class AdminLayoutComponent {
  authService = inject(AuthService);
  router = inject(Router);
  today = new Date();

  logout() {
    this.authService.logout();
  }
}
