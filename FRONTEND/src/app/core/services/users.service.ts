import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  private http = inject(HttpClient);
  private readonly API_BASE = 'http://localhost/ReservationHotel/BACKEND/api';

  listUsers(): Observable<User[]> {
    return this.http.get<{ users: User[] }>(`${this.API_BASE}/users`, { withCredentials: true }).pipe(
      map((response) => response.users)
    );
  }

  updateRole(id: string, role: 'admin' | 'client'): Observable<boolean> {
    return this.http.patch(`${this.API_BASE}/users/${id}/role`, { role }, { withCredentials: true }).pipe(
      map(() => true)
    );
  }

  deleteUser(id: string): Observable<boolean> {
    return this.http.delete(`${this.API_BASE}/users/${id}`, { withCredentials: true }).pipe(
      map(() => true)
    );
  }
}
