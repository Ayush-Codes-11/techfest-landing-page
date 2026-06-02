# Techfest IIT Bombay — 30th Edition

> **Asia's Largest Science & Technology Festival** · Cybernetic Awakening Theme · 2026

---

## 🎨 Theme: Cybernetic Awakening

This landing page is designed around a **Cyborg / Cybernetic Awakening** aesthetic — a fusion of raw biomechanical energy and cutting-edge futurism. Every design decision reflects this core theme:

| Element | Design Choice | Rationale |
|---|---|---|
| **Base palette** | Deep Obsidian (`#04060a`) + Gunmetal (`#101820`) | Evokes void-of-space, machine interiors |
| **Primary accent** | Neon Cyan (`#00e5ff`) | Classic cyberpunk "power-on" glow |
| **Secondary accent** | Electric Blue (`#2979ff`) | Digital circuitry, data-stream energy |
| **CTA accent** | Crimson–Magenta gradient | High voltage, urgency, call-to-action |
| **Heading font** | Orbitron (HUD readouts, titles) | Futuristic geometric sans — zero ambiguity |
| **Subheading font** | Rajdhani (nav, card titles) | Military–industrial clarity |
| **Body font** | Space Grotesk | Readable, modern, premium feel |
| **Glass panels** | `backdrop-filter: blur` + neon borders | Glassmorphism — layered cyberpunk UI |
| **HUD corners** | Absolute-positioned bracket marks | Tactical heads-up display crosshairs |
| **Animations** | Glitch, scan-line, float, ticker, flicker | System boot / machine-alive micro-feedback |

---

## 📁 Folder Structure

```
techfest-iitb/
│
├── index.html              ← Root entry point (links CSS & JS externally)
│
├── css/
│   └── style.css           ← All styles: tokens, layout, animations, responsive
│
├── js/
│   └── script.js           ← All interactions: hamburger, scroll-reveal,
│                              counters, cursor trail, 3-D tilt
│
├── assets/
│   ├── images/
│   │   └── README.txt      ← Placeholder: drop cyborg/hero images here
│   └── fonts/
│       └── README.txt      ← Placeholder: drop local .woff2 fonts here
│
└── README.md               ← This file
```

---

## 🚀 Run Locally

No build tools. No server. Just open in a browser.

### Option 1 — Double-Click (Simplest)
1. Navigate to the `techfest-iitb/` folder in File Explorer.
2. Double-click **`index.html`**.
3. It opens in your default browser instantly.

### Option 2 — VS Code Live Server (Recommended for dev)
1. Open the `techfest-iitb/` folder in **VS Code**.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` → **"Open with Live Server"**.
4. Edits auto-refresh in the browser.

### Option 3 — Python HTTP Server
```bash
# Python 3
cd techfest-iitb
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

### Option 4 — Node.js `serve`
```bash
npx serve techfest-iitb
```

---

## ✨ Features

- **Hero Section** — Animated cyborg SVG, glitch headline, scroll-reveal stats
- **Marquee Ticker** — Continuous live-feel stats strip
- **Bento Grid Events** — 3-D tilt cards with HUD crosshair overlays
- **Technoholix Pro-Nites** — Laser beams, EDM artist cards, featured artist slot
- **Why Attend** — Orbital SVG diagram + animated list items
- **Sponsors Strip** — Neon-hover logo badges
- **Footer** — IIT Bombay logo, social links, multi-column nav, legal bottom bar
- **Responsive** — 3 breakpoints: 1024 px (tablet), 768 px (mobile), 480 px (small)
- **Accessibility** — Semantic HTML, ARIA labels, keyboard-navigable mobile menu
- **Performance** — No frameworks, no heavy libraries; pure HTML + CSS + vanilla JS

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Structure | Semantic HTML5 |
| Styling | Vanilla CSS (custom properties, grid, flexbox, keyframes) |
| Scripting | Vanilla JavaScript (ES6+, IntersectionObserver, RAF) |
| Fonts | Google Fonts CDN (Orbitron, Rajdhani, Space Grotesk) |
| Graphics | Inline SVG (zero image requests for UI elements) |

---

## 📌 Customisation Notes

- **Real artist images** → Replace the inline SVG placeholders in the Technoholix section with `<img>` tags pointing to `assets/images/`.
- **Local fonts** → Download `.woff2` files, place in `assets/fonts/`, and update the `@font-face` block at the top of `css/style.css`.
- **Colours** → All colours are CSS custom properties in `:root` at the top of `style.css`. One-line changes ripple site-wide.
- **Events data** → Each bento card is a self-contained `<article>` block in `index.html`. Easy to add, remove, or reorder.

---

*Built with 🔥 for the 30th Edition of Techfest IIT Bombay.*
