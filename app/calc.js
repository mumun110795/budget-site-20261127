// Hearth & Ledger — the arithmetic. Every total on the site is computed here
// from data.js, so no two pages can disagree about the same dollar.

import { INCOME_SOURCES } from './data.js';

export function totalIncome() {
  return INCOME_SOURCES.reduce((sum, s) => sum + s.perPay * s.pays, 0);
}

export function spentByCategory(transactions) {
  const totals = new Map();
  for (const t of transactions) {
    totals.set(t.category, (totals.get(t.category) ?? 0) + t.amount);
  }
  return totals;
}

export function totalSpent(transactions) {
  return transactions.reduce((sum, t) => sum + t.amount, 0);
}

export function totalPlanned(categories) {
  return categories.reduce((sum, c) => sum + c.budget, 0);
}

// One row per category: what was planned, what the transactions add up to,
// and what is left. over is true when spending has passed the plan.
export function categoryRows(categories, transactions) {
  const spent = spentByCategory(transactions);
  return categories.map((c) => {
    const used = spent.get(c.id) ?? 0;
    return { ...c, spent: used, left: c.budget - used, over: used > c.budget };
  });
}

// The 50/30/20 rule of thumb, measured against take-home pay (not the plan),
// with the unallocated remainder shown as its own slice so the bars sum to 100%.
export function fiftyThirtyTwenty(categories, income) {
  const groups = {
    need: { label: 'Needs', target: 50, amount: 0 },
    want: { label: 'Wants', target: 30, amount: 0 },
    save: { label: 'Savings & debt payoff', target: 20, amount: 0 },
  };
  for (const c of categories) groups[c.kind].amount += c.budget;
  const planned = totalPlanned(categories);
  const rows = Object.values(groups).map((g) => ({
    ...g,
    share: income ? (g.amount / income) * 100 : 0,
    targetAmount: (income * g.target) / 100,
    diff: g.amount - (income * g.target) / 100,
  }));
  return { rows, unallocated: income - planned, unallocatedShare: income ? ((income - planned) / income) * 100 : 0 };
}

// Month-by-month projection of a savings goal with monthly contributions and
// interest compounded monthly. Contributions land at the end of each month,
// starting next month. Returns the months needed and the interest earned.
export function goalProjection(goal) {
  const { target, saved, monthly, apr } = goal;
  if (saved >= target) return { months: 0, interest: 0, finalBalance: saved };
  if (monthly <= 0) return { months: Infinity, interest: 0, finalBalance: saved };
  const rate = apr / 100 / 12;
  let balance = saved;
  let months = 0;
  while (balance < target && months < 1200) {
    balance = balance * (1 + rate) + monthly;
    months += 1;
  }
  const contributed = saved + monthly * months;
  return { months, interest: Math.max(0, balance - contributed), finalBalance: balance };
}

// The same projection for the calculator, from raw input values.
export function calculatorProjection({ target, saved, monthly, apr }) {
  return goalProjection({ target, saved, monthly, apr });
}

// Spending per day of the month, for the tracker's bar chart.
export function dailyTotals(transactions, daysInMonth) {
  const days = new Array(daysInMonth).fill(0);
  for (const t of transactions) {
    if (t.day >= 1 && t.day <= daysInMonth) days[t.day - 1] += t.amount;
  }
  return days;
}

export function daysInMonth(year, monthIndex) {
  return new Date(year, monthIndex + 1, 0).getDate();
}

// Largest remainder of the month still unspent, and the days left to spend it in.
export function monthPace(categories, transactions, today, totalDays) {
  const leftToSpend = totalPlanned(categories) - totalSpent(transactions);
  const daysLeft = totalDays - today;
  return {
    leftToSpend,
    daysLeft,
    perDay: daysLeft > 0 ? leftToSpend / daysLeft : 0,
  };
}
