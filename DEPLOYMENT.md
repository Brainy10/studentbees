# Student Bees Production Deployment

## Recommended Host
Use Render (web service + managed Postgres). This app is a long-running Node/Express server with Vite-built static assets and server routes, which is a better fit than Vercel's serverless model.

## Stack
- Frontend: React + Vite
- Backend: Express (Node)
- DB: PostgreSQL + Drizzle ORM
- Payments: Stripe Checkout + webhook processing
- Package manager: npm (`package-lock.json`)

## Required Environment Variables
Set these in Render service settings:

- `DATABASE_URL`: Postgres connection string.
- `APP_URL`: Public site URL, e.g. `https://studentbees.com`.
- `SESSION_SECRET`: Long random secret for cookie signing.
- `ADMIN_PASSWORD`: Password for `/admin`.
- `STRIPE_SECRET_KEY`: Stripe API secret key.
- `STRIPE_PUBLISHABLE_KEY`: Stripe publishable key.
- `NODE_ENV`: `production`.
- `SEED_ON_STARTUP`: `false` (do not seed sample data in production).

Optional:
- `VITE_GA_MEASUREMENT_ID`: GA4 measurement ID (`G-...`).

## Build and Run
```bash
npm ci
npm run build
npm run start
```

## Database Migration
Run once after setting `DATABASE_URL`:
```bash
npm run db:push
```

## Render Deploy
1. Push repo to GitHub.
2. In Render, create a new Blueprint from `render.yaml` (or manually create web service).
3. Set all env vars above.
4. Deploy.
5. Confirm health check `GET /` returns 200.

## Domain + HTTPS
1. Add custom domain in Render.
2. Create DNS records Render provides (`CNAME` or `A/ALIAS`).
3. Set `APP_URL` to the final canonical URL.
4. Configure DNS redirect for non-canonical host:
   - either `www -> root` or `root -> www` (pick one).
5. Render provisions TLS automatically once DNS is live.

## Post-Deploy Verification
- Site loads at production URL.
- `POST /api/help-requests` succeeds.
- `POST /api/student-applications` succeeds.
- `POST /api/payments` returns Stripe Checkout URL.
- Stripe webhook endpoint `/api/stripe/webhook` reachable.
- Admin login works at `/admin`.
- `robots.txt` and `sitemap.xml` are served.
- GA4 events visible (if `VITE_GA_MEASUREMENT_ID` is set).
