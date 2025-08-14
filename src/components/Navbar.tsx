import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Packages', href: '/packages' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Testimonials', href: '/testimonials' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-lg py-2' : 'bg-transparent py-4'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <div>
                <div className={`font-bold text-lg transition-colors ${
                  scrolled ? 'text-gray-900' : 'text-white'
                }`}>
                  MEGA SHOW WORLDWIDE
                </div>
                <div className={`text-xs transition-colors ${
                  scrolled ? 'text-gray-600' : 'text-gray-300'
                }`}>
                  Event Equipment & Management
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`transition-colors duration-200 ${
                  location.pathname === item.href
                    ? scrolled 
                      ? 'text-amber-600 font-semibold' 
                      : 'text-amber-400 font-semibold'
                    : scrolled
                      ? 'text-gray-700 hover:text-amber-600'
                      : 'text-white hover:text-amber-400'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <a
              href="tel:+60123456789"
              className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-200 ${
                scrolled
                  ? 'bg-amber-600 text-white hover:bg-amber-700'
                  : 'bg-white text-gray-900 hover:bg-gray-100'
              }`}
            >
              <Phone className="w-4 h-4" />
              <span className="font-semibold">Call Now</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md transition-colors ${
                scrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden mt-4 pb-4">
            <div className="bg-white rounded-lg shadow-lg p-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block py-3 px-4 rounded-md transition-colors ${
                    location.pathname === item.href
                      ? 'text-amber-600 bg-amber-50 font-semibold'
                      : 'text-gray-700 hover:text-amber-600 hover:bg-gray-50'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <a
                href="tel:+60123456789"
                className="flex items-center justify-center space-x-2 mt-4 bg-amber-600 text-white py-3 px-4 rounded-md hover:bg-amber-700 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="font-semibold">Call Now</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;