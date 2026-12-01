---
name: Obsidian Wealth Precision
colors:
  surface: '#0d141e'
  surface-dim: '#0d141e'
  surface-bright: '#333a45'
  surface-container-lowest: '#080f18'
  surface-container-low: '#151c26'
  surface-container: '#19202a'
  surface-container-high: '#232a35'
  surface-container-highest: '#2e3540'
  on-surface: '#dce3f1'
  on-surface-variant: '#bbcabf'
  inverse-surface: '#dce3f1'
  inverse-on-surface: '#2a313c'
  outline: '#86948a'
  outline-variant: '#3c4a42'
  surface-tint: '#4edea3'
  primary: '#4edea3'
  on-primary: '#003824'
  primary-container: '#10b981'
  on-primary-container: '#00422b'
  inverse-primary: '#006c49'
  secondary: '#d0bcff'
  on-secondary: '#3c0091'
  secondary-container: '#571bc1'
  on-secondary-container: '#c4abff'
  tertiary: '#ffb2b7'
  on-tertiary: '#67001b'
  tertiary-container: '#ff7886'
  on-tertiary-container: '#780021'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#6ffbbe'
  primary-fixed-dim: '#4edea3'
  on-primary-fixed: '#002113'
  on-primary-fixed-variant: '#005236'
  secondary-fixed: '#e9ddff'
  secondary-fixed-dim: '#d0bcff'
  on-secondary-fixed: '#23005c'
  on-secondary-fixed-variant: '#5516be'
  tertiary-fixed: '#ffdadb'
  tertiary-fixed-dim: '#ffb2b7'
  on-tertiary-fixed: '#40000d'
  on-tertiary-fixed-variant: '#92002a'
  background: '#0d141e'
  on-background: '#dce3f1'
  surface-variant: '#2e3540'
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  display-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: -0.005em
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
  tabular-amount-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.02em
  tabular-amount-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: -0.01em
  tabular-amount-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0em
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
  margin: 2rem
  margin-mobile: 1rem
  space-xs: 0.5rem
  space-sm: 0.75rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

The design system embodies the calculated calm, hyper-focused restraint, and mechanical precision of world-class fintech interfaces like Linear and Revolut. Crafted for wealth-conscious individuals, modern investors, and high-earning operators managing assets in Indian Rupees (INR), it rejects visual clutter and patronizing financial metaphors. 

The aesthetic is dark-first minimalism paired with micro-tactile depth. Information density is elevated without causing cognitive overload. Interactions feel snappy, engineered, and decisive. Trust is forged through razor-sharp typography, deliberate muted canvas tones, and crisp structural edges, punctuated by glowing signals of actionable intelligence: prosperous emeralds, cautionary ambers, decisive roses, and an ethereal violet gradient reserved exclusively for autonomous AI insights.

## Colors

The palette operates on a calibrated dark-mode hierarchy designed to optimize optical contrast and eliminate eye fatigue during extensive ledger auditing.

### Canvas & Surface Hierarchy
- **Base Canvas (`#0B0F14`):** The absolute background anchor across views.
- **Surface / Panel (`#121923`):** Sidebars, navigation rails, and bottom sheets.
- **Elevated Card / Container (`#161F2B`):** Data tables, metric modules, and ledger lists.
- **Surface Highlight (`#1E293B`):** Hover states, selected segment tracks, and active table rows.
- **Subtle Perimeter Border (`rgba(255, 255, 255, 0.07)`): The primary structure driver separating surfaces without relying on heavy shadows.

### Semantic & Accents
- **Primary Emerald (`#10B981`):** Inflows, asset appreciation, savings milestones, and high-conviction commit actions.
- **Danger Rose (`#F43F5E`):** Outflows, debt balance updates, critical over-budget warnings, and negative variance.
- **Warning Amber (`#F59E0B`):** Velocity warnings and thresholds exceeding 80% of allocation.
- **AI Violet (`#8B5CF6`):** Reserved exclusively for autonomous categorization, pattern synthesis, and prompt surfaces. Pairs with `#10B981` in a directional linear gradient (`135deg, #8B5CF6 0%, #10B981 100%`) for synthetic wealth projections.

### Typography Contrast Tiers
- **Text Primary (`#F2F5F8`):** High-readability white for monetary amounts, headlines, and active labels.
- **Text Secondary (`#9AA7B5`):** Subheadings, navigation items, and secondary metrics.
- **Text Muted (`#64748B`):** Metadata, timestamp annotations, input placeholders, and currency symbol prefixes.

## Typography

The type system blends structural geometric precision with deep utilitarian clarity.

- **Headings & Financial Quantities:** `Plus Jakarta Sans` delivers punchy geometric modernism. All numeric metrics must enforce OpenType tabular figures (`font-variant-numeric: tabular-nums; font-feature-settings: "tnum" 1`) to guarantee perfect vertical alignment along decimal points across balances, transaction lists, and portfolio delta tables.
- **Narrative & System Copy:** `Inter` handles paragraphs, secondary meta-descriptions, and form placeholders to ensure legible scanning at compact sizes.
- **Currency & Localization:** Currency symbols (`₹`) are tracked beside figures with an invariable non-breaking thin space (`U+202F`) in muted text color (`#64748B`), keeping the core balance in primary text focus. Values follow the Indian numbering grouping (e.g., `₹1,24,500.00` and `₹12,45,67,890.00` using Lakhs and Crores rather than Millions and Billions).

## Layout & Spacing

The spatial architecture is calibrated to an immutable 8px base grid. Layouts rely on a 12-column responsive fluid grid pinned within a `1440px` maximum viewport wrapper to maintain executive dashboard ergonomics.

### Screen Adaptations & Breakpoints
- **Desktop (1024px+):** Fixed collapsible rail (260px) + 12-column grid. Cards maintain `space-lg` (24px) internal padding. Gutters stay locked at `1.5rem` (24px).
- **Tablet (768px – 1023px):** 8-column layout. Sidebar transitions into an off-canvas drawer or a compact 64px icon bar. Gutter remains `1.5rem`.
- **Mobile (< 768px):** 4-column flow. Screen margin drops to `1rem` (16px), inner card padding adjusts to `1rem` (16px), and bottom navigation acts as primary anchor.

### Flow Rules
Vertical stack spacing between dashboard sections utilizes `space-xl` (32px). Sibling metrics cards within standard grid columns interact with `gutter` (24px) spacing, creating a uniform, unhurried operational canvas.

## Elevation & Depth

This system intentionally departs from heavy, muddy drop shadows. Depth is achieved via tonal surface stepping, micro ghost borders, and interior refractive highlights inspired by luxury hardware displays.

### Layering Blueprint
- **Level 0 (Base Canvas):** `#0B0F14` flat background. No borders.
- **Level 1 (Panels & Surfaces):** `#121923` with a 1px uniform perimeter stroke of `rgba(255, 255, 255, 0.07)`.
- **Level 2 (Active Cards & Modals):** `#161F2B` surrounded by `rgba(255, 255, 255, 0.07)` border. A sharp inset top highlight (`box-shadow: inset 0 1px 0 0 rgba(255, 255, 255, 0.08)`) replicates an ambient overhead light catch.
- **Level 3 (Floating Popovers & Flyouts):** `#1E293B` elevated with an ultra-diffused atmospheric shadow: `0 16px 36px -8px rgba(0, 0, 0, 0.6), inset 0 1px 0 0 rgba(255, 255, 255, 0.12)`.
- **Interactive Luminescence:** Primary emerald interactive triggers don't use black drop shadows; they project an ambient colored aura: `0 4px 20px -2px rgba(16, 185, 129, 0.25)`.
- **AI Surface Radiance:** Cards driven by machine intelligence feature a subtle perimeter ambient glow rendered through a secondary backplate pseudo-element: `0 0 32px -4px rgba(139, 92, 246, 0.12)`.

## Shapes

The geometric framework balances humanized softness with structural enterprise discipline.

- **Containers & Master Cards:** Strict `16px` border-radius (`rounded-lg` per system mapping), providing an architectural, modern viewport frame.
- **Interactive Controls (Buttons, Inputs, Selectors):** Uniform `12px` border-radius (`rounded-md`), establishing an ergonomically tactile touch target.
- **Chips, Category Tags, & Badges:** Full-pill execution (`9999px`), instantly differentiating metadata tags from actionable button components.
- **Nested Corner Rule:** When an element sits inside a card with standard 16px radius, the nested element's radius scales down to 10–12px to preserve concentric visual harmony.

## Components

### Buttons
- **Primary:** Filled `#10B981` with dark text (`#0B0F14`), 12px border radius, font `label-md`. Shadow: `0 4px 16px -2px rgba(16, 185, 129, 0.3)`. Hover: `#059669`.
- **Secondary / Ghost:** Surface `#161F2B`, 1px border `rgba(255, 255, 255, 0.07)`, text Primary (`#F2F5F8`). Hover: Background `#1E293B` with border `rgba(255, 255, 255, 0.15)`.
- **AI Action:** Subtle background gradient (`linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(16, 185, 129, 0.15))`), 1px border `rgba(139, 92, 246, 0.4)`, text `#F2F5F8`, accompanied by an eight-point sparkle icon prefix.

### Cards & Ledger Modules
- Standard containers use `#161F2B`, 16px border-radius, 24px internal padding (`space-lg`), 1px border `rgba(255, 255, 255, 0.07)`, and inset top glow `inset 0 1px 0 0 rgba(255, 255, 255, 0.08)`.
- On interactive cards, hover triggers a seamless border transition to `rgba(255, 255, 255, 0.15)` alongside a 1px upward translation.

### Chips & Badges
- Pill-shaped (`rounded-full`), `space-xs` vertical by `space-sm` horizontal padding.
- **Income Chip:** Background `rgba(16, 185, 129, 0.12)`, text `#10B981`, border `rgba(16, 185, 129, 0.2)`.
- **Expense Chip:** Background `rgba(244, 63, 94, 0.12)`, text `#F43F5E`, border `rgba(244, 63, 94, 0.2)`.
- **Threshold Warning:** Background `rgba(245, 158, 11, 0.12)`, text `#F59E0B`, border `rgba(245, 158, 11, 0.2)`.

### Form Fields & Inputs
- Height: 44px. Background: `#0B0F14`. Border: 1px solid `rgba(255, 255, 255, 0.08)`. Radius: 12px. Text: `#F2F5F8`.
- Focus state: Border transitions to `#10B981` with an exterior ring `box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.15)`. Placeholder text sits in `#64748B`.
- Integrated Prefix: The Rupee currency symbol (`₹`) is rendered static inside the input box in fixed `#64748B` typography, leaving only raw numeric entries editable by the user.

### Checkboxes & Radios
- 18px bounding box with 4px border radius for checkboxes, full circle for radios.
- Unchecked: 1px border `rgba(255, 255, 255, 0.15)` against `#121923`.
- Checked: `#10B981` background containing a sharp white interior tick mark.

### Specialized Component: AI Insight Banner
- Background: `#121923` bordered by a soft gradient edge (`rgba(139, 92, 246, 0.3)` to `rgba(16, 185, 129, 0.1)`).
- Prefix: Violet micro-sparkle badge. Action item: Inline link styled in `#10B981` with an arrow glyph that translates 2px on hover.