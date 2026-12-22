# Shahab Zehtabschi Website

Next.js App Router with TypeScript, Tailwind CSS, and Payload CMS.

## Local setup

Use a Node.js version listed in `package.json`.

```sh
npm ci
```

Copy `.env.example` to `.env.local` and set `PAYLOAD_SECRET` to a random value. Generate one with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. The example database URL uses a local `payload.db` file.

```sh
npm run payload -- migrate
npm run dev -- --hostname 127.0.0.1
```

Open the [public site](http://localhost:3000) or [Payload admin](http://localhost:3000/admin). Create the first admin account in the panel on initial setup.

## Project structure

```text
src/
  app/(site)/              Public routes and root layout
    layout.tsx            HTML shell, metadata, and site stylesheet import
    page.tsx              Entry point for /
  app/(payload)/           Payload admin and REST API routes with their own layout
  cms/collections/        Payload collection schemas
  cms/migrations/         Versioned SQLite migrations
  features/home/          Home page UI
    home-page.tsx
  payload.config.ts       Payload configuration and database connection
  styles/site.css         Tailwind entry point and site-wide styles
```

Keep route entry points in `src/app` and page-specific components in their feature folder. Imports starting with `@/` resolve from `src/`.

## Checks

```sh
npm run lint
npm run typecheck
npm run build
```

The type check generates Next.js route types before running TypeScript, so it can run on a fresh checkout after installing dependencies.

Run `npm run payload -- generate:types` after editing collection schemas and `npm run payload -- generate:importmap` after adding references to admin components.

## Cloudflare Worker

The Worker `shahab-zehtabchi-website` runs on the `collective-noland` account. It is available on its [temporary workers.dev address](https://shahab-zehtabchi-website.collective-noland.workers.dev). Its bindings use `shahab-zehtabchi-db` for Payload data and `shahab-zehtabchi-media` for uploads. Local Next.js development uses the SQLite file and the local `media/` directory.

Use a clean checkout for the Worker build. OpenNext bundles values from Next.js dotenv files into the Worker, so keep local dotenv files out of the build checkout and supply `PAYLOAD_SECRET` through the build environment. Set the deployed Worker's `PAYLOAD_SECRET` as a Cloudflare secret.

To apply the Payload migrations to D1, run `npm run payload -- migrate` with `PAYLOAD_CONFIG_PATH=scripts/payload-d1.config.ts`, `NODE_ENV=production`, and credentials for the Noland account in the process environment. The D1 binding in `wrangler.jsonc` identifies the target database.

```sh
npm run worker:build
npm run worker:deploy
```

For a loopback-only preview of the built Worker, put a preview `PAYLOAD_SECRET` in the ignored `.dev.vars` file and run `npx wrangler dev --ip 127.0.0.1 --port 8787` with the Noland credentials. This preview uses the Cloudflare D1 and R2 bindings, so admin changes made from it affect the Worker data.
