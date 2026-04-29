import React, { useState, useEffect } from 'react';
import { Section } from '../components/layout/Section';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Plus, Trash2, Edit2, Image as ImageIcon, Check, Lock, Eye, EyeOff } from 'lucide-react';
import api, { adminApi, getImageUrl } from '../services/api';
import toast from 'react-hot-toast';

// Utility to convert File to Base64
const convertToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};

export default function Admin() {
  const [activeTab, setActiveTab] = useState('projects');
  const [isAuthenticated, setIsAuthenticated] = useState(!!sessionStorage.getItem('admin_key'));
  const [loginKey, setLoginKey] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!loginKey) return;

    const trimmedKey = loginKey.trim();
    try {
      // Temporarily store to let interceptor pick it up for the verify call
      sessionStorage.setItem('admin_key', trimmedKey);
      
      const res = await adminApi.post('/admin/verify');
      
      if (res.data?.success) {
        setIsAuthenticated(true);
        toast.success('Access Granted');
      }
    } catch (err) {
      sessionStorage.removeItem('admin_key');
      console.error(err);
      toast.error('Invalid Secret Key');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('admin_key');
    setIsAuthenticated(false);
    toast('Logged out');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 border-2 border-primary/20 shadow-2xl">
          <div className="flex flex-col items-center gap-6">
            <div className="p-4 bg-primary/10 rounded-full">
              <Lock className="w-10 h-10 text-primary" />
            </div>
            <div className="text-center">
              <h1 className="text-2xl font-bold text-text mb-2">Admin Access</h1>
              <p className="text-text/60 text-sm">Enter your secret key to manage content.</p>
            </div>
            <form onSubmit={handleLogin} className="w-full space-y-4">
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="Enter Secret Key"
                  value={loginKey}
                  onChange={(e) => setLoginKey(e.target.value)}
                  className="w-full h-12 pl-4 pr-12 rounded-xl border border-border bg-card focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-text/40 hover:text-primary transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              <Button type="submit" className="w-full h-12 text-lg font-bold">
                Unlock Dashboard
              </Button>
            </form>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-text transition-colors duration-300 font-sans p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-text">Admin Dashboard</h1>
              <p className="text-text/70">Manage your portfolio content securely.</p>
            </div>
            <Button variant="primary" size="sm" onClick={handleLogout} className="ml-4 opacity-50 hover:opacity-100">
              Logout
            </Button>
          </div>
          
          <div className="flex gap-2 bg-border bg-border p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('projects')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'projects' 
                  ? 'bg-card text-text shadow-sm  text-text' 
                  : 'text-text/70 hover:text-text text-text/70 hover:text-primary'
              }`}
            >
              Projects
            </button>
            <button
              onClick={() => setActiveTab('skills')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'skills' 
                  ? 'bg-card text-text shadow-sm  text-text' 
                  : 'text-text/70 hover:text-text text-text/70 hover:text-primary'
              }`}
            >
              Skills
            </button>
          </div>
        </div>

        <div className="bg-card bg-card rounded-xl border border-border shadow-sm min-h-[600px]">
          {activeTab === 'projects' ? <ProjectsManager /> : <SkillsManager />}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// PROJECTS MANAGER
// ==========================================
function ProjectsManager() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ id: null, title: '', description: '', image_url: '', live_url: '', github_url: '', tech_stack: '' });
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await api.post('/projects/select');
      if (res.data?.success) setProjects(res.data.data || []);
    } catch (err) {
      console.error(err);
      alert('Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      try {
        const base64 = await convertToBase64(file);
        setFormData(prev => ({ ...prev, image_url: base64 }));
        setImagePreview(base64);
      } catch (err) {
        console.error('Error converting image:', err);
        alert('Failed to process image');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await adminApi.post(`/projects/update`, formData);
        toast.success('Project updated successfully!');
      } else {
        await adminApi.post('/projects/insert', formData);
        toast.success('Project created successfully!');
      }
      resetForm();
      fetchProjects();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to save project');
    }
  };

  const handleEdit = (project) => {
    setFormData({
      id: project._id,
      title: project.title || '',
      description: project.description || '',
      image_url: project.image_url || '',
      live_url: project.live_url || '',
      github_url: project.github_url || '',
      tech_stack: project.tech_stack || ''
    });
    setImagePreview(project.image_url ? getImageUrl(project.image_url) : '');
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await adminApi.post(`/projects/delete`, { id });
        toast.success('Project deleted successfully!');
        fetchProjects();
      } catch (err) {
        console.error(err);
        toast.error('Failed to delete project');
      }
    }
  };

  const resetForm = () => {
    setFormData({ id: null, title: '', description: '', image_url: '', live_url: '', github_url: '', tech_stack: '' });
    setImagePreview('');
    setIsEditing(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800 h-full">
      {/* List */}
      <div className="lg:col-span-2 p-6 overflow-y-auto max-h-[800px]">
        {loading ? (
          <div className="text-center py-10">Loading projects...</div>
        ) : (
          <div className="space-y-4">
            {projects.map(p => (
              <Card key={p._id} className="p-4 flex flex-col sm:flex-row gap-4 items-center">
                <div className="w-24 h-16 bg-card/50 bg-border rounded flex-shrink-0 overflow-hidden">
                  {p.image_url ? (
                    <img src={getImageUrl(p.image_url)} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-text/50">
                      <ImageIcon className="w-6 h-6" />
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0 text-center sm:text-left">
                  <h4 className="font-semibold text-text text-text truncate">{p.title}</h4>
                  <p className="text-sm text-text/60 truncate">{p.description}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => handleEdit(p)}>
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleDelete(p._id)} 
                    className="border-red-500/50 text-red-500 hover:bg-red-500 hover:text-white hover:border-red-500 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
            {projects.length === 0 && <p className="text-center text-text/60 py-10">No projects found.</p>}
          </div>
        )}
      </div>

      {/* Form */}
      <div className="p-6 bg-background bg-background">
        <h3 className="text-lg font-semibold mb-6 flex items-center justify-between">
          {isEditing ? 'Edit Project' : 'Add New Project'}
          {isEditing && (
            <Button variant="ghost" size="sm" onClick={resetForm}>Cancel</Button>
          )}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Project Name</label>
            <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full p-2 rounded border border-border bg-card" />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea required rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full p-2 rounded border border-border bg-card resize-none" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Live Link</label>
              <input type="text" value={formData.live_url} onChange={e => setFormData({...formData, live_url: e.target.value})} className="w-full p-2 rounded border border-border bg-card" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">GitHub Link</label>
              <input type="text" value={formData.github_url} onChange={e => setFormData({...formData, github_url: e.target.value})} className="w-full p-2 rounded border border-border bg-card" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Tech Stack (comma separated)</label>
            <input type="text" value={formData.tech_stack} onChange={e => setFormData({...formData, tech_stack: e.target.value})} placeholder="React, Node.js, MSSQL" className="w-full p-2 rounded border border-border bg-card" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Project Image</label>
            <div className="flex items-center gap-4">
              {imagePreview ? (
                <img src={imagePreview} alt="Preview" className="w-16 h-16 rounded object-cover border border-border" />
              ) : (
                <div className="w-16 h-16 rounded bg-border bg-border flex items-center justify-center">
                  <ImageIcon className="w-6 h-6 text-text/50" />
                </div>
              )}
              <input type="file" accept="image/*" onChange={handleImageChange} className="text-sm" />
            </div>
          </div>

          <Button type="submit" className="w-full mt-4">
            {isEditing ? 'Save Changes' : 'Create Project'}
          </Button>
        </form>
      </div>
    </div>
  );
}

// ==========================================
// SKILLS MANAGER
// ==========================================
function SkillsManager() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ id: null, skill_name: '', category: 'Frontend', level: 80, icon: '' });
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      setLoading(true);
      const res = await api.post('/skills/select');
      if (res.data?.success) setSkills(res.data.data || []);
    } catch (err) {
      console.error(err);
      alert('Failed to load skills');
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      try {
        const base64 = await convertToBase64(file);
        setFormData(prev => ({ ...prev, icon: base64 }));
        setImagePreview(base64);
      } catch (err) {
        console.error('Error converting image:', err);
        alert('Failed to process image');
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await adminApi.post(`/skills/update`, formData);
        toast.success('Skill updated successfully!');
      } else {
        await adminApi.post('/skills/insert', formData);
        toast.success('Skill created successfully!');
      }
      resetForm();
      fetchSkills();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to save skill');
    }
  };

  const handleEdit = (skill) => {
    setFormData({
      id: skill._id,
      skill_name: skill.skill_name || '',
      category: skill.category || 'Frontend',
      level: skill.level || 80,
      icon: skill.icon || ''
    });
    setImagePreview(skill.icon ? getImageUrl(skill.icon) : '');
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this skill?')) {
      try {
        await adminApi.post(`/skills/delete`, { id });
        toast.success('Skill deleted successfully!');
        fetchSkills();
      } catch (err) {
        console.error(err);
        toast.error('Failed to delete skill');
      }
    }
  };

  const resetForm = () => {
    setFormData({ id: null, skill_name: '', category: 'Frontend', level: 80, icon: '' });
    setImagePreview('');
    setIsEditing(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800 h-full">
      {/* List */}
      <div className="lg:col-span-2 p-6 overflow-y-auto max-h-[800px]">
        {loading ? (
          <div className="text-center py-10">Loading skills...</div>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {skills.map(s => (
              <Card key={s._id} className="p-4 flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  {s.icon ? (
                    <img src={getImageUrl(s.icon)} alt="" className="w-8 h-8 object-contain" />
                  ) : (
                    <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">{(s.skill_name || '?').charAt(0)}</div>
                  )}
                  <div>
                    <h4 className="font-semibold text-sm">{s.skill_name}</h4>
                    <span className="text-xs text-text/60">{s.category}</span>
                  </div>
                </div>
                <div className="flex opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="ghost" size="sm" onClick={() => handleEdit(s)}>
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handleDelete(s._id)} 
                    className="border-red-500/50 text-red-500 hover:bg-red-500 hover:text-white hover:border-red-500 transition-all ml-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
            {skills.length === 0 && <p className="col-span-2 text-center text-text/60 py-10">No skills found.</p>}
          </div>
        )}
      </div>

      {/* Form */}
      <div className="p-6 bg-background bg-background">
        <h3 className="text-lg font-semibold mb-6 flex items-center justify-between">
          {isEditing ? 'Edit Skill' : 'Add New Skill'}
          {isEditing && (
            <Button variant="ghost" size="sm" onClick={resetForm}>Cancel</Button>
          )}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Skill Name</label>
            <input required type="text" value={formData.skill_name} onChange={e => setFormData({...formData, skill_name: e.target.value})} className="w-full p-2 rounded border border-border bg-card" />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Category (Level)</label>
            <select required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full p-2 rounded border border-border bg-card">
              <option value="Frontend">Frontend</option>
              <option value="Backend">Backend</option>
              <option value="Database">Database</option>
              <option value="Cloud">Cloud</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Proficiency Level (0-100)</label>
            <input required type="number" min="0" max="100" value={formData.level} onChange={e => setFormData({...formData, level: parseInt(e.target.value) || 0})} className="w-full p-2 rounded border border-border bg-card" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Skill Icon (Image)</label>
            <div className="flex items-center gap-4">
              {imagePreview ? (
                <img src={imagePreview} alt="Preview" className="w-12 h-12 rounded object-contain border border-border bg-card" />
              ) : (
                <div className="w-12 h-12 rounded bg-border bg-border flex items-center justify-center">
                  <ImageIcon className="w-5 h-5 text-text/50" />
                </div>
              )}
              <input type="file" accept="image/*" onChange={handleImageChange} className="text-sm" />
            </div>
          </div>

          <Button type="submit" className="w-full mt-4">
            {isEditing ? 'Save Changes' : 'Create Skill'}
          </Button>
        </form>
      </div>
    </div>
  );
}
