# best-household-budget-site-20261126-1457

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/casg7322-ui/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/casg7322-ui/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

Dompet Santoso — Household Budget for the Santoso Family: envelopes, bills, goals, 45 real transactions, November 2026.

A working household budget site for one Indonesian family — Budi, Sari and their daughter Inayah in Bandung. The dashboard shows November 2026 at a glance: income Rp 17.050.000, spending Rp 8.550.300, and Rp 8.499.700 left over, with a spending donut, budget health, upcoming bills, recent transactions and a six-month trend. Every figure on the site is computed from a single dataset of 45 real transactions (October + November 2026), so income minus spending always equals the money left, and every budget bar is the sum of that category's transactions.

Sections, all reached from the top navigation:

- **Dashboard** — 4 stat cards, spending donut, budget health, bills, recent transactions, 6-month trend, with an October/November month switcher that recomputes everything.
- **Transaksi** — the full transaction list with a category filter, plus a working add-transaction form (saved in the browser; the dashboard, budgets and reports update immediately).
- **Anggaran** — envelope budgeting: 7 envelopes (Belanja, Makan, Transport, Tagihan, Sekolah, Kesehatan, Hiburan) with limits you can edit and save.
- **Tagihan** — 7 recurring bills (SPP, BPJS, PDAM, IndiHome, PLN, cicilan motor, iuran RT) with paid status taken from the matching transaction, plus a November due-date calendar.
- **Tujuan** — 4 savings goals (Dana Darurat, Liburan Keluarga, Laptop Inayah, Renovasi Dapur) with progress and monthly amounts needed.
- **Laporan** — six-month income-vs-spending chart, savings rate, and what the family learned.

No build step, no network requests, no framework: plain HTML, CSS and JavaScript under `app/`, served by any static server. Data lives in the browser only (localStorage) and is never sent anywhere.

## Run it

```sh
python3 -m http.server 8080 --directory app
```

Then open http://localhost:8080 — and resize to a phone width (390px) to see the mobile layout.

---

<sub>Entered on [make.fun](https://make.fun/?ref=e0ar5hn0&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>

---
