import React from 'react';
import { ArrowRight, Code2, Cpu, GitBranch } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,_rgba(16,185,129,0.08)_0%,_transparent_60%)]" />
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-emerald-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900/50 border border-zinc-800 text-sm font-medium text-zinc-400 mb-8 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Available for new projects
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-zinc-100 mb-6 leading-[1.1]"
          >
            Quality Engineering <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              & Automation Excellence
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="max-w-xl text-lg md:text-xl text-zinc-400 mb-10 leading-relaxed"
          >
            I help tech teams scale faster by building intelligent, resilient automation frameworks using n8n, Machine Learning, and modern QA practices.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 items-center"
          >
            <a
              href="#case-studies"
              className="group flex items-center gap-2 px-8 py-4 bg-zinc-100 hover:bg-white text-zinc-950 font-semibold rounded-xl transition-all"
            >
              View My Projects
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-100 font-semibold rounded-xl transition-all"
            >
              Book a Consultation
            </a>
          </motion.div>

          {/* Floating Tech Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mt-16 flex items-center justify-center lg:justify-start gap-8 text-zinc-500"
          >
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-lg">
                <GitBranch className="text-emerald-500" />
              </div>
              <span className="text-xs font-mono uppercase tracking-wider">n8n Workflows</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-lg">
                <Code2 className="text-blue-500" />
              </div>
              <span className="text-xs font-mono uppercase tracking-wider">API Testing</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shadow-lg">
                <Cpu className="text-purple-500" />
              </div>
              <span className="text-xs font-mono uppercase tracking-wider">ML in QA</span>
            </div>
          </motion.div>
        </div>

        {/* Profile Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative mx-auto lg:ml-auto w-full max-w-md mt-12 lg:mt-0"
        >
          <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-zinc-800 relative group shadow-2xl shadow-emerald-500/10">
            <div className="absolute inset-0 bg-emerald-500/10 group-hover:bg-transparent transition-colors duration-500 z-10" />
            <img
              src="/profile.jpg"
              alt="Nelson - QA Engineer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          
          {/* Decorative elements behind image */}
          <div className="absolute -inset-4 border border-zinc-800 rounded-3xl -z-10 hidden md:block" />
          <div className="absolute -inset-8 border border-zinc-800/50 rounded-3xl -z-10 hidden md:block" />
          
          {/* Floating Experience Badge */}
          <div className="absolute -bottom-4 left-4 sm:-bottom-6 sm:-left-6 bg-zinc-900 border border-zinc-800 rounded-2xl p-4 shadow-xl z-20 flex items-center gap-4">
            <div className="text-3xl font-bold text-emerald-500">5+</div>
            <div className="text-sm text-zinc-400 font-medium leading-tight">
              Years of <br/> Experience
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
