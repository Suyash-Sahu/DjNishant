# NEON NIGHT STUDIO — DJ & Music Producer Portfolio

A professional single-page portfolio website for a DJ/music producer featuring beat store, e-commerce, and audio playback.

## 🚀 Features

- **Single-Page Application** — Smooth scroll navigation with zero page transitions
- **Beat Store** — 8 tracks with filtering (genre, key, BPM, price)
- **E-Commerce Flow** — Cart persistence, modal checkout, payment integration ready
- **Audio Player** — Global persistent player with Howler.js
- **Dark Theme** — Warm gold editorial aesthetic with glassmorphism
- **Fully Responsive** — Mobile-first design with touch optimization

## 🛠️ Tech Stack

- **Framework:** Next.js 16.2.1 (App Router)
- **Language:** TypeScript 5.x
- **Styling:** Tailwind CSS 4.x
- **Animations:** Framer Motion
- **State Management:** Zustand
- **Audio:** Howler.js
- **Deployment:** Vercel

## 📦 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd nishantportfolio

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## 🌐 Deploy on Vercel

### Automatic Deployment

1. Push your code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Vercel will auto-detect Next.js and deploy

### Manual Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

## 📁 Project Structure

```
├── app/
│   ├── components/
│   │   ├── ui/          # Navbar, Footer, Button, Player, Modal
│   │   ├── store/       # CartPanel, FilterBar, TrackGrid
│   │   ├── sections/    # HeroSection, BeatStore, EventsSection, etc.
│   │   └── audio/       # AudioVisualizer, WaveformBars
│   ├── api/             # API routes (checkout, contact, webhook)
│   ├── layout.tsx       # Root layout with fonts
│   ├── page.tsx         # Main SPA page
│   └── globals.css      # Design system & CSS variables
├── lib/
│   ├── types.ts         # Shared TypeScript interfaces
│   ├── audio.ts         # Player Zustand store
│   ├── cart.ts          # Cart Zustand store with persistence
│   └── data.ts          # Track catalog (8 tracks)
└── public/              # Static assets
```

## 🎨 Design System

- **Primary Accent:** Warm Gold (#C8A97E)
- **Typography:** Syne (headings), DM Sans (body), DM Mono (metadata)
- **Theme:** Dark mode with layered backgrounds
- **Effects:** Grain texture, radial light pools, desaturated imagery

## ⚙️ Environment Variables

Create a `.env.local` file for production:

```bash
# Stripe (for payments)
STRIPE_SECRET_KEY=sk_live_...
STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Email (Resend)
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=noreply@neonnightstudio.com
RESEND_TO_EMAIL=booking@neonnightstudio.com

# App
NEXT_PUBLIC_APP_URL=https://neonnightstudio.com
```

## 📝 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## 🚀 Deployment Checklist

Before deploying to production:

- [ ] Set all environment variables in Vercel dashboard
- [ ] Update `metadataBase` in `app/layout.tsx` to production URL
- [ ] Replace Unsplash images with owned/licensed assets
- [ ] Replace placeholder audio URLs with real CDN-hosted files
- [ ] Configure Stripe webhook endpoint
- [ ] Add real OG image (`/public/og-image.jpg`, 1200×630px)
- [ ] Test payment flow in Stripe test mode
- [ ] Run Lighthouse audit (target: 90+ on all metrics)

## 📄 License

© 2025 Neon Night Studio. All rights reserved.

---

*"Where music meets the cosmos."*
