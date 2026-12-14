# MEGA SAFE UI/UX Refresh Implementation Plan

> **For agentic workers:** Use the executing-plans workflow task-by-task and verify each deliverable before continuing.

**Goal:** Refresh the Mega Safe corporate website with a consistent, accessible, conversion-focused design while preserving company records and existing behavior.

**Architecture:** Keep the static HTML/CSS/vanilla JavaScript stack. Extend the shared stylesheet, refine homepage content and form labels, and add Playwright browser smoke tests with GitHub Actions.

**Tech Stack:** HTML5, CSS, vanilla JavaScript, Playwright Test 1.66.0, GitHub Actions.

**Spec:** `docs/design-system/mega-safe-ui-ux.md`

## Constraints
- Display title MEGA SAFE; descriptor SECURITY SERVICES SDN BHD.
- KDN date remains SINCE 2014; SSM incorporation remains SINCE 2003.
- Preserve supplied assets and factual corporate data.
- Do not modify the separate Generali OneForm Supabase project.
- No paid tools, Mobbin purchase or unnecessary framework migration.

## Tasks
- [x] Inspect repository tree, clean Git status, page structure and shared CSS/JS.
- [x] Establish design tokens and responsive shared styling.
- [x] Correct homepage brand hierarchy, CTA and visible quotation form labels.
- [x] Add Playwright smoke tests for title hierarchy, credentials, navigation, mobile overflow, form and lightbox.
- [x] Add GitHub Actions quality workflow.
- [ ] Run tests, review diff, open PR, merge after checks and verify live deployment.
