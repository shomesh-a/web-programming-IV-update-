import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';

export default function App() {
  const [destinations, setDestinations] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('Loading TravelMate API…');

  useEffect(() => {
    let active = true;
    Promise.all([axios.get('/api/destinations'), axios.get('/api/budgets')])
      .then(([destinationResponse, budgetResponse]) => {
        if (!active) return;
        setDestinations(destinationResponse.data.data || []);
        setBudgets(budgetResponse.data.data || []);
        setStatus('Connected to the TravelMate Express API');
      })
      .catch(() => active && setStatus('API unavailable. Start the backend on port 5000 and check MongoDB.'));
    return () => { active = false; };
  }, []);

  const visible = useMemo(() => destinations.filter(place =>
    `${place.name} ${place.location}`.toLowerCase().includes(query.toLowerCase())), [destinations, query]);
  const budgetFor = place => budgets.find(item => item.destination.toLowerCase() === place.name.toLowerCase());

  return <main><header><span>✈</span> TravelMate <small>Experiment 05 · MERN Integration</small></header><section className="hero"><p>REACT + AXIOS + EXPRESS + MONGODB</p><h1>Trips from your database.</h1><p className="status">● {status}</p><input aria-label="Search destination" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by destination or location" /></section><section><h2>Destinations from MongoDB</h2>{visible.length ? <div className="grid">{visible.map(place => { const budget = budgetFor(place); return <article key={place._id}><img src={place.image || 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700'} alt={place.name} /><div className="body"><p className="location">{place.location} · {place.category}</p><h3>{place.name}</h3><p>{place.description}</p><strong>Estimated budget: ₹{Number(place.estimatedBudget || 0).toLocaleString('en-IN')}</strong>{budget && <p>Plan total: ₹{Number(budget.totalBudget || 0).toLocaleString('en-IN')}</p>}</div></article>; })}</div> : <p>No results yet. Check the API status above.</p>}</section></main>;
}
