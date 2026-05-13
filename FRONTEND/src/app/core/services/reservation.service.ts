import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Reservation } from '../models/hotel.model';

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private http = inject(HttpClient);
  private readonly API_BASE = 'http://localhost/ReservationHotel/BACKEND/api';

  constructor() {}

  private mapReservation(apiRes: any): Reservation {
    return {
      id: apiRes.id,
      userId: apiRes.user_id ?? apiRes.userId,
      roomId: apiRes.room_id ?? apiRes.roomId,
      checkIn: apiRes.check_in ?? apiRes.checkIn,
      checkOut: apiRes.check_out ?? apiRes.checkOut,
      guests: Number(apiRes.guests),
      totalPrice: Number(apiRes.total_price ?? apiRes.totalPrice),
      status: apiRes.status,
      paymentMethod: apiRes.payment_method ?? apiRes.paymentMethod,
      createdAt: apiRes.created_at ?? apiRes.createdAt,
      roomName: apiRes.room_name ?? apiRes.roomName,
      roomType: apiRes.room_type ?? apiRes.roomType,
    };
  }

  getReservations(): Observable<Reservation[]> {
    return this.http.get<{ reservations: any[] }>(`${this.API_BASE}/reservations`, { withCredentials: true }).pipe(
      map((response) => response.reservations.map((res) => this.mapReservation(res)))
    );
  }

  getUserReservations(userId: string): Observable<Reservation[]> {
    const params = new HttpParams().set('userId', userId);
    return this.http.get<{ reservations: any[] }>(`${this.API_BASE}/reservations`, { params, withCredentials: true }).pipe(
      map((response) => response.reservations.map((res) => this.mapReservation(res)))
    );
  }

  createReservation(reservation: Reservation): Observable<Reservation> {
    const payload = {
      userId: reservation.userId,
      roomId: reservation.roomId,
      checkIn: reservation.checkIn,
      checkOut: reservation.checkOut,
      guests: reservation.guests,
      totalPrice: reservation.totalPrice,
      status: reservation.status,
      paymentMethod: reservation.paymentMethod,
    };

    return this.http.post<{ id: string }>(`${this.API_BASE}/reservations`, payload, { withCredentials: true }).pipe(
      map((response) => ({ ...reservation, id: response.id }))
    );
  }

  updateReservationStatus(id: string, status: 'pending' | 'confirmed' | 'cancelled'): Observable<boolean> {
    return this.http.put(`${this.API_BASE}/reservations/${id}/status`, { status }, { withCredentials: true }).pipe(
      map(() => true)
    );
  }

  deleteReservation(id: string): Observable<boolean> {
    return this.http.delete(`${this.API_BASE}/reservations/${id}`, { withCredentials: true }).pipe(
      map(() => true)
    );
  }
}
