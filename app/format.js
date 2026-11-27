// Hearth & Ledger — formatting helpers: money, percents and dates, one way everywhere.

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function money(value, { cents = true } = {}) {
  const rounded = cents ? value : Math.round(value);
  const text = Math.abs(rounded).toLocaleString('en-US', {
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: cents ? 2 : 0,
  });
  return `${rounded < 0 ? '−' : ''}$${text}`;
}

export function moneyShort(value) {
  return money(value, { cents: false });
}

export function percent(part, whole, digits = 1) {
  if (!whole) return '0%';
  return `${((part / whole) * 100).toFixed(digits)}%`;
}

export function monthName(index) {
  return MONTH_NAMES[index];
}

export function dayName(year, monthIndex, day) {
  return DAY_NAMES[new Date(year, monthIndex, day).getDay()];
}

export function dateLabel(year, monthIndex, day) {
  return `${dayName(year, monthIndex, day)} ${day} ${MONTH_NAMES[monthIndex]}`;
}

export function monthYearLabel(year, monthIndex) {
  return `${MONTH_NAMES[monthIndex]} ${year}`;
}

// "in 7 months — June 2027", counted from the household's current month.
export function monthsAheadLabel(baseYear, baseMonthIndex, months) {
  const d = new Date(baseYear, baseMonthIndex + months, 1);
  return `${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;
}
