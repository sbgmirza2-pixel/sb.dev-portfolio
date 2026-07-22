import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, Copy, Check, Info } from 'lucide-react';
import { CustomGithub, CustomLinkedin } from './BrandIcons';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const emailAddress = 'sbgmirza2@gmail.com';

  const copyEmail = (e) => {
    e.preventDefault(); // Yeh click ko link par jaane se rokega
    e.stopPropagation(); // Yeh parent click ko trigger nahi hone dega
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  const socialLinks = [
    {
      name: 'Email ID',
      icon: Mail,
      // FIX: Direct web link jo pakka browser mein Gmail kholega
      url: `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}`,
      username: emailAddress,
      color: 'from-purple-500/20 to-pink-500/10 border-purple-500/20 hover:border-purple-500/40 text-purple-400',
    },
    {
      name: 'LinkedIn Profile',
      icon: CustomLinkedin,
      url: 'https://www.linkedin.com/in/saleha-baig-0623523b3',
      username: 'Saleha Baig',
      color: 'from-cyan-500/20 to-blue-500/10 border-cyan-500/20 hover:border-cyan-500/40 text-cyan-400',
    },
    {
      name: 'GitHub Repository',
      icon: CustomGithub,
      url: 'https://github.com/sbgmirza2-pixel',
      username: 'sbgmirza2-pixel',
      color: 'from-pink-500/20 to-rose-500/10 border-pink-500/20 hover:border-pink-500/40 text-pink-400',
    },
  ];

  return (
    <section id="contact" className="py-20 relative overflow-hidden flex items-center justify-center">
      <div className="absolute bottom-[-10%] left-[-10%] w-[350px] h-[350px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[10%] right-[-10%] w-[300px] h-[300px] bg-cyan-700/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 z-10 relative">
        <div className="text-center max-w-xl mx-auto mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight mb-4">
              Secure <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-cyan text-glow-purple">Uplink</span>
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto rounded-full" />
            <p className="text-slate-400 font-mono text-xs md:text-sm mt-4 tracking-wide uppercase">
              Establish communication connections
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 text-left">
            <div className="space-y-6">
              <h3 className="text-2xl font-display font-black text-white">Initiate Project Operations</h3>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed font-light">
                Have a project concept or a full-stack architectural scope that requires expert frontend implementation? Reach out via direct channels or leave a secure ping in the logs dashboard.
              </p>
            </div>

            {/* Glowing Contacts list */}
            <div className="space-y-4 my-8 lg:my-0">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className={`relative p-4 rounded-xl border bg-gradient-to-tr ${social.color} shadow-lg transition-all duration-300 flex items-center justify-between group cursor-pointer block`}
                    whileHover={{ scale: 1.02, y: -2 }}
                  >
                    <div className="flex items-center gap-3.5 flex-1">
                      <div className="p-2.5 rounded-lg bg-white/5 group-hover:scale-110 transition-transform">
                        <Icon size={20} />
                      </div>
                      <div>
                        <p className="text-[10px] font-mono text-slate-550 uppercase tracking-widest leading-none mb-1">
                          {social.name}
                        </p>
                        <p className="text-sm font-semibold text-white tracking-wide break-all">
                          {social.username}
                        </p>
                      </div>
                    </div>

                    {social.name === 'Email ID' && (
                      <button
                        onClick={(e) => copyEmail(e)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white cursor-pointer active:scale-90 transition-all z-20 relative"
                        title="Copy to clipboard"
                      >
                        {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
                      </button>
                    )}
                  </motion.a>
                );
              })}
            </div>

            <div className="glass-panel p-4 rounded-2xl border border-white/5 bg-space-gray/10 flex items-start gap-3">
              <Info size={18} className="text-neon-cyan shrink-0 mt-0.5" />
              <p className="text-slate-500 text-xs leading-relaxed font-mono">
                Encrypted secure sockets active. Transmissions are routed globally to Karachi, PK.
              </p>
            </div>
          </div>

          {/* Form Column */}
          <motion.div className="lg:col-span-7" initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <form onSubmit={handleSubmit} className="glass-panel p-8 rounded-3xl border border-white/8 bg-space-gray/10 text-left space-y-5 relative pointer-events-auto shadow-2xl focus-within:border-neon-cyan/20">
              <AnimatePresence>
                {isSubmitted && (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="absolute inset-0 bg-[#07090d]/95 z-20 rounded-3xl flex flex-col items-center justify-center p-6 text-center">
                    <div className="w-16 h-16 rounded-full border border-teal-500/20 bg-teal-500/10 flex items-center justify-center text-teal-400 shadow-[0_0_20px_rgba(45,212,191,0.25)] mb-4">
                      <Check size={36} className="animate-[scaleIn_0.3s_ease]" />
                    </div>
                    <h4 className="text-xl font-display font-black text-white">Transmissions Dispatched</h4>
                    <p className="text-slate-400 text-xs md:text-sm max-w-xs mt-2 leading-relaxed">
                      Secure ping received successfully. Saleha will establish communication channels soon.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-[10px] font-mono text-slate-550 uppercase tracking-widest">Your Name</label>
                  <input id="name" type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full bg-space-deep border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neon-cyan/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all font-sans" placeholder="Enter name" />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-[10px] font-mono text-slate-555 uppercase tracking-widest">Your Email</label>
                  <input id="email" type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full bg-space-deep border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neon-cyan/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all font-sans" placeholder="Enter email" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-[10px] font-mono text-slate-550 uppercase tracking-widest">Transmissions Subject</label>
                <input id="subject" type="text" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} className="w-full bg-space-deep border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neon-cyan/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all font-sans" placeholder="Subject details" />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-[10px] font-mono text-slate-550 uppercase tracking-widest">Secure Message</label>
                <textarea id="message" required rows={4} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full bg-space-deep border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neon-cyan/50 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] transition-all resize-none font-sans" placeholder="Enter message..." />
              </div>

              <button type="submit" disabled={isSubmitting} className="w-full group relative py-3.5 bg-gradient-to-r from-neon-purple to-neon-cyan text-white text-sm font-semibold rounded-xl flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(168,85,247,0.25)] hover:shadow-[0_4px_25px_rgba(6,182,212,0.45)] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5 transition-all duration-300 transform active:translate-y-0">
                {isSubmitting ? (
                  <span className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                ) : (
                  <>
                    Transmit Pulse
                    <Send size={15} className="group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}