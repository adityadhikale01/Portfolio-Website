import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, KeyRound, Mail, AlertCircle, ArrowLeft } from 'lucide-react';
import { authService } from '../../services/authService';
import Button from '../../components/common/Button';

export const AdminLoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // If already authenticated, redirect immediately to dashboard
    if (authService.isAuthenticated()) {
      navigate('/admin');
    }
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError('Please enter both email and password.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await authService.login(formData.email, formData.password);
      navigate('/admin');
    } catch (err) {
      console.error('[Login Error]:', err);
      setError(err.message || 'Invalid credentials or server unavailable.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full bg-[#111512] border border-[#252C26] rounded-xl p-8 space-y-6 shadow-2xl relative">
        
        {/* Header Monogram & Title */}
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-lg bg-[#161B18] border border-[#252C26] mx-auto flex items-center justify-center text-[#B7F36B]">
            <Shield className="w-6 h-6" />
          </div>

          <div>
            <span className="font-mono text-xs text-[#B7F36B] uppercase tracking-wider block">
              // RESTRICTED ACCESS
            </span>
            <h1 className="text-2xl font-bold text-[#F1F4EE] mt-1">
              Admin Console Login
            </h1>
            <p className="text-xs text-[#9BA49B] mt-1">
              Authenticate with your administrative credentials to manage projects and contact submissions.
            </p>
          </div>
        </div>

        {/* Error notification */}
        {error && (
          <div className="p-3.5 rounded-lg bg-red-500/10 border border-red-500/30 flex items-start gap-2.5 text-xs text-red-400">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono text-[#9BA49B] mb-1.5" htmlFor="admin-email">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#616D62] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="admin-email"
                type="email"
                name="email"
                autoComplete="email"
                placeholder="admin@portfolio.local"
                value={formData.email}
                onChange={handleChange}
                disabled={loading}
                required
                className="w-full pl-9 pr-3 py-2 bg-[#0B0D0C] border border-[#252C26] rounded text-sm text-[#F1F4EE] placeholder-[#616D62] focus:border-[#B7F36B] focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-[#9BA49B] mb-1.5" htmlFor="admin-password">
              Password
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-[#616D62] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="admin-password"
                type="password"
                name="password"
                autoComplete="current-password"
                placeholder="••••••••••••"
                value={formData.password}
                onChange={handleChange}
                disabled={loading}
                required
                className="w-full pl-9 pr-3 py-2 bg-[#0B0D0C] border border-[#252C26] rounded text-sm text-[#F1F4EE] placeholder-[#616D62] focus:border-[#B7F36B] focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div className="pt-2">
            <Button
              type="submit"
              variant="primary"
              size="md"
              loading={loading}
              className="w-full"
            >
              Verify & Enter Console
            </Button>
          </div>
        </form>

        {/* Footer Note & Return Link */}
        <div className="pt-4 border-t border-[#252C26] flex items-center justify-between text-xs font-mono">
          <Link to="/" className="text-[#9BA49B] hover:text-[#B7F36B] flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Public Site</span>
          </Link>
          <span className="text-[#616D62]">JWT Secured</span>
        </div>

      </div>
    </div>
  );
};

export default AdminLoginPage;
