import { apiRequest } from './api';

export const contactService = {
  // Public: Submit contact form message
  async submitMessage(formData) {
    return apiRequest('/contact', {
      method: 'POST',
      body: JSON.stringify(formData)
    });
  },

  // Admin: Get all messages
  async getMessages() {
    const res = await apiRequest('/admin/messages');
    return res.data || [];
  },

  // Admin: Mark message as read
  async markAsRead(id) {
    return apiRequest(`/admin/messages/${id}/read`, {
      method: 'PATCH'
    });
  },

  // Admin: Delete message
  async deleteMessage(id) {
    return apiRequest(`/admin/messages/${id}`, {
      method: 'DELETE'
    });
  }
};

export default contactService;
