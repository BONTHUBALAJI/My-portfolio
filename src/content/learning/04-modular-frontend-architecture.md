---
title: Building Modular Frontend Architecture with TypeScript & Live APIs
date: 2026-12-01
topic: Programming Experiments
tags: [TypeScript, React, GitHub API, Architecture]
summary: Designing a clean separation between UI components, API caching services, and markdown-driven content.
---

### Engineering Notes

Focused on frontend software architecture principles:

- Separating **data acquisition** (`services/github.ts`) from **presentation components** so rate-limit handling, caching, and error states remain consistent everywhere.
- Using **Markdown frontmatter** (`import.meta.glob`) for the learning journal so adding a new note only requires dropping a `.md` file into `src/content/learning/`.
