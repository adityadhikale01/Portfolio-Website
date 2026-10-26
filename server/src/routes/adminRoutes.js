import express from 'express';
import { adminLogin, adminLogout, getAdminProfile } from '../controllers/authController.js';
import { 
  getProjects, 
  createProject, 
  updateProject, 
  deleteProject 
} from '../controllers/projectController.js';
import { 
  getContactMessages, 
  markMessageAsRead, 
  deleteMessage 
} from '../controllers/contactController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';
import { authLimiter } from '../middleware/rateLimiter.js';

const router = express.Router();

// Auth routes
router.post('/auth/login', authLimiter, adminLogin);
router.post('/auth/logout', protectAdmin, adminLogout);
router.get('/auth/me', protectAdmin, getAdminProfile);

// Project management routes (Protected)
router.get('/projects', protectAdmin, getProjects);
router.post('/projects', protectAdmin, createProject);
router.patch('/projects/:id', protectAdmin, updateProject);
router.delete('/projects/:id', protectAdmin, deleteProject);

// Contact submissions routes (Protected)
router.get('/messages', protectAdmin, getContactMessages);
router.patch('/messages/:id/read', protectAdmin, markMessageAsRead);
router.delete('/messages/:id', protectAdmin, deleteMessage);

export default router;
