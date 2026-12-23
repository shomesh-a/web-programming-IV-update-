# Experiment 4: User Authentication with JWT

## Title
User Authentication with JWT — Bcrypt Password Hashing, Token Signing & Protected Routes

## Aim
To implement secure user registration and login using **bcryptjs** password hashing, **JSON Web Token (JWT)** generation and verification, and React `AuthContext` + `Protected` route guards in **TravelMate**.

## Source Code Structure (`Source Code/`)
### Backend (`Source Code/backend/`)
- `models/User.js` — Mongoose `User` schema (`name`, `email`, `password` with `select: false`)
- `routes/userRoutes.js` — `/api/users/register`, `/api/users/login`, and `/api/users/me` (Bearer token verification)
- `config/db.js` & `server.js` — Express + MongoDB bootstrap for `/api/users`
- `package.json` & `.env.example`

### Frontend (`Source Code/frontend/`)
- `src/App.jsx` — `AuthContext`, `useAuth()`, `Protected` wrapper, `AuthPage` (sign-in & registration), and `Profile` with `signOut()`
- `src/main.jsx`, `src/App.css`, `src/index.css`, `index.html`, `vite.config.js`, `package.json`

## Setup & Execution
### 1. Backend
```bash
cd "Source Code/backend"
npm install
cp .env.example .env
# Set MONGO_URI and a strong JWT_SECRET in .env
npm run dev
```

### 2. Frontend
```bash
cd "Source Code/frontend"
npm install
npm run dev
```
Open `http://localhost:5173`.

## Output
Place actual authentication & protected route screenshots in the `Output/` folder.
