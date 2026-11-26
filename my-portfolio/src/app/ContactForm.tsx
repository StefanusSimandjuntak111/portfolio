"use client";

import { useState } from "react";
import { MailIcon, LinkedinIcon, GithubIcon } from "./Icons";

interface FormData {
  name: string;
  email: string;
  message: string;
}

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target instanceof HTMLFormElement ? e.target : null;
    if (!form) return;

    const btn = form.querySelector('button[type="submit"]') as HTMLButtonElement;
    if (!btn) return;
    const originalText = btn.textContent ?? "Kirim";
    btn.textContent = "Mengirim...";
    btn.disabled = true;

    const formData = new FormData(form);
    const data: FormData = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }

    btn.textContent = originalText;
    btn.disabled = false;
  };

  return (
    <div className="space-y-6">
      <p className="section-label">Contact</p>
      <h2 className="section-title">Hubungi Saya</h2>
      <div className="space-y-4">
        {[
          { icon: MailIcon, label: "Email", value: "contact@stefanussimandjuntak.my.id", href: "mailto:contact@stefanussimandjuntak.my.id" },
          { icon: LinkedinIcon, label: "LinkedIn", value: "linkedin.com/in/stefanussimandjuntak", href: "https://linkedin.com/in/stefanussimandjuntak" },
          { icon: GithubIcon, label: "GitHub", value: "github.com/StefanusSimandjuntak111/portfolio", href: "https://github.com/StefanusSimandjuntak111/portfolio" },
        ].map(({ icon: Icon, label, value, href }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="flex items-center gap-3.5 px-4 py-3 rounded-lg border border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--accent-soft)] transition-all duration-200"
          >
            <Icon className="w-4 h-4 text-[var(--accent)] flex-shrink-0" />
            <span className="text-sm text-[var(--text-muted)]">{label}</span>
            <span className="ml-auto text-xs text-[var(--text)] font-medium truncate max-w-[180px]">{value}</span>
          </a>
        ))}
      </div>
      <form
        className="contact-form space-y-4 mt-6"
        id="contact-form"
        name="contact-form"
        method="POST"
        data-netlify="true"
        data-netlify-honeypot="bot-field"
        data-netlify-action="submit"
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="contact-info-item">
            <MailIcon className="w-4 h-4 text-[var(--accent)] flex-shrink-0" />
            <input
              type="text"
              name="name"
              placeholder="Nama"
              required
              autoComplete="name"
              className="w-full px-3 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 transition-all duration-200"
            />
          </div>
          <div className="contact-info-item">
            <MailIcon className="w-4 h-4 text-[var(--accent)] flex-shrink-0" />
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              autoComplete="email"
              className="w-full px-3 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 transition-all duration-200"
            />
          </div>
        </div>
        <div className="contact-info-item">
          <MailIcon className="w-4 h-4 text-[var(--accent)] flex-shrink-0" />
          <textarea
            name="message"
            placeholder="Pesan..."
            required
            rows={5}
            autoComplete="off"
            className="w-full px-3 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 transition-all duration-200 resize-y"
          ></textarea>
        </div>
        <button
            type="submit"
            className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-[var(--accent)] text-white font-medium text-sm hover:bg-[var(--accent)] active:scale-[0.98] transition-all duration-200"
          >
          Kirim Pesan
        </button>
        {status === "success" && (
          <div className="contact-status success" role="status">
            Pesan terkirim! Saya akan balas dalam 1-2 hari.
          </div>
        )}
        {status === "error" && (
          <div className="contact-status error" role="status">
            Terjadi kesalahan. Silakan coba lagi.
          </div>
        )}
      </form>
    </div>
  );
}
