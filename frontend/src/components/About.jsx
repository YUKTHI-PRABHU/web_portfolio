import React from 'react';
import { User, BrainCircuit, LineChart, AudioWaveform, CloudCog } from 'lucide-react';

export default function About({ profile }) {
  const stats = profile?.stats || [
    { label: "MCI & Dementia Accuracy", value: "85–90%" },
    { label: "NLP Sentiment Accuracy", value: "92%" },
    { label: "B.E. CS CGPA (VTU)", value: "9.00" },
    { label: "Preprocessing Time Saved", value: "70–80%" }
  ];

  const highlights = [
    {
      icon: <BrainCircuit size={22} className="text-blue" />,
      title: "Machine Learning & Diagnostics",
      desc: "Designing Random Forest, KNN, SVM, XGBoost, and ensemble models with Stratified 5-Fold Cross-Validation, TabPFN, and TabNet for clinical healthcare insights."
    },
    {
      icon: <LineChart size={22} className="text-cyan" />,
      title: "Feature Engineering & Statistics",
      desc: "Extracting clinical and audiometric features (PTA, polynomial curves, residual errors) validated via ANOVA, Chi-Square, PCA, and K-Means clustering."
    },
    {
      icon: <AudioWaveform size={22} className="text-purple" />,
      title: "Automated Audio & LLM Pipelines",
      desc: "Building automated acoustic DSP pipelines (F0, Jitter, Shimmer, HNR, CPPs, AVQI) and Gemini 2.5 Flash / Mistral AI / Hugging Face NLP applications."
    },
    {
      icon: <CloudCog size={22} className="text-emerald" />,
      title: "Full-Stack & Cloud Deployment",
      desc: "Shipping end-to-end applications with React, Flask, FastAPI, REST APIs, Shipfusion 3PL webhooks, Google Cloud Platform (GCP), Firestore, and Docker."
    }
  ];

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <User size={14} />
            <span>About Me</span>
          </div>
          <h2 className="section-title">
            Engineering Scalable <span className="gradient-text">AI Solutions</span>
          </h2>
          <p className="section-desc">
            {profile?.bio || "AI Software Engineer with experience in machine learning, healthcare data analytics, feature engineering, statistical analysis, and cloud deployment."}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-card glass-card">
              <div className="stat-value gradient-text">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Highlight Cards */}
        <div className="about-highlights-grid">
          {highlights.map((item, idx) => (
            <div key={idx} className="highlight-card glass-card">
              <div className="highlight-icon-box">
                {item.icon}
              </div>
              <h3 className="highlight-title">{item.title}</h3>
              <p className="highlight-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
