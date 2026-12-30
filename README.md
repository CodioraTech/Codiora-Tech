# Codiora Tech Website

Official Next.js (Pages Router) website for **Codiora Tech** ([codioratech.com](https://codioratech.com)) — a software development and AI engineering company based in Dhaka, Bangladesh.

## Stack

- **Framework:** Next.js 16 (Pages Router) & React 19
- **Styling:** Tailwind CSS 3 (`Manrope` headings + `Inter` body via `next/font/google`)
- **Motion & 3D:** Framer Motion (`prefers-reduced-motion` aware), Three.js / React Three Fiber (desktop-only lazy loaded)
- **AI Assistant:** `/api/chat` powered by Google Gemini (`gemini-2.5-flash`) with Upstash Redis sliding-window rate limiting
- **Forms:** EmailJS (`@emailjs/browser`) for `/contact`, `/partner-apply`, and `/counseling`
- **QA & Testing:** ESLint, Playwright, and `@axe-core/playwright` WCAG AA accessibility checks

## Getting Started

```bash
npm install
cp .env.example .env.local
# Populate required variables in .env.local
npm run dev
```

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local development server (`http://localhost:3000`) |
| `npm run build` | Build production bundle and prerender all routes |
| `npm run start` | Run production build locally |
| `npm run lint` | Run ESLint across `pages/`, `components/`, and `lib/` |
| `node scripts/generate-sitemap.js` | Regenerate `public/sitemap.xml` from data modules |
| `npm run validate:sitemap` | Verify `public/sitemap.xml` matches built routes 1:1 |
| `npm run test:smoke` | Run Playwright smoke and WCAG accessibility tests |

## Environment Variables

Configure these in `.env.local` (development) and Vercel Project Settings (production):

- `GEMINI_API_KEY` *(server-only, required for AI chatbot)*
- `UPSTASH_REDIS_REST_URL` *(server-only, recommended for production serverless rate limiting)*
- `UPSTASH_REDIS_REST_TOKEN` *(server-only, recommended for production serverless rate limiting)*
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` *(required for contact & inquiry forms)*
- `NEXT_PUBLIC_EMAILJS_SERVICE_ID` *(required for contact & inquiry forms)*
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` *(required for contact & inquiry forms)*
- `BEHIND_CLOUDFLARE` *(optional, set `true` only when proxied behind Cloudflare)*

## Deployment (Vercel)

1. Connect the GitHub repository to Vercel with framework preset **Next.js**.
2. Configure all required environment variables above for Production and Preview environments.
3. Merge the feature branch into `main` (or preview via PR deployment first) to trigger automatic build and deployment.
