import React from 'react';
import { 
  Sparkles, Globe, Cpu, Layout, Database, BrainCircuit, Bot, Cloud,
  ArrowRight, ShieldCheck, Zap 
} from 'lucide-react';

export default function Services({ services = [] }) {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Brain': return <BrainCircuit size={26} className="text-blue" />;
      case 'Bot': return <Bot size={26} className="text-purple" />;
      case 'Globe': return <Globe size={26} className="text-cyan" />;
      case 'Cloud': return <Cloud size={26} className="text-emerald" />;
      case 'Cpu': return <Cpu size={26} className="text-blue" />;
      case 'Layout': return <Layout size={26} className="text-purple" />;
      case 'Database': return <Database size={26} className="text-emerald" />;
      default: return <Zap size={26} className="text-blue" />;
    }
  };

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Sparkles size={14} />
            <span>Capabilities</span>
          </div>
          <h2 className="section-title">
            What I <span className="gradient-text">Build</span>
          </h2>
          <p className="section-desc">
            From statistical feature engineering and predictive ML models to LLM chatbots and cloud-deployed web apps.
          </p>
        </div>

        <div className="services-grid">
          {services.map((svc, idx) => (
            <div key={idx} className="service-card glass-card">
              <div className="service-icon-box">
                {getIcon(svc.icon)}
              </div>
              <h3 className="service-title">{svc.title}</h3>
              <p className="service-desc">{svc.description}</p>

              <div className="service-perk-list">
                <div className="perk-item">
                  <ShieldCheck size={16} className="text-emerald" />
                  <span>Validated metrics & reproducible pipelines</span>
                </div>
                <div className="perk-item">
                  <Zap size={16} className="text-blue" />
                  <span>Production-ready APIs & cloud integration</span>
                </div>
              </div>

              <a href="#contact" className="service-action-link">
                Get in Touch <ArrowRight size={15} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
