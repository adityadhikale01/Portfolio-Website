import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Github, Linkedin, Terminal, Shield } from 'lucide-react';
import { profileConfig } from '../../data/profileConfig';

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#0B0D0C]/85 backdrop-blur-md border-b border-[#252C26] py-3.5 shadow-lg shadow-black/40' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Monogram */}
          <Link 
            to="/" 
            className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-[#B7F36B] rounded px-1.5 py-1"
          >
            <div className="w-8 h-8 rounded bg-[#111512] border border-[#252C26] flex items-center justify-center group-hover:border-[#B7F36B] transition-colors">
              <span className="font-mono text-xs font-bold text-[#B7F36B]">
                {profileConfig.monogram}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-sm font-semibold text-[#F1F4EE] group-hover:text-[#B7F36B] transition-colors">
                {profileConfig.name}
              </span>
              <span className="font-mono text-[10px] text-[#616D62] tracking-wider uppercase">
                dev // v1.0
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1 bg-[#111512]/70 border border-[#252C26] rounded-full px-3 py-1.5 backdrop-blur-sm">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-1.5 text-xs font-mono rounded-full transition-all duration-200 ${
                    isActive
                      ? 'bg-[#B7F36B] text-[#0B0D0C] font-medium shadow-[0_0_10px_rgba(183,243,107,0.2)]'
                      : 'text-[#9BA49B] hover:text-[#F1F4EE] hover:bg-[#161B18]'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Social Icons + Admin Link (Desktop) */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={profileConfig.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 text-[#9BA49B] hover:text-[#B7F36B] hover:bg-[#111512] border border-transparent hover:border-[#252C26] rounded-md transition-all"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={profileConfig.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 text-[#9BA49B] hover:text-[#B7F36B] hover:bg-[#111512] border border-transparent hover:border-[#252C26] rounded-md transition-all"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <Link
              to="/admin"
              aria-label="Admin Portal"
              className="p-2 text-[#616D62] hover:text-[#B7F36B] hover:bg-[#111512] border border-transparent hover:border-[#252C26] rounded-md transition-all"
              title="Admin Portal"
            >
              <Shield className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              type="button"
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="p-2 text-[#9BA49B] hover:text-[#F1F4EE] bg-[#111512] border border-[#252C26] rounded-md focus:outline-none focus:ring-2 focus:ring-[#B7F36B]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0B0D0C]/95 backdrop-blur-xl border-b border-[#252C26] px-4 pt-3 pb-6 mt-2 space-y-3">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `px-3 py-2.5 text-sm font-mono rounded-md flex items-center justify-between ${
                    isActive
                      ? 'bg-[#B7F36B] text-[#0B0D0C] font-semibold'
                      : 'text-[#9BA49B] hover:text-[#F1F4EE] hover:bg-[#111512]'
                  }`
                }
              >
                <span>{item.name}</span>
                <span className="text-[10px] opacity-70">
                  {item.path === '/' ? '// 00' : `// 0${navLinks.indexOf(item)}`}
                </span>
              </NavLink>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#252C26] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <a
                href={profileConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-[#9BA49B] hover:text-[#B7F36B] bg-[#111512] border border-[#252C26] rounded-md"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profileConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-[#9BA49B] hover:text-[#B7F36B] bg-[#111512] border border-[#252C26] rounded-md"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
            <Link
              to="/admin"
              className="text-xs font-mono text-[#616D62] hover:text-[#B7F36B] flex items-center gap-1"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
