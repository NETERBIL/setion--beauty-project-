const express  = require('express');
const cors     = require('cors');
const dotenv   = require('dotenv');
const mongoose = require('mongoose');

dotenv.config();
const app = express();

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(() => console.log('⚠️  MongoDB unavailable — running in demo mode'));

app.use('/api/products', require('./routes/products'));
app.use('/api/orders',   require('./routes/orders'));
app.use('/api/auth',     require('./routes/auth'));

app.get('/api/health', (_, res) => res.json({ status: 'OK', message: '🌸 Kızılay Beauty API Running' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n  🌸 Backend running → http://localhost:${PORT}/api\n`);
});
