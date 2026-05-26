'use client';

import React, { useState, useEffect } from 'react';
import { portfolioData } from '../config/portfolio';

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Experience', id: 'experience' },
    { label: 'Education', id: 'education' },
    { label: 'Projects', id: 'projects' },
    { label: 'Certificates', id: 'certificates' },
    { label: 'Contact', id: 'contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background blur scroll trigger
      setIsScrolled(window.scrollY > 20);

      // Section tracker (Scroll-Spy)
      const scrollPosition = window.scrollY + 120;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth'
      });
      setActiveSection(id);
    }
  };

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      zIndex: 100,
      padding: isScrolled ? '12px 24px' : '24px 24px',
      transition: 'all var(--transition-fast)',
      backgroundColor: isScrolled ? 'rgba(6, 6, 8, 0.75)' : 'transparent',
      backdropFilter: isScrolled ? 'blur(16px)' : 'none',
      WebkitBackdropFilter: isScrolled ? 'blur(16px)' : 'none',
      borderBottom: isScrolled ? '1px solid var(--border-glass)' : '1px solid transparent',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        {/* Logo */}
        <a href="#home" onClick={(e) => handleNavClick(e, 'home')} style={{
          textDecoration: 'none',
          fontFamily: 'var(--font-title)',
          fontSize: '1.4rem',
          fontWeight: 800,
          background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-0.5px'
        }}>
          {portfolioData.name.split(' ')[0]}.<span style={{ color: '#fff', WebkitTextFillColor: '#fff' }}>dev</span>
        </a>

        {/* Desktop Nav */}
        <nav style={{ display: 'none', gap: '30px' }} className="desktop-nav-container">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              style={{
                textDecoration: 'none',
                fontFamily: 'var(--font-title)',
                fontSize: '0.9rem',
                fontWeight: 600,
                color: activeSection === item.id ? 'var(--primary)' : 'var(--text-secondary)',
                transition: 'color var(--transition-fast)',
                position: 'relative',
                padding: '4px 0'
              }}
            >
              {item.label}
              {activeSection === item.id && (
                <span style={{
                  position: 'absolute',
                  bottom: -2,
                  left: 0,
                  width: '100%',
                  height: '2px',
                  background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
                  borderRadius: '1px'
                }} />
              )}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          style={{
            background: 'none',
            border: 'none',
            color: '#fff',
            cursor: 'pointer',
            padding: 8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 101,
          }}
          aria-label="Toggle Menu"
          className="mobile-nav-toggle"
        >
          {isMobileMenuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          right: 0,
          width: '75%',
          maxWidth: '300px',
          height: '100vh',
          backgroundColor: 'rgba(6, 6, 8, 0.98)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderLeft: '1px solid var(--border-glass)',
          padding: '100px 40px',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
          zIndex: 99,
          boxShadow: '-10px 0 30px rgba(0,0,0,0.5)'
        }}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              style={{
                textDecoration: 'none',
                fontFamily: 'var(--font-title)',
                fontSize: '1.2rem',
                fontWeight: 700,
                color: activeSection === item.id ? 'var(--primary)' : 'var(--text-secondary)',
                transition: 'color var(--transition-fast)'
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}

      {/* Embedded CSS for responsive hide/show because Tailwind is disabled */}
      <style jsx global>{`
        @media (min-width: 769px) {
          .desktop-nav-container {
            display: flex !important;
          }
          .mobile-nav-toggle {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
};
