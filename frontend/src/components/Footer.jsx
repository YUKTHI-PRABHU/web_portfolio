import React from 'react';
import { ArrowUp, FileText, Terminal, Mail, Phone } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { getResumeLinkProps } from '../api';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ profile }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const email = profile?.email || 'yukthiprabhu160421@gmail.com';
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
  const phone = profile?.phone || '+91 9241646880';
  const githubUrl = profile?.socialLinks?.github || 'https://github.com/YUKTHI-PRABHU';
  const linkedinUrl = profile?.socialLinks?.linkedin || 'https://linkedin.com/in/yukthi-prabhu';

  return (
    <footer className="footer-wrapper">
      <div className="container footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="nav-logo">
              <div className="logo-icon-box">
                <Terminal size={18} className="logo-icon" />
              </div>
              <span className="logo-text">
                Yukthi <span className="logo-dot">Prabhu</span>
              </span>
            </div>
            <p className="footer-tagline">
              AI Software Engineer building scalable ML, NLP, and full-stack cloud applications.
            </p>
          </div>

          <div className="footer-nav">
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-socials">
            <a href={githubUrl} target="_blank" rel="noreferrer" className="social-icon-btn" title="GitHub">
              <Github size={18} />
            </a>
            <a href={linkedinUrl} target="_blank" rel="noreferrer" className="social-icon-btn" title="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href={gmailComposeUrl} target="_blank" rel="noreferrer" className="social-icon-btn" title={`Email ${email}`}>
              <Mail size={18} />
            </a>
            <a href={`tel:${phone.replace(/\s+/g, '')}`} className="social-icon-btn" title={phone}>
              <Phone size={18} />
            </a>
            <a {...getResumeLinkProps(profile)} className="resume-link-btn">
              <FileText size={16} />
              <span>Resume</span>
            </a>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {CURRENT_YEAR} {profile?.name || "Yukthi Prabhu"}.
          </p>

          <button onClick={scrollToTop} className="back-to-top-btn" title="Back to top">
            <span>Back to top</span>
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}
