---
name: IRPO
description: Public website of IRPO (International Rights Protection Organization), a human rights organisation in India. Identity taken from IRPO's own logo and brand palette.
colors:
  maroon-950: "#160308"
  maroon-900: "#1e040b"
  maroon-800: "#2f0706"
  maroon-700: "#3d0d13"
  maroon-600: "#5c1a22"
  maroon-500: "#7a2a33"
  maroon-300: "#c4868b"
  maroon-200: "#ddb3b6"
  maroon-100: "#efd9da"
  maroon-50: "#f8eeee"
  gold-600: "#8a6a1f"
  gold-400: "#cca74e"
  gold-300: "#dbc07e"
  gold-200: "#e8d29a"
  gold-50: "#faf5e6"
  green-600: "#4f5f1f"
  green-500: "#617628"
  green-50: "#f2f5e6"
  cream: "#f6f3e3"
  mist: "#fbf9f0"
  white: "#ffffff"
  line: "#e3dcc6"
  ink: "#2b1a1c"
  ink-2: "#4a3836"
  ink-3: "#6b5b57"
  alert: "#b00020"
  ok: "#4f5f1f"
  ok-50: "#f2f5e6"
  ok-200: "#c6d49a"
typography:
  display:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(2.7rem, 6vw, 4.75rem)"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "clamp(1.9rem, 4vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1.08
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Noto Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  lead:
    fontFamily: "Noto Sans, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Noto Sans, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 600
    lineHeight: 1.4
  button:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "1rem"
    fontWeight: 600
    letterSpacing: "0.005em"
rounded:
  xs: "4px"
  md: "6px"
  lg: "8px"
  full: "9999px"
spacing:
  card: "24px"
  card-compact: "16px"
  gutter-mobile: "20px"
  gutter: "32px"
  section-mobile: "80px"
  section: "112px"
  container: "1280px"
components:
  button-primary:
    backgroundColor: "{colors.maroon-700}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "0 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.maroon-800}"
  button-join:
    backgroundColor: "{colors.gold-400}"
    textColor: "{colors.maroon-700}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "0 20px"
    height: "44px"
  button-join-hover:
    backgroundColor: "{colors.gold-300}"
  button-white:
    backgroundColor: "{colors.white}"
    textColor: "{colors.maroon-800}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "0 20px"
    height: "44px"
  button-white-hover:
    backgroundColor: "{colors.maroon-50}"
  button-outline:
    textColor: "{colors.maroon-700}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "0 20px"
    height: "44px"
  button-outline-hover:
    backgroundColor: "{colors.maroon-50}"
  button-lg:
    padding: "0 28px"
    height: "56px"
  field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "10px 14px"
    height: "48px"
  card:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.md}"
    padding: "{spacing.card}"
  panel-mist:
    backgroundColor: "{colors.mist}"
    rounded: "{rounded.md}"
    padding: "{spacing.card}"
  callout-info:
    backgroundColor: "{colors.maroon-50}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "20px"
  callout-notice:
    backgroundColor: "{colors.gold-50}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "20px"
  callout-ok:
    backgroundColor: "{colors.ok-50}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "20px"
  pill:
    backgroundColor: "{colors.maroon-50}"
    textColor: "{colors.maroon-700}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  category-tag:
    backgroundColor: "{colors.green-50}"
    textColor: "{colors.green-600}"
    rounded: "{rounded.full}"
    padding: "2px 8px"
  date-badge:
    backgroundColor: "{colors.gold-400}"
    textColor: "{colors.maroon-700}"
    rounded: "{rounded.md}"
    width: "64px"
  sample-tag:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.full}"
    padding: "2px 8px"
  filter-chip-selected:
    backgroundColor: "{colors.maroon-700}"
    textColor: "{colors.white}"
    rounded: "{rounded.full}"
    padding: "0 16px"
    height: "40px"
  header-bar:
    backgroundColor: "{colors.maroon-700}"
    textColor: "{colors.white}"
    height: "76px"
  utility-bar:
    backgroundColor: "{colors.maroon-900}"
    textColor: "{colors.maroon-100}"
    height: "36px"
  footer:
    backgroundColor: "{colors.maroon-800}"
    textColor: "{colors.cream}"
  page-hero:
    backgroundColor: "{colors.maroon-800}"
    textColor: "{colors.white}"
    padding: "80px 32px"
  logo-badge:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.full}"
    size: "56px"
  id-card:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "20px"
---

# Design System: IRPO

## Overview

**Creative North Star: "The Trusted Front Door"**

IRPO looks like what a serious rights organisation is expected to look like, done with care, and now in its own colours: the deep maroon, heritage gold and laurel green of IRPO's emblem, on a warm cream page. Documentary photography of people, plain confident sentences, and two doors that are never buried (Report a violation, Join IRPO). The system deliberately sits in the category standard (quality bar: Amnesty International, Human Rights Watch, CRY, Goonj, at reference level only). Its distinction is craft and honesty, not novelty: generous whitespace, a palette held to roughly 60 / 30 / 10 (cream and white / maroon / gold with a little green), calm safety notices, and every placeholder labelled as one.

Density is calm. Pages sit on cream, alternating with a lighter cream-white mist and one maroon band at most; maroon frames the page top and bottom (header, footer, heroes). Headings are a heavy Playfair Display serif that echoes the emblem's engraved lettering; body copy is Noto Sans, large and readable for limited-English readers and longer Indic strings. Depth is soft and functional (low maroon-tinted shadows on cards that can be clicked), never decorative. The logo is IRPO's real emblem; photographs remain placeholders until IRPO supplies its own.

Rejected and not to be revived: the earlier "Citizen's Mark" direction, and the interim justice-blue and saffron placeholder palette. Within this world, the sloppy version of the default is also refused: stock-smile collages, donation-first pushiness, walls of identical icon cards, and vague or invented claims.

**Key Characteristics:**
- Deep maroon carries the institution; gold fills belong to joining and giving; laurel green is for links and success.
- Playfair Display extra-bold headings over Noto Sans body, chosen for Devanagari and wider Indic coverage.
- Square-ish 6px controls and cards, 8px callouts and large bands; full rounding only for tags, chips, avatars and the logo badge.
- The emblem always sits on a white circular badge on maroon grounds, never directly on maroon.
- Safety and limits stated in plain words on every reporting surface, in a calm gold notice, never alarm red.
- One authored entrance on the home hero; everything else is a quiet hover.

## Colors

A warm heritage palette sampled from IRPO's emblem: one maroon family, one gold accent, a supporting laurel green, cream grounds, warm near-black ink, and one red kept strictly for errors.

### Primary
- **Deep Maroon** (`maroon-700`, the brand colour): the header bar, primary buttons (Report, Submit, Track), all h1/h2/h3 on light grounds, the filled Report action card, stepper "done" segments, numbered step discs, selected filter chips and choice cards, selection highlight, caret and form accent.
- **Maroon Deep** (`maroon-800`): the footer, inner-page heroes, the "committee in every constituency" band, the primary-button hover, white-button text.
- **Maroon Black** (`maroon-900`, `maroon-950`): the utility bar, the home hero ground and its left-weighted photo scrim, the ID card's QR modules, dialog backdrops.
- **Focus Maroon** (`maroon-500`): the global 2px focus outline and the field focus border with its halo.
- **Maroon Tints** (`maroon-300` to `maroon-50`): light text on maroon grounds (`maroon-100` leads, `maroon-200` secondary lines), hover rings on rows and choices (`maroon-300`), the info callout and pill grounds (`maroon-50`), the step connector line (`maroon-100`).

### Secondary
- **Heritage Gold** (`gold-400`): the Join/Donate colour. Filled on Join IRPO / Become a member buttons, the membership action card, the Join CTA panel, event date badges and the current stepper segment. As a line: the 2px rule under the header, the active-nav underline, the ID card border, leadership avatar rings, the 112 link underline. As text: only on maroon (hero highlight line, footer headings and icons).
- **Gold Light** (`gold-300`): Join-button hover; small text on maroon (header sub-line, ID card sub-line, light text links); notice-box and logo-badge rings.
- **Gold Text** (`gold-600`): every gold-toned word on a light ground: leadership designations, the Founder line, the ID number, gold pills, the notice icon.
- **Gold Wash** (`gold-50`, `gold-200`): the notice box ground and its inner helpline rows.

### Tertiary
- **Laurel Green** (`green-500`): the ID card's base line, the laurel accent.
- **Laurel Text** (`green-600`, also `ok`): text links (arrow links and inline legal links), event category tag text, success icons and text.
- **Laurel Wash** (`green-50` / `ok-50`, `ok-200`): category tag ground; success callout ground and ring.

### Neutral
- **Cream** (`cream`): the page ground everywhere; ID card paper; footer text at 85% and 70%.
- **Mist** (`mist`, cream-50): alternate sections, vision and mission panels, announcements list, sidebar panels, the Sample tag.
- **White** (`white`): cards, fields, the mobile menu, the logo badge.
- **Line** (`line`): 1px card and row rings, list dividers, field borders at rest, stepper "to do".
- **Ink / Ink 2 / Ink 3** (`ink`, `ink-2`, `ink-3`): body text, lead paragraphs, and metadata/hints/captions respectively.

### Semantic
- **Error Red** (`alert`): field error borders and messages, the invalid consent ring. Nothing else.
- **Success Green** (`ok`, `ok-50`, `ok-200`): confirmation states only (submission received, membership verified).

### Named Rules
**The Gold Door Rule.** A gold *fill* means "join or give" (plus the passive date badge and current-step segment). Reporting, tracking and reading actions are maroon, white or outline. On a maroon ground the Report action is white or a white outline, so Join stays the only gold button in the header and hero.

**The Gold On Maroon Rule.** Heritage gold and gold light appear as text only on maroon grounds. On cream or white, gold-toned text is `gold-600`; brand gold there is for fills, rings, rules and large icons only.

**The Calm Notice Rule.** "Not a police complaint", "not an emergency service" and "in immediate danger?" notices are gold-50 boxes with a gold-300 ring and a gold-600 icon. Red is for errors only; the complaint area must feel calm and trustworthy.

**The 60 / 30 / 10 Rule.** Cream and white carry about 60% of a screen, maroon about 30% (header, footer, heroes, headings, primary buttons), gold about 10% with green a further 3 to 5%. Never a large content area in maroon outside heroes and the one band.

## Typography

**Display Font:** Playfair Display (with Georgia, serif), variable weight, latin subset.
**Body Font:** Noto Sans (with system-ui, sans-serif), latin and devanagari subsets.

**Character:** Playfair at 800 echoes the engraved serif lettering on IRPO's emblem and gives headings a formal, institutional weight; Noto Sans keeps reading text neutral and holds up across Indian scripts.

### Hierarchy
- **Display** (800, 2.7rem to 4.75rem, 1.02, -0.01em): home hero headline only, white with the middle line in heritage gold.
- **Page title** (800, 2.2rem to 3.4rem, 1.06, -0.01em): inner-page hero h1, white on maroon.
- **Headline** (800, 1.9rem to 2.75rem, 1.08, -0.01em): section h2 in deep maroon on light grounds, white on maroon.
- **Title** (700, 1.125rem to 1.5rem): card, step, event, leader and group titles in Playfair, deep maroon.
- **Lead** (400, 1.125rem to 1.25rem): the one paragraph under a hero or section head, 50 to 62ch; `ink-2` on light, `maroon-100` on maroon.
- **Body** (400, 1.0625rem, 1.65): all running text; paragraphs use pretty wrapping, h1 to h3 use balanced wrapping.
- **Label** (600, 0.78rem to 0.9rem): field labels, pills, metadata lines, notice kinds. Sentence case.
- **Numerals**: reference numbers, IDs, dates, helplines and step numbers use tabular lining figures in Playfair.

### Named Rules
**The Two Faces Rule.** Playfair Display for headings, buttons, numerals, IDs and the IRPO wordmark; Noto Sans for everything read. No third face.

**The Sentence Case Rule.** Labels and metadata are sentence case. Uppercase is limited to the short Sample tag and abbreviated month names in date badges.

## Layout

Single centred container (max 1280px) with 20px gutters on mobile and 32px from 640px. Sections stack vertically with 80px vertical padding on mobile and 112px from 640px, on cream alternating with mist, and one maroon band per page at most. Inner-page heroes are shorter (56px to 80px padding). Content inside cards uses 24px padding (16 to 20px for compact rows and callouts).

Grids are simple and content-led: two-column text/image splits on large screens (roughly 1 : 1.05 to 1 : 1.2), three-up feature cards, four-up action band, five-up structure levels that step down gently like a staircase, three-up leadership rosters. Forms use a main column plus a 20rem sticky aside (emergency notice, what happens next) on large screens. The primary nav collapses to a menu below 1280px; Report and Join stay visible as header buttons from 640px and as a two-button grid at the top of the mobile menu.

The home action band overlaps the hero's bottom edge (negative top margin of 80 to 96px) so the four doors are visible in the first scroll.

## Elevation & Depth

Hybrid: surfaces are mostly flat with 1px rings; soft maroon-tinted shadows mark things you can click (action cards, feature cards, the activities list) and things that float (the mobile menu, the leader dialog, the ID card). Clickable cards rise 2px on hover; shadows are never used on static text panels.

### Shadow Vocabulary
- **Card** (`box-shadow: 0 1px 2px rgb(61 13 19 / 0.06), 0 8px 24px -8px rgb(61 13 19 / 0.14)`): resting state for clickable cards and the activities list panel.
- **Lift** (`box-shadow: 0 2px 4px rgb(61 13 19 / 0.08), 0 18px 40px -12px rgb(61 13 19 / 0.28)`): hover on clickable cards; floating overlays (mobile menu, dialog, ID card).
- **Button edge** (`box-shadow: 0 1px 0 rgb(0 0 0 / 0.1)`): a hairline under filled maroon and gold buttons.

### Named Rules
**The Shadows Mean Click Rule.** If a card is not a link or an overlay, it gets a ring or a mist ground, not a shadow. The logo never carries a shadow or glow.

## Shapes

Square-ish and calm. Buttons, fields, content cards, photos, panels and date badges use 6px corners; callouts, choice cards, copy boxes, the founder panel, the dialog, the Join CTA band and the ID card use 8px. Full rounding is reserved for pills, the Sample tag, category tags, filter chips, stepper segments, the nav underline, step discs, leader avatars and the logo badge. Borders are 1px rings in `line`, 1.5px for outline buttons and fields, 2px gold for the header rule and avatar rings, 3px gold for the ID card frame. Photos are clipped to the card radius; the hero photo is full-bleed with no radius.

## Components

### Buttons
Confident, compact, Playfair semibold, with an optional trailing arrow that nudges 2px right on hover.
- **Shape:** gently squared (6px). Sizes: small 36px, medium 44px, large 56px high.
- **Primary (maroon):** deep maroon fill, white text; hover maroon deep. Report, Submit, Track and general forward actions on light grounds, and on the gold Join band.
- **Join (gold):** heritage gold fill, maroon text; hover gold light. Only for joining, becoming a member and donating.
- **White:** white fill, maroon-deep text, maroon-50 hover; Report a violation in the home hero, secondary action on the gold band.
- **Outline:** 1.5px maroon border, maroon text, maroon-50 hover. Secondary actions (Track a complaint, About IRPO).
- **Ghost light:** 1.5px white/70-80 border, white text, white/10 hover; Report in the maroon header.
- **Focus:** global 2px maroon-500 outline at 2px offset. **Disabled:** 50% opacity.
- **Text link:** Playfair semibold laurel green (`green-600`) with an arrow, underline on hover; `gold-300` on maroon. Inline links in body copy are `green-600` and underlined.

### Chips and Tags
- **Pill:** full-round, 0.78rem semibold, tinted ground with matching ink (maroon, gold-600 on gold-50, ok, grey variants) for statuses.
- **Category tag:** full-round laurel wash with `green-600` text, 0.8rem semibold; event types.
- **Filter chip:** 40px full-round; selected deep maroon with white text, unselected `line` ring with `ink-2` text and a maroon-300 ring on hover.
- **Sample Tag:** full-round mist with `ink-2` "SAMPLE" (0.7rem, uppercase, 0.06em tracking) and a `line` ring. Mandatory on every placeholder event, notice, leader or record.

### Cards / Containers
- **Corner Style:** 6px.
- **Background:** white with a `line` ring, or mist without a ring.
- **Shadow Strategy:** Card shadow only when clickable, Lift on hover (see Elevation).
- **Internal Padding:** 24px; 16 to 20px for list rows.
- **Action cards (home):** Report filled deep maroon, Become a member filled heritage gold, Volunteer and Support white with a ring and maroon icons; each has a 32px line icon, a Playfair title, one sentence and a trailing arrow.

### Callouts and Notices
Rounded 8px, 1px ring, leading 20px icon, semibold one-line title and optional body. Info (maroon-50 / maroon-200, maroon icon), Notice (gold-50 / gold-300, gold-600 warning icon), OK (ok-50 / ok-200, green shield). The notice carries the "not a police complaint / not an emergency service / call 112" message. The report page's emergency panel uses the same gold-50 box with white helpline rows ringed in gold-200, a maroon-600 phone icon and Playfair extra-bold tabular numbers.

### Inputs / Fields
- **Style:** white, 1.5px `line` border, 6px radius, minimum 48px high (128px for textareas), custom chevron on selects; caret and checkbox/radio accent in deep maroon.
- **Focus:** border shifts to maroon-500 with a 3px maroon-500 halo at 18% alpha. Hover: maroon-300 border.
- **Error:** error-red border and a red message below the field, announced with role alert.
- **Labels:** semibold ink above the field; "(optional)" in `ink-3`; hints in `ink-3` 0.9rem.

### Choice Cards
Radio cards for categories and options: 8px radius, `line` ring, maroon-300 ring on hover; selected state is a 2px deep-maroon ring on a maroon-50 ground.

### Stepper (progress rail)
A row of 6px full-round segments: done segments deep maroon, current segment heritage gold, upcoming `line`. Labels below from 640px, with a maroon check on completed steps and semibold ink on the current one.

### Navigation
- **Utility bar:** maroon black, 36px high, `maroon-100` text; "In immediate danger? Call 112" with the number in white bold and a 2px gold underline, plus the language switcher (English, Kannada, Hindi in their own scripts).
- **Main bar:** 76px, deep maroon with a 2px heritage-gold bottom rule; the emblem on a 56px white circular badge (gold-300 ring) plus the IRPO wordmark in white Playfair and the full name in gold light. Noto Sans 0.95rem medium links in `maroon-100`, white on hover; the active link white with a 3px gold underline at the bar's bottom edge; Report (white outline) and Join IRPO (gold) buttons at right.
- **Mobile:** menu below 1280px; a white panel with Lift shadow opens with Report (maroon) and Join (gold) as a two-button grid, then a list with mist hover, then language buttons.
- **Footer:** maroon deep with cream text; a helplines row first (gold label, white Playfair numbers), then the 80px logo badge with name and registration number, organisation, get-involved and policy columns under gold Playfair headings with gold-light link hover, then the prototype disclaimer.

### Logo Badge
The emblem image always sits inside a white circle with 4% inner padding and a 1px gold-300 ring whenever the ground is maroon (header 56px, footer 80px, ID card). It is never recoloured, shadowed, cropped or placed directly on maroon.

### Page Hero
Inner pages open on maroon deep with a white Playfair title and a `maroon-100` lead. With a photo, the image sits at 35% opacity under a left-to-right scrim from maroon black to maroon black at 40%, so text always reads on the left.

### Home Hero
Full-bleed documentary photo of people on a darkest-maroon ground, a left-weighted maroon-black scrim (95% to 10%) plus a bottom fade, the three-line headline with the middle line in heritage gold, a one-sentence `maroon-100` intro, a white Report button and a gold Become a member button, and a reassurance line (Confidential, Anonymous option, Reference number). A small "Placeholder photo" caption sits top right.

### Events List
Rows with a `line` ring (maroon-300 on hover) led by a heritage-gold date badge (6px radius, maroon Playfair extra-bold day, uppercase abbreviated month), a maroon Playfair title, and a metadata line with a laurel category tag, place and date.

### Leadership Roster
The founder sits in a mist panel with a 176px white portrait ringed 2px in heritage gold, a maroon Playfair name and a `gold-600` "Founder" line. Other leaders are ringed rows: a full-round white avatar with a 2px gold ring, a Playfair name in ink (maroon on hover), the designation in `gold-600` semibold, and the place in `ink-3`. Rows open an 8px dialog with Lift shadow over a maroon-950/60 backdrop.

### ID Card (signature)
Credit-card proportion (1.586), 8px radius, cream paper inside a 3px inset heritage-gold frame; a 68px deep-maroon top band carries the logo badge, white IRPO wordmark and gold-light sub-line; a 6px laurel-green base line. Member name in maroon Playfair, the ID in `gold-600` tabular extra-bold numerals, and a white QR tile with maroon-black modules. Lift shadow. Rendered only as a labelled sample until real issuance exists.

### Motion
One authored moment: on the home hero the photo settles from 1.06 to 1 scale over 2.4s and the headline, intro, buttons and reassurance line rise 16px in sequence (0.1s to 0.5s delays) on `cubic-bezier(0.16, 1, 0.3, 1)`. Transform only, no opacity fades, and disabled under reduced motion. Everything else is 150 to 300ms colour, shadow or 2px transform changes on hover.

### Photography
People-first documentary images, cropped for real faces and gatherings, never stock-smile posing. Every current image is a placeholder from Unsplash recorded in `public/images/CREDITS.json` with source and honest subject; alt text and captions describe what is actually shown, not what IRPO did. All must be replaced with IRPO's own consented photos before launch, and any new raster must be added to CREDITS.json.

## Do's and Don'ts

### Do:
- **Do** keep Report and Join visible together in the header, the hero and the mobile menu: Report in maroon, white or white outline; Join in heritage gold.
- **Do** put the emblem on a white circular badge on any maroon ground, at 48px or more.
- **Do** use `gold-600` for any gold-toned text on cream or white, and laurel `green-600` for links.
- **Do** show the gold notice (not a police complaint, not an emergency service, call 112) on every reporting surface, and the emergency panel on the report form.
- **Do** label every placeholder record with the Sample tag, and every placeholder photo or text with a plain note ("Placeholder photo", "wording is placeholder").
- **Do** use cream and mist sections at 80px / 112px vertical padding, with at most one maroon band per page.
- **Do** use tabular Playfair numerals for reference numbers, IDs, dates and helplines.
- **Do** keep motion to the single hero entrance, transform-only, with a reduced-motion fallback.
- **Do** record every new image in `public/images/CREDITS.json` with its source and an honest subject line.

### Don't:
- **Don't** fill a non-joining action with gold, or use red for anything but errors.
- **Don't** set heritage gold or gold light as text on cream or white.
- **Don't** place the logo directly on maroon, or stretch, recolour, shadow, rotate or crop it.
- **Don't** use the logo's outline navy as a UI colour, or reintroduce the retired blue and saffron palette.
- **Don't** invent statistics, member counts, cases resolved, testimonials or press coverage; show structure and people instead.
- **Don't** add uppercase tracked labels (eyebrows or kickers) above headings; headings stand on their own.
- **Don't** build walls of identical icon cards; mix photographic cards with a compact linked list, as the focus-areas section does.
- **Don't** use stock-smile collages or images whose captions overclaim what IRPO did.
- **Don't** introduce a third typeface or a system display face.
- **Don't** revive the rejected "Citizen's Mark" direction or its devices.
