const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
  name:     { type: String, required: true },
  brand:    { type: String, required: true },
  price:    { type: Number, required: true },
  oldPrice: { type: Number, default: null },
  emoji:    { type: String, default: '🧴' },
  category: { type: String, enum: ['skincare','makeup','hygiene','men','baby'], required: true },
  badge:    { type: String, default: null },
  stock:    { type: Number, default: 100 },
  active:   { type: Boolean, default: true },
}, { timestamps: true });
module.exports = mongoose.model('Product', productSchema);
