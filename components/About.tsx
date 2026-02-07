import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-slate-900 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto bg-slate-800/50 border border-slate-700 rounded-2xl p-8 md:p-12 shadow-2xl backdrop-blur-sm relative overflow-hidden">
          {/* Decorative Corner */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-emerald-500/20 to-transparent"></div>
          
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="w-8 h-1 bg-emerald-500 rounded-full"></span>
            The Journey
          </h2>
          
          <div className="prose prose-lg prose-invert text-slate-300 leading-relaxed">
            <p>
              I am a High School graduate from <span className="text-emerald-400 font-medium">Shahristan, Afghanistan</span>. In a region with limited digital infrastructure, I became a self-taught programmer, mastering C++, Full-Stack Web Development, and AI Agents.
            </p>
            <p className="mt-4">
              My journey is defined by <span className="text-white font-semibold">resourcefulness</span>—I don't just write code; I build solutions where others see obstacles. I am seeking a Bachelor's Degree in Romania to formalize my knowledge and contribute to the global tech ecosystem.
            </p>
          </div>
          
          <div className="mt-8 flex items-center gap-4 text-sm text-slate-500 font-mono">
            <div className="flex items-center gap-2">
              <i className="fas fa-terminal text-emerald-500"></i>
              <span>Loc: Daykundi</span>
            </div>
            <div className="flex items-center gap-2">
              <i className="fas fa-code-branch text-cyan-500"></i>
              <span>Status: Ready to Deploy</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;