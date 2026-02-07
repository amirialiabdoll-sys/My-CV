import React from 'react';
import { TECH_SKILLS, SOFT_SKILLS } from '../constants';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 bg-slate-900 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Skills Matrix</h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            A combination of technical expertise built from scratch and leadership forged in competition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Technical Skills */}
          <div className="bg-slate-800/30 p-8 rounded-xl border border-slate-700/50 hover:border-emerald-500/30 transition-colors">
            <h3 className="text-xl font-bold text-emerald-400 mb-6 flex items-center gap-2">
              <i className="fas fa-microchip"></i> Tech Stack
            </h3>
            <div className="space-y-6">
              {TECH_SKILLS.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-slate-200 font-medium">{skill.name}</span>
                    <span className="text-emerald-400 text-sm">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-emerald-500 to-cyan-500 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="bg-slate-800/30 p-8 rounded-xl border border-slate-700/50 hover:border-cyan-500/30 transition-colors">
            <h3 className="text-xl font-bold text-cyan-400 mb-6 flex items-center gap-2">
              <i className="fas fa-users-cog"></i> Soft Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SOFT_SKILLS.map((skill, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-slate-800 rounded-lg border border-slate-700">
                  <div className="mt-1 w-5 h-5 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-check text-cyan-400 text-xs"></i>
                  </div>
                  <span className="text-slate-300 text-sm font-medium">{skill}</span>
                </div>
              ))}
            </div>
            
            {/* Visual Decorative Element for Soft Skills */}
            <div className="mt-8 pt-6 border-t border-slate-700 text-center">
                <p className="text-xs text-slate-500 uppercase tracking-widest mb-3">Core Attributes</p>
                <div className="flex justify-center gap-6 text-2xl text-slate-600">
                    <i className="fas fa-brain hover:text-emerald-400 transition-colors" title="Strategic Thinking"></i>
                    <i className="fas fa-fist-raised hover:text-emerald-400 transition-colors" title="Resilience"></i>
                    <i className="fas fa-comments hover:text-emerald-400 transition-colors" title="Communication"></i>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;