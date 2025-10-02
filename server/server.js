import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import http from 'http';
import { Server } from 'socket.io';

import connectDB from './src/config/db.js';
import userRouter from './src/routes/userRoutes.js';
import messageRouter from './src/routes/messageRoutes.js';

/* _______________ EXPRESS & HTTP Server _______________ */

const app = express();
const server = http.createServer(app);

// socket IO
export const io = new Server(server, {
  cors: { origin: '*' },
});

// store online users
export const userSocketMap = {}; // {userId: socketId}

// socket connection handler
io.on('connection', (socket) => {
  const userId = socket.handshake.query.userId;
  console.log('User Connected', userId);

  if (userId) userSocketMap[userId] = socket.id;

  io.emit('getOnlineUsers', Object.keys(userSocketMap));

  socket.on('disconnect', () => {
    console.log('User Disconnected', userId);
    delete userSocketMap[userId];
    io.emit('getOnlineUsers', Object.keys(userSocketMap));
  });
});

{
  /* _______________ MIDDLEWARES _______________ */
}
app.use(express.json({ limit: '20mb' }));
app.use(cors());

app.use('/api/status', (req, res) => res.send('Server is running...'));
app.use('/api/auth', userRouter);
app.use('/api/messages', messageRouter);

/* _______________ CONNECTING TO THE MONGODB _______________ */
await connectDB();

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// import express from 'express';
// import dotenv from 'dotenv';
// import cors from 'cors';
// import http from 'http';
// import { Server } from 'socket.io';

// import connectDB from './src/lib/db.js';
// import userRouter from './src/routes/userRoutes.js';
// import messageRouter from './src/routes/messageRoutes.js';

// dotenv.config();
// {
//   /* _______________ EXPRESS & HTTP Server _______________ */
// }
// const app = express();
// const server = http.createServer(app);

// // socket IO
// export const io = new Server(server, {
//   cors: { origin: '*' },
// });

// // store online users
// export const userSocketMap = {};

// // socket connection handler
// io.on('connection', (socket) => {
//   const userId = socket.handshake.query.userId;
//   console.log('User Connected', userId);

//   if (userId) userSocketMap[userId] = socket.id;

//   io.emit('getOnlineUsers', Object.keys(userSocketMap));

//   socket.on('disconnect', () => {
//     console.log('User Disconnected', userId);
//     delete userSocketMap[userId];
//     io.emit('getOnlineUsers', Object.keys(userSocketMap));
//   });
// });

// {
//   /* _______________ MIDDLEWARES _______________ */
// }
// app.use(express.json({ limit: '4mb' }));
// app.use(cors());

// app.use('/api/status', (req, res) => res.send('Server is running...'));
// app.use('/api/auth', userRouter);
// app.use('/api/messages', messageRouter);

// /* _______________ CONNECTING TO THE MONGODB _______________ */
// await connectDB();

// const PORT = process.env.PORT || 5000;
// server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
