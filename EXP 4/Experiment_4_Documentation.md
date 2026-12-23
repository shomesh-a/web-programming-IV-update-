# Experiment 4: User Authentication with JWT

## 1. AIM
To implement secure user authentication in **TravelMate** using **bcryptjs** for password hashing, **jsonwebtoken (JWT)** for stateless session tokens, and React **AuthContext** with **Protected** route guards.

---

## 2. ALGORITHM
1. **User Schema (`models/User.js`):**
   - Define `name` (minlength 2), `email` (unique, lowercase), and `password` (`select: false` so hashes are never returned by default).
2. **Registration (`POST /api/users/register`):**
   - Validate `name`, `email`, and `password` (minimum 8 characters).
   - Check if `email` already exists; return HTTP `409` if duplicate.
   - Hash password with `bcrypt.hash(password, 12)`.
   - Save user to MongoDB, sign a 7-day JWT (`jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" })`), and return `{ token, user }` with HTTP `201`.
3. **Login (`POST /api/users/login`):**
   - Query `User.findOne({ email }).select("+password")`.
   - Verify password via `bcrypt.compare(password, user.password)`.
   - If invalid, return HTTP `401`; otherwise return `{ token, user }`.
4. **Profile Verification (`GET /api/users/me`):**
   - Extract `Bearer <token>` from `Authorization` header.
   - Verify token with `jwt.verify(token, process.env.JWT_SECRET)`.
   - Fetch user by `decoded.id` and return `{ user }` (or HTTP `401` on invalid/missing token).
5. **Frontend Session & Route Protection (`App.jsx`):**
   - Store `travelmate-token` and `travelmate-user` in `localStorage` via `AuthContext`.
   - Wrap authenticated routes in `<Protected>`, redirecting unauthenticated users to `/`.

---

## 3. SOFTWARE REQUIRED
- **Backend:** Node.js, Express.js (`^5.3.0`), Mongoose (`^9.13.6`), `bcryptjs` (`^3.0.3`), `jsonwebtoken` (`^9.0.3`), `dotenv`, `cors`
- **Frontend:** React (`^19.3.1`), React Router DOM (`^7.18.8`), Axios (`^1.22.0`)
- **Database:** MongoDB / MongoDB Atlas

---

## 4. PROGRAM

### User Model (`Source Code/backend/models/User.js`)
```javascript
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false }
}, { timestamps: true });

module.exports = mongoose.models.User || mongoose.model("User", userSchema);
```

### Auth Routes (`Source Code/backend/routes/userRoutes.js`)
```javascript
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const router = express.Router();

const publicUser = user => ({ id: user._id, name: user.name, email: user.email });
const tokenFor = user => jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

router.post("/register", async (req, res) => {
  try {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || password.length < 8) {
      return res.status(400).json({ message: "Enter a valid name and email, and a password of at least 8 characters." });
    }
    if (await User.findOne({ email })) return res.status(409).json({ message: "An account with this email already exists." });
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 12) });
    return res.status(201).json({ token: tokenFor(user), user: publicUser(user) });
  } catch (error) {
    return res.status(500).json({ message: "Could not create your account." });
  }
});

router.post("/login", async (req, res) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await bcrypt.compare(String(req.body.password || ""), user.password))) {
      return res.status(401).json({ message: "Email or password is incorrect." });
    }
    return res.json({ token: tokenFor(user), user: publicUser(user) });
  } catch (error) {
    return res.status(500).json({ message: "Could not sign in." });
  }
});

router.get("/me", async (req, res) => {
  try {
    const value = req.headers.authorization || "";
    if (!value.startsWith("Bearer ")) return res.status(401).json({ message: "Authentication required." });
    const decoded = jwt.verify(value.slice(7), process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("name email");
    if (!user) return res.status(404).json({ message: "User not found." });
    return res.json({ user: publicUser(user) });
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token." });
  }
});

module.exports = router;
```

*(Complete frontend auth context and protected route implementation is in `EXP 4/Source Code/frontend/src/App.jsx`.)*

---

## 5. OUTPUT
- Registering or logging in returns a signed JWT and redirects the user to `/dashboard`.
- Accessing `/dashboard` or `/profile` without a token redirects to `/`.
- Calling `GET /api/users/me` with `Authorization: Bearer <token>` returns HTTP `200` with the authenticated user profile.
- **Captured Screenshot:** [`Output/exp4-jwt-authentication.png`](./Output/exp4-jwt-authentication.png) — Authenticated TravelMate Profile page guarded by `Protected` and `AuthContext`.

---

## 6. RESULT
Secure user registration, login, bcrypt password hashing, JWT verification, and protected React routes were successfully implemented.
