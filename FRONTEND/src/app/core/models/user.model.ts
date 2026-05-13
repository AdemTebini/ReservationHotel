export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  phone?: string;
  role: 'admin' | 'client';
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}
