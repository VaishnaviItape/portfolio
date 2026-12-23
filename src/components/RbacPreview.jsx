import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

const roles = ['Admin', 'Teacher', 'Student', 'Parent'];

const modules = [
  {
    name: 'Admissions',
    access: {
      Admin: 'Full',
      Teacher: 'None',
      Student: 'None',
      Parent: 'Apply',
    },
  },
  {
    name: 'Fees & Receipts',
    access: {
      Admin: 'Full',
      Teacher: 'None',
      Student: 'View',
      Parent: 'Pay',
    },
  },
  {
    name: 'Academics & Syllabus',
    access: {
      Admin: 'Full',
      Teacher: 'Manage',
      Student: 'View',
      Parent: 'View',
    },
  },
  {
    name: 'Attendance & Exams',
    access: {
      Admin: 'Full',
      Teacher: 'Manage',
      Student: 'View',
      Parent: 'View',
    },
  },
  {
    name: 'HR & Staff',
    access: {
      Admin: 'Full',
      Teacher: 'Self',
      Student: 'None',
      Parent: 'None',
    },
  },
  {
    name: 'Parent Portal',
    access: {
      Admin: 'Full',
      Teacher: 'Notify',
      Student: 'None',
      Parent: 'Full',
    },
  },
];

const levelClass = (level) => {
  if (level === 'Full' || level === 'Manage') return 'lvl-full';
  if (level === 'None') return 'lvl-none';
  return 'lvl-limited';
};

const RbacPreview = () => {
  const [role, setRole] = useState('Admin');

  return (
    <div className="rbac-box" aria-label="Interactive RBAC role switcher illustration">
      <div className="rbac-top">
        <span className="mono rbac-label">
          <ShieldCheck size={13} />
          INTERACTIVE RBAC PREVIEW
        </span>
        <div className="rbac-tabs" role="tablist" aria-label="Select portal role">
          {roles.map((r) => (
            <button
              key={r}
              type="button"
              role="tab"
              aria-selected={role === r}
              className={`rbac-tab mono ${role === r ? 'active' : ''}`}
              onClick={() => setRole(r)}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="rbac-grid">
        {modules.map((mod) => {
          const level = mod.access[role];
          return (
            <div key={mod.name} className={`rbac-cell ${levelClass(level)}`}>
              <span className="rbac-mod">{mod.name}</span>
              <span className="mono rbac-lvl">{level}</span>
            </div>
          );
        })}
      </div>

      <p className="mono rbac-footnote">
        Illustrative workflow view across Kaksha Plus ERP portals ({role} scope).
      </p>

      <style>{`
        .rbac-box {
          margin-top: 1.25rem;
          padding: 1.1rem;
          border: 1px solid var(--line);
          border-radius: var(--radius-md);
          background: var(--surface);
        }

        .rbac-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
          margin-bottom: 0.85rem;
        }

        .rbac-label {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.04em;
          color: var(--ink-muted);
        }

        .rbac-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 0.35rem;
        }

        .rbac-tab {
          font-size: 0.72rem;
          font-weight: 700;
          padding: 0.28rem 0.7rem;
          border: 1px solid var(--line);
          border-radius: var(--radius-pill);
          color: var(--ink-secondary);
        }

        .rbac-tab:hover {
          border-color: var(--ink);
          color: var(--ink);
        }

        .rbac-tab.active {
          background: var(--ink);
          border-color: var(--ink);
          color: var(--bg);
        }

        .rbac-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.45rem;
        }

        .rbac-cell {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.5rem;
          padding: 0.48rem 0.75rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--line);
          font-size: 0.8rem;
          transition: opacity 0.2s ease, background-color 0.2s ease;
        }

        .rbac-mod {
          color: var(--ink);
          font-weight: 600;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .rbac-lvl {
          font-size: 0.68rem;
          text-transform: uppercase;
          letter-spacing: 0.04em;
          font-weight: 700;
          flex-shrink: 0;
        }

        .rbac-cell.lvl-full {
          border-color: transparent;
          background: var(--pastel-mint);
        }
        .rbac-cell.lvl-full .rbac-lvl {
          color: var(--pastel-mint-ink);
        }

        .rbac-cell.lvl-limited {
          border-color: transparent;
          background: var(--pastel-peach);
        }
        .rbac-cell.lvl-limited .rbac-lvl {
          color: var(--pastel-peach-ink);
        }

        .rbac-cell.lvl-none {
          opacity: 0.45;
        }
        .rbac-cell.lvl-none .rbac-lvl {
          color: var(--ink-muted);
        }

        .rbac-footnote {
          margin-top: 0.65rem;
          font-size: 0.74rem;
          color: var(--ink-muted);
        }

        @media (max-width: 480px) {
          .rbac-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default RbacPreview;
