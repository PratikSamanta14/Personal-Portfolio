# Pratik Samanta — Personal Portfolio

A responsive, interactive portfolio for Pratik Samanta, a Computer Science Engineering student and software developer focused on AI/ML and full-stack products. It brings together project case studies, career milestones, writing, piano covers, and contact options in one dark, motion-rich experience.

## Portfolio Sections

The page presents these sections in order:

1. **Home** — An animated introduction, role highlights, portrait, resume actions, and a 3D visual.
2. **Developer Terminal** — An interactive shell with commands for exploring portfolio information.
3. **About** — Background, engineering principles, and development approach.
4. **Skills & Foundations** — Languages, AI/ML and GenAI, web and backend, and blockchain and IoT skills.
5. **Featured Projects** — Project cards with technology stacks, details, and image galleries:
   - **TrustLend** — AI-assisted loan document analysis and fairness insights.
   - **RespireAI** — A respiratory-health analysis experience.
   - **CryptoNova** — Cryptocurrency tracking, portfolio tools, and predictions. [Live demo](https://crypto-nova-gz4z.vercel.app/).
   - **RoadSense** — Road-infrastructure monitoring with IoT and AI features.
   - **PACA-ZKP** — Privacy-preserving authentication using zero-knowledge proofs.
6. **GitHub Activity** — Public repositories, recent activity, profile details, and contribution data when available.
7. **Experience** — Internship and leadership roles at IEMRF, AlgoZenith IEM Chapter, and Campaxe.
8. **Achievements** — Photo collages and competition results:
   - GenSpark 1.0 — 3rd Place.
   - Triwizard Trials — GenAI Track Winner and Agentic AI Track 2nd Runner-up.
   - Hack Arena 2.0 — Kolkata Zonals 2nd Place and Delhi Grand Finale 5th Place.
9. **Beyond the Logic** — A literary archive with a reader for six poems: “Beneath the Silence,” “Strings of Life,” “Faded Reflections,” “Shades of darkness,” “Retreating Wave of Life,” and “From Together to Apart.”
10. **Piano Sessions** — Animated cards linking to four Instagram piano covers: “Tum Hi Aana,” “Main Rahoon Ya Na Rahoon,” “Pehle Bhi Mein,” and “Humnava Mere.”
11. **Contact** — A contact form, direct email and social links, and resume access.

The shared interface also includes primary navigation, a scroll-progress rail, a custom cursor, a footer, and a resume preview modal.

## Interactive Features

- The terminal supports `help`, `about`, `skills`, `projects`, `experience`, `github`, `contact`, and `clear`. It also supports keyboard navigation and command suggestions.
- Project cards open project details and image galleries.
- The literary archive opens a poem reader with navigation between poems.
- The contact form validates input and sends messages through the server API when a delivery provider is configured. A direct email fallback is available.
- GitHub data is fetched through `GET /api/github?username=<username>` and cached for 30 minutes. Without a GitHub token, the server uses GitHub's public REST API; authenticated GraphQL access can provide the 52-week contribution calendar.
- Motion effects respect the user's reduced-motion preference. Layouts adapt to mobile and desktop screens.

## Technology

- React 19 and TypeScript
- Vite 8
- Tailwind CSS 4
- Framer Motion
- Express 4
- Three.js
- Lucide icons

## Getting Started

### Prerequisites

- Node.js 24 or newer is recommended. The production start script runs the TypeScript server directly with Node.
- npm

### Install and run locally

```bash
npm ci --legacy-peer-deps
npm run dev
```

The development server starts at [http://localhost:3000](http://localhost:3000) by default. The Express server hosts the API and runs Vite in middleware mode for the frontend.

Environment configuration is optional for viewing the portfolio. Copy the example file if you want to configure GitHub data or contact delivery:

```powershell
Copy-Item .env.example .env
```

The current app does not require a Gemini API key. `GEMINI_API_KEY` and `APP_URL` in `.env.example` are legacy AI Studio entries and are not read by the current server.

### Environment variables

Configure these in `.env` for local development, or in your hosting provider's server-side environment settings:

| Variable | Required | Purpose |
| --- | --- | --- |
| `GITHUB_TOKEN` | No | Enables authenticated GitHub GraphQL data, including the 52-week contribution calendar. Without it, public profile and repository data use the REST API. |
| `RESEND_API_KEY` | No | Resend API key for contact form email delivery. Use it together with `CONTACT_TO_EMAIL`. |
| `CONTACT_TO_EMAIL` | No | Recipient address for contact form submissions when using Resend. |
| `CONTACT_FROM_EMAIL` | No | Sender identity for Resend, for example `Portfolio <hello@example.com>`. Use a sender/domain verified with Resend. Defaults to Resend's onboarding sender. |
| `CONTACT_WEBHOOK_URL` | No | Alternative webhook endpoint for contact form submissions. Used when the Resend key and recipient are not both configured. |
| `PORT` | No | Server port. Defaults to `3000`. |
| `NODE_ENV` | No | Set to `production` to serve the built frontend from `dist/`. |

For example, configure either the Resend variables or a webhook URL. Keep API keys and webhook URLs server-side; do not add them to client-side `VITE_*` variables or commit them to the repository. `.env` files are ignored by Git.

The contact endpoint is `POST /api/contact`. Webhook integrations receive a JSON body containing `name`, `email`, `subject`, and `message`. The server validates submissions and uses a honeypot field to filter basic bot submissions.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Express server with Vite's development middleware. |
| `npm run lint` | Run the TypeScript check (`tsc --noEmit`). |
| `npm run build` | Create the production frontend in `dist/`. |
| `npm run start` | Start the server; set `NODE_ENV=production` after building to serve production assets. |
| `npm run preview` | Preview the built frontend with Vite. This does not run the Express API routes. |

Build and start the production server in PowerShell:

```powershell
npm run build
$env:NODE_ENV = "production"
npm run start
```

## Deploying to Netlify

This project is configured for Netlify with `netlify.toml` and `netlify/server/index.ts`. Netlify serves the Vite build from `dist/` and runs the existing Express server as a Netlify Server for `/api/contact` and `/api/github`. As a result, a separate backend host is not required; the backend runs on Netlify alongside the site.

To deploy:

1. Sign in to Netlify and import `PratikSamanta14/Personal-Portfolio` from GitHub.
2. Keep the build settings from `netlify.toml` (`npm run build`, publish directory `dist`).
3. Add any required API keys and contact-delivery variables in the site's server-side environment-variable settings.
4. Deploy the `main` branch.

The Netlify Server feature is in Early Access as of December 2026. It requires Node.js 24 or newer; the configuration selects Node 24. Review the current Netlify plan limits and server availability before relying on it for a production-critical service. Netlify's build output and environment-variable settings must be configured in the Netlify site; a local `.env` file is not deployed.

If you deploy only the static `dist/` files to any host, the portfolio UI will load, but the GitHub activity API and contact form will not work unless those API routes are also deployed as functions or on a separate backend.

## Project Structure

```text
.
├── public/
│   ├── images/                 # Project, achievement, and profile imagery
│   └── Pratik Samanta Resume.pdf
├── src/
│   ├── components/
│   │   ├── sections/           # The eleven portfolio sections
│   │   ├── projects/           # Project cards and project illustrations
│   │   ├── three/              # Three.js visual components
│   │   └── ui/                 # Navigation, cursor, and scroll experience
│   ├── config/portfolio.ts     # Portfolio copy, links, and structured content
│   ├── types/portfolio.ts      # Shared TypeScript data types
│   ├── App.tsx                 # Application shell and section order
│   └── index.css               # Global styles
├── server.ts                   # Express API and development/production server
├── netlify/
│   └── server/index.ts         # Netlify Server entry point
├── netlify.toml                # Netlify build and runtime configuration
├── vite.config.ts
├── package.json
└── .env.example
```

## Updating Portfolio Content

Most profile details and section content are centralized in `src/config/portfolio.ts`, with their TypeScript shapes in `src/types/portfolio.ts`. Update project cards, social links, experience, achievements, poetry, or piano links there. Project and achievement images live under `public/images/`; reference them with root-relative paths such as `/images/trustlend/01-home.png`.

The section order is defined in `src/App.tsx`. Navigation entries are configured in `src/config/portfolio.ts`; the scroll-progress rail has its own section list in `src/components/ui/ScrollExperience.tsx`, so update that list when adding or removing a page section.

## Accessibility and Motion

The interface includes a skip-to-content link, semantic section headings, keyboard-accessible controls, descriptive image text, visible focus styles, and reduced-motion-aware animation. External links open in a new tab with `noopener noreferrer`.
