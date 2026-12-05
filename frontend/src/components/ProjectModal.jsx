import React, { useEffect } from 'react';
import { X, ExternalLink, CheckCircle2, Layers } from 'lucide-react';
import { Github } from './Icons';
import { resolveProjectImage } from '../api';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-dialog glass-card" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div>
            <span className="project-cat-badge">{project.category}</span>
            <h2 className="modal-title">{project.title}</h2>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        {/* Modal Image */}
        <div className="modal-image-wrapper">
          <img src={resolveProjectImage(project.image)} alt={project.title} className="modal-image" />
        </div>

        {/* Modal Content */}
        <div className="modal-body">
          <p className="modal-description">{project.description}</p>

          {/* Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="modal-section">
              <h4 className="modal-section-title">
                <Layers size={16} /> Key Achievements & Architecture
              </h4>
              <ul className="modal-highlights-list">
                {project.highlights.map((h, i) => (
                  <li key={i}>
                    <CheckCircle2 size={16} className="text-cyan mt-1" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech stack tags */}
          <div className="modal-section">
            <h4 className="modal-section-title">Technologies Used</h4>
            <div className="project-tags">
              {project.tags.map((tag, i) => (
                <span key={i} className="tech-tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="modal-footer">
          {project.githubUrl && (
            <a 
              href={project.githubUrl} 
              target="_blank" 
              rel="noreferrer" 
              className="btn btn-secondary"
            >
              <Github size={16} /> View Source Code
            </a>
          )}
          {project.liveUrl && (
            <a 
              href={project.liveUrl} 
              target="_blank" 
              rel="noreferrer" 
              className="btn btn-primary"
            >
              <ExternalLink size={16} /> Live Application
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
