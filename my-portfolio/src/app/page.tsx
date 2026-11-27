"use client";

import { useState, useEffect } from "react";
import ContactForm from "./ContactForm";
import { SunIcon, MoonIcon, MailIcon } from "./Icons";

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

  // Scroll-triggered fade-in animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".fade-up").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const skills = [
    { name: "Inter", icon: "F", color: "#F59E0B" },
    { name: "JetBrains Mono", icon: "∞", color: "#8B5CF6" },
    { name: "Next.js", icon: "N", color: "#000000" },
    { name: "TypeScript", icon: "TS", color: "#3178C6" },
    { name: "Tailwind", icon: "T", color: "#06B6D4" },
    { name: "SQL", icon: "Σ", color: "#E34F26" },
  ];

  // Inline SVG icons that are not in Icons.tsx
  const WorkIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="7" width="20" height="15" rx="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );

  const PaletteIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="13.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="17.5" cy="10.5" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="8.5" cy="7.5" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="6.5" cy="12.5" r="1.5" fill="currentColor" stroke="none" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.447-1.125-.284-.285-.426-.653-.426-1.038 0-.536.227-1.006.606-1.364" />
    </svg>
  );

  const ChevronDownIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* ===== Header ===== */}
      <header className="sticky top-0 z-50 bg-[var(--brand-bg)]/85 backdrop-blur-md border-b border-[var(--brand-border)]">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <a href="#" className="font-bold text-lg tracking-tight text-[var(--brand-text)]">
            <span className="hidden sm:inline">Stefanus</span>
            <span className="sm:hidden">SS</span>
          </a>
          <nav className="flex items-center gap-5">
            <a href="#about" className="text-sm font-medium text-[var(--brand-text-muted)] hover:text-[var(--brand-text)] transition-colors">About</a>
            <a href="#projects" className="text-sm font-medium text-[var(--brand-text-muted)] hover:text-[var(--brand-text)] transition-colors">Projects</a>
            <a href="#contact" className="text-sm font-medium text-[var(--brand-text-muted)] hover:text-[var(--brand-text)] transition-colors">Contact</a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="theme-toggle"
              aria-label="Toggle theme"
            >
              {theme === "light" ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
            </button>
            <a href="#contact" className="flex items-center gap-2 text-sm font-medium text-[var(--brand-text)]">
              <MailIcon className="w-4 h-4" />
              <span className="hidden sm:inline">Hubungi</span>
            </a>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* ===== Hero: Dynamic Focal Point ===== */}
        <section id="home" className="hero hero-grid" data-theme={theme}>
          <div className="hero-text">
            {/* Signature mark — Apple-style circular emblem */}
            <div className="signature-mark mb-4">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.5 20.5L11 11" />
                <circle cx="12" cy="12" r="10" />
                <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
              </svg>
            </div>

            <h1 className="display-headline">
              Hello, I&apos;m <span style={{ color: "var(--sienna)" }}>Stefanus</span>
            </h1>

            <p className="display-lead mt-4 mb-8">
              I build products that feel <span style={{ color: "var(--apple-blue)" }}>alive</span> —
              from idea to shipped, with obsessive attention to detail.
            </p>

            {/* CTA buttons — Apple-style two-pill */}
            <div className="flex flex-wrap justify-start gap-3">
              <a
                href="#projects"
                className="btn-primary"
              >
                <WorkIcon className="w-4 h-4" />
                Lihat Projek
              </a>
              <a
                href="#contact"
                className="btn-secondary"
              >
                <MailIcon className="w-4 h-4" />
                Hubungi Saya
              </a>
            </div>

            {/* Scroll indicator */}
            <div className="mt-12 animate-bounce">
              <ChevronDownIcon className="w-6 h-6 text-[var(--brand-text-muted)]" />
            </div>
          </div>
          {/* Visual band — asymmetric hero focal point */}
          <div className="hero-band">
            <div className="band-decoration">
              <div className="band-shape band-shape-1"></div>
              <div className="band-shape band-shape-2"></div>
              <div className="band-shape band-shape-3"></div>
            </div>
            <div className="band-content">
              <div className="signature-in-band">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.5 20.5L11 11" />
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <p className="band-caption">&#8220;Design is not just how it looks, but how it works&#8221;</p>
            </div>
          </div>
        </section>

        {/* ===== About: Story + Skills ===== */}
        <section id="about" className="scroll-section">
          <div className="section-content">
            <p className="eyebrow fade-up stagger-1">About</p>
            <h2 className="section-title fade-up stagger-2">Tentang Saya</h2>
            <p className="body-text fade-up stagger-3 mx-auto mb-8 max-w-2xl">
              Saya fokus membangun produk yang utuh — dari ide hingga shipping.
              Pengalaman saya mencakup desain sistem, pengembangan web, dan brand identity yang konsisten.
              Saya percaya bahwa good design is invisible.
            </p>

            {/* Skill badges — Apple-style */}
            <div className="flex flex-wrap justify-center gap-2 fade-up stagger-4">
              {skills.map((skill) => (
                <span key={skill.name} className="tag" style={{ boxShadow: `0 0 0 1px ${skill.color}30` }}>
                  <span style={{ color: skill.color }}>{skill.icon}</span>
                  <span className="ml-1">{skill.name}</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ===== Projects: Showcase ===== */}
        <section id="projects" className="scroll-section">
          <div className="section-content">
            <p className="eyebrow fade-up stagger-1">Portfolio</p>
            <h2 className="section-title fade-up stagger-2">Projek yang Telah Dikerjakan</h2>
            <p className="body-text fade-up stagger-3 mx-auto mb-8 max-w-2xl">
              Beberapa proyek yang saya bangun — dari brand identity hingga platform digital.
            </p>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="project-card fade-up stagger-4">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[var(--brand-accent-soft)] flex items-center justify-center flex-shrink-0" style={{ boxShadow: '0 0 0 1px var(--sienna)20' }}>
                    <PaletteIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--brand-text)]">Portfolio Online</h3>
                </div>
                <p className="text-sm text-[var(--brand-text-muted)] leading-relaxed mb-4">
                  Portfolio ini — built dengan Next.js (App Router), deployed ke Vercel dengan custom domain. Responsive, aksesibel, dan dioptimalkan untuk SEO.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Next.js", "Vercel", "TypeScript"].map((tag) => (
                    <span key={tag} className="text-xs font-mono px-2.5 py-1 rounded-full bg-[var(--brand-accent-soft)] text-[var(--sienna)]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-card fade-up stagger-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[var(--brand-accent-soft)] flex items-center justify-center flex-shrink-0" style={{ boxShadow: '0 0 0 1px var(--sienna)20' }}>
                    <WorkIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--brand-text)]">Software House Platform</h3>
                </div>
                <p className="text-sm text-[var(--brand-text-muted)] leading-relaxed mb-4">
                  Platform digital untuk klien (corporate &amp; startup): dashboard pengelolaan proyek, marketplace, dan brand identity yang konsisten.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["React", "Node.js", "Design System"].map((tag) => (
                    <span key={tag} className="text-xs font-mono px-2.5 py-1 rounded-full bg-[var(--brand-accent-soft)] text-[var(--sienna)]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-card fade-up stagger-6">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[var(--brand-accent-soft)] flex items-center justify-center flex-shrink-0" style={{ boxShadow: '0 0 0 1px var(--sienna)20' }}>
                    <WorkIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--brand-text)]">Industri &amp; Transport</h3>
                </div>
                <p className="text-sm text-[var(--brand-text-muted)] leading-relaxed mb-4">
                  Dashboard manajemen logistik &amp; transportasi berbasis web. Sistem fitur antrean, tracking real-time, dan laporan kinerja.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Next.js", "PostgreSQL", "Tailwind"].map((tag) => (
                    <span key={tag} className="text-xs font-mono px-2.5 py-1 rounded-full bg-[var(--brand-accent-soft)] text-[var(--sienna)]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-card fade-up stagger-7">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[var(--brand-accent-soft)] flex items-center justify-center flex-shrink-0" style={{ boxShadow: '0 0 0 1px var(--sienna)20' }}>
                    <PaletteIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--brand-text)]">Brand Identity</h3>
                </div>
                <p className="text-sm text-[var(--brand-text-muted)] leading-relaxed mb-4">
                  Sistem brand identity untuk startup: warna, tipografi, iconography, dan template aplikasi yang konsisten.
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Figma", "Adobe CC", "Design System"].map((tag) => (
                    <span key={tag} className="text-xs font-mono px-2.5 py-1 rounded-full bg-[var(--brand-accent-soft)] text-[var(--sienna)]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== Contact ===== */}
        <section id="contact" className="scroll-section" style={{ background: "var(--brand-surface)" }}>
          <div className="section-content">
            <p className="eyebrow fade-up stagger-1 text-center">Contact</p>
            <h2 className="section-title fade-up stagger-2 text-center">Mari Bersama-Bekerja</h2>
            <p className="body-text fade-up stagger-3 text-center mx-auto mb-8 max-w-xl">
              Ada proyek yang ingin dibicarakan? Kirim pesan, saya akan merespon dalam 24 jam.
            </p>
            <div className="max-w-lg mx-auto fade-up stagger-4">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* ===== Footer ===== */}
      <footer className="footer">
        <p>&copy; 2026 Stefanus Simandjuntak. All rights reserved.</p>
      </footer>
    </div>
  );
}
