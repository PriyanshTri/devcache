# devcache_

**Your best code, cached.**

DevCache is a personal cache for the things developers keep losing: code
snippets, AI prompts, terminal commands, notes and links. Save each one once,
tag it, drop it into a collection, and pull it back in seconds with the
Cmd+K command palette — instead of digging through chat history, bash
history, browser bookmarks and old repos.

Built by [Priyansh Tripathi](https://priyanshtripathi.tech)
([@PriyanshTri](https://github.com/PriyanshTri)).

> Screenshots: none yet — the previous README screenshot showed a different
> app and has been removed. Run the demo below and capture the real thing.

## Try it locally (demo mode, no secrets)

Demo mode renders the landing page and dashboard with seed data. No
database, no OAuth, no API keys — auth is bypassed with a fixed demo user
and the data layer serves in-memory seed items. It is read-only and meant
for local evaluation and screenshots. **Never enable it on a deployed
instance.**

Works on Windows (cmd/PowerShell), macOS and Linux — the script uses
`cross-env` for environment variables. If you already cloned earlier,
`git pull` first, then run `npm install` once to pick up new dependencies
before `npm run demo`.

```bash
git clone https://github.com/PriyanshTri/devcache.git
cd devcache
npm install
npm run demo        # prisma generate (dummy local DATABASE_URL) + demo-mode dev server
```

The `demo` script first runs `prisma generate` with a dummy local
`DATABASE_URL` (the generated client is gitignored; generate never connects
to a database, it only needs the variable present and network access once
to fetch Prisma's engine). Then open [http://localhost:3000](http://localhost:3000) and use
“Open the demo dashboard” (or go straight to `/dashboard`).
Items by type (`/items/snippets`, `/items/prompts`, …), `/collections`
and `/favorites` also render seed data in demo mode. Creating/editing
items, profile, settings and billing still need the full setup below.

## What it does

- **Seven item types** — snippets, prompts, commands, notes, files, images
  and links, each with its own editor/viewer
- **Monaco editor** for snippets (syntax highlighting, editor preferences)
  and a Markdown editor with GitHub-flavoured preview for notes/prompts
- **Collections** — group related items many-to-many, pin and favourite
  items and collections, tag everything
- **Cmd+K search** across titles, content and tags
- **Import/export** — JSON export on Free, ZIP with files on Pro
- **Auth** — email/password (with verification + password reset) and
  GitHub OAuth via NextAuth v5, rate-limited auth endpoints
- **Pro tier (Stripe)** — file/image uploads via Cloudflare R2 and AI
  helpers (auto-tags, description generator, code explanation, prompt
  optimizer) via OpenAI

## Tech stack

| Category     | Technology                    |
| ------------ | ----------------------------- |
| Framework    | Next.js 16 / React 19         |
| Language     | TypeScript 5                  |
| Database     | PostgreSQL (Neon) + Prisma 7  |
| Auth         | NextAuth v5 (JWT)             |
| Styling      | Tailwind CSS v4 + shadcn/ui   |
| AI           | OpenAI (Pro)                  |
| Payments     | Stripe                        |
| File storage | Cloudflare R2                 |
| Rate limiting| Upstash Redis                 |
| Email        | Resend                        |
| Testing      | Vitest                        |

## Full setup (real database + accounts)

Prerequisites: Node.js 18+, npm, a PostgreSQL database (e.g. Neon).

```bash
git clone https://github.com/PriyanshTri/devcache.git
cd devcache
npm install
cp .env.example .env   # fill in your own values — see table below
npx prisma migrate dev
npm run db:seed        # system item types
npm run dev
```

| Variable | Description |
| -------- | ----------- |
| `NEXT_PUBLIC_DEMO_MODE` | `true` = local demo with seed data, no secrets (see above) |
| `NEXT_PUBLIC_APP_URL` | App URL (default `http://localhost:3000`) |
| `DATABASE_URL` | PostgreSQL connection string |
| `AUTH_SECRET` | NextAuth secret (`npx auth secret`) |
| `AUTH_GITHUB_ID` / `AUTH_GITHUB_SECRET` | GitHub OAuth app credentials |
| `RESEND_API_KEY` | Resend API key for auth emails |
| `SKIP_EMAIL_VERIFICATION` | `true` to skip email verification in dev |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Rate limiting (optional; fails open) |
| `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET_NAME`, `R2_PUBLIC_URL` | Cloudflare R2 file uploads (Pro) |
| `OPENAI_API_KEY` | AI features (Pro) |
| `STRIPE_SECRET_KEY`, `STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_ID_MONTHLY`, `STRIPE_PRICE_ID_YEARLY` | Stripe subscriptions |

## Scripts

| Command | Description |
| ------- | ----------- |
| `npm run demo` | Dev server in demo mode (seed data, no secrets) |
| `npm run dev` | Dev server (full setup) |
| `npm run build` | Production build (`prisma generate && next build`) |
| `npm run start` | Production server |
| `npm run lint` | ESLint |
| `npm run test` | Vitest (single run) |
| `npm run db:migrate` | Create/run migrations |
| `npm run db:seed` | Seed system item types |
| `npm run db:studio` | Prisma Studio |

## Project structure

```
src/
├── app/            # Routes: landing, (auth), dashboard, items/[type],
│                   # collections, favorites, profile, settings, api/
├── actions/        # Server actions (items, collections, ai, settings…)
├── components/
│   ├── homepage/   # Marketing page sections
│   ├── layout/     # Sidebar, top bar, dashboard shell
│   ├── items/      # Item cards, drawer, editors, dialogs
│   ├── collections/# Collection cards and dialogs
│   └── ui/         # shadcn/ui primitives
├── lib/
│   ├── demo.ts     # Demo-mode flag + seed data (no DB needed)
│   ├── db/         # Prisma queries (items, collections, users)
│   ├── prisma.ts   # Prisma client
│   └── …           # auth helpers, stripe, openai, r2, rate-limit
└── auth.ts         # NextAuth config (+ demo-mode session bypass)
```

## License

MIT — see [LICENSE](LICENSE).
