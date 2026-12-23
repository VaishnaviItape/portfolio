import React, { useEffect } from 'react';
import { X, Printer, ExternalLink, Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/profile';

const ResumeModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="resume-modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Resume Preview">
      <div className="resume-modal-shell" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal-toolbar no-print">
          <div className="toolbar-title">
            <strong>Resume Preview</strong>
            <span>{profile.name} — {profile.role}</span>
          </div>
          <div className="toolbar-actions">
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                download
                className="btn-toolbar secondary"
              >
                <ExternalLink size={16} />
                Download PDF
              </a>
            )}
            <button
              type="button"
              className="btn-toolbar primary"
              onClick={() => window.print()}
            >
              <Printer size={16} />
              Print / Save PDF
            </button>
            <button
              type="button"
              className="btn-toolbar icon-only"
              onClick={onClose}
              aria-label="Close resume preview"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="resume-modal-scroll">
          <article className="resume-printable">
            <header className="rp-header">
              <h1>{profile.name.toUpperCase()}</h1>
              <p className="rp-role">{profile.role}</p>
              <div className="rp-contact">
                <span><MapPin size={13} /> {profile.location}</span>
                <a href={`tel:${profile.phoneHref}`}><Phone size={13} /> {profile.phone}</a>
                <a href={`mailto:${profile.email}`}><Mail size={13} /> {profile.email}</a>
              </div>
              <div className="rp-links">
                <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin size={13} /> linkedin.com/in/vaishnavi-itape-292124288
                </a>
                <a href={profile.social.github} target="_blank" rel="noopener noreferrer">
                  <Github size={13} /> github.com/VaishnaviItape
                </a>
                <a href={profile.social.portfolio} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={13} /> Portfolio
                </a>
                {profile.social.leetcode && (
                  <a href={profile.social.leetcode} target="_blank" rel="noopener noreferrer">
                    <ExternalLink size={13} /> LeetCode
                  </a>
                )}
              </div>
            </header>

            <section className="rp-section">
              <h2>Professional Summary</h2>
              <p>{profile.summary}</p>
            </section>

            <section className="rp-section">
              <h2>Technical Skills</h2>
              <ul className="rp-skills">
                {profile.skillGroups.map((group) => (
                  <li key={group.key}>
                    <strong>{group.title}:</strong> {group.skills.join(', ')}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rp-section">
              <h2>Professional Experience</h2>
              {profile.workExperience.map((job) => (
                <div key={`${job.company}-${job.duration}`} className="rp-job">
                  <div className="rp-row">
                    <h3>{job.role} — {job.company}</h3>
                    <span>{job.duration}</span>
                  </div>
                  <ul>
                    {job.highlights.map((item) => (
                      <li key={item.title}>
                        <strong>{item.title}:</strong> {item.detail}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section className="rp-section">
              <h2>Key Projects</h2>
              <div className="rp-job">
                <div className="rp-row">
                  <h3>Speak Hub Academy – Institute Management Suite</h3>
                  <a href="https://speakhubacademy.com" target="_blank" rel="noopener noreferrer">speakhubacademy.com</a>
                </div>
                <p className="rp-meta">Tech Stack: React.js, React Native (Expo), Firebase Firestore</p>
                <p>Built a web admin panel and cross-platform mobile app synced through real-time Firebase workflows to manage student records, examinations, and homework.</p>
              </div>
              <div className="rp-job">
                <div className="rp-row">
                  <h3>Village Management System – Gram Panchayat Portal | MCA Capstone</h3>
                  <span>2024 – 2026</span>
                </div>
                <p className="rp-meta">Tech Stack: React.js, Express.js, SQL, REST APIs</p>
                <p>Built a role-based admin portal and citizen mobile app connected through REST APIs to digitize welfare scheme tracking, birth certificate requests, and grievance resolution.</p>
              </div>
            </section>

            <section className="rp-section">
              <h2>Education</h2>
              {profile.education.map((edu) => (
                <div key={edu.degree} className="rp-row rp-edu">
                  <div>
                    <strong>{edu.degree}</strong>, {edu.institution} | {edu.score}
                  </div>
                  <span>{edu.year}</span>
                </div>
              ))}
            </section>

            <section className="rp-section">
              <h2>Training, Certifications &amp; Languages</h2>
              <ul>
                {profile.certifications.map((cert) => (
                  <li key={cert.title}>
                    <strong>{cert.issuer}:</strong> {cert.title} ({cert.date})
                  </li>
                ))}
                <li>
                  <strong>Languages:</strong> {profile.languages.join(', ')}
                </li>
              </ul>
            </section>
          </article>
        </div>
      </div>

      <style>{`
        .resume-modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(35, 31, 32, 0.58);
          backdrop-filter: blur(6px);
          z-index: 3000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }

        .resume-modal-shell {
          width: 100%;
          max-width: 900px;
          max-height: 92vh;
          background: var(--bg);
          border: 1px solid var(--line);
          border-radius: var(--radius-lg);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          box-shadow: var(--shadow-float);
        }

        .resume-modal-toolbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.5rem;
          border-bottom: 1px solid var(--line);
          background: var(--surface-soft);
          flex-wrap: wrap;
        }

        .toolbar-title {
          display: flex;
          flex-direction: column;
        }

        .toolbar-title strong {
          font-family: var(--font-display);
          font-size: 1rem;
          color: var(--ink);
        }

        .toolbar-title span {
          font-size: 0.8rem;
          color: var(--ink-muted);
        }

        .toolbar-actions {
          display: flex;
          align-items: center;
          gap: 0.55rem;
        }

        .btn-toolbar {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.55rem 1.05rem;
          border-radius: var(--radius-pill);
          font-size: 0.84rem;
          font-weight: 600;
        }

        .btn-toolbar.primary {
          background: var(--accent);
          color: var(--accent-text);
        }

        .btn-toolbar.primary:hover {
          background: var(--accent-hover);
        }

        .btn-toolbar.secondary {
          background: var(--surface);
          color: var(--ink);
          border: 1px solid var(--line-strong);
        }

        .btn-toolbar.icon-only {
          width: 36px;
          height: 36px;
          padding: 0;
          justify-content: center;
          border: 1px solid var(--line);
          background: var(--surface);
          color: var(--ink-secondary);
        }

        .btn-toolbar.icon-only:hover {
          border-color: var(--ink);
          color: var(--ink);
        }

        .resume-modal-scroll {
          overflow-y: auto;
          padding: 1.5rem;
          background: var(--surface-soft);
        }

        .resume-printable {
          background: #ffffff;
          color: #231f20;
          padding: 2.5rem;
          border-radius: var(--radius-sm);
          border: 1px solid #eae2d8;
          font-size: 0.9rem;
          line-height: 1.5;
        }

        .rp-header {
          border-bottom: 2px solid #231f20;
          padding-bottom: 1rem;
          margin-bottom: 1.25rem;
        }

        .rp-header h1 {
          font-size: 1.75rem;
          letter-spacing: 0.02em;
          color: #231f20;
          margin-bottom: 0.2rem;
        }

        .rp-role {
          font-size: 0.98rem;
          font-weight: 700;
          color: #d95d39;
          margin-bottom: 0.5rem;
        }

        .rp-contact,
        .rp-links {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem 1.1rem;
          font-size: 0.82rem;
          color: #334155;
        }

        .rp-contact span,
        .rp-contact a,
        .rp-links a {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
        }

        .rp-links {
          margin-top: 0.3rem;
        }

        .rp-links a {
          color: #d95d39;
          font-weight: 600;
        }

        .rp-section {
          padding: 0;
          margin-bottom: 1.15rem;
        }

        .rp-section h2 {
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: #231f20;
          border-bottom: 1px solid #d6cbc0;
          padding-bottom: 0.25rem;
          margin-bottom: 0.55rem;
        }

        .rp-section ul {
          padding-left: 1.2rem;
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
        }

        .rp-skills {
          list-style: none;
          padding-left: 0 !important;
        }

        .rp-job {
          margin-bottom: 0.8rem;
        }

        .rp-row {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .rp-row h3 {
          font-size: 0.94rem;
          font-weight: 700;
          color: #231f20;
        }

        .rp-row span,
        .rp-row a {
          font-size: 0.82rem;
          font-weight: 600;
          color: #544c49;
        }

        .rp-row a {
          color: #d95d39;
        }

        .rp-meta {
          font-style: italic;
          font-size: 0.82rem;
          color: #475569;
          margin-bottom: 0.2rem;
        }

        .rp-edu {
          margin-bottom: 0.3rem;
        }

        @media (max-width: 640px) {
          .resume-modal-backdrop {
            padding: 0.5rem;
          }
          .resume-modal-scroll {
            padding: 0.75rem;
          }
          .resume-printable {
            padding: 1.25rem;
            font-size: 0.84rem;
          }
        }
      `}</style>
    </div>
  );
};

export default ResumeModal;
