import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    
    const form = e.currentTarget;
    const formData = new FormData(form);
    
    const urlEncoded = new URLSearchParams();
    for (const [key, value] of formData.entries()) {
      urlEncoded.append(key, value.toString());
    }

    // If we are on localhost or a dev environment, simulate the submission
    if (window.location.hostname === 'localhost' || window.location.hostname.includes('run.app')) {
      setTimeout(() => {
        setStatus('success');
      }, 1000);
      return;
    }

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: urlEncoded.toString()
    })
      .then((res) => {
        if (res.ok) {
          setStatus('success');
        } else {
          setStatus('error');
        }
      })
      .catch(() => setStatus('error'));
  };

  return (
    <section id="contact" className="py-24 bg-zinc-900/30 border-t border-zinc-900 relative">
      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-zinc-100 mb-4 tracking-tight">Let's Build Quality Together</h2>
          <p className="text-zinc-400 text-lg">
            Ready to scale your automation or need a QA audit? Drop me a message.
          </p>
        </div>

        {status === 'success' ? (
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-3xl p-12 text-center flex flex-col items-center justify-center">
            <CheckCircle2 className="text-emerald-500 mb-6" size={64} />
            <h3 className="text-2xl font-bold text-zinc-100 mb-2">Message Sent!</h3>
            <p className="text-zinc-400">I'll get back to you within 24 hours.</p>
            <button
              onClick={() => setStatus('idle')}
              className="mt-8 px-6 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-100 rounded-lg transition-colors"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form 
            name="contact" 
            method="POST" 
            data-netlify="true" 
            onSubmit={handleSubmit} 
            className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 md:p-12 shadow-2xl"
          >
            {/* Netlify hidden input */}
            <input type="hidden" name="form-name" value="contact" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-zinc-400 mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-zinc-400 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                  placeholder="john@company.com"
                />
              </div>
            </div>
            <div className="mb-8">
              <label htmlFor="message" className="block text-sm font-medium text-zinc-400 mb-2">Project Details</label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all resize-none"
                placeholder="Tell me about your QA needs..."
              />
            </div>
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-600/50 text-white font-semibold py-4 rounded-xl transition-colors"
            >
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
              <Send size={18} />
            </button>
            {status === 'error' && (
              <p className="text-red-400 text-sm mt-4 text-center">Failed to send message. Please try again.</p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
