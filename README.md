# AR Business Solutions — Company Website

Professional, SEO-optimized website for **AR Business Solutions** — a digital agency helping local Indian businesses grow with SEO, website development, social media management, Google Business profiles, and complete digital marketing.

## Tech Stack

- **Next.js 16** (App Router) with TypeScript
- **Tailwind CSS 4** for styling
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
4. Connect your custom domain (e.g., `arbusinessolutions.in`) in Vercel project settings

## Project Structure

```
app/                  # Pages (App Router)
components/           # Reusable UI components
content/blog/         # Blog posts (Markdown with frontmatter)
lib/                  # Constants, data, SEO helpers
public/               # Logo, favicon, OG image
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

- [ ] **Phone number** — update `CONTACT.phone` and `CONTACT.phoneHref` in `lib/constants.ts`
- [ ] **Email address** — update `CONTACT.email` and `CONTACT.emailHref`
- [ ] **Business location** — update `CONTACT.location` and `CONTACT.serviceArea`
- [ ] **Domain** — update `SITE.url` in `lib/constants.ts` to your actual domain
- [ ] **Social media links** — update `SOCIAL_LINKS` in `lib/constants.ts`
- [ ] **Pricing** — confirm INR amounts in `PRICING_TIERS`
- [ ] **Testimonials** — replace placeholder quotes with real client feedback
- [ ] **Team section** — add real names, photos, and bios
- [ ] **Google Search Console** — submit sitemap at `yourdomain.com/sitemap.xml`
- [ ] **Google Business Profile** — create and verify your own business listing
- [ ] **Google Analytics** — add GA4 tracking code (optional enhancement)

## SEO Features

- Unique metadata per page
- JSON-LD structured data (Organization, LocalBusiness, Service, FAQPage)
- Auto-generated `sitemap.xml` and `robots.txt`
- Open Graph and Twitter card meta tags
- Mobile-first responsive design with click-to-call

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |

## License

Private — AR Business Solutions. All rights reserved.
