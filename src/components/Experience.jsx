import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';

const EXPERIENCES = [
  {
    id: 'exp-internship-2026',
    role: 'React Frontend Developer Intern',
    company: 'TechNexus Virtual University / Internship',
    period: '2026 - Present',
    location: 'Karachi, Pakistan',
    description:
      'Developing responsive React UIs, dashboard interfaces, and integrating REST APIs for real-world production projects. Currently expanding technical depth by learning Node.js & Express for backend development.',
    tech: ['React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'REST APIs', 'Node.js (Learning)', 'Git'],
  },
  {
    id: 'exp-projects-2025',
    role: 'Frontend React Developer',
    company: 'Hands-On Projects & Portfolio Labs',
    period: '2025',
    location: 'Karachi, Pakistan',
    description:
      'Built interactive frontend applications such as Apex Academy Management System and Prime Reality catalog. Designed modular React components, handled client-side state management, and created dynamic Tailwind CSS layouts.',
    tech: ['React.js', 'Tailwind CSS', 'JavaScript (ES6+)', 'Framer Motion', 'Git', 'GitHub'],
  },
  {
    id: 'exp-learning-2023',
    role: 'Web Development Foundations',
    company: 'Self-Driven Learning Journey',
    period: 'Oct 2023 - Dec 2024',
    location: 'Karachi, Pakistan',
    description:
      'Started programming journey by focusing on web fundamentals. Mastered core JavaScript (ES6+), HTML5, CSS3, DOM manipulation, and responsive web design principles before stepping into the React ecosystem.',
    tech: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'Responsive Design', 'Git Basics'],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-20 relative overflow-hidden flex items-center justify-center"
    >
      {/* Background Glow */}
      <div className="absolute top-[20%] right-[-10%] w-[300px] h-[300px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 z-10 relative">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight mb-4">
              Stellar <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan text-glow-purple">Timeline</span>
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto rounded-full" />
            <p className="text-slate-400 font-mono text-xs md:text-sm mt-4 tracking-wide uppercase">
              My Journey: React Frontend Dev & Backend Explorer
            </p>
          </motion.div>
        </div>

        {/* Timeline Body */}
        <div className="relative max-w-4xl mx-auto mt-12 px-4">
          {/* Vertical central line */}
          <div className="absolute left-4 md:left-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-neon-purple via-cyan-500/40 to-transparent -translate-x-1/2" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {EXPERIENCES.map((exp, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={exp.id}
                  className={`flex flex-col md:flex-row items-stretch relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Node Dot Indicator */}
                  <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 z-10">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                      className="w-6 h-6 rounded-full border-2 bg-space-deep flex items-center justify-center border-neon-cyan shadow-[0_0_12px_rgba(6,182,212,0.6)]"
                    >
                      <div className="w-2 h-2 rounded-full bg-neon-cyan" />
                    </motion.div>
                  </div>

                  {/* Alignment Spacer */}
                  <div className="w-full md:w-1/2" />

                  {/* Card Container */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{ duration: 0.5 }}
                      whileHover={{ y: -5 }}
                      className="glass-panel p-6 rounded-2xl border border-white/5 bg-space-gray/10 text-left relative focus-within:ring-2 focus-within:ring-neon-cyan/45 pointer-events-auto"
                    >
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.015] to-transparent rounded-2xl pointer-events-none" />

                      {/* Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                        <div>
                          <h3 className="text-lg font-display font-extrabold text-white tracking-wide">
                            {exp.role}
                          </h3>
                          <p className="text-neon-cyan font-semibold text-xs md:text-sm">
                            {exp.company}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] md:text-xs font-mono text-slate-300 self-start sm:self-center">
                          <Calendar size={12} className="text-purple-400" />
                          <span>{exp.period}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-slate-400 text-xs md:text-sm leading-relaxed mb-4">
                        {exp.description}
                      </p>

                      {/* Footer */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/5">
                        <div className="flex items-center gap-1 text-[10px] md:text-xs font-mono text-slate-400">
                          <MapPin size={12} className="text-purple-400" />
                          <span>{exp.location}</span>
                        </div>

                        <div className="flex flex-wrap gap-1">
                          {exp.tech.map((t) => (
                            <span
                              key={t}
                              className="px-2 py-0.5 rounded bg-space-deep border border-slate-700/30 text-[9px] font-mono text-slate-400"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}