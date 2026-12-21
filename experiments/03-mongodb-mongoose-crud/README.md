# Experiment 3 — MongoDB and Mongoose CRUD

**Aim:** Define a Mongoose schema and perform create, read, update, delete, validation, and search operations against MongoDB.

**Run:** Install packages with `npm install`; copy `.env.example` to `.env` and set `MONGO_URI` to your own Atlas URI (or local MongoDB URI); then run `npm run dev`. This experiment uses port 5102 and a `destinations` collection. Do not paste database credentials into lab submissions.

**Endpoints:** `GET /api/destinations?search=ooty`, `POST /api/destinations`, `PUT /api/destinations/:id`, and `DELETE /api/destinations/:id`.
