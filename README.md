# Community Service Booking API
NodeJS + Express + MySQL Backend

## Overview
This project implements a RESTful API for managing community services and service bookings. It was developed for a backend development assessment. Authentication is not required; a predefined user (user_id = 1) is assumed to exist in the database.

The API supports service management and booking management features aligned with the application scenario.

---

## Technologies Used
- Node.js
- Express.js
- MySQL
- MySQL Workbench
- Postman (API testing)

---

## Project Structure

community_service_backend/
├── db/
│   └── schema.sql
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── package.json
└── README.md

The project follows a modular architecture separating:
- Routes (endpoint definitions)
- Controllers (request/response handling)
- Models (database queries)
- Middleware (centralized error handling)
- Database configuration (single DB module)

---

## Database Setup

1. Open MySQL Workbench.
2. Run the SQL script located at:

db/schema.sql

This script creates and seeds the following tables:
- users
- services
- booking_status
- bookings

---

## Configuration

### Option 1: Edit db.js directly
Update your database credentials in:

src/config/db.js

### Option 2: Use Environment Variables (.env) (optional)
Create a .env file in the project root:

DB_HOST=localhost
DB_USER=root
DB_PASS=yourpassword
DB_NAME=community_service_db
DB_PORT=3306

---

## Installation

From the project root folder run:

npm install

---

## Running the Server

Start the API server with:

npm start

The server runs at:

http://localhost:3000

---

## API Endpoints

### Service Endpoints
- GET  /api/services
- POST /api/services
- PUT  /api/services/:id
- DELETE /api/services/:id

### Booking Endpoints
- POST /api/bookings
- GET  /api/bookings
- PUT  /api/bookings/:id/status
- PATCH /api/bookings/:id/cancel

---

## Error Handling

Centralized error handling is implemented to ensure:
- Standardized JSON error responses
- Proper HTTP status codes
- Server stability for invalid requests