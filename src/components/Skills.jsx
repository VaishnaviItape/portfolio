import React from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';

const tileTints = [
  { bg: 'var(--pastel-peach)', color: 'var(--pastel-peach-ink)' },
  { bg: 'var(--pastel-blush)', color: 'var(--pastel-blush-ink)' },
  { bg: 'var(--pastel-sky)', color: 'var(--pastel-sky-ink)' },
  { bg: 'var(--pastel-mint)', color: 'var(--pastel-mint-ink)' },
  { bg: 'var(--pastel-lavender)', color: 'var(--pastel-lavender-ink)' },
];

const Skills = () => {
  return (
    <section id="skills" className="section-block">
      <div className="wrap">
        <div className="skills-head">
          <span className="section-label lavender">Skills &amp; Tools</span>
          <h2 className="section-title">What I work with</h2>
          <p className="section-sub">
            A balanced full-stack toolkit covering web, mobile, UI systems, APIs, databases, testing, and deployment.
          </p>
        </div>

        <div className="pastel-skills-grid">
          {profile.skillGroups.map((group, idx) => {
            const tint = tileTints[idx % tileTints.length];
            return (
              <motion.div
                key={group.key}
                className="ps-card"
                style={{ background: tint.bg, color: tint.color }}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                viewport={{ once: true }}
              >
                <h3>{group.title}</h3>
                <p>{group.desc}</p>
                <div className="ps-pills">
                  {group.skills.map((skill) => (
                    <span key={skill} className="ps-pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        .skills-head {
          margin-bottom: 2.5rem;
        }

        .pastel-skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
          gap: 1.25rem;
        }

        .ps-card {
          border-radius: var(--radius-lg);
          padding: 1.75rem;
          transition: transform 0.25s var(--ease);
        }

        .ps-card:hover {
          transform: translateY(-3px);
        }

        .ps-card h3 {
          color: inherit;
          font-size: 1.2rem;
          margin-bottom: 0.4rem;
        }

        .ps-card p {
          font-size: 0.88rem;
          opacity: 0.88;
          margin-bottom: 1.25rem;
          line-height: 1.5;
        }

        .ps-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
        }

        .ps-pill {
          font-size: 0.8rem;
          font-weight: 600;
          padding: 0.34rem 0.78rem;
          border-radius: var(--radius-pill);
          background: rgba(255, 255, 255, 0.72);
          color: inherit;
        }

        [data-theme='dark'] .ps-pill {
          background: rgba(255, 255, 255, 0.12);
        }
      `}</style>
    </section>
  );
};

export default Skills;
