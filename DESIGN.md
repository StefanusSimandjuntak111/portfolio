# DESIGN.md — Stefanus Simandjuntak Portfolio

**Purpose:** Design direction for the portfolio. Read by the antislop skill as the source of brand identity, palette, and layout decisions. Without this file, the result is a draft without direction.

---

## 1. Brand Identity

| Attribute | Decision |
|---|---|
| Name | Stefanus Simandjuntak |
| Role | Perancang & Developer (Design + Engineering) |
| Product type | Personal portfolio — content-first, not tool-first |
| Brand character | Clear, deliberate, human — not trend-chasing |
| Audience | Recruiters, collaborators, clients looking for clarity and craft |
| Tone | Professional, direct, slightly technical |
| What we are NOT | AI slop, dark-mode-for-the-sake-of-dark, gradient-for-the-sake-of-graphic |

The portfolio is a deliverable, not a costume. Every visual choice must serve either the content or the act of being read.

---

## 2. Visual Language

### Typography

- **Headings:** `Georgia` (serif) — pairs a serif with a sans to give the page a crafted, editorial feel. The serif is a deliberate choice, not a default.
- **Body & UI:** `Inter` (sans) — high legibility, tight leading, neutral but not aggressive.
- **Monospace (code, labels):** `JetBrains Mono` — reserved for code blocks, form labels, and technical tags. Never used as a decorative heading.
- **Why this pairing:** Serif headlines read as "considered"; sans body reads as "clear". Monospace reserves its technical character where it actually aids reading.

### Color Palette

The palette is a restrained system: one neutral base, two functional cores, one accent.

| Token | Hex | Role |
|---|---|---|
| `--bg` | `#faf9f7` | Page background (warm off-white, never pure white) |
| `--surface` | `#ffffff` | Cards, form fields, elevated panels |
| `--text` | `#1c1917` | Primary text (very dark grey, not pure black) |
| `--text-muted` | `#78716c` | Secondary text, labels, placeholders |
| `--accent` | `#431414` | Primary accent — deep espresso brown. Used at the key moment only (CTAs, links). |
| `--accent-soft` | `#f0efeecf` | Soft brown tint for badges, borders, subtle highlights |
| `--border` | `#e7e5e4` | Subtle border colour |
| `--shadow` | `0 1px 2px rgba(28,25,23,0.04)` | Minimal, used only for elevation |

**Accent rule:** The brown accent appears at the CTAs and the most important links. Everything else stays in the neutral pair. One accent, one moment.

### Radius & Spacing

- **Border radius:** `6px` for inputs/badges, `8px` for cards, `0` for buttons (sharp buttons read as deliberate and technical).
- **Spacing scale:** `8px` base. Sections: `72px` top / `56px` bottom. Cards: `20px` padding. Gaps: `16px` (text + card), `24px` (grid).
- **Why:** Sharp corners with warm off-white surfaces give a "print editorial" feel rather than a "app dashboard" feel.

### Shadows & Elevation

- **Shadow:** `0 1px 2px rgba(28,25,23,0.04)` on cards — subtle, grounding, not floaty.
- **Header:** No glass. `background: rgba(250,249,247,0.85)` with a hard `1px solid --border` bottom edge. Glass is reserved for one-off accents, not default UI.

### Decorative Elements

- **Left-edge stripe:** Used on the hero only, in `--accent-soft` at `3px` width. It marks the hero as the entry point, a one-time band, not a decorative habit.
- **Custom SVG icons:** 6 inline SVG icons (Sun, Codepen, Github, LinkedIn, Instagram, MapPin) in `14px`, stroke-width `1.5`, in `--text-muted`.
- **No emoji** in UI text. The copy and clear labels carry the meaning.
- **No glowing orbs, no grid backgrounds, no rainbow gradients.**

---

## 3. Layout & Structure

### Section Rhythm (RHYTHM dial: 3)

Sections alternate: visual-heavy (hero, projects) and text-heavy (about, contact). The composition changes per section — never a repeat of the hero grid.

| Section | Composition |
|---|---|
| Hero | Centered headline + subhead + 2 CTA buttons, with a left-edge stripe accent on the section wrapper |
| About | Two-column: text left, meta cards right. Meta cards have a small dot before each label. |
| Projects | Left-aligned heading, three cards in a row, each card has a different accent treatment (code, software house, portfolio). Card titles are serif, descriptions are sans. |
| Contact | Centered form, info bar below with email + social links, no card wrappers. |

### Components

- **Navigation:** Sticky header, brand left, links right, CTA button "Hubungin" on the right. Links are `--text-muted`, hover to `--text`. No underline on hover, no pill shape.
- **Cards:** `8px` radius, `20px` padding, `1px solid --border`, no shadow except `0 1px 2px rgba(28,25,23,0.04)` on hover. Card title is `Georgia` serif, description is `Inter` sans at `14px`.
- **Form:** Labels above inputs, inputs with `6px` radius and `1px solid --border`, focus ring in `--accent-soft` with a `2px` bottom border in `--accent`. Submit button uses the accent colour.
- **Badges (tags):** `6px` radius, `12px` padding, lowercase text, `--text-muted` for the label.
- **Buttons:** Sharp (`0` radius), `14px` font, `font-weight: 600`, `16px` padding. Primary = brown accent. Secondary = border-only.

---

## 4. Motion

- **MOTION dial: 1** (hover states only, no animation by default).
- **Hover states:** Card lifts `2px` with the subtle shadow. Buttons deepen the accent colour. Links invert colour. No hover animation on non-interactive elements.
- **Theme toggle:** Smooth `0.2s` colour transition on `:root` variables. Only the toggle animates; the rest of the page swaps instantly.
- **No endless loops, no pulse, no float, no bounce.**

---

## 5. Dark Mode

- **Light theme is the default.** Dark mode is an opt-in toggle, not a default.
- **Dark palette:** `--bg: #0f0f0f`, `--surface: #1c1c1c`, `--text: #e7e5e4`, `--text-muted: #a8a29e`, `--accent: #f0e6d8`, `--accent-soft: #2a2a2a`, `--border: #2a2a2a`.
- Light/dark switch uses `prefers-color-scheme` only as a *suggested default* — the toggle always overrides it.

---

## 6. Delivery Gate

Before shipping, run this checklist (from antislop-ui SKILL.md):

- [x] Palette derived from DESIGN.md, not the default gradient set (Accent: espresso brown, not indigo)  
- [x] Accent used at the key moment only (CTAs + links), not spread across every element  
- [x] Copy is free of decorative emoji  
- [x] Section compositions vary according to the declared RHYTHM dial (3)  
- [x] Layout is free of default AI shapes: bento grid (no), fake terminal (no), 3 identical pricing columns (no), left-edge colour stripe used only once (yes)  
- [x] No pill badge above the H1 with a label the headline already says  
- [x] Every navigation item and interactive element has a real destination or clearly marked "Coming soon"  
- [x] Motion follows the declared MOTION dial (1); no endless loops  
- [x] Glass, glow, and shadow are used at dose caps, not as page-wide defaults  
- [x] Every coloured dot and status light marks a real state (none exist in the current design)  
- [x] Placeholder fields/values are honest (labels or clearly marked placeholders)  
- [x] Every media element is sized; hero is the HTML `<img>` with `fetchpriority="high"` and not lazy; no third-party script blocking render

---

## 7. Identity Summary (one paragraph)

Stefanus Simandjuntak is a personal portfolio built for clarity, not for trends. The design uses a warm off-white page with an espresso-brown accent, a serif/sans type pairing, and deliberate sharp corners. The hero has a single left-edge stripe to mark the entry point. The colour palette is kept to one warm neutral pair plus one brown accent. The section rhythm varies: hero (centered, visual), about (two-column, text-heavy), projects (three cards, asymmetric), contact (centered form). Motion is purely hover-based. Dark mode is an opt-in toggle over a near-black palette. The result is a portfolio that reads as considered and human, not as a template-generated default.
