import React from 'react';
import { PROJECTS } from '../constants';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-slate-950">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-slate-800 pb-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">Projects Showcase</h2>
            <p className="text-slate-400">Engineering solutions for real-world constraints.</p>
          </div>
          <div className="mt-4 md:mt-0">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-slate-300">
              <i className="fas fa-code text-emerald-500"></i>
              Open Source
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <div key={index} className="group bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-emerald-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-900/10 flex flex-col h-full">
              <div className="mb-4">
                <span className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center text-emerald-400 text-xl group-hover:bg-emerald-500 group-hover:text-slate-900 transition-colors">
                  <i className={`fas ${project.icon}`}></i>
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
              <p className="text-slate-400 text-sm mb-6 flex-grow leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-slate-800 text-slate-300 text-xs rounded border border-slate-700">
                    {tag}
                  </span>
                ))}
              </div>

              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center w-full py-2 bg-emerald-600/10 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-600/30 hover:border-emerald-600 rounded-lg transition-all text-sm font-semibold"
                >
                  <i className="fab fa-github mr-2"></i> View Repository
                </a>
              )}
              
              {!project.link && (
                 <div className="inline-flex items-center justify-center w-full py-2 bg-slate-800 text-slate-500 border border-slate-700 rounded-lg text-sm cursor-default">
                    Internal Tool
                 </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;