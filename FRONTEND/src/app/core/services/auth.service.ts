import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user.model';
import { Observable, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private router = inject(Router);
  private http = inject(HttpClient);
  private readonly API_BASE = 'http://localhost/ReservationHotel/BACKEND/api';
  private readonly SESSION_KEY = 'luxestay_current_user';

  currentUser = signal<User | null>(null);
  token = signal<string | null>(null);

  constructor() {
    this.restoreSessionFromStorage();
    this.refreshSession();
  }

  private restoreSessionFromStorage() {
    const storedUser = localStorage.getItem(this.SESSION_KEY);
    if (storedUser) {
      this.currentUser.set(JSON.parse(storedUser));
    }
  }

  private refreshSession() {
    this.http.get<{ user: User }>(`${this.API_BASE}/auth/me`, { withCredentials: true })
      .pipe(catchError(() => of(null)))
      .subscribe((response) => {
        if (response?.user) {
          this.setSession(response.user, 'session');
        } else {
          this.clearSession();
        }
      });
  }

  login(email: string, password?: string): Observable<User> {
    return this.http.post<{ user: User; accessToken?: string }>(
      `${this.API_BASE}/auth/login`,
      { email, password },
      { withCredentials: true }
    ).pipe(
      tap((response) => this.setSession(response.user, response.accessToken ?? 'session')),
      map((response) => response.user)
    );
  }

  register(userData: Partial<User>): Observable<User> {
    return this.http.post<{ user: User; accessToken?: string }>(
      `${this.API_BASE}/auth/register`,
      userData,
      { withCredentials: true }
    ).pipe(
      tap((response) => this.setSession(response.user, response.accessToken ?? 'session')),
      map((response) => response.user)
    );
  }

  private setSession(user: User, token: string | null) {
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(user));
    this.currentUser.set(user);
    this.token.set(token);
  }

  private clearSession() {
    localStorage.removeItem(this.SESSION_KEY);
    this.currentUser.set(null);
    this.token.set(null);
  }

  logout(remote = true) {
    if (remote) {
      this.http.post(`${this.API_BASE}/auth/logout`, {}, { withCredentials: true })
        .pipe(catchError(() => of(null)))
        .subscribe(() => {
          this.clearSession();
        });
    } else {
      this.clearSession();
    }
    this.router.navigate(['/auth/login']);
  }

  isAuthenticated(): boolean {
    return !!this.currentUser();
  }

  isAdmin(): boolean {
    return this.currentUser()?.role === 'admin';
  }
}
