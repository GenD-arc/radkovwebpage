import React from 'react';
import { Crown, Anchor, Eye, Moon } from 'lucide-react';

const MembersSection = () => {
  const members = [
    { name: 'Fæbryllinore', title: 'Mother Beckon', role: 'Vortexlore', icon: <Crown size={24} />, color: 'from-amber-800 to-amber-600' },
    { name: 'Sera Vellichor', title: 'Keeper of Echoes', role: 'Lore Master', icon: <Eye size={24} />, color: 'from-stone-700 to-stone-500' },
    { name: 'Doran Tidebreaker', title: 'Navigator Primus', role: 'Expedition Lead', icon: <Anchor size={24} />, color: 'from-cyan-900 to-cyan-700' },
    { name: 'Morwenna Dusk', title: 'Void Scribe', role: 'Chronicler', icon: <Moon size={24} />, color: 'from-indigo-900 to-indigo-700' }
  ];

  return (
    <section id="members" className="py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-12 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-stone-100 font-bold tracking-wide">
            RADKOV FAMILIA
          </h2>
          <div className="w-16 md:w-20 h-[1px] bg-amber-600/50 mx-auto mt-4 md:mt-5 mb-3 md:mb-4" />
          <p className="text-stone-400 text-sm md:text-base max-w-2xl mx-auto px-2">Those who bear the mark of the abyss</p>
        </div>
        
        {/* Responsive grid - 1 on mobile, 2 on tablet, 4 on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
          {members.map((member, idx) => (
            <div key={idx} className="group relative abyss-border rounded-sm overflow-hidden bg-black/30 hover:bg-black/50 transition-all duration-300 card-hover">
              <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${member.color}`} />
              <div className="p-4 sm:p-5 md:p-6 text-center">
                <div className={`inline-flex p-2.5 sm:p-3 rounded-full bg-gradient-to-br ${member.color} bg-opacity-20 mb-3 sm:mb-4 shadow-lg`}>
                  <div className="text-stone-200">{member.icon}</div>
                </div>
                <h3 className="font-serif text-lg sm:text-xl text-amber-300 font-semibold break-words">{member.name}</h3>
                <p className="text-amber-500/70 text-[10px] sm:text-xs tracking-wider mt-1 uppercase">{member.title}</p>
                <div className="mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-amber-800/30">
                  <span className="text-stone-400 text-xs sm:text-sm">{member.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 sm:mt-16 md:mt-20 text-center text-stone-500 text-xs sm:text-sm italic border-t border-amber-900/30 pt-8 sm:pt-10 px-4">
          <p>"Rads : abyss depth, wings high. Abyssine Eminence."</p>
        </div>
      </div>
    </section>
  );
};

export default MembersSection;