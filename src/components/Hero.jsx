import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Sparkles, Send } from 'lucide-react';
import { CustomGithub, CustomLinkedin } from './BrandIcons';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 80, damping: 15 },
    },
  };

  const socialLinks = [
    {
      icon: CustomLinkedin,
      url: 'https://www.linkedin.com/in/saleha-baig-0623523b3',
      color: 'hover:text-cyan-400 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)]',
      label: 'LinkedIn',
    },
    {
      icon: CustomGithub,
      url: 'https://github.com/saleha-baig',
      color: 'hover:text-pink-400 hover:shadow-[0_0_15px_rgba(236,72,153,0.4)]',
      label: 'GitHub',
    },
  ];

  return (
    <section 
      id="hero" 
      className="min-h-screen relative flex items-center justify-center pt-24 md:pt-32 pb-16 overflow-hidden"
    >
      {/* Background glowing nebulas */}
      <div className="absolute top-[20%] left-[10%] w-[300px] h-[300px] bg-purple-500/10 rounded-full blur-[100px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-[120px] animate-nebula-pulse pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Column 1: Info and Text Details */}
          <motion.div 
            className="lg:col-span-7 text-left space-y-6 z-20 relative"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Status Pill */}
            <motion.div 
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-cyan-300 font-medium tracking-wide uppercase shadow-[0_4px_20px_rgba(0,0,0,0.15)]"
              variants={itemVariants}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
              </span>
              <Sparkles size={12} className="text-purple-400 animate-spin-slow inline" />
              Available for Freelance & Full-time Roles
            </motion.div>

            {/* Main Headline */}
            <motion.div className="space-y-2 select-none" variants={itemVariants}>
              <p className="font-mono text-sm md:text-base text-purple-400 font-bold uppercase tracking-[0.25em]">
                Hey, I am
              </p>
              <h1 className="text-5xl md:text-7xl font-display font-black tracking-tight text-white leading-none">
                Saleha <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple via-pink-400 to-neon-cyan text-glow-purple">Baig</span>
              </h1>
              <h2 className="text-xl md:text-3xl font-display font-semibold tracking-wide text-slate-300">
                Full Stack Software Engineer
              </h2>
            </motion.div>

            {/* Tech Chips */}
            <motion.div className="flex flex-wrap gap-2" variants={itemVariants}>
              {['React 19 / Next.js', 'Node.js & Express', 'PostgreSQL / MongoDB', 'REST & GraphQL APIs', 'Tailwind CSS', 'Docker & Cloud'].map((tech) => (
                <span 
                  key={tech} 
                  className="px-3.5 py-1 rounded-md text-xs font-semibold bg-space-gray/80 border border-white/5 text-slate-300 select-none shadow-[2px_2px_10px_rgba(0,0,0,0.2)] hover:border-neon-cyan/45 hover:text-white transition-all duration-300 pointer-events-auto"
                >
                  {tech}
                </span>
              ))}
            </motion.div>

            {/* Biography */}
            <motion.p 
              className="text-slate-300 text-sm md:text-base leading-relaxed max-w-xl font-normal"
              variants={itemVariants}
            >
              I'm a Full Stack Software Engineer passionate about crafting end-to-end web applications. From pixel-perfect React/Next.js interfaces to scalable Node.js microservices, REST/GraphQL APIs, and robust database architectures, I build high-performance web systems tailored for business growth.
            </motion.p>

            {/* Location */}
            <motion.div 
              className="flex items-center gap-2 text-slate-400 font-mono text-xs md:text-sm"
              variants={itemVariants}
            >
              <MapPin size={16} className="text-neon-cyan animate-bounce" />
              <span>Karachi, Pakistan</span>
            </motion.div>

            {/* Social Media Link Icons and Mail CTA */}
            <motion.div 
              className="flex flex-wrap items-center gap-4 pt-2 relative z-30 pointer-events-auto"
              variants={itemVariants}
            >
              {/* Primary Contact Button */}
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="group relative px-6 py-3 bg-gradient-to-r from-neon-purple to-neon-cyan text-white text-sm font-semibold rounded-full flex items-center gap-2 shadow-[0_4px_20px_rgba(168,85,247,0.3)] hover:shadow-[0_4px_30px_rgba(6,182,212,0.55)] cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all duration-300 z-10"
              >
                Let's Connect
                <Send size={15} className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              {/* Glowing social icons */}
              <div className="flex gap-3 relative z-30">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`relative flex items-center justify-center w-11 h-11 rounded-full glass-panel text-slate-300 shadow-[0_4px_15px_rgba(0,0,0,0.15)] hover:scale-110 hover:-translate-y-1 transition-all duration-300 z-30 cursor-pointer border border-white/8 ${social.color}`}
                      title={social.label}
                      aria-label={social.label}
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Column 2: Center Attraction Cosmic Profile Image (SLIGHTLY MORE ENLARGED) */}
          <motion.div 
            className="lg:col-span-5 flex justify-center items-center py-8 lg:py-0 select-none"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 60, damping: 15, delay: 0.5 }}
          >
            
            {/* Outer Orbit Rings Wrapper */}
            <div className="relative w-[360px] h-[360px] md:w-[460px] md:h-[460px] flex items-center justify-center">
              
              {/* Outer Cyan Ring */}
              <div className="absolute inset-0 border border-dashed border-neon-cyan/40 rounded-full animate-orbit-cw pointer-events-none" />
              
              {/* Inner Purple Ring */}
              <div className="absolute inset-4 border border-neon-purple/30 rounded-full animate-orbit-ccw pointer-events-none" />
              
              {/* Expanding orbit pulsers */}
              <div className="absolute inset-10 bg-gradient-to-tr from-neon-purple/5 to-cyan-500/5 rounded-full blur-[10px] animate-pulse-slow pointer-events-none" />
              
              {/* Satellites */}
              <motion.div 
                className="absolute w-4 h-4 bg-neon-cyan rounded-full shadow-[0_0_18px_#06b6d4] pointer-events-none"
                animate={{
                  x: [0, 210, 0, -210, 0],
                  y: [-210, 0, 210, 0, -210],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 16,
                  ease: "linear"
                }}
              />
              <motion.div 
                className="absolute w-3 h-3 bg-neon-purple rounded-full shadow-[0_0_18px_#a855f7] pointer-events-none"
                animate={{
                  x: [0, -175, 0, 175, 0],
                  y: [175, 0, -175, 0, 175],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 12,
                  ease: "linear"
                }}
              />

              {/* Main Avatar Card */}
              <div className="relative w-[260px] h-[260px] md:w-[330px] md:h-[330px] rounded-full overflow-hidden p-1.5 bg-gradient-to-tr from-neon-purple via-white/10 to-neon-cyan shadow-[0_20px_60px_rgba(168,85,247,0.4)] animate-float-slow">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-[#07090d]">
                  
                  {/* Glass shimmer overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/15 to-transparent -translate-x-full animate-[shimmer_5s_infinite] pointer-events-none z-10" />
                  
                  <img
                    src="/saleha.jpg"
                    alt="Saleha Baig"
                    className="w-full h-full object-cover rounded-full"
                    loading="eager"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-space-deep/40" />
                </div>
              </div>

              {/* Orbital Glow Blobs */}
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-neon-purple/20 rounded-full blur-xl animate-bounce pointer-events-none" />
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-neon-cyan/20 rounded-full blur-xl animate-pulse pointer-events-none" />

            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}