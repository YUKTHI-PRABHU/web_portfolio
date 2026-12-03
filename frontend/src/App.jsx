import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import { fetchPortfolioData, FALLBACK_DATA } from './api';
import './App.css';

export default function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') || 'light';
  });
  const [portfolioData, setPortfolioData] = useState(FALLBACK_DATA);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  useEffect(() => {
    let isMounted = true;
    const loadData = async () => {
      const result = await fetchPortfolioData();
      if (isMounted && result.data) {
        setPortfolioData(result.data);
      }
    };
    loadData();

    const interval = setInterval(loadData, 15000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="portfolio-app">
      {/* Dynamic Background Orbs (Subtle on white mode, glowing in dark mode) */}
      <div className="ambient-bg" aria-hidden="true">
        <div className="ambient-blob-1"></div>
        <div className="ambient-blob-2"></div>
        <div className="ambient-blob-3"></div>
      </div>

      {/* Navigation */}
      <Navbar 
        theme={theme} 
        toggleTheme={toggleTheme} 
      />

      {/* Main Content */}
      <main>
        <Hero profile={portfolioData.profile} />
        <Experience 
          experience={portfolioData.experience} 
        />
        <Projects 
          projects={portfolioData.projects} 
          onSelectProject={(proj) => setSelectedProject(proj)} 
        />
        <Contact 
          profile={portfolioData.profile} 
        />
      </main>

      {/* Footer */}
      <Footer profile={portfolioData.profile} />

      {/* Project Case Study Modal */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </div>
  );
}
