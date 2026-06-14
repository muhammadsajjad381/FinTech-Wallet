import pool from '../config/db.js';
import { authenticate } from '../middleware/auth.js'; // not needed here but for reference

// Get wallet balance for authenticated user
export const getBalance = async (req, res) => {
  const userId = req.user.id;
  try {
    const result = await pool.query('SELECT balance FROM wallets WHERE user_id = $1', [userId]);
    const balance = result.rows[0] ? result.rows[0].balance : 0;
    res.json({ success: true, balance });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to fetch balance' });
  }
};

// Add a transaction (deposit or withdrawal)
export const addTransaction = async (req, res) => {
  const userId = req.user.id;
  const { amount, type, description, category } = req.body; // type: 'deposit' | 'withdraw'
  
  console.log("Adding Transaction Request:", { userId, amount, type, description, category });

  if (!amount || !type) {
    return res.status(400).json({ success: false, message: 'Amount and type required' });
  }

  try {
    await pool.query('BEGIN');
    
    // Insert transaction record
    await pool.query(
      'INSERT INTO transactions (user_id, amount, type, description, category) VALUES ($1, $2, $3, $4, $5)',
      [userId, amount, type, description, category || 'General']
    );
    
    // Update wallet balance
    const sign = type === 'deposit' ? '+' : '-';
    // Use Number() to ensure it's treated as a numeric type in JS before passing to query
    await pool.query(
      `UPDATE wallets SET balance = balance ${sign} $1 WHERE user_id = $2`,
      [Number(amount), userId]
    );

    await pool.query('COMMIT');
    res.json({ success: true, message: 'Transaction recorded' });
  } catch (err) {
    await pool.query('ROLLBACK');
    console.error("TRANSACTION ERROR:", err);
    res.status(500).json({ success: false, message: err.message || 'Transaction failed' });
  }
};

// Get transaction history for authenticated user
export const getHistory = async (req, res) => {
  const userId = req.user.id;
  try {
    const result = await pool.query(
      'SELECT id, amount, type, description, category, created_at FROM transactions WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    res.json({ success: true, history: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Failed to fetch history' });
  }
};
