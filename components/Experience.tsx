import React from 'react';
import { EXPERIENCE } from '../constants';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6 md:px-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">Experience & Awards</h2>
        
        <div className="max-w-3xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-emerald-500/0 via-emerald-500/50 to-emerald-500/0 ml-4 md:ml-0"></div>

          <div className="space-y-12">
            {EXPERIENCE.map((exp, index) => (
              <div key={index} className={`relative flex flex-col md:flex-row gap-8 items-start ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 -translate-x-[5px] md:-translate-x-1/2 w-2.5 h-2.5 bg-emerald-500 rounded-full shadow-[0_0_10px_#10b981] ml-4 md:ml-0 mt-1.5 z-10"></div>
                
                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12 text-left md:text-right'}`}>
                  <span className="inline-block px-3 py-1 mb-2 text-xs font-mono text-emerald-400 bg-emerald-900/20 rounded-full border border-emerald-500/20">
                    {exp.year}
                  </span>
                  <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                  <div className={`flex items-center gap-2 text-cyan-400 text-sm font-medium mb-2 ${index % 2 === 0 ? '' : 'md:justify-end'}`}>
                    <i className={`fas ${exp.icon}`}></i>
                    <span>{exp.org}</span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {exp.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;