# Sahaj Vyapar Business Advisor

A mobile-first React + TypeScript prototype for first-time rural entrepreneurs in India. It turns a location, margin capital and business category into a plain-language market, feasibility and finance plan.

## Run locally

```bash
npm install
npm run dev
```

The Vite app listens on port 3000.

## Environment variables

Copy `.env.example` to `.env` when connecting a backend:

- `VITE_API_URL` — base URL for the future API, blank by default.
- `VITE_USE_MOCKS` — `true` by default; set to `false` to route typed service calls to the API client.

## Mock vs real feature table

| Feature | Current implementation | Backend-ready boundary |
| --- | --- | --- |
| Analysis and results | Realistic local mocks with simulated latency | `src/api/services/analysis.ts` |
| Loan and EMI | Real client-side calculations | `src/lib/loanClassifier.ts`, `src/lib/emi.ts` |
| Map | Static OSM-inspired mock map with labelled markers | `MarketView` can be replaced with Leaflet |
| Voice | Browser Web Speech API placeholder with text fallback | `voiceService` interface |
| Report | A4-style on-screen preview with browser download | `POST /api/analyses/:id/report` |
| Login | Mock phone + OTP interaction | Future auth provider |
| Saved reports | localStorage mock persistence | `GET /api/reports` |

## Routes

`/`, `/analyse`, `/results/:id`, `/results/:id/finance`, `/results/:id/report`, `/compare`, `/reports`, `/about`, and a translated 404 page.

## Assumptions

- Mock values are illustrative and should not be treated as lending advice.
- A 10% margin contribution and 90% loan share are used for the scheme estimate.
- Default interest rate and tenure are placeholders and must be confirmed with the lending agency.
- Voice and map integrations are intentionally isolated so Bhashini and Leaflet can replace placeholders without changing product flows.
- Report download uses a clean text/HTML download fallback in this frontend-only build.
