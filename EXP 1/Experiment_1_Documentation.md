# Experiment 1: Introduction to MERN Stack

## 1. AIM
To study and implement the MERN (**MongoDB**, **Express.js**, **React.js**, **Node.js**) stack architecture by setting up the **TravelMate** Travel Management System with a React + Vite frontend, an Express.js + Node.js REST backend, and a MongoDB database connected via Mongoose.

---

## 2. ALGORITHM
1. **Initialize Backend (`Node.js` + `Express.js`):**
   - Create `backend/package.json` with `express`, `mongoose`, `cors`, `dotenv`, `bcryptjs`, and `jsonwebtoken`.
   - Configure `config/db.js` to connect asynchronously to MongoDB using `process.env.MONGO_URI`.
   - Define Mongoose schemas in `models/` for `User`, `Destination`, `Budget`, and `Video`.
   - Mount route handlers in `server.js` under `/api/users`, `/api/destinations`, `/api/budgets`, and `/api/videos`.
   - Expose `/` and `/api/test` health endpoints and listen on `PORT` (default `5000`).
2. **Initialize Frontend (`React.js` + `Vite`):**
   - Create `frontend/package.json` with `react`, `react-dom`, `react-router-dom`, `axios`, and `lucide-react`.
   - Render the root `<App />` component in `src/main.jsx`.
   - Configure client-side routing in `src/App.jsx` for `/`, `/register`, `/dashboard`, `/destinations`, `/destination/:id`, `/budgets`, `/videos`, and `/profile`.
3. **Connect & Verify:**
   - Start the backend server (`npm run dev`) and verify MongoDB connection and `GET /api/test`.
   - Start the Vite development server (`npm run dev`) on `http://localhost:5173` and verify frontend-backend communication.

---

## 3. SOFTWARE REQUIRED
- **Operating System:** Windows / Linux / macOS
- **Runtime:** Node.js (v18 or higher) & npm
- **Backend Libraries:** Express.js (`^5.3.0`), Mongoose (`^9.13.6`), CORS (`^2.8.6`), dotenv (`^18.0.10`), bcryptjs (`^3.0.3`), jsonwebtoken (`^9.0.3`)
- **Frontend Libraries:** React (`^19.3.1`), React DOM (`^19.3.1`), React Router DOM (`^7.18.8`), Axios (`^1.22.0`), Lucide React (`^1.94.0`), Vite (`^8.4.3`)
- **Database:** MongoDB / MongoDB Atlas
- **Tools:** VS Code, Web Browser, Postman / cURL

---

## 4. PROGRAM

### Backend Entry Point (`Source Code/backend/server.js`)
```javascript
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const destinationRoutes = require("./routes/destinationRoutes");
const budgetRoutes = require("./routes/budgetRoutes");
const userRoutes = require("./routes/userRoutes");
const videoRoutes = require("./routes/videoRoutes");

const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Welcome to TravelMate Backend Server!");
});

app.get("/api/test", (req, res) => {
  res.json({ success: true, message: "TravelMate Backend is working!" });
});

app.use("/api/destinations", destinationRoutes);
app.use("/api/budgets", budgetRoutes);
app.use("/api/users", userRoutes);
app.use("/api/videos", videoRoutes);

const startServer = async () => {
  await connectDB();
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`TravelMate Server running on port ${PORT}`);
  });
};

startServer();
```

### Database Connection (`Source Code/backend/config/db.js`)
```javascript
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("Connecting to MongoDB Atlas...");
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000
    });
    console.log("MongoDB Connected Successfully!");
  } catch (error) {
    console.log("MongoDB Connection Failed!");
    console.log("Error:", error.message);
  }
};

module.exports = connectDB;
```

### Frontend Entry Point (`Source Code/frontend/src/main.jsx`)
```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

*(Complete source code is available in `EXP 1/Source Code/backend/` and `EXP 1/Source Code/frontend/`.)*

---

## 5. OUTPUT
- When the backend server starts with a valid `.env`, the console logs `MongoDB Connected Successfully!` and `TravelMate Server running on port 5000`.
- Visiting `http://localhost:5000/api/test` returns `{ "success": true, "message": "TravelMate Backend is working!" }`.
- Visiting `http://localhost:5173` loads the TravelMate React application.
- Actual execution screenshots should be saved in `EXP 1/Output/`.

---

## 6. RESULT
The MERN stack architecture for the **TravelMate** Travel Management System was successfully set up, integrating the React + Vite frontend, Express.js + Node.js backend, and MongoDB database.
