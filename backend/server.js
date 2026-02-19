require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const path = require('path');
const connectDB = require('./config/db');
const { connectRedis } = require('./config/redis');

const app = express();

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000', 'http://127.0.0.1:5173'],
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/faculty', require('./routes/faculty'));
app.use('/api/student', require('./routes/student'));
app.use('/api/ai', require('./routes/ai'));
app.use('/api/notifications', require('./routes/notifications'));
app.use('/api/analytics', require('./routes/analytics'));

app.get('/api/health', (req, res) => res.json({ status: 'ok', time: new Date().toISOString() }));

app.use((err, req, res, _next) => {
  console.error('Server error:', err.message);
  res.status(err.status || 500).json({ message: err.message || 'Server Error' });
});

const seedAdmin = async () => {
  try {
    const User = require('./models/User');
    const existing = await User.findOne({ role: 'admin' });
    if (!existing) {
      await User.create({
        name: 'Saketh Ram Reddy',
        email: 'admin@pms.com',
        password: 'admin123',
        role: 'admin',
        department: 'Administration',
      });
      console.log('Default admin created: admin@pms.com / admin123');
    }
  } catch (err) {
    console.error('Auto-seed error:', err.message);
  }
};

const start = async () => {
  await connectDB();
  connectRedis();
  await seedAdmin();

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`\n  Server running on http://localhost:${PORT}`);
    console.log(`  Frontend expected at http://localhost:5173`);
    console.log(`  Admin login: admin@pms.com / admin123\n`);
  });
};

start();
