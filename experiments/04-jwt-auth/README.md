# Experiment 4 — Password hashing and JWT authentication

**Aim:** Hash passwords with bcrypt, register and log in users, sign JWTs, and protect a profile endpoint with bearer-token middleware.

**Run:** `npm install`; copy `.env.example` to `.env`; set your MongoDB URI and a long random JWT secret; run `npm run dev`. API runs on port 5103.

**Endpoints:** `POST /api/auth/register` (`name`, `email`, `password`), `POST /api/auth/login` (`email`, `password`), and protected `GET /api/auth/me` with `Authorization: Bearer <token>`.
