# Deployment Plan

## Required Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `MYBAHAY_CORE_API_URL` | Yes (server) | mybahay-core API base URL (used in server components) |
| `NEXT_PUBLIC_MYBAHAY_CORE_API_URL` | Yes (client) | Same URL, exposed to browser |
| `MYBAHAY_CORE_PUBLIC_API_KEY` | Optional | API key for rate-limited core endpoints |
| `NEXT_PUBLIC_SITE_URL` | Yes | Full URL of this site (e.g. https://expat.mybahay.ph) |

## Build Commands

```bash
npm install
npm run build
npm run start        # production server
```

For development:
```bash
npm run dev          # starts on port 3000
```

## Recommended Deployment: Vercel

1. Connect GitHub repo to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy — zero config required for Next.js 14
4. Set custom domain: `expat.mybahay.ph`

Vercel handles:
- Automatic SSL
- Edge CDN for static assets
- Incremental Static Regeneration (ISR)
- Server component rendering

## CORS Requirements for mybahay-core

The core API must allow these origins:
- `https://expat.mybahay.ph` (production)
- `http://localhost:3000` (development)
- Vercel preview deployments: `https://*.vercel.app`

Example CORS header in core:
```
Access-Control-Allow-Origin: https://expat.mybahay.ph
Access-Control-Allow-Methods: GET, POST, OPTIONS
Access-Control-Allow-Headers: Content-Type, X-API-Key
```

## Domain

Primary domain: `expat.mybahay.ph`

DNS: Point CNAME `expat` to Vercel's DNS target (`cname.vercel-dns.com`).

## Health Check

After deployment, verify:
- [ ] Homepage loads at `https://expat.mybahay.ph`
- [ ] `/sitemap.xml` returns valid XML
- [ ] `/robots.txt` returns correct rules
- [ ] Property listings load (may show mock data if core not connected)
- [ ] Concierge form submits without error
- [ ] City guide pages render with correct SEO metadata

## Rollback

Vercel keeps all previous deployment snapshots. Rollback via Vercel dashboard → Deployments → select previous → Promote to Production.
