# Shubham Parab Portfolio

Premium engineering portfolio for Shubham Parab, a Full Stack Developer with 4.3+ years of experience in React, Next.js, TypeScript, Java, Spring Boot, and PostgreSQL.

## Technology stack

- Next.js 16.5.3
- React 19.3.1
- TypeScript 5
- Tailwind CSS 4
- React Hook Form and Zod
- CSS transitions for interaction feedback. Motion was evaluated and not added, because the current interactions do not need a separate animation library.
- Vitest and Playwright

## Prerequisites

- Node.js 20.9 or newer
- pnpm 12

## Installation

```bash
pnpm install
```

Copy `.env.example` to `.env.local` and set values as needed.

## Local development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment configuration

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL. Set the real deployed URL before launch. |
| `RESEND_API_KEY` | Server-side Resend API key for the contact form. |
| `CONTACT_TO_EMAIL` | Inbox that receives portfolio inquiries. |
| `CONTACT_FROM_EMAIL` | Verified Resend sender address. |

If Resend is not configured, the form validates input and returns a documented fallback. It does not show a fake success message. Visitors can still email `shubhamp.jobs@gmail.com`.

## Project structure

- `src/app` — routes, metadata, sitemap, robots, and the contact API
- `src/components` — layout, navigation, and shared UI
- `src/features` — homepage sections
- `src/data` — resume-backed content
- `src/config` — site and navigation configuration
- `public/assets` — photograph, resume, and project images

## Design system

Dark theme is the default. Light and system themes are also supported. Tokens live in `src/app/globals.css`.

## Asset management

Keep the supplied photograph, resume PDF, NEXFLOW logo, genuine NEXFLOW demonstration screenshots, and a real UVXCEL screenshot. Do not add generated mockups as if they were product screenshots. The full NEXFLOW demo video stays on the external demonstration link and is not stored in this repository.

## Testing

```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

## Production build

```bash
pnpm build
pnpm start
```

## GitHub Actions

`.github/workflows/ci.yml` installs dependencies, then runs type checks, linting, unit tests, the production build, and Playwright.

## Vercel deployment

1. Import the repository into Vercel.
2. Set the framework preset to Next.js.
3. Use `pnpm install` and `pnpm build`.
4. Add the environment variables from `.env.example`.
5. Set `NEXT_PUBLIC_SITE_URL` to the production domain after the domain is known.
6. Enable preview deployments for pull requests.

Do not treat a deployment as successful until the live URL has been checked.

## Troubleshooting

- Contact form returns 503: configure Resend or use the email link.
- Theme flash: confirm `ThemeProvider` wraps the app and `suppressHydrationWarning` is present on `<html>`.
- Resume download fails: confirm `public/assets/documents/Shubham-Parab-Resume.pdf` exists.
