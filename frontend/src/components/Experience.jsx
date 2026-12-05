import React from 'react';
import { Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export default function Experience({ experience = [] }) {
  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="section-desc">
            Delivering machine learning models, audio pipelines, LLM solutions, and scalable backend integrations.
          </p>
        </div>

        <div className="timeline-container" style={{ paddingLeft: 0 }}>
          {experience.map((item, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-card glass-card">
                <div className="timeline-header">
                  <div>
                    <h3 className="timeline-role">{item.role}</h3>
                    <div className="timeline-company gradient-text">{item.company}</div>
                  </div>
                  <div className="timeline-meta">
                    <span className="timeline-period">
                      <Calendar size={14} />
                      {item.period}
                    </span>
                    <span className="timeline-location">
                      <MapPin size={14} />
                      {item.location}
                    </span>
                  </div>
                </div>

                <p className="timeline-desc">{item.description}</p>

                {/* Key Achievements */}
                {item.achievements && item.achievements.length > 0 && (
                  <ul
                    className="timeline-achievements"
                    style={item.technologies && item.technologies.length > 0 ? undefined : { marginBottom: 0 }}
                  >
                    {item.achievements.map((ach, aIdx) => (
                      <li key={aIdx}>
                        <CheckCircle2 size={15} className="achievement-icon text-cyan" />
                        <span>{ach}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Skills / Technologies */}
                {item.technologies && item.technologies.length > 0 && (
                  <div className="timeline-techs">
                    {item.technologies.map((tech, tIdx) => (
                      <span key={tIdx} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
