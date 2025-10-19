import 'dotenv/config'; 
import mysql from 'mysql2/promise';
import { env } from 'node:process';

const pool = mysql.createPool({
  host: env.DB_HOST || 'localhost',
  user: env.DB_USER || 'root',
  password: env.DB_PASS || '',
  database: env.DB_NAME || 'leaderboard',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export default pool;