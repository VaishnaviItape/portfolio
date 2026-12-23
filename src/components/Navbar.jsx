import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Search, FileText } from 'lucide-react';
import { profile } from '../data/profile';

const Navbar = ({ isDark, onToggleTheme, onOpenResume, onOpenPalette }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  const navLinks = [
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleResumeClick = (e) => {
    if (!profile.resumeUrl) {
      e.preventDefault();
      onOpenResume();
    }
  };

  return (
    <>
      <header className={`pastel-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="wrap ph-inner">
          <a href="#home" className="ph-brand">
            <span className="ph-avatar" aria-hidden="true">{profile.initials}</span>
            <span className="ph-name">Vaishnavi Itape</span>
          </a>

          <nav className="ph-nav" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="ph-link">
                {link.name}
              </a>
            ))}
          </nav>

          <div className="ph-actions">
            <button
              type="button"
              className="ph-icon-btn"
              onClick={onOpenPalette}
              aria-label="Quick search"
              title="Quick jump (Ctrl+K)"
            >
              <Search size={17} />
            </button>

            <button
              type="button"
              className="ph-icon-btn"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light mode' : 'Dark mode'}
            >
              {isDark ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <a
              href={profile.resumeUrl || '#resume'}
              download={profile.resumeUrl ? true : undefined}
              onClick={handleResumeClick}
              className="ph-resume-btn"
            >
              <FileText size={15} />
              Resume
            </a>

            <button
              type="button"
              className="ph-icon-btn ph-burger"
              onClick={() => setIsOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`ph-drawer ${isOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal={isOpen}
        aria-label="Mobile menu"
      >
        <div className="ph-drawer-top">
          <span className="ph-name">Vaishnavi Itape</span>
          <button
            type="button"
            className="ph-icon-btn"
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="ph-drawer-links">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setIsOpen(false)}>
              {link.name}
            </a>
          ))}
        </nav>

        <div className="ph-drawer-foot">
          <button
            type="button"
            className="btn-warm"
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={() => {
              setIsOpen(false);
              onOpenResume();
            }}
          >
            <FileText size={16} /> View / Print Resume
          </button>
          <a href={`mailto:${profile.email}`} className="ph-drawer-mail">
            {profile.email}
          </a>
        </div>
      </div>

      <style>{`
        .pastel-header {
          position: sticky;
          top: 0;
          z-index: 900;
          background: var(--bg);
          transition: background-color 0.25s ease, box-shadow 0.25s ease;
        }

        .pastel-header.scrolled {
          background: color-mix(in srgb, var(--bg) 92%, transparent);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--line);
        }

        .ph-inner {
          height: 76px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1.5rem;
        }

        .ph-brand {
          display: inline-flex;
          align-items: center;
          gap: 0.65rem;
        }

        .ph-avatar {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: var(--pastel-peach);
          color: var(--pastel-peach-ink);
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 0.85rem;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .ph-name {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 1.05rem;
          color: var(--ink);
        }

        .ph-nav {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          background: var(--surface);
          border: 1px solid var(--line);
          border-radius: var(--radius-pill);
          padding: 0.3rem;
        }

        .ph-link {
          padding: 0.42rem 1rem;
          border-radius: var(--radius-pill);
          font-size: 0.88rem;
          font-weight: 600;
          color: var(--ink-secondary);
        }

        .ph-link:hover {
          background: var(--surface-soft);
          color: var(--ink);
        }

        .ph-actions {
          display: flex;
          align-items: center;
          gap: 0.55rem;
        }

        .ph-icon-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid var(--line);
          background: var(--surface);
          color: var(--ink-secondary);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .ph-icon-btn:hover {
          border-color: var(--ink);
          color: var(--ink);
        }

        .ph-resume-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          height: 38px;
          padding: 0 1.1rem;
          border-radius: var(--radius-pill);
          background: var(--ink);
          color: var(--bg);
          font-family: var(--font-display);
          font-size: 0.86rem;
          font-weight: 600;
        }

        .ph-resume-btn:hover {
          background: var(--accent);
          color: var(--accent-text);
        }

        .ph-burger {
          display: none;
        }

        .ph-drawer {
          position: fixed;
          inset: 0;
          z-index: 1500;
          background: var(--bg);
          padding: 1.5rem 1.5rem 2.5rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transform: translateX(100%);
          visibility: hidden;
          transition: transform 0.35s var(--ease), visibility 0.35s;
        }

        .ph-drawer.open {
          transform: translateX(0);
          visibility: visible;
        }

        .ph-drawer-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--line);
        }

        .ph-drawer-links {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin: 2rem 0 auto;
        }

        .ph-drawer-links a {
          font-family: var(--font-display);
          font-size: 1.9rem;
          font-weight: 700;
          padding: 0.5rem 0;
          color: var(--ink);
        }

        .ph-drawer-foot {
          display: flex;
          flex-direction: column;
          gap: 0.9rem;
        }

        .ph-drawer-mail {
          text-align: center;
          font-size: 0.88rem;
          color: var(--ink-muted);
        }

        @media (max-width: 860px) {
          .ph-nav,
          .ph-resume-btn {
            display: none;
          }
          .ph-burger {
            display: inline-flex;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;
