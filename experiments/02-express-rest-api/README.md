# Experiment 2 — Express REST API

**Aim:** Create REST endpoints, use middleware, query parameters, route parameters, JSON request bodies, status codes, and validation.

**Run:** `npm install`, then `npm run dev`. API base URL: `http://localhost:5101/api/destinations`.

**Try:** `GET /api/destinations?search=ooty`, `GET /api/destinations/1`, `POST /api/destinations` with JSON `{ "name":"Munnar", "location":"Kerala", "estimatedBudget":15000 }`, and `DELETE /api/destinations/1`. Records reset when the server restarts; MongoDB is covered in Experiment 3.
