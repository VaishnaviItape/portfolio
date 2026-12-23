import React from 'react';
import { motion } from 'framer-motion';
import { profile } from '../data/profile';

const expTints = [
  { bg: 'var(--pastel-peach)', ink: 'var(--pastel-peach-ink)' },
  { bg: 'var(--pastel-sky)', ink: 'var(--pastel-sky-ink)' },
  { bg: 'var(--pastel-mint)', ink: 'var(--pastel-mint-ink)' },
];

const About = () => {
  return (
    <section id="experience" className="section-block exp-warm">
      <div className="wrap">
        <div className="exp-intro">
          <div>
            <span className="section-label mint">Experience</span>
            <h2 className="section-title">Where I’ve worked</h2>
            <p className="section-sub">{profile.summary}</p>
          </div>
        </div>

        <div className="exp-cards">
          {profile.workExperience.map((job, idx) => {
            const tint = expTints[idx % expTints.length];
            return (
              <motion.article
                key={`${job.company}-${idx}`}
                className="exp-card"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                viewport={{ once: true }}
              >
                <div className="exp-card-head">
                  <div>
                    <span
                      className="exp-badge"
                      style={{ background: tint.bg, color: tint.ink }}
                    >
                      {job.duration} · {job.type}
                    </span>
                    <h3>{job.role}</h3>
                    <p className="exp-company">{job.company}</p>
                  </div>
                </div>

                <ul className="exp-list">
                  {job.highlights.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}:</strong> {item.detail}
                    </li>
                  ))}
                </ul>

                <div className="exp-tags">
                  {job.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Education & Certifications */}
        <div className="cred-grid">
          <div className="cred-box sky-box">
            <span className="cred-kicker">Education</span>
            {profile.education.map((edu) => (
              <div key={edu.degree} className="cred-entry">
                <div className="cred-row">
                  <span>{edu.year}</span>
                  <strong>{edu.score}</strong>
                </div>
                <h4>{edu.degree}</h4>
                <p>{edu.institution}</p>
              </div>
            ))}
          </div>

          <div className="cred-box lavender-box">
            <span className="cred-kicker">Certifications &amp; Training</span>
            {profile.certifications.map((cert) => (
              <div key={cert.title} className="cred-entry compact">
                <span className="cred-date">{cert.date}</span>
                <h4>{cert.title}</h4>
                <p>{cert.issuer}</p>
              </div>
            ))}
          </div>

          <div className="cred-box blush-box">
            <span className="cred-kicker">Languages &amp; Location</span>
            <div className="cred-entry">
              <h4>Languages</h4>
              <div className="lang-row">
                {profile.languages.map((l) => (
                  <span key={l} className="white-pill">{l}</span>
                ))}
              </div>
            </div>
            <div className="cred-entry">
              <h4>Based In</h4>
              <p>{profile.location}</p>
            </div>
            <div className="cred-entry">
              <h4>Core Focus</h4>
              <p>Full Stack Web, ERP Platforms, RBAC Workflows &amp; React Native (Expo)</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .exp-warm {
          background: var(--surface-soft);
        }

        .exp-intro {
          margin-bottom: 2.5rem;
        }

        .exp-cards {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          margin-bottom: 2.5rem;
        }

        .exp-card {
          background: var(--surface);
          border: 1px solid var(--line);
          border-radius: var(--radius-lg);
          padding: 2rem;
          transition: transform 0.25s var(--ease), box-shadow 0.25s ease;
        }

        .exp-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-soft);
        }

        .exp-badge {
          display: inline-block;
          font-size: 0.76rem;
          font-weight: 700;
          padding: 0.28rem 0.8rem;
          border-radius: var(--radius-pill);
          margin-bottom: 0.65rem;
        }

        .exp-card-head h3 {
          font-size: 1.35rem;
          margin-bottom: 0.15rem;
        }

        .exp-company {
          font-size: 0.96rem;
          font-weight: 600;
          color: var(--ink-muted);
          margin-bottom: 1.15rem;
        }

        .exp-list {
          padding-left: 1.2rem;
          display: flex;
          flex-direction: column;
          gap: 0.55rem;
          color: var(--ink-secondary);
          font-size: 0.95rem;
          margin-bottom: 1.35rem;
        }

        .exp-list strong {
          color: var(--ink);
        }

        .exp-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
        }

        .exp-tags span {
          font-size: 0.78rem;
          font-weight: 600;
          padding: 0.3rem 0.75rem;
          border-radius: var(--radius-pill);
          background: var(--surface-soft);
          color: var(--ink-secondary);
        }

        /* Pastel Credential Cards */
        .cred-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1.25rem;
        }

        .cred-box {
          border-radius: var(--radius-lg);
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .sky-box { background: var(--pastel-sky); color: var(--pastel-sky-ink); }
        .lavender-box { background: var(--pastel-lavender); color: var(--pastel-lavender-ink); }
        .blush-box { background: var(--pastel-blush); color: var(--pastel-blush-ink); }

        .cred-kicker {
          font-family: var(--font-display);
          font-size: 0.78rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          opacity: 0.85;
        }

        .cred-entry {
          padding-top: 0.85rem;
          border-top: 1px solid rgba(0, 0, 0, 0.08);
        }

        [data-theme='dark'] .cred-entry {
          border-top-color: rgba(255, 255, 255, 0.12);
        }

        .cred-entry.compact {
          padding-top: 0.65rem;
        }

        .cred-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.78rem;
          font-weight: 700;
          margin-bottom: 0.2rem;
        }

        .cred-date {
          display: block;
          font-size: 0.74rem;
          font-weight: 700;
          opacity: 0.8;
          margin-bottom: 0.15rem;
        }

        .cred-entry h4 {
          font-size: 0.98rem;
          color: inherit;
          margin-bottom: 0.12rem;
        }

        .cred-entry p {
          font-size: 0.86rem;
          opacity: 0.9;
        }

        .lang-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
          margin-top: 0.35rem;
        }

        .white-pill {
          font-size: 0.78rem;
          font-weight: 700;
          padding: 0.25rem 0.7rem;
          border-radius: var(--radius-pill);
          background: rgba(255, 255, 255, 0.65);
        }

        [data-theme='dark'] .white-pill {
          background: rgba(255, 255, 255, 0.12);
        }

        @media (max-width: 920px) {
          .cred-grid {
            grid-template-columns: 1fr;
          }
          .exp-card {
            padding: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
