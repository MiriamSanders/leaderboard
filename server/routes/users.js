import express from 'express';
import {
  getTopUsersController,
  getSurroundingUsersController,
  getLowestUsersController,
  addUserController,
  updateUserScoreController
} from '../controllers/userController.js';

const router = express.Router();

router.get('/top/:n', getTopUsersController);
router.get('/surrounding/:userId', getSurroundingUsersController);
router.get('/lowest/:n', getLowestUsersController);
router.post('/add', addUserController);
router.put('/update-score/:userId', updateUserScoreController);

export default router;

