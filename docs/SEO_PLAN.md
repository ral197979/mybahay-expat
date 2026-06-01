# SEO Plan

## Target Keywords by Page

| Page | Primary Keyword | Secondary Keywords |
|------|----------------|-------------------|
| Homepage | Philippines expat living | retire Philippines, move to Philippines, expat housing Philippines |
| /properties | rent Philippines as foreigner | furnished condo Philippines, expat rental Philippines |
| /cities | best cities expats Philippines | retire BGC, Cebu expat, Dumaguete retirement |
| /cities/bgc | BGC expat guide | living in BGC Philippines, rent BGC condo |
| /cities/dumaguete | Dumaguete retirement | retire Dumaguete Philippines, Dumaguete cost of living |
| /relocation | Philippines relocation checklist | moving to Philippines from USA, expat checklist Philippines |
| /concierge | Philippines relocation service | expat concierge Philippines, move to Philippines help |
| /guides/srrv-retirement-visa | SRRV Philippines | Philippines retirement visa, Special Resident Retiree Visa |
| /guides/best-cities-expats | best cities Philippines expats 2025 | where to live Philippines foreigner |
| /guides/renting-philippines-guide | renting Philippines foreigner | how to rent condo Philippines |

## Structured Data Opportunities

- **Homepage:** Organization schema with logo, sameAs social links
- **City pages:** Place schema for each city (name, geo, description)
- **Guide pages:** Article schema (datePublished, author, description)
- **Property pages:** RealEstateListing or Product schema with price and location
- **Services pages:** LocalBusiness schema for service providers

## On-Page SEO Implementation

- All pages have `generateMetadata` with unique title templates (`%s | MyBahay Expat`)
- OpenGraph tags on all pages
- Canonical URLs via Next.js metadata
- `robots.ts` prevents indexing of `/api/` and `/admin/`
- XML sitemap at `/sitemap.xml` with priority and changeFrequency

## City Page SEO Strategy

City pages are the highest-value SEO assets. Each city page targets:
1. `[city] expat guide` — information intent
2. `living in [city] Philippines` — research intent
3. `[city] cost of living` — comparison intent
4. `rent [city] Philippines` — transactional intent

City pages include all score data, lifestyle summaries, and nearby listings to create high-value, low-bounce pages.

## Content Strategy for Guides

Each guide targets a specific high-volume keyword with clear informational intent. Content is 600–1000 words, structured with H2 headers, and includes a CTA to the concierge service.

Future guide topics (high search volume):
- Retiring in the Philippines as an American
- Philippines 13(a) spousal visa
- Best internet providers Philippines
- Philippines tax for foreign residents
- How to buy property in Philippines as foreigner (note: foreigners cannot own land, only condo units)

## Sitemap Structure

- 7 static routes (weekly)
- 6 city pages (monthly)
- 6 guide pages (monthly)
- Total: 19 URLs indexed at launch
