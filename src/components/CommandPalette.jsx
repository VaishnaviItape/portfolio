import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  ArrowUpRight,
  FileText,
  Copy,
  Sun,
  Moon,
  Briefcase,
  User,
  Code2,
  Mail,
} from 'lucide-react';
import { profile } from '../data/profile';
import { projects } from '../data/projects';

const CommandPalette = ({ isOpen, onClose, onOpenResume, onToggleTheme, isDark }) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const base = [
      {
        id: 'resume',
        group: 'Actions',
        label: 'View / Print Resume',
        hint: 'ATS Preview',
        icon: <FileText size={15} />,
        run: () => {
          onClose();
          if (profile.resumeUrl) {
            window.open(profile.resumeUrl, '_blank', 'noopener,noreferrer');
          } else {
            onOpenResume();
          }
        },
      },
      {
        id: 'copy-email',
        group: 'Actions',
        label: copied ? 'Copied email address' : `Copy Email (${profile.email})`,
        hint: 'Clipboard',
        icon: <Copy size={15} />,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setCopied(true);
            setTimeout(() => {
              setCopied(false);
              onClose();
            }, 600);
          } catch {
            onClose();
          }
        },
      },
      {
        id: 'theme',
        group: 'Actions',
        label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        hint: 'Theme',
        icon: isDark ? <Sun size={15} /> : <Moon size={15} />,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'sec-work',
        group: 'Sections',
        label: 'Selected Work',
        hint: '#projects',
        icon: <Briefcase size={15} />,
        run: () => {
          onClose();
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'sec-exp',
        group: 'Sections',
        label: 'Experience & Education',
        hint: '#experience',
        icon: <User size={15} />,
        run: () => {
          onClose();
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'sec-skills',
        group: 'Sections',
        label: 'Technical Stack',
        hint: '#skills',
        icon: <Code2 size={15} />,
        run: () => {
          onClose();
          document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'sec-contact',
        group: 'Sections',
        label: 'Contact',
        hint: '#contact',
        icon: <Mail size={15} />,
        run: () => {
          onClose();
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      {
        id: 'github',
        group: 'Profiles',
        label: 'GitHub — VaishnaviItape',
        hint: 'External',
        icon: <ArrowUpRight size={15} />,
        run: () => {
          onClose();
          window.open(profile.social.github, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'linkedin',
        group: 'Profiles',
        label: 'LinkedIn — Vaishnavi Itape',
        hint: 'External',
        icon: <ArrowUpRight size={15} />,
        run: () => {
          onClose();
          window.open(profile.social.linkedin, '_blank', 'noopener,noreferrer');
        },
      },
    ];

    if (profile.social.leetcode) {
      base.push({
        id: 'leetcode',
        group: 'Profiles',
        label: 'LeetCode — Vaishnavi_Itape',
        hint: 'External',
        icon: <ArrowUpRight size={15} />,
        run: () => {
          onClose();
          window.open(profile.social.leetcode, '_blank', 'noopener,noreferrer');
        },
      });
    }

    const projectItems = projects.filter((p) => p.featured).map((p) => ({
      id: `proj-${p.id}`,
      group: 'Featured Projects',
      label: p.title,
      hint: p.category,
      icon: <ArrowUpRight size={15} />,
      run: () => {
        onClose();
        if (p.link) {
          window.open(p.link, '_blank', 'noopener,noreferrer');
        } else {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        }
      },
    }));

    return [...base, ...projectItems];
  }, [copied, isDark, onClose, onOpenResume, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setActiveIndex(0);
      return;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, filtered, activeIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="cmd-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
    >
      <div className="cmd-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-row">
          <Search size={16} className="cmd-search-icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to work, resume, LeetCode, or copy email..."
            className="cmd-input"
          />
          <kbd className="cmd-kbd mono">ESC</kbd>
        </div>

        <div className="cmd-list" role="listbox">
          {filtered.length === 0 ? (
            <p className="cmd-empty mono">No matching commands.</p>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === activeIndex}
                className={`cmd-item ${idx === activeIndex ? 'active' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={item.run}
              >
                <span className="cmd-icon">{item.icon}</span>
                <span className="cmd-label">{item.label}</span>
                <span className="mono cmd-hint">{item.hint}</span>
              </button>
            ))
          )}
        </div>

        <div className="cmd-foot mono">
          <span>↑ ↓ Navigate</span>
          <span>↵ Select</span>
          <span>Ctrl+K Toggle</span>
        </div>
      </div>

      <style>{`
        .cmd-backdrop {
          position: fixed;
          inset: 0;
          z-index: 3500;
          background: rgba(35, 31, 32, 0.55);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding: 12vh 1rem 1rem;
        }

        .cmd-panel {
          width: 100%;
          max-width: 540px;
          background: var(--surface);
          border: 1px solid var(--line);
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: var(--shadow-float);
        }

        .cmd-input-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.95rem 1.15rem;
          border-bottom: 1px solid var(--line);
        }

        .cmd-search-icon {
          color: var(--ink-muted);
          flex-shrink: 0;
        }

        .cmd-input {
          flex: 1;
          border: none;
          outline: none;
          background: transparent;
          color: var(--ink);
          font-family: var(--font-sans);
          font-size: 0.95rem;
        }

        .cmd-input::placeholder {
          color: var(--ink-muted);
        }

        .cmd-kbd {
          font-size: 0.68rem;
          font-weight: 700;
          padding: 0.22rem 0.55rem;
          border: 1px solid var(--line);
          border-radius: var(--radius-pill);
          color: var(--ink-muted);
        }

        .cmd-list {
          max-height: 320px;
          overflow-y: auto;
          padding: 0.45rem;
        }

        .cmd-empty {
          padding: 1.5rem;
          text-align: center;
          font-size: 0.88rem;
          color: var(--ink-muted);
        }

        .cmd-item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.68rem 0.85rem;
          border-radius: var(--radius-sm);
          text-align: left;
          font-size: 0.9rem;
          color: var(--ink);
        }

        .cmd-item.active {
          background: var(--pastel-peach);
          color: var(--pastel-peach-ink);
        }

        .cmd-icon {
          display: flex;
          color: var(--ink-muted);
          flex-shrink: 0;
        }

        .cmd-item.active .cmd-icon {
          color: var(--pastel-peach-ink);
        }

        .cmd-label {
          flex: 1;
          font-weight: 600;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .cmd-hint {
          font-size: 0.74rem;
          color: var(--ink-muted);
        }

        .cmd-foot {
          display: flex;
          justify-content: space-between;
          padding: 0.65rem 1.15rem;
          border-top: 1px solid var(--line);
          background: var(--surface-soft);
          font-size: 0.72rem;
          color: var(--ink-muted);
        }
      `}</style>
    </div>
  );
};

export default CommandPalette;
