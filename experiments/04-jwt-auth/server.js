require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('./models/User');

const app = express();
app.use(cors());
app.use(express.json());
const signToken = user => jwt.sign({ sub: user._id.toString() }, process.env.JWT_SECRET, { expiresIn: '1h' });
const safeUser = user => ({ id: user._id, name: user.name, email: user.email });

app.post('/api/auth/register', async (req, res) => {
  try {
    const name = String(req.body.name || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || password.length < 8) {
      return res.status(400).json({ message: 'Enter a name, valid email, and password (8 characters minimum).' });
    }
    if (await User.exists({ email })) return res.status(409).json({ message: 'Email is already registered.' });
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 12) });
    return res.status(201).json({ token: signToken(user), user: safeUser(user) });
  } catch (error) { return res.status(500).json({ message: 'Registration failed.' }); }
});
app.post('/api/auth/login', async (req, res) => {
  try {
    const user = await User.findOne({ email: String(req.body.email || '').trim().toLowerCase() }).select('+password');
    if (!user || !(await bcrypt.compare(String(req.body.password || ''), user.password))) {
      return res.status(401).json({ message: 'Email or password is incorrect.' });
    }
    return res.json({ token: signToken(user), user: safeUser(user) });
  } catch (error) { return res.status(500).json({ message: 'Login failed.' }); }
});
async function requireAuth(req, res, next) {
  try {
    const [scheme, token] = String(req.headers.authorization || '').split(' ');
    if (scheme !== 'Bearer' || !token) return res.status(401).json({ message: 'Bearer token required.' });
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(payload.sub).select('name email');
    if (!req.user) return res.status(401).json({ message: 'User no longer exists.' });
    return next();
  } catch (error) { return res.status(401).json({ message: 'Invalid or expired token.' }); }
}
app.get('/api/auth/me', requireAuth, (req, res) => res.json({ user: safeUser(req.user) }));

async function start() {
  if (!process.env.MONGO_URI || !process.env.JWT_SECRET) throw new Error('Set MONGO_URI and JWT_SECRET in .env');
  await mongoose.connect(process.env.MONGO_URI);
  const port = process.env.PORT || 5103;
  app.listen(port, () => console.log(`Experiment 4 API listening on port ${port}`));
}
start().catch(error => { console.error('Could not start authentication experiment:', error.message); process.exit(1); });
