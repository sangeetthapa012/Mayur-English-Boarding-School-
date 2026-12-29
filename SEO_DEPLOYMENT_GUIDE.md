# Mayur English Boarding School — Content, SEO & Deployment Guide

This website is built with pure **HTML5, CSS3, and Vanilla JavaScript** (no React, TypeScript, Angular, or required paid services). It can be deployed directly to **GitHub Pages** or **Cloudflare Pages**.

## 1. Updating Official School Content

Open **`assets/js/school-data.js`** in any text editor to update unverified placeholders in one place:

- Official logo: replace `favicon.svg` and the inline crest SVG in `index.html` with your official logo file.
- Statistics (`totalStudents`, `qualifiedTeachers`, `yearsExperience`, `academicPrograms`): enter verified numeric values so animated counters count up automatically; leave empty or text placeholders while awaiting verification.
- Academic levels, teaching approach, examination system, and calendar dates.
- Principal's message, name, designation, and official portrait image path.
- Faculty directory profiles and photos.
- Facilities list (confirm each facility before removing placeholder notes).
- Results, SEE records, awards, and certificates.
- News, events, photo gallery items, and video gallery entries.
- Verified address, telephone numbers, official email, Google Maps embed URL, and social media URLs.

## 2. Connecting Admission & Contact Forms

The admission enquiry form and contact form perform client-side validation and show a clear confirmation message. Because static sites cannot send emails directly, connect the `formEndpoint` setting in `assets/js/school-data.js` to your preferred backend or free form service (for example: Formspree, Web3Forms, Basin, or Cloudflare Workers + email API).

## 3. SEO Setup Before Going Live

1. Update `<link rel="canonical" href="..." />` and `og:url` in `index.html` with your verified official domain.
2. Update `robots.txt` by uncommenting and editing the `Sitemap:` URL.
3. Replace `https://YOUR-OFFICIAL-DOMAIN.example` in `sitemap.xml` with your live domain and submit it in Google Search Console.
4. Add verified phone, email, postal code, opening hours, and `sameAs` social URLs inside the `EducationalOrganization` JSON-LD block in `index.html`.

## 4. Deploying to GitHub Pages

1. Push the project files (`index.html`, `404.html`, `favicon.svg`, `robots.txt`, `sitemap.xml`, and `assets/`) to a GitHub repository.
2. Open **Settings → Pages**.
3. Set Source to **Deploy from a branch**, pick `main` and `/ (root)` (or configure GitHub Actions to deploy the built `dist/` folder), then click **Save**.
4. All asset links use relative paths (`./assets/...`), so repository subpaths work automatically.

## 5. Deploying to Cloudflare Pages

1. Connect the repository in **Cloudflare Dashboard → Workers & Pages → Create → Pages**.
2. If deploying the static root directly: leave **Build command** blank and set **Build output directory** to `/`.
3. If deploying via Vite build: set **Build command** to `npm run build` and **Build output directory** to `dist`.
