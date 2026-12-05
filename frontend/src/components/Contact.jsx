import React from 'react';
import { FileText, Mail, MapPin, Phone } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { getResumeLinkProps } from '../api';

export default function Contact({ profile }) {
  const email = profile?.email || 'yukthiprabhu160421@gmail.com';
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;
  const phone = profile?.phone || '+91 9241646880';
  const location = profile?.location || 'Bengaluru, Karnataka, India';
  const githubUrl = profile?.socialLinks?.github || 'https://github.com/YUKTHI-PRABHU';
  const linkedinUrl = profile?.socialLinks?.linkedin || 'https://linkedin.com/in/yukthi-prabhu';

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Mail size={14} />
            <span>Get In Touch</span>
          </div>
          <h2 className="section-title">
            Let's Connect &amp; <span className="gradient-text">Collaborate</span>
          </h2>
        </div>

        <div className="contact-single-wrapper">
          <div className="contact-info-card glass-card">
            <h3 className="contact-info-title">Contact Details</h3>
            <p className="contact-info-desc">
              Reach out directly via email, phone, LinkedIn, or GitHub.
            </p>

            <div className="contact-details-list">
              <a href={gmailComposeUrl} target="_blank" rel="noreferrer" className="contact-item" title={`Email ${email}`}>
                <div className="contact-icon-box">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="contact-label">Email</span>
                  <span className="contact-val">{email}</span>
                </div>
              </a>

              <a href={`tel:${phone.replace(/\s+/g, '')}`} className="contact-item">
                <div className="contact-icon-box">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="contact-label">Phone</span>
                  <span className="contact-val">{phone}</span>
                </div>
              </a>

              <div className="contact-item">
                <div className="contact-icon-box">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="contact-label">Location</span>
                  <span className="contact-val">{location}</span>
                </div>
              </div>

              <div className="flex-row gap-2" style={{ marginTop: '0.5rem', flexWrap: 'wrap' }}>
                <a href={linkedinUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm" style={{ flex: 1 }}>
                  <Linkedin size={15} /> LinkedIn
                </a>
                <a href={githubUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm" style={{ flex: 1 }}>
                  <Github size={15} /> GitHub
                </a>
                <a {...getResumeLinkProps(profile)} className="btn btn-secondary btn-sm" style={{ flex: 1 }}>
                  <FileText size={15} /> Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
