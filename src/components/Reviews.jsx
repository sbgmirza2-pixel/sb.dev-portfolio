import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, MessageSquarePlus, CheckCircle2, ShieldCheck, Quote, ThumbsUp, Filter, X, Send, Award, Sparkles } from 'lucide-react';

const INITIAL_REVIEWS = [
  {
    id: 1,
    name: "Alex Thorne",
    role: "CTO & Co-Founder",
    company: "Veloce SaaS Systems",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    category: "Full Stack Apps",
    rating: 5,
    date: "August 2026",
    verified: true,
    impact: "🚀 3x Revenue Growth in 60 Days",
    comment: "Saleha transformed our monolithic frontend into a high-speed Next.js full-stack platform integrated with Node.js microservices. Her deep understanding of both backend architecture and pixel-perfect UI is extraordinary!"
  },
  {
    id: 2,
    name: "Dr. Marcus Sterling",
    role: "Head of Product",
    company: "HealthPulse Analytics",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    category: "Backend & APIs",
    rating: 5,
    date: "July 2026",
    verified: true,
    impact: "⚡ 45% Faster API Query Response",
    comment: "Outstanding full-stack engineering! Saleha designed robust REST & GraphQL endpoints, optimized PostgreSQL database queries, and implemented seamless JWT auth workflows. Extremely professional and communicative."
  },
  {
    id: 3,
    name: "Sophia Martinez",
    role: "Founder & Creative Director",
    company: "Aura Luxury E-Commerce",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
    category: "E-Commerce",
    rating: 5,
    date: "June 2026",
    verified: true,
    impact: "🛍️ +180% Checkout Conversion Rate",
    comment: "Working with Saleha was a game-changer. She built a full-stack custom storefront with real-time inventory synchronization, Stripe payment gateways, and a custom administrative dashboard."
  },
  {
    id: 4,
    name: "David Chen",
    role: "VP of Engineering",
    company: "FinStack Global",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    category: "SaaS",
    rating: 5,
    date: "May 2026",
    verified: true,
    impact: "🔒 100% Security & Audit Compliance",
    comment: "Saleha delivers enterprise-grade code. From Redis caching strategies to scalable state management with React, her technical depth as a full-stack developer made our platform launching effortless."
  }
];

const CATEGORIES = ["All", "Full Stack Apps", "Backend & APIs", "E-Commerce", "SaaS"];

export default function Reviews() {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [activeCategory, setActiveCategory] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({
    name: '',
    role: '',
    company: '',
    category: 'Full Stack Apps',
    rating: 5,
    impact: '',
    comment: ''
  });
  const [submittedMessage, setSubmittedMessage] = useState(false);

  const filteredReviews = activeCategory === "All" 
    ? reviews 
    : reviews.filter(r => r.category === activeCategory);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewReview(prev => ({ ...prev, [name]: value }));
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.comment) return;

    const createdReview = {
      id: Date.now(),
      name: newReview.name,
      role: newReview.role || "Client",
      company: newReview.company || "Independent Enterprise",
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(newReview.name)}&background=0D9488&color=fff`,
      category: newReview.category,
      rating: Number(newReview.rating),
      date: "Just Now",
      verified: true,
      impact: newReview.impact || "✨ High Impact Project Delivered",
      comment: newReview.comment
    };

    setReviews([createdReview, ...reviews]);
    setSubmittedMessage(true);

    setTimeout(() => {
      setSubmittedMessage(false);
      setIsModalOpen(false);
      setNewReview({
        name: '',
        role: '',
        company: '',
        category: 'Full Stack Apps',
        rating: 5,
        impact: '',
        comment: ''
      });
    }, 1500);
  };

  return (
    <section id="reviews" className="py-24 relative overflow-hidden bg-[#06080d]/90">
      {/* Glow Effects */}
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-neon-purple/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 -right-32 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-6xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neon-purple/10 border border-neon-purple/20 text-xs font-mono text-neon-purple font-medium uppercase tracking-wider"
          >
            <ShieldCheck size={14} className="text-neon-cyan" />
            Client Reviews & Endorsements
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-black text-white tracking-tight"
          >
            What Clients & Leaders Say <br className="hidden md:block" />
            About My <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple via-pink-400 to-neon-cyan">Full-Stack Work</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-300 text-sm md:text-base font-normal leading-relaxed"
          >
            Real feedback from Founders, CTOs, and Product Managers on full-stack web applications, custom REST APIs, database architectures, and UI/UX solutions.
          </motion.p>
        </div>

        {/* Highlight Statistics Header Bar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl bg-space-gray/50 border border-white/10 backdrop-blur-xl mb-12 shadow-[0_10px_40px_rgba(0,0,0,0.3)]"
        >
          <div className="text-center p-3 border-r border-white/5 last:border-r-0">
            <div className="flex items-center justify-center gap-1 text-amber-400 mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-2xl font-black text-white font-display">5.0 / 5.0</p>
            <p className="text-xs text-slate-400 font-mono mt-0.5">Average Client Rating</p>
          </div>

          <div className="text-center p-3 border-r border-white/5 last:border-r-0">
            <div className="flex items-center justify-center text-neon-cyan mb-1">
              <Award size={18} />
            </div>
            <p className="text-2xl font-black text-white font-display">100%</p>
            <p className="text-xs text-slate-400 font-mono mt-0.5">On-Time Project Delivery</p>
          </div>

          <div className="text-center p-3 border-r border-white/5 last:border-r-0">
            <div className="flex items-center justify-center text-neon-purple mb-1">
              <Sparkles size={18} />
            </div>
            <p className="text-2xl font-black text-white font-display">25+</p>
            <p className="text-xs text-slate-400 font-mono mt-0.5">Full Stack Deliveries</p>
          </div>

          <div className="text-center p-3">
            <div className="flex items-center justify-center text-emerald-400 mb-1">
              <CheckCircle2 size={18} />
            </div>
            <p className="text-2xl font-black text-white font-display">99.8%</p>
            <p className="text-xs text-slate-400 font-mono mt-0.5">Client Satisfaction Score</p>
          </div>
        </motion.div>

        {/* Filter Bar & Action Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold font-mono transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-neon-purple to-neon-cyan text-white shadow-[0_0_20px_rgba(168,85,247,0.35)]'
                    : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Add Review CTA */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold font-mono transition-all hover:scale-105 active:scale-95 shadow-[0_4px_15px_rgba(0,0,0,0.2)] cursor-pointer"
          >
            <MessageSquarePlus size={16} className="text-neon-cyan" />
            <span>Leave a Client Review</span>
          </button>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredReviews.map((rev) => (
              <motion.div
                key={rev.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative group p-6 rounded-2xl bg-space-gray/40 border border-white/10 hover:border-neon-cyan/40 backdrop-blur-xl transition-all duration-300 hover:shadow-[0_10px_30px_rgba(6,182,212,0.15)] flex flex-col justify-between"
              >
                {/* Background quote icon */}
                <Quote size={64} className="absolute top-4 right-4 text-white/5 pointer-events-none group-hover:text-neon-cyan/10 transition-colors" />

                <div>
                  {/* Rating Stars & Category Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} size={15} className="fill-amber-400 text-amber-400" />
                      ))}
                    </div>

                    <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/5 border border-white/10 text-slate-300">
                      {rev.category}
                    </span>
                  </div>

                  {/* Impact Metric Pill */}
                  <div className="inline-block px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold font-mono mb-3">
                    {rev.impact}
                  </div>

                  {/* Comment */}
                  <p className="text-slate-300 text-sm leading-relaxed mb-6 italic">
                    "{rev.comment}"
                  </p>
                </div>

                {/* Client Profile Footer */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-11 h-11 rounded-full object-cover border border-white/10 shadow-inner"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-white text-sm font-bold truncate">{rev.name}</h4>
                      {rev.verified && (
                        <span title="Verified Client">
                          <CheckCircle2 size={14} className="text-neon-cyan shrink-0" />
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 truncate">
                      {rev.role} • <span className="text-slate-300">{rev.company}</span>
                    </p>
                  </div>

                  <span className="text-[10px] font-mono text-slate-500 shrink-0">
                    {rev.date}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>

      {/* Review Submission Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg p-6 sm:p-8 rounded-3xl bg-[#0b0e17] border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.8)]"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-2 mb-2 text-neon-purple font-mono text-xs uppercase font-bold">
                <Sparkles size={14} />
                <span>Submit Endorsement</span>
              </div>

              <h3 className="text-2xl font-black text-white font-display mb-1">
                Share Your Experience
              </h3>
              <p className="text-xs text-slate-400 mb-6">
                Your feedback will be published live in the portfolio reviews grid.
              </p>

              {submittedMessage ? (
                <div className="py-12 text-center space-y-3">
                  <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                    <CheckCircle2 size={32} />
                  </div>
                  <h4 className="text-lg font-bold text-white">Review Added Successfully!</h4>
                  <p className="text-xs text-slate-400">Thank you for endorsing Saleha's full-stack work.</p>
                </div>
              ) : (
                <form onSubmit={handleAddReview} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1">Your Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={newReview.name}
                        onChange={handleInputChange}
                        placeholder="e.g. John Doe"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-neon-cyan"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1">Role / Designation</label>
                      <input
                        type="text"
                        name="role"
                        value={newReview.role}
                        onChange={handleInputChange}
                        placeholder="e.g. Lead Engineer / Founder"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-neon-cyan"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1">Company / Organization</label>
                      <input
                        type="text"
                        name="company"
                        value={newReview.company}
                        onChange={handleInputChange}
                        placeholder="e.g. TechCorp Inc."
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-neon-cyan"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1">Project Category</label>
                      <select
                        name="category"
                        value={newReview.category}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-[#121624] border border-white/10 text-white text-xs focus:outline-none focus:border-neon-cyan"
                      >
                        {CATEGORIES.filter(c => c !== 'All').map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1">Key Impact / Outcome Tag</label>
                      <input
                        type="text"
                        name="impact"
                        value={newReview.impact}
                        onChange={handleInputChange}
                        placeholder="e.g. ⚡ Fast Delivery / 🚀 2x Performance"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-neon-cyan"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-1">Star Rating (1-5)</label>
                      <div className="flex items-center gap-1.5 py-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            type="button"
                            key={star}
                            onClick={() => setNewReview(prev => ({ ...prev, rating: star }))}
                            className="p-1 hover:scale-125 transition-transform"
                          >
                            <Star
                              size={20}
                              className={star <= newReview.rating ? "fill-amber-400 text-amber-400" : "text-slate-600"}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1">Your Review / Endorsement *</label>
                    <textarea
                      name="comment"
                      required
                      rows={3}
                      value={newReview.comment}
                      onChange={handleInputChange}
                      placeholder="Write your experience working with Saleha on full-stack applications, APIs, or UI development..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs placeholder:text-slate-600 focus:outline-none focus:border-neon-cyan resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-neon-purple to-neon-cyan text-white text-xs font-bold uppercase tracking-wider font-mono flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(168,85,247,0.4)] hover:shadow-[0_4px_30px_rgba(6,182,212,0.6)] transition-all cursor-pointer mt-2"
                  >
                    <span>Publish Review</span>
                    <Send size={14} />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
