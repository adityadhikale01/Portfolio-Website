import jwt from 'jsonwebtoken';
import AdminUser from '../models/AdminUser.js';
import { inMemoryStore } from '../utils/inMemoryStore.js';
import { getDbStatus } from '../config/db.js';

export const protectAdmin = async (req, res, next) => {
  try {
    let token = null;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies && req.cookies.admin_token) {
      token = req.cookies.admin_token;
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required. No token provided.'
      });
    }

    const secret = process.env.JWT_SECRET || 'dev_jwt_secret_key_portfolio_2026_secure';
    let decoded;

    try {
      decoded = jwt.verify(token, secret);
    } catch (err) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired session token. Please log in again.'
      });
    }

    const dbStatus = getDbStatus();

    if (dbStatus.connected) {
      const user = await AdminUser.findById(decoded.id).select('-passwordHash');
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Admin account no longer exists.'
        });
      }
      req.admin = user;
    } else {
      const user = await inMemoryStore.findAdminById(decoded.id);
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Admin account not found in active session.'
        });
      }
      req.admin = { id: user._id, email: user.email, username: user.username, role: user.role };
    }

    next();
  } catch (error) {
    console.error('[Auth Middleware Error]:', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error during authentication.'
    });
  }
};
