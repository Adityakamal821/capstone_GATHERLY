---
name: Nocturne Luminary
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#464650'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#777681'
  outline-variant: '#c7c5d2'
  surface-tint: '#55589c'
  primary: '#010025'
  on-primary: '#ffffff'
  primary-container: '#121358'
  on-primary-container: '#7d7fc7'
  inverse-primary: '#c0c1ff'
  secondary: '#4e599e'
  on-secondary: '#ffffff'
  secondary-container: '#a6b1fd'
  on-secondary-container: '#364285'
  tertiary: '#000605'
  on-tertiary: '#ffffff'
  tertiary-container: '#002320'
  on-tertiary-container: '#08968d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e1e0ff'
  primary-fixed-dim: '#c0c1ff'
  on-primary-fixed: '#0f1056'
  on-primary-fixed-variant: '#3d4083'
  secondary-fixed: '#dee0ff'
  secondary-fixed-dim: '#bbc3ff'
  on-secondary-fixed: '#031158'
  on-secondary-fixed-variant: '#354185'
  tertiary-fixed: '#86f5ea'
  tertiary-fixed-dim: '#69d8cd'
  on-tertiary-fixed: '#00201d'
  on-tertiary-fixed-variant: '#00504b'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  headline-xl:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.03em
  headline-xl-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '800'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 26px
    fontWeight: '700'
    lineHeight: 34px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: 0em
  title-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.04em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 14px
    letterSpacing: 0.06em
  code-ticket:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: 0.08em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 2.5rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system delivers an executive, high-trust digital venue architecture tailored for marquee events, premium ticketing, and live operations management. The platform targets two distinct audiences through a single visual language: high-intent ticket buyers demanding effortless purchase flows, and enterprise event organizers operating complex, real-time data dashboards.

The emotional signature is poised, architectural, and electric. Deep midnight structural frameworks anchor high-value transactional flows, while luminous teal-mint accents create immediate forward momentum without sensory overload. 

The aesthetic is Modern Architectural with Precision Glassmorphism:
- Architectural structural hierarchy: deliberate paneling, strict alignment grids, and structured container headers reminiscent of premium physical passes and arena backstage credentials.
- Controlled translucent layering: frosted sub-navigation and floating action bars that capture the illumination of dynamic stage imagery underneath.
- Executive chrome differentiation: crisp dark-slate shell navigation for organizer consoles, contrasting with airy, canvas-forward viewports for attendee discovery.

## Colors

The palette establishes an authoritative hierarchy built on naval depth, steel support values, and high-frequency teal accents.

### Color Roles & Application
- **Primary (`#121358` - Deep Midnight Navy):** The structural core. Used for primary typography, primary action surfaces, heavy container headers, event pass header bands, and persistent console chrome.
- **Secondary (`#232F72` - Indigo Navy):** The intermediate structural layer. Applied to focused states, secondary brand containers, table header groups, and layered visual cards.
- **Accent Support (`#2F578A` - Steel Blue):** Mid-tier interactive elements, category filters, tab borders, and inactive status segments.
- **Tertiary Highlight (`#36ADA3` - Vibrant Teal Mint):** The dedicated action driver. Reserved strictly for primary transactional conversion triggers (e.g., "Complete Order", "Publish Event", "Check-in Attendee"), live availability indicators, and active ticket states. Never used for passive decorative backgrounds.
- **Neutral Foundation:**
  - Canvas Base: `#F8FAFC` (Slate 50) provides neutral contrast against elevated white surfaces.
  - Surface Container: `#FFFFFF` (Pure White) hosts operational tables, ticket forms, and detail cards.
  - Lineal Definers: `#E2E8F0` (Slate 200) creates precise, non-distracting borders.
  - Core Text: `#0F172A` (Slate 900) ensures AAA compliance on light surfaces.
  - Muted Metadata: `#64748B` (Slate 500) sets venue dates, seating coordinates, and tabular column labels.

## Typography

The typographic hierarchy juxtaposes the structural geometry of Plus Jakarta Sans against the neutral, data-dense clarity of Inter.

### Typographic Rules
- **Headline Architecture:** Plus Jakarta Sans is deployed for event branding, stage designations, landing hero components, and modal headlines. Tight negative letter-spacing (`-0.02em` to `-0.03em`) lends an editorial feel.
- **Operational Data & Body:** Inter handles dense dashboards, seating inventories, registration forms, and multi-tier pricing structures. Its neutral grotesque skeleton maintains optimal legibility across varying viewports.
- **Pass & Credential Notation (`code-ticket` & `label-sm`):** All ticket reference codes, gate access IDs, barcode strings, and seat indices apply uppercase styling with expanded tracking (`0.06em` to `0.08em`) to mimic physical security passes.

## Layout & Spacing

The layout model uses a responsive 12-column grid system designed to support two distinct view types: high-immersion discovery grids and dense operational split-views.

### Breakpoints & Geometry
- **Desktop (1280px+):** 12-column grid with `2.5rem` margins and `1.5rem` gutters. Organizer dashboards use a fixed `280px` midnight navigation spine alongside a fluid content workspace.
- **Tablet (768px - 1279px):** 8-column grid with `1.5rem` margins and `1rem` gutters. Sub-navigation shifts to a horizontally scrollable rail with pinned status indicators.
- **Mobile (320px - 767px):** 4-column fluid grid using `1rem` margins and `1rem` gutters. Multi-column checkout checkout steps collapse into full-width vertical stacked cards with bottom-anchored transaction bars.

### Spacing Cadence
Component internal padding scales from strict increments of `0.25rem`. Complex operational components (e.g., ticket manifests, tier allocations) maintain high density using `space-xs` and `space-sm`, while landing experiences and visual event cards expand into `space-lg` and `space-xl` containers.

## Elevation & Depth

Visual depth is achieved through structural layering, crisp hairline boundaries, and deliberate glassmorphic surfaces rather than heavy drop shadows.

### Elevation Levels

1. **Surface 0 (Base Canvas):** Background tone `#F8FAFC`. Completely flat; no elevation.
2. **Surface 1 (Card & Section Enclosures):** `#FFFFFF` paired with a sharp hairline border: `1px solid #E2E8F0`. Shadow is absent or negligible (`0 1px 2px rgba(15, 23, 42, 0.04)`).
3. **Surface 2 (Elevated Floating Panels & Dropdowns):** `#FFFFFF` with an ambient midnight-tinted shadow: `0 10px 25px -5px rgba(18, 19, 88, 0.08), 0 8px 10px -6px rgba(18, 19, 88, 0.04)`, bordered by `#E2E8F0`.
4. **Surface 3 (Modal Shells & Bottom Sheets):** `#FFFFFF` anchored over a tinted backdrop: `rgba(18, 19, 88, 0.6)`. Elevation shadow: `0 25px 50px -12px rgba(18, 19, 88, 0.25)`.
5. **Glassmorphic Interactive Tiers (Sub-bars, Floating Navigation, Floating Checkout Bar):** Background: `rgba(255, 255, 255, 0.82)` with `backdrop-filter: blur(12px)` and border `1px solid rgba(226, 232, 240, 0.8)`. Used in discovery views to let rich event imagery provide contextual atmosphere.

## Shapes

The shape system employs deliberate, rounded geometric profiles (`roundedness: 2`) that bridge contemporary consumer software and structured industrial passes.

- **Base Radius (0.5rem / 8px):** The default radius for primary interactive components, input inputs, data table rows, drop-down menus, and action buttons.
- **Large Radius (1rem / 16px):** Reserved for primary ticket cards, event discovery modules, modal dialogue frames, and organizer overview widgets.
- **Extra Large Radius (1.5rem / 24px):** Reserved for hero display banners, stage maps, and mobile drawer sheets.
- **Pill Exception (9999px):** Status badges, dynamic chips, seat categories, and live pulse indicators use fully rounded caps to stand out against structural rectangular elements.
- **Ticket Notches:** Digital ticket pass components introduce architectural semi-circle notches cut into the left and right borders along dividing lines, styled with dashed line dividers (`1px dashed #CBD5E1`).

## Components

### Buttons & Interactive Controls
- **Primary Action (Conversion):** Background `#36ADA3`, label `#FFFFFF` (`label-md`), radius `0.5rem`, `space-md` horizontal padding, `space-sm` vertical padding. Hover state shifts brightness down by 6%. Focus ring: `2px solid #36ADA3` offset by `2px`.
- **Secondary Action (Brand Navigation):** Background `#121358`, label `#FFFFFF`. Hover elevates slightly using background `#232F72`.
- **Outline / Ghost:** Border `1px solid #E2E8F0`, background transparent, text `#0F172A`. Hover: background `#F1F5F9`.

### Chips & Status Badges
- **Live / Active Badge:** Background `rgba(54, 173, 163, 0.12)`, border `1px solid rgba(54, 173, 163, 0.4)`, text `#1F6B65`, uppercase `label-sm`, rounded-full. Accompanied by a `6px` glowing emerald pulse dot.
- **Sold Out / Inactive Badge:** Background `#F1F5F9`, border `1px solid #CBD5E1`, text `#64748B`, rounded-full.
- **Tier Filter Chips:** Height `36px`, rounded `0.5rem`, border `1px solid #E2E8F0`, background `#FFFFFF`. Selected state transitions to border `#121358`, background `#121358`, text `#FFFFFF`.

### Input Fields & Selectors
- **Form Controls:** Height `44px`, background `#FFFFFF`, border `1px solid #E2E8F0`, radius `0.5rem`, text `#0F172A`, placeholder `#94A3B8`. 
- **Focus State:** Border `#232F72` paired with an ambient shadow ring `0 0 0 3px rgba(35, 47, 114, 0.15)`.

### Ticket Pass Card
- Structured vertically or horizontally with a distinct 70/30 split. The larger compartment houses headline event graphics, artist naming, date, and venue tiering; the 30% segment houses the dynamic QR pass, seating sector code (`code-ticket`), and serial verification hashes.
- Separated by an inset dashed rule (`#E2E8F0`) with circular canvas cutouts at both margins.

### Data Tables (Organizer View)
- Header row styled in `#F8FAFC` with bold `#64748B` micro-labels (`label-sm`).
- Cell height fixed at `56px` with subtle border-bottom `1px solid #F1F5F9`.
- Selected row introduces a subtle background highlight: `rgba(54, 173, 163, 0.05)` and a left border indicator `3px solid #36ADA3`.