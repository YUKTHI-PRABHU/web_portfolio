import React, { useState } from 'react';
import { 
  ExternalLink, ArrowUpRight, Eye 
} from 'lucide-react';
import { Github } from './Icons';
import { resolveProjectImage } from '../api';

export default function Projects({ projects = [], onSelectProject }) {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Full-Stack / NLP', 'AI / LLM & NLP'];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-desc">
            AI/ML applications, NLP document pipelines, healthcare diagnostics, and full-stack web solutions.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="projects-filter-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card glass-card">
              <button
                type="button"
                className="project-image-box"
                onClick={() => onSelectProject(project)}
                aria-label={`View details for ${project.title}`}
              >
                <img 
                  src={resolveProjectImage(project.image)} 
                  alt={project.title} 
                  className="project-image"
                  loading="lazy"
                />
                <div className="project-overlay">
                  <span className="btn btn-primary btn-sm">
                    <Eye size={16} /> View Case Study
                  </span>
                </div>
                <span className="project-cat-badge">{project.category}</span>
                {project.period && (
                  <span className="project-period-badge">{project.period}</span>
                )}
              </button>

              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-tagline">{project.tagline}</p>

                {/* Tech Tags */}
                <div className="project-tags">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="tech-tag">{tag}</span>
                  ))}
                </div>

                {/* Action Links */}
                <div className="project-footer">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="project-link-btn"
                  >
                    <span>Details & Architecture</span>
                    <ArrowUpRight size={15} />
                  </button>

                  <div className="project-icon-links">
                    {project.githubUrl && (
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="icon-link"
                        title="GitHub Repository"
                      >
                        <Github size={18} />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a 
                        href={project.liveUrl} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="icon-link"
                        title="Live Demo"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
