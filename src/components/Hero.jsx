import React from 'react';
import { ArrowDown, Bird } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background effects - reduced opacity on mobile */}
      <div className="absolute inset-0 opacity-10 md:opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 md:w-96 md:h-96 rounded-full bg-amber-900/20 blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 md:w-[500px] md:h-[500px] rounded-full bg-deepwater/30 blur-3xl animate-float" />
      </div>
      
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
        <div className="overflow-hidden mb-3 md:mb-4">
          <span className="inline-block text-amber-500/90 tracking-[0.2em] md:tracking-[0.3em] text-xs md:text-sm font-light uppercase">
            Radkov Familia
          </span>
        </div>
        
        {/* Responsive font sizes */}
        <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tighter text-stone-100 leading-[1.1] md:leading-none mb-4 md:mb-6 drop-shadow-2xl">
          <span className="block">AVISTROM</span>
          <span className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-amber-400/80 mt-2 md:mt-3 italic block">
            Abyssal Mansion
          </span>
        </h1>
        
        <div className="w-16 md:w-24 h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto my-6 md:my-8" />
        
        <p className="text-stone-300 text-base sm:text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed px-2">
          Abyss Depth, Wings High.
          <br className="block sm:hidden" />
          Our name screams: Dominant Line.
          <br className="hidden sm:block" />
          Our crown is made of Air.
        </p>
        
        <div className="mt-8 md:mt-12 flex justify-center">
          <button className="group px-6 sm:px-8 py-2.5 sm:py-3 border border-amber-600/60 rounded-sm hover:bg-amber-800/20 active:bg-amber-800/40 transition-all duration-300 flex items-center gap-2 touch-manipulation">
            <span className="text-amber-400 tracking-wider text-xs sm:text-sm">ENTER THE VOID</span>
            <ArrowDown size={16} className="group-hover:translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
      
      {/* Scroll indicator - hidden on very small screens */}
      <div className="absolute bottom-4 sm:bottom-8 left-0 right-0 flex justify-center animate-bounce hidden sm:flex">
        <div className="w-5 h-8 sm:w-6 sm:h-10 rounded-full border border-amber-500/40 flex justify-center">
          <div className="w-1 h-1.5 sm:h-2 bg-amber-500/70 rounded-full mt-1.5 sm:mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;