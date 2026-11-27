// Hearth & Ledger — the expense tracker: every November transaction, the
// per-day chart, a category filter with live totals, and the add-a-line form.
// The category totals here are the same numbers the overview's bars show.

import { HOUSEHOLD } from './data.js';
import { dailyTotals, totalSpent, daysInMonth } from './calc.js';
import { getCategories, getTransactions, addTransaction } from './state.js';
import { dailyBarsChart } from './charts.js';
import { money, dateLabel } from './format.js';

let activeFilter = 'all';

export function renderTracker(root) {
  const categories = getCategories();
  const all = getTransactions();
  const totalDays = daysInMonth(HOUSEHOLD.year, HOUSEHOLD.monthIndex);
  const days = dailyTotals(all, totalDays);
  const peakDay = days.indexOf(Math.max(...days)) + 1;
  const spent = totalSpent(all);
  const byCategory = new Map(categories.map((c) => [c.id, c]));

  const shown = activeFilter === 'all' ? all : all.filter((t) => t.category === activeFilter);
  const shownTotal = totalSpent(shown);

  const rows = [...shown]
    .sort((a, b) => a.day - b.day)
    .map((t) => {
      const c = byCategory.get(t.category);
      return `<tr>
        <td class="date-cell">${dateLabel(HOUSEHOLD.year, HOUSEHOLD.monthIndex, t.day)}</td>
        <td>${t.text}</td>
        <td><span class="chip"><span class="cat-dot" style="background:${c.color}"></span>${c.name}</span></td>
        <td class="num strong">${money(t.amount)}</td>
      </tr>`;
    })
    .join('');

  const options = categories
    .map((c) => `<option value="${c.id}"${activeFilter === c.id ? ' selected' : ''}>${c.name}</option>`)
    .join('');

  const dayOptions = Array.from({ length: HOUSEHOLD.today }, (_, i) => i + 1)
    .map((d) => `<option value="${d}"${d === HOUSEHOLD.today ? ' selected' : ''}>${d} November</option>`)
    .join('');

  root.innerHTML = `
    <section class="page-head">
      <h1>November, line by line</h1>
      <p class="lede">Every transaction the household has logged this month — ${all.length} lines,
      ${money(spent)} in all. The busiest day was the ${peakDay}th (${money(days[peakDay - 1])}:
      payday transfers, the card payment and the zoo all landed together).</p>
    </section>

    <section class="panel">
      <h2>Spending per day</h2>
      ${dailyBarsChart(days)}
      <p class="panel-sub">Bars run to the ${HOUSEHOLD.today}th; the rest of the month is still blank paper.
      The tall bars are bill days, not splurges — the 1st is rent, the 15th is transfer day.</p>
    </section>

    <section class="panel">
      <div class="tracker-tools">
        <label class="filter-label">Show
          <select id="tracker-filter">
            <option value="all"${activeFilter === 'all' ? ' selected' : ''}>All categories</option>
            ${options}
          </select>
        </label>
        <div class="tracker-total" id="tracker-total">${shown.length} lines · ${money(shownTotal)}</div>
      </div>
      <table class="log-table">
        <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>
        <tbody>${rows}</tbody>
        <tfoot><tr class="total-row"><td colspan="3">Total shown</td><td class="num strong">${money(shownTotal)}</td></tr></tfoot>
      </table>
    </section>

    <section class="panel">
      <h2>Add a line</h2>
      <p class="panel-sub">Bought something? Log it and every total on the site — this page, the
      overview's bars, the category's remaining budget — moves at once. Reloading the page
      restores the worked example.</p>
      <form id="add-form" class="add-form">
        <label>Day <select id="add-day">${dayOptions}</select></label>
        <label class="grow">What <input id="add-text" type="text" required maxlength="60" placeholder="e.g. Supermarket — top-up shop"></label>
        <label>Category <select id="add-category">${options}</select></label>
        <label>Amount $ <input id="add-amount" type="number" min="0.01" step="0.01" required placeholder="0.00"></label>
        <button type="submit" class="btn">Add line</button>
      </form>
    </section>`;

  root.querySelector('#tracker-filter').addEventListener('change', (e) => {
    activeFilter = e.target.value;
    renderTracker(root);
  });

  root.querySelector('#add-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const amount = parseFloat(root.querySelector('#add-amount').value);
    const text = root.querySelector('#add-text').value.trim();
    if (!text || !(amount > 0)) return;
    addTransaction({
      day: parseInt(root.querySelector('#add-day').value, 10),
      text,
      category: root.querySelector('#add-category').value,
      amount,
    });
    renderTracker(root);
  });
}
