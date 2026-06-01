# Architecture

## Purpose

`mybahay-expat` is the client/experience layer for the MyBahay Expat platform. It is a standalone Next.js 14 application that consumes the `mybahay-core` REST API. It has no direct database connection and owns no data.

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS + design tokens |
| Data fetching | TanStack React Query v5 |
| Form validation | Zod |
| HTTP client | Axios |
| Testing | Vitest + Testing Library |

## Folder Structure

```
src/
  app/                    # Next.js App Router pages
    page.tsx              # Homepage
    properties/           # Listing search + detail
    cities/               # City index + city detail
    services/             # Service category pages
    relocation/           # Checklist page
    concierge/            # Lead form + plan comparison
    guides/               # Static guide articles
    sitemap.ts            # XML sitemap
    robots.ts             # robots.txt
  components/
    layout/               # Navbar, Footer
    ui/                   # ScoreBar, TrustBadge
    Providers.tsx         # React Query provider
  lib/
    api/                  # API clients (listings, cities, services, concierge, auth)
    api-client.ts         # Configured Axios instance
    env.ts                # Environment variable accessors
    utils.ts              # cn() utility
  test/
    setup.ts              # Vitest + jest-dom setup
  __tests__/              # Unit tests
```

## Connection to mybahay-core

This app connects to `mybahay-core` exclusively via HTTP REST API. No shared database. No direct imports from the core package.

Base URL is configured via `NEXT_PUBLIC_MYBAHAY_CORE_API_URL` (server-side use also has `MYBAHAY_CORE_API_URL`).

### Mock Data Fallback

All API client functions (`getExpatListings`, `getCities`, etc.) catch errors silently and fall back to local mock data. This means the frontend works and is testable even when core is unavailable.

## Deployment Target

Vercel is the recommended deployment platform (zero-config Next.js support). Render static export is also possible but does not support server components or API routes.
