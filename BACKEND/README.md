# Backend (PHP)

Base URL:
- http://localhost/ReservationHotel/BACKEND/api

## Endpoints

- GET /health
- POST /auth/login
- POST /auth/register
- POST /auth/logout
- GET /auth/me

- GET /hotel

- GET /rooms
- GET /rooms/{id}
- POST /rooms
- PUT /rooms/{id}
- DELETE /rooms/{id}

- GET /reservations?userId=...
- POST /reservations
- PUT /reservations/{id}/status
- DELETE /reservations/{id}

## Notes

- Configure DB in config/db.php
- CORS in config/headers.php
- Sessions are used for auth
