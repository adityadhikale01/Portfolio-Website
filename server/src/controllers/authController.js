import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import AdminUser from '../models/AdminUser.js';
import { inMemoryStore } from '../utils/inMemoryStore.js';
import { getDbStatus } from '../config/db.js';

const generateToken = (id) => {
  const secret = process.env.JWT_SECRET || 'dev_jwt_secret_key_portfolio_2026_secure';
  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';
  return jwt.sign({ id }, secret, { expiresIn });
};

export const adminLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both email and password.'
      });
    }

    const dbStatus = getDbStatus();
    let admin = null;
    let isMatch = false;

    if (dbStatus.connected) {
      admin = await AdminUser.findOne({ email: email.toLowerCase() });
      if (admin) {
        isMatch = await admin.comparePassword(password);
      }
    } else {
      admin = await inMemoryStore.findAdminByEmail(email);
      if (admin) {
        isMatch = await bcrypt.compare(password, admin.passwordHash);
      }
    }

    if (!admin || !isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials. Access denied.'
      });
    }

    const token = generateToken(admin._id);

    return res.status(200).json({
      success: true,
      message: 'Authentication successful.',
      token,
      admin: {
        id: admin._id,
        email: admin.email,
        username: admin.username,
        role: admin.role
      }
    });
  } catch (error) {
    next(error);
  }
};

export const adminLogout = async (req, res) => {
  return res.status(200).json({
    success: true,
    message: 'Logged out successfully.'
  });
};

export const getAdminProfile = async (req, res) => {
  return res.status(200).json({
    success: true,
    admin: req.admin
  });
};
