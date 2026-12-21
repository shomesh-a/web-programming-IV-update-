const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  location: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  image: { type: String, default: '' },
  estimatedBudget: { type: Number, required: true, min: 0 },
  category: { type: String, default: 'Nature' },
}, { timestamps: true });

module.exports = mongoose.models.Destination || mongoose.model('Destination', destinationSchema);
