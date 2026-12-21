const express = require('express');
const cors = require('cors');

const app = express();
const port = process.env.PORT || 5101;
app.use(cors());
app.use(express.json());

// Temporary in-memory records keep this experiment focused on REST concepts.
let destinations = [
  { id: 1, name: 'Ooty', location: 'Tamil Nadu', estimatedBudget: 12000 },
  { id: 2, name: 'Goa', location: 'Goa', estimatedBudget: 18000 },
];

app.get('/', (req, res) => res.send('TravelMate Experiment 2 API is running'));
app.get('/api/destinations', (req, res) => {
  const query = String(req.query.search || '').toLowerCase();
  const data = destinations.filter(item => `${item.name} ${item.location}`.toLowerCase().includes(query));
  res.json({ success: true, count: data.length, data });
});
app.get('/api/destinations/:id', (req, res) => {
  const item = destinations.find(place => place.id === Number(req.params.id));
  if (!item) return res.status(404).json({ success: false, message: 'Destination not found' });
  res.json({ success: true, data: item });
});
app.post('/api/destinations', (req, res) => {
  const { name, location, estimatedBudget } = req.body;
  if (!name || !location || !Number.isFinite(Number(estimatedBudget))) {
    return res.status(400).json({ success: false, message: 'name, location, and a numeric estimatedBudget are required' });
  }
  const item = { id: Date.now(), name: name.trim(), location: location.trim(), estimatedBudget: Number(estimatedBudget) };
  destinations.push(item);
  res.status(201).json({ success: true, data: item });
});
app.delete('/api/destinations/:id', (req, res) => {
  const before = destinations.length;
  destinations = destinations.filter(item => item.id !== Number(req.params.id));
  if (before === destinations.length) return res.status(404).json({ success: false, message: 'Destination not found' });
  res.json({ success: true, message: 'Destination deleted' });
});
app.listen(port, () => console.log(`Experiment 2 API listening on http://localhost:${port}`));
