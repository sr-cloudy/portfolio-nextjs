'use client';

import React from 'react';
import { portfolioData } from '../config/portfolio';
import { Reveal } from './Reveal';

export const Experience: React.FC = () => {
  return (
    <section id="experience" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <Reveal animation="slide-up">
        <h2 className="section-title">Work Experience</h2>
      </Reveal>

      <div className="timeline" style={{ marginTop: '20px' }}>
        {portfolioData.experiences.map((exp, idx) => (
          <div key={idx} className="timeline-item">
            <Reveal animation="slide-left" delay={idx * 0.15}>
              <div className="timeline-dot"></div>
              
              <div className="timeline-date">
                {exp.startDate} – {exp.endDate}
              </div>
              
              <div className="glass-panel-sm" style={{ marginLeft: '10px' }}>
                <h3 style={{
                  fontFamily: 'var(--font-title)',
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  color: '#fff',
                  marginBottom: '6px'
                }}>
                  {exp.role}
                </h3>
                
                <h4 style={{
                  fontFamily: 'var(--font-title)',
                  fontSize: '1.05rem',
                  color: 'var(--primary)',
                  fontWeight: 600,
                  marginBottom: '16px'
                }}>
                  {exp.company} <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>| {exp.location}</span>
                </h4>
                
                <ul style={{
                  paddingLeft: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                  color: 'var(--text-secondary)'
                }}>
                  {exp.description.map((bullet, bIdx) => (
                    <li key={bIdx} style={{ lineHeight: 1.6 }}>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
};
