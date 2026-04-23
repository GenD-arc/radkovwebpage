import React from 'react';

const AboutSection = () => {
  return (
    <section id="profundum" className="py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-12 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-stone-100 font-bold tracking-wide">
            PROFUNDUM
          </h2>
          <div className="w-16 md:w-20 h-[1px] bg-amber-600/50 mx-auto mt-4 md:mt-5 mb-3 md:mb-4" />
          <p className="text-amber-400/80 text-xs md:text-sm tracking-[0.15em] md:tracking-[0.2em] uppercase px-2">
            Where the Abyss Meets the Sky
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
          <div className="space-y-4 md:space-y-6 order-2 md:order-1">
            <p className="text-stone-300 leading-relaxed text-base sm:text-lg">
              Between the crushing eternal night and the boundless sky, the <span className="text-stone-400 font-medium border-b border-stone-600">Radkov Familia</span> soars through the threshold of abyssal depths and avian realms. We are chroniclers of the drowned skies, cartographers of the sunken cathedrals where seabirds nest among forgotten spires.
            </p>
            <p className="text-stone-400 leading-relaxed text-sm sm:text-base">
              The Abyssal Zone is not merely a place — it's a covenant between the depths and the heights. Those who bear the mark navigate the pressure realms where ancient leviathans slumber beneath storm-bird migrations. Through roleplaying, we map the unknowable — from the darkest trenches to the highest thermals.
            </p>
            
            {/* Stats - responsive grid on mobile */}
            <div className="pt-4 grid grid-cols-3 gap-3 sm:gap-6">
              <div className="text-center sm:text-left">
                <div className="text-2xl sm:text-3xl font-serif text-stone-400">200+</div>
                <div className="text-[10px] sm:text-xs text-stone-500 uppercase tracking-wide">Dives recorded</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-2xl sm:text-3xl font-serif text-stone-400">∞</div>
                <div className="text-[10px] sm:text-xs text-stone-500 uppercase tracking-wide">Flight paths</div>
              </div>
              <div className="text-center sm:text-left">
                <div className="text-2xl sm:text-3xl font-serif text-stone-400">6</div>
                <div className="text-[10px] sm:text-xs text-stone-500 uppercase tracking-wide">Expeditions</div>
              </div>
            </div>
          </div>
          
          {/* Quote box - appears first on mobile */}
          <div className="relative group order-1 md:order-2 mb-6 md:mb-0">
            <div className="absolute -inset-1 bg-gradient-to-r from-amber-800/20 to-transparent rounded-sm blur-md group-hover:blur-lg transition" />
            <div className="relative bg-black/40 border border-amber-900/40 p-5 sm:p-6 rounded-sm backdrop-blur-sm">
              <div className="font-serif text-3xl sm:text-4xl text-amber-500/70 mb-3 sm:mb-4 italic">"</div>
              <p className="text-stone-200 italic leading-relaxed text-sm sm:text-base">
                "In the abyss, light bends and memories dissolve. In the skies, winds carry forgotten hymns. But only where sea meets horizon does the true story emerge."
              </p>
              <div className="mt-4 sm:mt-6 text-right text-stone-400/70 text-xs sm:text-sm flex items-center justify-end gap-2">
                <span>— Covenant of the Stormfeather</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;