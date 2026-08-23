# Premium Business Website Template

A modern, production-ready, highly-optimized business website template designed for freelance web designers to use for clients. 

This template is built with **zero frameworks** (HTML5, CSS3, Vanilla JavaScript) and is designed to be hosted entirely on **GitHub Pages**.

## Features

- **Premium Aesthetic**: Minimalist layout with glassmorphism, subtle gradients, and elegant typography.
- **Zero Frameworks**: No React, Next.js, or complex build processes required.
- **GitHub Pages Ready**: Completely static structure, relative paths.
- **Light/Dark Mode**: Built-in theme switcher utilizing CSS variables and LocalStorage.
- **Intersection Animations**: Beautiful scroll-reveal animations that respect reduced-motion preferences.
- **SEO & Accessibility Optimized**: Semantic HTML, ARIA attributes, structured data ready.

## Project Structure

```text
/
├── index.html       # Main landing page
├── 404.html         # Custom error page
├── robots.txt       # Search engine crawler instructions
├── sitemap.xml      # XML Sitemap
├── README.md        # This file
├── css/
│   └── style.css    # Central stylesheet with variables
└── js/
    └── script.js    # Logic for theme, modal, animations
```

## How to Customize

Customization is intentionally simple. Open `css/style.css` and look for the `/* BRAND CUSTOMIZATION */` section at the very top. 

### 1. Colors & Branding
Modify the CSS variables in the `:root` pseudo-class for the Light Theme, and in the `[data-theme="dark"]` selector for the Dark Theme:
```css
:root {
  --bg-color: #F7F8FA;
  --text-primary: #111318;
  --accent-color: #4F46E5; /* Change this to the client's primary brand color */
  /* ... */
}
```

### 2. Typography
The default font stack relies on system fonts for maximum performance. If the client requires a specific Google Font, include the `<link>` tag in `index.html` and update the `--font-family` variable in `style.css`.

### 3. Content
Open `index.html` and update:
- **Title and Meta description** (look for `<!-- CHANGE CLIENT SEO METADATA HERE -->`)
- **Logo text** (`<!-- CHANGE CLIENT NAME/LOGO HERE -->`)
- **JSON-LD Schema** (in the `<head>`)
- **Contact Form** (Update the Formspree URL or adjust the form logic)

### 4. Case Studies
The case study modal data is located inside `js/script.js`. Look for the `projectsData` object and update it with the client's actual case studies.

## How to Deploy to GitHub Pages

1. **Create a Repository:** Go to GitHub and create a new public repository (e.g., `client-website`).
2. **Upload Files:** Upload all the files from this folder directly into the root of the repository.
3. **Configure Pages:** 
   - Go to the repository **Settings**.
   - Click on **Pages** in the left sidebar.
   - Under **Build and deployment**, select **Deploy from a branch**.
   - Select `main` (or `master`) branch, and the `/ (root)` folder.
   - Click **Save**.
4. **Done:** In a few minutes, your site will be live at `https://yourusername.github.io/client-website/`.

## Best Practices
- **Images:** Replace placeholder backgrounds with highly-optimized WebP or AVIF images. Use the `loading="lazy"` attribute on images below the fold.
- **Contact Form:** Since GitHub Pages doesn't support backend code, we recommend using a service like [Formspree](https://formspree.io) or Netlify Forms.

---
*Built with intention.*
