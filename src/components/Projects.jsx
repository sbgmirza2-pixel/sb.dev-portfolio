import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ExternalLink, FolderDot, Code2, Users, User } from 'lucide-react';
import { CustomGithub } from './BrandIcons';

const projectsData = [
  {
    title: "Falcon Cast - Live Sports & Media Portal",
    description: "Full stack media streaming web portal & APK platform for live sports, IPTV channels, and VOD entertainment. Engineered with Next.js App Router, structured JSON-LD schema SEO, Lucide UI, and Vercel edge deployment.",
    tech: ["Next.js", "React 19", "Tailwind CSS", "Vercel", "SEO / Schema", "REST API"],
    liveLink: "https://falcon-alpha-sooty.vercel.app/",
    githubLink: "https://github.com/sbgmirza2-pixel",
    isTeamProject: false,
    teamRole: "Full Stack Solo"
  },
  {
    title: "Nova Store - Full Stack E-Commerce",
    description: "Full stack e-commerce platform built with React, Node.js, Express, and MongoDB. Features secure JWT authentication, cart persistence, RESTful API endpoints, and Stripe checkout integration.",
    tech: ["React 19", "Node.js", "Express", "MongoDB", "Tailwind CSS", "JWT"],
    liveLink: "https://elaborate-profiterole-3833f0.netlify.app/",
    githubLink: "https://github.com/sbgmirza2-pixel/nova.git",
    isTeamProject: false,
    teamRole: "Full Stack Solo"
  },
  {
    title: "Meridian Hospital & Healthcare System",
    description: "Full stack healthcare portal featuring online appointment scheduling, real-time doctor availability REST APIs, and patient record management built using React.js, Express, and PostgreSQL.",
    tech: ["React", "Express", "PostgreSQL", "REST API", "Tailwind CSS"],
    liveLink: "https://thriving-creponne-d13bdd.netlify.app/",
    githubLink: "https://github.com/sbgmirza2-pixel/meridian-hospital.git",
    isTeamProject: false,
    teamRole: "Full Stack Solo"
  },
  {
    title: "Maritime Shipping Academy Portal",
    description: "Enterprise full-stack learning management platform for maritime student registration, course tracking, and admin back-office services.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Vercel"],
    liveLink: "https://maritime-academy-frontend.vercel.app/",
    githubLink: "https://github.com/sbgmirza2-pixel/maritime-academy-frontend.git",
    isTeamProject: true,
    teamRole: "Full Stack Lead"
  },
  {
    title: "Noor Islamic Educational Portal",
    description: "Content-driven web application with optimized dynamic API fetching, server-side caching, and responsive media streaming.",
    tech: ["React", "Node.js", "REST APIs", "Tailwind CSS"],
    liveLink: "https://luxury-syrniki-1d4ae2.netlify.app/",
    githubLink: "https://github.com/sbgmirza2-pixel/noor-web.git",
    isTeamProject: false,
    teamRole: "Full Stack Solo"
  },
  {
    title: "CryptoPulse Real-Time Analytics",
    description: "Real-time cryptocurrency tracking platform leveraging WebSocket feeds, market API data aggregation, and interactive chart visualizations.",
    tech: ["React", "WebSockets", "Node.js", "Chart.js", "Tailwind CSS"],
    liveLink: "https://cryptoscop.netlify.app/",
    githubLink: "https://github.com/sbgmirza2-pixel/CryptoScope.git",
    isTeamProject: false,
    teamRole: "Full Stack Solo"
  }
];

function ProjectCard({ project, index }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  const handleMouseMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;
    
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative rounded-2xl glass-panel p-6 bg-space-gray/30 border border-white/5 shadow-2xl flex flex-col justify-between h-full pointer-events-auto transform-gpu transition-all duration-300 hover:border-neon-cyan/30"
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-neon-purple/0 to-neon-cyan/0 opacity-0 group-hover:from-neon-purple/5 group-hover:to-neon-cyan/8 group-hover:opacity-100 rounded-2xl blur-xl transition-all duration-500 pointer-events-none" />

      <div style={{ transform: 'translateZ(10px)' }} className="space-y-4">
        {/* Animated image placeholder */}
        <div className="relative h-44 w-full rounded-xl overflow-hidden bg-space-deep border border-white/5 flex items-center justify-center group-hover:border-neon-cyan/20 transition-all duration-300">
          
          {/* 👇 TEAM / COLLABORATIVE BADGE HERE */}
          <div className="absolute top-3 right-3 z-20">
            {project.isTeamProject ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-purple-500/20 border border-purple-500/40 text-[10px] font-mono text-purple-300 backdrop-blur-md shadow-[0_0_10px_rgba(168,85,247,0.2)]">
                <Users size={12} className="text-neon-purple" />
                {project.teamRole}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-[10px] font-mono text-cyan-300 backdrop-blur-md">
                <User size={12} className="text-neon-cyan" />
                {project.teamRole}
              </span>
            )}
          </div>

          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />
          <div className="absolute w-[150%] h-[150%] bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.1),transparent_60%)] group-hover:scale-110 transition-transform duration-700 pointer-events-none" />
          
          <svg className="w-full h-full opacity-35 group-hover:opacity-55 transition-opacity" viewBox="0 0 100 40">
            <line x1="0" y1="20" x2="35" y2="20" stroke="rgba(168,85,247,0.4)" strokeWidth="0.5" />
            <path d="M 35,20 L 40,8 L 45,32 L 50,15 L 53,24 L 56,20 H 100" fill="none" stroke="#06b6d4" strokeWidth="0.5" className="path-pulse" />
            <circle cx="56" cy="20" r="1.5" fill="#a855f7" className="animate-ping" />
          </svg>

          <div className="absolute flex flex-col items-center gap-1">
            <FolderDot size={28} className="text-purple-400/80 group-hover:text-neon-cyan transition-colors" />
            <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest">Telemetry active</span>
          </div>

          <div className="absolute top-3 left-3 flex gap-1.5 z-10">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
          </div>
        </div>

        <h3 className="text-xl font-display font-bold text-white tracking-wide group-hover:text-neon-cyan transition-colors select-none">
          {project.title}
        </h3>

        <p className="text-slate-400 text-xs md:text-sm font-light leading-relaxed select-none">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.tech.map((t) => (
            <span 
              key={t}
              className="px-2.5 py-0.5 rounded-md text-[10px] font-mono bg-white/5 border border-white/5 text-slate-350"
            >
              #{t}
            </span>
          ))}
        </div>
      </div>

      {/* Buttons */}
      <div 
        style={{ transform: 'translateZ(15px)' }} 
        className="flex gap-4 pt-6 border-t border-white/5 mt-4 z-10 relative"
      >
        <a
          href={project.githubLink || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2 px-3 rounded-lg border border-white/5 text-xs font-mono text-slate-300 hover:text-white hover:border-pink-500/30 hover:shadow-[0_0_12px_rgba(236,72,153,0.15)] bg-space-gray/10 hover:bg-space-gray/40 flex items-center justify-center gap-1.5 transition-all duration-300 cursor-pointer"
        >
          <CustomGithub size={14} />
          GitHub Repo
        </a>
        <a
          href={project.liveLink || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2 px-3 rounded-lg bg-gradient-to-r from-neon-purple to-neon-cyan text-xs font-mono text-white flex items-center justify-center gap-1.5 transition-all duration-300 hover:shadow-[0_0_15px_rgba(6,182,212,0.35)] cursor-pointer font-medium"
        >
          <ExternalLink size={14} />
          Live Demo
        </a>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section 
      id="projects" 
      className="py-20 relative overflow-hidden flex items-center justify-center"
    >
      <div className="absolute top-[40%] left-[-10%] w-[350px] h-[350px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[300px] h-[300px] bg-cyan-700/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 z-10 relative">
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight mb-4">
              Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan text-glow-purple">Projects</span>
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto rounded-full" />
            <p className="text-slate-400 font-mono text-xs md:text-sm mt-4 tracking-wide uppercase">
              Full Stack Applications & Microservices
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, idx) => (
            <ProjectCard key={project.title} project={project} index={idx} />
          ))}

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: projectsData.length * 0.1 }}
            className="group relative rounded-2xl dash-glow p-8 bg-space-gray/10 flex flex-col items-center justify-center text-center h-full min-h-[360px] border border-transparent shadow-2xl transition-all duration-300 pointer-events-auto"
            whileHover={{ 
              scale: 1.025,
              borderColor: 'rgba(168, 85, 247, 0.25)',
              boxShadow: '0 0 25px rgba(168, 85, 247, 0.15)',
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/5 to-cyan-500/5 rounded-2xl opacity-100 blur-[8px] pointer-events-none" />

            <div className="relative space-y-4 max-w-[220px]">
              <div className="w-16 h-16 rounded-full border border-purple-500/20 bg-space-deep flex items-center justify-center mx-auto text-purple-400 group-hover:scale-110 group-hover:text-neon-cyan group-hover:border-neon-cyan/35 transition-all duration-300">
                <Code2 size={28} className="animate-pulse" />
              </div>
              <h3 className="text-lg font-display font-extrabold text-white tracking-wide">
                + Launching New Project Soon...
              </h3>
              <p className="text-slate-500 text-xs font-mono">
                Currently refining code structures in the sandbox. Stay tuned.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}