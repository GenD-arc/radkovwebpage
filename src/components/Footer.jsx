import React from 'react';

const Footer = () => {
  return (
    <footer className="relative z-10 border-t border-amber-900/30 py-8 sm:py-12 px-4 sm:px-6 bg-abyss-deep/40">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
        {/* Logo section - center on mobile */}
        <div className="flex items-center gap-2 order-2 md:order-1">
          <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-amber-700/50" />
          <span className="font-serif text-base sm:text-lg tracking-wide text-stone-400">RADKOV</span>
          <span className="text-[10px] sm:text-xs text-amber-600/60 ml-1 sm:ml-2">© MMXXV</span>
        </div>
        
        {/* Links - wrap on mobile */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-[10px] sm:text-xs text-stone-500 uppercase tracking-wider order-1 md:order-2">
          <a href="#" className="hover:text-amber-400 transition py-1">The Covenant</a>
          <a href="#" className="hover:text-amber-400 transition py-1">Pressurize Logs</a>
          <a href="#" className="hover:text-amber-400 transition py-1">Descent Protocol</a>
        </div>
        
        {/* Tagline */}
        <div className="text-stone-600 text-[10px] sm:text-xs text-center order-3">
          Descend into the Zone — roleplaying beyond the veil
        </div>
      </div>
    </footer>
  );
};

export default Footer;