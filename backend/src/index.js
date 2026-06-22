require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const todoRoutes = require('./routes/todoRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');

const app = express();

connectDB().then(() => {
  app.use(cors({
    origin: process.env.FRONTEND_URL, 
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }));

  app.use(express.json());

  app.use('/api/auth', authRoutes);
  app.use('/api/todos', todoRoutes);
  app.use('/api/analytics', analyticsRoutes);

  app.get('/', (req, res) => {
    res.json({
      status: 'ok',
      database: 'mongodb',
      timestamp: new Date()
    });
  });

  app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong on the server' });
  });

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log('\x1b[36m%s\x1b[0m', `🚀 Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  });
});
