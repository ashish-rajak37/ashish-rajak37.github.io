# ASHISH — THE SERIES

A cinematic, streaming-inspired portfolio for **Ashish Rajak**, a full-stack developer building modern, responsive web experiences with React and JavaScript.

Every section is an episode, every project is an Original, and the whole site plays like a series.

> A personal portfolio with a fictional streaming-platform look. It is not affiliated with Netflix or any other streaming service and uses none of their logos.

## Run it locally

Requires **Node.js 18+**.

```bash
npm install
npm run dev
```

Open the URL Vite prints, usually `http://localhost:5173`.

Production build:

```bash
npm run build
npm run preview
```

The static site is written to `dist/` and can be deployed to Vercel, Netlify, GitHub Pages or any static host.

## Update the content

All portfolio content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts).

| To change | Edit |
| --- | --- |
| Name, intro, location, LinkedIn, GitHub | `profile` |
| Projects | `projects` |
| Achievements and certifications | `achievements`, `certifications` |
| Skills and evidence | `skillCategories`, `skillEvidence` |
| Journey seasons and episodes | `seasons` |
| Top 10 row | `topPicks` |
| Play Intro reel | `introSlides` |
| Viewer profile order | `viewerProfiles` |

The profile photo is refreshed automatically by `npm run images`. The fetcher first tries the LinkedIn profile page and LinkedIn's authenticated profile-picture endpoint, then falls back to the GitHub avatar. Because LinkedIn blocks anonymous profile scraping, export your own browser cookie before running it:

```bash
set LINKEDIN_COOKIE=your_linkedin_session_cookie
npm run linkedin:photo
npm run images
```

You can also override the profile URL or GitHub username:

```bash
set LINKEDIN_PROFILE_URL=https://www.linkedin.com/in/ashish-rajak37/
set GITHUB_USERNAME=ashish-rajak37
```

Certificate images live in `certificates/` and are published to `public/assets/certificates/`. Their metadata and links are configured in `src/data/portfolio.ts`.

## Stack

React 18, TypeScript, Vite 6, Tailwind CSS 4, Framer Motion 11 and Lenis.

## Accessibility and performance

- `prefers-reduced-motion` is respected.
- Hover effects only run on precise-pointer devices.
- The custom cursor appears only with a mouse or trackpad.
- Overlays close with Escape, and the highlight reel supports Space and the arrow keys.

## Keyboard shortcuts

- **Opening:** Enter or Escape skips it.
- **Play Intro:** Space pauses, arrow keys change slides, Escape closes.
- **Project and resume overlays:** Escape closes.
