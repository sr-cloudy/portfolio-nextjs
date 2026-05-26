'use client';

import React, { useEffect } from 'react';
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Education } from "@/components/Education";
import { Projects } from "@/components/Projects";
import { Certificates } from "@/components/Certificates";
import { Contact } from "@/components/Contact";

export default function Home() {
  useEffect(() => {
    const handleScroll = () => {
      // Calculate and set scroll variable smoothly on document root
      requestAnimationFrame(() => {
        document.documentElement.style.setProperty('--scroll-y', `${window.scrollY}px`);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Initialize scrolling values on page load
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      {/* Decorative floating parallax blurred background shapes */}
      <div className="bg-blobs">
        <div className="blob-wrapper blob-wrapper-1">
          <div className="blob blob-1"></div>
        </div>
        <div className="blob-wrapper blob-wrapper-2">
          <div className="blob blob-2"></div>
        </div>
        <div className="blob-wrapper blob-wrapper-3">
          <div className="blob blob-3"></div>
        </div>
      </div>

      {/* Navigation */}
      <Navbar />

      {/* Page Content */}
      <main style={{ position: "relative", zIndex: 1 }}>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Projects />
        <Certificates />
        <Contact />
      </main>
    </>
  );
}
