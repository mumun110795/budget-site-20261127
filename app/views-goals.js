// Hearth & Ledger — savings goals and the goal calculator. Projections count
// monthly contributions from December and compound the interest monthly;
// the calculator below runs the same maths on any numbers you give it.

import { HOUSEHOLD, GOALS, DEBT_NOTE } from './data.js';
import { goalProjection, calculatorProjection } from './calc.js';
import { progressBar } from './charts.js';
import { money, moneyShort, percent, monthsAheadLabel } from './format.js';

function projectionLine(goal) {
  const p = goalProjection(goal);
  if (p.months === 0) return 'Already there.';
  if (!Number.isFinite(p.months)) return 'Not reachable at this monthly amount.';
  const interest =
    p.interest >= 1 ? `, with about ${moneyShort(p.interest)} of that coming from interest` : '';
  return `At ${money(goal.monthly)} a month the remaining ${money(goal.target - goal.saved)} takes
    ${p.months} more contributions — full in ${monthsAheadLabel(HOUSEHOLD.year, HOUSEHOLD.monthIndex, p.months)}${interest}.`;
}

export function renderGoals(root) {
  const goalCards = GOALS.map(
    (g) => `<article class="panel goal-detail">
      <div class="goal-head"><h2>${g.name}</h2><span class="goal-pct">${percent(g.saved, g.target, 0)} there</span></div>
      <p class="goal-why">${g.why}</p>
      ${progressBar({ used: g.saved, total: g.target, color: '#38618c', label: g.name })}
      <dl class="goal-stats">
        <div><dt>Saved</dt><dd>${money(g.saved)}</dd></div>
        <div><dt>Target</dt><dd>${money(g.target)}</dd></div>
        <div><dt>Monthly</dt><dd>${money(g.monthly)}</dd></div>
        <div><dt>Account pays</dt><dd>${g.apr}% APR</dd></div>
      </dl>
      <p class="panel-sub">${projectionLine(g)}</p>
    </article>`,
  ).join('');

  root.innerHTML = `
    <section class="page-head">
      <h1>Goals, with dates on them</h1>
      <p class="lede">A goal without a date is a wish. Each of these has a monthly amount that
      leaves the account on payday — before spending starts — and a month when it lands.</p>
    </section>

    <div class="goal-stack">${goalCards}</div>

    <section class="panel">
      <h2>The debt being cleared first</h2>
      <p>${DEBT_NOTE.payoff} The card is why savings sit at 32.8% of pay this year:
      every dollar of the ${moneyShort(DEBT_NOTE.extraMonthly)} monthly payment is a dollar
      of 22.99% interest not charged next month.</p>
    </section>

    <section class="panel">
      <h2>Goal calculator</h2>
      <p class="panel-sub">Your turn: name a target, what is already saved, and what can leave
      the account each month. The answer counts contributions from next month and compounds
      the interest monthly, the same way the projections above are worked out.</p>
      <form id="calc-form" class="calc-form">
        <label>Target $ <input id="calc-target" type="number" min="1" step="any" value="15000" required></label>
        <label>Already saved $ <input id="calc-saved" type="number" min="0" step="any" value="9400" required></label>
        <label>A month $ <input id="calc-monthly" type="number" min="0" step="any" value="900" required></label>
        <label>Interest, % a year <input id="calc-apr" type="number" min="0" step="any" value="3.5" required></label>
        <button type="submit" class="btn">Work it out</button>
      </form>
      <div id="calc-result" class="calc-result" aria-live="polite"></div>
    </section>`;

  const result = root.querySelector('#calc-result');
  const run = () => {
    const values = {
      target: parseFloat(root.querySelector('#calc-target').value),
      saved: parseFloat(root.querySelector('#calc-saved').value),
      monthly: parseFloat(root.querySelector('#calc-monthly').value),
      apr: parseFloat(root.querySelector('#calc-apr').value),
    };
    if ([values.target, values.saved, values.monthly, values.apr].some((v) => !(v >= 0)) || values.target <= 0) {
      result.innerHTML = '<p>Give the calculator a target above zero and amounts of zero or more.</p>';
      return;
    }
    const p = calculatorProjection(values);
    if (p.months === 0) {
      result.innerHTML = `<p><strong>Already there.</strong> The savings cover the target today.</p>`;
    } else if (!Number.isFinite(p.months)) {
      result.innerHTML = `<p><strong>Never, at ${money(values.monthly)} a month.</strong> With nothing added each month the target stays out of reach — try a monthly amount above zero.</p>`;
    } else {
      result.innerHTML = `<p><strong>${p.months} months</strong> — the target is reached in
        <strong>${monthsAheadLabel(HOUSEHOLD.year, HOUSEHOLD.monthIndex, p.months)}</strong>.
        On top of the ${money(values.saved)} already saved, you add ${money(values.monthly * p.months)}
        of new money (${money(values.monthly)} × ${p.months}) and interest adds about ${moneyShort(p.interest)}.</p>`;
    }
  };
  root.querySelector('#calc-form').addEventListener('submit', (e) => {
    e.preventDefault();
    run();
  });
  run();
}
