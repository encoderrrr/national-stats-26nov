// Charts for Iran in Numbers — small SVG helpers written for this site.
// No library is used: every chart is drawn by these functions from the
// figures in data.js, so the site has nothing to download.

const NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs, text) {
  const el = document.createElementNS(NS, tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  if (text !== undefined) el.textContent = text;
  return el;
}

function niceMax(values) {
  const max = Math.max(...values.map((v) => Math.abs(v)));
  if (max <= 0) return 1;
  const power = 10 ** Math.floor(Math.log10(max));
  const scaled = max / power;
  const step = scaled <= 1 ? 1 : scaled <= 2 ? 2 : scaled <= 5 ? 5 : 10;
  return step * power;
}

function formatValue(value, decimals) {
  const d = decimals === undefined ? 1 : decimals;
  return Number(value).toFixed(d).replace(/\.0$/, '');
}

// A vertical bar chart. years: [2020, ...], values: {2020: n, ...}.
// options: {height, color, negativeColor, decimals, title}
export function barChart(years, values, options) {
  const opts = options || {};
  const width = 640;
  const height = opts.height || 300;
  const padLeft = 56;
  const padRight = 12;
  const padTop = 26;
  const padBottom = 34;
  const nums = years.map((y) => values[y]);
  const max = niceMax(nums);
  const min = Math.min(0, ...nums);
  const lo = min < 0 ? -niceMax(nums.filter((v) => v < 0).map((v) => -v)) : 0;
  const plotH = height - padTop - padBottom;
  const plotW = width - padLeft - padRight;
  const zeroY = padTop + ((max - 0) / (max - lo)) * plotH;
  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': opts.title || 'Bar chart',
  });
  const slot = plotW / years.length;
  const barW = Math.min(44, slot * 0.62);
  years.forEach((year, i) => {
    const v = values[year];
    const x = padLeft + i * slot + (slot - barW) / 2;
    const yTop = padTop + ((max - Math.max(v, 0)) / (max - lo)) * plotH;
    const yBottom = v >= 0 ? zeroY : padTop + ((max - Math.min(v, 0)) / (max - lo)) * plotH;
    const barH = Math.max(2, Math.abs(yBottom - yTop));
    const rect = svgEl('rect', {
      x: x.toFixed(1),
      y: Math.min(yTop, yBottom).toFixed(1),
      width: barW.toFixed(1),
      height: barH.toFixed(1),
      rx: 4,
      fill: v >= 0 ? (opts.color || '#0e6b6b') : (opts.negativeColor || '#b3402a'),
    });
    svg.appendChild(rect);
    const label = svgEl('text', {
      x: (x + barW / 2).toFixed(1),
      y: (Math.min(yTop, yBottom) - 6).toFixed(1),
      'text-anchor': 'middle',
      class: 'chart-value',
    }, formatValue(v, opts.decimals));
    svg.appendChild(label);
    const yearLabel = svgEl('text', {
      x: (x + barW / 2).toFixed(1),
      y: (height - 12).toFixed(1),
      'text-anchor': 'middle',
      class: 'chart-axis',
    }, String(year));
    svg.appendChild(yearLabel);
  });
  // Zero line and top gridline.
  svg.appendChild(svgEl('line', { x1: padLeft, x2: width - padRight, y1: zeroY, y2: zeroY, class: 'chart-grid' }));
  svg.appendChild(svgEl('line', { x1: padLeft, x2: width - padRight, y1: padTop, y2: padTop, class: 'chart-grid' }));
  const maxLabel = svgEl('text', { x: padLeft - 8, y: padTop + 4, 'text-anchor': 'end', class: 'chart-axis' }, formatValue(max, opts.decimals));
  svg.appendChild(maxLabel);
  return svg;
}

// A line chart with dots. Same inputs as barChart.
export function lineChart(years, values, options) {
  const opts = options || {};
  const width = 640;
  const height = opts.height || 300;
  const padLeft = 56;
  const padRight = 18;
  const padTop = 26;
  const padBottom = 34;
  const nums = years.map((y) => values[y]);
  const max = niceMax(nums);
  const min = Math.min(0, ...nums);
  const lo = min < 0 ? -niceMax(nums.filter((v) => v < 0).map((v) => -v)) : Math.min(...nums) * 0.9;
  const plotH = height - padTop - padBottom;
  const plotW = width - padLeft - padRight;
  const svg = svgEl('svg', {
    viewBox: `0 0 ${width} ${height}`,
    role: 'img',
    'aria-label': opts.title || 'Line chart',
  });
  const point = (i) => {
    const v = nums[i];
    return [
      padLeft + (i / (years.length - 1)) * plotW,
      padTop + ((max - v) / (max - lo)) * plotH,
    ];
  };
  // Gridlines at max and at the floor only: a middle label would sit on the
  // line itself when the series is nearly flat, and collide with the values.
  [max, lo].forEach((g) => {
    const y = padTop + ((max - g) / (max - lo)) * plotH;
    svg.appendChild(svgEl('line', { x1: padLeft, x2: width - padRight, y1: y, y2: y, class: 'chart-grid' }));
    svg.appendChild(svgEl('text', { x: padLeft - 8, y: y + 4, 'text-anchor': 'end', class: 'chart-axis' }, formatValue(g, opts.decimals)));
  });
  const path = years.map((_, i) => {
    const [x, y] = point(i);
    return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  svg.appendChild(svgEl('path', {
    d: path, fill: 'none', stroke: opts.color || '#0e6b6b', 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round',
  }));
  years.forEach((year, i) => {
    const [x, y] = point(i);
    svg.appendChild(svgEl('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 5, fill: '#ffffff', stroke: opts.color || '#0e6b6b', 'stroke-width': 3 }));
    // Alternate the value labels above and below the line: on a nearly flat
    // series the labels would otherwise sit on top of each other.
    const above = i % 2 === 0;
    svg.appendChild(svgEl('text', { x: x.toFixed(1), y: (above ? y - 12 : y + 22).toFixed(1), 'text-anchor': 'middle', class: 'chart-value' }, formatValue(nums[i], opts.decimals)));
    svg.appendChild(svgEl('text', { x: x.toFixed(1), y: (height - 12).toFixed(1), 'text-anchor': 'middle', class: 'chart-axis' }, String(year)));
  });
  return svg;
}

// A donut chart for shares that add up to 100.
// parts: [{name, share, color}]
export function donutChart(parts, options) {
  const opts = options || {};
  const size = opts.size || 260;
  const thickness = opts.thickness || 46;
  const cx = size / 2;
  const cy = size / 2;
  const r = (size - thickness) / 2;
  const svg = svgEl('svg', {
    viewBox: `0 0 ${size} ${size}`,
    role: 'img',
    'aria-label': opts.title || 'Share chart',
  });
  const total = parts.reduce((sum, p) => sum + p.share, 0);
  let angle = -90;
  parts.forEach((part) => {
    const sweep = (part.share / total) * 360;
    const start = angle;
    const end = angle + sweep;
    const large = sweep > 180 ? 1 : 0;
    const rad = (deg) => (deg * Math.PI) / 180;
    const x1 = cx + r * Math.cos(rad(start));
    const y1 = cy + r * Math.sin(rad(start));
    const x2 = cx + r * Math.cos(rad(end));
    const y2 = cy + r * Math.sin(rad(end));
    const path = svgEl('path', {
      d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`,
      fill: 'none',
      stroke: part.color,
      'stroke-width': thickness,
    });
    svg.appendChild(path);
    angle = end;
  });
  const centre = svgEl('text', { x: cx, y: cy - 4, 'text-anchor': 'middle', class: 'donut-centre' }, opts.centre || '');
  svg.appendChild(centre);
  const sub = svgEl('text', { x: cx, y: cy + 18, 'text-anchor': 'middle', class: 'donut-sub' }, opts.centreSub || '');
  svg.appendChild(sub);
  return svg;
}

// Horizontal bars for a ranked list, e.g. age groups or provinces.
// rows: [{label, value, max}] — value is the bar length, max the scale.
export function hbarList(rows, options) {
  const opts = options || {};
  const wrap = document.createElement('div');
  wrap.className = 'hbar-list';
  rows.forEach((row) => {
    const line = document.createElement('div');
    line.className = 'hbar-row';
    const label = document.createElement('span');
    label.className = 'hbar-label';
    label.textContent = row.label;
    const track = document.createElement('div');
    track.className = 'hbar-track';
    const fill = document.createElement('div');
    fill.className = 'hbar-fill';
    fill.style.width = `${Math.max(2, (row.value / (opts.max || 100)) * 100)}%`;
    if (row.color) fill.style.background = row.color;
    track.appendChild(fill);
    const value = document.createElement('span');
    value.className = 'hbar-value';
    value.textContent = row.display;
    line.append(label, track, value);
    wrap.appendChild(line);
  });
  return wrap;
}
