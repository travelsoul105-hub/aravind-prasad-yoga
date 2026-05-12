# Dr. Yogacharya Aravind Prasad — Personal Branding Website

Personal brand site for Dr. Yogacharya Aravind Prasad, "The Alchemist of Mysore." Built with Next.js 14 (App Router), TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js 14 (App Router, static export)
- **Language:** TypeScript
- **Styling:** Tailwind CSS + custom CSS variables
- **Fonts:** Cormorant Garamond (headings) + Inter (body) via `next/font/google`
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Forms:** React Hook Form
- **Sitemap:** next-sitemap

## Setup

```bash
# 1. Clone / download the project
# 2. Install dependencies
npm install

# 3. Copy environment variables
cp .env.local.example .env.local

# 4. Edit .env.local with your values
# SITE_URL=https://aravindprasadyoga.com

# 5. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build & Deploy

```bash
# Production build
npm run build

# This also auto-generates /public/sitemap.xml and /public/robots.txt via next-sitemap
```

### Deploy to Vercel (Recommended)

1. Push to GitHub
2. Import to [vercel.com](https://vercel.com)
3. Set `SITE_URL` environment variable to your production domain
4. Deploy

### Deploy to Netlify

```bash
npm run build
# Upload the .next folder, or connect the GitHub repo
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage — Hero, Origin Story, Three Pillars, Samyut Yoga, Testimonials |
| `/about` | Full biography with interactive timeline |
| `/philosophy` | Deep-dive on Vedanta, Tantra & Raja Yoga |
| `/work-with-me` | Offerings for teachers, institutes, corporates |
| `/press` | Media features, credentials |
| `/contact` | Contact form |

## Brand Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `forest` | `#1B3A2D` | Primary / dark sections |
| `terracotta` | `#C4714A` | Accent, CTAs |
| `gold` | `#C9A84C` | Highlights |
| `ivory` | `#F7F3EC` | Background |
| `charcoal` | `#2C2C2C` | Body text |

## Contact

- Email: aravindprasad2285@gmail.com
- WhatsApp: +91 81477 62621
- Instagram: @yogacharyaaravindprasad
- Website: samyutyoga.com
