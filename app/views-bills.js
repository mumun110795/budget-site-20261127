// Hearth & Ledger — the bill calendar: November on one grid, every recurring
// bill on its due day, what was expected against what actually left, and the
// first bills of December that the month has to be ready for.

import { HOUSEHOLD, BILLS, UPCOMING_BILLS } from './data.js';
import { daysInMonth } from './calc.js';
import { money, dayName } from './format.js';

export function renderBills(root) {
  const { year, monthIndex } = HOUSEHOLD;
  const totalDays = daysInMonth(year, monthIndex);
  const firstWeekday = new Date(year, monthIndex, 1).getDay(); // 0 = Sunday
  const byDay = new Map();
  for (const b of BILLS) byDay.set(b.dueDay, b);

  const cells = [];
  for (let i = 0; i < firstWeekday; i++) cells.push('<div class="cal-cell cal-blank"></div>');
  for (let day = 1; day <= totalDays; day++) {
    const bill = byDay.get(day);
    const isToday = day === HOUSEHOLD.today;
    cells.push(`<div class="cal-cell${isToday ? ' cal-today' : ''}">
      <div class="cal-day">${day}${isToday ? ' <span class="today-tag">today</span>' : ''}</div>
      ${bill ? `<div class="cal-bill"><span class="cal-bill-name">${bill.name}</span><span class="cal-bill-amt">${money(bill.paid ?? bill.expected)}</span><span class="cal-bill-state">${bill.paid !== null ? 'paid' : 'due'}</span></div>` : ''}
    </div>`);
  }

  const expectedTotal = BILLS.reduce((s, b) => s + b.expected, 0);
  const paidTotal = BILLS.reduce((s, b) => s + (b.paid ?? 0), 0);

  const rows = BILLS.map(
    (b) => `<tr>
      <td>${dayName(year, monthIndex, b.dueDay)} ${b.dueDay} Nov</td>
      <td>${b.name}${b.note ? `<div class="row-note">${b.note}</div>` : ''}</td>
      <td>${b.autopay ? 'Autopay' : 'By hand'}</td>
      <td class="num">${money(b.expected)}</td>
      <td class="num strong">${b.paid !== null ? money(b.paid) : '—'}</td>
      <td><span class="status ${b.paid !== null ? 'status-paid' : 'status-due'}">${b.paid !== null ? 'Paid' : 'Due'}</span></td>
    </tr>`,
  ).join('');

  const upcoming = UPCOMING_BILLS.map(
    (b) => `<li><span class="bill-when">${b.when}</span><span class="bill-name">${b.name}</span><span class="bill-amt">${money(b.amount)}</span></li>`,
  ).join('');

  root.innerHTML = `
    <section class="page-head">
      <h1>November's bills</h1>
      <p class="lede">Nine bills, ${money(paidTotal)} paid against ${money(expectedTotal)} expected —
      the two estimates that came in low (electric and water) freed ${money(expectedTotal - paidTotal)}.
      Nothing is left due this month; the calendar below is the household's proof, and December's
      first bills are already listed under it.</p>
    </section>

    <section class="panel">
      <div class="cal-week"><span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span></div>
      <div class="cal-grid">${cells.join('')}</div>
    </section>

    <section class="panel">
      <h2>Expected versus paid</h2>
      <table class="log-table">
        <thead><tr><th>Due</th><th>Bill</th><th>How</th><th class="num">Expected</th><th class="num">Paid</th><th>Status</th></tr></thead>
        <tbody>${rows}</tbody>
        <tfoot><tr class="total-row"><td colspan="3">All nine bills</td><td class="num">${money(expectedTotal)}</td><td class="num strong">${money(paidTotal)}</td><td></td></tr></tfoot>
      </table>
    </section>

    <section class="panel">
      <h2>First bills of December</h2>
      <ul class="bill-list">${upcoming}</ul>
      <p class="panel-sub">Rent lands the day after November's last payday weekend — which is
      exactly why the plan leaves ${money(200)} unallocated and sweeps what is left into savings
      only after the rent is covered.</p>
    </section>`;
}
