import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.AUTH_JWT_SECRET;
// const JWT_EXPIRES_IN = process.env.AUTH_JWT_EXPIRES_IN;

export const generateToken = (userId) => {
  // const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
  const token = jwt.sign({ userId }, JWT_SECRET);
  return token;
};
