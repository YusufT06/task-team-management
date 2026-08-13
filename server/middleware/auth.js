import jwt from 'jsonwebtoken';
import { userStore } from '../store.js';

export const protect = async (req, res, next) => {
  try {
    const header = req.headers.authorization;
    const token = header?.startsWith('Bearer ') ? header.split(' ')[1] : null;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized — no token provided',
      });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized — invalid or expired token',
      });
    }

    const user = userStore.findById(decoded.id);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized — user not found',
      });
    }

    req.user = user;
    next();
  } catch {
    res.status(500).json({
      success: false,
      message: 'Server error during authentication',
    });
  }
};

export const generateToken = (userId, rememberMe = false) => {
  const expiresIn = rememberMe ? '30d' : process.env.JWT_EXPIRES_IN || '7d';
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn });
};
