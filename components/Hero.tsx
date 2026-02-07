import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 flex items-center min-h-screen overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none opacity-20">
        <div className="absolute top-20 right-0 w-96 h-96 bg-emerald-500 rounded-full blur-[128px]"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600 rounded-full blur-[128px]"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left animate-fade-in-up">
            <div className="inline-block mb-4 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs font-semibold tracking-wider uppercase">
              Available for Global Opportunities
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight">
              Engineering the Future from <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                the Mountains of Daykundi.
              </span>
            </h1>
            
            <h2 className="text-xl md:text-2xl text-slate-300 font-medium mb-8 max-w-3xl mx-auto lg:mx-0">
              Resilient Full-Stack Developer | AI Enthusiast | National Athlete
            </h2>
            
            <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed">
              An undergraduate applicant combining self-taught technical mastery with the discipline of a gold-medalist athlete. Ready to innovate in Romania.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                className="w-full sm:w-auto px-8 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold rounded-lg transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(16,185,129,0.3)]"
              >
                Explore My Work
              </a>
              <a
                href="#" 
                className="w-full sm:w-auto px-8 py-3.5 bg-transparent border border-slate-600 hover:border-emerald-400 text-white font-medium rounded-lg transition-all hover:bg-emerald-500/10"
              >
                <i className="fas fa-download mr-2"></i> Download CV
              </a>
            </div>
          </div>

          {/* Image Content */}
          <div className="flex-1 w-full max-w-md lg:max-w-lg relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative w-full aspect-[4/5] mx-auto group">
              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-tr from-emerald-500 to-cyan-500 rounded-[2rem] blur-xl opacity-30 group-hover:opacity-50 transition duration-500"></div>
              
              {/* Image Container */}
              <div className="relative h-full rounded-[2rem] overflow-hidden border border-slate-700/50 bg-slate-800">
                 <div className="absolute inset-0 bg-slate-900/10 mix-blend-overlay z-10"></div>
                 <img 
                   src="https://res.cloudinary.com/dqi2avumw/image/upload/v1770425626/IMG_3244_kv4xon.jpg" 
                   alt="Alireza Akrami" 
                   className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                 />
              </div>

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 md:bottom-8 md:-left-8 bg-slate-900/90 backdrop-blur-md border border-emerald-500/30 p-4 rounded-xl shadow-xl z-20 flex items-center gap-3 animate-pulse-slow">
                 <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <i className="fas fa-bolt"></i>
                 </div>
                 <div>
                    <p className="text-xs text-slate-400 uppercase font-semibold">Status</p>
                    <p className="text-sm text-white font-bold">Open to Work</p>
                 </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;