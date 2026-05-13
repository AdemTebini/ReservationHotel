import { inject } from '@angular/core';
import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { throwError, EMPTY } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { ToastService } from '../services/toast.service';
import { AuthService } from '../services/auth.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const toastService = inject(ToastService);
  const authService = inject(AuthService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      // status 0 = backend offline. Services handle this with catchError+fallback data.
      // Return EMPTY here so the service-level catchError can take over cleanly.
      if (error.status === 0) {
        console.warn('[LuxeStay] Backend offline – demo mode active.');
        return throwError(() => error); // let service-level catchError handle it
      }

      if (error.error instanceof ErrorEvent) {
        toastService.error('A client-side error occurred.');
      } else if (error.status === 401) {
        authService.logout(false);
        toastService.error('Session expired. Please log in again.');
      } else if (error.status === 404) {
        // silently ignore 404 — services handle fallback
        return throwError(() => error);
      } else {
        toastService.error('An unexpected server error occurred.');
      }

      return throwError(() => error);
    })
  );
};
