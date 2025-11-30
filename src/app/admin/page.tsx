'use client';

import { useState, useEffect } from 'react';

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('projects');
  const [data, setData] = useState<any>({ projects: [], experience: [], skills: [], education: [], contacts: [] });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/projects');
        if (res.ok) {
          setIsAuthenticated(true);
          loadAllData();
        }
      } catch (error) {
        console.error('Auth check failed:', error);
      }
    };
    checkAuth();
  }, []);

  const loadAllData = async () => {
    try {
      const [projects, experience, skills, education, contacts] = await Promise.all([
        fetch('/api/projects').then(r => r.json()),
        fetch('/api/experience').then(r => r.json()),
        fetch('/api/skills').then(r => r.json()),
        fetch('/api/education').then(r => r.json()),
        fetch('/api/contact').then(r => r.json()),
      ]);
      setData({ projects, experience, skills, education, contacts });
    } catch (error) {
      console.error('Failed to load data:', error);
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
        loadAllData();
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
          <h1 className="text-2xl font-bold text-gradient mb-2">Admin Login</h1>
          <p className="text-dark-400 text-sm mb-6">Email: admin@example.com | Password: admin123</p>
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

        <div className="flex gap-4 mb-8 border-b border-dark-700 overflow-x-auto">
          {['projects', 'experience', 'skills', 'education', 'contacts'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 capitalize font-semibold border-b-2 transition whitespace-nowrap ${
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
              <h2 className="text-xl font-bold mb-4">Projects ({data.projects.length})</h2>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {data.projects.map((project: any) => (
                  <div key={project.id} className="bg-dark-800 p-4 rounded-lg">
                    <h3 className="font-semibold text-primary-400">{project.title}</h3>
                    <p className="text-sm text-dark-400 mt-1">{project.description}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {project.technologies?.map((tech: string) => (
                        <span key={tech} className="text-xs bg-dark-700 px-2 py-1 rounded">{tech}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'experience' && (
            <div>
              <h2 className="text-xl font-bold mb-4">Experience ({data.experience.length})</h2>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {data.experience.map((exp: any) => (
                  <div key={exp.id} className="bg-dark-800 p-4 rounded-lg">
                    <h3 className="font-semibold text-primary-400">{exp.position}</h3>
                    <p className="text-sm text-dark-300">{exp.company}</p>
                    <p className="text-xs text-dark-500 mt-1">{new Date(exp.startDate).toLocaleDateString()} - {exp.endDate ? new Date(exp.endDate).toLocaleDateString() : 'Present'}</p>
                    <p className="text-sm text-dark-400 mt-2">{exp.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'skills' && (
            <div>
              <h2 className="text-xl font-bold mb-4">Skills ({data.skills.length})</h2>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {data.skills.map((skill: any) => (
                  <div key={skill.id} className="bg-dark-800 p-3 rounded-lg flex justify-between items-center">
                    <div>
                      <span className="font-semibold">{skill.name}</span>
                      <span className="text-xs text-dark-500 ml-2">({skill.category})</span>
                    </div>
                    <div className="w-24 h-2 bg-dark-700 rounded-full">
                      <div className="h-full bg-primary-500 rounded-full" style={{ width: `${skill.level}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'education' && (
            <div>
              <h2 className="text-xl font-bold mb-4">Education ({data.education.length})</h2>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {data.education.map((edu: any) => (
                  <div key={edu.id} className="bg-dark-800 p-4 rounded-lg">
                    <h3 className="font-semibold text-primary-400">{edu.degree} in {edu.field}</h3>
                    <p className="text-sm text-dark-300">{edu.school}</p>
                    <p className="text-xs text-dark-500 mt-1">GPA: {edu.gpa}</p>
                    <p className="text-xs text-dark-500">{new Date(edu.startDate).toLocaleDateString()} - {edu.endDate ? new Date(edu.endDate).toLocaleDateString() : 'Present'}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'contacts' && (
            <div>
              <h2 className="text-xl font-bold mb-4">Contact Messages ({data.contacts.length})</h2>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {data.contacts.length === 0 ? (
                  <p className="text-dark-400">No messages yet</p>
                ) : (
                  data.contacts.map((contact: any) => (
                    <div key={contact.id} className="bg-dark-800 p-4 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-primary-400">{contact.name}</h3>
                        <span className="text-xs bg-dark-700 px-2 py-1 rounded">{contact.status}</span>
                      </div>
                      <p className="text-sm text-dark-300">{contact.email}</p>
                      {contact.phone && <p className="text-sm text-dark-300">{contact.phone}</p>}
                      <p className="text-sm text-dark-400 mt-2">{contact.message}</p>
                      <p className="text-xs text-dark-500 mt-2">{new Date(contact.createdAt).toLocaleString()}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
