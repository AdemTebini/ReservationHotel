import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Room, HotelInfo } from '../models/hotel.model';

@Injectable({
  providedIn: 'root'
})
export class HotelService {
  private http = inject(HttpClient);
  private readonly API_BASE = 'http://localhost/ReservationHotel/BACKEND/api';

  constructor() {}

  private mapRoom(apiRoom: any): Room {
    return {
      id: String(apiRoom.id),
      name: apiRoom.name,
      type: apiRoom.type,
      price: Number(apiRoom.price),
      capacity: Number(apiRoom.capacity),
      bedType: apiRoom.bed_type ?? apiRoom.bedType,
      description: apiRoom.description,
      images: Array.isArray(apiRoom.images) ? apiRoom.images : [],
      amenities: Array.isArray(apiRoom.amenities) ? apiRoom.amenities : [],
      isAvailable: Boolean(apiRoom.is_available ?? apiRoom.isAvailable),
      size: apiRoom.size,
    };
  }

  getHotelInfo(): Observable<HotelInfo> {
    return this.http.get<{ hotel: any }>(`${this.API_BASE}/hotel`, { withCredentials: true }).pipe(
      map((response) => response.hotel as HotelInfo)
    );
  }

  getRooms(): Observable<Room[]> {
    return this.http.get<{ rooms: any[] }>(`${this.API_BASE}/rooms`, { withCredentials: true }).pipe(
      map((response) => response.rooms.map((room) => this.mapRoom(room)))
    );
  }

  getRoomById(id: string): Observable<Room | undefined> {
    return this.http.get<{ room: any }>(`${this.API_BASE}/rooms/${id}`, { withCredentials: true }).pipe(
      map((response) => this.mapRoom(response.room))
    );
  }

  addRoom(room: Room): Observable<Room> {
    const payload = {
      name: room.name,
      type: room.type,
      price: room.price,
      capacity: room.capacity,
      bedType: room.bedType,
      description: room.description,
      images: room.images,
      amenities: room.amenities,
      isAvailable: room.isAvailable,
      size: room.size,
    };

    return this.http.post<{ id: string }>(`${this.API_BASE}/rooms`, payload, { withCredentials: true }).pipe(
      map((response) => ({ ...room, id: response.id }))
    );
  }

  updateRoom(room: Room): Observable<Room> {
    const payload = {
      name: room.name,
      type: room.type,
      price: room.price,
      capacity: room.capacity,
      bedType: room.bedType,
      description: room.description,
      images: room.images,
      amenities: room.amenities,
      isAvailable: room.isAvailable,
      size: room.size,
    };

    return this.http.put(`${this.API_BASE}/rooms/${room.id}`, payload, { withCredentials: true }).pipe(
      map(() => room)
    );
  }

  deleteRoom(id: string): Observable<boolean> {
    return this.http.delete(`${this.API_BASE}/rooms/${id}`, { withCredentials: true }).pipe(
      map(() => true)
    );
  }
}
