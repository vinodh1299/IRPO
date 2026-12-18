# IRPO Brand Colour Palette and Usage Guide

**Source:** colours sampled directly from the IRPO logo (International Rights Protection Organization, Regd no: 381/2025).
**Contrast figures:** WCAG ratios calculated for every pairing recommended below. Target: **4.5:1** for normal text, **3:1** for large text (24px+, or 18.66px+ bold) and UI components.

---

## 1. The four logo colours

The logo is built from four colours. Everything else on the site is a tint, shade or neutral derived from these.

| Name | Hex | RGB | Where it appears in the logo | Meaning for the brand |
|---|---|---|---|---|
| **Deep Maroon** | `#3D0D13` | 61, 13, 19 | Shield, outer ring, "HUMAN RIGHTS" text | Authority, seriousness, justice |
| **Heritage Gold** | `#CCA74E` | 204, 167, 78 | Inner circle, globe, ribbon, ring lettering | Dignity, honour, institutional trust |
| **Laurel Green** | `#617628` | 97, 118, 40 | Laurel wreath | Hope, growth, peace |
| **Cream** | `#F6F3E3` | 246, 243, 227 | Light areas around the emblem | Warm, calm, readable background |

Supporting colours from the logo:

| Name | Hex | Use |
|---|---|---|
| Maroon Deep (darkest) | `#2F0706` | Footer, dark overlays, text on gold |
| Maroon Black | `#1E040B` | Deepest shadow, dark-mode base |
| Gold Light | `#DBC07E` | Highlights, hover states on dark backgrounds |
| Gold Shadow | `#6A522C` | Dark gold for borders and icons on light |
| Outline Navy | `#100E23` | Thin ring in the logo only. Do not use as a UI colour |

---

## 2. Full colour scales

Brand colours are marked **(brand)**. The other steps are derived tints and shades.

### Maroon (primary)

| Token | Hex |
|---|---|
| maroon-50 | `#F8EEEE` |
| maroon-100 | `#EFD9DA` |
| maroon-200 | `#DDB3B6` |
| maroon-300 | `#C4868B` |
| maroon-400 | `#A05058` |
| maroon-500 | `#7A2A33` |
| maroon-600 | `#5C1A22` |
| **maroon-700 (brand)** | `#3D0D13` |
| maroon-800 | `#2F0706` |
| maroon-900 | `#1E040B` |

### Gold (accent)

| Token | Hex |
|---|---|
| gold-50 | `#FAF5E6` |
| gold-100 | `#F3E8C6` |
| gold-200 | `#E8D29A` |
| gold-300 | `#DBC07E` |
| **gold-400 (brand)** | `#CCA74E` |
| gold-500 | `#B38D32` |
| gold-600 | `#8A6A1F` (**text-safe gold on light backgrounds**) |
| gold-700 | `#6A522C` |
| gold-800 | `#4A3A1F` |
| gold-900 | `#2E2413` |

### Green (support)

| Token | Hex |
|---|---|
| green-50 | `#F2F5E6` |
| green-100 | `#E2EAC8` |
| green-200 | `#C6D49A` |
| green-300 | `#9FB36E` |
| green-400 | `#7C9356` |
| **green-500 (brand)** | `#617628` |
| green-600 | `#4F5F1F` |
| green-700 | `#3F4C19` |
| green-800 | `#2F3913` |
| green-900 | `#1F260D` |

### Neutrals (warm, to match the palette)

| Token | Hex | Use |
|---|---|---|
| white | `#FFFFFF` | Cards, form fields |
| cream-50 | `#FBF9F0` | Alternate section background |
| **cream (brand)** | `#F6F3E3` | Default page background |
| ink | `#2B1A1C` | Body text (warm near-black) |
| muted | `#6B5B57` | Secondary text, captions |
| border | `#E3DCC6` | Dividers and card borders |

### Status colours (admin panel and forms)

| Purpose | Hex | Notes |
|---|---|---|
| Success | `#4F5F1F` | Dark green, from the logo's green |
| Warning | `#8A6A1F` | Dark gold |
| Error | `#B00020` | Not in the logo, but needed for clear error states |
| Info | dark navy (`#1F2A44`) | Text and icons only |

---

## 3. Verified contrast pairings

| Text | On | Ratio | Use for |
|---|---|---|---|
| Maroon `#3D0D13` | Cream `#F6F3E3` | 14.89 | Headings, body (passes AAA) |
| Maroon `#3D0D13` | White | 16.60 | Headings on cards |
| Ink `#2B1A1C` | Cream | 14.87 | Body text |
| Muted `#6B5B57` | Cream | 5.78 | Secondary text |
| Gold `#CCA74E` | Maroon `#3D0D13` | 7.27 | Gold text/buttons on dark |
| Gold `#CCA74E` | Maroon Deep `#2F0706` | 7.98 | Footer accents |
| Gold Light `#DBC07E` | Maroon `#3D0D13` | 9.37 | Hover on dark |
| White | Maroon `#3D0D13` | 16.60 | Text on maroon |
| Maroon `#3D0D13` | Gold `#CCA74E` | 7.27 | Text on gold buttons |
| Green `#617628` | White | 5.08 | Links and text on white |
| Green `#617628` | Cream | 4.56 | Links on cream |
| White | Green `#617628` | 5.08 | Text on green buttons |
| Dark gold `#8A6A1F` | White | 5.05 | Gold-toned text on light |
| Dark gold `#8A6A1F` | Cream | 4.53 | Gold-toned text on cream |
| Error `#B00020` | Cream | 6.57 | Error text |

### Pairings that FAIL: never use

| Combination | Ratio | Problem |
|---|---|---|
| Gold `#CCA74E` text on white | 2.28 | Unreadable |
| Gold `#CCA74E` text on cream | 2.05 | Unreadable |

**Rule:** brand gold is for backgrounds, borders, icons (large) and decorations on light pages. For gold-coloured **text** on a light background, use **gold-600 `#8A6A1F`**. Brand gold text is only allowed on maroon.

---

## 4. Colour proportions (60 / 30 / 10)

| Share | Colour | Where |
|---|---|---|
| ~60% | Cream and white | Page backgrounds, cards, content areas |
| ~30% | Deep Maroon | Header, footer, headings, primary buttons, hero |
| ~10% | Gold (with a little green) | Accents, highlights, dividers, secondary buttons, icons |

Green is a **supporting** colour (around 3 to 5%): links, success states, "growth" or community content, and the laurel motif. Don't let it compete with maroon and gold.

---

## 5. How to use the colours on the site

### Page structure

| Element | Background | Text | Accent |
|---|---|---|---|
| Page body | Cream `#F6F3E3` | Ink `#2B1A1C` | |
| Alternate sections | White or cream-50 | Ink | |
| **Header / top bar** | Maroon `#3D0D13` | White | Gold underline on active link |
| **Hero** | Maroon `#3D0D13` (or maroon image overlay) | White headline, gold highlight word | Gold button |
| **Footer** | Maroon Deep `#2F0706` | Cream, gold headings | Gold links on hover |
| Section dividers | | | Gold line or small laurel icon |
| Cards | White | Ink | Border `#E3DCC6`, gold top border on hover |

### Typography colours

| Text | Colour |
|---|---|
| H1, H2 | Maroon `#3D0D13` (white on dark sections) |
| H3, H4 | Maroon-600 `#5C1A22` |
| Body | Ink `#2B1A1C` |
| Secondary / captions | Muted `#6B5B57` |
| Links | Green `#617628`, underline, hover to green-600 `#4F5F1F` |
| Gold highlight words in headings (on dark only) | Gold `#CCA74E` |

### Buttons

| Button | Background | Text | Hover | Used for |
|---|---|---|---|---|
| **Primary** | Maroon `#3D0D13` | White | maroon-600 `#5C1A22` | **Report a Violation**, Submit, Pay |
| **Secondary / Join** | Gold `#CCA74E` | Maroon `#3D0D13` | gold-300 `#DBC07E` | **Join IRPO / Become a Member**, Donate |
| **Outline** | Transparent, 2px maroon border | Maroon | maroon-50 fill | Learn more, Cancel |
| **On dark (header/hero)** | Gold `#CCA74E` | Maroon | gold-300 | All buttons on maroon backgrounds |
| **Success / confirm** | Green `#617628` | White | green-600 | Approve, Verified |
| **Danger** | `#B00020` | White | darker red | Delete, Reject (admin only) |

On the home page, the two main calls to action are **Join IRPO** (gold) and **Report a Human Rights Violation** (maroon, or white outline on a maroon hero). Keep them visually distinct but equally prominent.

### Forms

| Element | Style |
|---|---|
| Input background | White |
| Input border | `#E3DCC6`; focus: 2px maroon-500 `#7A2A33` outline |
| Label | Maroon, 14 to 16px, medium weight |
| Help text | Muted `#6B5B57` |
| Error | Border and text `#B00020` with an icon and message (never colour alone) |
| Success | Green `#4F5F1F` with a check icon |
| Required marker | Maroon asterisk |

### Special sections

| Section | Colour treatment |
|---|---|
| **Complaint / Report form** | Calm and serious: cream background, white card, maroon headings. Avoid bright red and alarming styling. Use the gold-bordered notice box for the "this is not a police complaint" disclaimer |
| **Membership and donation** | Gold-accented cards, maroon titles, gold primary button |
| **Leadership cards** | White card, maroon name, gold-600 designation, gold circle ring around the photo |
| **Organisation structure tree** | Level colours: National maroon, State maroon-500, Zone gold-500, District green-500, Constituency green-300 |
| **News / Events** | Cream background, maroon titles, green category tags, gold date badges |
| **Gallery** | Dark maroon lightbox background |
| **Membership certificate / ID card (PDF)** | Cream paper, maroon title, gold border, laurel-green accent line, logo at top |
| **Receipts (PDF)** | White, maroon headings, gold rule under the header |
| **Emails** | Maroon header band with logo, cream body, gold button |

### Admin panel

Keep the admin simple and readable: white background, maroon sidebar, gold active item indicator, status chips (green approved, gold-600 pending, red rejected, grey draft). Don't use gold text on white.

---

## 6. Logo usage

| Rule | Detail |
|---|---|
| Preferred background | White or cream. The logo has a dark maroon ring, so it needs a light background to keep its outline |
| On maroon (header/footer) | Don't place the logo directly on maroon. Put it on a white or cream circle (badge), or use a reversed single-colour version if IRPO provides one |
| Clear space | Keep at least **half the width of the ribbon's text height** (about 1/8 of the logo width) free on all sides |
| Minimum size | 48px tall on screen (the lettering around the ring becomes unreadable below that). Under that size, use a simple icon version if one is made |
| Don't | Stretch, recolour, add shadows or glows, rotate, or crop the laurel |
| File needed | Ask IRPO for the logo as **SVG or a transparent PNG at 2000px+**. The current image has a white background and is 800x800 |
| Favicon | Use the shield with the globe, simplified, on a maroon or white square |

---

## 7. Typography pairing (optional but recommended)

The logo uses an engraved serif for its lettering, so a serif display face with a clean sans body matches it well.

| Role | Font | Note |
|---|---|---|
| Headings | **Playfair Display** or **Cormorant Garamond** | Formal, institutional feel |
| Body and UI | **Inter** or **Noto Sans** | Highly readable |
| Indian languages | **Noto Sans Kannada / Tamil / Devanagari** | Add the ones IRPO needs (languages to be confirmed) |

---

## 8. Code: ready to paste

### CSS variables (works with any setup)

```css
:root {
  /* Brand */
  --maroon: #3D0D13;
  --maroon-deep: #2F0706;
  --maroon-black: #1E040B;
  --gold: #CCA74E;
  --gold-light: #DBC07E;
  --gold-text: #8A6A1F;     /* use for gold-toned TEXT on light backgrounds */
  --green: #617628;
  --green-dark: #4F5F1F;
  --cream: #F6F3E3;

  /* Neutrals */
  --white: #FFFFFF;
  --ink: #2B1A1C;
  --muted: #6B5B57;
  --border: #E3DCC6;

  /* Status */
  --success: #4F5F1F;
  --warning: #8A6A1F;
  --error: #B00020;

  /* Semantic */
  --bg: var(--cream);
  --surface: var(--white);
  --text: var(--ink);
  --heading: var(--maroon);
  --link: var(--green);
  --focus-ring: #7A2A33;
}

body { background: var(--bg); color: var(--text); }
h1, h2 { color: var(--heading); }
a { color: var(--link); text-decoration: underline; }
:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }
```

### Tailwind CSS (v3 `tailwind.config.ts`)

```ts
import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        maroon: {
          50: "#F8EEEE", 100: "#EFD9DA", 200: "#DDB3B6", 300: "#C4868B",
          400: "#A05058", 500: "#7A2A33", 600: "#5C1A22",
          700: "#3D0D13", DEFAULT: "#3D0D13",
          800: "#2F0706", 900: "#1E040B",
        },
        gold: {
          50: "#FAF5E6", 100: "#F3E8C6", 200: "#E8D29A", 300: "#DBC07E",
          400: "#CCA74E", DEFAULT: "#CCA74E",
          500: "#B38D32", 600: "#8A6A1F", 700: "#6A522C",
          800: "#4A3A1F", 900: "#2E2413",
        },
        green: {
          50: "#F2F5E6", 100: "#E2EAC8", 200: "#C6D49A", 300: "#9FB36E",
          400: "#7C9356", 500: "#617628", DEFAULT: "#617628",
          600: "#4F5F1F", 700: "#3F4C19", 800: "#2F3913", 900: "#1F260D",
        },
        cream: { 50: "#FBF9F0", DEFAULT: "#F6F3E3" },
        ink: "#2B1A1C",
        muted: "#6B5B57",
        line: "#E3DCC6",
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "Noto Sans", "system-ui", "sans-serif"],
      },
    },
  },
} satisfies Config;
```

For Tailwind v4, put the same values in an `@theme { --color-maroon: #3D0D13; ... }` block in your CSS file instead.

### Component examples (Tailwind)

```html
<!-- Primary button: Report a Violation -->
<a class="inline-flex rounded-md bg-maroon px-6 py-3 font-semibold text-white
          hover:bg-maroon-600 focus-visible:outline-2 focus-visible:outline-offset-2
          focus-visible:outline-maroon-500">Report a Human Rights Violation</a>

<!-- Join button (gold) -->
<a class="inline-flex rounded-md bg-gold px-6 py-3 font-semibold text-maroon
          hover:bg-gold-300">Join IRPO</a>

<!-- Card -->
<div class="rounded-lg border border-line bg-white p-6 shadow-sm
            hover:border-t-4 hover:border-t-gold">...</div>

<!-- Notice box (complaint disclaimer) -->
<div class="rounded-md border-l-4 border-gold bg-gold-50 p-4 text-ink">
  Submitting this form does not automatically file a police complaint or legal case.
</div>
```

---

## 9. Quick rules checklist

- Page background is **cream or white**, never pure maroon for large content areas.
- **Maroon** carries headings, header, footer, primary buttons.
- **Gold** is an accent for buttons, lines, icons and badges. Gold **text** only on maroon. Otherwise use `#8A6A1F`.
- **Green** is for links, success, and small supporting touches.
- Use **icons and text labels** with status colours, never colour alone.
- Check contrast again if you add any new colour.
- Don't use red for anything except errors and destructive admin actions. The complaint area should feel calm and trustworthy.
- Keep the logo on a light background or inside a light badge.
- Dark mode (optional, later): base `#1E040B`, surfaces `#2F0706`, text cream, accents gold, links gold-light.
