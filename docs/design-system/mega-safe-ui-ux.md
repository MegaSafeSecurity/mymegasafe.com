# MEGA SAFE — UI/UX Design System

## Brand
Display title: **MEGA SAFE**. Descriptor directly beneath: **SECURITY SERVICES SDN BHD**. Keep the legal company name in formal copy/metadata, not repeated in the primary display title. KDN licence: **SINCE 2014**. SSM incorporation: **SINCE 2003**. Preserve supplied logo and genuine company photography.

## Design intent
Premium, trustworthy corporate security design for government, GLC, corporate, industrial and commercial decision-makers in Sabah. Confident editorial layout, restrained industrial detail, strong readability and clear proposal paths.

## Tokens
| Token | Value | Use |
|---|---|---|
| Navy | `#0A1728` | Header and dark surfaces |
| Navy soft | `#132B45` | Secondary dark surfaces |
| Gold | `#D7AE54` | Brand accent / CTA |
| Gold soft | `#F2D98E` | Accent text on dark |
| Red | `#C92735` | Secondary emphasis |
| Paper | `#F7F6F2` | Page background |
| Surface | `#FFFFFF` | Cards and forms |
| Ink | `#152437` | Primary text |
| Muted | `#647184` | Supporting text |
| Border | `#DCE2E8` | Dividers and outlines |

## Typography and layout
- Headings: Plus Jakarta Sans, 600–700 with -0.02em tracking for a modern, authoritative corporate voice; body/UI and tables: Inter, 400–500 with 1.6 line-height; compact labels, indices and credential badges: JetBrains Mono, 500, uppercase with 0.08em tracking.
- Responsive type uses CSS clamp() from narrow phones to desktop; body target 15–16px with 1.6 line-height. Small metadata uses JetBrains Mono around 10–12px.
- 4/8px spacing rhythm; 1320px content measure; 8/14/20px corner radii.
- Buttons and form controls at least 48px high, 8px minimum spacing.

## Patterns
- Hero: MEGA SAFE, descriptor below, concise value proposition, proposal CTA, services CTA, original emblem.
- Corporate info: readable facts table; separate KDN/PIKM/SSM records.
- Services/sectors: consistent cards and concise descriptions.
- Contact: visible labels, required indicators, native validation, clear WhatsApp/email handoff.
- Footer: consistent brand lockup and navigation.

## Responsive
- Desktop: split hero and multi-column grids.
- Tablet ≤980px: compact header, two-column layouts only when readable, stacked contact section.
- Mobile ≤680px: single-column content, full-width controls, simplified emblem, no horizontal scroll.
- Narrow ≤390px: compact lockup and fluid title sizing.

## Accessibility and performance
- Target WCAG AA contrast (4.5:1 normal text), visible focus and keyboard-operable menus/dialogs.
- Keep skip link, semantic heading order, meaningful alt text and visible form labels.
- Honor `prefers-reduced-motion`; avoid essential drag-only/hover-only interactions.
- Reserve image dimensions and lazy-load non-critical imagery.

## Reference policy
UI UX Pro Max is the primary design guide. 21st.dev is the component-pattern catalogue. ForgeUI, UILora and Uiverse are supplementary inspiration, adapted to this site's plain HTML/CSS stack. Do not copy protected branding or paste React/Tailwind components without a justified framework migration. Mobbin is not needed.
