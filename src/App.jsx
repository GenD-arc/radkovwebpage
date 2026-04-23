// src/App.jsx
import React, { useEffect, useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import LoreSection from './components/LoreSection';
import MembersSection from './components/MembersSection';
import Footer from './components/Footer';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-abyss">
      <div className="fixed inset-0 pointer-events-none bg-abyssal-glow z-0" />
      <div className="fixed inset-0 pointer-events-none bg-vignette z-0" />
      
      <Navigation isScrolled={scrolled} />
      
      <main className="relative z-10">
        <Hero />
        <AboutSection />
        <LoreSection />
        <MembersSection />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;