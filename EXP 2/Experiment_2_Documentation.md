# Experiment 2: Building REST APIs with Express.js & MongoDB

## 1. AIM
To design, implement, and test RESTful APIs using **Express.js** and **Mongoose ODM** connected to **MongoDB** for creating, reading, searching, and deleting TravelMate destinations, budget plans, and travel videos.

---

## 2. ALGORITHM
1. **Configure Database Connection (`config/db.js`):**
   - Load `MONGO_URI` from `.env` via `dotenv`.
   - Connect to MongoDB using `mongoose.connect()`.
2. **Define Mongoose Schemas (`models/`):**
   - `Destination`: `name`, `location`, `description`, `image`, `estimatedBudget`, `category` with `timestamps: true`.
   - `Budget`: `destination`, `hotelCost`, `foodCost`, `transportCost`, `totalBudget`, `tips` with `timestamps: true`.
   - `Video`: `title`, `destination`, `url`, `thumbnail` with `timestamps: true`.
3. **Implement REST Routers (`routes/`):**
   - `destinationRoutes.js`:
     - `GET /` → `Destination.find()` (HTTP `200`)
     - `GET /search` → validate `req.query.name`, query with `$regex` + `$options: "i"` (HTTP `200` / `400`)
     - `POST /` → instantiate `Destination` and `.save()` (HTTP `201` / `400`)
     - `DELETE /:id` → `Destination.findByIdAndDelete(req.params.id)` (HTTP `200` / `404` / `400`)
   - `budgetRoutes.js`:
     - `GET /` → `Budget.find()` (HTTP `200`)
     - `POST /` → compute `totalBudget = Number(hotelCost) + Number(foodCost) + Number(transportCost)` and save (HTTP `201` / `400`)
   - `videoRoutes.js`:
     - `GET /` → `Video.find().sort({ createdAt: -1 })` (HTTP `200`)
     - `POST /` → `Video.create(...)` (HTTP `201` / `400`)
4. **Mount Routes & Start Server (`server.js`):**
   - Apply `cors` and `express.json()` middleware, mount `/api/destinations`, `/api/budgets`, and `/api/videos`, and start listening on `PORT`.

---

## 3. SOFTWARE REQUIRED
- **Runtime:** Node.js (v18+) & npm
- **Packages:** `express` (`^5.3.0`), `mongoose` (`^9.13.6`), `cors` (`^2.8.6`), `dotenv` (`^18.0.10`), `nodemon` (`^3.1.14`)
- **Database:** MongoDB / MongoDB Atlas
- **Testing Tool:** Postman, Thunder Client, or cURL

---

## 4. PROGRAM

### Destination Model (`Source Code/backend/models/Destination.js`)
```javascript
const mongoose = require("mongoose");

const destinationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    location: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, default: "" },
    estimatedBudget: { type: Number, required: true },
    category: { type: String, default: "Nature" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Destination", destinationSchema);
```

### Destination Routes (`Source Code/backend/routes/destinationRoutes.js`)
```javascript
const express = require("express");
const router = express.Router();
const Destination = require("../models/Destination");

router.get("/", async (req, res) => {
  try {
    const destinations = await Destination.find();
    res.status(200).json({ success: true, data: destinations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.get("/search", async (req, res) => {
  try {
    const search = req.query.name;
    if (!search) {
      return res.status(400).json({ success: false, message: "Please enter a destination name" });
    }
    const destinations = await Destination.find({
      name: { $regex: search, $options: "i" }
    });
    res.status(200).json({ success: true, data: destinations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, location, description, image, estimatedBudget, category } = req.body;
    const newDestination = new Destination({ name, location, description, image, estimatedBudget, category });
    const savedDestination = await newDestination.save();
    res.status(201).json({ success: true, message: "Destination added successfully", data: savedDestination });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deletedDestination = await Destination.findByIdAndDelete(req.params.id);
    if (!deletedDestination) {
      return res.status(404).json({ success: false, message: "Destination not found" });
    }
    res.status(200).json({ success: true, message: "Destination deleted successfully" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

module.exports = router;
```

*(Complete source code for `server.js`, `db.js`, `Budget.js`, `Video.js`, `budgetRoutes.js`, and `videoRoutes.js` is in `EXP 2/Source Code/backend/`.)*

---

## 5. OUTPUT
- `GET /api/destinations` returns HTTP `200` with `{ "success": true, "data": [...] }` containing destination records from MongoDB Atlas (`Ooty`, `Kodaikanal`, `Goa`, `Munnar`).
- `POST /api/destinations` returns HTTP `201` with the created document.
- `GET /api/destinations/search?name=<query>` returns matching destinations.
- `DELETE /api/destinations/:id` returns HTTP `200` on deletion or `404` if not found.
- **Captured Screenshot:** [`Output/exp2-rest-api.png`](./Output/exp2-rest-api.png) — Live `GET /api/destinations` JSON response from Express & MongoDB Atlas.

---

## 6. RESULT
Modular RESTful APIs for destinations, budgets, and videos were successfully implemented using Express.js and Mongoose connected to MongoDB.
