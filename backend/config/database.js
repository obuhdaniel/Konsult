const { Pool } = require('pg');


const pool = new Pool({
  host: 'DB_HOST',
  port: '5432',
  database: 'DB_NAME',
  user: 'novus',
  password: 'DB_PASSWORD',
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
  ssl: {
    require: true,           
    rejectUnauthorized: false 
  }
  
});

pool.on('connect', () => {
  console.log('Connected to PostgreSQL database');
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});

module.exports = pool;