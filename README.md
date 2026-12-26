# [Clinic Demo Model] — Static Multilingual Clinic Website

A mobile-first, static informational website for **[Clinic Demo Model]**, a **[TYPE]** clinic in **Pune, Maharashtra**.  
Built with **pure HTML, CSS, and vanilla JavaScript** — no backend, no database, no build tools.

## Features

- **Languages:** English (`en`), Marathi (`mr`), and Hindi (`hi`) with a persistent switcher on every page (saved in browser `localStorage`).
- **Typography:** Uses `Noto Sans` and `Noto Sans Devanagari` for clear Devanagari rendering and comfortable reading sizes.
- **Single Source of Truth for Rates:** All service names (3 languages) and a **single price per service** live in `data/rates.js`, so English, Marathi, and Hindi can never show different amounts.
- **7 Pages:**
  1. `index.html` — Home (starts with **Know Your Doctor**, followed by prominent **View Rate Card** CTA, services summary, timings, contact, and emergency note)
  2. `rate-card.html` — Rate Card grouped into Consultation, Procedures, Investigations, and Facilities with live search across all 3 languages, "last updated" date, and print-friendly layout
  3. `services.html` — Factual overview of clinic services
  4. `registration.html` — Clinic registration details and certificate image
  5. `patient-rights.html` — Itemised billing, written consent for non-emergency cost increases, patient rights, and grievance contact
  6. `contact.html` — Address, Google Map embed, timings, click-to-call, WhatsApp, and emergency note
  7. `privacy-policy.html` — Static-site privacy policy
- **Accessibility & Speed:** Large readable text, high contrast, ≥48px tap targets for elderly patients, semantic HTML, skip link, lightweight assets.
- **Local SEO:** Meta descriptions, Open Graph tags, `MedicalClinic` JSON-LD structured data in `index.html`, `robots.txt`, and `sitemap.xml`.

---

## Before Publishing: Replace All Placeholders

No doctor details, rates, qualifications, phone numbers, or registration numbers have been invented. Replace every bracketed placeholder:

1. **Doctor, clinic, timings, and contact text (all 3 languages):**
   - Edit `js/i18n.js` (`en`, `mr`, and `hi` sections).
   - Remove the demo `placeholder-note` banner `<p class="placeholder-note">...</p>` from the HTML pages once verified.
2. **Phone & WhatsApp links:**
   - Search and replace `tel:+910000000000` and `https://wa.me/910000000000` across the HTML files with the clinic's real number.
   - Replace `mailto:clinic@clinic-placeholder.example` and `mailto:grievance@clinic-placeholder.example` with real email addresses.
3. **Images:**
   - Replace `assets/doctor-placeholder.svg` with the doctor's photograph (or update the `<img src="...">` in `index.html` to a `.jpg`/`.webp` file).
   - Replace `assets/certificate-placeholder.svg` with a clear scan/photo of the clinic registration certificate (or update the `<img src="...">` in `registration.html`).
4. **Google Map embed:**
   - In `contact.html`, replace the `<iframe>` `src` URL with the clinic's exact pin from Google Maps (**Share → Embed a map**).
5. **Brand Colour (`[COLOUR]`):**
   - Edit `--color-primary`, `--color-primary-dark`, and `--color-primary-light` at the top of `css/styles.css`.
   - Default is a calm, high-contrast deep teal (`#0b6e69`).
6. **Local SEO URLs:**
   - Update the `https://[your-clinic-domain.example]/` domain placeholder in `index.html` (JSON-LD), `robots.txt`, and `sitemap.xml`.
   - Fill in the street address, postal code, and telephone in the JSON-LD block in `index.html`.

---

## How to Update Rates

Open **`data/rates.js`**:

1. Update `lastUpdated` to today's date in `YYYY-MM-DD` format (for example `"2026-12-26"`).
2. For each service item, change `price` from `"[₹ —]"` to a plain number (for example `500` or `1200`).
   - Do **not** type separate prices per language — the site automatically formats that single number as `₹500` / `₹1,200` across English, Marathi, and Hindi.
3. Update the `name` and `notes` (inclusions and exclusions) for `en`, `mr`, and `hi`.
4. To add a new service, copy an existing `{ id, price, name, notes }` object inside the right category (`consultation`, `procedures`, `investigations`, or `facilities`) and give it a unique `id`.
5. Save the file and re-upload/push it to your host.

---

## How to Preview Locally

Double-click `index.html` in your file explorer — because `data/rates.js` and `js/i18n.js` load via standard `<script>` tags, the entire site (including language switching and rate card search) works even over `file://` without a local server.

---

## How to Deploy (Free Static Hosting)

### Option A: GitHub Pages
1. Create a GitHub repository and upload all files/folders from this directory.
2. Go to **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
4. Your site will be live at `https://<username>.github.io/<repo-name>/`.

### Option B: Netlify (Drag & Drop)
1. Sign in to [Netlify](https://app.netlify.com/).
2. Go to **Sites → Add new site → Deploy manually**.
3. Drag and drop this project folder onto the upload area.
4. Netlify gives you a live HTTPS URL immediately. To update rates later, drag the updated folder in again (or connect a GitHub repo for automatic updates).

### Option C: Cloudflare Pages
1. Sign in to Cloudflare Dashboard → **Workers & Pages → Create → Pages**.
2. Upload the folder directly (or connect a GitHub repository).
3. No build command or output directory is required (leave both blank / root).

After deploying, update your live domain URL in `robots.txt`, `sitemap.xml`, and `index.html` (JSON-LD), and consider creating/verifying a **Google Business Profile** for local search visibility in Pune.
