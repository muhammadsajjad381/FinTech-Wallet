import pool from './config/db.js';

const fixSchema = async () => {
  try {
    console.log('Fixing schema...');
    
    // Fix transactions table
    await pool.query(`
      ALTER TABLE transactions 
      ADD COLUMN IF NOT EXISTS type VARCHAR(20),
      ADD COLUMN IF NOT EXISTS description TEXT;
    `);

    // Rename notes to description if it exists
    try {
      await pool.query('ALTER TABLE transactions RENAME COLUMN notes TO description');
    } catch (e) {
      // notes might already be gone or description might already exist
    }

    // Add user_id if sender_id/receiver_id exists but not user_id
    await pool.query(`
      ALTER TABLE transactions 
      ADD COLUMN IF NOT EXISTS user_id INTEGER REFERENCES users(id) ON DELETE CASCADE;
    `);

    // Clean up old columns if they exist and we don't need them for basic transactions
    // Actually, keep them for future P2P functionality.
    
    console.log('Schema fixed successfully!');
    process.exit(0);
  } catch (err) {
    console.error('FAILED TO FIX SCHEMA:', err);
    process.exit(1);
  }
};

fixSchema();
