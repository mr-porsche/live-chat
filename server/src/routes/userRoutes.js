import express from 'express';
import { checkAuth, login, signUp, updateProfile } from '../controllers/userController.js';
import { protect } from '../middlewares/auth.js';

const userRouter = express.Router();

userRouter.post('/signup', signUp);
userRouter.post('/login', login);
userRouter.put('/update-profile', protect, updateProfile);
userRouter.get('/check', protect, checkAuth);

export default userRouter;
