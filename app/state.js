// Hearth & Ledger — the working copy of the books. The planner edits category
// budgets and the tracker adds expenses; both write here, so every view reads
// the same numbers. Nothing is persisted: a reload returns to the worked
// example in data.js, exactly as the pages say.

import { CATEGORIES, TRANSACTIONS } from './data.js';

const state = {
  categories: CATEGORIES.map((c) => ({ ...c })),
  transactions: TRANSACTIONS.map((t) => ({ ...t })),
  listeners: new Set(),
};

export function getCategories() {
  return state.categories;
}

export function getTransactions() {
  return state.transactions;
}

export function setCategoryBudget(id, amount) {
  const cat = state.categories.find((c) => c.id === id);
  if (!cat) return;
  cat.budget = Math.max(0, Number.isFinite(amount) ? amount : 0);
  emit();
}

export function addTransaction(tx) {
  state.transactions.push(tx);
  state.transactions.sort((a, b) => a.day - b.day);
  emit();
}

export function onChange(fn) {
  state.listeners.add(fn);
  return () => state.listeners.delete(fn);
}

function emit() {
  for (const fn of state.listeners) fn();
}
