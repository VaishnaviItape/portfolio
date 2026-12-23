import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Copy, Check, Mail, Phone, MapPin } from 'lucide-react';
import { profile } from '../data/profile';

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section id="contact" className="section-block contact-wrap">
      <div className="wrap">
        <motion.div
          className="contact-pastel-card"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
        >
          <div className="cp-left">
            <span className="cp-pill">Let’s Connect</span>
            <h2>Have a role or project in mind?</h2>
            <p>
              I’m actively open to Software Engineer and Full Stack Developer roles. Drop me a message — I’d love to chat about how I can contribute to your team.
            </p>

            <div className="cp-actions">
              <a href={`mailto:${profile.email}`} className="btn-warm">
                <Mail size={16} /> Send an Email
              </a>
              <button type="button" className="btn-soft" onClick={handleCopy}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Email Copied!' : 'Copy Email'}
              </button>
            </div>
          </div>

          <div className="cp-right">
            <a href={`mailto:${profile.email}`} className="cp-item">
              <span className="cp-icon"><Mail size={18} /></span>
              <div>
                <small>Email</small>
                <strong>{profile.email}</strong>
              </div>
            </a>

            <a href={`tel:${profile.phoneHref}`} className="cp-item">
              <span className="cp-icon"><Phone size={18} /></span>
              <div>
                <small>Phone</small>
                <strong>{profile.phone}</strong>
              </div>
            </a>

            <div className="cp-item">
              <span className="cp-icon"><MapPin size={18} /></span>
              <div>
                <small>Location</small>
                <strong>{profile.location}</strong>
              </div>
            </div>

            <div className="cp-socials">
              <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <ArrowUpRight size={14} />
              </a>
              <a href={profile.social.github} target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRight size={14} />
              </a>
              {profile.social.leetcode && (
                <a href={profile.social.leetcode} target="_blank" rel="noopener noreferrer">
                  LeetCode <ArrowUpRight size={14} />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .contact-wrap {
          padding-top: 2rem;
          padding-bottom: 5rem;
        }

        .contact-pastel-card {
          background: linear-gradient(135deg, var(--pastel-peach) 0%, var(--pastel-blush) 100%);
          color: var(--ink);
          border-radius: var(--radius-lg);
          padding: 3.25rem;
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
          gap: 3rem;
          align-items: center;
        }

        .cp-pill {
          display: inline-block;
          padding: 0.32rem 0.9rem;
          border-radius: var(--radius-pill);
          background: rgba(255, 255, 255, 0.72);
          color: var(--pastel-peach-ink);
          font-size: 0.78rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        [data-theme='dark'] .cp-pill {
          background: rgba(255, 255, 255, 0.14);
        }

        .cp-left h2 {
          font-size: clamp(1.9rem, 3.6vw, 2.7rem);
          margin-bottom: 0.9rem;
          line-height: 1.12;
        }

        .cp-left p {
          color: var(--ink-secondary);
          font-size: 1rem;
          max-width: 48ch;
          margin-bottom: 1.8rem;
        }

        .cp-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.8rem;
        }

        .cp-right {
          background: rgba(255, 255, 255, 0.72);
          border-radius: var(--radius-md);
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        [data-theme='dark'] .cp-right {
          background: rgba(24, 20, 21, 0.65);
        }

        .cp-item {
          display: flex;
          align-items: center;
          gap: 0.9rem;
          color: var(--ink);
        }

        .cp-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--surface);
          color: var(--accent);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .cp-item small {
          display: block;
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--ink-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .cp-item strong {
          font-size: 0.92rem;
          word-break: break-word;
        }

        .cp-socials {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem 1.25rem;
          padding-top: 0.85rem;
          border-top: 1px solid var(--line);
          font-size: 0.88rem;
          font-weight: 700;
        }

        .cp-socials a {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          color: var(--ink);
        }

        .cp-socials a:hover {
          color: var(--accent);
        }

        @media (max-width: 900px) {
          .contact-pastel-card {
            grid-template-columns: 1fr;
            padding: 2rem;
            gap: 2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
