import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, LayoutDashboard, Briefcase, FileText, Users, Trash2 } from 'lucide-react';

export default function Admin() {
  const [activeTab, setActiveTab] = useState('projects');
  const [projects, setProjects] = useState<any[]>([]);
  const [posts, setPosts] = useState<any[]>([]);
  const [leads, setLeads] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    checkAuth();
    fetchData();
  }, []);

  const checkAuth = async () => {
    const res = await fetch('/api/auth/me');
    if (!res.ok) navigate('/admin/login');
  };

  const fetchData = async () => {
    try {
      const [projRes, postRes, leadRes] = await Promise.all([
        fetch('/api/projects'),
        fetch('/api/posts'),
        fetch('/api/leads')
      ]);
      if (projRes.ok) setProjects(await projRes.json());
      if (postRes.ok) setPosts(await postRes.json());
      if (leadRes.ok) setLeads(await leadRes.json());
    } catch (err) {
      console.error('Failed to fetch data');
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    navigate('/admin/login');
  };

  const handleDelete = async (type: string, id: number) => {
    if (!confirm('Are you sure?')) return;
    await fetch(`/api/${type}/${id}`, { method: 'DELETE' });
    fetchData();
  };

  return (
    <div className="min-h-screen bg-zinc-950 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-zinc-900 border-r border-zinc-800 p-6 flex flex-col">
        <div className="flex items-center gap-2 text-xl font-semibold text-zinc-100 mb-10">
          <LayoutDashboard className="text-emerald-500" />
          <span>Admin Panel</span>
        </div>
        <nav className="flex-1 space-y-2">
          <button
            onClick={() => setActiveTab('projects')}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${activeTab === 'projects' ? 'bg-emerald-500/10 text-emerald-500' : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100'}`}
          >
            <Briefcase size={18} /> Projects
          </button>
          <button
            onClick={() => setActiveTab('posts')}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${activeTab === 'posts' ? 'bg-emerald-500/10 text-emerald-500' : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100'}`}
          >
            <FileText size={18} /> Blog Posts
          </button>
          <button
            onClick={() => setActiveTab('leads')}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${activeTab === 'leads' ? 'bg-emerald-500/10 text-emerald-500' : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100'}`}
          >
            <Users size={18} /> Leads
          </button>
        </nav>
        <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-2 text-zinc-400 hover:text-red-400 transition-colors mt-auto">
          <LogOut size={18} /> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-10 overflow-y-auto">
        <h1 className="text-3xl font-bold text-zinc-100 mb-8 capitalize">{activeTab}</h1>
        
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
          {activeTab === 'projects' && (
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-zinc-100">Manage Projects</h2>
                <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Add Project
                </button>
              </div>
              <div className="space-y-4">
                {projects.map(p => (
                  <div key={p.id} className="flex items-center justify-between p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
                    <div>
                      <h3 className="font-medium text-zinc-100">{p.title}</h3>
                      <p className="text-sm text-zinc-500 truncate max-w-md">{p.problem}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleDelete('projects', p.id)} className="p-2 text-zinc-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'posts' && (
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-zinc-100">Manage Blog Posts</h2>
                <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  Add Post
                </button>
              </div>
              <div className="space-y-4">
                {posts.map(p => (
                  <div key={p.id} className="flex items-center justify-between p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
                    <div>
                      <h3 className="font-medium text-zinc-100">{p.title}</h3>
                      <p className="text-sm text-zinc-500">/{p.slug}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleDelete('posts', p.id)} className="p-2 text-zinc-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'leads' && (
            <div className="p-6">
              <h2 className="text-xl font-semibold text-zinc-100 mb-6">Contact Leads</h2>
              <div className="space-y-4">
                {leads.map(l => (
                  <div key={l.id} className="p-4 bg-zinc-950 border border-zinc-800 rounded-xl">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-medium text-zinc-100">{l.name}</h3>
                        <a href={`mailto:${l.email}`} className="text-sm text-emerald-500 hover:underline">{l.email}</a>
                      </div>
                      <span className="text-xs text-zinc-500">{new Date(l.created_at).toLocaleDateString()}</span>
                    </div>
                    <p className="text-sm text-zinc-400 mt-2">{l.message}</p>
                  </div>
                ))}
                {leads.length === 0 && <p className="text-zinc-500 text-sm">No leads yet.</p>}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
