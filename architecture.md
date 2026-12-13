# Sahaj Vyapar Business Advisor — Architecture & Design

## Chosen direction
The brief strongly suggests a calm, trustworthy public-service product. The selected direction is **grounded civic utility**: deep forest green, saffron highlights, warm paper surfaces, compact data cards, and generous touch targets for low-end phones.

Other considered directions: “vernacular editorial” (0.06 probability) and “bright cooperative marketplace” (0.04 probability).

## Design movement
Grounded civic utility with a soft editorial layer: less fintech-gloss, more local guidance desk.

## Core principles
- **Clarity before density:** one primary action per section and plain-language labels.
- **Trust through evidence:** show how figures are calculated and mark mock/illustrative content.
- **Voice and touch parity:** every important action has an icon and readable text.
- **Progressive disclosure:** summary first, deeper market/finance details one tap away.

## Color philosophy
Forest green carries confidence and growth; saffron adds warmth and a subtle Indian civic cue; the warm off-white canvas keeps long reading comfortable. Blue is reserved for informational helper content, not primary actions.

## Layout paradigm
A split “field notebook” layout: a roomy, editorial left rail introduces the decision, while stacked cards on the right turn raw inputs into a small business plan. On mobile the rail collapses into a top bar and a sticky bottom action.

## Signature elements
1. **Saffron rule:** a short angled accent appears beside section eyebrows and active tabs.
2. **Decision cards:** large number-first cards pair a metric with a sentence explaining what it means.
3. **Sound cue:** the circular voice button is consistent across pages and uses a subtle waveform when active.

## Interaction philosophy
The UI should feel like a patient guide, not a form portal. Inputs have examples, quick-picks, derived values update immediately, and every result has a plain-language explanation. Motion is limited to 150–250ms and respects reduced-motion preferences.

## Typography system
Use Noto Sans for English and Noto Sans Devanagari for Hindi via Google Fonts import. Body is 16–17px with 1.6 line-height; headings are 600–800 weight; labels are never rendered only as placeholders.

## Brand essence
**A practical first plan for a first business.** Personality: grounded, encouraging, transparent.

## Brand voice
Headlines are direct and optimistic; CTAs sound like guidance rather than pressure.
- “Turn your idea into a clear first plan.”
- “See the numbers before you borrow.”

## Wordmark & logo
A simple sprout-and-path mark: three rounded leaves above a short saffron path, representing a local idea moving toward a viable business. In the prototype this is rendered as a CSS mark beside the wordmark.

## Signature brand color
`#14532D` — Sahaj Forest, a strong but welcoming green that remains readable on warm paper.

## Technical architecture
- React 18 + TypeScript + Vite.
- React Router v6 route map in `src/App.tsx`.
- Typed mock API boundary in `src/api/client.ts` and `src/api/services/` with `VITE_USE_MOCKS=true` default behavior.
- Frontend-only calculations in `src/lib/loanClassifier.ts` and `src/lib/emi.ts`.
- CSS design tokens in `src/styles.css`; no absolute preview URLs.
- `localStorage` stores language, draft wizard input, and saved report IDs.
