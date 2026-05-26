'use client';

import React from 'react';
import { portfolioData } from '../config/portfolio';
import { Reveal } from './Reveal';

export const Education: React.FC = () => {
  return (
    <section id="education" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <Reveal animation="slide-up">
        <h2 className="section-title">Education Details</h2>
      </Reveal>

      <div className="timeline" style={{ marginTop: '20px' }}>
        {portfolioData.education.map((edu, idx) => (
          <div key={idx} className="timeline-item">
            <Reveal animation="slide-left" delay={idx * 0.15}>
              <div className="timeline-dot"></div>
              
              <div className="timeline-date" style={{ color: 'var(--secondary)' }}>
                {edu.passingYear}
              </div>
              
              <div className="glass-panel-sm" style={{ marginLeft: '10px' }}>
                <h3 style={{
                  fontFamily: 'var(--font-title)',
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  color: '#fff',
                  marginBottom: '6px'
                }}>
                  {edu.degree}
                </h3>
                
                <h4 style={{
                  fontFamily: 'var(--font-title)',
                  fontSize: '1.05rem',
                  color: 'var(--secondary)',
                  fontWeight: 600,
                  marginBottom: '16px'
                }}>
                  {edu.institution} <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>| {edu.location}</span>
                </h4>
                
                {edu.description && (
                  <p style={{
                    color: 'var(--text-secondary)',
                    lineHeight: 1.7
                  }}>
                    {edu.description}
                  </p>
                )}
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
};
