# Fruitville PTO website

Next.js 16 + Payload CMS 3 (Postgres, UploadThing media), deployed on Vercel.
Volunteers edit everything at `/admin`. Built on the Sarasota Plus stack; see
the handoff doc ("PTO website handoff: tech and CMS setup") for the full plan.

## Local setup

```bash
nvm use                       # Node 22
cp .env.example .env          # then fill in the values
docker compose up -d          # local Postgres, or point DATABASE_URI at a Neon dev branch
npm install
npm run dev                   # http://localhost:3000, admin at /admin
```

The repo is linked to Neon (`neon.ts`, `.neon`). `neon checkout <branch>`
writes that branch's `DATABASE_URL` into `.env.local`; never point local dev
at the `production` branch, since dev mode auto-pushes schema changes.
For local Docker Postgres instead, set
`DATABASE_URI=postgresql://pto:pto@127.0.0.1:5432/pto`.
Generate a secret with `openssl rand -hex 32`.

The first account created at `/admin` becomes the **admin**. Later accounts
default to **editor**; only an admin can change roles.

## Roles

| Role   | Can do |
|--------|--------|
| admin  | Everything, including user accounts, globals and deleting content |
| board  | Create, edit and publish all content; edit globals; no user management |
| editor | Create and edit news, events and volunteer posts as drafts; no deletes |

Shared access helpers live in `src/access/`.

## Schema changes

1. Edit a collection in `src/collections/` (dev auto-pushes the schema).
2. `npm run generate:types`
3. `npm run payload migrate:create` and commit the file in `src/migrations/`.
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
