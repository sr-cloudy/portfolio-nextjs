"use client";

import React, { useState, useEffect } from "react";
import { portfolioData } from "../config/portfolio";
import { Reveal } from "./Reveal";

export const Hero: React.FC = () => {
  const titles = [
    "Associate Web Developer",
    "Computer Engineer",
    "Full-Stack Creator",
  ];
  const [currentTitleIdx, setCurrentTitleIdx] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = titles[currentTitleIdx];
    const typingSpeed = isDeleting ? 40 : 100;

    const handleTyping = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          // Finished typing, pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentTitleIdx((prev) => (prev + 1) % titles.length);
          return;
        }
      }

      timer = setTimeout(handleTyping, typingSpeed);
    };

    timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentTitleIdx]);

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("contact");
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        minHeight: "100vh",
        position: "relative",
      }}
    >
      <Reveal animation="fade-in" delay={0.2}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "6px 14px",
            borderRadius: "20px",
            background: "rgba(255, 255, 255, 0.03)",
            border: "1px solid var(--border-glass)",
            marginBottom: "24px",
          }}
        >
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              backgroundColor: "#10b981",
              display: "inline-block",
              boxShadow: "0 0 8px #10b981",
            }}
          ></span>
          <span
            style={{
              fontSize: "0.85rem",
              fontWeight: 600,
              color: "var(--text-secondary)",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}
          >
            Available for Freelance & Full-time
          </span>
        </div>
      </Reveal>

      <Reveal animation="slide-up" delay={0.4}>
        <h1
          style={{
            fontFamily: "var(--font-title)",
            fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-2px",
            marginBottom: "16px",
          }}
        >
          Hi, I am{" "}
          <span
            style={{
              background:
                "linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {portfolioData.name}
          </span>
        </h1>
      </Reveal>

      <Reveal animation="slide-up" delay={0.6}>
        <h2
          style={{
            fontFamily: "var(--font-title)",
            fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)",
            fontWeight: 600,
            color: "#fff",
            marginBottom: "20px",
            height: "1.5em",
            display: "flex",
            alignItems: "center",
          }}
        >
          I&apos;m a&nbsp;
          <span
            style={{
              color: "var(--primary)",
              borderRight: "2px solid var(--primary)",
              paddingRight: "4px",
              whiteSpace: "nowrap",
              animation: "blink 0.75s step-end infinite",
            }}
          >
            {currentText}
          </span>
        </h2>
      </Reveal>

      <Reveal animation="slide-up" delay={0.8}>
        <p
          style={{
            fontSize: "clamp(1rem, 2vw, 1.15rem)",
            color: "var(--text-secondary)",
            maxWidth: "600px",
            marginBottom: "40px",
            lineHeight: 1.8,
          }}
        >
          {portfolioData.subTitle}. Building high-performance, responsive web
          applications with a hyper-focus on flawless User Experience (UX).
        </p>
      </Reveal>

      <Reveal animation="slide-up" delay={1.0}>
        <div
          style={{
            display: "flex",
            gap: "16px",
            flexWrap: "wrap",
          }}
        >
          <a
            href="#contact"
            onClick={handleContactClick}
            className="btn btn-primary"
          >
            Get In Touch
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </a>
          <a href="/resume.pdf" download className="btn btn-secondary">
            Download Resume
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
          </a>
        </div>
      </Reveal>

      {/* Decorative items */}
      <div
        className="hero-scroll-indicator"
        style={{
          position: "absolute",
          bottom: "40px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          color: "var(--text-muted)",
          fontSize: "0.8rem",
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          cursor: "pointer",
        }}
        onClick={() => {
          const el = document.getElementById("about");
          if (el)
            window.scrollTo({ top: el.offsetTop - 80, behavior: "smooth" });
        }}
      >
        <span>Scroll Down</span>
        <div
          style={{
            width: "24px",
            height: "40px",
            borderRadius: "12px",
            border: "2px solid var(--border-glass)",
            display: "flex",
            justifyContent: "center",
            padding: "6px",
          }}
        >
          <div
            style={{
              width: "4px",
              height: "8px",
              borderRadius: "2px",
              backgroundColor: "var(--primary)",
              animation: "scrollDown 1.5s infinite ease-in-out",
            }}
          ></div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes blink {
          from,
          to {
            border-color: transparent;
          }
          50% {
            border-color: var(--primary);
          }
        }
        @keyframes scrollDown {
          0% {
            transform: translateY(0);
            opacity: 1;
          }
          50% {
            transform: translateY(12px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }
        @media (max-width: 768px) {
          .hero-scroll-indicator {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
};
