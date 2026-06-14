import pool from './config/db.js';

const addCategoryColumn = async () => {
  try {
    console.log('Adding category column...');
    await pool.query(`
      ALTER TABLE transactions 
      ADD COLUMN IF NOT EXISTS category VARCHAR(50) DEFAULT 'General';
    `);
    console.log('Category column added!');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

addCategoryColumn();
