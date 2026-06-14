import pool from './config/db.js';

const checkDb = async () => {
  try {
    const users = await pool.query('SELECT * FROM users');
    console.log('Users:', users.rows);
    const wallets = await pool.query('SELECT * FROM wallets');
    console.log('Wallets:', wallets.rows);
    const transactions = await pool.query('SELECT * FROM transactions');
    console.log('Transactions:', transactions.rows);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

checkDb();
