import React, { useState } from 'react';
import { 
  Cpu, Code2, BrainCircuit, Layers, Cloud, Sparkles 
} from 'lucide-react';

export default function Skills({ skills = [], softSkills = [] }) {
  const [activeTab, setActiveTab] = useState('All');

  const categories = ['All', 'Languages', 'ML & Data Science', 'Frameworks & Libraries', 'Tools & Cloud'];

  const filteredSkills = activeTab === 'All' 
    ? skills 
    : skills.filter(s => s.category === activeTab);

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Languages': return <Code2 size={15} />;
      case 'ML & Data Science': return <BrainCircuit size={15} />;
      case 'Frameworks & Libraries': return <Layers size={15} />;
      case 'Tools & Cloud': return <Cloud size={15} />;
      default: return <Cpu size={15} />;
    }
  };

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Cpu size={14} />
            <span>Technical Skills</span>
          </div>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section-desc">
            Core languages, machine learning libraries, full-stack frameworks, and cloud platforms used in production.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="skills-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`skills-tab-btn ${activeTab === cat ? 'active' : ''}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {filteredSkills.map((skill, idx) => (
            <div key={idx} className="skill-card glass-card">
              <div className="skill-card-top">
                <div className="skill-info">
                  <span className="skill-cat-pill">
                    {getCategoryIcon(skill.category)}
                    {skill.category}
                  </span>
                  <h4 className="skill-name">{skill.name}</h4>
                </div>
                <span className="skill-percentage mono">{skill.level}%</span>
              </div>

              {/* Progress bar */}
              <div className="skill-progress-track">
                <div 
                  className="skill-progress-bar"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Soft Skills Banner */}
        {softSkills && softSkills.length > 0 && (
          <div className="skills-bottom-banner glass-card">
            <div className="banner-badge">
              <Sparkles size={16} /> Soft Skills
            </div>
            <div className="soft-skills-pills">
              {softSkills.map((item, idx) => (
                <span key={idx} className="tech-tag">{item}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
