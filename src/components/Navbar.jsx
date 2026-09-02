import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, User, Cpu, Briefcase, Milestone, Star, Mail } from 'lucide-react';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');

  const navItems = [
    { id: 'hero', label: 'Home', icon: Home },
    { id: 'about', label: 'About', icon: User },
    { id: 'skills', label: 'Skills', icon: Cpu },
    { id: 'projects', label: 'Projects', icon: Briefcase },
    { id: 'experience', label: 'Experience', icon: Milestone },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      /* FIX: className se '-translate-x-1/2' hata diya hai taake Framer Motion ke x: '-50%' se clash na ho */
      className="fixed top-6 left-1/2 z-40 w-[92%] max-w-3xl"
      initial={{ y: -100, opacity: 0, x: '-50%' }}
      animate={{ y: 0, opacity: 1, x: '-50%' }}
      transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.2 }}
    >
      <nav className="glass-panel px-3 sm:px-5 py-2.5 rounded-full flex justify-between items-center bg-space-gray/40 backdrop-blur-xl border border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.4)]">

        {/* Logo / Brand Name */}
        <div
          onClick={() => scrollToSection('hero')}
          className="cursor-pointer font-display font-black text-sm tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan select-none hidden sm:block mr-4 shrink-0"
        >
          SB.Dev
        </div>

        {/* Links Menu */}
        <div className="flex flex-1 sm:flex-initial gap-1 sm:gap-2 md:gap-3 items-center justify-between sm:justify-end">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;

            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-2 sm:px-3 py-1.5 rounded-full text-xs md:text-sm font-medium transition-colors duration-300 flex items-center gap-1 sm:gap-1.5 select-none cursor-pointer shrink-0 ${isActive ? 'text-[#f8fafc]' : 'text-slate-400 hover:text-slate-200'
                  }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-pill"
                    className="absolute inset-0 bg-gradient-to-r from-neon-purple/25 to-neon-cyan/25 border border-neon-cyan/35 rounded-full z-0 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon size={14} className={`relative z-10 ${isActive ? 'text-neon-cyan' : 'text-slate-400'}`} />
                <span className="relative z-10 hidden xs:inline sm:inline md:inline">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </motion.header>
  );
}