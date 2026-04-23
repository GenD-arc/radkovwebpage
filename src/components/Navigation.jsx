import React, { useState, useEffect } from 'react';
import { Menu, X, Bird } from 'lucide-react';

const Navigation = ({ isScrolled }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('');

  const navItems = [
    { name: 'Home', href: '#hero' },
    { name: 'Profundum', href: '#profundum' },
    { name: 'Abyss Lore', href: '#lore' },
    { name: 'Familia', href: '#members' }
  ];

  // Close mobile menu when window resizes to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveHash(window.location.hash);
    };
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, '', href);
      setActiveHash(href);
      setIsOpen(false);
    }
  };

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-abyss-deep/95 backdrop-blur-md border-b border-amber-800/30' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo - larger touch target on mobile */}
            <div 
              className="flex items-center space-x-2 group cursor-pointer py-2 px-1 rounded-lg active:opacity-70 transition-opacity" 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-br from-amber-700 to-amber-500 shadow-lg shadow-amber-900/30" />
              <span className="font-serif text-xl md:text-2xl font-bold tracking-wider text-stone-100">
                RADKOV
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 lg:space-x-10">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleClick(e, item.href)}
                  className={`nav-item text-sm uppercase tracking-wider font-medium transition-colors duration-200 cursor-pointer ${
                    activeHash === item.href ? 'text-amber-400 glow-text' : 'text-stone-400 hover:text-amber-300'
                  }`}
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button - larger touch area */}
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="md:hidden text-stone-300 focus:outline-none p-2 rounded-lg hover:bg-stone-800/30 active:bg-stone-800/50 transition-all"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-abyss-deep/95 backdrop-blur-lg z-40 transition-all duration-300 md:hidden ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        style={{ top: '64px' }}
      >
        <div className="flex flex-col h-full">
          <div className="flex flex-col space-y-2 p-6">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleClick(e, item.href)}
                className="text-stone-300 hover:text-amber-400 text-xl tracking-wide font-serif transition py-4 px-4 border-l-2 border-transparent hover:border-amber-500 active:bg-stone-800/30 rounded-r-lg"
              >
                {item.name}
              </a>
            ))}
          </div>
          
          {/* Mobile menu footer */}
          <div className="mt-auto p-6 border-t border-amber-800/30">
            <div className="flex items-center justify-center gap-2 text-stone-500 text-xs">
              <Bird size={14} />
              <span>Abyss Depth, Wings High</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;