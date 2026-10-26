import validator from 'validator';
import ContactMessage from '../models/ContactMessage.js';
import { inMemoryStore } from '../utils/inMemoryStore.js';
import { getDbStatus } from '../config/db.js';

// POST /api/contact
export const submitContactMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message, honeypot } = req.body;

    // Spam Honeypot Check: if invisible honeypot field is filled by bot, quietly discard
    if (honeypot) {
      console.warn(`[Spam Blocked] Honeypot triggered by IP: ${req.ip}`);
      return res.status(200).json({
        success: true,
        message: 'Your message has been received.'
      });
    }

    // Server-side validation
    const errors = [];

    if (!name || typeof name !== 'string' || validator.isEmpty(name.trim())) {
      errors.push('Name is required.');
    } else if (name.trim().length > 100) {
      errors.push('Name cannot exceed 100 characters.');
    }

    if (!email || typeof email !== 'string' || !validator.isEmail(email.trim())) {
      errors.push('A valid email address is required.');
    }

    if (!subject || typeof subject !== 'string' || validator.isEmpty(subject.trim())) {
      errors.push('Subject is required.');
    } else if (subject.trim().length > 150) {
      errors.push('Subject cannot exceed 150 characters.');
    }

    if (!message || typeof message !== 'string' || validator.isEmpty(message.trim())) {
      errors.push('Message is required.');
    } else if (message.trim().length < 10) {
      errors.push('Message must be at least 10 characters.');
    } else if (message.trim().length > 5000) {
      errors.push('Message cannot exceed 5000 characters.');
    }

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors
      });
    }

    // Sanitize values
    const sanitizedName = validator.escape(name.trim());
    const sanitizedEmail = validator.normalizeEmail(email.trim());
    const sanitizedSubject = validator.escape(subject.trim());
    const sanitizedMessage = validator.escape(message.trim());
    const ipAddress = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress || '';

    const dbStatus = getDbStatus();
    let savedMessage = null;

    if (dbStatus.connected) {
      savedMessage = await ContactMessage.create({
        name: sanitizedName,
        email: sanitizedEmail,
        subject: sanitizedSubject,
        message: sanitizedMessage,
        ipAddress
      });
    } else {
      savedMessage = await inMemoryStore.createMessage({
        name: sanitizedName,
        email: sanitizedEmail,
        subject: sanitizedSubject,
        message: sanitizedMessage,
        ipAddress
      });
    }

    // Optional email notification can be hooked here if SMTP credentials are provided in env
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      // Configured email sending hook
      console.log(`[Notification Hook] Email notification queued for message: ${savedMessage._id}`);
    }

    return res.status(201).json({
      success: true,
      message: 'Thank you for reaching out! Your message has been received.',
      data: {
        id: savedMessage._id,
        createdAt: savedMessage.createdAt
      }
    });
  } catch (error) {
    next(error);
  }
};

// Admin: GET /api/admin/messages
export const getContactMessages = async (req, res, next) => {
  try {
    const dbStatus = getDbStatus();

    if (dbStatus.connected) {
      const messages = await ContactMessage.find().sort({ createdAt: -1 });
      return res.status(200).json({
        success: true,
        count: messages.length,
        data: messages
      });
    }

    const messages = await inMemoryStore.getMessages();
    return res.status(200).json({
      success: true,
      count: messages.length,
      data: messages
    });
  } catch (error) {
    next(error);
  }
};

// Admin: PATCH /api/admin/messages/:id/read
export const markMessageAsRead = async (req, res, next) => {
  try {
    const { id } = req.params;
    const dbStatus = getDbStatus();

    if (dbStatus.connected) {
      const updated = await ContactMessage.findByIdAndUpdate(
        id,
        { isRead: true },
        { new: true }
      );
      if (!updated) {
        return res.status(404).json({
          success: false,
          message: 'Message not found.'
        });
      }
      return res.status(200).json({
        success: true,
        message: 'Message marked as read.',
        data: updated
      });
    }

    const updated = await inMemoryStore.markMessageAsRead(id);
    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Message not found.'
      });
    }
    return res.status(200).json({
      success: true,
      message: 'Message marked as read.',
      data: updated
    });
  } catch (error) {
    next(error);
  }
};

// Admin: DELETE /api/admin/messages/:id
export const deleteMessage = async (req, res, next) => {
  try {
    const { id } = req.params;
    const dbStatus = getDbStatus();

    if (dbStatus.connected) {
      const deleted = await ContactMessage.findByIdAndDelete(id);
      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'Message not found.'
        });
      }
      return res.status(200).json({
        success: true,
        message: 'Message deleted successfully.'
      });
    }

    const deleted = await inMemoryStore.deleteMessage(id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Message not found.'
      });
    }
    return res.status(200).json({
      success: true,
      message: 'Message deleted successfully.'
    });
  } catch (error) {
    next(error);
  }
};
