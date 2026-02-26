import React from 'react';
import { Settings, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'motion/react';

const services = [
  {
    icon: <Settings className="text-emerald-500" size={32} />,
    title: 'Test Automation Strategy',
    description: 'Design and implement end-to-end automation frameworks tailored to your tech stack, reducing manual effort and accelerating release cycles.',
  },
  {
    icon: <ShieldCheck className="text-blue-500" size={32} />,
    title: 'Manual QA Audit',
    description: 'Comprehensive review of your existing QA processes, identifying bottlenecks, coverage gaps, and opportunities for optimization.',
  },
  {
    icon: <Zap className="text-purple-500" size={32} />,
    title: 'Consultancy for Tech Startups',
    description: 'Strategic guidance on building QA teams from scratch, selecting the right tools, and integrating quality into the CI/CD pipeline early on.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-zinc-900/30 border-t border-zinc-900 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.05)_0%,_transparent_50%)]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-4">Services</h2>
          <p className="text-zinc-400 max-w-2xl">
            Specialized consulting to elevate your engineering standards and deliver flawless software.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-zinc-950 border border-zinc-800 rounded-3xl p-8 hover:border-zinc-700 transition-all hover:-translate-y-1"
            >
              <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-zinc-100 mb-3">{service.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
