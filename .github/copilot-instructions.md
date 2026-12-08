# Copilot instructions: H&B Legal and Consultant website

Read this before every task. These rules apply to every request in this repository.

## Project
- Law firm website: Next.js App Router, TypeScript, Tailwind CSS 3, shadcn/ui (in `components/ui`), GSAP and Lenis for motion.
- Hosted on Vercel. Content (sectors, practice areas, attorneys, offices, FAQs, navigation) lives in `lib/data.ts`.
- Check the `next` version in `package.json` before writing route code:
  - Next 13.x: `params` is a plain object: `{ params: { slug: string } }`.
  - Next 15.x: `params` is a Promise: `{ params: Promise<{ slug: string }> }` and you must `await params` (also in `generateMetadata`).

## SCOPE LOCK (most important)
1. Change ONLY the files listed under "Files you may touch" in the task. Creating the new files named in the task is allowed.
2. Do NOT refactor, rename, reformat, reorder imports, or "clean up" code you were not asked to change.
3. Do NOT change colours, spacing, fonts, animations, copy text, or the look of any existing page unless the task says so.
4. Do NOT upgrade, add or remove npm packages. If a task seems to need one, STOP and ask.
5. Do NOT edit `package.json`, `package-lock.json`, `next.config.js`, `tailwind.config.ts`, `app/globals.css` unless the task lists them.
6. If you believe another change is needed, DO NOT make it. Write it down under "Suggestions (not applied)" in your final message.
7. Keep existing behaviour. Everything that works today must still work.

## Content rules (Bar Council of India, Rule 36)
This is a law firm in India. Advocates may publish only factual information (education, experience, contact details, areas of practice). Therefore:
- NEVER invent facts about the firm, attorneys, cases or clients. No numbers, no years of experience, no "we have won", no results.
- NEVER add testimonials, reviews, ratings, awards, rankings, client logos, "best", "top", "leading", "No. 1", guarantees, offers, discounts, or promotional wording.
- NEVER add social media feeds or promotional videos.
- Any new descriptive text must be neutral and generic (what an area of law covers), and the file must start with a comment: `// DRAFT: client must review and approve this text before launch`.
- Where information is missing, leave a visible `TODO(client): ...` comment. Do not make something up.

## Code conventions in this repo
- Colours come from theme tokens (`text-primary`, `bg-secondary/50`, `text-muted-foreground`, `bg-accent`). Never hard-code hex colours.
- Small text in the gold accent colour on LIGHT backgrounds must use `text-accent-ink` (plain `text-accent` fails contrast). On dark backgrounds `text-accent` is fine.
- Tailwind 3 opacity steps: use only 0, 5, 10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90, 95, 100. Do NOT use `/85` (it silently does nothing).
- Reuse existing building blocks: `PageHero`, `SectionLabel`, `FadeIn`, `StaggerGroup`, `StaggerItem`, `ServiceCard`, `AssociateCard`, `JsonLd`, and helpers in `lib/schema.ts` and `lib/site.ts`. Layout class for sections: `section-pad`.
- Pages that use hooks or animations are client components (`'use client'`). Pages that only read data should stay server components.
- Page titles: a nested `generateMetadata` title must include the brand itself: `` `${title} \u2014 Section | ${siteName}` `` (the root title template does not apply there). Use the `\u2014` escape for the em dash.
- Keep Unicode characters (en dash, em dash, middle dot) in `lib/data.ts` exactly as they are. Edit in place; never retype or re-save the whole file.
- Folder names with brackets (for example `app/attorneys/[slug]`) are correct. Do not rename them.
- Accessibility: every interactive element needs a text label or `aria-label`, visible focus, keyboard support. Respect `prefers-reduced-motion`.
- Do not add analytics, tracking, cookies or third-party scripts.

## Fragile things: do not break
- `components/layout/Header.tsx` was fixed by hand: its link classes use `text-primary-foreground/90`. Keep them.
- `app/page.tsx` hero image classes and gradient were tuned by hand. Do not touch the hero.
- `app/api/contact/route.ts` has a honeypot field (`website`), server-side validation and a rate limit. Keep all three.
- `lib/data.ts` has `weeklySchedule` and `businessHours` that must stay in sync.

## Before you finish every task
1. Run `npx tsc --noEmit` and `npm run build`. Both must pass.
2. Reply with: (a) the exact list of files you created or changed, (b) the commands you ran and their result, (c) "Suggestions (not applied)" for anything extra you noticed.
