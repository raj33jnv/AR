# AshvaGrow — Company Website

Professional, SEO-optimized website for **AshvaGrow** — a digital growth & compliance partner helping Indian businesses with SEO, website development, social media management, Google Business profiles, ITR filing, GST registration, and CA compliance support.

*Ashva* (अश्व) is Sanskrit for *horse* — strength, speed, and forward momentum, reflected in the horse-mark logo and the navy + orange brand palette.

## Tech Stack

- **Next.js 16** (App Router) with TypeScript
- **Tailwind CSS 4** for styling (design tokens in `app/globals.css`)
- **Framer Motion** for scroll reveals and hero animation
- **Markdown blog** with gray-matter for content
- Static generation for performance and SEO

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build & Deploy

```bash
# Production build
npm run build

# Start production server
npm start
```

### Deploy to Vercel (Recommended)

1. Push this project to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Vercel auto-detects Next.js — click Deploy
4. Connect your custom domain in Vercel project settings, then update `SITE.url` in `lib/constants.ts`

## Project Structure

```
app/                  # Pages (App Router) + icon.png / apple-icon.png favicons
components/           # Reusable UI components (Logo, icons, cards, sections)
content/blog/         # Blog posts (Markdown with frontmatter)
lib/                  # Constants, data, SEO helpers
public/brand/         # Logo marks (light & dark background variants)
public/og-image.png   # Social sharing image
```

## Pages

| Page | Route |
|------|-------|
| Home | `/` |
| Services | `/services` |
| Service Detail | `/services/[slug]` |
| About | `/about` |
| Portfolio | `/portfolio` |
| Case Study | `/portfolio/[slug]` |
| Pricing | `/pricing` |
| Blog | `/blog` |
| Blog Post | `/blog/[slug]` |
| Contact | `/contact` |
| Privacy Policy | `/privacy-policy` |
| Terms of Service | `/terms` |

## Brand System

Design tokens live in [`app/globals.css`](app/globals.css):

- **Navy** `#10202F` — primary brand ink (heroes, footer, dark sections)
- **Orange** `#F08016` / **Amber** `#FFA23D` — accent (CTAs, highlights)
- **Fonts** — Plus Jakarta Sans (headings) + Inter (body)
- Light & dark themes via the `.dark` class (toggle in the header)

Logo variants in `public/brand/`:
- `logo-mark.png` — for white/light backgrounds
- `logo-mark-dark.png` — white-knockout version for navy/dark backgrounds

## Updating Content

### Contact Information

Edit [`lib/constants.ts`](lib/constants.ts) — update `CONTACT.phone`, `CONTACT.email`, and `CONTACT.location` in one place. Changes reflect across the entire site (header, footer, contact page, CTAs).

### Services & Pricing

Service definitions and pricing tiers are in [`lib/constants.ts`](lib/constants.ts). Detailed service page content is in [`lib/services-data.ts`](lib/services-data.ts).

### Blog Posts

Add new Markdown files to `content/blog/` with frontmatter:

```markdown
---
title: "Your Post Title"
description: "Short description for SEO"
date: "2026-03-01"
category: "SEO Tips"
readTime: "5 min read"
---

Your content here...
```

### Portfolio Case Studies

Edit [`lib/portfolio-data.ts`](lib/portfolio-data.ts) to add or update case studies.

## Go-Live Checklist

Before launching with real business details, replace these placeholders:

- [x] **Domain** — `ashvagrow.com` (confirmed)
- [x] **Email address** — `ashvagrow@gmail.com` (confirmed)
- [ ] **Phone number** — confirm `CONTACT.phone` and `CONTACT.phoneHref`
- [ ] **Social media links** — update `SOCIAL_LINKS` in `lib/constants.ts` (currently `#`)
- [ ] **Pricing** — confirm INR amounts in `PRICING_TIERS`
- [x] **Testimonials** — real clients: Dhyana Auto & Service Centre, Frankie Express, Hello Kids Toys & Cycle
- [ ] **Team section** — add real names, photos, and bios in `TEAM`
- [x] **Case studies** — real client work in `lib/portfolio-data.ts`
- [ ] **Google Search Console** — submit sitemap at `yourdomain.com/sitemap.xml`
- [ ] **Google Business Profile** — create and verify your own business listing
- [ ] **Google Analytics** — add GA4 tracking code (optional enhancement)

## SEO Features

- Unique metadata per page
- JSON-LD structured data (Organization, LocalBusiness, Service, FAQPage)
- Auto-generated `sitemap.xml` and `robots.txt`
- Open Graph and Twitter card meta tags (`public/og-image.png`)
- Favicon + Apple touch icon generated from the logo
- Mobile-first responsive design with click-to-call and WhatsApp

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## License

Private — AshvaGrow. All rights reserved.
