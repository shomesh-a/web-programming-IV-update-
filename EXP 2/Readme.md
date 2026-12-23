# Experiment 2: Building REST APIs with Express.js & MongoDB

## Title
Building REST APIs with Express.js & MongoDB — TravelMate Destinations, Budgets & Videos APIs

## Aim
To design and implement modular RESTful APIs (`GET`, `POST`, `DELETE`) using Express.js and Mongoose ODM connected to MongoDB for managing TravelMate destinations, budget plans, and travel videos.

## Source Code Structure (`Source Code/backend/`)
- `server.js` — Express server bootstrap, CORS, JSON middleware, and route mounts (`/api/destinations`, `/api/budgets`, `/api/videos`)
- `config/db.js` — MongoDB Atlas connection manager using `MONGO_URI`
- `models/` — Mongoose schemas:
  - `Destination.js` (`name`, `location`, `description`, `image`, `estimatedBudget`, `category`)
  - `Budget.js` (`destination`, `hotelCost`, `foodCost`, `transportCost`, `totalBudget`, `tips`)
  - `Video.js` (`title`, `destination`, `url`, `thumbnail`)
- `routes/` — Express routers:
  - `destinationRoutes.js` (`GET /`, `GET /search?name=...`, `POST /`, `DELETE /:id`)
  - `budgetRoutes.js` (`GET /`, `POST /`)
  - `videoRoutes.js` (`GET /`, `POST /`)
- `package.json` & `.env.example`

## Setup & Execution
```bash
cd "Source Code/backend"
npm install
cp .env.example .env
# Add your MONGO_URI in .env
npm run dev
```

### API Endpoints
- `GET /api/test` — Health check
- `GET /api/destinations` — Fetch all destinations
- `GET /api/destinations/search?name=Ooty` — Case-insensitive regex search
- `POST /api/destinations` — Create a destination
- `DELETE /api/destinations/:id` — Delete a destination by ID
- `GET /api/budgets` & `POST /api/budgets` — List and create budget plans (auto-computes `totalBudget`)
- `GET /api/videos` & `POST /api/videos` — List and create travel video entries

## Output
Place actual Postman / cURL / terminal screenshots in the `Output/` folder.
