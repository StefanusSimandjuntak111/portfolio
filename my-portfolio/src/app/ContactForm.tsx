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
    <div className="container">
      <p className="section-label fade-in">Contact</p>
      <h2 className="section-title fade-in">Hubungi Saya</h2>
      <div className="contact-info">
        <div className="contact-info-item fade-in">
          <span className="icon"><MailIcon /></span>
          <span className="label">Alamat email:</span>
          <a href="mailto:contact@stefanussimandjuntak.my.id">
            contact@stefanussimandjuntak.my.id
          </a>
        </div>
        <div className="contact-info-item fade-in">
          <span className="icon"><LinkedinIcon /></span>
          <span className="label">LinkedIn:</span>
          <a href="https://linkedin.com/in/stefanussimandjuntak" target="_blank" rel="noopener">
            linkedin.com/in/stefanussimandjuntak
          </a>
        </div>
        <div className="contact-info-item fade-in">
          <span className="icon"><GithubIcon /></span>
          <span className="label">GitHub:</span>
          <a href="https://github.com/StefanusSimandjuntak111/portfolio" target="_blank" rel="noopener">
            github.com/StefanusSimandjuntak111/portfolio
          </a>
        </div>
      </div>
      <form
        className="contact-form fade-in"
        id="contact-form"
        name="contact-form"
        method="POST"
        data-netlify="true"
        data-netlify-honeypot="bot-field"
        data-netlify-action="submit"
        onSubmit={handleSubmit}
      >
        <input type="hidden" name="form-name" value="contact-form" />
        <div className="contact-info-item">
          <span className="icon"><MailIcon /></span>
          <input
            type="text"
            name="name"
            placeholder="Nama"
            required
            autoComplete="name"
          />
        </div>
        <div className="contact-info-item">
          <span className="icon"><MailIcon /></span>
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            autoComplete="email"
          />
        </div>
        <div className="contact-info-item">
          <span className="icon"><MailIcon /></span>
          <textarea
            name="message"
            placeholder="Pesan..."
            required
            rows={5}
            autoComplete="off"
          ></textarea>
        </div>
        <button type="submit">Kirim Pesan</button>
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
