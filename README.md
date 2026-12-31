# Fruitville PTO website

Next.js 16 + Payload CMS 3 (Postgres, UploadThing media), deployed on Vercel.
Volunteers edit everything at `/admin`. Built on the Sarasota Plus stack; see
the handoff doc ("PTO website handoff: tech and CMS setup") for the full plan.

## Local setup

```bash
nvm use                       # Node 22
cp .env.example .env          # then fill in the values (or `neon checkout production`)
docker compose up -d          # local Postgres, or point DATABASE_URI at a Neon dev branch
npm install
npm run dev                   # http://localhost:3000, admin at /admin
```

The repo is linked to Neon (`neon.ts`, `.neon`). Local dev uses the
`production` branch; `neon checkout <branch>` rewrites the Neon variables in
`.env`. Anything you create locally is live data. Neon also has `dev` and
`staging` branches (Vercel Preview uses `staging`).
For local Docker Postgres instead, set
`DATABASE_URI=postgresql://pto:pto@127.0.0.1:5432/pto`.
Generate a secret with `openssl rand -hex 32`.

The first account created at `/admin` becomes the **admin**. Later accounts
default to **editor**; only an admin can change roles.

## Sample content (dev/staging only)

`scripts/seed-sample.ts` fills a **non-production** Neon branch with sample
events, a business partner and placeholder photos, to preview the design:

```bash
DATABASE_URI='<dev or staging branch URL>' ALLOW_SAMPLE_SEED=1 \
  npm run payload run scripts/seed-sample.ts
```

Get the URL with `neon connection-string dev --pooled`. It refuses to run
without both variables. Never point it at production.

## Roles

| Role   | Can do |
|--------|--------|
| admin  | Everything, including user accounts, globals and deleting content |
| board  | Create, edit and publish all content; edit globals; no user management |
| editor | Create and edit news, events and volunteer posts as drafts; no deletes |

Shared access helpers live in `src/access/`.

## Schema changes

Dev-mode schema push is **off** (`push: false`), because local dev shares the
production database. Every schema change goes through a migration:

1. Edit a collection in `src/collections/`.
2. `npm run payload migrate:create <name>` and review the new file in `src/migrations/`.
3. `npm run payload migrate` (applies it to the database in `.env`).
4. `npm run generate:types`, then commit the migration.
   **Every select-option change needs a migration** (Postgres enums).

Vercel runs `vercel-build`, which applies pending migrations before building.

## Rules carried over from Sarasota Plus

- Filter `status: { equals: 'published' }` in every public query.
- `export const revalidate = 60` on every page that reads Payload.
- Every `next/image` with `fill` gets a `sizes` prop.
- Pass a real array to `in` filters, never a comma-joined string.
- Write an admin `description` on every field a volunteer will touch.
- No student names, grades or identifiable photos of children in the CMS.
- Keep the comments in `payload.config.ts`; they explain why each setting exists.
