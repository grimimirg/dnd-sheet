require('dotenv').config();

const isDevelopment = process.env.NODE_ENV === 'development';

let db;

if (isDevelopment) {
  // SQLite for development
  const sqlite3 = require('sqlite3').verbose();
  const path = require('path');
  const dbPath = process.env.DB_PATH || './database.sqlite';
  
  db = new sqlite3.Database(path.resolve(__dirname, '../../', dbPath), (err) => {
    if (err) {
      console.error('Error opening SQLite database:', err.message);
    } else {
      console.log('Connected to SQLite database');
    }
  });
  
  // Save original methods before promisifying
  const originalAll = db.all.bind(db);
  const originalGet = db.get.bind(db);
  const originalRun = db.run.bind(db);
  
  // Promisify SQLite methods
  db.all = (sql, params = []) => {
    return new Promise((resolve, reject) => {
      originalAll(sql, params, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  };
  
  db.get = (sql, params = []) => {
    return new Promise((resolve, reject) => {
      originalGet(sql, params, (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  };
  
  db.run = (sql, params = []) => {
    return new Promise((resolve, reject) => {
      originalRun(sql, params, function(err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, changes: this.changes });
      });
    });
  };
  
} else {
  // PostgreSQL for production
  const { Pool } = require('pg');
  
  db = new Pool({
    host: process.env.PG_HOST,
    port: process.env.PG_PORT,
    database: process.env.PG_DATABASE,
    user: process.env.PG_USER,
    password: process.env.PG_PASSWORD,
  });
  
  db.connect()
    .then(() => console.log('Connected to PostgreSQL database'))
    .catch(err => console.error('Error connecting to PostgreSQL:', err.message));
  
  // Adapt PostgreSQL API to match SQLite
  db.all = async (sql, params = []) => {
    const result = await db.query(sql, params);
    return result.rows;
  };
  
  db.get = async (sql, params = []) => {
    const result = await db.query(sql, params);
    return result.rows[0];
  };
  
  db.run = async (sql, params = []) => {
    const result = await db.query(sql, params);
    return { id: result.rows[0]?.id, changes: result.rowCount };
  };
}

module.exports = db;
