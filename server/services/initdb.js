import pool from './connectdb.js';

async function initDB() {
    try {
        const connection = await pool.getConnection();
        await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        image VARCHAR(255),
        score INT DEFAULT 0,
        INDEX idx_score (score)
      );
    `);
            // Insert sample data
        await connection.query(`
  INSERT INTO users (name, image, score)
  VALUES
    ('Alice', 'https://i.pravatar.cc/150?img=1', 1200),
    ('Bob', 'https://i.pravatar.cc/150?img=12', 900),
    ('Charlie', 'https://i.pravatar.cc/150?img=13', 800),
    ('Diana', 'https://i.pravatar.cc/150?img=5', 1500)
  ON DUPLICATE KEY UPDATE score = VALUES(score);
`);

        console.log('Database initialized with sample data and score index');
        connection.release();
    } catch (err) {
        console.error('Error initializing database:', err);
    } finally {
        process.exit();
    }
}

initDB();
