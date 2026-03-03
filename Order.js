const mongoose = require('mongoose');
const orderSchema = new mongoose.Schema({
  orderId:       { type: String, unique: true },
  customerName:  { type: String, required: true },
  phone:         { type: String, required: true },
  address:       { type: String, required: true },
  note:          { type: String, default: '' },
  items:         [{ productId: String, name: String, emoji: String, price: Number, qty: Number }],
  total:         { type: Number, required: true },
  paymentMethod: { type: String, enum: ['card','cash','online'], default: 'card' },
  paymentStatus: { type: String, enum: ['pending','paid','failed'], default: 'paid' },
  status: {
    type: String,
    enum: ['received','payment_confirmed','preparing','on_the_way','delivered','cancelled'],
    default: 'received'
  },
  deliveryMinutes: { type: Number, default: 35 },
}, { timestamps: true });

orderSchema.pre('save', function(next) {
  if (!this.orderId) {
    this.orderId = 'KZ-' + new Date().getFullYear() + '-' + String(Math.floor(Math.random()*90000)+10000);
  }
  next();
});
module.exports = mongoose.model('Order', orderSchema);
