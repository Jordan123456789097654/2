require('dotenv').config({ path: __dirname + '/.env' });
const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
const dbPath = path.join(__dirname, 'init-db.sql');
const sql = fs.readFileSync(dbPath, 'utf8');
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
pool.query(sql).then(() => {
  console.log('Database tables created successfully');
  process.exit(0);
}).catch(err => {
  console.error('Error initializing database:', err);
  process.exit(1);
});
