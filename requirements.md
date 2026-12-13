# Product requirements

## Audience and promise
Sahaj Vyapar Business Advisor helps first-time rural entrepreneurs in India, including SC, ST, OBC and women beneficiaries, understand whether a proposed business is practical before applying for a concessional loan.

## Required flows
- Landing page explains the problem, how it works, capabilities, scheme split and SDGs.
- Analysis wizard captures location, margin capital and business category, with derived project cost, loan amount and loan type.
- Results dashboard exposes overview, market, feasibility, SWOT, pricing, finance and report content.
- Financial planner calculates EMI, interest, total payable, repayment schedule, moratorium rows and affordability.
- Report preview presents all sections and offers a PDF-like download placeholder.
- Compare, saved reports and about routes are available.

## UX and accessibility
Voice-first, icon-first, mobile-first, plain language, trustworthy visuals, 48px touch targets, visible focus rings, responsive at 360px, no horizontal overflow, and EN/HI language toggle persisted in localStorage.

## Data and integration boundaries
The browser may use realistic mocks with 600–1200ms latency. API URLs are read from `VITE_API_URL`. Calculated financial and loan values are never delegated to narrative AI. Voice, map tiles, OTP login and AI report generation are clearly labelled placeholders.

## Quality bar
Interactive controls must work, errors and empty states must be represented, Hindi strings must render, EMI and loan classification must be testable, and the app must build cleanly with TypeScript.
