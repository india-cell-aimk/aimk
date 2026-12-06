# Ahilaindiyarmakkalkatchi (AIMK)

A clean, accessible, responsive static website for **Ahilaindiyarmakkalkatchi (AIMK)**.

## Files

- `index.html` — Semantic HTML5 single-page portal covering Vision, Six Policy Pillars, Leadership placeholders, Updates, FAQ, Party Charter modal (`<dialog>`), and Membership Pledge form.
- `styles.css` — Modern layered CSS (`@layer`), civic color palette, responsive layout, native `:user-invalid`/`:user-valid` validation styling, reduced-motion support, and high-contrast focus indicators.
- `script.js` — Responsive navigation popover/inline measurement, Charter modal controls, and accessible form validation with `aria-invalid` and live-region announcements.
- `assets/party-logo.jpg` & `assets/favicon.svg` — Official party logo and matching flag favicon.

## Customizing Before Publishing

1. **Leadership (`#leadership`)**: Replace the `[Official Name Placeholder]` entries and initials in `index.html` with verified office-bearer names, titles, and photos.
2. **Contact Details (`<footer>`)**: Update the Central Secretariat address, email address, and helpline number in `index.html`.
3. **Membership Form (`#join`)**: The form currently validates inputs locally in the browser. Point `action` / `fetch()` in `script.js` to your form backend (e.g., Formspree, Netlify Forms, or an official API endpoint) to collect live submissions.
4. **GitHub Pages**: Push to `main` and enable **Settings → Pages → Deploy from a branch (`main` / `/root`)**.

## Local Preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in a browser.
