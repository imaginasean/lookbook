# Lookbook

Monorepo: React 19 + Vite + Auth0 (web), Fastify + Prisma + Postgres (API), shared types. The original static prototype remains at the repo root (`index.htm`, `lookbook.js`, `hero-viz.js`).

## Run with Docker (recommended)

Start the whole stack (Postgres, API, web) and tear it down in one place:

```bash
npm run docker:up
```

- **Web:** http://localhost:5173
- **API:** http://localhost:3000 (health: `GET /health`, collections: `GET /api/collections`)

In your Auth0 application (erins-lookbook), use **http://localhost:5173** for:
- **Application Login URI** / **Allowed Callback URLs**
- **Allowed Logout URLs**

To seed the database after first start (optional):

```bash
docker compose -f infra/docker/docker-compose.yml exec api node dist/prisma/seed.js
```

Stop and remove containers:

```bash
npm run docker:down
```

---

## Development (local processes)

1. **Start Postgres only** (port 5800):
   ```bash
   npm run db:up
   ```

2. **API** – from repo root:
   ```bash
   cp apps/api/.env.example apps/api/.env
   npm run db:migrate
   npm run db:seed
   npm run dev:api
   ```
   API runs at `http://localhost:3000`.

3. **Web** – in another terminal:
   ```bash
   npm run dev:web
   ```
   App runs at `http://localhost:5173`.

## Legacy static prototype

Open `index.html` directly in a browser, or serve the folder:

```bash
npx serve .
# or: python3 -m http.server 8080
```

## What changed

- **Hero art direction**: `index.html` now uses a two-column editorial hero with campaign-style imagery, luxury typography, metrics, and supporting callouts.
- **Higher-quality D3 motion**: `hero-viz.js` renders animated ribbon paths, drifting particles, and a soft pointer-follow glow instead of a simple particle mesh.
- **Interactive lookbook**: `lookbook.js` builds data-driven cards from curated stock images and updates a sticky “selected look” panel on hover, focus, and click.
- **Reduced motion support**: Both D3 scripts still respect `prefers-reduced-motion`.

## How the skill is applied

| Skill principle | Where it’s used |
|----------------|-----------------|
| **Data binding with key** | `hero-viz.js`: ribbons and particles are bound by stable ids. `lookbook.js`: the lookbook cards are keyed by `d.id`. |
| **Transitions for meaning** | Hero glow and card interactions draw attention without stealing focus from the imagery. |
| **Interactivity** | Pointer movement influences the hero glow; hover and focus update the selected-look panel and card spotlighting. |
| **One join per logical layer** | The lookbook cards, hero ribbons, and hero particles each use a single logical data join. |
| **Accessibility** | Focus states remain intact, cards are keyboard reachable, and reduced motion is respected. |

## Customizing

- **Swap imagery**: Replace the `image` URLs in `lookbook.js` and the hero image in `index.html`.
- **Retune hero motion**: Edit the `ribbons` array and `createParticles()` in `hero-viz.js` to change density, amplitude, and pacing.
- **Change the story**: Update the copy in `index.html` and the product metadata in `lookbook.js` to match your brand or campaign.

## Skill location

The skill used for this example lives in `.cursor/skills/d3-animated-interactive-websites/`.
