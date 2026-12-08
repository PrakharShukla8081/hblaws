# Copilot task pack: H&B Legal website

## How to use this pack

1. Copy `.github/copilot-instructions.md` into the project (same path). Copilot reads it automatically. Commit it.
2. Copy `check-scope.ps1` into the project root. Do not commit it if you do not want it in the repo.
3. For EACH task below:
   1. `git checkout -b copilot/<task-name>` (clean working tree first: `git status` must be empty).
   2. Open Copilot Chat in **Agent mode**, paste the **Scope-lock banner** (next section), then paste the task prompt.
   3. When Copilot finishes, run the scope check with that task's allowed list. Undo anything flagged UNEXPECTED.
   4. Run `npx tsc --noEmit` and `npm run build`, then open the pages in the task's "Check in browser" list.
   5. Only then: `git add .`, `git commit`, merge to `main`, push. Vercel deploys automatically.
4. One task per branch and per chat. Do not combine tasks.
5. Do the tasks in the order T1, T2, T3 ... T8. T9 is optional.

## Scope-lock banner (paste FIRST in every Copilot chat)

~~~text
SCOPE LOCK. Read .github/copilot-instructions.md first and follow it strictly.
- Change ONLY the files listed under "Files you may touch" in my task. Creating the new files named in the task is allowed.
- Do NOT refactor, rename, reformat, restyle, upgrade packages, or "improve" anything else.
- Do NOT invent any legal, firm, attorney, case, client or award information. Use TODO(client) comments for missing facts.
- Do NOT touch the hero section, Header classes (text-primary-foreground/90), or the contact API's honeypot and rate limit.
- If you think anything else should change, do not change it. List it under "Suggestions (not applied)".
- When finished run `npx tsc --noEmit` and `npm run build`, and reply with the exact list of files you changed and the command results.
~~~

---

## T1: Search-engine verification tags (small)

Allowed list for check-scope: `"lib/site.ts","app/layout.tsx",".env.example","HANDOVER.md"`

~~~text
Task T1: add optional Google and Bing site-verification meta tags.

Context: the site is deployed on a Vercel URL. We will verify it in Google Search Console and Bing Webmaster Tools using meta tags that come from environment variables.

Files you may touch: lib/site.ts, app/layout.tsx, .env.example, HANDOVER.md

Requirements:
1. First check that lib/site.ts already exports `allowIndexing`. If it does not, STOP and tell me (do not create it).
2. In lib/site.ts export two constants read from environment variables:
   - googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
   - bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
3. In app/layout.tsx add to the existing `metadata` object a `verification` field ONLY when at least one of the values is set:
   verification: { google: googleVerification, other: bingVerification ? { 'msvalidate.01': bingVerification } : undefined }
   When neither variable is set, no verification tags must be rendered.
4. Add both variable names (empty) with a one-line comment each to .env.example, and add them to the environment-variables table in HANDOVER.md.
5. Do not change robots, indexing, canonical, schema or anything else.

Acceptance: `npm run build` passes; with the variables unset the page HTML has no verification meta tags; with NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=abc the HTML contains <meta name="google-site-verification" content="abc">.
~~~

Check in browser: view page source on `/` with and without the variable.

---

## T2: One page per practice area

Allowed list: `"lib/data.ts","lib/practice-details.ts","app/practice-areas/*","app/sitemap.ts"`

~~~text
Task T2: create a detail page for each of the 17 practice areas.

Files you may touch: lib/data.ts (ONLY the PracticeArea type and adding a slug to each entry), lib/practice-details.ts (new), app/practice-areas/page.tsx, app/practice-areas/[slug]/page.tsx (new), app/sitemap.ts

Requirements:
1. In lib/data.ts add `slug: string` to the PracticeArea type and a kebab-case slug to each of the 17 entries in `practiceAreas` (for example 'Family Law' becomes 'family-law', 'Oppression & Mismanagement' becomes 'oppression-and-mismanagement'). Change nothing else in lib/data.ts. Do not retype the file; edit those lines in place so special characters are preserved.
2. Create lib/practice-details.ts exporting `practiceDetails: Record<string, { summary: string }>` keyed by slug, one entry per practice area.
   - File must start with: // DRAFT: client must review and approve this text before launch
   - Each summary is 2 neutral sentences explaining in plain English what that area of law generally covers. No claims about the firm, no results, no numbers, no "expert", no guarantees, no promotional language.
   - If you are unsure about a legal statement, keep it more general rather than more specific.
3. Create app/practice-areas/[slug]/page.tsx (server component):
   - Check the next version in package.json and handle `params` accordingly (sync object for Next 13, awaited Promise for Next 15). Add generateStaticParams, and generateMetadata with title `${area.title} \u2014 Practice Areas | ${siteName}`, description = the summary, and alternates.canonical = `/practice-areas/${slug}`. Call notFound() for unknown slugs.
   - Layout: <PageHero title={area.title} subtitle="Practice Areas" />, then a section with the summary, a "Book a Consultation" button linking to /contact and a "Meet Our Attorneys" button linking to /attorneys, then an "Other Practice Areas" grid of 6 other areas, each linking to its page.
   - JSON-LD: render <JsonLd data={breadcrumbSchema([...])} /> with Home, Practice Areas, and the area (reuse the helpers in lib/schema.ts, do not edit lib/schema.ts).
   - Use the same styles as app/sectors/[slug]/page.tsx (use it as the model).
4. In app/practice-areas/page.tsx make each tile in the "Areas of Expertise" grid a link to /practice-areas/<slug>, keeping the current look (only wrap in a Link and keep hover styles). Do not change the other sections or the FAQ.
5. In app/sitemap.ts add the 17 new URLs.

Do NOT: add related-attorney lists, FAQs per area, case examples, or any text beyond the summaries.

Acceptance: /practice-areas/family-law (and the other 16) render; unknown slug gives 404; the list page tiles link to detail pages; sitemap.xml lists them; tsc and build pass.
~~~

Check in browser: `/practice-areas`, three different detail pages, `/practice-areas/nonsense` (404), `/sitemap.xml`.

---

## T3: Attorney search on /attorneys

Allowed list: `"app/attorneys/page.tsx","app/attorneys/[[]slug[]]/page.tsx","lib/data.ts"`  (if the bracket pattern fails in check-scope, use `"app/attorneys/*"`)

~~~text
Task T3: add a search box to the Attorneys page.

Files you may touch: app/attorneys/page.tsx, app/attorneys/[slug]/page.tsx, lib/data.ts (ONLY adding an optional field to the Associate type)

Requirements:
1. app/attorneys/page.tsx (already a client component): add a text input above the grid, with a visible label "Search attorneys" (it may be visually styled as a placeholder but must have an accessible label). Filter `associates` live, case-insensitive, by name, title (designation) and bio text. Keep the existing grid, cards and animations.
2. Show a result count in an element with aria-live="polite" (for example "12 attorneys" or "3 of 12 attorneys"), and a friendly empty state ("No attorneys match your search") with a "Clear search" button.
3. Do NOT add sorting by "top", "best" or any ranking. Keep the original order.
4. In lib/data.ts add an OPTIONAL field `linkedin?: string` to the Associate type. Do NOT add any values for it.
5. In app/attorneys/[slug]/page.tsx show a "LinkedIn" outline button (lucide `Linkedin` icon) ONLY if attorney.linkedin is set, opening in a new tab with rel="noopener noreferrer". Nothing changes visually when it is not set.
6. Do not change AssociateCard, the PageHero, or the detail page layout otherwise.

Acceptance: typing "criminal" narrows the cards; clearing restores all 12; keyboard and screen-reader friendly; tsc and build pass.
~~~

Check in browser: `/attorneys` search, empty state, `/attorneys/kanishk` unchanged.

---

## T4: Site-wide search (Ctrl/Cmd + K)

Allowed list: `"components/layout/SiteSearch.tsx","lib/search-index.ts","components/layout/Header.tsx"`

~~~text
Task T4: add a site-wide search dialog.

Files you may touch: components/layout/SiteSearch.tsx (new), lib/search-index.ts (new), components/layout/Header.tsx (ONLY to add the search button)

Requirements:
1. lib/search-index.ts: build a static list of searchable items from the data in lib/data.ts: pages (from navLinks plus /accreditations, /disclaimer, /privacy-policy), attorneys (name, title, link /attorneys/<slug>), sectors (title, link /sectors/<slug>) and practice areas (title; link /practice-areas/<slug> if practice areas have slugs, otherwise /practice-areas). Each item: { label, group, href, keywords }.
2. components/layout/SiteSearch.tsx (client): use the existing shadcn Command components in components/ui/command.tsx (CommandDialog, CommandInput, CommandList, CommandGroup, CommandItem, CommandEmpty). Group results by type. Selecting a result navigates with next/navigation `router.push` and closes the dialog. Open with a header button AND with Ctrl+K / Cmd+K (preventDefault, clean up the listener). Close on route change.
3. components/layout/Header.tsx: add ONE icon button (lucide `Search`, aria-label="Search the site") to the desktop header, next to the existing "Free Consultation" button, and one in the mobile bar if there is room. Do NOT change any existing classes. The nav link classes use text-primary-foreground/90, keep that exactly. The button must be readable on the dark header in every theme (use text-primary-foreground).
4. No analytics, no network calls, no new packages (cmdk is already installed).

Acceptance: Ctrl/Cmd+K opens the dialog; typing "bank" shows the Banking sector; Enter opens it; Escape closes; works with keyboard only and on mobile; the header looks the same otherwise; tsc and build pass.
~~~

Check in browser: header on desktop and mobile in at least 2 themes, the dialog, tab order.

---

## T5: 404, error page, visible breadcrumbs

Allowed list: `"app/not-found.tsx","app/error.tsx","components/shared/Breadcrumbs.tsx","app/attorneys/*","app/sectors/*","app/practice-areas/*"`

~~~text
Task T5: branded 404 and error pages, and visible breadcrumbs on detail pages.

Files you may touch: app/not-found.tsx (new), app/error.tsx (new), components/shared/Breadcrumbs.tsx (new), app/attorneys/[slug]/page.tsx, app/sectors/[slug]/page.tsx, app/practice-areas/[slug]/page.tsx (only if it exists)

Requirements:
1. app/not-found.tsx: a server component using <PageHero title="Page not found" subtitle="..." /> and a section with a short neutral message and buttons "Go to Home" (/) and "Contact Us" (/contact). No jokes, no promotional text.
2. app/error.tsx: 'use client' error boundary with props { error, reset }, a short neutral message, a "Try again" button calling reset(), and a link to /contact. Do not log or send the error anywhere.
3. components/shared/Breadcrumbs.tsx: props { items: { label: string; href?: string }[] }. Use the existing shadcn breadcrumb components in components/ui/breadcrumb.tsx. Last item is the current page (aria-current="page", not a link).
4. In the three [slug] detail pages render <Breadcrumbs /> inside the existing back-link area (above the content, under the PageHero), for example Home / Attorneys / Name. Do not remove the existing "All Attorneys" style back links. Do not touch the JSON-LD.

Acceptance: /nonsense shows the branded 404; breadcrumbs appear on attorney, sector (and practice-area) detail pages; keyboard focus visible; tsc and build pass.
~~~

Check in browser: `/nonsense`, `/attorneys/kanishk`, `/sectors/insurance`.

---

## T6: Contact page upgrades (appointment preference, click-to-load map)

Allowed list: `"components/shared/ContactForm.tsx","app/api/contact/route.ts","app/contact/page.tsx","app/privacy-policy/page.tsx"`

~~~text
Task T6: appointment preferences in the form and a privacy-friendly map.

Files you may touch: components/shared/ContactForm.tsx, app/api/contact/route.ts, app/contact/page.tsx, app/privacy-policy/page.tsx (ONE sentence only)

Requirements:
1. ContactForm.tsx: add two OPTIONAL fields below Subject: "Preferred date" (input type=date, min = today) and "Preferred mode" (a native <select> styled like the Input component: Office visit, Phone call, Video call). Keep every existing field, label, validation message, the honeypot and the toast behaviour exactly as they are. Send the two new values in the JSON body.
2. app/api/contact/route.ts: accept the two optional fields, validate them server-side (date must match YYYY-MM-DD and not be in the past; mode must be one of the three values; otherwise return 400 with an errors object like the existing fields), and add them to BOTH the plain-text and the HTML email (use escapeHtml for HTML). Keep the honeypot, rate limit, error handling and response shapes unchanged.
3. app/contact/page.tsx: under each office card add a "Show map" button. Only after the visitor clicks it, render an <iframe> (title="Map of <office label>", loading="lazy", referrerPolicy="no-referrer-when-downgrade") with src `https://www.google.com/maps?q=${encodeURIComponent(office.mapQuery)}&output=embed`. Before the click NO third-party request may happen. Keep the existing "Get Directions" link.
4. app/privacy-policy/page.tsx: add one sentence in the "Links to other websites" section: "If you choose to load a map on the contact page, your browser connects to Google to display it." Change nothing else on that page.

Acceptance: submitting with and without the new fields works; invalid date or mode gives an error; email text includes the new fields; the Network tab shows no Google request until "Show map" is clicked; tsc and build pass.
~~~

Check in browser: `/contact` (form with and without new fields, map button), Network tab.

---

## T7: Insights (legal updates) scaffold

Allowed list: `"lib/insights.ts","app/insights/*","lib/schema.ts","app/sitemap.ts","lib/data.ts"`

~~~text
Task T7: add an Insights section for educational legal articles. Ship the scaffold with NO published articles.

Files you may touch: lib/insights.ts (new), app/insights/page.tsx (new), app/insights/layout.tsx (new), app/insights/[slug]/page.tsx (new), lib/schema.ts (add one function), app/sitemap.ts, lib/data.ts (ONLY the navLinks array)

Requirements:
1. lib/insights.ts: export type Insight = { slug: string; title: string; date: string /* YYYY-MM-DD */; category: string; excerpt: string; published: boolean; body: ({ type: 'h2' | 'p'; text: string } | { type: 'ul'; items: string[] })[] }. Export `insights` (array) and `publishedInsights` (filtered, newest first). Start the file with: // DRAFT: every article must be written or approved by the firm before it is published
   The array contains exactly ONE sample entry with published: false and title starting "SAMPLE (do not publish):", with neutral placeholder body text. Do not write real legal articles.
2. app/insights/page.tsx and app/insights/[slug]/page.tsx use only publishedInsights. If there are none, the list page shows "Articles will appear here soon." The detail page calls notFound() for unpublished or unknown slugs. Handle `params` according to the Next version in package.json. generateStaticParams must return only published slugs.
3. Each article page ends with this notice: "This article is general information and not legal advice." with a link to /disclaimer. Add Article JSON-LD (new `articleSchema` function in lib/schema.ts, plus the existing breadcrumbSchema).
4. In lib/data.ts make "Insights" (/insights) appear in `navLinks` after Sectors ONLY when publishedInsights.length > 0 (import from lib/insights, no circular import: lib/insights must not import lib/data).
5. app/sitemap.ts: add /insights and the published article URLs only when published articles exist.
6. app/insights/layout.tsx: metadata like the other section layouts (title 'Insights', canonical '/insights').

Do NOT: write real articles, add comments, likes, share counters, author "awards", or any promotional text.

Acceptance: with zero published articles /insights shows the empty message, the nav does not show Insights, the sitemap has no insights URLs; setting the sample to published: true makes everything appear (test, then set it back to false); tsc and build pass.
~~~

Check in browser: `/insights`, nav, then flip `published` to test and flip it back.

---

## T8: Careers page

Allowed list: `"app/careers/*","lib/data.ts","app/sitemap.ts"`

~~~text
Task T8: add a simple Careers page.

Files you may touch: app/careers/page.tsx (new), app/careers/layout.tsx (new), lib/data.ts (ONLY the footerLinks array), app/sitemap.ts

Requirements:
1. app/careers/page.tsx (server component): <PageHero title="Careers" subtitle="Join our team" />, then a section with a neutral paragraph: the firm welcomes applications from advocates and law graduates, and applications are sent by email with a CV to the firm's contact email (use `contactEmail` from lib/data.ts as a mailto link). Add a visible `{/* TODO(client): list open roles, locations and how to apply */}` comment. No salary, perks, culture claims or promotional language.
2. app/careers/layout.tsx: metadata (title 'Careers', description neutral, canonical '/careers').
3. lib/data.ts: add { href: '/careers', label: 'Careers' } to footerLinks only (NOT to navLinks).
4. app/sitemap.ts: add '/careers'.

Acceptance: /careers renders; footer shows Careers; main nav unchanged; tsc and build pass.
~~~

---

## T9 (optional, risky): next/image for local photos

Allowed list: `"app/page.tsx","components/shared/AttorneyPhoto.tsx"`

~~~text
Task T9: replace the plain <img> tags that load /images/... files with next/image, without changing how anything looks or animates.

Files you may touch: app/page.tsx, components/shared/AttorneyPhoto.tsx

Requirements:
1. app/page.tsx: replace the two <img> tags for /images/home-1.jpg and /images/home-2.jpg with next/image (width 1600, height 1067, className unchanged, sizes="(min-width: 768px) 50vw, 100vw"). Do NOT touch the hero <img>. The hero uses a ref for the GSAP parallax and hand-tuned classes. Leave it exactly as is.
2. components/shared/AttorneyPhoto.tsx: use next/image with `fill` inside the existing wrapper and sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw". Keep the initials fallback when the image is missing (onError) and keep object-cover object-top.
3. Do not change next.config.js (images.unoptimized stays as it is).

Acceptance: the home photos and attorney photos look identical; missing attorney photos still show initials; no layout shift; tsc and build pass. If anything looks different, revert your change and tell me.
~~~

---

## Not in this pack (do later, together)

- Hindi language toggle (needs translated content).
- Real content for practice-area FAQs, sector details and articles (client or the firm's advocates must supply or approve).
- Anything on the "risky under Rule 36" list (testimonials, results, awards, promo videos): only after the client's advocate approves.

## After all tasks

1. Set in Vercel: `NEXT_PUBLIC_SITE_URL` (the Vercel URL), `NEXT_PUBLIC_ALLOW_INDEXING=true`, and the verification variables from T1.
2. Verify the URL in Google Search Console (meta tag) and submit `/sitemap.xml`. Do the same in Bing Webmaster Tools.
3. Run Lighthouse in an incognito window on the deployed URL (Mobile) and send the four scores.
