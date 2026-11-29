# Aashritha Charitable Trust — Next.js & React Web Application

A modern, responsive, high-performance website built with **Next.js (App Router)**, **React 19**, and **TypeScript** for the Aashritha Charitable Trust in Kozhikode, Kerala.

---

## 🚀 Features

- **Next.js 15 App Router & React 19**
- **TypeScript** with strict type safety
- **Multi-Page Architecture:**
  - `/` — Homepage with Hero, Impact band, Program highlights, Interactive Journey story, Vision, and Contact preview
  - `/about` — Founder's story, 5-stage interactive journey timeline, mission pillars, and values
  - `/services` — Detailed active programs (Food security, medical equipment, Little Lives, community health camps) and future initiatives
  - `/contact` — Interactive React enquiry form with topic selection, email generator, and verified contact methods
- **Smooth UX:**
  - Real-time scroll progress bar
  - Scroll-triggered reveal animations via IntersectionObserver
  - Parallax depth effects
  - Responsive navigation with mobile menu drawer and active route highlighting
- **Optimized Typography & Media:**
  - Google Fonts (`DM Sans` & `DM Serif Display`) using `next/font/google` for zero layout shifts
  - High quality webp photography in `public/assets/`

---

## 🛠️ Getting Started

### Prerequisites
- Node.js (v18.17+ or v20+)
- npm / yarn / pnpm

### Installation
```bash
npm install
```

### Development Server
Run the local development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
Build and start the optimized production bundle:
```bash
npm run build
npm run start
```

---

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx         # Root layout with fonts, Header, Footer & observers
│   ├── page.tsx           # Home page
│   ├── globals.css        # Global styles & design system tokens
│   ├── about/page.tsx     # About Us page
│   ├── services/page.tsx  # Services page
│   └── contact/page.tsx   # Contact page
├── components/
│   ├── Header.tsx         # Responsive navbar with active link detection
│   ├── Footer.tsx         # Global footer with social links & branding
│   ├── JourneySection.tsx # Interactive 3-chapter story component
│   ├── ContactForm.tsx    # Interactive enquiry form with mailto handling
│   ├── ScrollProgress.tsx # Real-time page scroll progress indicator
│   └── ScrollObserver.tsx # Intersection and parallax animation controller
├── public/
│   └── assets/            # Logos, photography, and illustrations
├── next.config.mjs
├── tsconfig.json
└── package.json
```
