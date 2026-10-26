import { apiRequest } from './api';
import { fallbackProjects } from '../data/fallbackProjects';

export const projectService = {
  // Public: Get all projects with optional category and search
  async getProjects({ category, search } = {}) {
    try {
      const params = new URLSearchParams();
      if (category && category !== 'All') params.append('category', category);
      if (search) params.append('search', search);

      const qs = params.toString() ? `?${params.toString()}` : '';
      const response = await apiRequest(`/projects${qs}`);
      return response.data || [];
    } catch (err) {
      console.warn('[ProjectService] Backend unreachable, using fallback dataset:', err.message);
      let list = [...fallbackProjects];
      if (category && category !== 'All') {
        list = list.filter(p => p.category.toLowerCase() === category.toLowerCase());
      }
      if (search) {
        const q = search.toLowerCase();
        list = list.filter(p => 
          p.title.toLowerCase().includes(q) || 
          p.tagline.toLowerCase().includes(q) ||
          p.techStack.some(t => t.toLowerCase().includes(q))
        );
      }
      return list;
    }
  },

  // Public: Get featured projects
  async getFeaturedProjects() {
    try {
      const response = await apiRequest('/projects/featured');
      return response.data || [];
    } catch (err) {
      console.warn('[ProjectService] Backend unreachable, using fallback featured:', err.message);
      return fallbackProjects.filter(p => p.isFeatured);
    }
  },

  // Public: Get single project by slug
  async getProjectBySlug(slug) {
    try {
      const response = await apiRequest(`/projects/${slug}`);
      return response.data;
    } catch (err) {
      console.warn(`[ProjectService] Fetching '${slug}' from fallback:`, err.message);
      const found = fallbackProjects.find(p => p.slug === slug.toLowerCase());
      if (found) return found;
      throw err;
    }
  },

  // Admin: Create project
  async createProject(projectData) {
    return apiRequest('/admin/projects', {
      method: 'POST',
      body: JSON.stringify(projectData)
    });
  },

  // Admin: Update project
  async updateProject(id, projectData) {
    return apiRequest(`/admin/projects/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(projectData)
    });
  },

  // Admin: Delete project
  async deleteProject(id) {
    return apiRequest(`/admin/projects/${id}`, {
      method: 'DELETE'
    });
  }
};

export default projectService;
