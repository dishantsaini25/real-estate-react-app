import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AuthModal from '../UI/AuthModal';
import { logoImage } from '../../data/data';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const location = useLocation();
  const { user, logout, isAuthenticated } = useAuth();

  const navLinks = [
    { to: '/', text: 'Home' },
    { to: '/about', text: 'About us' },
    { to: '/properties', text: 'Property' },
    { to: '/agents', text: 'Agents' },
    { to: '/blog', text: 'Blog' },
    { to: '/contact', text: 'Contact' },
  ];

  const handleNavClick = () => {
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Scroll to top when route changes
  useState(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <>
      <header className="fixed top-0 w-full bg-[#1A1A2E]/90 backdrop-blur-md shadow-md z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-3">
            {/* Logo */}
            <Link to="/" onClick={handleNavClick} className="flex items-center gap-2">
              <img src={logoImage} alt="Dream Estate" className="h-10 w-auto" />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:block">
              <ul className="flex gap-1">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <NavLink
                      to={link.to}
                      onClick={handleNavClick}
                      className={({ isActive }) =>
                        `px-4 py-2 text-sm font-medium transition-colors ${
                          isActive ? 'text-[#FF3C5F]' : 'text-white hover:text-[#FF3C5F]'
                        }`
                      }
                    >
                      {link.text}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Auth Section */}
            <div className="hidden lg:flex items-center gap-3">
              {isAuthenticated ? (
                <div className="relative">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 rounded-full px-3 py-1.5 transition"
                  >
                    <img 
                      src={user?.avatar || `https://ui-avatars.com/api/?background=FF3C5F&color=fff&name=${user?.name?.charAt(0)}`} 
                      alt={user?.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="text-white text-sm font-medium">{user?.name?.split(' ')[0]}</span>
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  
                  {showUserMenu && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg py-2 z-50">
                      <div className="px-4 py-3 border-b">
                        <p className="text-sm font-semibold text-gray-800">{user?.name}</p>
                        <p className="text-xs text-gray-500">{user?.email}</p>
                      </div>
                      <Link to="/profile" onClick={() => setShowUserMenu(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">👤 My Profile</Link>
                      <Link to="/saved" onClick={() => setShowUserMenu(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">❤️ Saved Properties</Link>
                      {user?.role === 'admin' && (
                        <Link to="/admin" onClick={() => setShowUserMenu(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">⚙️ Admin Panel</Link>
                      )}
                      <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 border-t mt-1">🚪 Logout</button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="bg-[#FF3C5F] text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-opacity-90 transition"
                >
                  Login / Register
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-white text-2xl"
            >
              {isMenuOpen ? '✕' : '☰'}
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className={`lg:hidden transition-all duration-300 ${isMenuOpen ? 'block pb-4' : 'hidden'}`}>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    onClick={handleNavClick}
                    className="block py-2 text-white hover:text-[#FF3C5F]"
                  >
                    {link.text}
                  </NavLink>
                </li>
              ))}
              {isAuthenticated ? (
                <>
                  <li className="pt-2 border-t border-white/20">
                    <div className="flex items-center gap-3 py-2">
                      <img src={user?.avatar} alt={user?.name} className="w-10 h-10 rounded-full" />
                      <div>
                        <p className="text-white text-sm font-medium">{user?.name}</p>
                        <p className="text-gray-400 text-xs">{user?.email}</p>
                      </div>
                    </div>
                  </li>
                  <li><Link to="/profile" onClick={handleNavClick} className="block py-2 text-white hover:text-[#FF3C5F]">👤 My Profile</Link></li>
                  <li><Link to="/saved" onClick={handleNavClick} className="block py-2 text-white hover:text-[#FF3C5F]">❤️ Saved Properties</Link></li>
                  <li><button onClick={handleLogout} className="block w-full text-left py-2 text-red-400 hover:text-red-300">🚪 Logout</button></li>
                </>
              ) : (
                <li>
                  <button
                    onClick={() => {
                      setShowAuthModal(true);
                      setIsMenuOpen(false);
                    }}
                    className="w-full text-left py-2 text-white hover:text-[#FF3C5F]"
                  >
                    Login / Register
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>
      </header>

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  );
};

export default Header;