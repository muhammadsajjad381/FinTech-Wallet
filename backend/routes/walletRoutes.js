import express from 'express';
import { getBalance, addTransaction, getHistory } from '../controllers/walletController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// @route   GET /api/wallet/balance
router.get('/balance', getBalance);

// @route   POST /api/wallet/transaction
router.post('/transaction', addTransaction);

// @route   GET /api/wallet/history
router.get('/history', getHistory);

export default router;
