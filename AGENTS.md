# igor-rodrigues-portfolio

Personal portfolio built with React + Vite + Tailwind CSS.

## Development Server

Run `npm run dev`. The server always runs on port **8443** (`strictPort` is enabled, so it fails instead of picking another port if 8443 is busy).

- Local URL: http://localhost:8443
- Hot reload: Changes to source files are reflected immediately

## Project Structure

- `src/main.tsx` - React entrypoint; imports `src/index.css` and mounts `src/App.tsx` into the `#root` element
- `src/App.tsx` - App shell: sidebar (desktop) / top bar + full-screen menu (mobile), PT/EN toggle, hash routing, 1–5 keyboard shortcuts
- `src/router.ts` - Tiny hash router (`#/sobre`, `#/projetos`); maps old one-page anchors (`#contato`, etc.) to the new pages
- `src/pages/` - One component per page: `Home`, `About` (`#/sobre`), `Journey` (`#/trajetoria`), `Projects` (`#/projetos`), `Skills` (`#/habilidades`)
- `src/components/` - Shared UI (`PageHeader`, `NextLink`, `ContactPanel`, `ProjectArt` (one SVG illustration per project), `OrbitBadge`, `Icon`, ...)
- `src/data.ts` - Non-translated data: contact links, page order, jobs with dates, certifications, tech stack
- `src/i18n.ts` - All page copy in Portuguese and English; `src/i18n-context.ts` exposes it via `useI18n()`
- `src/index.css` - Global CSS entrypoint, Tailwind CSS v4 import and theme tokens (`ground`, `paper`, `lime`)
- `src/imports/` - Resume PDFs (`Igor Rodrigues.pdf` in PT, `Igor Rodrigues - EN.pdf` in EN)
- `index.html` - Vite HTML shell containing the `#root` element and loading `src/main.tsx`
- `package.json` - Project dependencies and the Vite build, development, preview, and formatting scripts
- `vite.config.ts` - Vite configuration with React and Tailwind CSS v4 plugins plus the `@` alias for `src`
- `.mise.toml` - Toolchain versions for Node.js and pnpm

## Dependencies

- Runtime: React 19 and React DOM 19
- Styling: Tailwind CSS v4 with the `@tailwindcss/vite` plugin
- Build tooling: Vite 8, TypeScript 5.7, and `@vitejs/plugin-react`
- Formatting: oxfmt

## Styling

This project uses **Tailwind CSS v4** through the `@tailwindcss/vite` plugin configured in `vite.config.ts`. `src/index.css` imports Tailwind with `@import 'tailwindcss';`. Use Tailwind utility classes directly in JSX and put global CSS or Tailwind v4 theme customization in `src/index.css`. This scaffold does not need a Tailwind config file or PostCSS config.

`src/main.tsx` imports `src/index.css`, so global font wiring belongs in `src/index.css`. Keep CSS `@import` statements first, then add any `@font-face` rules and font-family defaults there.

## Internationalization

Every user-facing string lives in `src/i18n.ts` under both `pt` and `en`. When adding copy, add it to both languages; TypeScript enforces that the two dictionaries share the same shape.

## Code quality

- Use double quotes for strings containing apostrophes (`"We're here to help"`), or escape them in single-quoted strings. An unescaped apostrophe in a single-quoted string breaks the build.
- Ensure JSX tags are closed and braces are balanced.
- Export components as default exports.
