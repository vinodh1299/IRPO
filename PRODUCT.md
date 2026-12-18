# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router, TypeScript) + Tailwind CSS for the prototype, chosen to match the planned production build (Next.js + Payload CMS + PostgreSQL). Prototype is local only; no git yet. Feature flags (80G, FCRA, WhatsApp) are skipped for the prototype.

## Users

Two audiences carry equal weight:

- **People reporting human rights violations**: ordinary citizens across India, often on low-end Android phones over slow networks, possibly distressed or at risk. They need to know the report is safe, what happens next, and that it is not a police complaint.
- **Prospective members and volunteers**: people who want to join IRPO's national network (General, Life, Volunteer, Student, Professional, Organisation/Institutional members), volunteer, or partner.

Secondary audiences: donors, press, people verifying a member's ID, people seeking legal guidance, and IRPO staff who maintain content.

## Product Purpose

The official website of IRPO, a human rights organisation in India. It presents who IRPO is and how it is organised, invites people to join, lets citizens report violations (anonymously if they choose) and track them with a reference number, and documents IRPO's activities, meetings, and finances.

## Positioning

A grassroots national human rights network with a committee at every level, from National through South/North/East/West zones and states to districts and constituencies. The site makes that reach visible and turns it into two actions: join, or report.

## Operating Context

- Complaints get a reference number and an access code; status moves received → triaged → assigned → under review → action taken / referred → closed.
- Membership: choose category → multi-step form → OTP → payment (labelled as a donation) → manager approval → membership ID, QR certificate, receipt. A public page verifies a member by ID or QR.
- Staff update leadership, structure, news, events, gallery, and documents through an admin panel (out of scope for the prototype's visual design).

## Capabilities and Constraints

- Submitting a complaint does **not** file a police complaint or legal case; the site must say so plainly.
- The site is not an emergency service; show 112 and relevant helplines.
- No analytics or IP logging on report pages; notifications carry no complaint details.
- IRPO's own services must be clearly separated from independent lawyers' services.
- Registration, 80G/12A, and FCRA information shown only where officially authorised (status unknown).
- Multilingual from day one; English first, other Indian languages to be confirmed.
- Undecided: membership fees per category, whether Volunteer/Student membership is free, refund on rejection, languages.

## Brand Commitments

- Name: IRPO, International Rights Protection Organization. Registration no. 381/2025 (shown on the logo). Founder: Dr. K. Maregowda.
- Headline: *Protecting Human Rights. Promoting Justice. Empowering Society.*
- Logo supplied (2026-12-16): circular emblem with laurel wreath, maroon ring, gold shield with Lady Justice and India map, "HUMAN RIGHTS" ribbon. Files: `public/images/irpo-logo.webp` (cropped), `public/images/irpo-logo-original.webp` (800x800-class source with white background; SVG/transparent PNG still to be requested).
- Brand palette supplied and binding: `docs/IRPO_COLOR_PALETTE.md` (Deep Maroon #3D0D13 primary, Heritage Gold #CCA74E accent, Laurel Green #617628 support, Cream #F6F3E3 background; 60/30/10 proportions; gold text only on maroon; red only for errors; logo on a light background or light badge, min 48px). Photos still not supplied.
- Standing preference (confirmed 2026-12-16): the conventional, familiar NGO look, executed at full craft. Quality bar: serious global rights organisations (Amnesty International, Human Rights Watch) and warm Indian NGOs (CRY, Goonj). Reference level only; never copy their identity.

## Evidence on Hand

Requirements in `irpo-website.md` and `IMPLEMENTATION_PLAN.md` (Downloads). No real photos, leader bios, event records, statistics, testimonials, or press coverage exist yet. The prototype must label sample content as placeholder and must not invent figures (members, cases resolved, etc.) presented as fact.

## Product Principles

1. Safety before persuasion: anyone reporting must feel protected at every step.
2. Join and Report are equal doors; neither is buried.
3. Show the real structure, not slogans: the network's levels and people are the proof.
4. Honest about limits: what IRPO does, what it does not, and what happens next.
5. Works on a cheap phone on a slow connection, in more than one language.

## Accessibility & Inclusion

WCAG 2.1 AA. Fast on 3G and low-end Android. Readable for people with limited English literacy; built for translation into Indian languages (longer strings, Indic scripts).
