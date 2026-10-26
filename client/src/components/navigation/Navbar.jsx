import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Github, Linkedin, Shield } from 'lucide-react';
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
          ? 'bg-[#FBFBF9]/90 backdrop-blur-md border-b border-[#E2E6DE] py-3.5 shadow-sm' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Monogram & Name */}
          <Link 
            to="/" 
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#3F8210] rounded py-0.5"
          >
            <div className="w-7 h-7 rounded border border-[#E2E6DE] bg-white flex items-center justify-center text-[#3F8210] font-mono text-xs font-bold group-hover:border-[#CBD2C5] transition-colors shadow-sm">
              {profileConfig.monogram}
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-sm font-semibold tracking-tight text-[#121512] group-hover:text-black transition-colors">
                {profileConfig.name}
              </span>
              <span className="hidden sm:inline font-mono text-xs text-[#7E8B7F]">
                / {profileConfig.roleTitle}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `text-xs font-mono transition-colors tracking-wide py-1 relative ${
                    isActive
                      ? 'text-[#3F8210] font-medium'
                      : 'text-[#5A655B] hover:text-[#121512]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.name}</span>
                    {isActive && (
                      <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#3F8210] rounded-full" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Social Icons & Admin */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={profileConfig.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="text-[#5A655B] hover:text-[#3F8210] transition-colors p-1.5 focus:outline-none focus:ring-1 focus:ring-[#3F8210] rounded"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={profileConfig.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="text-[#5A655B] hover:text-[#3F8210] transition-colors p-1.5 focus:outline-none focus:ring-1 focus:ring-[#3F8210] rounded"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <Link
              to="/admin"
              aria-label="Admin Portal"
              className="text-[#7E8B7F] hover:text-[#3F8210] transition-colors p-1.5 focus:outline-none focus:ring-1 focus:ring-[#3F8210] rounded"
              title="Admin Portal"
            >
              <Shield className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              type="button"
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation"
              className="p-1.5 text-[#5A655B] hover:text-[#121512] border border-[#E2E6DE] rounded bg-white focus:outline-none focus:ring-2 focus:ring-[#3F8210]"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FBFBF9]/95 backdrop-blur-xl border-b border-[#E2E6DE] px-4 pt-3 pb-6 mt-2 space-y-3">
          <nav className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 text-sm font-mono rounded flex items-center justify-between ${
                    isActive
                      ? 'text-[#3F8210] bg-[#EBF5E1] font-semibold'
                      : 'text-[#5A655B] hover:text-[#121512] hover:bg-white'
                  }`
                }
              >
                <span>{item.name}</span>
                <span className="text-[10px] text-[#7E8B7F]">
                  {item.path === '/' ? '// 00' : `// 0${navLinks.indexOf(item)}`}
                </span>
              </NavLink>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#E2E6DE] flex items-center justify-between text-xs font-mono">
            <div className="flex items-center gap-3">
              <a
                href={profileConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#5A655B] hover:text-[#3F8210]"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={profileConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#5A655B] hover:text-[#3F8210]"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
            <Link
              to="/admin"
              className="text-[#7E8B7F] hover:text-[#3F8210] flex items-center gap-1.5"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
