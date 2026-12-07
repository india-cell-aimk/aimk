# Ahilaindiyarmakkalkatchi (AIMK)

Official multi-page static civic portal for **Ahilaindiyarmakkalkatchi (AIMK)** / **அகில இந்தியர் மக்கள் கட்சி**, an all-India political party led by **PMK Senthilkumar**.

## Dedicated Pages

- `index.html` — Home Page (national overview, leader spotlight, portal directory, latest bulletins)
- `about.html` — About the Party (all-India identity, official flag symbolism, National Charter dialog)
- `vision.html` — Vision & Mission (national vision, mission, Six National Policy Pillars)
- `leadership.html` — Party Leadership (Party Leader PMK Senthilkumar, National Executive slots, All-India Wings)
- `committees.html` — State, District & Constituency Committees (filterable all-India zonal directory table)
- `news.html` — Latest News & Announcements (filterable circular & news feed)
- `events.html` — Events & Campaigns (filterable national & state campaign schedule)
- `gallery.html` — Photo & Video Gallery (media filters, photo lightbox dialog, accessible video transcript slots)
- `press-releases.html` — Press Releases (searchable archive table + statement reader dialog)
- `contact.html` — Contact Us (National Secretariat, all-India 28 States + 8 UTs membership & inquiry form, FAQ)
- `social.html` — Social Media Integration (verified channel registry, hashtag copy kit, anti-impersonation advisory)

## Shared Assets

- `styles.css` — Layered CSS (`@layer`) using Sky Blue (`#0099db`), Black (`#111827`), and Red (`#dc2626`) party colors, responsive dropdown navbar, accessible responsive tables, and `:user-invalid` validation styles.
- `script.js` — Shared responsive multi-level navbar, dialog/lightbox manager, live search/filter controllers, accessible form validation, and clipboard helper.
- `assets/party-logo.jpg` & `assets/favicon.svg` — Official party flag/logo and matching favicon.

## Local Preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.
