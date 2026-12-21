# BONTU BALAJI — Developer & Research Portfolio

Personal portfolio for **BONTU BALAJI**, a B.Tech Computer Science Engineering (Artificial Intelligence & Machine Learning) student at Newton School of Technology (S-VYASA), Bengaluru.

## Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS
- **Motion & 3D**: Framer Motion, Three.js, React Three Fiber, Drei
- **Icons & Routing**: Lucide React, React Router DOM
- **Live Data**: GitHub REST API (`BONTHUBALAJI`) with `localStorage` caching and rate-limit handling

## Features

- **Multi-page Architecture**: Home, About, Projects + Dynamic Project Detail pages, Research Lab + Detail pages, Skills + Technology Constellation, Markdown-driven Learning Journey, Contact, and custom 404.
- **Interactive CLI Terminal**: Press `⌘K` / `Ctrl+K` or click **CLI** to query live portfolio data (`help`, `about`, `projects`, `skills`, `github`, `research`, `contact`, `theme`, `goto <page>`, `clear`).
- **Dark & Light Themes**: Persisted theme toggle in the navigation bar.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Customization

- Update personal links (`linkedin`, `resume`, `availability`, `email`) in `src/config/profile.ts`.
- Add new Learning Journey entries as Markdown files with frontmatter inside `src/content/learning/`.
- Optionally copy `.env.example` to `.env.local` to configure `VITE_GITHUB_TOKEN` or `VITE_CONTACT_ENDPOINT`.
