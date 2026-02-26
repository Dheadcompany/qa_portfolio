import React from 'react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Nelson completely transformed our release cycle. What used to take days of manual testing is now fully automated and runs in hours. His expertise in n8n is unmatched.",
    author: "Sarah Jenkins",
    role: "CTO, FinTech Innovators",
    company: "FinTech Innovators"
  },
  {
    quote: "Bringing Nelson in for a QA audit was the best decision we made before our Series B launch. He identified critical bottlenecks and built a scalable automation framework from scratch.",
    author: "David Chen",
    role: "VP of Engineering, HealthSync",
    company: "HealthSync"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-zinc-900/30 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-zinc-100 mb-4">Client Feedback</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Trusted by engineering leaders to deliver quality at speed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 relative">
              <Quote className="absolute top-8 right-8 text-zinc-800" size={48} />
              <p className="text-lg text-zinc-300 leading-relaxed mb-8 relative z-10">"{t.quote}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-500 font-bold">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-100">{t.author}</h4>
                  <p className="text-sm text-zinc-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
