'use client';

import React from 'react';
import { portfolioData } from '../config/portfolio';
import { Reveal } from './Reveal';

export const Skills: React.FC = () => {
  return (
    <section id="skills" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <Reveal animation="slide-up">
        <h2 className="section-title">Professional Skills</h2>
      </Reveal>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '30px',
        marginTop: '20px'
      }}>
        {portfolioData.skills.map((skillGroup, idx) => (
          <Reveal key={idx} animation="slide-up" delay={idx * 0.15}>
            <div className="glass-panel glow-card" style={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}>
              <h3 style={{
                fontFamily: 'var(--font-title)',
                fontSize: '1.35rem',
                fontWeight: 700,
                color: '#fff',
                marginBottom: '24px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <span style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  backgroundColor: idx === 0 ? 'var(--primary)' : idx === 1 ? 'var(--secondary)' : 'var(--accent)',
                  boxShadow: `0 0 10px ${idx === 0 ? 'var(--primary)' : idx === 1 ? 'var(--secondary)' : 'var(--accent)'}`,
                  display: 'inline-block'
                }}></span>
                {skillGroup.category}
              </h3>
              
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px'
              }}>
                {skillGroup.items.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    style={{
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid var(--border-glass)',
                      borderRadius: '8px',
                      padding: '10px 16px',
                      fontSize: '0.9rem',
                      fontWeight: 500,
                      color: 'var(--text-secondary)',
                      transition: 'all var(--transition-fast)',
                      cursor: 'default',
                    }}
                    onMouseEnter={(e) => {
                      const target = e.currentTarget;
                      target.style.borderColor = idx === 0 ? 'var(--primary)' : idx === 1 ? 'var(--secondary)' : 'var(--accent)';
                      target.style.color = '#fff';
                      target.style.transform = 'translateY(-2px)';
                      target.style.boxShadow = `0 4px 12px ${idx === 0 ? 'rgba(0, 242, 254, 0.15)' : idx === 1 ? 'rgba(157, 78, 221, 0.15)' : 'rgba(255, 0, 127, 0.15)'}`;
                      target.style.background = 'rgba(255, 255, 255, 0.05)';
                    }}
                    onMouseLeave={(e) => {
                      const target = e.currentTarget;
                      target.style.borderColor = 'var(--border-glass)';
                      target.style.color = 'var(--text-secondary)';
                      target.style.transform = 'translateY(0)';
                      target.style.boxShadow = 'none';
                      target.style.background = 'rgba(255, 255, 255, 0.02)';
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
