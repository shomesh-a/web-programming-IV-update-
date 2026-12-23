# Experiment 3: Building the Frontend with React

## 1. AIM
To build a responsive, component-based frontend user interface for **TravelMate** using **React.js**, **Vite**, and **React Router DOM**, featuring navigation, destination browsing, trip budget plans, travel video gallery, and user profile pages.

---

## 2. ALGORITHM
1. **Configure Vite & React Root:**
   - Initialize the Vite project with `@vitejs/plugin-react` in `vite.config.js`.
   - Mount `<App />` inside `StrictMode` in `src/main.jsx`.
2. **Define Client-Side Routes (`BrowserRouter`):**
   - Map public routes (`/` and `/register`) to `AuthPage`.
   - Map authenticated routes (`/dashboard`, `/destinations`, `/destination/:id`, `/budgets`, `/videos`, `/profile`) inside `<Protected>`.
3. **Build Reusable UI Components:**
   - `Shell`: Responsive sidebar + topbar navigation layout with mobile drawer toggle.
   - `PageHeading`: Consistent section header with eyebrow, title, and description.
   - `DestinationCard`: Displays destination photo, category badge, location, and formatted INR budget (`₹`).
   - `useData(path)`: Custom React hook (`useState` + `useEffect`) fetching API data via Axios.
4. **Implement Feature Pages:**
   - `Dashboard` (welcome banner, hero search, popular destinations, quick links).
   - `Destinations` & `DestinationDetails` (live search filter and route parameter `:id` lookup).
   - `BudgetPlans` (destination filter dropdown and cost breakdown cards).
   - `TravelVideos` (video grid and share form) and `Profile` (account overview and logout).

---

## 3. SOFTWARE REQUIRED
- **Runtime:** Node.js (v18+) & npm
- **Frontend Libraries:** `react` (`^19.3.1`), `react-dom` (`^19.3.1`), `react-router-dom` (`^7.18.8`), `axios` (`^1.22.0`), `lucide-react` (`^1.94.0`)
- **Build Tool:** `vite` (`^8.4.3`), `@vitejs/plugin-react` (`^6.3.1`)
- **Browser:** Chrome / Edge / Firefox

---

## 4. PROGRAM

### Routing & Layout Shell (`Source Code/frontend/src/App.jsx` excerpt)
```jsx
function App() {
  const [token, setToken] = useState(localStorage.getItem('travelmate-token'));
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('travelmate-user') || 'null'));
  const signIn = data => {
    localStorage.setItem('travelmate-token', data.token);
    localStorage.setItem('travelmate-user', JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
  };
  const signOut = () => {
    localStorage.removeItem('travelmate-token');
    localStorage.removeItem('travelmate-user');
    setToken(null);
    setUser(null);
  };
  return (
    <AuthContext.Provider value={{ token, user, signIn, signOut }}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={token ? <Navigate to="/dashboard" replace /> : <AuthPage />} />
          <Route path="/register" element={token ? <Navigate to="/dashboard" replace /> : <AuthPage register />} />
          <Route path="/dashboard" element={<Protected><Dashboard /></Protected>} />
          <Route path="/destinations" element={<Protected><Destinations /></Protected>} />
          <Route path="/destination/:id" element={<Protected><DestinationDetails /></Protected>} />
          <Route path="/budgets" element={<Protected><BudgetPlans /></Protected>} />
          <Route path="/videos" element={<Protected><TravelVideos /></Protected>} />
          <Route path="/profile" element={<Protected><Profile /></Protected>} />
          <Route path="*" element={<Navigate to={token ? '/dashboard' : '/'} replace />} />
        </Routes>
      </BrowserRouter>
    </AuthContext.Provider>
  );
}
```

### Custom Data Hook (`Source Code/frontend/src/App.jsx` excerpt)
```jsx
function useData(path) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    axios.get(`${API}${path}`)
      .then(r => setData(r.data.data || []))
      .catch(() => setError('We could not load this right now. Make sure the backend is running and try again.'))
      .finally(() => setLoading(false));
  }, [path]);
  return { data, loading, error };
}
```

*(Complete source code is available in `EXP 3/Source Code/frontend/`.)*

---

## 5. OUTPUT
- Running `npm run dev` starts Vite on `http://localhost:5173`.
- Users can navigate seamlessly across Overview, Destinations, Destination Details, Budget Plans, Travel Videos, and Profile pages.
- **Captured Screenshot:** [`Output/exp3-react-frontend.png`](./Output/exp3-react-frontend.png) — Live TravelMate React Dashboard displaying popular destinations.

---

## 6. RESULT
The React + Vite frontend for **TravelMate** was successfully built with modular components, client-side routing, and responsive styling.
