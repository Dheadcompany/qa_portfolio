import React from 'react';
import { Terminal, Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2 text-xl font-bold tracking-tight text-zinc-100">
          <Terminal className="text-emerald-500" size={24} />
          <span>Nelson<span className="text-emerald-500">.QA</span></span>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#" className="text-zinc-400 hover:text-emerald-400 transition-colors">
            <Github size={20} />
          </a>
          <a href="https://www.linkedin.com/in/dheadmediacompany1/" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-emerald-400 transition-colors">
            <Linkedin size={20} />
          </a>
          <a href="#" className="text-zinc-400 hover:text-emerald-400 transition-colors">
            <Twitter size={20} />
          </a>
        </div>
        
        <div className="text-zinc-500 text-sm">
          &copy; {new Date().getFullYear()} Nelson's QA Portfolio. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
