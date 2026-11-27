# budget-site-20261127

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/mumun110795/budget-site-20261127/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/mumun110795/budget-site-20261127/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

**Hearth & Ledger** — a household budget site built around one worked example: the Hartley household's November 2026, every figure real within the example and added up from a single set of books, so no two pages can disagree about the same dollar.

Five sections, each reached from the nav, each doing what it says:

- **Overview** — the month at a glance: take-home pay, planned, spent and left-to-spend KPIs; a budget bar for all 11 categories (planned vs. actually spent); a spending donut; the three savings goals with projected dates; and December's first bills.
- **Planner** — the plan as an editable table. Change any category amount and the totals, the unallocated remainder, each category's share of pay and the live **50/30/20 check** (with a plain verdict per group) recompute as you type.
- **Tracker** — all 38 November transactions with a per-day spending chart, a category filter with live totals, and an add-a-line form that moves every total on the site at once.
- **Goals** — the three goals with progress, monthly amounts and interest-aware projections, the credit-card payoff story, and a **goal calculator** that runs the same maths on any target, savings, monthly amount and interest rate.
- **Bills** — November on a calendar grid with every recurring bill on its due day, an expected-vs-paid table (the two estimates that came in low freed $7.85), and the first bills of December.

The site is plain static files under `app/` — no build step, no network requests, no framework. Views are separate ES modules loaded on first visit, so the first load is 3 files (about 4.4 KB gzipped). Source is split by job: `data.js` (the books), `calc.js` (the arithmetic), `format.js`, `charts.js` (hand-rolled SVG), `state.js` (the working copy the tools edit), one `views-*.js` per section, and `main.js` (the router).

## Run it

```sh
# serve the site — any static server with app/ as its root
python3 -m http.server 8080 --directory app
# then open http://localhost:8080

# hand-in program: copies app/ + screenshots/ to the output dir and writes dossier.json
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=vdsf53gd&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
