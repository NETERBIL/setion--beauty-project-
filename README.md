# 🌸 Kızılay Beauty — Full Stack App

## 🚀 VS Code'da Çalıştırma

### Gereksinimler
- [Node.js v18+](https://nodejs.org) kurulu olmalı

### Terminal 1 — Backend
```bash
cd backend
npm install
npm run dev
```
✅ Çalışıyor: http://localhost:5000

### Terminal 2 — Frontend
```bash
cd frontend
npm install
npm run dev
```
✅ Çalışıyor: http://localhost:5173

---

## 📁 Proje Yapısı
```
kizilay-beauty/
├── frontend/src/
│   ├── pages/        → Home, Shop, Checkout, OrderTracking, Contact, Admin
│   ├── components/   → Navbar, CartDrawer, ProductCard, Cursor, Ticker
│   └── context/      → CartContext
├── backend/
│   ├── routes/       → products, orders, auth
│   ├── models/       → Product, Order, User
│   └── server.js
└── README.md
```

## 🔑 Admin Login
- Email: admin@kizilay.com
- Password: admin123
- URL: http://localhost:5173/admin
