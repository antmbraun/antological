# Antological

Source for https://antological.com, a personal blog built with Astro (migrated from Gatsby). Netlify builds and deploys `main` using `netlify.toml`.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview the production build:
```bash
npm run preview
```

## Project Structure

- `src/content/blog/` - Blog posts in markdown format
- `src/components/` - Astro and React components
- `src/layouts/` - Page layouts
- `src/pages/` - Astro pages (routes)
- `src/styles/` - Global styles
- `public/` - Static assets

## Features

- Blog posts with markdown support
- Tag filtering on the index page
- RSS feed at `/rss.xml`
- Sitemap generation
- Disqus comments
- Google Analytics
- SEO optimization
- Responsive design with Tailwind CSS

