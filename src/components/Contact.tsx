"use client";

import React, { useState } from "react";
import { portfolioData } from "../config/portfolio";
import { Reveal } from "./Reveal";

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors = { name: "", phone: "", message: "" };

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
      isValid = false;
    } else if (!/^\+?[0-9\s-]{8,15}$/.test(formData.phone.trim())) {
      newErrors.phone = "Please enter a valid phone number";
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message/Query is required";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Format WhatsApp message text
    const textMessage = `*Welcome To My Portfolio*
---------------------------------------
👤 *Name:* ${formData.name.trim()}
📱 *Phone:* ${formData.phone.trim()}
💬 *Message/Query:* ${formData.message.trim()}`;

    // Encode text message for URL query
    const encodedText = encodeURIComponent(textMessage);
    const whatsappUrl = `https://wa.me/${portfolioData.whatsappNumber}?text=${encodedText}`;

    // Redirect user to WhatsApp in a new tab
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section
      id="contact"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      <Reveal animation="slide-up">
        <h2 className="section-title">Get In Touch</h2>
      </Reveal>

      <div
        className="contact-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "40px",
          marginTop: "20px",
        }}
      >
        {/* Contact info panel */}
        <Reveal animation="slide-right" delay={0.2}>
          <div
            className="glass-panel"
            style={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <h3
                style={{
                  fontFamily: "var(--font-title)",
                  fontSize: "1.75rem",
                  fontWeight: 700,
                  marginBottom: "16px",
                  background: "linear-gradient(90deg, #fff, var(--primary))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Let&apos;s Build Something Beautiful
              </h3>

              <p
                style={{
                  fontSize: "1.05rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.7,
                  marginBottom: "30px",
                }}
              >
                Have an idea, project, or full-time opportunity you&apos;d like
                to discuss? Fill out the contact form, and it will instantly
                redirect you to my WhatsApp with your pre-filled query details!
              </p>

              {/* Social Media Link Icons */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <a
                  href={portfolioData.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-link"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    color: "var(--text-secondary)",
                    textDecoration: "none",
                    fontWeight: 600,
                    transition: "color var(--transition-fast)",
                  }}
                >
                  <div className="icon-wrapper">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect x="2" y="9" width="4" height="12"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                  </div>
                  LinkedIn Profile
                </a>

                <a
                  href={portfolioData.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-info-link"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    color: "var(--text-secondary)",
                    textDecoration: "none",
                    fontWeight: 600,
                    transition: "color var(--transition-fast)",
                  }}
                >
                  <div className="icon-wrapper">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                  </div>
                  GitHub Repositories
                </a>

                <a
                  href={portfolioData.socialLinks.email}
                  className="contact-info-link"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    color: "var(--text-secondary)",
                    textDecoration: "none",
                    fontWeight: 600,
                    transition: "color var(--transition-fast)",
                  }}
                >
                  <div className="icon-wrapper">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                      <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                  </div>
                  Email Address
                </a>
              </div>
            </div>

            {/* Bottom Credit */}
            <div
              style={{
                borderTop: "1px solid var(--border-glass)",
                paddingTop: "24px",
                marginTop: "40px",
                fontSize: "0.85rem",
                color: "var(--text-muted)",
              }}
            >
              &copy; {new Date().getFullYear()} {portfolioData.name}. All rights
              reserved.
            </div>
          </div>
        </Reveal>

        {/* Contact Form panel */}
        <Reveal animation="slide-left" delay={0.4}>
          <div className="glass-panel">
            <form
              onSubmit={handleSubmit}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "20px",
              }}
            >
              {/* Name Field */}
              <div
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                <label
                  htmlFor="name"
                  style={{
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    color: "var(--text-secondary)",
                  }}
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  style={{
                    borderColor: errors.name
                      ? "var(--accent)"
                      : "var(--border-glass)",
                  }}
                />
                {errors.name && (
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--accent)",
                      fontWeight: 600,
                    }}
                  >
                    {errors.name}
                  </span>
                )}
              </div>

              {/* Phone Field */}
              <div
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                <label
                  htmlFor="phone"
                  style={{
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    color: "var(--text-secondary)",
                  }}
                >
                  Phone Number
                </label>
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  style={{
                    borderColor: errors.phone
                      ? "var(--accent)"
                      : "var(--border-glass)",
                  }}
                />
                {errors.phone && (
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--accent)",
                      fontWeight: 600,
                    }}
                  >
                    {errors.phone}
                  </span>
                )}
              </div>

              {/* Message Field */}
              <div
                style={{ display: "flex", flexDirection: "column", gap: "8px" }}
              >
                <label
                  htmlFor="message"
                  style={{
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    color: "var(--text-secondary)",
                  }}
                >
                  Message / Query
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hey, let's talk about building..."
                  rows={5}
                  style={{
                    borderColor: errors.message
                      ? "var(--accent)"
                      : "var(--border-glass)",
                    resize: "none",
                  }}
                />
                {errors.message && (
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--accent)",
                      fontWeight: 600,
                    }}
                  >
                    {errors.message}
                  </span>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn btn-primary"
                style={{ marginTop: "10px" }}
              >
                Send to WhatsApp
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
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                </svg>
              </button>
            </form>
          </div>
        </Reveal>
      </div>

      <style jsx global>{`
        .icon-wrapper {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-glass);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all var(--transition-fast);
          color: var(--text-secondary);
        }
        .contact-info-link:hover {
          color: #fff !important;
        }
        .contact-info-link:hover .icon-wrapper {
          border-color: var(--primary);
          color: var(--primary);
          background: rgba(0, 242, 254, 0.05);
          box-shadow: 0 0 10px rgba(0, 242, 254, 0.15);
        }
        @media (min-width: 992px) {
          .contact-grid {
            grid-template-columns: 2fr 3fr !important;
          }
        }
      `}</style>
    </section>
  );
};
