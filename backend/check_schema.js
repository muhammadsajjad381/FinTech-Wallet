import pool from './config/db.js';

const checkSchema = async () => {
  try {
    const wallets = await pool.query("SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'wallets'");
    console.log('Wallets Columns:', wallets.rows);
    const transactions = await pool.query("SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'transactions'");
    console.log('Transactions Columns:', transactions.rows);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

checkSchema();
