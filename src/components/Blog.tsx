import React, { useState } from 'react';
import { ArrowRight, Calendar, X } from 'lucide-react';

const posts = [
  {
    id: 1,
    title: 'The Future of QA: Machine Learning in Test Automation',
    slug: 'machine-learning-in-qa',
    content: 'As applications grow more complex, traditional rule-based testing is reaching its limits. Machine learning is stepping in to predict failure points, auto-heal flaky tests, and generate test cases based on user behavior analytics. In this post, we explore how QA teams can start integrating ML into their workflows today.',
    published_at: new Date().toISOString()
  },
  {
    id: 2,
    title: 'Why n8n is a Game Changer for QA Workflows',
    slug: 'n8n-for-qa',
    content: 'n8n allows QA engineers to build complex automation workflows without writing thousands of lines of boilerplate code. From triggering test suites on specific Slack messages to automatically creating Jira tickets with full error logs when a test fails, n8n connects the entire QA ecosystem.',
    published_at: new Date(Date.now() - 86400000 * 5).toISOString()
  }
];

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<typeof posts[0] | null>(null);

  return (
    <section id="insights" className="py-24 bg-zinc-950 border-t border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-zinc-100 mb-4 tracking-tight">Insights & Articles</h2>
            <p className="text-zinc-400 max-w-2xl text-lg">
              Thoughts on QA trends, machine learning, and automation strategies.
            </p>
          </div>
          <a href="#" className="inline-flex items-center gap-2 text-emerald-500 hover:text-emerald-400 font-medium transition-colors">
            Read All Posts <ArrowRight size={18} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post) => (
            <article key={post.id} className="group flex flex-col justify-between bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 hover:bg-zinc-900 transition-colors">
              <div>
                <div className="flex items-center gap-2 text-sm text-zinc-500 mb-4">
                  <Calendar size={14} />
                  <time dateTime={post.published_at}>
                    {new Date(post.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </time>
                </div>
                <h3 className="text-2xl font-bold text-zinc-100 mb-4 group-hover:text-emerald-400 transition-colors">
                  {post.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed line-clamp-3 mb-8">
                  {post.content}
                </p>
              </div>
              <button 
                onClick={() => setSelectedPost(post)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-100 group-hover:text-emerald-400 transition-colors text-left"
              >
                Read Article <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Article Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm" 
            onClick={() => setSelectedPost(null)} 
          />
          <div className="relative w-full max-w-3xl bg-zinc-950 border border-zinc-800 rounded-3xl p-8 sm:p-12 shadow-2xl overflow-y-auto max-h-[90vh]">
            <button 
              onClick={() => setSelectedPost(null)}
              className="absolute top-6 right-6 text-zinc-400 hover:text-white transition-colors bg-zinc-900 hover:bg-zinc-800 p-2 rounded-full"
            >
              <X size={24} />
            </button>
            <div className="flex items-center gap-2 text-sm text-zinc-500 mb-6">
              <Calendar size={14} />
              <time dateTime={selectedPost.published_at}>
                {new Date(selectedPost.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </time>
            </div>
            <h3 className="text-3xl sm:text-4xl font-bold text-zinc-100 mb-8 pr-12">
              {selectedPost.title}
            </h3>
            <div className="prose prose-invert prose-emerald max-w-none">
              <p className="text-zinc-300 leading-relaxed text-lg">
                {selectedPost.content}
              </p>
              <p className="text-zinc-300 leading-relaxed text-lg mt-6">
                Implementing these strategies requires a fundamental shift in how QA teams operate. By moving away from purely manual execution and embracing automation frameworks, teams can achieve higher test coverage and faster release cycles.
              </p>
              <p className="text-zinc-300 leading-relaxed text-lg mt-6">
                The key is to start small: identify the most repetitive tasks, automate them, and gradually expand your test suite. Quality engineering is an ongoing journey, not a destination.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
