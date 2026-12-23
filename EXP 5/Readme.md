# Experiment 5: Form Validation & Error Handling in React

## Title
Form Validation & Error Handling in React — Client Validation, Loading/Error States & Backend HTTP Responses

## Aim
To implement client-side form validation, accessible inline error alerts (`role="alert"`), API loading/error states, and synchronized server-side validation responses in **TravelMate**.

## Source Code Structure (`Source Code/`)
### Frontend (`Source Code/frontend/`)
- `src/App.jsx` —
  - `AuthPage`: HTML5 constraints (`required`, `minLength`, `type="email"`), password match check, minimum 8-character check, `busy` submit state, and `form-error` alert banner displaying server errors.
  - `TravelVideos`: URL validation, raw file upload guard (`Raw file uploads need a storage provider...`), `sending` state, and `form-error` feedback.
  - `useData(path)`: Centralized `loading` and `error` state handling with user-friendly `.notice.error` banners.
- `src/App.css` & `src/index.css` — Styling for `.form-error`, `.notice.error`, `.empty-state`, and disabled button states.

### Backend (`Source Code/backend/`)
- `routes/userRoutes.js`, `routes/destinationRoutes.js`, `routes/budgetRoutes.js`, `routes/videoRoutes.js` — Server-side input validation and structured HTTP error responses (`400`, `401`, `404`, `409`, `500`).
- `models/` — Mongoose schema-level `required`, `minlength`, `unique`, and `trim` constraints.

## Setup & Execution
### 1. Backend
```bash
cd "Source Code/backend"
npm install
cp .env.example .env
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
Place actual validation and error-handling screenshots in the `Output/` folder.
