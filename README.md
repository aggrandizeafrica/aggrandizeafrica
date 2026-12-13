# Aggrandize Africa website

The new Aggrandize Africa Group website and Academy, built to the *Website Rebuild Blueprint* (10 Dec 2026).
Stack: **Next.js 15 (App Router) · TypeScript · Tailwind CSS v4 · Supabase**, deployed on Vercel.

## Status

**Phase 1: foundations (this branch)**
- Shared layout: header, footer, mobile sticky bar (Call · WhatsApp · Book a Call), skip link
- Home page (blueprint 5.1): hero, proof numbers, problems, services grid, 360° Audit form, how we work, Academy teaser, leadership, FAQ, final CTA
- Service page template (5.2) with **Digital Sales Training** written in full
- Services hub, Contact, Book a Call (Calendly embed when configured), Academy placeholder, 404
- Lead capture: every form posts to `/api/leads` → validated → Supabase `leads` table → optional email alert
- SEO: unique titles and descriptions, canonical URLs, Organization/Service/FAQ/Breadcrumb JSON-LD, `sitemap.xml`, `robots.txt`
- Brand standard: red `#B8202A`, charcoal `#1F2328`, Space Grotesk + Manrope (self-hosted)

**Next phases** (blueprint section 13)
1. About, Team pages, the other five service pages, Corporate Training, Gallery, legal pages
2. Academy: catalogue, course pages, sign-up/login, dashboard, lesson player, progress (migrating existing Lovable/Supabase data)
3. Payments (M-Pesa STK Push + card via the chosen provider), assessments, PDF certificates with `/verify/[serial]`
4. Blog, analytics (GA4, Meta Pixel, LinkedIn Insight Tag), redirects from old URLs, launch checklist

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
```

Without Supabase variables the site still runs; form submissions are logged to the server console instead of stored.

## Set up Supabase

1. Create a project at supabase.com (or use the existing one behind the current portal).
2. Run `supabase/migrations/0001_leads.sql` in the SQL editor.
3. Put the project URL and **service role key** in `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (server-side only).

## Deploy on Vercel

1. Import this repository at vercel.com/new.
2. Add the variables from `.env.example` under Project → Settings → Environment Variables.
3. Add the domain (`aggrandizeafrica.co.ke`) and redirect the other domain to it.

## Content to confirm before launch

Everything marked `CONFIRM` in `src/content/site.ts` and `src/content/services.ts`, including:
- Proof numbers (5,000+ learners, 1,000+ professionals) and course prices
- Office street line, hours, social profile URLs
- Training formats and locations
- Client logos and testimonials (sections stay hidden until added, with permission)
- A real training photo to replace the branded hero panel (`HeroVisual` in `src/app/page.tsx`)

## Where things live

```
src/app/                 pages, API route, sitemap, robots, icons
src/components/          Header, Footer, MobileBar, LeadForm, JsonLd, ui helpers
src/content/             site facts, services copy (edit text here)
src/lib/                 SEO helpers, lead validation
supabase/migrations/     database schema
public/brand/            logo files
```
