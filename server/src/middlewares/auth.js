import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
  try {
    // Accepting both `Authorization: Bearer <token>` and custom `token` header
    const authHeader = req.headers.authorization || req.headers.token;
    if (!authHeader) {
      return res.status(401).json({ success: false, message: 'No token provided' });
    }

    // Extracting token from header
    const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : authHeader;

    // Verifying token
    const decoded = jwt.verify(token, process.env.AUTH_JWT_SECRET);

    // Fetching USER without Password
    const user = await User.findById(decoded.userId).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Attaching user to request object
    req.user = user;
    next();
  } catch (err) {
    console.log(err.message);
    res
      .status(401)
      .json({ success: false, message: `Not authorized, token failed ${err.message}` });
  }
};
