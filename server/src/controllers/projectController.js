import Project from '../models/Project.js';
import { inMemoryStore } from '../utils/inMemoryStore.js';
import { getDbStatus } from '../config/db.js';

// GET /api/projects
export const getProjects = async (req, res, next) => {
  try {
    const { category, search } = req.query;
    const dbStatus = getDbStatus();

    if (dbStatus.connected) {
      const query = {};
      if (category && category !== 'All') {
        query.category = new RegExp(`^${category}$`, 'i');
      }
      if (search) {
        query.$or = [
          { title: { $regex: search, $options: 'i' } },
          { tagline: { $regex: search, $options: 'i' } },
          { techStack: { $regex: search, $options: 'i' } }
        ];
      }
      const projects = await Project.find(query).sort({ order: 1, createdAt: -1 });
      return res.status(200).json({
        success: true,
        count: projects.length,
        data: projects,
        dataSource: 'mongodb'
      });
    }

    const projects = await inMemoryStore.getProjects({ category, search });
    return res.status(200).json({
      success: true,
      count: projects.length,
      data: projects,
      dataSource: 'in-memory'
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/projects/featured
export const getFeaturedProjects = async (req, res, next) => {
  try {
    const dbStatus = getDbStatus();

    if (dbStatus.connected) {
      const featured = await Project.find({ isFeatured: true }).sort({ order: 1, createdAt: -1 });
      return res.status(200).json({
        success: true,
        count: featured.length,
        data: featured,
        dataSource: 'mongodb'
      });
    }

    const featured = await inMemoryStore.getProjects({ featured: true });
    return res.status(200).json({
      success: true,
      count: featured.length,
      data: featured,
      dataSource: 'in-memory'
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/projects/:slug
export const getProjectBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const dbStatus = getDbStatus();
    let project = null;

    if (dbStatus.connected) {
      project = await Project.findOne({ slug: slug.toLowerCase() });
    } else {
      project = await inMemoryStore.getProjectBySlug(slug);
    }

    if (!project) {
      return res.status(404).json({
        success: false,
        message: `Project with slug '${slug}' not found.`
      });
    }

    return res.status(200).json({
      success: true,
      data: project
    });
  } catch (error) {
    next(error);
  }
};

// Admin: POST /api/admin/projects
export const createProject = async (req, res, next) => {
  try {
    const { title, tagline, description, problemSolved, features, techStack, architecture, challenges, githubUrl, liveDemoUrl, imageUrl, category, isFeatured, order } = req.body;

    if (!title || !tagline || !description || !problemSolved) {
      return res.status(400).json({
        success: false,
        message: 'Title, tagline, description, and problemSolved are required.'
      });
    }

    const slug = req.body.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    const dbStatus = getDbStatus();

    if (dbStatus.connected) {
      const existing = await Project.findOne({ slug });
      if (existing) {
        return res.status(400).json({
          success: false,
          message: `Project slug '${slug}' already exists. Choose a different title or slug.`
        });
      }

      const project = await Project.create({
        title,
        slug,
        tagline,
        description,
        problemSolved,
        features: Array.isArray(features) ? features : (features ? features.split(',').map(f => f.trim()) : []),
        techStack: Array.isArray(techStack) ? techStack : (techStack ? techStack.split(',').map(t => t.trim()) : []),
        architecture: architecture || '',
        challenges: challenges || '',
        githubUrl: githubUrl || '',
        liveDemoUrl: liveDemoUrl || '',
        imageUrl: imageUrl || '',
        category: category || 'Web Development',
        isFeatured: Boolean(isFeatured),
        order: Number(order) || 0
      });

      return res.status(201).json({
        success: true,
        message: 'Project created successfully in MongoDB.',
        data: project
      });
    }

    const project = await inMemoryStore.createProject(req.body);
    return res.status(201).json({
      success: true,
      message: 'Project created successfully in active store.',
      data: project
    });
  } catch (error) {
    next(error);
  }
};

// Admin: PATCH /api/admin/projects/:id
export const updateProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    const dbStatus = getDbStatus();

    if (dbStatus.connected) {
      const updated = await Project.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
      if (!updated) {
        return res.status(404).json({
          success: false,
          message: 'Project not found.'
        });
      }
      return res.status(200).json({
        success: true,
        message: 'Project updated successfully.',
        data: updated
      });
    }

    const updated = await inMemoryStore.updateProject(id, req.body);
    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Project not found.'
      });
    }
    return res.status(200).json({
      success: true,
      message: 'Project updated successfully.',
      data: updated
    });
  } catch (error) {
    next(error);
  }
};

// Admin: DELETE /api/admin/projects/:id
export const deleteProject = async (req, res, next) => {
  try {
    const { id } = req.params;
    const dbStatus = getDbStatus();

    if (dbStatus.connected) {
      const deleted = await Project.findByIdAndDelete(id);
      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'Project not found.'
        });
      }
      return res.status(200).json({
        success: true,
        message: 'Project deleted successfully.',
        data: deleted
      });
    }

    const deleted = await inMemoryStore.deleteProject(id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'Project not found.'
      });
    }
    return res.status(200).json({
      success: true,
      message: 'Project deleted successfully.',
      data: deleted
    });
  } catch (error) {
    next(error);
  }
};
