import React, { useState, useEffect } from 'react';
import ParticleBackground from './components/ParticleBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import About from './components/About';
import BentoGrid from './components/BentoGrid';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ExperienceTimeline from './components/ExperienceTimeline';
import Contact from './components/Contact';
import Footer from './components/Footer';
import InteractiveTerminal from './components/InteractiveTerminal';
import ResumeModal from './components/ResumeModal';
import CommandPalette from './components/CommandPalette';
import ScrollProgressBar from './components/ScrollProgressBar';
import CustomCursor from './components/CustomCursor';
import ScrollInformationHUD from './components/ScrollInformationHUD';
import ScrollSpyNav from './components/ScrollSpyNav';
import './App.css';

export default function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  useEffect(() => {
    const handleOpenPalette = () => setCommandPaletteOpen(true);
    window.addEventListener('open-command-palette', handleOpenPalette);
    return () => window.removeEventListener('open-command-palette', handleOpenPalette);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#0b0f19] text-slate-100 selection:bg-indigo-600 selection:text-white overflow-x-hidden">
      {/* Scroll Progress Bar at very top */}
      <ScrollProgressBar />

      {/* Modern Precision Following Cursor */}
      <CustomCursor />

      {/* Technical Blueprint & AI Network Background */}
      <ParticleBackground />

      {/* Vertical Navigation Rail */}
      <ScrollSpyNav />

      {/* Current Section Context Indicator */}
      <ScrollInformationHUD />

      {/* Navigation Header with Command Palette Trigger */}
      <Navbar 
        onOpenTerminal={() => setTerminalOpen(true)} 
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
      />

      {/* Main Portfolio Content */}
      <main className="relative z-10">
        <Hero 
          onOpenTerminal={() => setTerminalOpen(true)}
          onOpenResumeModal={() => setResumeOpen(true)}
        />
        
        {/* Tech Marquee Strip */}
        <TechMarquee />

        <About />

        {/* Engineering & Architecture Overview */}
        <BentoGrid />

        <Skills />
        <Projects />
        <ExperienceTimeline />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Command Palette (Ctrl+K) */}
      <CommandPalette 
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onOpenTerminal={() => {
          setCommandPaletteOpen(false);
          setTerminalOpen(true);
        }}
        onOpenResume={() => {
          setCommandPaletteOpen(false);
          setResumeOpen(true);
        }}
      />

      {/* Interactive Developer CLI */}
      <InteractiveTerminal 
        isOpen={terminalOpen} 
        onClose={() => setTerminalOpen(false)} 
      />

      {/* Full Resume / CV Modal */}
      <ResumeModal 
        isOpen={resumeOpen} 
        onClose={() => setResumeOpen(false)} 
      />
    </div>
  );
}
