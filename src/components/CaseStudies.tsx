import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'VAS "Autotest" Project',
    problem: 'Manual testing of telecom billing systems was taking 40+ hours per release cycle, causing deployment delays and human errors.',
    solution: 'Implemented a fully automated testing pipeline using n8n and Selenium, integrating directly with their CI/CD process.',
    results: 'Reduced testing time by 85% (down to 6 hours), caught 30% more edge-case bugs before production, and enabled daily deployments.',
    image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800&h=600'
  },
  {
    id: 2,
    title: 'FinTech API Automation',
    problem: 'A startup needed to verify 500+ API endpoints for their new payment gateway under heavy load.',
    solution: 'Developed a robust API testing framework using Postman, Newman, and custom Python scripts for load testing.',
    results: 'Identified 12 critical security vulnerabilities and optimized response times by 40% before the public launch.',
    image_url: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800&h=600'
  }
];

export default function CaseStudies() {
  return (
    <section id="case-studies" className="py-24 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-zinc-100 mb-4 tracking-tight">Featured Work</h2>
            <p className="text-zinc-400 max-w-2xl text-lg">
              Real-world challenges solved with intelligent automation and rigorous testing strategies.
            </p>
          </div>
          <a href="#" className="inline-flex items-center gap-2 text-emerald-500 hover:text-emerald-400 font-medium transition-colors">
            View All Projects <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="space-y-16">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}
            >
              {/* Image Container */}
              <div className="w-full lg:w-1/2 aspect-[4/3] rounded-3xl overflow-hidden border border-zinc-800 relative group">
                <div className="absolute inset-0 bg-zinc-900/20 group-hover:bg-transparent transition-colors z-10" />
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Content Container */}
              <div className="w-full lg:w-1/2 space-y-8">
                <h3 className="text-3xl font-bold text-zinc-100">{project.title}</h3>
                
                <div className="space-y-6">
                  <div>
                    <h4 className="text-sm font-mono text-zinc-500 uppercase tracking-wider mb-2">The Problem</h4>
                    <p className="text-zinc-300 leading-relaxed">{project.problem}</p>
                  </div>
                  
                  <div className="pl-4 border-l-2 border-emerald-500/30">
                    <h4 className="text-sm font-mono text-emerald-500 uppercase tracking-wider mb-2">The Solution</h4>
                    <p className="text-zinc-300 leading-relaxed">{project.solution}</p>
                  </div>
                  
                  <div className="bg-zinc-900/50 rounded-2xl p-6 border border-zinc-800">
                    <h4 className="text-sm font-mono text-zinc-500 uppercase tracking-wider mb-2">The Results</h4>
                    <p className="text-emerald-400 font-medium leading-relaxed">{project.results}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
