import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import walletRoutes from './routes/walletRoutes.js';
import { authenticate } from './middleware/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // JSON parsing handler

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/wallet', authenticate, walletRoutes);

// Base Test Route
app.get('/', (req, res) => {
  res.send('🚀 PERN Fintech API Engine is Active smoothly!');
});

// Database Test Endpoint
app.get('/api/test-db', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW();');
    res.json({ success: true, message: "Database link is rock-solid!", time: result.rows[0] });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, error: "Database connection failed!" });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`📡 Server spinning live on port: ${PORT}`);
});