require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

// اتصال به دیتابیس
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// روت‌ها
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/test', require('./routes/testRoutes'));
app.use('/api/services', require('./routes/serviceRoutes'));
app.use('/api/bookings', require('./routes/bookingRoutes'));
app.use('/api/reviews', require('./routes/reviewRoutes'));
app.use('/api/users', require('./routes/userRoutes'));


// تست ساده
app.get('/', (req, res) => {
  res.json({ message: '🚀 بک‌اند فعال است', status: 'connected' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});