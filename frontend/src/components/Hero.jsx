import React, { useState, useEffect, useMemo } from 'react';
import { FileText, Mail, MapPin, Phone } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { getResumeLinkProps } from '../api';

const DEFAULT_SUBTITLES = [
  "AI Software Engineer",
  "Machine Learning & Healthcare Analytics",
  "Python, Flask & React Developer",
  "LLM & Cloud Solutions Builder"
];

export default function Hero({ profile }) {
  const subtitles = useMemo(() => profile?.subtitles || DEFAULT_SUBTITLES, [profile?.subtitles]);

  const [currentSubtitleIndex, setCurrentSubtitleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = subtitles[currentSubtitleIndex];
    let timeout;

    if (!isDeleting && displayedText !== fullText) {
      timeout = setTimeout(() => {
        setDisplayedText(fullText.substring(0, displayedText.length + 1));
      }, 65);
    } else if (!isDeleting && displayedText === fullText) {
      timeout = setTimeout(() => setIsDeleting(true), 1800);
    } else if (isDeleting && displayedText !== "") {
      timeout = setTimeout(() => {
        setDisplayedText(fullText.substring(0, displayedText.length - 1));
      }, 35);
    } else if (isDeleting && displayedText === "") {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setCurrentSubtitleIndex((prev) => (prev + 1) % subtitles.length);
      }, 150);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentSubtitleIndex, subtitles]);

  const email = profile?.email || "yukthiprabhu160421@gmail.com";
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
  const githubUrl = profile?.socialLinks?.github || "https://github.com/YUKTHI-PRABHU";
  const linkedinUrl = profile?.socialLinks?.linkedin || "https://linkedin.com/in/yukthi-prabhu";

  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        {/* Hero Copy */}
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">{profile?.name || "Yukthi Prabhu"}</span>
          </h1>

          <div className="hero-subtitle-wrapper">
            <span className="hero-role-prefix">&gt; </span>
            <span className="hero-typing-text">{displayedText}</span>
            <span className="typing-cursor">|</span>
          </div>

          <p className="hero-bio">
            {profile?.bio || 
              "AI Software Engineer with experience in machine learning, healthcare data analytics, feature engineering, statistical analysis, and cloud deployment. Seeking to develop scalable AI solutions and data-driven applications that solve real-world problems."}
          </p>

          {/* Social Icons & Location */}
          <div className="hero-socials">
            <span className="hero-socials-label">Connect:</span>
            <a href={githubUrl} target="_blank" rel="noreferrer" className="social-icon-btn" title="GitHub">
              <Github size={18} />
            </a>
            <a href={linkedinUrl} target="_blank" rel="noreferrer" className="social-icon-btn" title="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href={gmailComposeUrl} target="_blank" rel="noreferrer" className="social-icon-btn" title={`Email ${email}`}>
              <Mail size={18} />
            </a>
            <a href={`tel:${profile?.phone || '+919241646880'}`} className="social-icon-btn" title={profile?.phone || '+91 9241646880'}>
              <Phone size={18} />
            </a>
            <a {...getResumeLinkProps(profile)} className="resume-link-btn">
              <FileText size={16} />
              <span>Resume</span>
            </a>
            <span className="hero-location-chip">
              <MapPin size={14} className="text-blue" />
              {profile?.location || "Bengaluru, Karnataka, India"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
