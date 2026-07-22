import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Terminal, Flame, Database, Layers, Network, Compass, CheckCircle } from 'lucide-react';

export default function SkillsCloud() {
  const skills = [
    { name: 'React.js', icon: Cpu, color: 'text-cyan-400 group-hover:shadow-[0_0_15px_rgba(34,211,238,0.4)]' },
    { name: 'JavaScript (ES6+)', icon: Terminal, color: 'text-yellow-400 group-hover:shadow-[0_0_15px_rgba(250,204,21,0.4)]' },
    { name: 'Tailwind CSS', icon: Flame, color: 'text-sky-400 group-hover:shadow-[0_0_15px_rgba(14,165,233,0.4)]' },
    { name: 'HTML5', icon: Layers, color: 'text-orange-500 group-hover:shadow-[0_0_15px_rgba(249,115,22,0.4)]' },
    { name: 'CSS3', icon: Layers, color: 'text-blue-500 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]' },
    { name: 'Git', icon: Compass, color: 'text-red-500 group-hover:shadow-[0_0_15px_rgba(239,68,68,0.4)]' },
    { name: 'GitHub', icon: Terminal, color: 'text-slate-200 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.4)]' },
    { name: 'React Router', icon: Network, color: 'text-red-400 group-hover:shadow-[0_0_15px_rgba(248,113,113,0.4)]' },
    { name: 'REST API Integration', icon: Database, color: 'text-emerald-400 group-hover:shadow-[0_0_15px_rgba(52,211,153,0.4)]' },
    { name: 'Responsive Design', icon: Layers, color: 'text-teal-400 group-hover:shadow-[0_0_15px_rgba(45,212,191,0.4)]' },
    { name: 'Deployment', icon: CheckCircle, color: 'text-indigo-400 group-hover:shadow-[0_0_15px_rgba(129,140,248,0.4)]' },
    { name: 'Debugging', icon: Terminal, color: 'text-amber-400 group-hover:shadow-[0_0_15px_rgba(251,191,36,0.4)]' },
    { name: 'Reusable Components', icon: Cpu, color: 'text-purple-400 group-hover:shadow-[0_0_15px_rgba(168,85,247,0.4)]' },
    { name: 'State Management', icon: Database, color: 'text-pink-400 group-hover:shadow-[0_0_15px_rgba(244,114,182,0.4)]' },
  ];

  // Helper to generate a unique random floating animation for each pill
  const getFloatAnimation = (index) => {
    // Generate varying floating patterns based on index
    const directionsX = [0, index % 2 === 0 ? 6 : -6, 0, index % 3 === 0 ? -4 : 4, 0];
    const directionsY = [0, index % 2 === 0 ? -12 : 12, 0, index % 3 === 0 ? 8 : -8, 0];
    const duration = 6 + (index % 5) * 1.5; // durations between 6s and 12s
    const delay = (index % 4) * 0.4;

    return {
      animate: {
        x: directionsX,
        y: directionsY,
      },
      transition: {
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      },
    };
  };

  return (
    <section 
      id="skills" 
      className="py-20 relative overflow-hidden flex items-center justify-center"
    >
      <div className="absolute top-[10%] left-[-5%] w-[300px] h-[300px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-5%] w-[300px] h-[300px] bg-cyan-700/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 z-10 relative">
        
        {/* Title Details */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight mb-4">
              Cosmic <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan text-glow-purple">Skills Cloud</span>
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto rounded-full" />
            <p className="text-slate-400 font-mono text-xs md:text-sm mt-4 tracking-wide uppercase">
              Zero-Gravity Technology Ecosystem
            </p>
          </motion.div>
        </div>

        {/* Scattered Floating Clouds Pill Container */}
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center items-center gap-4 md:gap-6 relative px-4 py-8">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            const floatAnim = getFloatAnimation(index);

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                animate={floatAnim.animate}
                style={{ originX: 0.5, originY: 0.5 }}
                className="pointer-events-auto"
              >
                <motion.div
                  whileHover={{ 
                    scale: 1.15,
                    y: -5,
                    boxShadow: '0 0 25px rgba(6, 182, 212, 0.25)',
                    borderColor: 'rgba(6, 182, 212, 0.45)',
                  }}
                  transition={{ type: 'spring', stiffness: 250, damping: 18 }}
                  className="group glass-panel cursor-grab active:cursor-grabbing px-4 py-2.5 md:px-5 md:py-3.5 rounded-full flex items-center gap-2 md:gap-3 bg-space-gray/30 border border-white/5 select-none"
                  style={{...floatAnim.transition}}
                >
                  <Icon 
                    size={16} 
                    className={`transition-colors duration-300 md:w-[18px] md:h-[18px] ${skill.color}`} 
                  />
                  <span className="font-display font-medium text-xs md:text-sm text-slate-100 tracking-wide">
                    {skill.name}
                  </span>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Micro instructions */}
        <motion.p
          className="text-center text-slate-500 font-mono text-[10px] md:text-xs mt-12 block select-none pointer-events-none"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.6 }}
          viewport={{ once: true }}
        >
          ● Hover or interact to disrupt gravity states ●
        </motion.p>

      </div>
    </section>
  );
}
