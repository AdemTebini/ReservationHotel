import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { ToastService } from '@core/services/toast.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="min-h-screen bg-luxury-cream flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <!-- Background Decorative Blobs -->
      <div class="absolute top-0 right-0 w-96 h-96 bg-luxury-gold/5 rounded-full blur-3xl animate-blob"></div>
      <div class="absolute bottom-0 left-0 w-96 h-96 bg-luxury-blue/5 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
      
      <div class="max-w-md w-full space-y-12 relative z-10 animate-slide-up">
        <div class="text-center">
          <a routerLink="/" class="inline-flex flex-col items-center gap-3 group">
            <div class="w-16 h-16 bg-luxury-blue rounded-[1.5rem] flex items-center justify-center shadow-2xl group-hover:rotate-12 transition-all duration-500">
              <span class="material-icons text-white text-3xl">auto_awesome</span>
            </div>
            <h1 class="text-4xl font-serif tracking-tight text-luxury-blue">Welcome <span class="italic text-luxury-gold">Back</span></h1>
          </a>
          <p class="mt-4 text-slate-400 text-xs font-black uppercase tracking-[0.3em]">Access Your Luxury Portfolio</p>
        </div>

        <div class="bg-white p-12 rounded-[3rem] shadow-premium border border-slate-100">
          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-8">
            <div class="space-y-6">
              <div class="space-y-2">
                <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Member Email</label>
                <div class="relative group">
                  <span class="material-icons absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-luxury-gold transition-colors">alternate_email</span>
                  <input formControlName="email" type="email" 
                         class="input-premium pl-14 py-4 text-sm font-bold" 
                         placeholder="concierge@luxestay.com">
                </div>
              </div>
              <div class="space-y-2">
                <div class="flex justify-between items-center px-1">
                  <label class="text-[10px] font-black uppercase tracking-widest text-slate-400">Security Key</label>
                  <a href="#" class="text-[10px] font-black uppercase tracking-widest text-luxury-gold hover:text-luxury-blue transition-colors">Recover?</a>
                </div>
                <div class="relative group">
                  <span class="material-icons absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-luxury-gold transition-colors">lock_outline</span>
                  <input formControlName="password" type="password" 
                         class="input-premium pl-14 py-4 text-sm font-bold" 
                         placeholder="••••••••">
                </div>
              </div>
            </div>

            <button type="submit" [disabled]="loginForm.invalid || isLoading" 
                    class="w-full btn-premium py-5 text-xs uppercase tracking-[0.3em] shadow-xl flex items-center justify-center gap-3">
              @if (isLoading) {
                <span class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                Verifying Credentials...
              } @else {
                <span>Authorize Access</span>
              }
            </button>
          </form>

          <!-- Demo Hint -->
          <div class="mt-10 p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
            <p class="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Demo Accounts</p>
            <div class="flex flex-col gap-1 text-[10px] font-bold text-slate-500">
              <p>Admin: admin&#64;luxestay.com</p>
              <p>Client: john&#64;example.com</p>
            </div>
          </div>

          <div class="mt-12 text-center border-t border-slate-50 pt-8">
            <p class="text-slate-400 text-xs font-bold">New to LuxeStay?</p>
            <a routerLink="/auth/register" class="inline-block mt-3 text-xs font-black uppercase tracking-[0.2em] text-luxury-gold hover:text-luxury-blue transition-colors">Create Membership</a>
          </div>
        </div>

        <div class="text-center">
          <p class="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">&copy; 2024 Hotel LuxeStay Monaco</p>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private toastService = inject(ToastService);

  isLoading = false;
  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['password'] // defaulting for demo
  });

  onSubmit() {
    if (this.loginForm.invalid) return;

    this.isLoading = true;
    const { email, password } = this.loginForm.value;

    this.authService.login(email!, password ?? '').subscribe({
      next: () => {
        this.toastService.success('Access authorized. Welcome to LuxeStay.');
        this.router.navigate(['/']);
      },
      error: (err) => {
        const message = err?.error?.error || err?.message || 'Login failed.';
        this.toastService.error(message);
        this.isLoading = false;
      }
    });
  }
}
