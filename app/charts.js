// Hearth & Ledger — hand-rolled SVG charts drawn from the real numbers:
// a spending donut, a per-day spending bar chart, and budget progress bars.

import { money, moneyShort } from './format.js';

function polar(cx, cy, r, angleDeg) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function arcPath(cx, cy, rOuter, rInner, startAngle, endAngle) {
  const [x1, y1] = polar(cx, cy, rOuter, startAngle);
  const [x2, y2] = polar(cx, cy, rOuter, endAngle);
  const [x3, y3] = polar(cx, cy, rInner, endAngle);
  const [x4, y4] = polar(cx, cy, rInner, startAngle);
  const large = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${rOuter} ${rOuter} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} L ${x3.toFixed(2)} ${y3.toFixed(2)} A ${rInner} ${rInner} 0 ${large} 0 ${x4.toFixed(2)} ${y4.toFixed(2)} Z`;
}

// Donut of where the money actually went. rows: [{name, spent, color}].
export function donutChart(rows, size = 220) {
  const total = rows.reduce((s, r) => s + r.spent, 0);
  if (total <= 0) return '';
  const cx = size / 2;
  const cy = size / 2;
  const rOuter = size / 2 - 4;
  const rInner = rOuter * 0.62;
  let angle = 0;
  const parts = [];
  for (const row of rows) {
    if (row.spent <= 0) continue;
    const sweep = (row.spent / total) * 360;
    const end = Math.min(360, angle + sweep - 0.6); // hairline gap between slices
    if (end > angle) {
      parts.push(`<path d="${arcPath(cx, cy, rOuter, rInner, angle, end)}" fill="${row.color}"><title>${row.name}: ${money(row.spent)}</title></path>`);
    }
    angle += sweep;
  }
  return `<svg viewBox="0 0 ${size} ${size}" class="donut" role="img" aria-label="Spending by category, total ${money(total)}">
    ${parts.join('')}
    <text x="${cx}" y="${cy - 6}" class="donut-total">${moneyShort(total)}</text>
    <text x="${cx}" y="${cy + 16}" class="donut-label">spent in November</text>
  </svg>`;
}

// Vertical bars of spending per day. days: number[] indexed from day 1.
export function dailyBarsChart(days, { width = 720, height = 180 } = {}) {
  const max = Math.max(...days, 1);
  const gap = 3;
  const barW = (width - gap * (days.length - 1)) / days.length;
  const bars = days
    .map((v, i) => {
      const h = Math.max(1, (v / max) * (height - 28));
      const x = i * (barW + gap);
      const y = height - 18 - h;
      const cls = v === max ? 'bar bar-peak' : 'bar';
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="2" class="${cls}"><title>Day ${i + 1}: ${money(v)}</title></rect>
      <text x="${(x + barW / 2).toFixed(1)}" y="${height - 4}" class="bar-day">${i + 1}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${width} ${height}" class="daily-bars" role="img" aria-label="Spending per day, highest day ${money(max)}">${bars}</svg>`;
}

// One horizontal progress bar: spent against budget (or saved against target).
export function progressBar({ used, total, color, label }) {
  const pct = total > 0 ? Math.min(100, (used / total) * 100) : 0;
  const over = used > total;
  return `<div class="progress" role="img" aria-label="${label}: ${money(used)} of ${money(total)}">
    <div class="progress-track">
      <div class="progress-fill${over ? ' progress-over' : ''}" style="width:${pct.toFixed(1)}%;${over ? '' : `background:${color}`}"></div>
    </div>
  </div>`;
}

// A segmented share bar (the 50/30/20 check): segments sized by share of income,
// with a marker at each rule-of-thumb target boundary drawn by the caller.
export function shareBar(segments) {
  const parts = segments
    .map((s) => `<div class="share-seg" style="width:${s.share.toFixed(2)}%;background:${s.color}" title="${s.label}: ${s.share.toFixed(1)}%"></div>`)
    .join('');
  return `<div class="share-bar">${parts}</div>`;
}
