import pool from '../db/connectdb.js';

async function getTopUsers(n) {
    const [rows] = await pool.query('SELECT * FROM users ORDER BY score DESC LIMIT ?', [n]);
    return rows;
}

async function getSurroundingUsers(userId) {
    const [userRows] = await pool.query('SELECT score FROM users WHERE id = ?', [userId]);
    if (userRows.length === 0) {
        const err = new Error('User not found');
        err.code = 'NOT_FOUND';
        throw err;
    }

    const userScore = userRows[0].score;
    const [rankRows] = await pool.query('SELECT COUNT(*) AS `rank` FROM users WHERE score > ?', [userScore]);
    const rank = rankRows[0].rank + 1;

    const [rows] = await pool.query(`
    (
      SELECT * FROM users WHERE score > ? ORDER BY score ASC LIMIT 5
    )
    UNION ALL
    (
      SELECT * FROM users WHERE score < ? ORDER BY score DESC LIMIT 5
    )
    ORDER BY score DESC
  `, [userScore, userScore]);

    return { rank, users: rows };
}

async function addUser(name, image) {
    const [result] = await pool.query(
        'INSERT INTO users (name, image, score) VALUES (?, ?, 0)',
        [name, image]
    );
    return { id: result.insertId, name, image, score: 0 };
}

async function updateUserScore(userId, newScore) {
    const [result] = await pool.query('UPDATE users SET score = ? WHERE id = ?', [newScore, userId]);
    if (result.affectedRows === 0) {
        const err = new Error('User not found');
        err.code = 'NOT_FOUND';
        throw err;
    }
    return { userId, newScore };
}

async function getLowestUsers(n) {
    const [rows] = await pool.query('SELECT * FROM users ORDER BY score ASC LIMIT ?', [n]);
    return rows;
}

export default {
    getTopUsers,
    getSurroundingUsers,
    getLowestUsers,
    addUser,
    updateUserScore
};
