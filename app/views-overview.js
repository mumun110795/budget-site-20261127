// Hearth & Ledger — the overview: the whole month on one screen. KPI band,
// every category's budget bar, the spending donut, the goals and the next bills.

import { HOUSEHOLD, UPCOMING_BILLS, GOALS, DEBT_NOTE } from './data.js';
import {
  categoryRows, totalIncome, totalPlanned, totalSpent, goalProjection, monthPace, daysInMonth,
} from './calc.js';
import { getCategories, getTransactions } from './state.js';
import { donutChart, progressBar } from './charts.js';
import { money, moneyShort, percent, monthsAheadLabel } from './format.js';

export function renderOverview(root) {
  const categories = getCategories();
  const transactions = getTransactions();
  const income = totalIncome();
  const planned = totalPlanned(categories);
  const spent = totalSpent(transactions);
  const rows = categoryRows(categories, transactions);
  const totalDays = daysInMonth(HOUSEHOLD.year, HOUSEHOLD.monthIndex);
  const pace = monthPace(categories, transactions, HOUSEHOLD.today, totalDays);
  const savedMoved = rows.filter((r) => r.kind === 'save').reduce((s, r) => s + r.spent, 0);
  const upcomingTotal = UPCOMING_BILLS.reduce((s, b) => s + b.amount, 0);

  const kpis = [
    { label: 'Take-home pay', value: money(income), note: 'Two salaries, see Planner' },
    { label: 'Planned to go out', value: money(planned), note: `${money(income - planned)} left unallocated` },
    { label: 'Actually out so far', value: money(spent), note: `Up to ${HOUSEHOLD.today} November` },
    { label: 'Left to spend', value: money(pace.leftToSpend), note: `${pace.daysLeft} days left · about ${money(pace.perDay)} a day` },
    { label: 'Moved to savings & debt', value: money(savedMoved), note: `${percent(savedMoved, income)} of take-home pay` },
  ];

  const bars = rows
    .map(
      (r) => `<div class="cat-row">
        <div class="cat-head">
          <span class="cat-name"><span class="cat-dot" style="background:${r.color}"></span>${r.name}</span>
          <span class="cat-figures">${money(r.spent)} <span class="muted">of ${money(r.budget)}</span></span>
        </div>
        ${progressBar({ used: r.spent, total: r.budget, color: r.color, label: r.name })}
        <div class="cat-left ${r.over ? 'over' : ''}">${r.over ? `${money(-r.left)} over plan` : `${money(r.left)} left`}</div>
      </div>`,
    )
    .join('');

  const legend = rows
    .filter((r) => r.spent > 0)
    .map((r) => `<li><span class="cat-dot" style="background:${r.color}"></span>${r.name}<span class="legend-amt">${money(r.spent)}</span></li>`)
    .join('');

  const goals = GOALS.map((g) => {
    const p = goalProjection(g);
    return `<div class="goal-card">
      <div class="goal-head"><h3>${g.name}</h3><span class="goal-pct">${percent(g.saved, g.target, 0)}</span></div>
      ${progressBar({ used: g.saved, total: g.target, color: '#38618c', label: g.name })}
      <p class="goal-figures">${money(g.saved)} of ${money(g.target)} · ${money(g.monthly)} a month</p>
      <p class="goal-date">Full in ${p.months} months — ${monthsAheadLabel(HOUSEHOLD.year, HOUSEHOLD.monthIndex, p.months)}</p>
    </div>`;
  }).join('');

  const bills = UPCOMING_BILLS.map(
    (b) => `<li><span class="bill-when">${b.when}</span><span class="bill-name">${b.name}</span><span class="bill-amt">${money(b.amount)}</span></li>`,
  ).join('');

  root.innerHTML = `
    <section class="page-head">
      <h1>${HOUSEHOLD.monthLabel} at a glance</h1>
      <p class="lede">${HOUSEHOLD.name} — ${HOUSEHOLD.members.toLowerCase()}, in ${HOUSEHOLD.city}.
      Every dollar of November's pay has a job below; the books are kept up to the ${HOUSEHOLD.today}th,
      and every figure is added up from the same expense log the Tracker shows.</p>
    </section>

    <section class="kpi-band" aria-label="Month summary">
      ${kpis.map((k) => `<div class="kpi"><div class="kpi-label">${k.label}</div><div class="kpi-value">${k.value}</div><div class="kpi-note">${k.note}</div></div>`).join('')}
    </section>

    <div class="grid-two">
      <section class="panel">
        <h2>Budget by category</h2>
        <p class="panel-sub">Planned versus actually spent, from the expense log. Four lines land
        exactly on plan — rent, the kids' budget and both payday transfers — and nothing is over,
        with three days to go.</p>
        ${bars}
      </section>
      <div class="stack">
        <section class="panel">
          <h2>Where it went</h2>
          ${donutChart(rows)}
          <ul class="legend">${legend}</ul>
        </section>
        <section class="panel">
          <h2>Coming up</h2>
          <ul class="bill-list">${bills}</ul>
          <p class="panel-sub">${money(upcomingTotal)} goes out in the first five days of December.
          November's own bills are all paid — see Bills for the calendar.</p>
          <p class="panel-sub debt-note"><strong>${DEBT_NOTE.name}: ${moneyShort(DEBT_NOTE.balance)}</strong> at ${DEBT_NOTE.apr}% APR.
          ${DEBT_NOTE.payoff}</p>
        </section>
      </div>
    </div>

    <section class="panel">
      <h2>Savings goals</h2>
      <div class="goal-grid">${goals}</div>
      <p class="panel-sub">Projections assume the monthly amounts above keep landing and the
      savings account keeps paying 3.5%. The Goals page has the calculator to test other amounts.</p>
    </section>`;
}
