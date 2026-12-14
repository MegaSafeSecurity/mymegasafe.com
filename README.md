# MEGA SAFE — Corporate Website

Responsive static corporate website for Mega Safe Security Services Sdn Bhd, built with semantic HTML, CSS and vanilla JavaScript.

## Brand lockup
- Primary title: **MEGA SAFE**
- Descriptor directly below: **SECURITY SERVICES SDN BHD**
- KDN credential: **SINCE 2014**
- SSM incorporation record: **SINCE 2003** (kept separate from the KDN licence date)

Original supplied logo, company photographs and documents remain in `assets/mega-safe/`.

## Pages
- `index.html` — homepage, leadership message, company information, services, sectors, credentials, media and proposal request.
- `pages/our-company.html`, `pages/our-services.html`, `pages/management-organisation.html`, `pages/our-office.html`, `pages/projects-experience.html`, `pages/vision-mission.html`.

## Design and QA
Premium corporate security direction: midnight navy, warm gold, ivory surfaces, readable typography, clear hierarchy and responsive cards. UI UX Pro Max is the primary design reference; 21st.dev is the component catalogue, while ForgeUI, UILora and Uiverse are supplementary inspiration. Components are adapted to the existing HTML/CSS stack rather than importing React/Tailwind code. Mobbin is not required.

The repository includes Playwright smoke tests and GitHub Actions checks. Run locally:

```bash
npm install --no-save --no-package-lock @playwright/test@1.66.0
npx playwright install chromium
npx playwright test
```

The checks cover brand hierarchy, KDN/SSM date labels, navigation, page loading, mobile overflow, form labels/validation and the media lightbox.

## Quotation request
The form validates required customer details and prepares a WhatsApp request. It also supports a `mailto:` draft and the existing Google Form. This static website does not use Supabase; do not place database credentials or secrets in front-end files.
