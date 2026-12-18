# Extras removed from the prototype

These features were built but are **not in the IRPO insight document** (`Insight_for_IRPO_website.docx`). They were removed on 2026-12-16 so the site matches the insight document. This file keeps a record of each one so it can be restored later if IRPO wants it.

Kept on the site (not listed below): the language switcher, the policy pages, the 404 page, the extra Home page sections, and the News page shortcut tiles.

---

## A. From the implementation plan

### 1. Emergency notices
- Top bar on every page: "In immediate danger? IRPO is not an emergency service. Call 112."
- Footer helplines row: 112 Emergency, 181 Women Helpline, 1098 Childline, 1930 Cyber Crime Helpline.
- Report page sidebar panel "In immediate danger?" listing the same four helplines as tap-to-call buttons.
- "IRPO is not an emergency service… call 112" sentence in the home page notice.
- "Emergency 112" link in the mobile menu.
- Data: `helplines` list in `src/lib/data.ts`.
- **Why it was there:** the plan (section 9) requires showing 112 and relevant helplines and an "this is not an emergency service" message on complaint pages.

### 2. Track a complaint page (`/report/track`)
- Enter reference number + access code to see a six-stage status timeline (Received, Triaged, Assigned, Under review, Action taken / Referred, Closed).
- Linked from the footer, the home "How reporting works" section, and the report confirmation screen.
- **Why:** plan section 7 (`/report/track`) and section 9.

### 3. Anonymous reporting and access code
- Report form step "Before you start" with the choice "Report anonymously / share my contact details".
- Anonymous reporters skipped the "About you" step.
- On submit, a one-time **access code** (shown once, with copy button) alongside the reference number.
- Mentions across the site: hero line "Anonymous option", home action card "with an anonymous option", "You can leave your name out", report page lead "You can stay anonymous".
- **Why:** plan section 2 ("Anonymous complaints: assumed yes") and section 9.

### 4. High-risk channel note
- Report page sidebar box: "High-risk situation? If writing here could put you in danger, contact us through a safer channel (Signal number or PGP email to be confirmed by IRPO)."
- **Why:** plan section 9.

### 5. Report "Before you start" reassurance list
- "Your report is encrypted and read only by assigned case handlers", "You do not need an account", "Emails or SMS from us will never repeat the details you write here".
- **Why:** plan section 9 (encryption, notifications contain no complaint details).

### 6. Membership OTP verification step
- Step 4 of 5 in `/membership/apply`: "Verify your mobile and email", send codes, enter two 6-digit codes, resend link.
- **Why:** plan section 8, step 2.

---

## B. Added by the designer (in neither document)

### Hero reassurance line (home)
- Under the hero buttons: "Confidential · Anonymous option · Reference number to track".

### Membership page
- "How it works" section: 5 numbered steps (choose category and fill the form → verify mobile and email → make your contribution → approval → receive member ID).
- Sample ID card on the membership page with "Every card can be checked on our verification page."

### Donate page
- One-time / Monthly toggle.
- Preset amounts ₹500, ₹1,000, ₹2,500, ₹5,000 (invented, not from IRPO).
- PAN field ("Needed only for tax receipts, when available").

### Structure page
- Side box: "No committee near you yet? Help start one… Join as a representative."

### Activity detail pages
- "How you can help" list (volunteer, invite IRPO to a session, report a violation) with Report / Volunteer buttons.
- "Need legal help?" notice.
- "Recent programmes" sidebar with sample events.

### Legal Support page
- Closing section "Not sure where to start?" with Report and Emergency 112 buttons, and the line about lawyers joining as Professional Members.

### Contact page
- "Topic" dropdown on the enquiry form (General enquiry, Membership, Volunteering, Media / press, Partnership, Other).

### Filters
- Leadership: level filter chips (All levels, National, Zone, State, District, Constituency, Other office bearers).
- Events: type filter chips.
- Documents: type filter chips.
- Gallery: Photos / Videos tabs (now shown as two sections instead).

### Invented placeholder wording
- **Vision:** "A society where the human rights and dignity of every person are respected and protected."
- **Mission:** "To spread awareness of rights, support people facing violations, and build a nationwide network of committed citizens."
- **Core values:** Dignity, Equality, Justice, Participation, Compassion, Integrity, each with a one-line description.
- **Objectives:** "Rights education · guidance for victims · referral to legal and statutory bodies · community action · documentation of violations."
- These sections remain on the site (the insight document asks for them) but now read "to be supplied by IRPO".
