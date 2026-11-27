// Hearth & Ledger — the worked example: the Hartley household's November 2026.
// Every figure on the site comes from the tables in this file. Category spending
// is never typed in twice: calc.js adds it up from the transactions below, so the
// overview, the planner and the tracker always agree with each other.

export const HOUSEHOLD = {
  name: 'The Hartley household',
  members: 'Two adults, one child, one very patient cat',
  city: 'Columbus, Ohio',
  monthLabel: 'November 2026',
  monthIndex: 10, // November, zero-based
  year: 2026,
  today: 27, // the books are kept up to the 27th
};

export const INCOME_SOURCES = [
  { name: 'Alex — salary', detail: 'Paid on the 1st and 15th', perPay: 2425, pays: 2 },
  { name: 'Sam — salary', detail: 'Paid every other Friday', perPay: 1000, pays: 2 },
];

// kind drives the 50/30/20 check: need, want, or save (debt payoff counts as save).
export const CATEGORIES = [
  { id: 'housing', name: 'Housing', kind: 'need', budget: 1850, color: '#2e6f5e' },
  { id: 'utilities', name: 'Utilities', kind: 'need', budget: 342, color: '#4c956c' },
  { id: 'groceries', name: 'Groceries', kind: 'need', budget: 820, color: '#74a12e' },
  { id: 'transport', name: 'Transport', kind: 'need', budget: 390, color: '#3e7cb1' },
  { id: 'health', name: 'Health', kind: 'need', budget: 110, color: '#5aa9a2' },
  { id: 'kids', name: 'Kids', kind: 'need', budget: 171, color: '#8a6bc9' },
  { id: 'home', name: 'Home & personal', kind: 'need', budget: 265, color: '#a26769' },
  { id: 'dining', name: 'Dining out', kind: 'want', budget: 240, color: '#d98e32' },
  { id: 'fun', name: 'Fun & hobbies', kind: 'want', budget: 212, color: '#e0b83c' },
  { id: 'debt', name: 'Debt payoff', kind: 'save', budget: 550, color: '#b0483e' },
  { id: 'savings', name: 'Savings transfers', kind: 'save', budget: 1700, color: '#38618c' },
];

// date is the day of November 2026. Amounts are dollars out of the door.
export const TRANSACTIONS = [
  { day: 1, text: 'Rent — November', category: 'housing', amount: 1850.0 },
  { day: 2, text: 'Streaming — video & music', category: 'fun', amount: 27.98 },
  { day: 2, text: 'Supermarket — weekly shop', category: 'groceries', amount: 168.22 },
  { day: 3, text: 'School lunch account top-up', category: 'kids', amount: 96.0 },
  { day: 3, text: 'Electric bill — October use', category: 'utilities', amount: 112.4 },
  { day: 4, text: 'Fuel — car', category: 'transport', amount: 52.3 },
  { day: 5, text: 'Coffee with Priya', category: 'dining', amount: 18.6 },
  { day: 6, text: 'Pharmacy — prescriptions', category: 'health', amount: 38.2 },
  { day: 6, text: 'Market — fruit & vegetables', category: 'groceries', amount: 54.1 },
  { day: 7, text: 'Car insurance — monthly', category: 'transport', amount: 142.0 },
  { day: 8, text: 'Restaurant — family dinner', category: 'dining', amount: 64.2 },
  { day: 8, text: 'Household supplies', category: 'home', amount: 42.75 },
  { day: 9, text: 'Internet bill', category: 'utilities', amount: 70.0 },
  { day: 9, text: 'Supermarket — weekly shop', category: 'groceries', amount: 172.85 },
  { day: 9, text: 'Hobbies — model kit', category: 'fun', amount: 44.5 },
  { day: 10, text: 'Gym membership', category: 'health', amount: 45.0 },
  { day: 11, text: 'Fuel — car', category: 'transport', amount: 48.75 },
  { day: 12, text: 'Mobile phones — two lines', category: 'utilities', amount: 90.0 },
  { day: 13, text: 'Bakery — bread & pastries', category: 'groceries', amount: 28.4 },
  { day: 13, text: "Clothing — kids' shoes", category: 'home', amount: 86.4 },
  { day: 14, text: 'Coffee shop — Saturday', category: 'dining', amount: 22.35 },
  { day: 15, text: 'Credit card — extra payment', category: 'debt', amount: 550.0 },
  { day: 15, text: 'Transfer — emergency fund', category: 'savings', amount: 900.0 },
  { day: 15, text: 'Transfer — holiday fund', category: 'savings', amount: 300.0 },
  { day: 15, text: 'Transfer — car replacement fund', category: 'savings', amount: 500.0 },
  { day: 15, text: 'Parking — downtown', category: 'transport', amount: 18.0 },
  { day: 15, text: 'Weekend outing — zoo tickets', category: 'fun', amount: 68.25 },
  { day: 16, text: 'Supermarket — weekly shop', category: 'groceries', amount: 159.3 },
  { day: 17, text: 'Swim lessons — deposit', category: 'kids', amount: 75.0 },
  { day: 18, text: 'Water & sewer bill', category: 'utilities', amount: 61.75 },
  { day: 19, text: 'Restaurant — date night', category: 'dining', amount: 58.9 },
  { day: 20, text: 'Market — fruit & vegetables', category: 'groceries', amount: 47.65 },
  { day: 20, text: 'Haircut', category: 'home', amount: 35.0 },
  { day: 21, text: 'Fuel — car', category: 'transport', amount: 55.1 },
  { day: 22, text: 'Coffee shop', category: 'dining', amount: 16.45 },
  { day: 22, text: 'Hobbies — board game', category: 'fun', amount: 25.0 },
  { day: 23, text: 'Supermarket — weekly shop', category: 'groceries', amount: 121.48 },
  { day: 24, text: 'Pharmacy — first aid & vitamins', category: 'health', amount: 21.65 },
];

// Recurring bills. paid is what actually left the account in November;
// a bill with paid === null is still to come (none are left this month).
export const BILLS = [
  { name: 'Rent', dueDay: 1, expected: 1850, paid: 1850, autopay: false, category: 'housing' },
  { name: 'Streaming — video & music', dueDay: 2, expected: 27.98, paid: 27.98, autopay: true, category: 'fun' },
  { name: 'Electric', dueDay: 5, expected: 118, paid: 112.4, autopay: true, category: 'utilities', note: 'Came in under the estimate' },
  { name: 'Car insurance', dueDay: 7, expected: 142, paid: 142, autopay: true, category: 'transport' },
  { name: 'Internet', dueDay: 9, expected: 70, paid: 70, autopay: true, category: 'utilities' },
  { name: 'Gym membership', dueDay: 10, expected: 45, paid: 45, autopay: true, category: 'health' },
  { name: 'Mobile phones', dueDay: 12, expected: 90, paid: 90, autopay: true, category: 'utilities' },
  { name: 'Water & sewer', dueDay: 18, expected: 64, paid: 61.75, autopay: false, category: 'utilities', note: 'Came in under the estimate' },
  { name: 'Credit card payment', dueDay: 24, expected: 550, paid: 550, autopay: false, category: 'debt', note: 'Paid early, on the 15th — the extra-payoff plan' },
];

export const UPCOMING_BILLS = [
  { name: 'Rent', when: 'Mon 1 Dec', amount: 1850 },
  { name: 'Streaming — video & music', when: 'Tue 2 Dec', amount: 27.98 },
  { name: 'Electric (estimate)', when: 'Fri 5 Dec', amount: 118 },
];

export const GOALS = [
  {
    id: 'emergency',
    name: 'Emergency fund',
    why: 'Six months of essentials, so a broken boiler is an errand, not a crisis.',
    target: 15000,
    saved: 9400,
    monthly: 900,
    apr: 3.5,
  },
  {
    id: 'holiday',
    name: 'Holiday fund',
    why: 'December gifts and travel, paid for before December arrives.',
    target: 1200,
    saved: 900,
    monthly: 300,
    apr: 0,
  },
  {
    id: 'car',
    name: 'Car replacement',
    why: 'The current car is 11 years old. The next one will be bought in cash.',
    target: 9000,
    saved: 3150,
    monthly: 500,
    apr: 3.5,
  },
];

export const DEBT_NOTE = {
  name: 'Credit card balance',
  balance: 2150,
  apr: 22.99,
  extraMonthly: 550,
  payoff: 'At $550 a month the card is clear in a little over 4 months — the last small payment lands around April 2027 — and the interest paid on the way is only about $107, against several hundred on minimum payments.',
};
