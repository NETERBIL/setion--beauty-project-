const express = require('express');
const router  = express.Router();

const memOrders = [];
let counter = 1000;
let useDB = false;
let Order;
try { Order = require('../models/Order'); useDB = true; } catch(e){}

function genId() {
  return 'KZ-' + new Date().getFullYear() + '-' + String(++counter);
}

router.post('/', async (req, res) => {
  try {
    const { customerName, phone, address, items, total, paymentMethod, note } = req.body;
    if (!customerName || !phone || !address) return res.status(400).json({ success:false, message:'Eksik bilgi' });
    if (!useDB) {
      const o = { _id: String(counter), orderId: genId(), customerName, phone, address, items, total,
                  paymentMethod: paymentMethod||'card', note: note||'', status:'received',
                  paymentStatus:'paid', deliveryMinutes:35, createdAt: new Date().toISOString() };
      memOrders.unshift(o);
      return res.status(201).json({ success:true, data: o });
    }
    const o = await Order.create(req.body);
    res.status(201).json({ success:true, data: o });
  } catch(e) { res.status(500).json({ success:false, message: e.message }); }
});

router.get('/', async (req, res) => {
  try {
    if (!useDB) return res.json({ success:true, data: memOrders });
    res.json({ success:true, data: await Order.find().sort({ createdAt:-1 }) });
  } catch(e) { res.status(500).json({ success:false, message: e.message }); }
});

router.get('/:id', async (req, res) => {
  try {
    if (!useDB) {
      const o = memOrders.find(o => o._id===req.params.id || o.orderId===req.params.id);
      return o ? res.json({success:true,data:o}) : res.status(404).json({success:false});
    }
    const o = await Order.findById(req.params.id);
    if (!o) return res.status(404).json({success:false});
    res.json({success:true,data:o});
  } catch(e) { res.status(500).json({ success:false, message: e.message }); }
});

router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    if (!useDB) {
      const o = memOrders.find(o => o._id===req.params.id || o.orderId===req.params.id);
      if (o) o.status = status;
      return res.json({ success:true, data: o });
    }
    const o = await Order.findByIdAndUpdate(req.params.id, {status}, {new:true});
    res.json({success:true,data:o});
  } catch(e) { res.status(500).json({ success:false, message: e.message }); }
});

module.exports = router;
