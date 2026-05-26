'use client';

import React from 'react';
import { portfolioData } from '../config/portfolio';
import { Reveal } from './Reveal';

export const About: React.FC = () => {
  return (
    <section id="about" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <Reveal animation="slide-up">
        <h2 className="section-title">About Me</h2>
      </Reveal>

      <div className="about-grid" style={{
        display: 'grid',
        gridTemplateColumns: '1fr',
        gap: '40px',
        marginTop: '20px'
      }}>
        {/* Bio text */}
        <Reveal animation="slide-right" delay={0.2}>
          <div className="glass-panel" style={{ height: '100%' }}>
            <h3 style={{
              fontFamily: 'var(--font-title)',
              fontSize: '1.75rem',
              fontWeight: 700,
              marginBottom: '20px',
              background: 'linear-gradient(90deg, #fff, var(--primary))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>My Journey</h3>
            
            <p style={{ marginBottom: '20px', fontSize: '1.05rem', color: 'var(--text-secondary)' }}>
              {portfolioData.aboutText}
            </p>
            
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)' }}>
              Since starting my role in June 2025, I have worked on modular frontend components, responsive systems, and scalable full-stack integrations. I enjoy bridging the gap between design and functionality, optimizing site performance, and learning modern web protocols.
            </p>
          </div>
        </Reveal>

        {/* Detailed cards list */}
        <Reveal animation="slide-left" delay={0.4}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px'
          }}>
            {portfolioData.aboutDetails.map((detail, idx) => (
              <div
                key={idx}
                className="glass-panel glow-card"
                style={{
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  justifyContent: 'center',
                }}
              >
                <span style={{
                  fontSize: '0.85rem',
                  color: 'var(--primary)',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em'
                }}>
                  {detail.label}
                </span>
                <span style={{
                  fontSize: '1.15rem',
                  color: '#fff',
                  fontWeight: 600,
                  fontFamily: 'var(--font-title)'
                }}>
                  {detail.value}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>

      <style jsx global>{`
        @media (min-width: 992px) {
          .about-grid {
            grid-template-columns: 3fr 2fr !important;
          }
        }
      `}</style>
    </section>
  );
};
