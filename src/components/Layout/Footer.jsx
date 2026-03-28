// src/components/Layout/Footer.jsx
import { Link } from 'react-router-dom';
import { logoImage } from '../../data/data';

const Footer = () => {
  const handleNavClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-gray-400 pt-12 pb-6">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Link to="/" onClick={handleNavClick}>
              <img src={logoImage} alt="Dream Estate" className="h-8 w-auto mb-3" />
            </Link>
            <p className="text-sm mb-3">A modern real estate platform helping you buy, sell and rent properties with transparency and ease.</p>
            <p className="text-sm">Jaipur • Delhi • Mumbai • Bangalore</p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center hover:bg-[#FF3C5F] hover:border-[#FF3C5F] transition">f</a>
              <a href="#" className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center hover:bg-[#FF3C5F] hover:border-[#FF3C5F] transition">in</a>
              <a href="#" className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center hover:bg-[#FF3C5F] hover:border-[#FF3C5F] transition">X</a>
              <a href="#" className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center hover:bg-[#FF3C5F] hover:border-[#FF3C5F] transition">in</a>
            </div>
          </div>

          <div>
            <h5 className="text-white font-semibold mb-4">Quick links</h5>
            <ul className="space-y-2">
              <li><Link to="/about" onClick={handleNavClick} className="hover:text-[#FF3C5F] transition">About us</Link></li>
              <li><Link to="/properties" onClick={handleNavClick} className="hover:text-[#FF3C5F] transition">All properties</Link></li>
              <li><Link to="/agents" onClick={handleNavClick} className="hover:text-[#FF3C5F] transition">Find an agent</Link></li>
              <li><Link to="/blog" onClick={handleNavClick} className="hover:text-[#FF3C5F] transition">Blog & guides</Link></li>
              <li><Link to="/contact" onClick={handleNavClick} className="hover:text-[#FF3C5F] transition">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-white font-semibold mb-4">Contact</h5>
            <p className="text-sm mb-2">Email: hello@dreamestate.in</p>
            <p className="text-sm mb-2">Phone: +91-99999-99999</p>
            <p className="text-sm">Address: MI Road, Jaipur, Rajasthan</p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-4 flex flex-col md:flex-row justify-between gap-2 text-xs">
          <span>© 2026 Dream Estate. All rights reserved.</span>
          <span>Made with <span className="text-[#FF3C5F]">♥</span> in India</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;