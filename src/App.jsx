import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import GlobalEnvironment from './components/environments/GlobalEnvironment';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ExperienceTimeline from './components/ExperienceTimeline';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CursorFollower from './components/CursorFollower';
import InteractiveTerminal from './components/InteractiveTerminal';
import ResumeModal from './components/ResumeModal';
import CommandPalette from './components/CommandPalette';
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
    <div className="relative min-h-screen bg-[#08090B] text-[#F2F4F8] overflow-x-hidden">
      {/* Global 5-Layer Studio Environment (Base, Grain, Rails, Vignette) */}
      <GlobalEnvironment />

      {/* Purposeful Desktop Pointer Follower */}
      <CursorFollower />

      {/* Minimal Top Navigation */}
      <Navbar
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Main Editorial Flow */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <ExperienceTimeline />
        <Certificates />
        <Contact onOpenTerminal={() => setTerminalOpen(true)} />
      </main>

      {/* Closing Footer */}
      <Footer />

      {/* Quick Navigation Command Palette (Ctrl+K) */}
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

      {/* Formatted Resume Modal */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
