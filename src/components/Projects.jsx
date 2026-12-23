import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data/projects';
import { ArrowUpRight, Github, X } from 'lucide-react';
import RbacPreview from './RbacPreview';

const categoryStyle = {
  'Full Stack': { bg: 'var(--pastel-peach)', color: 'var(--pastel-peach-ink)' },
  Enterprise: { bg: 'var(--pastel-sky)', color: 'var(--pastel-sky-ink)' },
  'Mobile App': { bg: 'var(--pastel-mint)', color: 'var(--pastel-mint-ink)' },
  Website: { bg: 'var(--pastel-lavender)', color: 'var(--pastel-lavender-ink)' },
};

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('Featured');
  const [hovered, setHovered] = useState(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['Featured', 'All', 'Full Stack', 'Enterprise', 'Mobile App', 'Website'];

  const filteredProjects =
    activeCategory === 'Featured'
      ? projects.filter((p) => p.featured)
      : activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedProject]);

  const handleMouseMove = (e) => {
    setPointer({ x: e.clientX, y: e.clientY });
  };

  // Keep floating preview cleanly inside viewport
  const previewLeft = Math.min(pointer.x + 28, typeof window !== 'undefined' ? window.innerWidth - 340 : pointer.x);
  const previewTop = Math.max(24, Math.min(pointer.y - 110, typeof window !== 'undefined' ? window.innerHeight - 240 : pointer.y));

  return (
    <section id="projects" className="section-block" onMouseMove={handleMouseMove}>
      <div className="wrap">
        <div className="proj-top">
          <div>
            <span className="section-label peach">Selected Work</span>
            <h2 className="section-title">Projects I’ve built</h2>
            <p className="section-sub">
              Hover over any row to preview the interface. Click a row to explore full details, architecture, and live links.
            </p>
          </div>

          <div className="proj-filters" role="tablist" aria-label="Filter projects by category">
            {categories.map((cat) => {
              const count =
                cat === 'Featured'
                  ? projects.filter((p) => p.featured).length
                  : cat === 'All'
                  ? projects.length
                  : projects.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`proj-pill ${activeCategory === cat ? 'active' : ''}`}
                >
                  {cat} <span>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Horizontal Rows with Hover Preview */}
        <div className="proj-list" onMouseLeave={() => setHovered(null)}>
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const style = categoryStyle[project.category] || categoryStyle['Full Stack'];
              const isHovered = hovered?.id === project.id;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.025, 0.16) }}
                  key={project.id}
                  className={`proj-row ${isHovered ? 'is-hovered' : ''}`}
                  onMouseEnter={() => setHovered(project)}
                  onClick={() => setSelectedProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                >
                  <span className="row-index">{String(idx + 1).padStart(2, '0')}</span>

                  <div className="row-main">
                    <h3>
                      {project.title}
                      {project.link && <span className="row-live">Live</span>}
                    </h3>
                    <p>{project.subtitle || project.organization}</p>
                  </div>

                  <span
                    className="row-cat"
                    style={{ background: style.bg, color: style.color }}
                  >
                    {project.category}
                  </span>

                  <span className="row-year">{project.period}</span>

                  <span className="row-arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Floating Preview Card on Desktop Hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            key={hovered.id}
            className="hover-preview"
            style={{ left: previewLeft, top: previewTop }}
            initial={{ opacity: 0, scale: 0.92, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.18 }}
            aria-hidden="true"
          >
            {hovered.image ? (
              <div className={`hp-img ${hovered.category === 'Mobile App' ? 'mobile' : ''}`}>
                <img src={hovered.image} alt="" />
              </div>
            ) : (
              <div
                className="hp-fallback"
                style={{
                  background: categoryStyle[hovered.category]?.bg || 'var(--pastel-peach)',
                  color: categoryStyle[hovered.category]?.color || 'var(--pastel-peach-ink)',
                }}
              >
                <span>{hovered.previewTheme?.code || hovered.category}</span>
                <strong>{hovered.title}</strong>
                <small>{hovered.previewTheme?.tag || hovered.organization}</small>
              </div>
            )}
            <div className="hp-caption">
              <span>{hovered.organization}</span>
              <small>{hovered.techStack.slice(0, 3).join(' · ')}</small>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="pm-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.title} details`}
        >
          <div className="pm-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="pm-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
            >
              <X size={18} />
            </button>

            <div className="pm-media">
              {selectedProject.image ? (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className={selectedProject.category === 'Mobile App' ? 'mobile' : ''}
                />
              ) : (
                <div
                  className="hp-fallback large"
                  style={{
                    background: categoryStyle[selectedProject.category]?.bg || 'var(--pastel-peach)',
                    color: categoryStyle[selectedProject.category]?.color || 'var(--pastel-peach-ink)',
                  }}
                >
                  <span>{selectedProject.previewTheme?.code || selectedProject.category}</span>
                  <strong>{selectedProject.title}</strong>
                  <small>{selectedProject.previewTheme?.tag || selectedProject.organization}</small>
                </div>
              )}
            </div>

            <div className="pm-body">
              <div className="pm-tags">
                <span
                  className="row-cat"
                  style={{
                    background: categoryStyle[selectedProject.category]?.bg,
                    color: categoryStyle[selectedProject.category]?.color,
                  }}
                >
                  {selectedProject.category}
                </span>
                <span className="pm-org">{selectedProject.organization} · {selectedProject.period}</span>
              </div>

              <h3>{selectedProject.title}</h3>
              {selectedProject.subtitle && <p className="pm-sub">{selectedProject.subtitle}</p>}
              <p className="pm-desc">{selectedProject.description}</p>

              {selectedProject.highlights && (
                <div className="pm-section">
                  <h4>Highlights</h4>
                  <ul>
                    {selectedProject.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedProject.id === 'kaksha-plus' && <RbacPreview />}

              <div className="pm-section">
                <h4>Tech Stack</h4>
                <div className="pm-stack">
                  {selectedProject.techStack.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>

              <div className="pm-foot">
                {selectedProject.link && (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-warm"
                  >
                    Visit Live Site <ArrowUpRight size={15} />
                  </a>
                )}
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-soft"
                  >
                    <Github size={15} /> GitHub
                  </a>
                )}
                {!selectedProject.link && !selectedProject.github && (
                  <span className="pm-note">
                    {selectedProject.status} — authorized walkthrough available on request.
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .proj-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 2rem;
          flex-wrap: wrap;
          margin-bottom: 2.5rem;
        }

        .proj-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
        }

        .proj-pill {
          padding: 0.45rem 0.95rem;
          border-radius: var(--radius-pill);
          background: var(--surface);
          border: 1px solid var(--line);
          font-size: 0.84rem;
          font-weight: 600;
          color: var(--ink-secondary);
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          transition: all 0.2s ease;
        }

        .proj-pill span {
          font-size: 0.72rem;
          opacity: 0.65;
        }

        .proj-pill:hover {
          border-color: var(--ink);
          color: var(--ink);
        }

        .proj-pill.active {
          background: var(--ink);
          border-color: var(--ink);
          color: var(--bg);
        }

        /* Compact Horizontal List */
        .proj-list {
          background: var(--surface);
          border: 1px solid var(--line);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }

        .proj-row {
          display: grid;
          grid-template-columns: 44px minmax(0, 1fr) auto 110px 36px;
          align-items: center;
          gap: 1.25rem;
          padding: 1.2rem 1.65rem;
          border-bottom: 1px solid var(--line);
          cursor: pointer;
          transition: background-color 0.2s ease, padding-left 0.25s var(--ease);
        }

        .proj-row:last-child {
          border-bottom: none;
        }

        .proj-row:hover,
        .proj-row.is-hovered {
          background: var(--surface-soft);
          padding-left: 2rem;
        }

        .row-index {
          font-family: var(--font-display);
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--ink-muted);
        }

        .row-main h3 {
          font-size: 1.12rem;
          font-weight: 700;
          color: var(--ink);
          display: flex;
          align-items: center;
          gap: 0.55rem;
          flex-wrap: wrap;
        }

        .row-live {
          font-family: var(--font-sans);
          font-size: 0.68rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          padding: 0.14rem 0.55rem;
          border-radius: var(--radius-pill);
          background: var(--pastel-mint);
          color: var(--pastel-mint-ink);
        }

        .row-main p {
          font-size: 0.86rem;
          color: var(--ink-muted);
          margin-top: 0.1rem;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .row-cat {
          font-size: 0.74rem;
          font-weight: 700;
          padding: 0.28rem 0.75rem;
          border-radius: var(--radius-pill);
          white-space: nowrap;
        }

        .row-year {
          font-size: 0.82rem;
          font-weight: 500;
          color: var(--ink-muted);
          text-align: right;
          white-space: nowrap;
        }

        .row-arrow {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: var(--ink-muted);
          transition: background-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
        }

        .proj-row:hover .row-arrow {
          background: var(--accent);
          color: var(--accent-text);
          transform: translate(2px, -2px);
        }

        /* Floating Hover Preview Card */
        .hover-preview {
          position: fixed;
          z-index: 1200;
          width: 310px;
          background: var(--surface);
          border: 1px solid var(--line-strong);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: var(--shadow-float);
          pointer-events: none;
        }

        .hp-img {
          aspect-ratio: 16 / 10;
          background: var(--surface-soft);
          overflow: hidden;
        }

        .hp-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
        }

        .hp-img.mobile {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.65rem;
        }

        .hp-img.mobile img {
          width: auto;
          height: 100%;
          border-radius: 8px;
        }

        .hp-fallback {
          aspect-ratio: 16 / 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 1.25rem;
          gap: 0.25rem;
        }

        .hp-fallback.large {
          aspect-ratio: auto;
          height: 100%;
          min-height: 220px;
        }

        .hp-fallback span {
          font-size: 0.72rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          opacity: 0.75;
        }

        .hp-fallback strong {
          font-family: var(--font-display);
          font-size: 1.25rem;
        }

        .hp-fallback small {
          font-size: 0.78rem;
          opacity: 0.85;
        }

        .hp-caption {
          padding: 0.7rem 0.9rem;
          display: flex;
          flex-direction: column;
          gap: 0.1rem;
        }

        .hp-caption span {
          font-size: 0.76rem;
          font-weight: 700;
          color: var(--ink);
        }

        .hp-caption small {
          font-size: 0.72rem;
          color: var(--ink-muted);
        }

        /* Case Study Modal */
        .pm-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2000;
          background: rgba(35, 31, 32, 0.58);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.25rem;
        }

        .pm-card {
          position: relative;
          width: 100%;
          max-width: 780px;
          max-height: 90vh;
          overflow-y: auto;
          background: var(--bg);
          border-radius: var(--radius-lg);
          border: 1px solid var(--line);
          box-shadow: var(--shadow-float);
        }

        .pm-close {
          position: absolute;
          top: 1rem;
          right: 1rem;
          z-index: 10;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: var(--surface);
          color: var(--ink);
          border: 1px solid var(--line);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .pm-close:hover {
          background: var(--accent);
          color: var(--accent-text);
          border-color: var(--accent);
        }

        .pm-media {
          aspect-ratio: 16 / 9;
          background: var(--surface-soft);
          overflow: hidden;
          border-bottom: 1px solid var(--line);
        }

        .pm-media img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top center;
        }

        .pm-media img.mobile {
          object-fit: contain;
          padding: 1rem;
        }

        .pm-body {
          padding: 2rem;
        }

        .pm-tags {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-bottom: 0.9rem;
        }

        .pm-org {
          font-size: 0.84rem;
          font-weight: 600;
          color: var(--ink-muted);
        }

        .pm-body h3 {
          font-size: 1.8rem;
          margin-bottom: 0.25rem;
        }

        .pm-sub {
          color: var(--accent);
          font-weight: 600;
          margin-bottom: 0.9rem;
        }

        .pm-desc {
          color: var(--ink-secondary);
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }

        .pm-section {
          margin-top: 1.5rem;
        }

        .pm-section h4 {
          font-size: 0.88rem;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--ink-muted);
          margin-bottom: 0.65rem;
        }

        .pm-section ul {
          padding-left: 1.2rem;
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
          color: var(--ink-secondary);
        }

        .pm-stack {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
        }

        .pm-stack span {
          font-size: 0.8rem;
          font-weight: 600;
          padding: 0.35rem 0.8rem;
          border-radius: var(--radius-pill);
          background: var(--surface);
          border: 1px solid var(--line);
          color: var(--ink);
        }

        .pm-foot {
          margin-top: 1.75rem;
          padding-top: 1.25rem;
          border-top: 1px solid var(--line);
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.8rem;
        }

        .pm-note {
          font-size: 0.88rem;
          color: var(--ink-muted);
        }

        @media (hover: none), (max-width: 960px) {
          .hover-preview {
            display: none !important;
          }
        }

        @media (max-width: 760px) {
          .proj-row {
            grid-template-columns: 32px minmax(0, 1fr) 32px;
            padding: 1rem 1.15rem;
            gap: 0.75rem;
          }
          .proj-row:hover {
            padding-left: 1.15rem;
          }
          .row-cat,
          .row-year {
            display: none;
          }
          .pm-body {
            padding: 1.4rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
