import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoaderService } from '@core/services/loader.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule, MatProgressSpinnerModule],
  template: `
    @if (loaderService.isLoading()) {
      <div class="fixed inset-0 z-[9999] bg-white/80 backdrop-blur-sm flex items-center justify-center">
        <mat-spinner diameter="60" color="primary"></mat-spinner>
      </div>
    }
  `
})
export class LoaderComponent {
  loaderService = inject(LoaderService);
}
