# TravelMate — Travel Management System (MERN Stack)

**TravelMate** is a full-stack Travel Management System built with the **MERN Stack** (**MongoDB**, **Express.js**, **React.js**, and **Node.js**). It enables users to register and authenticate securely, explore travel destinations, plan trip budgets, and share travel videos.

---

## Repository Structure

```text
TRAVEL-MANAGEMENT-SYSTEM/
├── .gitignore
├── README.md
├── backend/                    # Original TravelMate Express + MongoDB backend
├── frontend/                   # Original TravelMate React + Vite frontend
├── experiments/                # Original standalone lab exercises
├── EXP 1/                      # Experiment 1: Introduction to MERN Stack
├── EXP 2/                      # Experiment 2: Building REST APIs with Express.js & MongoDB
├── EXP 3/                      # Experiment 3: Building the Frontend with React
├── EXP 4/                      # Experiment 4: User Authentication with JWT
└── EXP 5/                      # Experiment 5: Form Validation & Error Handling in React
```

---

## Experiments Overview

| Experiment | Title | Focus Area | Folder |
| :--- | :--- | :--- | :--- |
| **EXP 1** | Introduction to MERN Stack | Full-stack architecture, Express + MongoDB + React + Vite setup | [`EXP 1/`](./EXP%201/) |
| **EXP 2** | Building REST APIs with Express.js & MongoDB | RESTful CRUD endpoints, Mongoose schemas, search & error responses | [`EXP 2/`](./EXP%202/) |
| **EXP 3** | Building the Frontend with React | React 19 + Vite UI, React Router, reusable components & pages | [`EXP 3/`](./EXP%203/) |
| **EXP 4** | User Authentication with JWT | `bcryptjs` password hashing, JWT signing/verification, `AuthContext` & `Protected` routes | [`EXP 4/`](./EXP%204/) |
| **EXP 5** | Form Validation & Error Handling in React | Client-side form validation, loading/error states, and backend HTTP validation | [`EXP 5/`](./EXP%205/) |

Each experiment folder contains:
- `Readme.md` — Experiment overview, structure, and setup instructions
- `Experiment_<N>_Documentation.md` — Formal lab record (`AIM`, `ALGORITHM`, `SOFTWARE REQUIRED`, `PROGRAM`, `OUTPUT`, `RESULT`)
- `Source Code/` — Relevant, runnable source code extracted from TravelMate
- `Output/` — Directory reserved for actual execution screenshots

---

## Tech Stack

- **Frontend:** React 19, Vite 8, React Router DOM 7, Axios, Lucide React
- **Backend:** Node.js, Express.js 5, Mongoose 9, JSON Web Token (`jsonwebtoken`), `bcryptjs`, `cors`, `dotenv`
- **Database:** MongoDB / MongoDB Atlas

---

## Quick Start (Original Application)

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and add your MONGO_URI and JWT_SECRET
npm run dev
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

- **Frontend:** `http://localhost:5173`
- **Backend:** `http://localhost:5000`
- **Health Check:** `GET http://localhost:5000/api/test`

---

## Security Note

- `.env` files, `node_modules/`, `dist/`, MongoDB credentials, and JWT secrets are excluded via `.gitignore`.
- Always copy `.env.example` to `.env` locally and provide your own credentials before running.
