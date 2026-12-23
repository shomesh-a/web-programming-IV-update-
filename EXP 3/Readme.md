# Experiment 3: Building the Frontend with React

## Title
Building the Frontend with React — TravelMate UI Components, Routing & Pages

## Aim
To design and build a responsive single-page application (SPA) frontend for **TravelMate** using **React 19**, **Vite 8**, **React Router DOM v7**, **Axios**, and **Lucide React** icons.

## Source Code Structure (`Source Code/frontend/`)
- `index.html` — HTML entry shell
- `vite.config.js` — Vite configuration with React plugin
- `package.json` — Frontend dependencies (`react`, `react-dom`, `react-router-dom`, `axios`, `lucide-react`)
- `public/` — Static assets (`favicon.svg`, `icons.svg`)
- `src/`
  - `main.jsx` — React DOM root mount
  - `App.jsx` — Routing and page components (`AuthPage`, `Shell`, `Dashboard`, `Destinations`, `DestinationDetails`, `BudgetPlans`, `TravelVideos`, `Profile`, `DestinationCard`, `PageHeading`)
  - `App.css` & `index.css` — Responsive layout, sidebar navigation, cards, and form styles
  - `assets/` — Visual assets (`hero.png`, `react.svg`, `vite.svg`)

## Setup & Execution
```bash
cd "Source Code/frontend"
npm install
npm run dev
```
Open `http://localhost:5173`. (Start the TravelMate backend on port `5000` to load live data.)

## Output
Place actual UI screenshots in the `Output/` folder.
