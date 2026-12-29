# Graphic Designer Portfolio Template

A clean, lightweight portfolio website built with plain **HTML, CSS, and JavaScript**—no frameworks, build steps, or external dependencies. Ready to deploy directly on **GitHub Pages**.

## Files

- `index.html` — Page structure and placeholder text
- `style.css` — Light, Apple-inspired layout, typography, responsive grids, and reduced-motion styles
- `script.js` — Mobile menu, active nav state, fade-and-rise reveals, automatic image loading, and lightbox preview
- `images/` — Folder where you drop your portfolio images

---

## 1. How to Add Your Images

Each light grey placeholder displays the exact filename it expects. Place matching image files inside the `images/` folder and refresh the page—the placeholder is replaced **automatically**.

### Recommended Filenames & Ratios

| Section | Filename | Aspect Ratio | Suggested Size |
| --- | --- | --- | --- |
| About me | `portrait.jpg` | `4:5` | `1000 × 1250 px` |
| Logofolio | `logo-01.jpg` – `logo-06.jpg` | `1:1` (displayed uncropped, max `500 px`) | `500 × 500 px` |
| Brand Identity 01 | `brand-01-main.jpg` | `16:10` | `1920 × 1200 px` |
| Brand Identity 01 | `brand-01-detail-1.jpg`, `brand-01-detail-2.jpg` | `4:3` | `1200 × 900 px` |
| Brand Identity 02 | `brand-02-main.jpg` | `16:10` | `1920 × 1200 px` |
| Brand Identity 02 | `brand-02-detail-1.jpg`, `brand-02-detail-2.jpg` | `4:3` | `1200 × 900 px` |
| Brand Identity 03 | `brand-03-main.jpg` | `16:10` | `1920 × 1200 px` |
| Brand Identity 03 | `brand-03-detail-1.jpg`, `brand-03-detail-2.jpg` | `4:3` | `1200 × 900 px` |
| Social Media Posts | `social-01.jpg` – `social-15.jpg` | `4:5` (fits `1:1` and `9:16` without cropping) | `1080 × 1350 px` |
| Brochures | `brochure-01.jpg` – `brochure-04.jpg` | `4:3` (displayed uncropped in a `2 × 2` grid) | `2000 × 1500 px` |

> **Tip:** Filenames are **case-sensitive** on GitHub Pages (use lowercase `logo-01.jpg`, not `Logo-01.JPG`). To use `.png` or `.webp` instead of `.jpg`, update the matching `src` and `data-filename` values in `index.html`.

### How to Add More Social Media Posts

The **Social media posts** section currently shows 15 posts (`social-01.jpg` – `social-15.jpg`) inside `.social-grid`. To add more:

1. Place your new image file in `images/` (for example, `social-16.jpg`).
2. Copy one of the existing `<button>` blocks inside `<div class="social-grid">` in `index.html` and update its number, filename, caption, and `alt` text:

```html
<button type="button" class="media-slot ratio-portrait" data-gallery="social" data-filename="social-16.jpg" data-ratio="4:5" data-caption="Social Post 16 — Campaign Title" aria-label="View larger: social-16.jpg">
  <img src="images/social-16.jpg" alt="Social media post 16" loading="lazy" decoding="async">
  <span class="placeholder-content" aria-hidden="true">
    <span class="placeholder-filename">social-16.jpg</span>
    <span class="placeholder-meta">4:5</span>
  </span>
</button>
```

3. Refresh the page. The responsive grid (3 columns on desktop, tablet, and phone, with tighter gaps on phones) and the lightbox **Next / Previous** buttons include the new post automatically. Any square (`1:1`), `4:5`, or vertical (`9:16`) image is shown in full without cropping (`object-fit: contain`).

---

## 2. How to Edit Text

Open `index.html` in any code editor and replace the obvious placeholders:

- **Page title & name:** `<title>`, `.nav-brand`, `.hero-title`, and footer copyright
- **Landing headline:** `.hero-subtitle`
- **About me:** `.about-lead`, `.about-text`, and the list items under **Skills** and **Tools**
- **Logofolio:** Update `alt` text and `data-caption` attributes for each logo slot
- **Brand identity:** Replace `.project-title`, `.project-description`, `alt`, and `data-caption` for Projects 01–03
- **Social media posts:** Update `alt` text and `data-caption` for `social-01.jpg`–`social-15.jpg`
- **Brochures:** Replace `.brochure-title`, `.brochure-meta`, `alt`, and `data-caption`
- **My info:** Update your email (`mailto:`), phone (`tel:`), location, and social profile URLs

---

## 3. Colors & Design Notes

The theme uses a pure light palette defined at the top of `style.css`:

- Background: `#FFFFFF`
- Placeholder surface: `#F5F5F7`
- Primary text: `#1D1D1F`
- Secondary text: `#6E6E73`
- Accent blue: `#0066CC`

---

## 4. Preview Locally

You can open `index.html` directly in a browser, or run a lightweight local server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

---

## 5. Deploy to GitHub Pages

1. Create a new repository on GitHub and push all files (`index.html`, `style.css`, `script.js`, `README.md`, and `images/`).
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
4. Your site will be live shortly at `https://<your-username>.github.io/<repo-name>/`.

All asset paths are relative (`style.css`, `script.js`, `images/...`), so it works cleanly on both user sites and project subpath sites.
