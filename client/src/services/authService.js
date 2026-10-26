import { apiRequest } from './api';

const TOKEN_KEY = 'portfolio_admin_token';
const ADMIN_USER_KEY = 'portfolio_admin_user';

export const authService = {
  async login(email, password) {
    const res = await apiRequest('/admin/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });

    if (res.token) {
      localStorage.setItem(TOKEN_KEY, res.token);
      localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(res.admin));
    }
    return res;
  },

  async logout() {
    try {
      await apiRequest('/admin/auth/logout', { method: 'POST' });
    } catch {
      // Ignored if token expired
    } finally {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(ADMIN_USER_KEY);
    }
  },

  async getMe() {
    try {
      const res = await apiRequest('/admin/auth/me');
      return res.admin;
    } catch (err) {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(ADMIN_USER_KEY);
      throw err;
    }
  },

  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  },

  getStoredAdmin() {
    const raw = localStorage.getItem(ADMIN_USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  isAuthenticated() {
    return Boolean(localStorage.getItem(TOKEN_KEY));
  }
};

export default authService;
