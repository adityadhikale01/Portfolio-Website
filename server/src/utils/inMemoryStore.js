import bcrypt from 'bcryptjs';
import { seedProjects } from '../data/seedProjects.js';

class InMemoryStore {
  constructor() {
    this.projects = seedProjects.map((p, index) => ({
      _id: `mock-proj-${index + 1}`,
      ...p,
      createdAt: new Date(Date.now() - (index * 86400000)).toISOString(),
      updatedAt: new Date(Date.now() - (index * 86400000)).toISOString()
    }));

    this.messages = [
      {
        _id: 'mock-msg-1',
        name: 'Sarah Connor',
        email: 'sarah@example.com',
        subject: 'Collaboration on ML pipeline project',
        message: 'Hi! I saw your NeuroScan project and would love to discuss a potential open source collaboration.',
        isRead: false,
        ipAddress: '127.0.0.1',
        createdAt: new Date(Date.now() - 3600000).toISOString(),
        updatedAt: new Date(Date.now() - 3600000).toISOString()
      }
    ];

    this.admin = {
      _id: 'mock-admin-1',
      username: 'admin',
      email: process.env.ADMIN_EMAIL || 'admin@portfolio.local',
      passwordHash: bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'AdminSecurePass123!', 10),
      role: 'admin',
      createdAt: new Date().toISOString()
    };
  }

  // Projects
  async getProjects({ category, search, featured }) {
    let result = [...this.projects];
    if (featured === true || featured === 'true') {
      result = result.filter(p => p.isFeatured);
    }
    if (category && category !== 'All') {
      result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.techStack.some(t => t.toLowerCase().includes(q))
      );
    }
    return result.sort((a, b) => (a.order || 0) - (b.order || 0));
  }

  async getProjectBySlug(slug) {
    return this.projects.find(p => p.slug === slug.toLowerCase()) || null;
  }

  async createProject(data) {
    const slug = data.slug || data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const newProj = {
      _id: `mock-proj-${Date.now()}`,
      ...data,
      slug,
      isFeatured: Boolean(data.isFeatured),
      features: Array.isArray(data.features) ? data.features : [],
      techStack: Array.isArray(data.techStack) ? data.techStack : [],
      order: Number(data.order) || this.projects.length + 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.projects.push(newProj);
    return newProj;
  }

  async updateProject(id, data) {
    const index = this.projects.findIndex(p => p._id === id);
    if (index === -1) return null;
    this.projects[index] = {
      ...this.projects[index],
      ...data,
      updatedAt: new Date().toISOString()
    };
    return this.projects[index];
  }

  async deleteProject(id) {
    const index = this.projects.findIndex(p => p._id === id);
    if (index === -1) return null;
    const deleted = this.projects.splice(index, 1);
    return deleted[0];
  }

  // Messages
  async createMessage(data) {
    const newMsg = {
      _id: `mock-msg-${Date.now()}`,
      ...data,
      isRead: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.messages.unshift(newMsg);
    return newMsg;
  }

  async getMessages() {
    return [...this.messages].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  async markMessageAsRead(id) {
    const msg = this.messages.find(m => m._id === id);
    if (!msg) return null;
    msg.isRead = true;
    msg.updatedAt = new Date().toISOString();
    return msg;
  }

  async deleteMessage(id) {
    const index = this.messages.findIndex(m => m._id === id);
    if (index === -1) return null;
    return this.messages.splice(index, 1)[0];
  }

  // Admin
  async findAdminByEmail(email) {
    if (this.admin.email.toLowerCase() === email.toLowerCase()) {
      return this.admin;
    }
    return null;
  }

  async findAdminById(id) {
    if (this.admin._id === id) {
      return this.admin;
    }
    return null;
  }
}

export const inMemoryStore = new InMemoryStore();
