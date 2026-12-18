# HYDROVA: Responsive Product Landing Page (Bootstrap 5 Edition)

A zero-build-step responsive product landing page and company profile for **HYDROVA**, rebuilt with **HTML5 + CSS3 + Bootstrap 5.3 + Vanilla JavaScript + AOS**.

## Technology Stack

- **HTML5** semantic document structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<address>`, `<footer>`)
- **Bootstrap 5.3.3** (grid, utilities, and accessible Modal component via jsDelivr CDN)
- **Custom CSS3** (`css/styles.css`) overriding Bootstrap custom properties with HYDROVA design tokens and WCAG AA contrast ratios
- **Vanilla JavaScript** (`js/main.js`) for sticky header scroll shadow, overlay mobile dropdown menu, and dynamic Bootstrap 5 modal content
- **AOS 2.3.4** (`data-aos="fade-up"`, `once: true`, disabled automatically under `prefers-reduced-motion: reduce`)
- **Google Fonts** (`Playfair Display` and `Inter`)

## Running Locally

No installation or build step is required.

Option 1 (open directly):
Open `index.html` in any browser.

Option 2 (local static server, recommended):
```bash
cd /Users/mymac/Dev/Gradin/Bootstrap5
python3 -m http.server 8080
```
Then open `http://127.0.0.1:8080` in your browser.

## Project Structure

```text
Bootstrap5/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── images/
│   ├── awards/
│   │   ├── award-popular-brand.jpg
│   │   ├── award-top-brand.jpg
│   │   └── award-top-innovation.jpg
│   ├── hero/
│   │   └── hydrova-hero.jpg
│   └── products/
│       ├── feature-colors.jpg
│       ├── feature-durability.jpg
│       ├── feature-sizes.jpg
│       └── feature-warranty.jpg
└── README.md
```
