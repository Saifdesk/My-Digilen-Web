# DIGILAN — Digital Solutions & Technology Website

Static production website for **DIGILAN — Digital Solutions & Technology**, built with Astro, TypeScript, and Tailwind CSS. Designed for zero-backend static hosting on standard shared hosting (including Hostinger `public_html`).

## Technology Stack

- **Astro** (`output: 'static'`) — Static site generation into `dist/`
- **TypeScript** — Strict typing for site configuration and structured content
- **Tailwind CSS** (`@astrojs/tailwind` + `@tailwindcss/forms`) — Custom design system tokens (`Manrope`, `Fragment Mono`, brand palette)
- **@astrojs/sitemap** — Automatic XML sitemap generation (`sitemap-index.xml`)

## Project Structure

```text
digilan-website/
├── public/
│   ├── images/                # Optimized local WebP images
│   ├── favicon.svg            # Brand SVG favicon
│   └── robots.txt             # Search crawler instructions
├── src/
│   ├── components/            # Reusable Header, Footer, Cards, Accordion, Form, etc.
│   ├── config/
│   │   └── site.ts            # Centralized contact, WhatsApp, Formspree & social config
│   ├── data/                  # Services, concept projects, FAQs, and process steps
│   ├── layouts/
│   │   └── BaseLayout.astro   # Shared HTML shell, SEO meta tags, header & footer
│   ├── pages/                 # All 12 static routes (including 404.html)
│   └── styles/
│       └── global.css         # Tailwind directives and base styles
├── .env.example               # Environment variable template
├── astro.config.mjs
├── package.json
├── tailwind.config.mjs
├── tsconfig.json
└── README.md
```

## Routes Generated

- `/` — Home
- `/about/` — About Us
- `/services/` — Services (6 core categories with `Enquire Now` preselection links)
- `/our-work/` — Our Work (filterable Concept / Demo portfolio)
- `/our-work/corporate-business-website/` — Concept Project Detail (plus detail pages for each concept project)
- `/our-process/` — Our Process (7-stage workflow)
- `/faqs/` — Frequently Asked Questions
- `/contact/` — Contact Us (Direct WhatsApp, Phone & Email Hub)
- `/privacy-policy/` — Privacy Policy
- `/terms-and-conditions/` — Terms & Conditions
- `/404.html` — Custom 404 Page

## Configuration Before Production Build

1. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

2. Update `.env` with your real business details:

   - `PUBLIC_SITE_URL` — Your live domain (e.g. `https://digilan.in`) for canonical URLs, Open Graph tags, and `sitemap-index.xml`.
   - `PUBLIC_CONTACT_EMAIL` — Business email address. Enables direct prefilled email enquiries on the Contact page and Footer.
   - `PUBLIC_WHATSAPP_NUMBER` — WhatsApp number with country code (e.g. `+919876543210`). Enables prefilled `https://wa.me/...` links on the Contact page and floating WhatsApp button.
   - `PUBLIC_PHONE_NUMBER` — Business phone number. Enables direct `tel:` calling on the Contact page and Footer.
   - `PUBLIC_BUSINESS_LOCATION` — Defaults to `Remote collaboration for Indian & international clients`.
   - `PUBLIC_LINKEDIN_URL`, `PUBLIC_INSTAGRAM_URL`, `PUBLIC_X_URL` — Optional social links (hidden when empty).

3. Update `public/robots.txt` so the `Sitemap:` line uses your full live domain (for example, `Sitemap: https://yourdomain.com/sitemap-index.xml`).

## Local Development & Build

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check with astro check and build static files into dist/
npm run preview  # Preview the built dist/ site locally
```

## Hostinger Shared Hosting Deployment (`public_html`)

This website outputs pure static HTML, CSS, JavaScript, and images inside `dist/`. No Node.js runtime, VPS, or database is required on Hostinger.

1. Run the production build locally after filling in `.env`:

   ```bash
   npm run build
   ```

2. Open the generated `dist/` folder on your computer.
3. Log in to **Hostinger hPanel** → **Files** → **File Manager** (or connect via FTP/SFTP) and open `public_html/`.
4. Upload the **contents** of `dist/` directly into `public_html/` (do **not** upload the `dist/` wrapper folder, `src/`, `node_modules/`, or any original Stitch ZIP archive).
5. Verify that `index.html` and `404.html` sit directly inside `public_html/` (e.g. `public_html/index.html`).
6. Connect your custom domain in Hostinger hPanel.
7. Enable **SSL (HTTPS)** for your domain in Hostinger hPanel and turn on Force HTTPS if desired.
8. *(Optional for Apache/LiteSpeed 404 routing)* If Hostinger does not automatically serve `404.html`, add this single line to `public_html/.htaccess`:

   ```apache
   ErrorDocument 404 /404.html
   ```

9. Visit every page on your live domain, test mobile navigation, verify the FAQ accordion, portfolio filters, service preselection links, WhatsApp button, and direct Email/Phone links on the Contact page.
