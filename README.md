# Ayan Bagawan — Developer Portfolio

Personal developer portfolio for **Ayan Bagawan**, B.Tech Computer Science and Engineering (AI & ML) student at REVA University, Bengaluru.

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 (Dark-first `#09090B` + Light theme support)
- **Icons**: Lucide React
- **Animation**: Motion (`motion/react`) with `prefers-reduced-motion` support

## Customization Guide

All personal details, social links, skills, and projects live in a single configuration file:

`src/config/portfolio.ts`

1. **Profile Photograph**: Place your image inside `public/` (e.g., `public/profile.jpg`) and set `personal.profileImageUrl: '/profile.jpg'`.
2. **Resume PDF**: Place your resume at `public/resume.pdf` (or update `resume.pdfPath`). The Resume section automatically detects whether the PDF is present and displays a helpful setup guide until added.
3. **Contact & Social Links**:
   - Set `social.email` to enable direct `mailto:` links.
   - Set `social.linkedInUrl` to activate LinkedIn links in the Hero, Contact, and Footer sections.
   - Set `social.contactFormEndpoint` (for example, a Formspree or Web3Forms endpoint) to enable live email delivery from the Contact form.
4. **Project URLs**: Update `githubUrl` and `liveDemoUrl` on any item in `projects` as repositories and deployments are published.

## Local Development

```bash
npm install
npm run dev
```

## Verification & Build

```bash
# Run unit tests
npx --yes tsx --test src/utils/portfolio.test.ts

# Type check & production build
npm run lint
npm run build
```

## Deployment

Deploy the static `dist/` output produced by `npm run build` to Vercel, Netlify, GitHub Pages, or Cloudflare Pages. Configure single-page-app routing rewrites to `index.html` if you want direct deep-link handling on unknown paths to display the built-in 404 view.
