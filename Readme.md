# Project 2: Backend API Development

This project is a simple REST API built using Node.js and Express. It serves as the backend "brain" of an application, handling requests and sending JSON responses.

## Setup and Run

1. Ensure Node.js is installed on your system.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node app.js
   ```
   The server will run on `http://localhost:3000` by default.

## API Endpoints

### 1. Get All Users
- **Endpoint:** `GET /users`
- **Description:** Returns a list of all users currently saved in memory.
- **Response Format:** JSON
- **Status Codes:**
  - `200 OK`: Request successful.

**Example Request (Postman or curl):**
```bash
curl -X GET http://localhost:3000/users
```

### 2. Create a New User
- **Endpoint:** `POST /users`
- **Description:** Accepts user data, validates it, and saves it in the in-memory array.
- **Request Body (JSON):**
  - `name` (string, required): The user's name.
  - `email` (string, required): The user's valid email address.
- **Response Format:** JSON
- **Status Codes:**
  - `201 Created`: User successfully created. Returns the created user object.
  - `400 Bad Request`: Input validation failed (e.g., missing fields, invalid email format).

**Example Request:**
```bash
curl -X POST http://localhost:3000/users \
-H "Content-Type: application/json" \
-d '{"name": "Alice", "email": "alice@example.com"}'
```

### Error Handling
- **`404 Not Found`**: Returned if an undefined route is accessed.
- **`500 Server Error`**: Returned if an unexpected error occurs on the server side.
