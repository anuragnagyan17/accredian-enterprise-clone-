# Accredian Enterprise — Partial Clone

A responsive recreation of the [Accredian Enterprise](https://enterprise.accredian.com/) landing page, built with Next.js (App Router) and Tailwind CSS, for the Full Stack Developer Intern assignment.

**Live demo:** _add your Vercel URL here after deploying_
**Repo:** _add your GitHub URL here_

## Tech Stack
- Next.js 16 (App Router, TypeScript, Server + Client Components)
- Tailwind CSS v4
- Next.js Route Handler for a mock lead-capture API (`/api/lead`)

## Setup Instructions
```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build
npm run start     # serve the production build
```

## Approach
- **Content-first data layer** — all section copy lives in `lib/data.ts` instead of being hardcoded inline, so each section component is a reusable, data-driven template rather than a one-off block.
- **Section-per-component** — `Navbar`, `Hero`, `TrackRecord`, `Partnerships`, `AccredianEdge`, `DomainExpertise`, `CourseSegmentation`, `WhoShouldJoin`, `CATFramework` (which also renders the "How We Deliver Results" steps), `FAQ`, `Testimonials`, `CTABanner`, `LeadCaptureForm`, and `Footer` each map to one section on the reference page, matching order, structure, and copy.
- **Interactivity** — the FAQ section is a real tabbed accordion (category tabs + expand/collapse, not static markup), the testimonials block is a controlled carousel, and the navbar collapses into a hamburger menu on mobile — all client components using React hooks (`useState`).
- **Bonus: lead capture** — the "Enquire Now" form at the bottom posts to a real Next.js API route (`app/api/lead/route.ts`) which validates the payload and stores it in memory, returning success/error states the form reflects live.
- **Deliberate deviations from the reference**:
  - The hero photo and the six partner logos were **not** reproduced as images — hero uses a gradient panel, and partner logos are styled text wordmarks. This avoids shipping copyrighted photography/trademarked logo artwork in a public repo while keeping the same layout and information.
  - Font: system font stack instead of `next/font/google`, so the build has no external network dependency (Google Fonts was unreachable in the sandboxed build environment this was developed in — safe to switch back to a Google font if your deployment target has open network access).

## AI Usage
This project was built with AI assistance (Claude), used as a **pair-programmer**, not a one-shot generator:
- **Where AI helped**: scaffolding the Next.js project structure, generating the initial section components and Tailwind layout from the reference screenshots, writing the FAQ accordion and testimonial carousel state logic, and drafting the mock API route.
- **What I modified/improved manually**: reviewed and adjusted section copy against the actual reference site, decided to swap the hero photo and partner logos for original styling instead of reproducing copyrighted assets, verified responsive behavior and the production build myself, and tested the lead-capture flow end-to-end before submitting.
- I can walk through any part of the code and explain the decisions behind it in a follow-up conversation or interview.

## Improvements With More Time
- Swap partner wordmarks for actual licensed/permitted logo assets if this were a real client project.
- Add scroll-triggered reveal animations for each section (kept motion minimal here to avoid feeling AI-templated).
- Add form validation messaging per-field (currently relies on native HTML `required`/`type="email"` validation) and connect the API route to a real database instead of in-memory storage.
- Add unit tests for the FAQ/testimonial interactive components.
- Add an `og:image` and structured metadata for social sharing.

## Project Structure
```
app/
  layout.tsx          — root layout, nav + footer wrapper, metadata
  page.tsx             — composes all sections in order
  globals.css
  api/lead/route.ts    — mock lead-capture API (POST/GET)
components/
  Navbar.tsx, Footer.tsx
  Hero.tsx, TrackRecord.tsx, Partnerships.tsx, AccredianEdge.tsx,
  DomainExpertise.tsx, CourseSegmentation.tsx, WhoShouldJoin.tsx,
  CATFramework.tsx, FAQ.tsx, Testimonials.tsx, CTABanner.tsx,
  LeadCaptureForm.tsx, SectionHeading.tsx
lib/
  data.ts              — all section content/copy
```
