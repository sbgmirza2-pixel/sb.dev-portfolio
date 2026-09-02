import React from 'react';
import InteractiveStars from './components/InteractiveStars';
import FloatingCursor from './components/FloatingCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SkillsCloud from './components/SkillsCloud';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import InternshipFeature from './components/InternshipFeature';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#05070a] text-slate-100 selection:bg-neon-purple/35 selection:text-white">
      
      {/* 1. Hardware Accelerated Particle Engines */}
      <InteractiveStars />
      <FloatingCursor />

      {/* 2. Fixed Floating Capsule UI Nav */}
      <Navbar />

      {/* 3. Main Body Viewports */}
      <main className="relative z-10">
        <Hero />
        <About />
        <SkillsCloud />
        <Projects />
        <InternshipFeature />
        <Experience />
        <Reviews />
        <Contact />
      </main>

      
      {/* 4.  Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#07090e]/80 backdrop-blur-xl pt-12 pb-8 overflow-hidden">
        
        {/* Subtle Ambient Glow behind footer */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[100px] bg-gradient-to-r from-neon-purple/10 via-neon-cyan/10 to-transparent blur-[80px] pointer-events-none" />

        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start justify-between pb-8 border-b border-white/5">
            
            {/* Column 1: Brand & Status */}
            <div className="space-y-3 text-left">
              <span className="font-display font-black text-lg tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan">
                SB.DEV
              </span>
              <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
                Full Stack Software Engineer crafting high-performance end-to-end web applications & scalable APIs.
              </p>

              {/* Status Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-mono text-emerald-400 mt-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Open for Full Stack Roles & Freelance
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="flex flex-col space-y-2 text-left md:text-center">
              <span className="text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-1">
                Navigation
              </span>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs font-mono text-slate-400 md:justify-center">
                <a href="#about" className="hover:text-neon-cyan transition-colors">About</a>
                <a href="#skills" className="hover:text-neon-cyan transition-colors">Skills</a>
                <a href="#projects" className="hover:text-neon-cyan transition-colors">Projects</a>
                <a href="#experience" className="hover:text-neon-cyan transition-colors">Experience</a>
                <a href="#reviews" className="hover:text-neon-cyan transition-colors">Reviews</a>
                <a href="#contact" className="hover:text-neon-cyan transition-colors">Contact</a>
              </div>
            </div>

            {/* Column 3: Tech Stack & Socials */}
            <div className="space-y-3 text-left md:text-right">
              <span className="text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider block">
                Connect & Stack
              </span>
              
              {/* Tech Stack Info */}
              <p className="text-[11px] text-slate-500 font-mono">
                Built with React v19 • Tailwind CSS • Framer Motion
              </p>

              {/* Social Links */}
              <div className="flex items-center gap-3 md:justify-end pt-1">
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 text-xs font-mono rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-slate-300 transition-all hover:text-white"
                >
                  GitHub ↗
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 text-xs font-mono rounded-lg bg-blue-600/10 border border-blue-500/20 text-blue-400 hover:bg-blue-600/20 transition-all"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>

          </div>

          {/* Bottom Copyright Strip */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono text-slate-500">
            <p>© {new Date().getFullYear()} Saleha Baig. All rights reserved.</p>
            <p className="text-slate-600">Designed & coded with precision ✨</p>
          </div>

        </div>
      </footer>

    </div>
  );
}
