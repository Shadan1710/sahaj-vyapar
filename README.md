# Sahaj Vyapar – Business Advisor

Web app for first-time rural entrepreneurs in India. Combines local competitor analysis, feasibility scoring, SWOT, pricing/break-even, loan & EMI planning, multilingual voice (Hindi, Kannada, English), and downloadable PDF reports.

**Supports SDG 1, 5, 8, 9, 10.**

**Team:** Shadan Ali, S Mohammed Kaif, Charan K C, Pawan Reddy  
**Guide:** Dr. Mohammed Khurram, Dept. of CSE, BMSIT&M, 2026-27

## Features (8 objectives)

1. Location, capital and business category (typed or voice)
2. Competitor map and competition level (Low / Medium / High)
3. Feasibility score (0–100) and verdict
4. SWOT analysis
5. Pricing analysis and break-even
6. Loan, EMI, moratorium and repayment schedule
7. PDF report (download + read aloud)
8. Voice input/output in Hindi, Kannada, English

Plus: registration/login, saved reports, compare 2–3 categories, language toggle.

**Golden rule:** All financial figures are calculated with deterministic Decimal math. The LLM only writes narrative text from numbers the code already computed. Figures are labelled *Calculated* or *Estimate*.

## Tech stack

| Layer | Stack |
|-------|--------|
| Frontend | React 18, TypeScript, Vite, Tailwind, React Router v6, TanStack Query, react-i18next, react-leaflet |
| Backend | Python 3.11+, FastAPI, Uvicorn, Pydantic v2, SQLAlchemy 2.0, Alembic, ReportLab |
| Database | Supabase (PostgreSQL) |

## Quick start

### Backend

```bash
cd backend
cp .env.example .env
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

API docs: http://localhost:8000/docs

### Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Set `VITE_USE_MOCKS=true` for offline UI.

## Scheme rules

- Margin 10% / agency 90%
- Micro Finance ≤ ₹1,40,000; Term Loan ≤ ₹50,00,000
- Default rate/tenure/moratorium are **illustrative placeholders**

## Team

Shadan Ali, S Mohammed Kaif, Charan K C, Pawan Reddy  
Guide: Dr. Mohammed Khurram, BMSIT&M, 2026-27
