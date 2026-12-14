# Coding Agent Instructions — MEGA SAFE Website

Before editing this repository, read:
- `docs/design-system/mega-safe-ui-ux.md`
- `docs/superpowers/plans/2026-12-14-mega-safe-uiux-refresh.md`

## Non-negotiable brand rules
- Display title: **MEGA SAFE**.
- Descriptor directly below: **SECURITY SERVICES SDN BHD**.
- KDN licence date: **SINCE 2014**.
- SSM incorporation date: **SINCE 2003**.
- Preserve the official supplied logo and original company photographs.

## Implementation rules
- This is a static HTML/CSS/vanilla JavaScript website. Do not migrate frameworks without an explicit project requirement.
- Keep existing pages, relative asset paths, contact details, and working form handoffs intact.
- Do not add API keys, credentials, service-role keys or secrets to browser code.
- The separate Generali OneForm Supabase project is not part of this repository; do not change its database.
- Keep UI responsive, keyboard-operable, readable at 200% zoom, and compatible with reduced motion.
- Form fields need visible labels; placeholders are examples only.

## Quality gate
Run `npm install --no-save --no-package-lock @playwright/test@1.66.0`, `npx playwright install chromium`, and `npx playwright test` before reporting completion. Fix failures and rerun. GitHub Actions runs the same browser checks on pushes and pull requests. Never report a test as passing without its current output.
