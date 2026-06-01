# API Contract with mybahay-core

All requests use `NEXT_PUBLIC_MYBAHAY_CORE_API_URL` as base URL. Optional `X-API-Key` header if `MYBAHAY_CORE_PUBLIC_API_KEY` is set.

## Endpoints Consumed

### GET /api/v1/expats/listings
Fetch expat-filtered property listings.

**Query params:**
- `audience=EXPAT` (always sent)
- `city` (string, optional)
- `furnished` (boolean, optional)
- `verified` (boolean, optional)
- `fiberInternetReady` (boolean, optional)
- `backupPower` (boolean, optional)
- `minPrice` / `maxPrice` (number, optional)
- `bedrooms` (number, optional)
- `page` / `limit` (pagination, optional)

**Expected response:**
```json
{ "data": [{ "id": "...", "title": "...", "price": 55000, ... }] }
```
Status: **Pending** (mock fallback in place)

---

### GET /api/v1/property/:id
Fetch single listing by ID.

**Expected response:**
```json
{ "data": { "id": "...", "title": "...", ... } }
```
Status: **Pending**

---

### GET /api/v1/expats/cities
Fetch all expat city profiles.

**Expected response:**
```json
{ "data": [{ "slug": "bgc", "city": "BGC", "expatScore": 94, ... }] }
```
Status: **Pending**

---

### GET /api/v1/expats/cities/:slug
Fetch single city profile.

Status: **Pending**

---

### GET /api/v1/expats/services
Fetch service providers.

**Query params:** `category` (string, optional)

Status: **Pending**

---

### POST /api/v1/expats/concierge/lead
Submit a concierge inquiry lead.

**Request body:**
```json
{
  "name": "John Smith",
  "email": "john@example.com",
  "whatsapp": "+1 555 123 4567",
  "nationality": "American",
  "targetCity": "BGC",
  "budget": "2000-3500",
  "timeline": "3-months",
  "plan": "premium",
  "notes": "Looking for furnished 2BR..."
}
```

**Expected response:**
```json
{ "success": true }
```
Status: **Pending** (always returns success in current implementation for UI testing)

---

### GET /api/v1/auth/me
Fetch current authenticated user. Requires `Authorization: Bearer <token>` header.

Status: **Pending** (not yet used in UI)

## Notes

- All endpoints use mock fallback when unavailable
- The `data` envelope is handled: `response.data.data ?? response.data`
- CORS must allow `expat.mybahay.ph` in production
