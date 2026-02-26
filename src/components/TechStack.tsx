import React from 'react';
import { motion } from 'motion/react';

const techStack = [
  { category: 'Automation Tools', items: ['n8n', 'Selenium', 'Cypress', 'Playwright', 'Appium'] },
  { category: 'API & Backend', items: ['Postman', 'RestAssured', 'GraphQL', 'Node.js', 'Python'] },
  { category: 'CI/CD & DevOps', items: ['Jenkins', 'GitHub Actions', 'Docker', 'Kubernetes', 'AWS'] },
  { category: 'Advanced QA', items: ['Machine Learning', 'Performance Testing', 'Security Audits', 'JMeter'] },
];

export default function TechStack() {
  return (
    <section id="expertise" className="py-24 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-4">Core Competencies</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            A comprehensive toolkit designed to build robust, scalable, and intelligent quality assurance pipelines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {techStack.map((stack, idx) => (
            <motion.div
              key={stack.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 hover:bg-zinc-900 transition-colors"
            >
              <h3 className="text-lg font-semibold text-emerald-400 mb-4 font-mono">{stack.category}</h3>
              <ul className="space-y-3">
                {stack.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-zinc-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
