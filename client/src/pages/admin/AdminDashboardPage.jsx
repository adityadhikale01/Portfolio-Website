import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Shield, 
  FolderPlus, 
  Mail, 
  Layers, 
  LogOut, 
  Edit3, 
  Trash2, 
  Check, 
  ExternalLink,
  Plus,
  RefreshCw,
  Clock,
  Eye
} from 'lucide-react';
import { authService } from '../../services/authService';
import { projectService } from '../../services/projectService';
import { contactService } from '../../services/contactService';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import ProjectModal from '../../components/admin/ProjectModal';

export const AdminDashboardPage = () => {
  const navigate = useNavigate();
  const [adminUser, setAdminUser] = useState(null);
  const [activeTab, setActiveTab] = useState('projects'); // 'projects' | 'messages'
  
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);

  // Verify authentication on mount
  useEffect(() => {
    const checkAuth = async () => {
      if (!authService.isAuthenticated()) {
        navigate('/admin/login');
        return;
      }

      try {
        const user = await authService.getMe();
        setAdminUser(user);
        await loadData();
      } catch (err) {
        console.error('[Admin Auth Check Failed]:', err);
        navigate('/admin/login');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [navigate]);

  const loadData = async () => {
    setError('');
    try {
      const [projs, msgs] = await Promise.all([
        projectService.getProjects(),
        contactService.getMessages()
      ]);
      setProjects(projs);
      setMessages(msgs);
    } catch (err) {
      console.error('[Admin Load Data Error]:', err);
      setError(err.message || 'Failed to synchronize with server.');
    }
  };

  const handleLogout = async () => {
    await authService.logout();
    navigate('/admin/login');
  };

  const handleOpenCreateModal = () => {
    setEditingProject(null);
    setModalOpen(true);
  };

  const handleOpenEditModal = (proj) => {
    setEditingProject(proj);
    setModalOpen(true);
  };

  const handleSaveProject = async (formData) => {
    if (editingProject && editingProject._id) {
      await projectService.updateProject(editingProject._id, formData);
    } else {
      await projectService.createProject(formData);
    }
    await loadData();
  };

  const handleDeleteProject = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete project: "${title}"?`)) {
      return;
    }
    try {
      await projectService.deleteProject(id);
      await loadData();
    } catch (err) {
      alert(`Delete failed: ${err.message}`);
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await contactService.markAsRead(id);
      await loadData();
    } catch (err) {
      alert(`Failed to update status: ${err.message}`);
    }
  };

  const handleDeleteMessage = async (id) => {
    if (!window.confirm('Delete this message permanently?')) {
      return;
    }
    try {
      await contactService.deleteMessage(id);
      await loadData();
    } catch (err) {
      alert(`Failed to delete message: ${err.message}`);
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-24 text-center space-y-4">
        <div className="w-8 h-8 border-2 border-[#3F8210] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="font-mono text-xs text-[#5A655B]">Verifying administrator credentials...</p>
      </div>
    );
  }

  const unreadCount = messages.filter(m => !m.isRead).length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* Top Admin Bar */}
      <div className="bg-white border border-[#E2E6DE] rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded bg-[#F2F4F0] border border-[#E2E6DE] flex items-center justify-center text-[#3F8210]">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold text-[#121512] font-mono">
                Admin Control Console
              </h1>
              <Badge variant="lime" dot>Live</Badge>
            </div>
            <p className="text-xs font-mono text-[#7E8B7F]">
              Logged in as: <span className="text-[#121512]">{adminUser?.email || 'admin@portfolio.local'}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
          <Button onClick={loadData} variant="outline" size="sm" icon={RefreshCw}>
            Refresh
          </Button>
          <Button onClick={handleLogout} variant="ghost" size="sm" icon={LogOut}>
            Sign Out
          </Button>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-3 border-b border-[#E2E6DE] pb-2">
        <button
          onClick={() => setActiveTab('projects')}
          className={`px-4 py-2 rounded-lg font-mono text-xs flex items-center gap-2 transition-all ${
            activeTab === 'projects'
              ? 'bg-[#EBF5E1] text-[#3F8210] border border-[#CBE5B1] font-semibold'
              : 'text-[#5A655B] hover:text-[#121512] hover:bg-white'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Projects ({projects.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('messages')}
          className={`px-4 py-2 rounded-lg font-mono text-xs flex items-center gap-2 transition-all ${
            activeTab === 'messages'
              ? 'bg-[#EBF5E1] text-[#3F8210] border border-[#CBE5B1] font-semibold'
              : 'text-[#5A655B] hover:text-[#121512] hover:bg-white'
          }`}
        >
          <Mail className="w-4 h-4" />
          <span>Messages ({messages.length})</span>
          {unreadCount > 0 && (
            <span className="px-1.5 py-0.2 rounded bg-amber-400 text-black font-bold text-[10px]">
              {unreadCount} new
            </span>
          )}
        </button>
      </div>

      {/* Tab 1: Projects Management */}
      {activeTab === 'projects' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#121512]">Repository Projects</h2>
              <p className="text-xs text-[#5A655B]">
                Create, inspect, modify, or archive projects displayed on the public showcase.
              </p>
            </div>
            <Button onClick={handleOpenCreateModal} variant="primary" size="sm" icon={Plus}>
              New Project
            </Button>
          </div>

          <div className="bg-white border border-[#E2E6DE] rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-[#F2F4F0] border-b border-[#E2E6DE] text-[#7E8B7F] uppercase tracking-wider">
                  <tr>
                    <th className="p-4">Title & Slug</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Tech Stack</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E6DE] text-[#5A655B]">
                  {projects.map((proj) => (
                    <tr key={proj._id || proj.slug} className="hover:bg-[#FBFBF9] transition-colors">
                      <td className="p-4">
                        <div className="font-semibold text-[#121512]">{proj.title}</div>
                        <div className="text-[11px] text-[#7E8B7F]">/projects/{proj.slug}</div>
                      </td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded bg-[#F2F4F0] border border-[#E2E6DE] text-[#121512]">
                          {proj.category}
                        </span>
                      </td>
                      <td className="p-4">
                        {proj.isFeatured ? (
                          <span className="text-[#3F8210] font-semibold">Featured</span>
                        ) : (
                          <span className="text-[#7E8B7F]">Standard</span>
                        )}
                      </td>
                      <td className="p-4 max-w-xs truncate">
                        {proj.techStack?.join(', ')}
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <Link
                          to={`/projects/${proj.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex p-1.5 text-[#5A655B] hover:text-[#3F8210] hover:bg-[#F2F4F0] rounded"
                          title="Preview public page"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleOpenEditModal(proj)}
                          className="p-1.5 text-[#5A655B] hover:text-[#3F8210] hover:bg-[#F2F4F0] rounded"
                          title="Edit project"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProject(proj._id, proj.title)}
                          className="p-1.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded"
                          title="Delete project"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {projects.length === 0 && (
                    <tr>
                      <td colSpan="5" className="p-8 text-center text-[#7E8B7F]">
                        No projects found. Click "New Project" to add your first entry.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Contact Messages Inbox */}
      {activeTab === 'messages' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#121512]">Inquiries & Transmissions</h2>
              <p className="text-xs text-[#5A655B]">
                Messages submitted through the public contact form.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg._id}
                className={`bg-white border rounded-xl p-5 space-y-3 transition-colors shadow-sm ${
                  !msg.isRead ? 'border-[#3F8210]/40 bg-[#F9FCF6]' : 'border-[#E2E6DE]'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#E2E6DE]">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#121512] text-sm">{msg.name}</span>
                    <span className="text-xs text-[#7E8B7F] font-mono">&lt;{msg.email}&gt;</span>
                    {!msg.isRead ? (
                      <Badge variant="lime" dot>New</Badge>
                    ) : (
                      <Badge variant="muted">Read</Badge>
                    )}
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono text-[#7E8B7F]">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{new Date(msg.createdAt).toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="font-mono text-xs font-semibold text-[#121512]">
                    Subject: {msg.subject}
                  </div>
                  <p className="text-xs text-[#5A655B] whitespace-pre-wrap leading-relaxed bg-[#FBFBF9] p-3 rounded border border-[#E2E6DE]">
                    {msg.message}
                  </p>
                </div>

                <div className="pt-2 flex items-center justify-between text-xs font-mono">
                  <span className="text-[11px] text-[#7E8B7F]">
                    Sender IP: {msg.ipAddress || '127.0.0.1'}
                  </span>

                  <div className="flex items-center gap-3">
                    {!msg.isRead && (
                      <button
                        onClick={() => handleMarkAsRead(msg._id)}
                        className="text-[#3F8210] hover:underline flex items-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Mark as Read</span>
                      </button>
                    )}
                    <button
                      onClick={() => handleDeleteMessage(msg._id)}
                      className="text-red-500 hover:underline flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {messages.length === 0 && (
              <div className="bg-white border border-[#E2E6DE] rounded-xl p-12 text-center text-xs font-mono text-[#7E8B7F] shadow-sm">
                No contact submissions recorded yet. Submissions from the contact form will appear here.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Project Modal */}
      <ProjectModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveProject}
        project={editingProject}
      />

    </div>
  );
};

export default AdminDashboardPage;
