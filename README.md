# Group Cars

**Group Cars** is a group-buying car platform designed to connect customers with authorized dealerships for better vehicle deals.

This repository includes the **authentication system** (signup, login, HttpOnly cookie sessions, and rate limiting) and the **car catalog showcase** (43-car interactive showroom and variant-level specification/pricing pages), built with **Node.js / Express / MongoDB** on the backend and **HTML / CSS / Vanilla JavaScript** on the frontend.

---

## Features

- **User Authentication**
  - Sign up with `username`, `email`, and `password` (`POST /api/auth/signup`).
  - Log in using either `username` or `email` plus `password` (`POST /api/auth/login`).
  - Active-session prompt on `/login` and `/signup` allowing signed-in users to jump to `/cars` or log out.
- **Session & Security**
  - **HttpOnly JWT Cookies**: Session tokens (`mustmake_session`, 7-day expiry) are stored in `HttpOnly` cookies rather than `localStorage`.
  - **Server-Side Session Revocation**: Logout increments a per-user `sessionVersion` counter in MongoDB, immediately invalidating active tokens.
  - **Origin-Based CSRF & CORS Protection**: Unsafe HTTP methods (`POST`, `PUT`, `PATCH`, `DELETE`) and cross-origin requests validate against allowed frontend origins.
  - **Password Security**: Passwords are validated (6 characters minimum, 72-byte bcrypt limit) and hashed with `bcryptjs` (cost factor 12).
  - **Brute-Force Rate Limiting**: Failed login attempts are tracked per device cookie (7 attempts / 5 min lock) and per IP address (100 attempts / 5 min window) with a live client-side countdown.
- **Car Showroom & Specification Pages**
  - Interactive 43-car carousel & filterable catalog (`/cars` and `/slideshow`) across Hatchback, SUV, Sedan, MPV, Full-Size SUV, and EV categories.
  - Detailed car configuration view (`/car?slug=...`) with fuel/battery type filters, dynamic variant pricing (ex-showroom & Bengaluru on-road), mileage/range, and factory color swatches.

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Backend** | Node.js, Express 5, Mongoose (MongoDB), JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `helmet`, `cors`, `dotenv` |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript (ES6+) |
| **Testing** | Node.js built-in test runner (`node --test`) |

---

## Project Structure

```text
Group_Cars/
├── backend/
│   ├── config/
│   │   ├── database.js               # Cached MongoDB connection helper
│   │   └── urls.js                   # Default backend/frontend URLs and allowed origins
│   ├── controllers/
│   │   └── auth.controller.js        # Signup, login, rate-limit status, session, logout
│   ├── middleware/
│   │   ├── auth.js                   # Cookie JWT & sessionVersion verification
│   │   └── csrf-origin.js            # Origin validation for unsafe requests
│   ├── models/
│   │   ├── LoginRateLimit.js         # Device/IP failed attempt counters with TTL
│   │   └── User.js                   # User schema (username, email, passwordHash, sessionVersion)
│   ├── routes/
│   │   └── auth.routes.js            # /api/auth/* route definitions
│   ├── schemas/
│   │   └── auth.schemas.js           # Request payload validation & normalization
│   ├── services/
│   │   ├── auth.service.js           # JWT creation & user session serialization
│   │   └── login-rate-limit.service.js
│   ├── tests/
│   │   ├── auth-cookie.test.js
│   │   ├── auth-schemas.test.js
│   │   ├── frontend-routes.test.js
│   │   └── login-rate-limit.test.js
│   ├── utils/
│   │   ├── auth-cookie.js            # Cookie configuration helpers
│   │   ├── cookie.js                 # Raw cookie header parser
│   │   ├── safe-log.js               # Sanitized error logging
│   │   └── validation.js             # Input validation helpers
│   ├── .example.env
│   ├── package.json
│   └── server.js                     # Express app entrypoint (API + static frontend routes)
└── frontend/
    ├── assets/
    │   ├── css/
    │   │   ├── car-detail.css
    │   │   ├── slideshow.css
    │   │   ├── style.css
    │   │   └── toast.css
    │   └── images/
    │       └── favicon.png
    ├── js/
    │   ├── core/
    │   │   └── change_backend_url.js # API base URL & fetch cookie wrapper
    │   ├── features/
    │   │   ├── auth/
    │   │   │   ├── auth.js           # Login form & rate-limit countdown
    │   │   │   └── signup.js         # Signup form submission
    │   │   ├── car/
    │   │   │   ├── car-detail.js     # Variant selector & dynamic spec rendering
    │   │   │   └── car-details-data.js
    │   │   └── slideshow/
    │   │       ├── cars-data.js      # 43-car catalog data
    │   │       └── slideshow.js      # Carousel & category filter grid
    │   └── shared/
    │       ├── auth-mechanics.js
    │       ├── auth-page-session-prompt.js
    │       ├── auth-redirect.js
    │       ├── navbar.js
    │       ├── password-visibility.js
    │       ├── session.js
    │       └── toast.js
    ├── pages/
    │   ├── car.html
    │   ├── login.html
    │   ├── signup.html
    │   └── slideshow.html
    ├── tests/
    │   ├── auth-mechanics.test.mjs
    │   ├── auth-transport.test.mjs
    │   └── slideshow-catalog.test.mjs
    ├── package.json
    └── serve.json
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 20`
- **MongoDB** instance (local or MongoDB Atlas)

### 1. Configure Environment Variables

Create `backend/.env` (see [backend/.example.env](file:///home/tejas/Group_Cars/backend/.example.env)):

```env
PORT=4000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/group_cars
JWT_SECRET=replace-with-a-long-random-secret
FRONTEND_URL=http://localhost:5500
FRONTEND_ORIGINS=http://localhost:5500,http://127.0.0.1:5500
```

### 2. Install & Run

```bash
cd backend
npm install
npm start
```

The Express server starts on `http://localhost:4000` (or the configured `PORT`) and serves both the `/api/*` endpoints and the frontend pages:
- **Login**: `http://localhost:4000/login` (and `/`)
- **Sign Up**: `http://localhost:4000/signup`
- **Cars Showroom**: `http://localhost:4000/cars` (and `/slideshow`)
- **Car Details**: `http://localhost:4000/car?slug=maruti-suzuki-swift`

*(Optional)* You can also serve `frontend/` separately on port `5500` using `npx serve -l 5500` with `frontend/serve.json`.

---

## API Reference

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Health check (`{ ok: true }`) |
| `POST` | `/api/auth/signup` | Public | Create account (`username`, `email`, `password`) and set session cookie |
| `POST` | `/api/auth/login` | Public | Authenticate with `login` (username or email) and `password` |
| `GET` | `/api/auth/login-rate-limit` | Public | Return current device/IP login restriction status |
| `GET` | `/api/auth/session` | Cookie | Return the currently authenticated user |
| `POST` | `/api/auth/logout` | Cookie | Increment `sessionVersion` and clear the session cookie |

---

## Running Tests

### Backend Tests

```bash
cd backend
npm test
```

### Frontend Tests

```bash
cd frontend
npm test
```
