"use client";

import localFont from "next/font/local";
import { useState, useEffect } from "react";
import ContactForm from "./ContactForm";
import { SunIcon, MoonIcon, DownloadIcon } from "./Icons";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const stored = localStorage.getItem("theme") as "light" | "dark" | null;
    if (stored) {
      setTheme(stored);
    }
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className={geistSans.variable}>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#" className="brand">
            Stefanus Simandjuntak
          </a>
          <nav className="nav" id="nav" aria-label="Utama">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="header-actions">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === "light" ? <MoonIcon /> : <SunIcon />}
            </button>
            <a href="/cv.pdf" className="cv-link">
              <DownloadIcon />
              CV
            </a>
            <button
              className="nav-toggle"
              onClick={() => {
                const nav = document.getElementById("nav");
                if (nav) {
                  const isOpen = nav.classList.toggle("open");
                  nav.setAttribute("aria-expanded", isOpen ? "true" : "false");
                }
              }}
              aria-label="Buka menu"
              aria-expanded="false"
            >
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="container hero-content">
            <h1>Halo, saya <strong>Stefanus Simandjuntak</strong>.</h1>
            <p className="lede fade-in">
              Perancang & developer yang fokus membangun produk yang utuh, dari ide
              hingga shipping. Membangun produk digital yang bermanfaat dan berdampak.
            </p>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container">
            <p className="section-label fade-in">About</p>
            <h2 className="section-title fade-in">Profil & Skill</h2>
            <div className="about-grid">
              <div className="about-card fade-in">
                <h3>Profesi</h3>
                <p>
                  Perancang & developer dengan fokus membangun produk digital yang
                  utuh. Saya percaya bahwa baik proses maupun hasil harus dihargai
                  — dari riset, desain, pengembangan, hingga pengujian.
                </p>
              </div>
              <div className="about-card fade-in">
                <h3>Skill & Keahlian</h3>
                <ul>
                  <li>UX/UI Design & Prototyping</li>
                  <li>Frontend Development (React, Next.js)</li>
                  <li>Responsive Web & Performance</li>
                  <li>Aksesibilitas & Web Standards</li>
                  <li>Kolaborasi Tim & Komunikasi</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="projects">
          <div className="container">
            <p className="section-label fade-in">Projects</p>
            <h2 className="section-title fade-in">Proyek & Kontribusi</h2>
            <div className="projects-grid">
              <div className="project-card fade-in">
                <h3>Portfolio Depan</h3>
                <p>
                  Portfolio online ini — built dengan Next.js (App Router), deployed
                  ke Vercel dengan custom domain. Responsive, aksesibel, dan
                  dioptimalkan untuk SEO.
                </p>
                <div className="project-tags">
                  <span className="project-tag">Next.js</span>
                  <span className="project-tag">Vercel</span>
                  <span className="project-tag">TypeScript</span>
                </div>
              </div>
              <div className="project-card fade-in">
                <h3>Kontribusi Software House</h3>
                <p>
                  Membangun platform digital untuk klien (corporate & startup):
                  dashboard pengelolaan proyek, marketplace, dan brand identity
                  yang konsisten.
                </p>
                <div className="project-tags">
                  <span className="project-tag">React</span>
                  <span className="project-tag">Node.js</span>
                  <span className="project-tag">Design System</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <ContactForm />
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>&copy; 2026 Stefanus Simandjuntak. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
