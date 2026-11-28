// charts.js — small hand-rolled SVG charts. No libraries, no canvas tricks:
// each function takes plain data and returns an SVG string the views drop
// into the page. All charts scale to their container and re-render when
// the year selector or a metric toggle changes.
const NS = 'http://www.w3.org/2000/svg';

export function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = nice * mag;
  const start = Math.floor(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + size * 0.001; v += size) ticks.push(v);
  return ticks;
}

function fmtTick(v) {
  if (Math.abs(v) >= 1000) return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  if (Math.abs(v - Math.round(v)) < 0.001) return String(Math.round(v));
  return String(Math.round(v * 10) / 10);
}

// Line chart with labelled points. `series` is { label, unit, values }
// and `years` the x axis. `highlightYear` draws a marker on one year.
export function lineChart(series, years, highlightYear) {
  const W = 640;
  const H = 300;
  const padL = 56;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const vals = years.map((y) => series.values[y]);
  let min = Math.min(...vals);
  let max = Math.max(...vals);
  const pad = (max - min) * 0.12 || 1;
  min -= pad;
  max += pad;
  const x = (i) => padL + (i * (W - padL - padR)) / (years.length - 1);
  const y = (v) => padT + (1 - (v - min) / (max - min)) * (H - padT - padB);
  const ticks = niceTicks(min, max, 4);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(series.label)} chart, ${years[0]} to ${years[years.length - 1]}" preserveAspectRatio="xMidYMid meet">`;
  for (const t of ticks) {
    s += `<line x1="${padL}" y1="${y(t)}" x2="${W - padR}" y2="${y(t)}" stroke="#e3e8ee" stroke-width="1"/>`;
    s += `<text x="${padL - 8}" y="${y(t) + 4}" text-anchor="end" font-size="11" fill="#5b6b7c">${fmtTick(t)}</text>`;
  }
  for (let i = 0; i < years.length; i++) {
    s += `<text x="${x(i)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#5b6b7c">${years[i]}</text>`;
  }
  const points = vals.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  s += `<polyline points="${points}" fill="none" stroke="#0b6b5b" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  vals.forEach((v, i) => {
    const hot = years[i] === highlightYear;
    s += `<circle cx="${x(i)}" cy="${y(v)}" r="${hot ? 6 : 4}" fill="${hot ? '#d98a1f' : '#0b6b5b'}" stroke="#fff" stroke-width="2"/>`;
    s += `<text x="${x(i)}" y="${y(v) - 10}" text-anchor="middle" font-size="11" font-weight="${hot ? 700 : 400}" fill="#17303f">${fmtTick(v)}</text>`;
  });
  s += '</svg>';
  return s;
}

// Horizontal bar comparison. `rows` is [{ name, value }] already sorted
// largest first; `format` turns a value into its axis label.
export function barChart(rows, format, highlightName) {
  const W = 640;
  const rowH = 34;
  const H = rowH * rows.length + 30;
  const padL = 132;
  const padR = 70;
  const max = Math.max(...rows.map((r) => r.value));
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar comparison" preserveAspectRatio="xMidYMid meet">`;
  rows.forEach((r, i) => {
    const y = 14 + i * rowH;
    const w = ((W - padL - padR) * r.value) / max;
    const hot = r.name === highlightName;
    s += `<text x="${padL - 8}" y="${y + 13}" text-anchor="end" font-size="12" fill="#17303f" font-weight="${hot ? 700 : 400}">${esc(r.name)}</text>`;
    s += `<rect x="${padL}" y="${y}" width="${Math.max(w, 2)}" height="18" rx="4" fill="${hot ? '#d98a1f' : '#0b6b5b'}"/>`;
    s += `<text x="${padL + w + 8}" y="${y + 13}" font-size="12" fill="#17303f">${esc(format(r.value))}</text>`;
  });
  s += '</svg>';
  return s;
}

// Donut chart with a legend. `slices` is [{ name, value, color }];
// the centre shows the total.
export function donutChart(slices, totalLabel, totalValue) {
  const W = 640;
  const H = 260;
  const cx = 130;
  const cy = 130;
  const r = 96;
  const inner = 58;
  const total = slices.reduce((a, s) => a + s.value, 0);
  let angle = -Math.PI / 2;
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Share donut chart" preserveAspectRatio="xMidYMid meet">`;
  for (const slice of slices) {
    const frac = slice.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    s += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${slice.color}"/>`;
  }
  s += `<text x="${cx}" y="${cy - 6}" text-anchor="middle" font-size="20" font-weight="700" fill="#17303f">${esc(totalValue)}</text>`;
  s += `<text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="11" fill="#5b6b7c">${esc(totalLabel)}</text>`;
  slices.forEach((slice, i) => {
    const y = 30 + i * 38;
    const pct = ((slice.value / total) * 100).toFixed(1);
    s += `<rect x="280" y="${y}" width="14" height="14" rx="3" fill="${slice.color}"/>`;
    s += `<text x="302" y="${y + 12}" font-size="13" fill="#17303f">${esc(slice.name)} — ${pct}%</text>`;
  });
  s += '</svg>';
  return s;
}

export { NS };
