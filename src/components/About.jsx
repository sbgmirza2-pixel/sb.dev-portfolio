import React from 'react';
import { motion } from 'framer-motion';
import { Code, Eye, RefreshCw, Zap, Trophy, Layout, ShieldCheck, Heart } from 'lucide-react';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 70, damping: 14 },
    },
  };

  const statCards = [
    {
      icon: Layout,
      title: 'Modern Frontend UI',
      description: 'Building responsive React & Next.js web applications with smooth Framer Motion animations.',
      color: 'border-neon-purple/20 text-purple-400 group-hover:border-neon-purple/50',
    },
    {
      icon: Code,
      title: 'Scalable Backend APIs',
      description: 'Designing Node.js & Express RESTful/GraphQL microservices with JWT security & validation.',
      color: 'border-neon-cyan/20 text-cyan-400 group-hover:border-neon-cyan/50',
    },
    {
      icon: Zap,
      title: 'Database Architecture',
      description: 'Architecting relational PostgreSQL & NoSQL MongoDB databases with optimized indexing.',
      color: 'border-pink-500/20 text-pink-400 group-hover:border-pink-500/50',
    },
    {
      icon: ShieldCheck,
      title: 'DevOps & Deployment',
      description: 'Containerizing apps with Docker, CI/CD pipelines, AWS/Vercel serverless deployments.',
      color: 'border-emerald-500/20 text-emerald-400 group-hover:border-emerald-500/50',
    },
  ];

  return (
    <section 
      id="about" 
      className="py-20 relative overflow-hidden flex items-center justify-center"
    >
      <div className="absolute top-[35%] right-[-10%] w-[250px] h-[250px] bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 z-10 relative">
        
        {/* Title details */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight mb-4">
              Behind The <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan text-glow-purple">Engineer</span>
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto rounded-full" />
            <p className="text-slate-400 font-mono text-xs md:text-sm mt-4 tracking-wide uppercase">
              Full Stack Mission / Microservices / System Design
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Col */}
          <motion.div 
            className="lg:col-span-6 space-y-6 text-left"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <motion.h3 
              className="text-2xl font-display font-bold text-white tracking-wide"
              variants={itemVariants}
            >
              Architecting End-to-End Full-Stack Applications from Backend to Pixel-Perfect UI
            </motion.h3>

            <motion.p 
              className="text-slate-300 text-sm md:text-base leading-relaxed font-light"
              variants={itemVariants}
            >
              As a Full Stack Software Engineer, I bridge the gap between complex server-side architectures and delightful client-side user experiences. I take full ownership of the technology stack—from database schema modeling and RESTful/GraphQL API engineering to responsive client interfaces.
            </motion.p>

            <motion.p 
              className="text-slate-300 text-sm md:text-base leading-relaxed font-light"
              variants={itemVariants}
            >
              Whether it's building real-time WebSockets dashboards, securing JWT authentication flows, or optimizing PostgreSQL query benchmarks, my focus is delivering maintainable, scalable, and production-ready applications.
            </motion.p>

            {/* Quick Metrics */}
            <motion.div 
              className="grid grid-cols-3 gap-4 pt-4 text-center md:text-left"
              variants={itemVariants}
            >
              <div className="glass-panel p-4 rounded-xl border border-white/5 bg-space-gray/10">
                <p className="text-2xl md:text-3xl font-display font-black text-white text-glow-purple">12+</p>
                <p className="text-slate-400 font-mono text-[10px] md:text-xs mt-1 uppercase tracking-wider">Full Stack Apps</p>
              </div>
              <div className="glass-panel p-4 rounded-xl border border-white/5 bg-space-gray/10">
                <p className="text-2xl md:text-3xl font-display font-black text-white text-glow-cyan">99.9%</p>
                <p className="text-slate-400 font-mono text-[10px] md:text-xs mt-1 uppercase tracking-wider">API Uptime</p>
              </div>
              <div className="glass-panel p-4 rounded-xl border border-white/5 bg-space-gray/10">
                <p className="text-2xl md:text-3xl font-display font-black text-white text-glow-purple">800+</p>
                <p className="text-slate-400 font-mono text-[10px] md:text-xs mt-1 uppercase tracking-wider">Git Commits</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Cards Col */}
          <motion.div 
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={containerVariants}
          >
            {statCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="group glass-panel p-6 rounded-2xl border bg-space-gray/20 glass-panel-hover"
                >
                  <div className={`p-3 rounded-lg bg-white/5 w-fit ${card.color} mb-4 transition-all duration-300`}>
                    <Icon size={24} />
                  </div>
                  <h4 className="text-lg font-display font-bold text-white mb-2">{card.title}</h4>
                  <p className="text-slate-400 text-xs md:text-sm leading-relaxed font-normal">{card.description}</p>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
