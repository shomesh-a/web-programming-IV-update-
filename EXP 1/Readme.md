# Experiment 1: Introduction to MERN Stack

## Title
Introduction to MERN Stack — TravelMate (Travel Management System)

## Aim
To understand the MERN (**MongoDB**, **Express.js**, **React.js**, **Node.js**) stack architecture, modular project organization, React + Vite frontend setup, Express.js backend server configuration, MongoDB Atlas connection, and the complete end-to-end **TravelMate** application.

## MERN Stack Architecture
```text
React 19 + Vite Frontend (http://localhost:5173)
  ├── React Router DOM v7 (Protected & Public Routes)
  ├── Axios REST Client (API Requests)
  └── AuthContext (JWT Session Management)
         │
         ▼  HTTP / JSON
Node.js + Express.js 5 Server (http://localhost:5000)
  ├── CORS & express.json() Middleware
  ├── /api/users (Register, Login, Profile)
  ├── /api/destinations (List, Search, Create, Delete)
  ├── /api/budgets (List, Create)
  └── /api/videos (List, Create)
         │
         ▼  Mongoose 9 ODM
MongoDB / MongoDB Atlas
```

## Source Code Structure (`Source Code/`)
- `Source Code/backend/` — Express.js server (`server.js`), MongoDB connection (`config/db.js`), Mongoose models (`User.js`, `Destination.js`, `Budget.js`, `Video.js`), and route handlers (`userRoutes.js`, `destinationRoutes.js`, `budgetRoutes.js`, `videoRoutes.js`)
- `Source Code/frontend/` — React 19 + Vite 8 application (`index.html`, `vite.config.js`, `src/main.jsx`, `src/App.jsx`, `src/App.css`, `src/index.css`, `src/assets/`, `public/`)

## Setup & Execution
### 1. Start the Backend
```bash
cd "Source Code/backend"
npm install
cp .env.example .env
# Add your MONGO_URI and JWT_SECRET in .env
npm run dev
```

### 2. Start the Frontend
```bash
cd "Source Code/frontend"
npm install
npm run dev
```
- Frontend URL: `http://localhost:5173`
- Backend Health Check: `GET http://localhost:5000/api/test`

## Output
Place actual execution screenshots in the `Output/` folder (e.g., `output1.png`, `output2.png`, `output3.png`).
