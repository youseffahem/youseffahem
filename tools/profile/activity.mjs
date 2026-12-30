import {
  group,
  fmt,
  path,
  trace,
  motion,
  svg,
  section,
  txt,
  mono,
  gray,
  end,
  arrow,
  orange,
  white,
} from './svg.mjs';
import { readFileSync, writeFileSync } from 'node:fs';

const data = new URL('calendar.json', import.meta.url);
if (process.argv.includes('--refresh')) {
  const response = await fetch('https://github.com/users/youseffahem/contributions');
  if (!response.ok) throw new Error('GitHub calendar returned ' + response.status);
  const html = await response.text();
  const days = [...html.matchAll(/<td\b[^>]*data-date="([\d-]+)"[^>]*data-level="([0-4])"/g)]
    .map(([, date, level]) => [date, level])
    .sort(([a], [b]) => a.localeCompare(b));
  const start = days[0]?.[0];
  if (
    days.length < 360 ||
    days.length > 371 ||
    new Date(start).getUTCDay() !== 0 ||
    days.some(([day], i) => Date.parse(day) - Date.parse(start) !== i * 86400000)
  )
    throw new Error('Incomplete GitHub contribution calendar');
  writeFileSync(data, JSON.stringify({ start, levels: days.map((d) => d[1]).join('') }, null, 2) + '\n');
}

export function activity(m) {
  const { start, levels } = JSON.parse(readFileSync(data));
  const dateAt = (i) => new Date(Date.parse(start) + i * 86400000).toISOString().slice(0, 10);
  const date = dateAt(levels.length - 1),
    w = m ? 680 : 1122;
  // Render back rows first. Each column's height comes from that day's
  // GitHub level. The overlaid line follows the highest level in each week.
  const cols = Math.ceil(levels.length / 7),
    cell = (w - 120) / cols;
  const palette = ['#252b31', '#84391b', '#bc4617', '#e95b1d', '#ff7c29'];
  const tops = ['#545a60', '#b55428', '#f1702a', '#ff9c48', '#ffe099'];
  const height = m ? 333 : 379;
  const floor = height - 88;
  let graph = '',
    months = '',
    wave = '';
  const dx = fmt(cell * 0.83),
    depth = fmt(cell * 0.31);
  const unit = m ? 22 : 27;
  let previousY;
  for (let j = 0; j < cols; j++) {
    const x = 43 + j * cell;
    const peak = Math.max(
      ...levels
        .slice(j * 7, j * 7 + 7)
        .split('')
        .map(Number),
    );
    const py = floor - 6 * depth * 1.55 - 32 - peak * unit;
    const midpoint = fmt(x + 25 - cell / 2);
    wave += j
      ? `C${midpoint} ${previousY} ${midpoint} ${fmt(py)} ${fmt(x + 25)} ${fmt(py)}`
      : `M${fmt(x + 25)} ${fmt(py)}`;
    previousY = fmt(py);
    for (let row = 0; row < 7; row++) {
      const i = j * 7 + row;
      if (i >= levels.length) break;
      const day = dateAt(i);
      if (day.endsWith('-01') && x < w - 64 && (!m || Number(day.slice(5, 7)) % 2)) {
        months += mono(
          x,
          height - 53,
          21,
          new Date(day).toLocaleString('en', { timeZone: 'UTC', month: 'short' }),
          gray,
        );
      }
      const level = Number(levels[i]);
      const bar = fmt(10 + unit * level);
      const front = `<rect x="0" y="-${bar}" width="${dx}" height="${bar}" fill="url(#level${level})"/>`;
      const side = `<path d="M${dx} 0v-${bar}l${depth} -${depth}v${bar}Z" fill="${palette[level]}" opacity=".68"/>`;
      const top = `<path d="M0 -${bar}l${depth} -${depth}h${dx}l-${depth} ${depth}Z" fill="${tops[level]}"/>`;
      graph += group(
        fmt(x + (6 - row) * depth),
        fmt(floor - (6 - row) * depth * 1.55),
        `<g style="animation:grow .65s ${fmt(j * 0.021 + row * 0.037)}s ease-out both">${front}${side}${top}</g>`,
      );
    }
  }
  const defs = palette
    .map(
      (c, i) =>
        `<linearGradient id="level${i}" x2="0" y2="1"><stop stop-color="${c}"/><stop offset="1" stop-color="${i ? '#522009' : '#101317'}"/></linearGradient>`,
    )
    .join('');
  const curve =
    path(wave, '#fb7c2d', 2.7, 'stroke-linecap="round" stroke-dasharray="1 6"') +
    motion(
      trace(wave, 6.4, 0, 3, '#ffc58d', 11) +
        `<g><animateMotion path="${wave}" dur="6.4s" repeatCount="indefinite"/><circle r="16" fill="url(#glow)"/></g>`,
    );
  svg(
    'activity',
    w,
    height,
    'GitHub contributions through ' + date,
    section(w, '07', 'GITHUB ACTIVITY') +
      txt(w - 85, 42, m ? 21 : 24, 'View on GitHub', white, '', end) +
      arrow(w - 65, 24, 17, orange) +
      defs +
      graph +
      curve +
      months +
      mono(w - 40, height - 12, 17, start + '  /  ' + date, gray, end),
    `@keyframes grow{from{transform:scaleY(.06)}75%{transform:scaleY(1.08)}to{transform:scaleY(1)}}`,
    m,
  );
}
