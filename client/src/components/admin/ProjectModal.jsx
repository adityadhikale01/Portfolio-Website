import React, { useState, useEffect } from 'react';
import { X, Save, AlertCircle } from 'lucide-react';
import Button from '../common/Button';

export const ProjectModal = ({ isOpen, onClose, onSave, project = null }) => {
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    tagline: '',
    category: 'Web Development',
    description: '',
    problemSolved: '',
    features: '',
    techStack: '',
    architecture: '',
    challenges: '',
    githubUrl: '',
    liveDemoUrl: '',
    imageUrl: '',
    isFeatured: false,
    order: 0
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title || '',
        slug: project.slug || '',
        tagline: project.tagline || '',
        category: project.category || 'Web Development',
        description: project.description || '',
        problemSolved: project.problemSolved || '',
        features: Array.isArray(project.features) ? project.features.join('\n') : (project.features || ''),
        techStack: Array.isArray(project.techStack) ? project.techStack.join(', ') : (project.techStack || ''),
        architecture: project.architecture || '',
        challenges: project.challenges || '',
        githubUrl: project.githubUrl || '',
        liveDemoUrl: project.liveDemoUrl || '',
        imageUrl: project.imageUrl || '',
        isFeatured: Boolean(project.isFeatured),
        order: project.order || 0
      });
    } else {
      setFormData({
        title: '',
        slug: '',
        tagline: '',
        category: 'Web Development',
        description: '',
        problemSolved: '',
        features: '',
        techStack: '',
        architecture: '',
        challenges: '',
        githubUrl: '',
        liveDemoUrl: '',
        imageUrl: '',
        isFeatured: false,
        order: 0
      });
    }
    setError('');
  }, [project, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.title || !formData.tagline || !formData.description || !formData.problemSolved) {
      setError('Title, tagline, description, and problem solved are required.');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        ...formData,
        features: formData.features.split('\n').map(f => f.trim()).filter(Boolean),
        techStack: formData.techStack.split(',').map(t => t.trim()).filter(Boolean),
        order: Number(formData.order) || 0
      };

      await onSave(payload);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save project.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white border border-[#E2E6DE] rounded-xl w-full max-w-3xl my-8 overflow-hidden shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[#E2E6DE]">
          <h2 className="text-lg font-bold text-[#121512] font-mono">
            {project ? '// Edit Project' : '// Create New Project'}
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 text-[#5A655B] hover:text-[#121512] hover:bg-[#F2F4F0] rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Error message */}
        {error && (
          <div className="m-5 p-3 rounded bg-red-50 border border-red-200 flex items-center gap-2 text-xs text-red-600">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-[#5A655B] mb-1 font-medium">Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 bg-[#FBFBF9] border border-[#E2E6DE] rounded text-xs font-mono text-[#121512] focus:border-[#3F8210] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-[#5A655B] mb-1 font-medium">Slug (auto if blank)</label>
              <input
                type="text"
                name="slug"
                placeholder="e.g. devmetrics-analytics"
                value={formData.slug}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-[#FBFBF9] border border-[#E2E6DE] rounded text-xs font-mono text-[#121512] focus:border-[#3F8210] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-[#5A655B] mb-1 font-medium">Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-[#FBFBF9] border border-[#E2E6DE] rounded text-xs font-mono text-[#121512] focus:border-[#3F8210] focus:outline-none"
              >
                <option value="Web Development">Web Development</option>
                <option value="Machine Learning">Machine Learning</option>
                <option value="Systems / Backend">Systems / Backend</option>
                <option value="Mobile">Mobile</option>
                <option value="Academic">Academic</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-mono text-[#5A655B] mb-1 font-medium">Display Order</label>
              <input
                type="number"
                name="order"
                value={formData.order}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-[#FBFBF9] border border-[#E2E6DE] rounded text-xs font-mono text-[#121512] focus:border-[#3F8210] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-[#5A655B] mb-1 font-medium">Tagline *</label>
            <input
              type="text"
              name="tagline"
              value={formData.tagline}
              onChange={handleChange}
              placeholder="Short one-line description"
              required
              className="w-full px-3 py-2 bg-[#FBFBF9] border border-[#E2E6DE] rounded text-xs font-mono text-[#121512] focus:border-[#3F8210] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-[#5A655B] mb-1 font-medium">Tech Stack (comma separated) *</label>
            <input
              type="text"
              name="techStack"
              value={formData.techStack}
              onChange={handleChange}
              placeholder="React, Node.js, Express, MongoDB, Tailwind CSS"
              required
              className="w-full px-3 py-2 bg-[#FBFBF9] border border-[#E2E6DE] rounded text-xs font-mono text-[#121512] focus:border-[#3F8210] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-[#5A655B] mb-1 font-medium">Image URL</label>
            <input
              type="url"
              name="imageUrl"
              value={formData.imageUrl}
              onChange={handleChange}
              placeholder="https://images.unsplash.com/..."
              className="w-full px-3 py-2 bg-[#FBFBF9] border border-[#E2E6DE] rounded text-xs font-mono text-[#121512] focus:border-[#3F8210] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-[#5A655B] mb-1 font-medium">GitHub URL</label>
              <input
                type="url"
                name="githubUrl"
                value={formData.githubUrl}
                onChange={handleChange}
                placeholder="https://github.com/..."
                className="w-full px-3 py-2 bg-[#FBFBF9] border border-[#E2E6DE] rounded text-xs font-mono text-[#121512] focus:border-[#3F8210] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-[#5A655B] mb-1 font-medium">Live Demo URL</label>
              <input
                type="url"
                name="liveDemoUrl"
                value={formData.liveDemoUrl}
                onChange={handleChange}
                placeholder="https://..."
                className="w-full px-3 py-2 bg-[#FBFBF9] border border-[#E2E6DE] rounded text-xs font-mono text-[#121512] focus:border-[#3F8210] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-[#5A655B] mb-1 font-medium">Full Description *</label>
            <textarea
              name="description"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 bg-[#FBFBF9] border border-[#E2E6DE] rounded text-xs font-mono text-[#121512] focus:border-[#3F8210] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-[#5A655B] mb-1 font-medium">Problem Solved *</label>
            <textarea
              name="problemSolved"
              rows="2"
              value={formData.problemSolved}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 bg-[#FBFBF9] border border-[#E2E6DE] rounded text-xs font-mono text-[#121512] focus:border-[#3F8210] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-[#5A655B] mb-1 font-medium">Key Features (one per line)</label>
            <textarea
              name="features"
              rows="3"
              value={formData.features}
              onChange={handleChange}
              placeholder="Feature 1&#10;Feature 2&#10;Feature 3"
              className="w-full px-3 py-2 bg-[#FBFBF9] border border-[#E2E6DE] rounded text-xs font-mono text-[#121512] focus:border-[#3F8210] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-[#5A655B] mb-1 font-medium">Implementation & Architecture</label>
            <textarea
              name="architecture"
              rows="2"
              value={formData.architecture}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-[#FBFBF9] border border-[#E2E6DE] rounded text-xs font-mono text-[#121512] focus:border-[#3F8210] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-[#5A655B] mb-1 font-medium">Challenges & Lessons Learned</label>
            <textarea
              name="challenges"
              rows="2"
              value={formData.challenges}
              onChange={handleChange}
              className="w-full px-3 py-2 bg-[#FBFBF9] border border-[#E2E6DE] rounded text-xs font-mono text-[#121512] focus:border-[#3F8210] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="isFeatured"
              name="isFeatured"
              checked={formData.isFeatured}
              onChange={handleChange}
              className="rounded border-[#E2E6DE] text-[#3F8210] focus:ring-[#3F8210]"
            />
            <label htmlFor="isFeatured" className="text-xs font-mono text-[#121512]">
              Feature this project on the Home Page
            </label>
          </div>

          {/* Modal Actions */}
          <div className="pt-4 border-t border-[#E2E6DE] flex items-center justify-end gap-3">
            <Button variant="ghost" size="sm" onClick={onClose} disabled={loading}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" loading={loading} icon={Save}>
              Save Project
            </Button>
          </div>

        </form>

      </div>
    </div>
  );
};

export default ProjectModal;
