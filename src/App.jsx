import React, { useState } from 'react';
import Navbar from './components/Navbar';
import GlobalEnvironment from './components/environments/GlobalEnvironment';
import Hero from './components/Hero';
import About from './components/About';
import EditorialBanner from './components/EditorialBanner';
import Skills from './components/Skills';
import Projects from './components/Projects';
import ExperienceTimeline from './components/ExperienceTimeline';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CursorFollower from './components/CursorFollower';
import ResumeModal from './components/ResumeModal';
import MobileBottomNav from './components/MobileBottomNav';
import './App.css';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#FFFFFF] overflow-x-clip max-lg:pb-20">
      {/* Global Studio Environment (Base, Tiled Grain, Vignette) */}
      <GlobalEnvironment />

      {/* Purposeful Desktop Pointer Follower */}
      <CursorFollower />

      {/* Minimal Top Navigation */}
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      {/* Main Editorial & Interactive Flow */}
      <main className="relative z-10">
        <Hero />
        <About />
        <EditorialBanner />
        <Skills />
        <Projects />
        <ExperienceTimeline />
        <Certificates />
        <Contact onOpenResume={() => setResumeOpen(true)} />
      </main>

      {/* Closing Footer */}
      <Footer />

      {/* Mobile-First Bottom Quick Navigation Dock */}
      <MobileBottomNav />

      {/* Formatted Resume Modal (Strictly Preserved) */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />
    </div>
  );
}
