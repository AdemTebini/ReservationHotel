import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <footer class="bg-luxury-blue text-white pt-24 pb-12 relative overflow-hidden">
      <!-- Decorative background elements -->
      <div class="absolute bottom-0 right-0 w-96 h-96 bg-luxury-gold/5 rounded-full blur-3xl -mb-48 -mr-48"></div>
      
      <div class="container mx-auto px-6 relative z-10">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
          
          <!-- Logo & Description -->
          <div class="md:col-span-4 space-y-8">
            <a routerLink="/" class="flex items-center gap-4 group">
              <div class="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shadow-2xl group-hover:bg-luxury-gold transition-all duration-500">
                <span class="material-icons text-luxury-gold group-hover:text-white">auto_awesome</span>
              </div>
              <div class="flex flex-col">
                <span class="font-serif text-3xl font-black leading-none">LuxeStay</span>
                <span class="text-[10px] font-black uppercase tracking-[0.3em] text-luxury-gold">Monaco Heritage</span>
              </div>
            </a>
            <p class="text-slate-400 font-medium leading-relaxed max-w-sm">
              Since 1924, we have curated extraordinary moments for the world's most discerning travelers. Experience the legacy of Mediterranean excellence.
            </p>
            <div class="flex gap-4">
              <a href="#" class="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-luxury-gold hover:text-white transition-all duration-500">
                <span class="material-icons">facebook</span>
              </a>
              <a href="#" class="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-luxury-gold hover:text-white transition-all duration-500">
                <span class="material-icons">camera_alt</span>
              </a>
              <a href="#" class="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-luxury-gold hover:text-white transition-all duration-500">
                <span class="material-icons">public</span>
              </a>
            </div>
          </div>

          <!-- Quick Links -->
          <div class="md:col-span-2 space-y-8">
            <h4 class="text-xs font-black uppercase tracking-[0.3em] text-luxury-gold">The Estate</h4>
            <ul class="space-y-4">
              <li><a routerLink="/rooms" class="text-sm font-bold text-slate-400 hover:text-white transition-colors">Portfolios</a></li>
              <li><a href="#" class="text-sm font-bold text-slate-400 hover:text-white transition-colors">Dining</a></li>
              <li><a href="#" class="text-sm font-bold text-slate-400 hover:text-white transition-colors">Wellness</a></li>
              <li><a href="#" class="text-sm font-bold text-slate-400 hover:text-white transition-colors">Experiences</a></li>
            </ul>
          </div>

          <!-- Legacy -->
          <div class="md:col-span-2 space-y-8">
            <h4 class="text-xs font-black uppercase tracking-[0.3em] text-luxury-gold">Legacy</h4>
            <ul class="space-y-4">
              <li><a href="#" class="text-sm font-bold text-slate-400 hover:text-white transition-colors">Our History</a></li>
              <li><a href="#" class="text-sm font-bold text-slate-400 hover:text-white transition-colors">Sustainability</a></li>
              <li><a href="#" class="text-sm font-bold text-slate-400 hover:text-white transition-colors">Press Room</a></li>
              <li><a href="#" class="text-sm font-bold text-slate-400 hover:text-white transition-colors">Careers</a></li>
            </ul>
          </div>

          <!-- Contact -->
          <div class="md:col-span-4 space-y-8">
            <h4 class="text-xs font-black uppercase tracking-[0.3em] text-luxury-gold">Concierge</h4>
            <div class="space-y-6">
              <div class="flex gap-4">
                <div class="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                  <span class="material-icons text-luxury-gold text-lg">location_on</span>
                </div>
                <p class="text-sm font-bold text-slate-400">123 Prestige Boulevard, Elite District, Monaco</p>
              </div>
              <div class="flex gap-4">
                <div class="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0">
                  <span class="material-icons text-luxury-gold text-lg">mail</span>
                </div>
                <p class="text-sm font-bold text-slate-400">concierge&#64;luxestay.com</p>
              </div>
              <div class="flex gap-4 text-luxury-gold">
                <div class="w-10 h-10 rounded-xl bg-luxury-gold/10 flex items-center justify-center shrink-0">
                  <span class="material-icons text-lg">phone</span>
                </div>
                <p class="text-sm font-black tracking-widest">+377 98 06 20 00</p>
              </div>
            </div>
          </div>

        </div>

        <div class="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p class="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">
            &copy; 2024 Hotel LuxeStay Monaco. A Legacy of Excellence.
          </p>
          <div class="flex gap-8 text-[10px] font-black uppercase tracking-[0.3em] text-white/20">
            <a href="#" class="hover:text-luxury-gold transition-colors">Privacy</a>
            <a href="#" class="hover:text-luxury-gold transition-colors">Terms</a>
            <a href="#" class="hover:text-luxury-gold transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}
