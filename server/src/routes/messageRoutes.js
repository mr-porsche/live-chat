import express from 'express';
import { protect } from '../middlewares/auth.js';
import { getMessages, getUsers, markMsgAsSeen, sendMsg } from '../controllers/messageController.js';

const messageRouter = express.Router();

messageRouter.get('/users', protect, getUsers);
messageRouter.get('/:id', protect, getMessages);
messageRouter.put('/mark/:id', protect, markMsgAsSeen);
messageRouter.post('/send/:id', protect, sendMsg);

export default messageRouter;
