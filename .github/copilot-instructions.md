# Project Guidelines

## Code Style
- Use TypeScript with strict typing; avoid any unless justified.
- Follow Next.js App Router patterns already in app/.
- Prefer import paths using @/* alias when it improves readability for non-relative imports.
- Keep styling in Tailwind utility classes and global tokens defined in app/globals.css.
- Use next/image for local/static images in UI pages.

## Architecture
- This is a single Next.js app-router project rooted at app/.
- app/layout.tsx defines global metadata, font setup, and wraps all routes.
- app/page.tsx is the current home route and baseline component structure.
- app/globals.css holds Tailwind import plus theme variables used across the app.
- next.config.ts is currently minimal; add framework-level config there when needed.

## Build and Test
- Install dependencies: pnpm install
- Start dev server: pnpm dev
- Build production bundle: pnpm build
- Run production server: pnpm start
- Lint: pnpm lint
- There is currently no automated test suite; if adding behavior-heavy features, add tests and a package script.

## Conventions
- Update placeholder metadata in app/layout.tsx when implementing real product pages.
- Keep README focused on project-specific setup and usage (it currently contains create-next-app defaults).
- Preserve ESLint flat-config setup in eslint.config.mjs and ensure new code passes lint before finishing.
- Respect existing light/dark theme variables in app/globals.css when introducing new colors.
