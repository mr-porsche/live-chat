import { io, userSocketMap } from '../../server.js';
import Message from '../models/Message.js';
import User from '../models/User.js';
import cloudinary from '../config/cloudinary.js';

// ==============================
// GET /api/auth/signup  - A New User Registration
// ==============================
export const getUsers = async (req, res) => {
  try {
    const userId = req.user._id;
    const filteredUsers = await User.find({ _id: { $ne: userId } }).select('-password');

    // Counting unseen messages
    const unseenMsgs = {};
    const promises = filteredUsers.map(async (user) => {
      const messages = await Message.find({ senderId: user._id, receiverId: userId, seen: false });
      if (messages.length > 0) {
        unseenMsgs[user._id] = messages.length;
      }
    });

    await Promise.all(promises);
    res.json({ success: true, users: filteredUsers, unseenMsgs });
  } catch (err) {
    console.log(err.message);
    res.json({ success: false, message: err.message });
  }
};

// ==============================
// GET /api/auth/signup  - A New User Registration
// ==============================
export const getMessages = async (req, res) => {
  try {
    const { id: selectedUserId } = req.params;
    const myId = req.user._id;

    const messages = await Message.find({
      $or: [
        { senderId: myId, receiverId: selectedUserId },
        { senderId: selectedUserId, receiverId: myId },
      ],
    });

    await Message.updateMany({ senderId: selectedUserId, receiverId: myId }, { seen: true });

    res.json({ success: true, messages });
  } catch (err) {
    console.log(err.message);
    res.json({ success: false, message: err.message });
  }
};

// API - Marking message as seen
export const markMsgAsSeen = async (req, res) => {
  try {
    const { id: messageId } = req.params;
    await Message.findByIdAndUpdate(messageId, { seen: true });
    res.json({ success: true, message: 'Message marked as seen' });
  } catch (err) {
    console.log(err.message);
    res.json({ success: false, message: err.message });
  }
};

// Sending message API
export const sendMsg = async (req, res) => {
  try {
    const { text, image } = req.body;
    const receiverId = req.params.id;
    const senderId = req.user._id;

    let imageUrl;
    if (image) {
      const uploadRes = await cloudinary.uploader.upload(image);
      imageUrl = uploadRes.secure_url;
    }

    const newMsg = new Message({
      senderId,
      receiverId,
      text,
      image: imageUrl,
    });

    await newMsg.save();

    // Emit new msgs to the receiver's socket
    const receiverSocketId = userSocketMap[receiverId];
    if (receiverSocketId) {
      io.to(receiverSocketId).emit('newMsg', newMsg);
    }

    res.json({ success: true, message: newMsg });
  } catch (err) {
    console.log(err.message);
    res.json({ success: false, message: err.message });
  }
};
