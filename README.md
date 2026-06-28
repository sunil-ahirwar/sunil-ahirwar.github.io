# Sunil Ahirwar Consulting Portfolio Site

This folder contains a ready-to-deploy static website for Sunil Ahirwar's consulting portfolio.

## Quick start
1. Save the `site/` folder to your local machine preserving subfolders `css/`, `js/`, and `assets/images/`.
2. Replace placeholder images in `site/assets/images/` with optimized WebP/JPEG files.
3. (Optional) Update contact email in `site/contact.html`.

## Deploy
- **GitHub Pages**: Push the `site/` folder to a repository and enable Pages from the `main` branch `/docs` folder or use the `gh-pages` branch.
- **Netlify**: Drag-and-drop the `site/` folder into Netlify or connect a Git repo and set the publish directory to `site/`.

## Contact form
The included contact form uses a placeholder JS alert. Replace with one of:
- **Netlify Forms**: Add `netlify` attributes to the form and deploy to Netlify.
- **Formspree**: Change the form `action` to Formspree endpoint.
- **Serverless**: Implement a simple serverless function (AWS Lambda, Netlify Functions) to accept POST requests.

## Files included
- `index.html`, `about.html`, `contact.html`, `services.html`, service detail pages.
- `css/styles.css`, `js/scripts.js`.
- `assets/images/placeholder.txt`.

## Create ZIP locally
From the parent directory run:
```bash
zip -r sunil_ahirwar_portfolio_site.zip site
