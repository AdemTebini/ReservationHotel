export interface Room {
  id: string;
  name: string;
  type: 'Single' | 'Double' | 'Suite' | 'Presidential';
  price: number;
  capacity: number;
  bedType: string;
  description: string;
  images: string[];
  amenities: string[];
  isAvailable: boolean;
  size: string; // e.g., "45m²"
}

export interface Reservation {
  id?: string;
  userId: string;
  roomId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  paymentMethod: string;
  createdAt?: string;
  // Metadata for display
  roomName?: string;
  roomType?: string;
}

export interface HotelInfo {
  name: string;
  description: string;
  address: string;
  email: string;
  phone: string;
  stars: number;
  amenities: string[];
  images: string[];
}
