require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Destination = require('./models/Destination');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/destinations', async (req, res) => {
  try {
    const filter = req.query.search ? { $or: [
      { name: { $regex: req.query.search, $options: 'i' } },
      { location: { $regex: req.query.search, $options: 'i' } },
    ] } : {};
    res.json({ success: true, data: await Destination.find(filter).sort({ name: 1 }) });
  } catch (error) { res.status(500).json({ success: false, message: error.message }); }
});
app.post('/api/destinations', async (req, res) => {
  try {
    const destination = await Destination.create(req.body);
    res.status(201).json({ success: true, data: destination });
  } catch (error) { res.status(400).json({ success: false, message: error.message }); }
});
app.put('/api/destinations/:id', async (req, res) => {
  try {
    const destination = await Destination.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!destination) return res.status(404).json({ success: false, message: 'Destination not found' });
    res.json({ success: true, data: destination });
  } catch (error) { res.status(400).json({ success: false, message: error.message }); }
});
app.delete('/api/destinations/:id', async (req, res) => {
  try {
    const destination = await Destination.findByIdAndDelete(req.params.id);
    if (!destination) return res.status(404).json({ success: false, message: 'Destination not found' });
    res.json({ success: true, message: 'Destination deleted' });
  } catch (error) { res.status(400).json({ success: false, message: error.message }); }
});

async function start() {
  if (!process.env.MONGO_URI) throw new Error('Set MONGO_URI in your .env file');
  await require('mongoose').connect(process.env.MONGO_URI);
  const port = process.env.PORT || 5102;
  app.listen(port, () => console.log(`Experiment 3 API listening on port ${port}`));
}
start().catch(error => { console.error('Could not start MongoDB experiment:', error.message); process.exit(1); });
