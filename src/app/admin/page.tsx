'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('projects');
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Check if already authenticated
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/projects');
        if (res.ok) {
          setIsAuthenticated(true);
          loadProjects();
        }
      } catch (error) {
        console.error('Auth check failed:', error);
      }
    };
    checkAuth();
  }, []);

  const loadProjects = async () => {
    try {
      const res = await fetch('/api/projects');
      if (res.ok) {
        const data = await res.json();
        setProjects(data);
      }
    } catch (error) {
      console.error('Failed to load projects:', error);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (res.ok) {
        setIsAuthenticated(true);
        setEmail('');
        setPassword('');
        loadProjects();
      } else {
        alert('Login failed');
      }
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-dark-950 flex items-center justify-center">
        <div className="bg-dark-900 border border-dark-700 rounded-2xl p-8 w-full max-w-md">
          <h1 className="text-2xl font-bold text-gradient mb-6">Admin Login</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-dark-300 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-dark-800 border border-dark-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-500"
                required
              />
            </div>
            <div>
              <label className="block text-dark-300 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-dark-800 border border-dark-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-primary-500"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-500 text-white py-2 rounded-lg font-semibold hover:bg-primary-600 disabled:opacity-50"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-950 text-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gradient">Admin Dashboard</h1>
          <button
            onClick={() => setIsAuthenticated(false)}
            className="bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700"
          >
            Logout
          </button>
        </div>

        <div className="flex gap-4 mb-8 border-b border-dark-700">
          {['projects', 'experience', 'skills', 'education', 'contact'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 capitalize font-semibold border-b-2 transition ${
                activeTab === tab
                  ? 'border-primary-500 text-primary-400'
                  : 'border-transparent text-dark-400 hover:text-dark-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="bg-dark-900 border border-dark-700 rounded-2xl p-6">
          {activeTab === 'projects' && (
            <div>
              <h2 className="text-xl font-bold mb-4">Manage Projects</h2>
              <p className="text-dark-400 mb-4">Total: {projects.length} projects</p>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {projects.map((project) => (
                  <div key={project.id} className="bg-dark-800 p-4 rounded-lg flex justify-between items-center">
                    <div>
                      <h3 className="font-semibold">{project.title}</h3>
                      <p className="text-sm text-dark-400">{project.description}</p>
                    </div>
                    <div className="space-x-2">
                      <button className="bg-blue-600 px-3 py-1 rounded text-sm hover:bg-blue-700">Edit</button>
                      <button className="bg-red-600 px-3 py-1 rounded text-sm hover:bg-red-700">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
              <button className="mt-4 bg-primary-500 px-4 py-2 rounded-lg font-semibold hover:bg-primary-600">
                + Add Project
              </button>
            </div>
          )}

          {activeTab === 'experience' && (
            <div>
              <h2 className="text-xl font-bold mb-4">Manage Experience</h2>
              <p className="text-dark-400">Experience management coming soon...</p>
              <button className="mt-4 bg-primary-500 px-4 py-2 rounded-lg font-semibold hover:bg-primary-600">
                + Add Experience
              </button>
            </div>
          )}

          {activeTab === 'skills' && (
            <div>
              <h2 className="text-xl font-bold mb-4">Manage Skills</h2>
              <p className="text-dark-400">Skills management coming soon...</p>
              <button className="mt-4 bg-primary-500 px-4 py-2 rounded-lg font-semibold hover:bg-primary-600">
                + Add Skill
              </button>
            </div>
          )}

          {activeTab === 'education' && (
            <div>
              <h2 className="text-xl font-bold mb-4">Manage Education</h2>
              <p className="text-dark-400">Education management coming soon...</p>
              <button className="mt-4 bg-primary-500 px-4 py-2 rounded-lg font-semibold hover:bg-primary-600">
                + Add Education
              </button>
            </div>
          )}

          {activeTab === 'contact' && (
            <div>
              <h2 className="text-xl font-bold mb-4">Contact Messages</h2>
              <p className="text-dark-400">Contact form submissions will appear here...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
