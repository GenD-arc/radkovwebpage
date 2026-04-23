import React, { useState } from 'react';
import { Compass, Skull, Waves, ScrollText } from 'lucide-react';

const LoreSection = () => {
  const [activeTab, setActiveTab] = useState('sear');
  
  const loreContent = {
    sear: {
      title: 'The Origin',
      icon: <Waves size={20} />,
      content: 'Established on January 18, 2024 alongside the first generation. Especially the bearing beckon motherhood of Radkovétti Spadarchcrypté. The Sear is the primordial event that birthed the Familia. It was a cataclysmic convergence of abyssal storms and avian migrations, where the first members were marked by the pressure and took flight into the unknown. The Sear is both a literal and metaphorical origin story, symbolizing the moment when the depths and heights collided to create something new.'
    },
    leviathan: {
      title: 'Creatress',
      icon: <Skull size={20} />,
      content: 'Mutated as the original owner hereby attached the following notices that are prescribed to our familia. It solidified that the owner created this fam according to her own surname and no one is affected by the surname created. It was originally made.'
    },
    artifacts: {
      title: 'Virtue of the Deep',
      icon: <ScrollText size={20} />,
      content: 'Radkovétti stands for strong bond, respect, devotion and endless sharing of learnings. It is dedicated to persons without home, an all around rpier such as Editors, Writers, Artists, Bloggers and etc. Considering the status of every member, she made an equal opportunity to give their strength to hold onto that particular activity. For the important matter, Radkovétti Fam is promoting the editing and writing fortes. However, vulgar words and bold manners are strictly prohibited due to the point of view of the councils, especially the owner that comes from the words you use in order to maintain decent communication with other members, not just a member of this familia but also in the outside of this Casa.'
    }
  };

  return (
    <section id="lore" className="py-16 sm:py-20 md:py-28 px-4 sm:px-6 md:px-12 bg-abyss-deep/30 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-stone-100 font-bold tracking-wide">
            ABYSSAL LORE
          </h2>
          <div className="w-16 md:w-20 h-[1px] bg-amber-600/50 mx-auto mt-4 md:mt-5 mb-3 md:mb-4" />
          <p className="text-stone-400 text-sm md:text-base max-w-2xl mx-auto px-2">Chronicles from the pressure realm</p>
        </div>
        
        {/* Mobile-friendly tabs - horizontal scroll on small screens */}
        <div className="flex flex-nowrap md:flex-wrap justify-start md:justify-center gap-2 sm:gap-3 mb-6 md:mb-12 border-b border-amber-800/30 pb-4 overflow-x-auto scrollbar-hide">
          <button 
            onClick={() => setActiveTab('sear')}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 md:px-6 py-1.5 sm:py-2 rounded-sm transition-all whitespace-nowrap touch-manipulation ${
              activeTab === 'sear' ? 'bg-amber-800/40 text-amber-300 border-b-2 border-amber-500' : 'text-stone-400 hover:text-amber-400/70'
            }`}
          >
            <Waves size={16} className="hidden xs:inline" /> 
            <span className="text-xs sm:text-sm">The Origin</span>
          </button>
          <button 
            onClick={() => setActiveTab('leviathan')}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 md:px-6 py-1.5 sm:py-2 rounded-sm transition-all whitespace-nowrap touch-manipulation ${
              activeTab === 'leviathan' ? 'bg-amber-800/40 text-amber-300 border-b-2 border-amber-500' : 'text-stone-400 hover:text-amber-400/70'
            }`}
          >
            <Skull size={16} className="hidden xs:inline" /> 
            <span className="text-xs sm:text-sm">Creatress</span>
          </button>
          <button 
            onClick={() => setActiveTab('artifacts')}
            className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 md:px-6 py-1.5 sm:py-2 rounded-sm transition-all whitespace-nowrap touch-manipulation ${
              activeTab === 'artifacts' ? 'bg-amber-800/40 text-amber-300 border-b-2 border-amber-500' : 'text-stone-400 hover:text-amber-400/70'
            }`}
          >
            <ScrollText size={16} className="hidden xs:inline" /> 
            <span className="text-xs sm:text-sm">Virtue of the Deep</span>
          </button>
        </div>
        
        {/* Content card - responsive padding */}
        <div className="abyss-border rounded-md p-5 sm:p-6 md:p-8 lg:p-12 bg-black/30 card-hover">
          <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
            <div className="text-amber-500">{loreContent[activeTab].icon}</div>
            <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-amber-300">{loreContent[activeTab].title}</h3>
          </div>
          <p className="text-stone-300 leading-relaxed sm:leading-loose text-sm sm:text-base md:text-lg">
            {loreContent[activeTab].content}
          </p>
          <div className="mt-6 sm:mt-8 flex justify-end">
            <span className="text-[10px] sm:text-xs uppercase tracking-wider text-amber-600/70 flex items-center gap-1">
              <Compass size={12} /> Deep archive entry
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LoreSection;