# Ilkerin Consulting: Website Rebuild Milestones

Rebuilding **ilkerinconsulting.com** from WordPress to a Node.js (Next.js) site on **Vercel**, with **Supabase** for data, auth and file storage.

> **How to use this file:** when a milestone is done, tick its boxes, set its status in the tracker to ✅ with the date, and add a line to the [Changelog](#changelog). If scope changes, edit the milestone here first, then build.

---

## Progress tracker

| #  | Milestone                                   | Status        | Completed |
|----|---------------------------------------------|---------------|-----------|
| M0 | Discovery and decisions                     | ✅ Done        | 2026-11-30 |
| M1 | Project setup and deployment pipeline       | ✅ Done        | 2026-11-30 |
| M2 | Design system and layout                    | ✅ Done        | 2026-12-01 |
| M3 | Core pages (static content)                 | ✅ Done        | 2026-12-01 |
| M4 | Supabase backend: leads and contact form    | 🟡 Merged; waiting on Resend setup for emails | –         |
| M5 | Insights (blog) and case studies on Supabase | ✅ Done        | 2026-12-01 |
| M6 | Admin dashboard (email + password login)    | 🟡 Merged; owner setup pending (first admin, Auth settings) | –         |
| M7 | SEO, performance and accessibility          | 🟡 Merged; Lighthouse re-check after deploy | –         |
| M8 | Content migration, redirects and QA         | 🟡 Merged; owner sign-off of copy pending | –         |
| M9 | Launch (DNS cutover) and decommission WP    | 🟡 Runbook ready (PR #8); owner to do the DNS steps | –         |
| M9b | Match the original site structure           | 🟡 In review (PR #9) | –         |
| M10 | Post-launch improvements                   | ⬜ Not started | –         |

Legend: ⬜ Not started · 🟡 In progress · ✅ Done · ⛔ Blocked

---

## Decisions (agreed 30 Nov 2026)

| Topic | Decision |
|---|---|
| Brand name | **Ilkerin Consulting**, written this way everywhere (not "ILKERIN", "Consultants" or "Ilkerin" alone) |
| Contact details | Use the ones already on the website (listed below) |
| Logo and branding | Use the existing logo files and colours from the website (see Brand guide) |
| Consultation booking | **Our own form**, stored in Supabase (no Calendly or Cal.com) |
| Team page | **Yes**, at `/team` |
| Access | The owner has access to DNS, Vercel and Supabase |
| Admin | **Admin dashboard with email and password login** (Supabase Auth) |

**Contact details (from the current site):**
- Phones: +254 181 625 428 (main, used in the footer, call band and booking page), +254 714 172 460, +254 752 588 674. (+254 722 311 578 removed at the owner's request, 2 Dec 2026.) All `tel:` links in `+254…` format.
- Emails: info@ilkerinconsulting.com (main), info@iacentre.co.ke, kamathilimukii@iacentre.co.ke. (Laban Molonko's address removed at the owner's request, 2 Dec 2026.)
- Address: I&A Centre, Regent Court, Block B, Argwings Kodhek Road, P.O Box 13542-00100, Nairobi, Kenya
- The main phone and email go in the header, footer and structured data. The full list goes on `/contact`. All contact details are editable from the admin dashboard (site settings).

---

## Brand guide (taken from the live site)

**Logo:** a charcoal "ilkerin" wordmark in a geometric sans, with an orange leaf/flame stroke over the "i" and "CONSULTING" in widely spaced orange capitals.

| File (from `/wp-content/uploads/2024/07/`) | Use |
|---|---|
| `logo-word.png` (998×299): charcoal wordmark with orange accent | Header on light backgrounds, admin login |
| `logo-wt.png` (1333×562): white wordmark with orange "CONSULTING" | Footer and dark sections |
| `ilkerin-transparent-03.png` (1548×786) | Open Graph image and favicon source |

Copy them into `public/brand/`. Commission or trace an SVG version later (nice to have).

**Colours:**

| Token | Hex | Source / use |
|---|---|---|
| `brand` (primary) | `#F15A29` | Main accent on the current site (59 uses) and the logo orange. Buttons, links, highlights. |
| `brand-hover` | `#FF6716` | Hover and active orange, also used on the current site |
| `ink` | `#23282B` (approx., check against the logo) | Logo charcoal. Headings and dark sections. |
| `text` | `#333333` | Body text |
| `muted` | `#777777` | Secondary text |
| `line` | `#CCCCCC` | Borders |
| `surface` | `#FFFFFF` / `#F7F7F7` | Backgrounds |
| `accent-gold` | `#F6BB06` | Small highlights only, such as testimonial stars |

The orange `#F15A29` on white passes WCAG AA only for large text (about 3.4:1). For small orange text or links on white, use a darker shade such as `#C9431A`, or underline the link. White text on orange buttons needs bold, 16px or larger text.

**Fonts:** the current site uses **Open Sans** for body text, with **Cabin 600** and Roboto in some headings. The new site will use **Open Sans** for body text and **Poppins** (600/700) for headings, because it matches the geometric logo lettering. All loaded through `next/font`.

**Client logos for a "trusted by" strip** (already uploaded on the site): AFC, NSSF, PSSF, Liaison, OYE, OYA Microcredit, Aventus, Bamba, Fincorp, Watu, UNJSPF, Utalii, Afrinet Global, Digivante, GFK, KJD, Wintara.

**Tone:** confident, formal and corporate, written for regulated financial institutions.

---

## Current site audit (30 Nov 2026)

**Stack today:** WordPress 7.1.5 with the Salient theme (v16.2.2) and WPBakery Page Builder. Plugins: Contact Form 7, WP Mail SMTP, Akismet, Testimonial Widgets / Trustindex (Google reviews), and a WooCommerce install with no store in use. Current meta description: "Unlock growth and ensure regulatory compliance with Ilkerin Consulting. Trusted corporate finance, technology, and tax advisors for Africa's financial sector."

**Business:** a Nairobi consultancy serving the digital financial services sector (banks, microfinance banks, digital credit providers, pension funds, investment firms and regulators). Its values are Integrity, Innovation, Teamwork and Eco-friendliness.

**Services (4 groups):**
- **Tax and Compliance:** AML/CTF; ESG IFRS S1 and S2; risk planning and mitigation; regulatory reporting; tax compliance for financial services; new laws and regulations.
- **People Development:** pension scheme governance; board evaluations and training; tax and financial reporting training; ICT, cybersecurity and data protection training; green finance training for CEOs; team building and workplace mental wellness. The homepage also mentions conflict resolution and mediation, which the services page does not.
- **Corporate Finance Advisory:** licensing support; capital raising; strategic planning; deal structuring; ESG policy frameworks; due diligence; financial modelling and feasibility studies.
- **Technology and Data:** ICT system audits; cybersecurity assurance; financial systems QA; data governance; process automation; digital platform and product design.

**Current pages:**

| URL | Content | Plan |
|---|---|---|
| `/` | Hero, services overview, industries, testimonials, CTA | Rebuild |
| `/about-us/` | Mission, values (about 300 words, no team) | Rebuild at `/about` and expand |
| `/our-capabilities/` | 4 service groups | Rebuild at `/services` plus one page per group |
| `/contacts/` | Form (name, email, subject, message), phones, emails, address | Rebuild at `/contact` |
| `/blog/` + 3 posts (2024) | Kenya DFS tax, data protection, pricing | Migrate to `/insights` |
| `/portfolio/corporate-finance-advisory/` | Copy of a service blurb | Drop, or turn into a real case study |
| `/category/*` (3) | Blog categories | Migrate as tags or categories |
| `/sample-page/`, `/corporate-3-news/`, `/corporate-3-landing/` | Theme demo leftovers | Drop (redirect to `/`) |
| `/shop/`, `/cart/`, `/checkout/`, `/my-account/` | Unused WooCommerce pages | Drop (redirect to `/`) |

**Problems to fix in the rebuild:**
- The main CTA, "Book a free consultation", links to `/contact-us`, which returns **404**.
- Contact details don't match. The contacts page lists 4 phone numbers and emails on `iacentre.co.ke`; the footer lists 1 phone number and `info@ilkerinconsulting.com`. The footer `tel:` link has no `+`.
- The brand name is written four ways: "ILKERIN Consulting", "Ilkerin Consulting", "ILKERIN Consultants" and "Ilkerin".
- No blog posts since Aug 2024. One slug has a typo (`pricing-for-digital-financila-products`). Posts are credited to "admin".
- The form's submit button has no label (it shows as "Δ"), and "Your message" is marked optional.
- No team page, no social links, no booking flow, and only one thin portfolio item.
- Heading levels are inconsistent (H4 used for page sections), demo and WooCommerce pages are in the sitemap, and the `#about` and `#services` anchors may be dead.
- The WordPress tagline is still "Premium consulting".

---

## Target architecture

| Concern | Choice | Why |
|---|---|---|
| Framework | **Next.js (App Router) + TypeScript** | Made by Vercel, so the platform supports it best. Gives static generation, ISR, Server Actions and route handlers. |
| Styling | Tailwind CSS + a small component library (e.g. shadcn/ui) | Fast to build, consistent, small CSS bundle |
| Hosting | **Vercel** | Preview deploy for every PR, edge CDN, image optimisation, Analytics and Speed Insights |
| Database | **Supabase Postgres** | Stores leads, posts, case studies, testimonials and newsletter subscribers |
| Auth | **Supabase Auth, email and password** | Admin dashboard only. The public site needs no login. Public sign-up is turned off; admins are invited. |
| Files | **Supabase Storage** | Blog images, case-study PDFs, team photos |
| Supabase client | `@supabase/ssr` | Works with server components, middleware and cookies |
| Email | Resend (or Supabase Edge Function + SMTP) | Emails the team about each new lead and confirms receipt to the sender |
| Spam protection | Cloudflare Turnstile + honeypot + rate limit | Takes over Akismet's job |
| Analytics | Vercel Web Analytics (+ optional GA4) | Cookieless by default |

**Vercel and Supabase settings:**
- Connect the two with the **Supabase Vercel integration**, which syncs environment variables to Production, Preview and Development.
- Put the Vercel function region and the Supabase project region close together. The project is in Supabase `eu-west-1` (Ireland), so use Vercel `dub1` (Dublin).
- Make marketing pages fully static. Render blog and case-study pages with **ISR** and on-demand revalidation (`revalidateTag`) so an admin publish shows up straight away.
- Write forms as **Server Actions** that use the anon key, with Row Level Security set to insert only. Keep the `service_role` key server-side, and use it only in admin route handlers.
- Use `next/image` with Supabase Storage added as a remote pattern, and `next/font` for self-hosted fonts.
- Keep redirects in `next.config` (or `vercel.json`) so they are versioned with the code.
- Use a separate Supabase project, or a Supabase branch, for Preview so test leads don't mix with real ones.

**Planned sitemap:**
```
/                      Home
/about                 About, mission, values
/team                  Team members (managed from the dashboard)
/services              All service groups
/services/[slug]       tax-compliance | people-development | corporate-finance | technology-data
/industries            Banks & MFBs, DCPs, pensions & investment, regulators
/insights              Blog index (+ /insights/category/[slug])
/insights/[slug]       Article
/case-studies          (once there is real content)
/contact               Contact form, map, details
/book-consultation     Free consultation request form (our own)
/privacy               Privacy policy (needed under Kenya's Data Protection Act 2019)
/admin/login           Email + password login
/admin/*               Protected dashboard (see M6)
```

**Planned Supabase tables** (RLS on for all of them):
- `leads`: id, type (`contact` or `consultation`), name, email, phone, company, job_title, service_interest, preferred_date, preferred_time, meeting_mode (in person, video or phone), message, source_page, utm_*, status (new, contacted, scheduled, won, lost), assigned_to, notes, created_at. Anyone can insert; only admins can select or update.
- `team_members`: id, name, role, bio, photo_url, email, linkedin_url, sort_order, is_published.
- `site_settings`: one row holding contact phones, emails, address, social links, and homepage hero text, editable from the dashboard.
- `clients`: logo strip (name, logo_url, sort_order, is_published).
- `audit_log`: who changed what in the dashboard, and when.
- `posts`: id, slug, title, excerpt, body (MDX or rich text), cover_image, category_id, author_id, status (draft/published), published_at, seo_title, seo_description. Anyone can read published posts.
- `categories`, `authors` (team members), `case_studies`, `testimonials`, `newsletter_subscribers`.
- `profiles`: maps `auth.users` to a full name and a role (`admin` or `editor`). Admins manage everything, including users and settings; editors manage content only.

---

## M0: Discovery and decisions ✅
- [x] Audit the live site (pages, services, tech, problems). See above.
- [x] Brand name: **Ilkerin Consulting**.
- [x] Contact details: keep the ones on the current website.
- [x] Logo, colours and fonts taken from the current website (see Brand guide).
- [x] Consultation booking: our own form.
- [x] Team page: yes.
- [x] Blog editor: in the admin dashboard, stored in Supabase.
- [x] Admin: dashboard with email and password login.
- [x] Owner has access to DNS, Vercel and Supabase.

**Still needed from the owner (does not block M1):**
- Team bios and photos. **Placeholders are used for now** (placeholder names, roles, bios and avatar images, clearly marked in the dashboard) and are swapped for real content through the dashboard when ready.
- A full WordPress backup (database and `wp-content/uploads`) before the DNS cutover in M9.

## M1: Project setup and deployment pipeline ✅
Verified 2026-11-30: https://ilkerin-consulting-website-1.vercel.app shows "Data source: Supabase ✓". The two owner items below are small settings that are carried over and don't block M2.

- [x] Next.js 16.4 (App Router, Cache Components, Turbopack), TypeScript, ESLint, Tailwind v4; Node `>=22` in `engines`.
- [x] Supabase clients: cookie-less public client (works inside `'use cache'`), cookie-aware server client, browser client, and `src/proxy.ts` that refreshes the session on `/admin/*` only.
- [x] First migration `supabase/migrations/20261130000000_init.sql`: `profiles` (admin/editor roles, auto-created on invite), `site_settings` (single row), role helper functions, RLS on everything. `supabase/seed.sql` loads the current contact details.
- [x] "Hello Ilkerin" page reads `site_settings` through a cached function (`cacheTag('site-settings')`), with a fallback to the website's details when Supabase isn't connected.
- [x] Brand tokens, Open Sans and Poppins, and logos in `public/brand/` (started early from M2).
- [x] `.env.example` documented (and not ignored by git); `README.md` with setup steps.
- [x] CI workflow (`.github/workflows/ci.yml`): lint, type-check and build on PRs and on `main`.
- [x] Local check: lint, type-check and production build pass; `/` is prerendered as static (revalidates daily or on tag).
- [x] GitHub repo: **https://github.com/tuqueconsulting1/ilkerin-consulting-website-1** (public). Transferred from collinskulei on 2026-11-30 so the repo, the Vercel GitHub app and the Vercel project share one owner; collinskulei keeps Write access. Never commit secrets; keys live only in Vercel and Supabase.
- [x] Supabase project **`znrvpkyfbjhgxndpymmr`** (new account, eu-west-1). Replaced the deleted project `topvdomgrjnksohcoivr` on 2026-12-01; both migrations and the seed applied with `supabase db push --remote --include-seed`, and access rules checked with the public key. Types in `src/types/supabase.ts`.
- [ ] **Owner:** protect the `main` branch (optional while working solo).
- [x] Supabase project created; init migration applied; seed loaded through the SQL Editor (the GitHub integration does not run seeds).
- [x] Vercel project (Tuque account) deploys from `main`: **https://ilkerin-consulting-website-1.vercel.app**. Supabase env vars present.
- [ ] **Owner:** turn off public sign-up in Supabase Auth (needed before M6).
- [ ] **Owner:** set `NEXT_PUBLIC_SITE_URL` and function region `dub1` in Vercel; point the Vercel env vars at the new project and redeploy.
- [ ] Generate `src/types/supabase.ts` once linked (`npm run db:types`).

**Done when:** a "Hello Ilkerin" page is live on a `*.vercel.app` URL and reads one row from Supabase.

## M2: Design system and layout ✅
- [x] Brand tokens in the Tailwind theme (`src/app/globals.css`), with contrast checked: white text sits on `brand-dark` #C9431A (4.88:1) because white on #F15A29 is only 3.37:1. The brand orange stays for accents, icons and borders; `brand-light` #FF6716 is for orange text on dark (5.11:1).
- [x] Open Sans (body) and Poppins (headings) loaded with `next/font`.
- [x] Logos in `public/brand/`; favicon and Apple icon generated from the logo's "i" and leaf (`scripts/generate-icons.mjs`).
- [x] Header: contact bar (tablet and up), sticky main bar with colour logo, desktop nav with a Services dropdown (opens on hover or keyboard focus), consultation button, and a mobile menu (Escape closes it, `aria-expanded`, active-page highlighting).
- [x] Footer with white logo, Services, Company and Contact columns (from `site_settings`), copyright and privacy link.
- [x] CTA band (consultation button and click-to-call).
- [x] Components: Container, Section (white, alt, ink), Button and ButtonLink (5 variants, 3 sizes), Card, ServiceCard, TestimonialCard, form Field, Input, Select and Textarea (labels, required and optional markers, hint and error text).
- [x] Accessibility basics: skip-to-content link, visible focus outline, base styles in `@layer base` so utilities override them.
- [x] Motion: colour and opacity transitions only, all `motion-safe`; smooth scrolling only when reduced motion is off.
- [x] Shared content in `src/content/site.ts` (services, industries, nav); public pages in the `(site)` route group so the admin dashboard can have its own layout.
- [x] Interim homepage built from the components, plus a hidden `/styleguide` page (noindex) for review.
- [x] Checked locally in Chrome at 390px (phone), 820px (tablet) and 1440px (desktop): no horizontal scroll, mobile menu and dropdown work. Nav links to pages built in M3 return 404 until then.
- [x] Owner reviewed the Vercel preview; PR #1 merged on 2026-12-01.

**Done when:** the layout and components look right on mobile, tablet and desktop in a preview deploy.

## M3: Core pages (static content) ✅
- [x] Home: hero with a "What we do" panel, the 4 service groups, industries with taglines, our approach and values, client logo grid (20 logos from the current site), 3 testimonials (Watu, Aventus, Fincorp), CTA. The temporary "Data source" badge is removed.
- [x] About: who we are, approach, mission, values (with icons), who we work with, client logos.
- [x] Team page (`/team`): reads `team_members` (new migration `20261201000000_team_members.sql` with RLS and 6 **placeholder** members marked `is_placeholder`). Cards show initials until photos are uploaded. Falls back to the same placeholders if the table is unreachable.
- [x] Services index plus 4 service detail pages (`/services/[slug]`, prerendered with `generateStaticParams`): description, everything offered, "who this is for", other services.
- [x] Industries page with relevant services for each sector.
- [x] Contact page: all phones and emails, address, Google Map pinned to I & A Centre, directions link from the old site, consultation box. The form is added in M4.
- [x] Interim `/book-consultation` page (how it works, call or email); the booking form replaces it in M4.
- [x] Interim `/insights` page linking to the 3 existing articles; replaced by Supabase-backed posts in M5.
- [x] Privacy policy page (**draft under Kenya's Data Protection Act 2019, needs legal review before launch**).
- [x] Custom 404 with header and footer, "Page not found" title and `noindex`. Under Cache Components the first visit to an unknown service URL can stream with status 200 (still `noindex`); later visits return 404.
- [x] Per-page titles, meta descriptions and canonical URLs.
- [x] Copy reused from the current site. **New draft copy for review:** value descriptions, card summaries, page intros, "How it works" steps, privacy policy.
- [x] Checked in Chrome at 390px and 1440px: every page returns 200 with one H1, no horizontal scroll, no broken images, no failed requests.
- [x] Team migration applied to the new Supabase project (2026-12-01).
- [x] Owner reviewed; PR #2 merged on 2026-12-01. (Draft copy and the privacy policy still need a final read before launch, tracked in M8.)

**Done when:** every public page in the planned sitemap exists with final or near-final copy.

## M4: Supabase backend: leads and contact form 🟡
- [x] Migration `20261202000000_leads.sql`: `leads` table (contact and consultation, status, attribution, notes, assigned_to), applied to Supabase. **No public access to the table at all.** The public path is the `submit_lead()` database function, which re-checks consent and dates, rate-limits (5 per IP hash per 10 minutes) and inserts. Staff read and update through RLS; only admins delete.
- [x] Contact form on `/contact` as a Server Action (`useActionState`), validated with Zod 4. Fields: name, email, phone, organisation, service, message, consent. Labelled submit button, pending state.
- [x] Consultation form on `/book-consultation`: name, work email, phone, organisation, job title, service, preferred date (from tomorrow, Nairobi time), preferred time slot, meeting mode (video, phone, in person), notes, consent. Saved as `type = 'consultation'`.
- [x] Spam protection: honeypot field, 3-second timing trap (bots get a fake success), per-IP rate limit in the database (salted IP hash, never the raw IP). Cloudflare Turnstile is built in and switches on when its keys are set.
- [x] Emails: team notification (reply-to is the visitor) and visitor confirmation through Resend, sent with `after()` so the visitor isn't kept waiting. Skipped cleanly (lead still saved) until `RESEND_API_KEY` and `LEADS_FROM_EMAIL` are set.
- [x] UTM, source page and referrer captured with every lead.
- [x] Accessibility: errors listed in a focused summary with links to each field, inline messages tied to each field with `aria-describedby`, `aria-invalid`, values kept after an error, success message announced.
- [x] Consent checkbox linking to the privacy policy (Data Protection Act 2019).
- [x] Every "Book a free consultation" button points to `/book-consultation`.
- [x] Tested end to end against the real database: validation messages, valid contact and consultation submissions stored with UTM and page, honeypot dropped, public key cannot read or insert directly, rate limit and consent enforced. Test rows deleted.
- [ ] **Owner:** set up Resend: create an account, verify the `ilkerinconsulting.com` domain (DNS records), then add `RESEND_API_KEY`, `LEADS_FROM_EMAIL` (e.g. `Ilkerin Consulting <website@ilkerinconsulting.com>`) and `LEADS_NOTIFY_EMAIL` in Vercel.
- [ ] Optional, owner: Cloudflare Turnstile keys (`NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`) and `LEADS_IP_SALT` in Vercel.
- [ ] Optional (moved to M10): newsletter signup with double opt-in.

**Done when:** a test submission from the preview site appears in Supabase and both emails arrive.

## M5: Insights (blog) and case studies on Supabase ✅
- [x] Migration `20261203000000_content.sql` (applied): `categories`, `posts` (draft/published, SEO fields, author = team member), `post_categories` (a post can sit in several categories), `case_studies`, `testimonials`, `clients`. RLS: the public reads only published rows whose publish date has passed; staff manage everything.
- [x] Public `media` storage bucket (5 MB limit, images only); only staff can upload, change or delete.
- [x] Testimonials and the 20 client logos moved into the database (seeded), so they can be edited in the dashboard. The site falls back to the copies in code if the database is unreachable.
- [x] WordPress import (`scripts/import-wordpress.mjs`, re-runnable): 3 articles with featured images converted to WebP in Storage. Fixed during import: the `financila` slug typo, "ILKERIN" changed to "Ilkerin Consulting", the data-governance article re-filed under Technology and Data, and fake headings and lists (bold paragraphs, one-item lists, "•" lines) turned into real H2/H3/H4 headings and lists.
- [x] `/insights`: featured latest article plus grid, category filter chips. `/insights/category/[slug]` for each category. `/insights/[slug]`: header with categories, date, reading time and author (placeholder team members are never shown as authors), cover image, sanitised body, share links (LinkedIn, X, WhatsApp, email; no tracking scripts), related articles, CTA.
- [x] Article JSON-LD and Open Graph tags; canonical URLs.
- [x] All article and category pages prerendered with `generateStaticParams`; data cached with tags (`posts`, `post:<slug>`, `categories`, `testimonials`, `clients`) so the dashboard can refresh pages instantly on save (wired up in M6). Hourly refresh as a fallback.
- [x] Article HTML sanitised on render (allow-list of tags; external links open in a new tab with `noopener`).
- [x] Old WordPress URLs redirect permanently (moved up from M8): dated post URLs, the misspelt pricing slug, `/blog`, `/category/*`, `/about-us`, `/our-capabilities`, `/contacts`, `/contact-us`, `/portfolio/*`, and the demo/shop pages.
- [x] Checked in Chrome at 390px and 1440px: all Insights pages 200 with one H1, valid Article JSON-LD, no horizontal scroll, no broken images, no failed requests; every old URL lands on the right new page.
- [ ] Pagination: not needed yet (3 articles); add when there are more than about 12.
- [ ] Case study pages: tables are ready; `/case-studies` pages will be added once there is real content (M10).
- [x] "Publishing a new post makes it visible within seconds": tested in M6. A post published from the dashboard was live on `/insights/<slug>` about 2 seconds later, and gone again straight after unpublishing.

**Done when:** the 3 existing posts render from Supabase, and publishing a new post makes it visible within seconds.

## M6: Admin dashboard (email + password login) 🟡 (merged)
**Login and security**
- [x] `/admin/login` in the Ilkerin branding: email and password. Sign-in runs in the browser so Supabase's per-IP login rate limit applies to each visitor (a server-side sign-in would make every attempt come from Vercel's IP). Only active staff profiles get in.
- [x] Forgot password: `/admin/forgot-password` → one-time link → `/admin/auth/confirm` → `/admin/set-password`. Same answer whether or not the email exists; at most one email per account per minute. Change password on `/admin/account` (asks for the current password first).
- [x] One-time links (invites and resets) open a confirm page with a button, so email security scanners that open links automatically can't use them up. Links are created on our server and sent through Resend; until Resend is set up, the Users page shows the link to copy instead.
- [x] Invite-only: admins invite people from **Users**; `scripts/create-admin.mjs` creates the first admin. Owner still needs to turn off "Allow new users to sign up" in Supabase.
- [x] `/admin/*` protected twice: `proxy.ts` refreshes the session and redirects to login; every page and every Server Action checks the user's profile (`requireStaff` / `requireAdmin`). RLS in the database is the third layer.
- [x] Passwords: minimum 10 characters in our forms; Supabase's weak and leaked-password errors are shown in plain words. Owner to set the same minimum (and leaked-password protection, if the plan has it) in Supabase.
- [x] Admin pages: `noindex, nofollow` meta tag and `X-Robots-Tag` header; not linked from the public site (sitemap comes in M7 and will leave them out).
- [ ] Optional: two-factor login (Supabase MFA, TOTP). Not built; can be added later.

**Dashboard sections**
- [x] **Overview:** new leads, consultations waiting for a reply, leads this week and month, published and draft articles, latest enquiries, recent changes.
- [x] **Leads:** search (name, email, company, phone), filters (type, status incl. "open", service, date range), pages of 50; detail view with reply-by-email and call buttons; status, assignee and internal notes; CSV export of the current filter (Excel-friendly, protected against formula injection). Admins can delete.
- [x] **Insights:** list with Published / Draft / Scheduled; editor with title, auto-filled web address, summary, rich-text article (headings, lists, links, quotes, images), categories, author (placeholders excluded), cover image upload with required description, publish date (future = scheduled), SEO title and description with counters; Save draft, Publish, Update live, Unpublish, Preview, Delete. HTML is sanitised on save and on display.
- [x] **Team, Testimonials, Client logos, Case studies:** add, edit, reorder (up/down), show or hide, delete; photo and logo upload (large photos are resized in the browser). Team placeholders are flagged until replaced.
- [x] **Site settings (admins):** phones, emails, address, Google Maps link, company name, tagline, home page headline and sub-headline, social links (now shown in the footer).
- [x] **Users (admins):** invite with role (Editor or Admin), change role, deactivate (also blocks sign-in in Supabase Auth), resend invite or send a reset link. You can't change your own role, and the database refuses to remove the last active admin.
- [x] **Activity log:** written by database triggers on every content, lead, settings and user change (who, what, which fields, when).
- [x] Saving refreshes the affected public pages straight away (`updateTag`), no redeploy.
- [x] Works on a phone: collapsible menu, card layout for leads, checked at 390px with no sideways scrolling.

**Fixed along the way**
- Saving site settings expired the cached header and footer, and the article, category and service pages then failed to regenerate (500). Fixed with `instant = false` on those three dynamic routes; checked that every public page still returns 200 after saves.
- React reset form fields after a failed save, wiping what was typed; dashboard forms now keep their values.
- Deleting a user who had saved settings failed (foreign key); migration `20261205000000` fixes it.

**Tested** (end-to-end in Chrome against a production build, 36 checks, all passing): login and redirects, wrong password, lead search/update/CSV, publish → live in ~2 s → unpublish → gone, image upload, team edit and reorder, settings validation and footer update, invite → accept → set password, link reuse refused, editor kept out of admin pages, mobile menu, deactivation signs the user out, forgot password, change password, activity log, sign out. All test data removed afterwards.

**Owner to do:** set `SUPABASE_SECRET_KEY` in Vercel (if the integration didn't add `SUPABASE_SERVICE_ROLE_KEY`); Supabase Auth settings in the README; run `scripts/create-admin.mjs` for the first admin; Resend (also needed for invite and reset emails).

**Done when:** a non-technical staff member can log in with email and password, publish a post, update the team page and handle a consultation request without developer help.

## M7: SEO, performance and accessibility 🟡 (merged)
- [x] Every page has its own title and description (normal case, no ALL CAPS), a canonical URL, and Open Graph and Twitter tags that match. Home title shortened to 61 characters; service descriptions trimmed to fit search results.
- [x] `sitemap.xml` (all public pages, services, categories and articles, generated from the database) and `robots.txt` (blocks `/admin` and `/styleguide`; preview deployments block everything).
- [x] Structured data: `ProfessionalService` on every page (Nairobi address, geo, phone, email, services, social profiles from settings), `BreadcrumbList` on inner pages, `Article` on articles. All parse as valid JSON-LD.
- [x] Share image generated with `next/og` in the brand colours and Poppins (`/opengraph-image`, built once at build time). Articles use their cover image instead.
- [x] Headings: exactly one H1 per page and no skipped levels. Article bodies are normalised when displayed (e.g. an H4 straight after an H2 becomes an H3), which fixed the two imported WordPress articles and protects future posts.
- [x] WCAG 2.1 AA: axe-core (WCAG 2.0/2.1 A and AA plus best practices) reports **0 violations** on all 18 public pages at 1366px and 390px. No images without alt text, no sideways scrolling.
- [x] Security headers on every response: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, HSTS; `X-Powered-By` removed. (A Content Security Policy is left for later; the Maps embed and Turnstile need careful allow-listing.)
- [x] Performance fixes: the article cover and featured card load eagerly with high priority (they were lazy-loaded, which delayed LCP); header and footer logos no longer download at 2048px; deprecated `priority` props replaced.
- [x] Vercel Web Analytics and Speed Insights added to the public site only (cookieless; already covered by the privacy policy). **Owner:** turn both on in the Vercel project (Analytics tab, Speed Insights tab).
- [ ] Lighthouse 95+ on mobile for all four categories. Current results (Lighthouse 13.6, mobile):
  - **Accessibility 100 and SEO 100** on every page tested.
  - **Best Practices 100** on Vercel (96 locally only because the analytics scripts exist only on Vercel).
  - **Performance** varies a lot with the test machine: 86–97 on the live (M6) site, 72–94 locally. The remaining cost is React and Next.js start-up work (Total Blocking Time); the public site ships about 190 KB of JavaScript and only one interactive component on most pages. To be re-checked on PageSpeed Insights once this is deployed; if any page is still under 95 we decide whether it's worth deeper work.

**Done when:** Lighthouse and accessibility checks pass on the preview build.

## M8: Content migration, redirects and QA 🟡 (merged)
- [x] Export the 3 posts and their images from the WP REST API into Supabase. Fix the `financila` slug typo and refile the data-compliance post under the right category. (Done in M5.)
- [x] Re-checked the figures and legal references in the 3 articles (December 2026). Corrected in migration `20261206000000_article_corrections.sql` (applied; it only changes an article that hasn't been edited since import):
  - *Navigating Taxes for Digital Credit Providers:* excise duty on mobile money and other money transfer fees is **15%** (12% before the Finance Act, 2023) and applies to the fee, not the amount sent; the 20% excise on digital lenders applies to their **fees, not interest** (the article said interest was included).
  - *Data Compliance and Governance:* a Data Protection Officer is **optional** under section 24 of the Data Protection Act (the article said "must appoint"), though the ODPC asks for DPO details at registration; added registration with the ODPC; the Act's full name is the *Kenya* Information and Communications Act; cybercrime offences sit in the Computer Misuse and Cybercrimes Act, 2018.
  - Still correct: corporate tax 30%, VAT 16%, withholding tax 15% on interest paid to non-residents. *Pricing for Digital Financial Products* has no figures to check.
  - Also repaired the data article's heading outline (stray "Overview"/"Key Provisions" H2s inside each Act) and the H4s under "How Ilkerin Consulting Can Help".
  - **Owner:** please read both corrected articles and confirm the wording (they can be edited in the dashboard). Tax rules change with each Finance Act, so re-check these each July.
- [x] Permanent redirect map (done in M5, in `next.config.ts`; completed in M8). Old URLs with a trailing slash take two permanent hops (Next.js removes the slash, then the redirect applies). Kept on purpose: search engines follow both, and a single hop would need the proxy on every public page, which would stop them being served statically.
  - `/about-us/` → `/about`
  - `/our-capabilities/` → `/services`
  - `/contacts/`, `/contact-us` → `/contact`
  - `/blog/` → `/insights`
  - `/2024/08/02/navigating-taxes-for-digital-credit-providers/` → `/insights/navigating-taxes-for-digital-credit-providers`
  - `/2024/08/02/data-compliance-and-governance/` → `/insights/data-compliance-and-governance`
  - `/2024/06/23/pricing-for-digital-financila-products/` → `/insights/pricing-for-digital-financial-products`
  - `/category/:slug/` → `/insights/category/:slug`
  - `/portfolio/:slug/` → `/case-studies` (or `/services/corporate-finance`)
  - `/sample-page/`, `/corporate-3-*`, `/shop/`, `/cart/`, `/checkout/`, `/my-account/`, `/home` → `/`
  - Added in M8 (found in the WordPress sitemap): `/wpt-testimonial/*` → `/` (testimonials are on the home page), `/author/*` → `/about`, `/feed/`, `/comments/feed/` and `/category/*/feed/` → `/feed.xml`
- [x] New RSS feed at `/feed.xml` (replaces the WordPress feed; linked from every page's `<head>` so feed readers find it).
- [x] Every URL in the WordPress sitemap (23) plus the feeds, `/contact-us` and `/home` (28 in all) checked against a production build: all end on the right page with a 200, through permanent redirects only.
- [x] Link checker: crawled every page from the home page and the sitemap (22 pages, 70 unique links and assets, including the 11 external links): **0 broken**.
- [x] Cross-browser and device testing with Playwright on Chrome 158, Edge 158, Firefox 142 and WebKit 26 (Safari's engine), each at 1366px and 390px: all 17 public pages load with no script errors, failed requests, broken images or sideways scrolling; the phone menu opens, navigates and closes in all four.
- [x] Forms tested from start to finish: validation (error summary focused, fields marked invalid, typed values kept) in every browser; real contact and consultation submissions from Firefox and WebKit, and a consultation from Chrome on a phone, all saved. Test leads deleted afterwards.
- [x] SEO and accessibility audit from M7 re-run after the changes: still 0 issues on all 18 pages.
- [ ] Stakeholders approve the copy, including the corrected articles, the draft service copy from M3 and a legal read of the privacy policy. Team placeholders to be replaced with real people and photos (dashboard → Team).

**Done when:** every old URL resolves (directly or through a redirect) and the stakeholders have signed off.

## M9: Launch (DNS cutover) and decommission WP 🟡
Step-by-step guide: [docs/launch.md](docs/launch.md). Checks: `npm run check:launch` (live domain) or `npm run check:launch -- <vercel url>` (dry run).

**Found while preparing (December 2026):** email for `@ilkerinconsulting.com` is hosted on the same Truehost cPanel server as WordPress (`102.212.246.83`), and DNS points email at the website's address. The MX record is the bare domain, `mail` is an alias of it, and SPF authorises `+a +mx`. Moving the website first would lose incoming email, and the strict DMARC policy would send the firm's outgoing email to spam. These must be fixed before cutover. No DKIM key is published either.

- [x] Current DNS recorded: nameservers `ns1.cloudoon.com` (Truehost), A `102.212.246.83`, `www` CNAME to the bare domain, TTL 14400, SPF, DMARC `p=quarantine; aspf=s`. Wildcard certificate on the cPanel server (valid to Feb 2027).
- [x] Launch check script: email DNS, Vercel serving, canonical domain, www and http redirects, robots, sitemap, feed, admin noindex, and old WordPress URLs. Dry run on the Vercel production deployment: **all website checks pass** (`NEXT_PUBLIC_SITE_URL` is already set correctly).
- [x] HSTS no longer includes subdomains, so `webmail`, `cpanel` and future subdomains are never forced onto HTTPS by the website.
- [ ] **Owner, 1–2 days before:** WordPress full backup; in cPanel Zone Editor: `mail` → A `102.212.246.83`, MX → `mail.ilkerinconsulting.com`, SPF → `v=spf1 ip4:102.212.246.83 +mx include:_spf.truehostcloud.com ~all`, TTL 300 on `@` and `www`; enable DKIM; mail apps on `mail.ilkerinconsulting.com`; test email both ways.
- [ ] **Owner, before launch:** Vercel production env vars (secret key, Resend), Supabase Auth settings and URLs, first admin (created on the Vercel address), copy sign-off (M8).
- [ ] **Launch day:** add both domains in Vercel (`www` → 308 to the bare domain), change only the `@` A and `www` records, run `npm run check:launch` until it passes, then test forms, admin login and password reset, and email.
- [ ] Submit the sitemap in Google Search Console and Bing Webmaster Tools; update the website link on the Google Business Profile.
- [ ] Turn on Vercel Analytics and Speed Insights; re-check Lighthouse on PageSpeed Insights (from M7).
- [ ] Watch 404s, errors and form submissions for 14 days; then raise TTLs back to 14400.
- [ ] Decommission WordPress: keep the backup in two places and delete the WordPress files and database. **Keep the Truehost plan for email** (or move email to another provider as a separate project); don't cancel it while it hosts the mailboxes.

**Done when:** the production domain serves the Next.js site, email still works and nothing regresses for 14 days.

## M9b: Match the original site structure 🟡
Requested by the owner on 2 December 2026: the menu and pages should be the original site's, with all the original content and photos.

- [x] Menu: **Home, Our Capabilities, About Us (→ Our Team), Blog, Contact Us**, the same as the WordPress site plus Our Team. The "Book a free consultation" button stays in the header.
- [x] Pages are back at their **original addresses**: `/our-capabilities`, `/about-us`, `/blog` (articles at `/blog/<slug>`, categories at `/blog/category/<slug>`) and `/contacts`. Our Team is `/about-us/our-team`. Old WordPress links to these pages now load directly, with no redirect.
- [x] Copy taken word for word from the original pages (only the brand name is normalised to "Ilkerin Consulting"):
  - **Home:** hero with "Explore our Solutions"; "Ilkerin Consulting, Your trusted navigator in the ever-changing financial landscape" with "View Services"; "Driving Excellence in the Digital Financial Services sector." with the four capabilities; "Industries We Serve"; "Get Started with a Free Consultation Today"; the clients; "What our clients say".
  - **Our Capabilities:** the four capabilities, each with its original description and list.
  - **About Us:** "Our mission is clear", the mission and "Our Values".
  - **Contact Us:** the original form heading, Call Us, Email Us, Visit Us and Get Directions.
  - **Footer:** the original about text, Quick Links and Recent Posts.
- [x] Original photos restored, converted to WebP (11 images, 11–157 KB each): the home hero, the calculator photo, the four industry photos, and the page-header photos for Our Capabilities, About Us (also used on Our Team), Blog and Contact Us, plus the About Us mission image.
- [x] Copy that had been drafted for the new site, not taken from the original, is removed:
  - service summaries;
  - one-line value descriptions and industry taglines;
  - the "Our approach" section;
  - the extra "Conflict Resolution and Mediation" list item;
  - the Industries page and the four separate service pages;
  - page introductions;
  - the "Free consultation" box on Contact Us.
- [x] Kept, because the site needs them: `/book-consultation` (the booking form), `/privacy` (the forms link to it), the map on Contact Us, and the clients and testimonials managed from the dashboard.
- [x] Addresses used by earlier previews redirect permanently: `/about`, `/team`, `/services` and `/services/<slug>` (to the matching section of Our Capabilities), `/industries`, `/insights/*` and `/contact`. Sitemap, RSS feed, dashboard "View on site" links and the launch check script updated.
- [x] Checked on a production build:
  - **Links:** 0 broken.
  - **Old WordPress addresses:** all 28 land on the right page.
  - **SEO and accessibility audit:** 0 issues on all 13 pages at 1366px and 390px.
- [ ] **Owner:** review the pages on the preview.
- [x] Header (owner request): dark contact bar removed. The header sits transparently over each page's hero photo (white logo and links) and turns solid white once you scroll or open the phone menu. Pages without a hero photo (articles, booking, privacy) keep the solid header. Done in CSS (`:has()`), so there is no flash on load. Phone and email remain in the footer, on Contact Us and in the phone menu.
- [x] Animation mock at `/preview/animated-home` (not linked, not indexed). **The hero is the owner's coin video, played by scroll.**
  - The 10-second clip (`coin-plain-gold-orange-bars.mp4`) is turned into 154 WebP frames: 2.0 MB at 1200×900 for large screens, 1.4 MB at 800×600 for phones (`public/video/coin`). A canvas draws the frame that matches the scroll position, which stays smooth on phones, where seeking inside a video file stutters. The audio is dropped.
  - **Each scroll reveals one step.** The coin moves to its next obstacle and one piece of the home page's own copy appears beside it:
    1. Start: the hero heading and buttons.
    2. Spikes: "Ilkerin Consulting, Your trusted navigator…".
    3. Pendulums: Tax and Compliance.
    4. Blade: Technology & Data.
    5. Orange gates: Corporate Finance Advisory.
    6. Glass panels: People Development.
    7. Big coin: "Get Started with a Free Consultation Today".
  - **Layout:** the video fills the whole hero as a background, covered by an Ilkerin charcoal (#23282b) layer that is lighter on computers, with a deeper shade behind the text on the left. The text sits on top.
  - When scrolling stops inside the hero, the page eases on to the next step in that direction. After the last step it scrolls normally, and scrolling up steps back. Dots show the current step. The header stays transparent throughout.
  - The rest of the page follows: the industries, the scrolling client-logo strip and the testimonials.
  - **Fallbacks:** with reduced motion or without JavaScript, one still frame shows with all seven pieces of content in order, and only 2 images load. Axe: 0 violations at desktop and phone width. The earlier handshake scene and drawn shilling story were replaced.
- [x] **Home page hero: "One Object, Six Forms"** (the owner's video, chosen after trying both mocks; the coin mock stays at `/preview/animated-home`). One object changes form for each capability and the forms come together as the business.
  - **Original resolution and quality:** every frame of the 16-second video at its original 1280×720 and 30 frames per second, 480 WebP frames at quality 90 (6.2 MB, `public/video/morph`). They measure as practically identical to the source video (SSIM 0.998, PSNR 47.8 dB). Every screen, phones included, gets the full-size frames. The opening (a point of light drawing the ring, 0–1.2 s) plays once when the page opens.
  - Frames load coarse to fine, so any scroll position has a nearby frame early; with Data Saver on, only every 4th frame loads.
  - **The seven steps:** ring (hero heading) → compass (navigator) → seal on a document (Tax and Compliance) → data dashboard (Technology & Data) → rising bars (Corporate Finance) → bars become people (People Development) → the headquarters (free consultation). Each form is complete exactly where the scroll settles.
  - It replaces the old hero, "trusted navigator" and services sections, whose copy it shows step by step. Industries, the consultation band, clients and testimonials follow in their original order.
  - **Text is never over the video.** On laptops and larger screens in landscape, the text has the left column and the video the right. On phones and tablets the video sits above the text. On short landscape phones the video is left out so the text keeps the screen.
  - **Checked:** all 7 steps at 19 screen sizes (320×568 to 2560×1440), in Chrome, plus phone, landscape phone and laptop in Safari's engine (WebKit) and Firefox. Every heading, paragraph, button and link is on screen, below the header, clear of the video and clickable. The page h1 stays in place for screen readers and search engines whichever step shows.
- [x] **Zoom in on scroll, site-wide** (`components/motion/scroll-zoom.tsx`): every content block below the fold (headings, paragraphs, cards, images, forms, buttons) grows in from 92% as it scrolls into view, one after another. Anything on the first screen is never hidden, and nothing is hidden without JavaScript. With reduced motion it only fades. Tested on 9 pages at phone and desktop size in Chrome, WebKit and Firefox: every block ends fully visible, no sideways scrolling, axe 0 violations.
- [x] **Our Capabilities page, one capability per scroll** (`components/motion/capabilities-scene.tsx`): the page holds still and each scroll brings in the next capability, its service items zooming in one by one. Tabs at the top show which capability you're on and jump to any of them. Links such as `/our-capabilities#tax-compliance` (from the home page) land on that capability.
  - Every word stays readable: if one capability can't fit the screen (phones held sideways), the page becomes a normal scrolling page automatically, with everything shown. Same with reduced motion or without JavaScript.
  - Phones get a compact layout (plain rows instead of boxed items), so all portrait phones from 320×568 up get the scroll effect.
  - Scrolling settles on each capability in Chrome, Safari's engine (WebKit) and Firefox. Safari doesn't always fire the "scroll ended" event, so settling also happens after a short still moment, never while a finger is on the screen. The home hero gets the same fix.
  - **Checked:** 22 screen sizes in Chrome (every capability's title, text and items fully on screen at its step, or the full page where it falls back), plus phone, landscape phone and laptop in WebKit and Firefox; wheel stepping, tab clicks and `#` links in all three; axe 0 violations.
- [x] **Contact details:** +254 722 311 578 and Laban Molonko's email removed at the owner's request. +254 181 625 428 is now the main number (footer, call band, booking page, search data). Applied to the live settings (migration `20261207000000`); the contact form's messages and the confirmation email now take the main number from the settings.
- [ ] **Owner:** check the new home page on a phone and a computer. For a sharper hero on large screens, a 1080p or 4K export of the same video can be dropped in.

## M10: Post-launch improvements ⬜
- [ ] Regular publishing schedule for Insights.
- [ ] Real case studies (anonymised if needed).
- [ ] Gated downloads (guides and checklists) that capture leads in Supabase.
- [ ] Newsletter sends.
- [ ] CRM sync for leads (for example Zoho CRM) through a Supabase webhook.
- [ ] Optional Swahili version.

---

## Changelog
| Date | Milestone | Note |
|---|---|---|
| 2026-11-30 | M0 | Audited the live WordPress site and wrote the rebuild plan. |
| 2026-11-30 | M0 ✅ | Decisions agreed: brand name "Ilkerin Consulting", keep the site's contact details and branding, our own consultation form, a team page, and an admin dashboard with email and password login. Brand guide taken from the live site (orange #F15A29, charcoal wordmark, Open Sans and Poppins). |
| 2026-11-30 | M1 🟡 | Project scaffolded (Next.js 16.4, Supabase SSR, Tailwind v4), first DB migration and seed, cached site-settings read, CI workflow, README. Build passes locally. Team content will use placeholders. Waiting on GitHub, Vercel and Supabase linking. |
| 2026-11-30 | M1 ✅ | Repo transferred to tuqueconsulting1 (public), Vercel deploying from `main`, Supabase migration and seed applied. Live page reads site settings from Supabase. |
| 2026-12-01 | M2 ✅ | Design system, header, footer and components merged (PR #1). |
| 2026-12-01 | M3 🟡 | All core pages built with copy from the current site, client logos, testimonials and a placeholder team. In review (PR #2). |
| 2026-12-01 | Infra | Supabase moved to a new account and project (`znrvpkyfbjhgxndpymmr`, eu-west-1); migrations and seed re-applied; Vercel reconnected. |
| 2026-12-01 | M3 ✅ | PR #2 merged. |
| 2026-12-01 | M4 🟡 | Contact and consultation forms saving to Supabase with spam protection and emails (pending Resend setup). In review (PR #3). |
| 2026-12-01 | M4 merged | PR #3 merged. Done once Resend is set up and a test email arrives. |
| 2026-12-01 | M5 🟡 | Insights on Supabase: 3 WordPress articles imported and cleaned, category pages, article pages with JSON-LD and share links; testimonials and client logos moved to the database; old URLs redirected. In review (PR #4). |
| 2026-12-01 | M5 ✅ | PR #4 merged. Publish-to-live tested in M6 (about 2 seconds). |
| 2026-12-01 | M6 🟡 | Admin dashboard: invite-only email and password login, leads inbox with CSV export, article editor with scheduling and preview, team/testimonials/logos/case studies, site settings, users and roles, activity log. Fixed a 500 on dynamic pages after cache refreshes. In review (PR #5). |
| 2026-12-01 | M6 merged | PR #5 merged. Usable once the owner creates the first admin and applies the Supabase Auth settings. |
| 2026-12-01 | M7 🟡 | SEO and accessibility: per-page metadata and share tags, sitemap and robots, structured data, generated share image, heading fixes, 0 axe violations on all pages, security headers, faster article images, Vercel Analytics and Speed Insights. In review (PR #6). |
| 2026-12-01 | M7 merged | PR #6 merged. Lighthouse Performance to be re-checked on PageSpeed Insights once deployed. |
| 2026-12-01 | M8 🟡 | Article facts re-checked and corrected (excise rates, DPO rule, Act names), all WordPress URLs and feeds redirected, RSS feed added, 0 broken links, tested in Chrome, Edge, Firefox and WebKit with real form submissions. Waiting on owner sign-off of the copy. In review (PR #7). |
| 2026-12-01 | M8 merged | PR #7 merged. Copy sign-off by the owner still pending. |
| 2026-12-01 | M9 🟡 | Launch runbook and check script. Found that email is hosted on the WordPress server, so MX, `mail` and SPF must change before cutover. HSTS limited to the main domain. In review (PR #8). |
| 2026-12-02 | M9 merged | PR #8 merged. DNS steps are with the owner. |
| 2026-12-02 | M9b 🟡 | Site restructured to match the original: menu Home / Our Capabilities / About Us → Our Team / Blog / Contact Us, original addresses, original copy and photos; drafted copy removed. In review (PR #9). |
| 2026-12-02 | M9b | Second animation mock (`/preview/morph-home`) with the owner's "One Object, Six Forms" video: one object morphs through the four capabilities into the business. Text and buttons tested visible and clickable at 19 screen sizes in Chrome, plus Safari's engine (WebKit) and Firefox. |
| 2026-12-02 | M9b | Morph hero on the real home page at the video's original resolution, frame rate and quality; zoom in on scroll across the site; +254 722 311 578 and Laban Molonko's email removed (+254 181 625 428 is now the main number). |
| 2026-12-07 | M9b | Our Capabilities page: the four capabilities now come in one per scroll in a pinned panel, items zooming in, with tabs and working `#` links; falls back to a normal page where a capability can't fit. Scroll settling made reliable in Safari. |
