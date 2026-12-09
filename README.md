# ATLAS ACCESS

**Global opportunities. Clearly verified.**

Student opportunity discovery and evidence-based eligibility project focused on Uzbekistan and Central Asia.

Live prototype: https://central-asia-access-guide.lovable.app

## Repository contents
- TanStack Start, React and TypeScript app.
- Session-only eligibility profile and criterion-level outcomes.
- Official-source evidence model.
- Separate discovery catalogue with 107 Part II entries and 35 additional unverified Part VI leads from TinyFish report dated 8 Dec 2026.
- Uzbek, English and Russian UI.
- Eligibility and catalogue integrity tests.

## Important limitations
The new research catalogue is separate from the eligibility engine. “Source-linked” only means the report lists an official URL; it does not mean the current cycle was rechecked. Unverified leads are excluded from eligibility evaluation. The source report contains count inconsistencies, repeated titles and a future-date freshness anomaly; see docs/RESEARCH-METHODOLOGY.md.

ATLAS ACCESS does not claim a measured 92% accuracy rate or a verified 14-student pilot. These require raw records, a defined methodology, error analysis, guardian consent and independent review.

## Development
- bun install --frozen-lockfile
- bun run dev
- bun run test
- bun run lint
- bun run build

## Diamond Challenge
First-round narrative PDF and a separate <=60-second intro video are required. A later pitch round uses a separate <=5-minute pitch video. Official rules: https://diamondchallenge.org/competition/
