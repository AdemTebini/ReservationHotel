import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '@core/services/auth.service';
import { ToastService } from '@core/services/toast.service';

@Component({
  selector: 'app-register',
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
            <h1 class="text-4xl font-serif tracking-tight text-luxury-blue">Join the <span class="italic text-luxury-gold">Legacy</span></h1>
          </a>
          <p class="mt-4 text-slate-400 text-xs font-black uppercase tracking-[0.3em]">Curate Your Future Stays</p>
        </div>

        <div class="bg-white p-12 rounded-[3rem] shadow-premium border border-slate-100">
          <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="space-y-6">
            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Full Name</label>
              <div class="relative group">
                <span class="material-icons absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-luxury-gold transition-colors">person_outline</span>
                <input formControlName="name" type="text" class="input-premium pl-14 py-4 text-sm font-bold" placeholder="Elias Vance">
              </div>
            </div>

            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Email Address</label>
              <div class="relative group">
                <span class="material-icons absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-luxury-gold transition-colors">alternate_email</span>
                <input formControlName="email" type="email" class="input-premium pl-14 py-4 text-sm font-bold" placeholder="elias@example.com">
              </div>
            </div>

            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Phone Number</label>
              <div class="relative group">
                <span class="material-icons absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-luxury-gold transition-colors">phone</span>
                <input formControlName="phone" type="tel" class="input-premium pl-14 py-4 text-sm font-bold" placeholder="+1 234 567 890">
              </div>
            </div>

            <div class="space-y-2">
              <label class="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1">Security Key</label>
              <div class="relative group">
                <span class="material-icons absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-luxury-gold transition-colors">lock_outline</span>
                <input formControlName="password" type="password" class="input-premium pl-14 py-4 text-sm font-bold" placeholder="••••••••">
              </div>
            </div>

            <button type="submit" [disabled]="registerForm.invalid || isLoading" 
                    class="w-full btn-premium py-5 mt-6 text-xs uppercase tracking-[0.3em] shadow-xl flex items-center justify-center gap-3">
              @if (isLoading) {
                <span class="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                Processing...
              } @else {
                <span>Register Membership</span>
              }
            </button>
          </form>

          <div class="mt-12 text-center border-t border-slate-50 pt-8">
            <p class="text-slate-400 text-xs font-bold">Already a member?</p>
            <a routerLink="/auth/login" class="inline-block mt-3 text-xs font-black uppercase tracking-[0.2em] text-luxury-gold hover:text-luxury-blue transition-colors">Access Account</a>
          </div>
        </div>

        <div class="text-center">
          <p class="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">&copy; 2024 Hotel LuxeStay Monaco</p>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);
  private toastService = inject(ToastService);

  isLoading = false;
  registerForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    password: ['password', [Validators.required, Validators.minLength(6)]]
  });

  onSubmit() {
    if (this.registerForm.invalid) return;

    this.isLoading = true;
    this.authService.register(this.registerForm.value as any).subscribe({
      next: () => {
        this.toastService.success('Membership created. Welcome to the LuxeStay legacy.');
        this.router.navigate(['/']);
      },
      error: () => {
        this.toastService.error('Registration failed. Please try again.');
        this.isLoading = false;
      }
    });
  }
}
