import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';
import { profile } from '../data/profile';

const Footer = () => {
  return (
    <footer className="warm-footer">
      <div className="wrap wf-inner">
        <div className="wf-brand">
          <strong>{profile.name}</strong>
          <span>{profile.role}</span>
        </div>

        <nav className="wf-nav" aria-label="Footer navigation">
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="wf-right">
          <span>
            Made with <Heart size={13} fill="currentColor" style={{ color: 'var(--accent)', verticalAlign: '-2px' }} /> in Sangli
          </span>
          <a href="#home" className="wf-top" aria-label="Back to top">
            <ArrowUp size={15} />
          </a>
        </div>
      </div>

      <style>{`
        .warm-footer {
          border-top: 1px solid var(--line);
          padding: 2rem 0 2.5rem;
          background: var(--bg);
        }

        .wf-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1.25rem;
        }

        .wf-brand {
          display: flex;
          flex-direction: column;
        }

        .wf-brand strong {
          font-family: var(--font-display);
          font-size: 1rem;
        }

        .wf-brand span {
          font-size: 0.8rem;
          color: var(--ink-muted);
        }

        .wf-nav {
          display: flex;
          gap: 1.5rem;
          flex-wrap: wrap;
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--ink-secondary);
        }

        .wf-nav a:hover {
          color: var(--accent);
        }

        .wf-right {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          font-size: 0.82rem;
          color: var(--ink-muted);
        }

        .wf-top {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid var(--line);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: var(--ink);
        }

        .wf-top:hover {
          background: var(--accent);
          border-color: var(--accent);
          color: var(--accent-text);
        }
      `}</style>
    </footer>
  );
};

export default Footer;
