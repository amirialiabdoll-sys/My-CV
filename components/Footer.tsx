import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-950 border-t border-slate-900 pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-white mb-2">Let's Connect</h2>
            <p className="text-slate-400 max-w-sm">
              Ready to bring resilience and innovation to your academic institution.
            </p>
          </div>
          
          <div className="flex gap-6">
             <a href="mailto:amirialiabdoll@gmail.com" className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-emerald-600 hover:text-white transition-all duration-300 group">
                <i className="fas fa-envelope text-lg"></i>
             </a>
             <a href="tel:+93764186619" className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-emerald-600 hover:text-white transition-all duration-300">
                <i className="fas fa-phone text-lg"></i>
             </a>
             <a href="https://github.com/amirialiabdoll-sys" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-emerald-600 hover:text-white transition-all duration-300">
                <i className="fab fa-github text-lg"></i>
             </a>
          </div>
        </div>
        
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>© 2025 Alireza Akrami. Built with Code & Resilience.</p>
          <div className="mt-4 md:mt-0 flex gap-4">
             <div className="flex items-center gap-2">
                <i className="fas fa-envelope"></i> amirialiabdoll@gmail.com
             </div>
             <div className="hidden md:flex items-center gap-2">
                <i className="fas fa-phone"></i> +93 764 186 619
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;