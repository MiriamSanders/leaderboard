import pool from '../services/connectdb.js';

// create a get n users from the database based on their ranking
export const getTopUsers = async (n) => {
    try {
        const [rows] = await pool.query('SELECT * FROM users ORDER BY score DESC LIMIT ?', [n]);
        return rows;
    } catch (error) {
        console.error('Error fetching top users:', error);
        throw error;
    }
};

// get 5 up and 5 down from a specific user
export const getSurroundingUsers = async (userId) => {
    try {
        // Get current user's score
        const [userRows] = await pool.query('SELECT score FROM users WHERE id = ?', [userId]);
        if (userRows.length === 0) {
            const err = new Error('User not found');
            err.code = 'NOT_FOUND';
            throw err;
        }
        const userScore = userRows[0].score;

        // Calculate current user's rank (assuming higher score = better rank)
        const [rankRows] = await pool.query('SELECT COUNT(*) AS `rank` FROM users WHERE score > ?', [userScore]);
        const rank = rankRows[0].rank + 1;
        console.log(rankRows);
        // Get 5 users above and 5 below, plus current user
        const [rows] = await pool.query(`
            (
                SELECT * FROM users WHERE score > ? ORDER BY score ASC LIMIT 5
            )
            UNION ALL
            (
                SELECT * FROM users WHERE id = ?
            )
            UNION ALL
            (
                SELECT * FROM users WHERE score < ? ORDER BY score DESC LIMIT 5
            )
            ORDER BY score DESC
        `, [userScore, userId, userScore]);

        return {
            rank,              // Current user's rank
            users: rows        // Surrounding users, including self
        };
    } catch (error) {
        console.error('Error fetching surrounding users:', error);
        throw error;
    }
};


// add a new user to the database
export const addUser = async (name, image) => {
    try {
        const [result] = await pool.query('INSERT INTO users (name, image, score) VALUES (?, ?, 0)', [name, image]);
        return { id: result.insertId, name, image, score: 0 };
    } catch (error) {
        console.error('Error adding user:', error);
        throw error;
    }
};

// update a user's score
export const updateUserScore = async (userId, newScore) => {
    try {
        const [result] = await pool.query('UPDATE users SET score = ? WHERE id = ?', [newScore, userId]);
        if (result.affectedRows === 0) {
            const err = new Error('User not found');
            err.code = 'NOT_FOUND';
            throw err;
        }
        return { userId, newScore };
    } catch (error) {
        console.error('Error updating user score:', error);
        throw error;
    }
};

//three last place players
export const getLowestUsers = async (n) => {
    try {
        const [rows] = await pool.query('SELECT * FROM users ORDER BY score ASC LIMIT ?', [n]);
        return rows;
    } catch (error) {
        console.error('Error fetching lowest users:', error);
        throw error;
    }       
};
