import userService from '../services/userService.js';

export const getTopUsersController = async (req, res) => {
  const n = parseInt(req.params.n, 10);
  if (isNaN(n) || n <= 0) {
    return res.status(400).json({ error: 'Invalid number of users requested' });
  }
  try {
    const users = await userService.getTopUsers(n);
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getSurroundingUsersController = async (req, res) => {
  const userId = parseInt(req.params.userId, 10);
  if (isNaN(userId) || userId <= 0) {
    return res.status(400).json({ error: 'Invalid user ID' });
  }
  try {
    const users = await userService.getSurroundingUsers(userId);
    res.json(users);
  } catch (error) {
    if (error.code === 'NOT_FOUND') {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const getLowestUsersController = async (req, res) => {
  const n = parseInt(req.params.n, 10);
  if (isNaN(n) || n <= 0) {
    return res.status(400).json({ error: 'Invalid number of users requested' });
  }
  try {
    const users = await userService.getLowestUsers(n);
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const addUserController = async (req, res) => {
  const { name, image } = req.body;
  if (!name || typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ error: 'Name is required and must be a non-empty string' });
  }
  try {
    const newUser = await userService.addUser(name.trim(), image || null);
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const updateUserScoreController = async (req, res) => {
  const userId = parseInt(req.params.userId, 10);
  const { newScore } = req.body;

  if (isNaN(userId) || userId <= 0) {
    return res.status(400).json({ error: 'Invalid user ID' });
  }

  const score = parseInt(newScore, 10);
  if (isNaN(score)) {
    return res.status(400).json({ error: 'New score must be a valid number' });
  }

  try {
    const updatedUser = await userService.updateUserScore(userId, score);
    res.json(updatedUser);
  } catch (error) {
    if (error.code === 'NOT_FOUND') {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
