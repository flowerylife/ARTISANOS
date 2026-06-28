# ArtisanOS

A premium AI-powered business suite for handmade and artisan brands — built to help you know exactly what to charge, what to restock, and what to promote.

## Features

- **Studio Dashboard** — revenue chart, AI insights, recent orders, CSV export
- **Smart Pricing** — 2.5× artisan multiplier calculator with live margin feedback
- **Content Studio** — AI-generated Etsy descriptions, SEO keywords, Instagram captions
- **Operations** — full CRUD for inventory, orders, and customers; AI-generated customer replies
- **Settings** — studio profile, labor rate, platform fees, AI voice/tone

## Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Vite, Tailwind CSS v4, TanStack Query, Wouter, Recharts |
| Backend | Express 5, Node.js 24, TypeScript |
| Database | PostgreSQL + Drizzle ORM |
| API Contract | OpenAPI → Orval codegen (Zod + React Query hooks) |
| Package manager | pnpm workspaces |

---

## Local Development

### 1. Prerequisites

- Node.js 20+
- pnpm 9+
- A PostgreSQL database

```bash
npm install -g pnpm
```

### 2. Clone & install

```bash
git clone https://github.com/YOUR_USERNAME/artisanos.git
cd artisanos
pnpm install
```

### 3. Environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

Required variables:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string (e.g. `postgresql://user:pass@host:5432/dbname`) |
| `SESSION_SECRET` | Any long random string for session signing |
| `PORT` | Port for the API server (default: `8080`) |

### 4. Push database schema

```bash
pnpm --filter @workspace/db run push
```

### 5. Start dev servers

In two separate terminals:

```bash
# Terminal 1 — API server (port 8080)
pnpm --filter @workspace/api-server run dev

# Terminal 2 — Frontend (port 5173 or auto)
pnpm --filter @workspace/artisan-os run dev
```

Then open `http://localhost:5173`.

---

## Deployment

### Option A — Railway (recommended, one-click)

1. Push this repo to GitHub
2. Go to [railway.app](https://railway.app) → **New Project** → **Deploy from GitHub**
3. Add a **PostgreSQL** plugin
4. Set environment variables in the Railway dashboard:
   - `DATABASE_URL` — auto-filled by Railway PostgreSQL plugin
   - `SESSION_SECRET` — paste any random 64-char string
5. Railway will detect the monorepo. Deploy **two services**:
   - **API**: root command `pnpm --filter @workspace/api-server run start`, port `8080`
   - **Web**: root command `pnpm --filter @workspace/artisan-os run build && pnpm --filter @workspace/artisan-os run preview`, port `4173`
6. After deploy, run the DB push once via Railway shell: `pnpm --filter @workspace/db run push`

### Option B — Render

1. Push to GitHub
2. Create a **Web Service** for the API:
   - Build command: `pnpm install && pnpm --filter @workspace/api-server run build`
   - Start command: `node artifacts/api-server/dist/index.js`
   - Add env vars: `DATABASE_URL`, `SESSION_SECRET`, `PORT=8080`
3. Create a **Static Site** for the frontend:
   - Build command: `pnpm install && pnpm --filter @workspace/artisan-os run build`
   - Publish directory: `artifacts/artisan-os/dist`
4. Add a **PostgreSQL** database in Render and copy its connection string to `DATABASE_URL`

### Option C — Vercel (frontend) + Railway (API)

- Deploy the frontend to Vercel pointing at `artifacts/artisan-os`
- Deploy the API to Railway as above
- Set `VITE_API_URL` in Vercel to your Railway API URL

---

## Project Structure

```
artisanos/
├── artifacts/
│   ├── artisan-os/          # React + Vite frontend
│   │   ├── src/
│   │   │   ├── components/  # Layout, UI primitives
│   │   │   ├── pages/       # Dashboard, Operations, Pricing, Content, Settings
│   │   │   └── index.css    # Purple midnight theme
│   │   └── index.html
│   └── api-server/          # Express 5 API
│       └── src/
│           ├── routes/      # dashboard, products, orders, customers, content, settings
│           └── app.ts
├── lib/
│   ├── db/                  # Drizzle ORM schema + client
│   └── api-client-react/    # Generated React Query hooks (from OpenAPI)
├── scripts/                 # Utility scripts
├── pnpm-workspace.yaml
└── .env.example
```

---

## Useful Commands

```bash
pnpm run typecheck                          # Full typecheck across all packages
pnpm run build                              # Build all packages
pnpm --filter @workspace/db run push        # Push schema to DB (dev)
pnpm --filter @workspace/api-spec run codegen  # Regenerate API hooks from OpenAPI spec
```

---

## License

MIT
