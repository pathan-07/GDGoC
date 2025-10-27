import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 20;
      setIsScrolled(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b',
        isScrolled
          ? 'bg-slate-900/95 backdrop-blur-md shadow-lg shadow-slate-950/50 py-2 border-slate-700'
          : 'bg-slate-900/85 backdrop-blur-sm py-3 border-slate-800'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="flex items-center space-x-2">
              <img 
                src="/logo.svg" 
                alt="Google Developer Group" 
                className="h-8 w-auto md:h-10 lg:h-12"
                style={{ maxWidth: '300px' }}
              />
              {/* Additional text only on larger screens where the logo text might not be clearly visible */}
              <div className="hidden xl:block ml-3 border-l border-slate-600 pl-3">

              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              <Link
                to="/"
                className="text-slate-200 hover:text-cyan-400 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Home
              </Link>
              <Link
                to="/leaderboard"
                className="text-slate-200 hover:text-cyan-400 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Leaderboard
              </Link>
              <Link
                to="/syllabus"
                className="text-slate-200 hover:text-cyan-400 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
              >
                Syllabus
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMobileMenu}
              className="text-slate-200 hover:text-cyan-400 p-2 rounded-md transition-colors duration-200"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 bg-slate-800/50 rounded-lg px-2">
            <div className="flex flex-col space-y-3">
              <Link
                to="/"
                className="text-slate-200 hover:text-cyan-400 hover:bg-slate-700/50 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                to="/leaderboard"
                className="text-slate-200 hover:text-cyan-400 hover:bg-slate-700/50 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Leaderboard
              </Link>
              <Link
                to="/syllabus"
                className="text-slate-200 hover:text-cyan-400 hover:bg-slate-700/50 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Syllabus
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;