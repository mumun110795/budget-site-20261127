// Hearth & Ledger — the planner: the month's plan as an editable table.
// Change any amount and the totals, the shares and the 50/30/20 check all
// recompute as you type. Nothing is saved: a reload restores the worked example.

import { INCOME_SOURCES } from './data.js';
import { totalIncome, totalPlanned, fiftyThirtyTwenty } from './calc.js';
import { getCategories, setCategoryBudget } from './state.js';
import { money, moneyShort, percent } from './format.js';

const KIND_TITLES = {
  need: 'Needs — the bills and basics',
  want: 'Wants — the fun stuff, kept honest',
  save: 'Savings & debt payoff — paid first, on payday',
};

const KIND_VERDICTS = {
  need: (d) =>
    d > 0
      ? `Over the 50% guideline by ${moneyShort(d)} — rent alone is most of it, so the fix here is slow: this is the number to watch when the lease renews.`
      : `Within the 50% guideline, with ${moneyShort(-d)} to spare.`,
  want: (d) =>
    d > 0
      ? `Over the 30% guideline by ${moneyShort(d)} — the first place to trim if a month runs hot.`
      : `Well under the 30% guideline — this household's wants are modest; the plan prefers it that way while the card is being cleared.`,
  save: (d) =>
    d > 0
      ? `Ahead of the 20% guideline by ${moneyShort(d)} — deliberate, until the credit card is gone and the emergency fund is full.`
      : `Under the 20% guideline by ${moneyShort(-d)} — top this up before adding anywhere else.`,
};

export function renderPlanner(root) {
  const income = totalIncome();

  const incomeRows = INCOME_SOURCES.map(
    (s) => `<tr><td>${s.name}</td><td class="detail">${s.detail}</td><td class="num">${money(s.perPay)} × ${s.pays}</td><td class="num strong">${money(s.perPay * s.pays)}</td></tr>`,
  ).join('');

  const groups = ['need', 'want', 'save']
    .map((kind) => {
      const rows = getCategories()
        .filter((c) => c.kind === kind)
        .map(
          (c) => `<tr>
            <td><span class="cat-dot" style="background:${c.color}"></span>${c.name}</td>
            <td class="num"><label class="sr-only" for="budget-${c.id}">Monthly budget for ${c.name}</label>
            <span class="input-wrap">$<input id="budget-${c.id}" data-category="${c.id}" type="number" min="0" step="10" value="${c.budget}" inputmode="decimal"></span></td>
            <td class="num" data-share-for="${c.id}">${percent(c.budget, income)}</td>
          </tr>`,
        )
        .join('');
      return `<h3 class="kind-title">${KIND_TITLES[kind]}</h3>
        <table class="plan-table"><thead><tr><th>Category</th><th class="num">Planned a month</th><th class="num">Share of pay</th></tr></thead><tbody>${rows}</tbody></table>`;
    })
    .join('');

  root.innerHTML = `
    <section class="page-head">
      <h1>The November plan</h1>
      <p class="lede">The plan is written on payday, before the month can argue. Edit any amount —
      the totals and the 50/30/20 check below follow as you type. The plan only balances when
      every dollar of pay is given a job or honestly left unallocated.</p>
    </section>

    <section class="panel">
      <h2>Money in</h2>
      <table class="plan-table"><thead><tr><th>Source</th><th>When</th><th class="num">Each pay</th><th class="num">A month</th></tr></thead>
      <tbody>${incomeRows}
      <tr class="total-row"><td colspan="3">Take-home pay</td><td class="num strong">${money(income)}</td></tr></tbody></table>
    </section>

    <section class="panel">
      <h2>Money out — the plan</h2>
      ${groups}
      <div class="plan-summary">
        <div class="sum-cell"><div class="kpi-label">Planned in total</div><div class="kpi-value" id="plan-total"></div></div>
        <div class="sum-cell"><div class="kpi-label">Take-home pay</div><div class="kpi-value">${money(income)}</div></div>
        <div class="sum-cell"><div class="kpi-label">Unallocated</div><div class="kpi-value" id="plan-unallocated"></div>
        <div class="kpi-note" id="plan-unallocated-note"></div></div>
      </div>
      <p class="panel-sub">The unallocated remainder is deliberate: it is the month's shock absorber.
      Anything still there on the 30th is swept to the emergency fund.</p>
    </section>

    <section class="panel">
      <h2>The 50/30/20 check</h2>
      <p class="panel-sub">A rule of thumb, not a law: about 50% of take-home pay on needs, 30% on
      wants, 20% to savings and debt. Here is this plan against it, live.</p>
      <div id="ftt-panel"></div>
    </section>`;

  const refresh = () => {
    const categories = getCategories();
    const planned = totalPlanned(categories);
    document.getElementById('plan-total').textContent = money(planned);
    const unallocatedEl = document.getElementById('plan-unallocated');
    unallocatedEl.textContent = money(income - planned);
    unallocatedEl.classList.toggle('over-text', income - planned < 0);
    document.getElementById('plan-unallocated-note').textContent =
      income - planned < 0
        ? 'The plan spends more than the pay — something above has to give.'
        : 'Every dollar is accounted for.';
    for (const c of categories) {
      const cell = root.querySelector(`[data-share-for="${c.id}"]`);
      if (cell) cell.textContent = percent(c.budget, income);
    }
    const { rows, unallocated, unallocatedShare } = fiftyThirtyTwenty(categories, income);
    document.getElementById('ftt-panel').innerHTML = rows
      .map((r) => {
        const kind = r.label === 'Needs' ? 'need' : r.label === 'Wants' ? 'want' : 'save';
        return `<div class="ftt-row">
          <div class="ftt-head"><span class="ftt-name">${r.label}</span>
          <span class="ftt-figures">${money(r.amount)} · ${r.share.toFixed(1)}% of pay <span class="muted">(guideline ${r.target}% = ${money(r.targetAmount)})</span></span></div>
          <div class="ftt-track"><div class="ftt-fill ftt-${kind}" style="width:${Math.min(100, (r.share / 60) * 100).toFixed(1)}%"></div><div class="ftt-marker" style="left:${((r.target / 60) * 100).toFixed(1)}%"></div></div>
          <p class="ftt-verdict">${KIND_VERDICTS[kind](r.diff)}</p>
        </div>`;
      })
      .join('') + `<p class="panel-sub">Plus ${money(unallocated)} unallocated (${unallocatedShare.toFixed(1)}%) — counted in none of the three, by design.</p>`;
  };

  root.querySelectorAll('input[data-category]').forEach((input) => {
    input.addEventListener('input', () => {
      setCategoryBudget(input.dataset.category, parseFloat(input.value));
      refresh();
    });
  });

  refresh();
}
