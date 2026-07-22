import React from 'react';

export default function InternshipFeature() {
  return (
    <section className="py-12 px-4 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-10">
        <span className="text-xs font-mono px-4 py-1.5 rounded-full bg-neon-purple/10 text-neon-purple border border-neon-purple/20 shadow-[0_0_10px_rgba(168,85,247,0.15)]">
          Internship Highlight ✨
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mt-4 tracking-tight">
          Featured by Internship Team
        </h2>
        <p className="text-slate-400 text-sm mt-2">
          Social media spotlight on WhatsApp & Instagram
        </p>
      </div>

      {/* Card Container */}
      <div className="bg-slate-900/50 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-xl shadow-2xl flex flex-col md:flex-row gap-8 items-center">
        
        {/* Screenshot Image (clickable path) */}
        <a 
          href="https://whatsapp.com/channel/0029VbCOn2fIN9ih2jiYpW3i/171" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="w-full md:w-1/2 overflow-hidden rounded-xl border border-white/10 group relative block cursor-pointer shadow-lg"
        >
          <img 
            src="/sb.jpg" 
            alt="Internship Feature Post" 
            className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center pb-6">
            <span className="text-sm font-medium text-white bg-black/60 px-5 py-2.5 rounded-lg backdrop-blur-md flex items-center gap-2 border border-white/10">
              View Featured Post ↗
            </span>
          </div>
        </a>

        {/* Details & Clickable Social Badges */}
        <div className="w-full md:w-1/2 space-y-6">
          
          <div>
            <h3 className="text-2xl font-semibold text-slate-100">
              Official Social Spotlight
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed mt-3">
              Recognized by internship coordinators on their official social media handles for active participation, technical contributions, and project milestones!
            </p>
          </div>

          {/* Enhanced Professional Buttons */}
          <div className="flex flex-wrap gap-4 pt-2">
            
            {/* WhatsApp Button */}
            <a 
              href="https://whatsapp.com/channel/0029VbCOn2fIN9ih2jiYpW3i/171"
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center gap-2.5 px-5 py-2.5 rounded-lg bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/30 hover:bg-[#25D366] hover:text-white transition-all duration-300 text-sm font-semibold shadow-lg hover:shadow-[#25D366]/20"
            >
              {/* WhatsApp Icon */}
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.031 0C5.385 0 0 5.385 0 12.031c0 2.115.55 4.183 1.594 6L.2 24l6.115-1.602A12.015 12.015 0 0 0 12.031 24c6.646 0 12.031-5.385 12.031-12.031S18.677 0 12.031 0zm0 21.996a9.98 9.98 0 0 1-5.088-1.385l-.365-.216-3.782.992.992-3.782-.216-.365a9.96 9.96 0 0 1-1.527-5.244c0-5.503 4.478-9.98 9.98-9.98 5.503 0 9.98 4.478 9.98 9.98 0 5.503-4.477 9.98-9.98 9.98zm5.474-7.464c-.302-.151-1.78-.88-2.057-.982-.276-.101-.478-.151-.679.151-.202.302-.78 1.006-.957 1.208-.176.202-.352.226-.654.075-2.083-1.042-3.418-1.927-4.66-3.921-.176-.276.012-.426.163-.578.136-.136.302-.352.453-.529.151-.176.202-.302.302-.503.101-.202.05-.377-.025-.529-.075-.151-.679-1.636-.932-2.24-.24-.59-.485-.51-.679-.52-.176-.01-.377-.01-.578-.01-.202 0-.529.076-.806.377-.276.302-1.057 1.031-1.057 2.516 0 1.485 1.083 2.92 1.234 3.12.151.202 2.128 3.25 5.157 4.558 2.05.885 2.766.755 3.37.628.715-.151 2.316-.944 2.643-1.862.327-.918.327-1.7.226-1.862-.101-.163-.377-.251-.679-.402z"/>
              </svg>
              WhatsApp ↗
            </a>

            {/* Instagram Button */}
            <a 
              href="https://www.instagram.com/p/DaL5cWPIZfT/?igsh=czl6ZTVrajRpcnRr"
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center gap-2.5 px-5 py-2.5 rounded-lg bg-pink-500/10 text-pink-400 border border-pink-500/30 hover:bg-gradient-to-tr hover:from-orange-500 hover:via-pink-500 hover:to-purple-600 hover:text-white hover:border-transparent transition-all duration-300 text-sm font-semibold shadow-lg hover:shadow-pink-500/20"
            >
              {/* Instagram Icon */}
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
              </svg>
              Instagram ↗
            </a>
          </div>

          <div className="pt-6 text-xs font-mono text-slate-400 border-t border-white/10 flex items-center gap-3">
            {/* Pinging Status Dot */}
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
         Real-World Project Internship
          </div>
        </div>

      </div>
    </section>
  );
}