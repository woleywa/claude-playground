# Awardhunt — CLAUDE.md

Business class award search: enter your Amex Membership Rewards and airline mile balances, pick a
departure country or airport and a destination region, and get every program that publishes a
chart for that route ranked by how many Amex points the redemption would cost — including the
transfer ratio, any live transfer bonus, and the cash surcharges that decide whether a cheap
redemption is actually cheap.

## Tech stack

- Frontend: vanilla HTML + CSS + JavaScript — no build step, no external dependencies.
- Hosted on GitHub Pages as part of the `claude-playground` repo.
- Entirely client-side. No backend, no accounts, no data leaves the browser.

## Running locally

Open `index.html` directly in a browser, or serve from repo root:
```
python3 -m http.server 8080
```
Then visit http://localhost:8080/awardhunt/

## File structure

| File | Purpose |
|---|---|
| `index.html` | App shell — four tab-switched sections |
| `style.css` | Styles (dark theme, mobile-first, bottom tab bar) |
| `data.js` | Static reference data: Amex partners, ratios, bonuses, award charts, airports |
| `points.js` | Pure conversion + ranking logic — no DOM, no storage, no fetch |
| `providers.js` | Availability provider interface, and the `none` provider |
| `app.js` | State, localStorage, rendering, events |

`points.js` is deliberately pure so the costing logic can be tested or reused without a browser
(same split as `meowdoku/solver.js` vs `meowdoku/app.js`).

## Why there's no live seat availability

Awardhunt tells you what a redemption *costs*, not whether a seat is *open*. There is no free,
reliable source for the latter:

- **seats.aero** — the free tier is website-only; the Partner API needs a paid subscription.
- **PointsYeah / Roame / AwardFares / point.me** — web apps, no free public API.
- **Scraping airlines directly** — means defeating Akamai/PerimeterX bot protection and
  rebreaking on every markup change. Not a foundation to build on.

Paying $10/mo for an aggregator API defeats the point of the project, so availability sits behind
the interface in `providers.js` and ships with a provider that says it has no data rather than
inventing seats. Anything matching
`async search(query) -> { seats, source, checkedAt } | { unavailable, reason }` drops in without
touching the UI — a user's own seats.aero key, a locally-run scraper, or a backend (see
`docs/infrastructure.md`).

## Key decisions

- **No fake results.** Same principle as Yoink: the results screen states up front that
  availability was not checked, and links out to each program's own search. Never render an
  invented seat as bookable.
- **Dynamic-pricing programs are never quoted.** Delta, Flying Blue, Emirates, Qatar, JetBlue and
  Aeromexico price off cash fares, so they're listed as "can't be estimated" rather than given a
  guessed number.
- **Ranking is by points alone, and the UI says so.** The top card is badged "Fewest points", not
  "Best value" — a program with a transfer bonus can win on points while losing on total cost once
  surcharges land. When the cheapest option carries high surcharges, the results header names a
  lower-surcharge alternative and the delta.
- **ANA is round-trip only.** Its chart figures already cover the return, so they must not be
  doubled, and it's excluded entirely from one-way searches with an explanation.
- **Transfer bonuses carry an explicit `expires` date** and are ignored once past it. Transfers
  are one-way and irreversible — an expired bonus silently inflating a quote is the worst possible
  bug here.
- **Balance fields only appear for programs with a chart.** Asking for a Delta balance we can't
  cost anything with is noise.
- `localStorage['awardhunt_balances']` — Amex + per-program mile balances.
- `localStorage['awardhunt_recent']` — last 10 searches.

## Maintaining the data

`data.js` is hand-maintained and goes stale. `DATA_CHECKED` at the top records when it was last
verified, and the Partners tab surfaces that date to the user.

Re-check when touching it:
- **Transfer ratios and partners** — Amex adds and drops partners (Etihad Guest ended 30 June
  2026). Source: Amex's own transfer page.
- **Transfer bonuses** — usually a few weeks long. Delete expired entries rather than leaving them.
- **Award charts** — the figures in `CHARTS` are regular-season partner-award estimates and
  programs devalue with little notice. They are a starting point for comparison, not a quote.

Charts currently cover 9 programs across common region pairs. Adding a program means an entry in
`AMEX_PARTNERS` with `chart: 'fixed'`, a matching `CHARTS` block, and a `PARTNER_DISPLAY` entry —
missing the last one renders "undefined" on the card.
