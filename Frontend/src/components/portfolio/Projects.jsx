import React, { useState, useEffect } from 'react';
import { Section } from '../layout/Section';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { ExternalLink, Github, AlertCircle, ArrowUpRight } from 'lucide-react';
import api, { getImageUrl } from '../../services/api';

export function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await api.post('/projects/select');
        if (response.data?.success) {
          setProjects(response.data.data || []);
        } else {
          setError('Failed to load projects.');
        }
      } catch (err) {
        setError(err.message || 'An error occurred while fetching projects.');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) {
    return (
      <Section id="projects" className="bg-background">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-text sm:text-4xl mb-4">Featured Projects</h2>
          <div className="h-8 w-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mt-8"></div>
        </div>
      </Section>
    );
  }

  if (error) {
    return (
      <Section id="projects" className="bg-background">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-text sm:text-4xl mb-4">Featured Projects</h2>
          <div className="flex items-center justify-center gap-2 text-red-500 mt-8">
            <AlertCircle className="w-5 h-5" />
            <p>{error}</p>
          </div>
        </div>
      </Section>
    );
  }

  return (
    <Section id="projects" className="py-16 md:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-text mb-4">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Projects</span>
          </h2>
          <p className="text-base text-text/60 max-w-xl mx-auto leading-relaxed">
            Some of the projects I have built while learning and improving my development skills.
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-24 bg-card rounded-2xl border border-border shadow-sm">
            <span className="text-text/60 text-lg">No projects published yet.</span>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project._id || project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}

function ProjectCard({ project }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const description = project.description || '';
  const isLongDescription = description.length > 120;

  return (
    <div className="group flex flex-col h-full bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 transform hover:-translate-y-1">
      
      {/* Full Bleed Image Container */}
      <div className="relative h-56 w-full bg-border/50 overflow-hidden">
        {project.image_url ? (
          <img 
            src={getImageUrl(project.image_url)} 
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-text/40 font-medium bg-background/50">
            <span className="text-sm tracking-widest uppercase opacity-50">No Image</span>
          </div>
        )}
      </div>
      
      {/* Clean Content Area */}
      <div className="p-6 flex-1 flex flex-col bg-card">
        <h3 className="text-xl font-bold text-text mb-2">
          {project.title}
        </h3>
        <div className="mb-6 flex-1">
          <p className={`text-text/70 text-sm leading-relaxed ${!isExpanded && isLongDescription ? 'line-clamp-3' : ''}`}>
            {description}
          </p>
          {isLongDescription && (
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-2 text-primary hover:text-primary/80 text-xs font-bold uppercase tracking-wider transition-colors focus:outline-none"
            >
              {isExpanded ? 'Show Less' : 'Read More...'}
            </button>
          )}
        </div>
        
        {/* Tech Stack Pills */}
        {project.tech_stack && (
          <div className="flex flex-wrap gap-2 mb-6">
            {(Array.isArray(project.tech_stack) ? project.tech_stack : project.tech_stack.split(',')).map((tech, idx) => (
              <span key={idx} className="text-xs font-medium px-2.5 py-1 bg-primary/10 text-primary rounded-md border border-primary/20">
                {tech.trim()}
              </span>
            ))}
          </div>
        )}

        {/* Actions Base */}
        <div className="flex flex-wrap items-center gap-3 mt-auto pt-4 border-t border-border/50">
          {project.live_url && (
            <a href={project.live_url} target="_blank" rel="noopener noreferrer" 
               className="inline-flex items-center justify-center gap-2 text-sm font-semibold bg-primary text-white px-4 py-2 rounded border border-transparent hover:bg-primary/90 transition-colors">
              View Project
              <ExternalLink className="h-4 w-4" />
            </a>
          )}
          {project.github_url && (
            <a href={project.github_url} target="_blank" rel="noopener noreferrer" 
               className="inline-flex items-center justify-center gap-2 text-sm font-semibold bg-transparent text-text px-4 py-2 rounded border border-border hover:bg-border/50 transition-colors">
              <Github className="h-4 w-4" />
              GitHub
            </a>
          )}
        </div>
      </div>

    </div>
  );
}
