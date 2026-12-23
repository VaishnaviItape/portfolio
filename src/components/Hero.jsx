import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, FileText, MapPin } from 'lucide-react';
import { profile } from '../data/profile';

const Hero = ({ onOpenResume }) => {
  const handleResumeClick = (e) => {
    if (!profile.resumeUrl) {
      e.preventDefault();
      onOpenResume();
    }
  };

  return (
    <section id="home" className="warm-hero">
      <div className="wrap wh-grid">
        {/* Left: Friendly Intro */}
        <motion.div
          className="wh-intro"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div className="wh-status">
            <span className="wh-dot" aria-hidden="true" />
            <span>Open to Software Engineer roles</span>
          </div>

          <h1 className="wh-title">
            Hi, I’m Vaishnavi. <br />
            I build <span className="wh-highlight">thoughtful</span> web &amp; mobile software.
          </h1>

          <p className="wh-desc">
            Full Stack Software Developer with <strong>2+ years</strong> of experience crafting multi-module ERPs,
            banking dashboards, REST APIs, and React Native apps with <strong>React.js, Angular, Node.js, PostgreSQL &amp; Firebase</strong>.
          </p>

          <div className="wh-actions">
            <a href="#projects" className="btn-warm">
              See My Work <ArrowDown size={16} />
            </a>
            <a
              href={profile.resumeUrl || '#resume'}
              download={profile.resumeUrl ? true : undefined}
              onClick={handleResumeClick}
              className="btn-soft"
            >
              <FileText size={16} />
              {profile.resumeUrl ? 'Download Resume' : 'View Resume'}
            </a>
          </div>

          <div className="wh-meta-links">
            <a href={profile.social.github} target="_blank" rel="noopener noreferrer">
              GitHub <ArrowUpRight size={14} />
            </a>
            <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <ArrowUpRight size={14} />
            </a>
            {profile.social.leetcode && (
              <a href={profile.social.leetcode} target="_blank" rel="noopener noreferrer">
                LeetCode <ArrowUpRight size={14} />
              </a>
            )}
            <span className="wh-loc">
              <MapPin size={14} /> Sangli, India
            </span>
          </div>
        </motion.div>

        {/* Right: Soft Pastel Snapshot Bento */}
        <motion.div
          className="wh-bento"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          aria-label="Quick profile highlights"
        >
          <div className="bento-tile peach">
            <span className="tile-kicker">Experience</span>
            <strong>2+ Yrs</strong>
            <p>Full Stack Web &amp; Mobile</p>
          </div>

          <div className="bento-tile mint">
            <span className="tile-kicker">Kaksha Plus ERP</span>
            <strong>12+ Modules</strong>
            <p>7 school portals shipped</p>
          </div>

          <div className="bento-tile lavender">
            <span className="tile-kicker">Teams</span>
            <strong>3 Companies</strong>
            <p>DASP · Techvant · UV Tech</p>
          </div>

          <div className="bento-tile sky">
            <span className="tile-kicker">Academics</span>
            <strong>08.03 / 9.25</strong>
            <p>MCA · B.Sc. CS CGPA</p>
          </div>

          <a href="#projects" className="bento-wide blush">
            <div>
              <span className="tile-kicker">Featured Live App</span>
              <strong>Speak Hub Academy</strong>
              <p>Web Admin + React Native Mobile · Real-time Firebase</p>
            </div>
            <span className="wide-arrow" aria-hidden="true">
              <ArrowUpRight size={18} />
            </span>
          </a>
        </motion.div>
      </div>

      <style>{`
        .warm-hero {
          padding: 3.5rem 0 4.5rem;
        }

        .wh-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.18fr) minmax(0, 0.92fr);
          gap: 3.5rem;
          align-items: center;
        }

        .wh-status {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.42rem 1rem;
          border-radius: var(--radius-pill);
          background: var(--pastel-mint);
          color: var(--pastel-mint-ink);
          font-size: 0.82rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
        }

        .wh-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--status);
        }

        .wh-title {
          font-size: clamp(2.35rem, 4.7vw, 3.7rem);
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: -0.03em;
          margin-bottom: 1.35rem;
        }

        .wh-highlight {
          background: linear-gradient(transparent 62%, var(--pastel-peach) 62%);
          padding: 0 0.1em;
        }

        .wh-desc {
          font-size: 1.06rem;
          line-height: 1.72;
          color: var(--ink-secondary);
          max-width: 54ch;
          margin-bottom: 2rem;
        }

        .wh-desc strong {
          color: var(--ink);
          font-weight: 700;
        }

        .wh-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.85rem;
          margin-bottom: 2rem;
        }

        .wh-meta-links {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 1.35rem;
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--ink-secondary);
        }

        .wh-meta-links a {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
        }

        .wh-meta-links a:hover {
          color: var(--accent);
        }

        .wh-loc {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          color: var(--ink-muted);
          font-weight: 500;
        }

        /* Pastel Bento */
        .wh-bento {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
        }

        .bento-tile {
          padding: 1.45rem;
          border-radius: var(--radius-md);
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          transition: transform 0.25s var(--ease);
        }

        .bento-tile:hover {
          transform: translateY(-3px);
        }

        .tile-kicker {
          font-size: 0.74rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          opacity: 0.8;
        }

        .bento-tile strong {
          font-family: var(--font-display);
          font-size: 1.6rem;
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: -0.02em;
        }

        .bento-tile p {
          font-size: 0.84rem;
          opacity: 0.85;
          line-height: 1.4;
        }

        .peach { background: var(--pastel-peach); color: var(--pastel-peach-ink); }
        .mint { background: var(--pastel-mint); color: var(--pastel-mint-ink); }
        .lavender { background: var(--pastel-lavender); color: var(--pastel-lavender-ink); }
        .sky { background: var(--pastel-sky); color: var(--pastel-sky-ink); }
        .blush { background: var(--pastel-blush); color: var(--pastel-blush-ink); }

        .bento-wide {
          grid-column: span 2;
          padding: 1.35rem 1.5rem;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          transition: transform 0.25s var(--ease);
        }

        .bento-wide:hover {
          transform: translateY(-3px);
        }

        .bento-wide strong {
          display: block;
          font-family: var(--font-display);
          font-size: 1.3rem;
          margin: 0.15rem 0;
        }

        .bento-wide p {
          font-size: 0.84rem;
          opacity: 0.88;
        }

        .wide-arrow {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.55);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        [data-theme='dark'] .wide-arrow {
          background: rgba(255, 255, 255, 0.12);
        }

        @media (max-width: 920px) {
          .warm-hero {
            padding: 2.25rem 0 3.5rem;
          }
          .wh-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }

        @media (max-width: 460px) {
          .wh-bento {
            grid-template-columns: 1fr;
          }
          .bento-wide {
            grid-column: span 1;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
