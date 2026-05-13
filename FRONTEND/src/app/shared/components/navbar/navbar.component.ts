import { Component, inject, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav 
      class="fixed w-full z-[100] transition-all duration-500" 
      [ngClass]="isScrolled ? 'py-4' : 'py-8'"
    >
      <div class="max-w-7xl mx-auto px-6 lg:px-12">
        <div class="glass px-8 py-4 rounded-[2rem] flex justify-between items-center transition-all duration-500 shadow-premium border-white/40">
          
          <!-- Logo Section -->
          <div class="flex items-center">
            <a routerLink="/" class="flex items-center gap-3 group">
              <div class="w-12 h-12 bg-luxury-blue rounded-2xl flex items-center justify-center shadow-2xl group-hover:rotate-[10deg] transition-transform duration-500">
                <span class="material-icons text-white text-2xl">auto_awesome</span>
              </div>
              <div class="flex flex-col">
                <span class="font-serif text-2xl font-black tracking-tight text-luxury-blue leading-none">LuxeStay</span>
                <span class="text-[10px] font-black uppercase tracking-[0.3em] text-luxury-gold">Grand Collection</span>
              </div>
            </a>
          </div>

          <!-- Desktop Navigation -->
          <div class="hidden lg:flex items-center space-x-10">
            <a routerLink="/" routerLinkActive="text-luxury-gold" [routerLinkActiveOptions]="{exact: true}" 
               class="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-luxury-blue transition-colors">Home</a>
            <a routerLink="/" fragment="portfolio"
              class="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-luxury-blue transition-colors">Portfolio</a>
            <a routerLink="/" fragment="privileges"
              class="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-luxury-blue transition-colors">Privileges</a>
            <a routerLink="/" fragment="legacy"
              class="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-luxury-blue transition-colors">Our Legacy</a>
            <a routerLink="/rooms" routerLinkActive="text-luxury-gold"
              class="text-xs font-black uppercase tracking-widest text-slate-500 hover:text-luxury-blue transition-colors">Reserve</a>
          </div>

          <!-- Actions -->
          <div class="flex items-center space-x-4">
            @if (authService.isAuthenticated()) {
              <div class="relative group">
                <button class="flex items-center gap-3 p-1 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                  <div class="h-10 w-10 rounded-xl bg-luxury-blue text-white flex items-center justify-center font-bold text-sm shadow-xl">
                    {{ authService.currentUser()?.name?.charAt(0) }}
                  </div>
                  <div class="hidden sm:flex flex-col items-start text-left">
                    <span class="text-[10px] font-black uppercase tracking-widest text-slate-400">Welcome</span>
                    <span class="text-xs font-black text-luxury-blue">{{ authService.currentUser()?.name }}</span>
                  </div>
                  <span class="material-icons text-slate-300 text-sm">expand_more</span>
                </button>
                
                <!-- Dropdown -->
                <div class="absolute right-0 w-64 mt-4 origin-top-right bg-white rounded-[2rem] shadow-hover opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500 transform group-hover:translate-y-0 translate-y-4 z-[110] border border-slate-50 overflow-hidden">
                  <div class="bg-luxury-blue p-6 text-white">
                    <p class="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Authenticated As</p>
                    <p class="text-sm font-serif font-bold italic truncate text-luxury-gold">{{ authService.currentUser()?.email }}</p>
                  </div>
                  <div class="p-4 space-y-1">
                    @if (authService.isAdmin()) {
                      <a routerLink="/admin/dashboard" class="flex items-center gap-3 px-4 py-3 text-xs font-black text-slate-600 hover:bg-slate-50 hover:text-luxury-blue rounded-xl transition-all">
                        <span class="material-icons text-lg opacity-40">dashboard</span> Dashboard
                      </a>
                    }
                    <a routerLink="/profile" class="flex items-center gap-3 px-4 py-3 text-xs font-black text-slate-600 hover:bg-slate-50 hover:text-luxury-blue rounded-xl transition-all">
                      <span class="material-icons text-lg opacity-40">person</span> Curated Profile
                    </a>
                  </div>
                  <div class="p-4 border-t border-slate-50">
                    <button (click)="logout()" class="flex items-center gap-3 w-full px-4 py-3 text-xs font-black text-red-500 hover:bg-red-50 rounded-xl transition-all">
                      <span class="material-icons text-lg opacity-40">logout</span> Disconnect
                    </button>
                  </div>
                </div>
              </div>
            } @else {
              <a routerLink="/auth/login" class="hidden sm:block text-xs font-black uppercase tracking-widest text-luxury-blue hover:text-luxury-gold transition-colors">Log in</a>
              <a routerLink="/auth/register" class="btn-premium py-3 px-8 text-xs uppercase tracking-widest">Reserve Membership</a>
            }

            <!-- Mobile Toggle -->
            <button class="lg:hidden p-2 text-luxury-blue">
              <span class="material-icons">menu</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  authService = inject(AuthService);
  isScrolled = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.pageYOffset > 50;
  }

  logout() {
    this.authService.logout();
  }
}
