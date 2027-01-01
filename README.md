# Naufal Saputra — Portfolio

Personal engineering portfolio for [naufalsaputra.dev](https://naufalsaputra.dev/),
built with React 19, Vite, and Tailwind CSS.

Featured work: **Sakuin** (local-first personal finance, Flutter),
**Nyatat** (local-first Markdown workspace, Tauri + Rust, 201 automated tests),
**Noctis** (native Rust/Win32 desktop pet, 11.25 MB smoke-test RAM), and
**Apex Island** (Windows Dynamic Island overlay).

## Develop

```bash
npm ci
npm run dev
```

## Verify

```bash
npm run lint
npm run build
```

CI runs lint and the production build on every push to `main` and every
pull request (`.github/workflows/ci.yml`).

## Notes

- Content lives in `src/data/portfolio.js`; proof metrics there are static
  and verified against GitHub by hand. The site intentionally does not call
  the GitHub API from the visitor's browser, because unauthenticated rate
  limits turned the profile card into an error message.
- The downloadable CV is `public/cv-naufal-saputra.pdf`.
- Palette follows this project's own obsidian + cobalt design system.
