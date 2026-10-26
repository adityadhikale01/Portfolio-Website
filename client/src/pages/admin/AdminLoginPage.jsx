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
      <div className="max-w-md w-full bg-white border border-[#E2E6DE] rounded-xl p-8 space-y-6 shadow-sm relative">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="w-12 h-12 rounded-lg bg-[#F2F4F0] border border-[#E2E6DE] mx-auto flex items-center justify-center text-[#3F8210]">
            <Shield className="w-6 h-6" />
          </div>

          <div>
            <span className="font-mono text-xs text-[#3F8210] uppercase tracking-wider block font-semibold">
              // RESTRICTED ACCESS
            </span>
            <h1 className="text-2xl font-bold text-[#121512] mt-1">
              Admin Console Login
            </h1>
            <p className="text-xs text-[#5A655B] mt-1">
              Authenticate with your credentials to manage showcase projects and contact messages.
            </p>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-600">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-mono text-[#5A655B] mb-1.5 font-medium" htmlFor="admin-email">
              Admin Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#7E8B7F] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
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
                className="w-full pl-9 pr-3 py-2 bg-[#FBFBF9] border border-[#E2E6DE] rounded text-xs font-mono text-[#121512] placeholder-[#7E8B7F] focus:border-[#3F8210] focus:outline-none transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-[#5A655B] mb-1.5 font-medium" htmlFor="admin-password">
              Password
            </label>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-[#7E8B7F] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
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
                className="w-full pl-9 pr-3 py-2 bg-[#FBFBF9] border border-[#E2E6DE] rounded text-xs font-mono text-[#121512] placeholder-[#7E8B7F] focus:border-[#3F8210] focus:outline-none transition-colors"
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

        {/* Footer */}
        <div className="pt-4 border-t border-[#E2E6DE] flex items-center justify-between text-xs font-mono">
          <Link to="/" className="text-[#5A655B] hover:text-[#3F8210] flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Public Site</span>
          </Link>
          <span className="text-[#7E8B7F]">JWT Secured</span>
        </div>

      </div>
    </div>
  );
};

export default AdminLoginPage;
