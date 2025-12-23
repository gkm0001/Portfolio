
import React, { useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Cursor from './components/Cursor';

const App: React.FC = () => {
  useEffect(() => {
    // Smooth scroll handling for non-traditional sections
    const handleScroll = () => {
      // Logic for scroll parallax or custom animations if needed
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="relative bg-[#09090b]">
      {/* Visual background noise/texture */}
      <div className="fixed inset-0 pointer-events-none z-[0] opacity-[0.03] overflow-hidden">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <filter id="noiseFilter">
            <feTurbulence 
              type="fractalNoise" 
              baseFrequency="0.65" 
              numOctaves="3" 
              stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>

      <Cursor />
      
      {/* Custom Sticky Navigation - Only appears after hero */}
      <nav className="fixed top-0 left-0 w-full z-[50] mix-blend-difference px-6 py-6 md:px-12 pointer-events-none">
        <div className="flex justify-between items-center w-full">
          <div className="font-bold text-xl tracking-tighter pointer-events-auto">
            ARCH<span className="text-zinc-500 italic">.</span>
          </div>
          <div className="flex gap-8 font-mono text-[10px] uppercase tracking-widest pointer-events-auto hidden md:flex">
            <a href="#about" className="hover:text-blue-500 transition-colors">01. Identity</a>
            <a href="#projects" className="hover:text-blue-500 transition-colors">02. Artifacts</a>
            <a href="#contact" className="hover:text-blue-500 transition-colors">03. Connection</a>
          </div>
        </div>
      </nav>

      <div className="relative z-[10]">
        <Hero />
        <div id="about"><About /></div>
        <Skills />
        <div id="projects"><Projects /></div>
        <Journey />
        <div id="contact"><Contact /></div>
      </div>
    </main>
  );
};

export default App;
