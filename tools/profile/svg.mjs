import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

export const ink = '#090c10',
  white = '#faf7f1',
  gray = '#cdcac7',
  orange = '#ff621e';
export const animated = new Set();
export const root = new URL('../../assets/profile/', import.meta.url);
export const seq = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
export const fmt = (x) => +x.toFixed(2);
export const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
export const group = (x, y, inside, scale = 1) =>
  `<g transform="translate(${x} ${y}) scale(${scale})">${inside}</g>`;
export const txt = (x, y, size, s, color = white, cls = '', attr = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" class="${cls}" ${attr}>${esc(s)}</text>`;
export const mono = (x, y, size, s, color = white, attr = '') => txt(x, y, size, s, color, 'mono', attr);
export const path = (d, c = orange, w = 2, attr = '') =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" ${attr}/>`;
// Markup with a separate static counterpart is left out of the reduced-motion asset.
export const motion = (body) =>
  '<!--motion--><g class="moving" display="none">' + body + '</g><!--end-motion-->';
export const liftIn = (body, delay = 0) =>
  `<g style="animation:enter .78s cubic-bezier(.19,.86,.3,1) ${delay}s both">${body}</g>`;
export const line = (width, y, offset = 0) => {
  const d = `M40 ${y}H${width - 40}`;
  return (
    path(d, '#87898e', 1.4) +
    motion(
      path(
        d,
        orange,
        3,
        `pathLength="100" stroke-dasharray="14 86" style="animation:flow 5.6s linear -${fmt(offset + y * 0.013)}s infinite"`,
      ),
    )
  );
};
export const arrow = (x, y, size = 24, c = orange) =>
  group(
    x,
    y,
    path(
      'M0 24L24 0M3 0H24V21',
      c,
      3.4,
      `style="animation:point 4.8s ease-in-out -${fmt((x % 13) * 0.3)}s infinite"`,
    ),
    size / 24,
  );
export const end = 'text-anchor="end"';
export const fit = (len) => `textLength="${len}" lengthAdjust="spacingAndGlyphs"`;
export const logo = group(
  0,
  0,
  `<path fill="${white}" d="M0 0H13L24 14L17 23ZM11 35L34 0H62L56 9H40L36 15H51L45 23H31L23 35Z"/>`,
);
export const section = (width, index, label, rhs = '') =>
  line(width, 2) +
  mono(40, 42, 22, index + ' /', orange) +
  liftIn(mono(115, 42, 22, label, white, 'letter-spacing="2"'), 0.14) +
  (rhs ? mono(width - 40, 42, 20, rhs, gray, end) : '') +
  line(width, 62);

export function art(name, w, h) {
  const data = readFileSync(new URL(`art/${name}.webp`, import.meta.url)).toString('base64');
  return `<image width="${w}" height="${h}" xlink:href="data:image/webp;base64,${data}"/>`;
}

export const glow = (x, y, r, attr = '') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#glow)" ${attr}/>`;
export const dot = (x, y, r, c = orange, attr = '') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${attr}/>`;
export const trace = (d, duration = 2, delay = 0, w = 3, color = '#ffc285', len = 14) =>
  path(
    d,
    color,
    w,
    `pathLength="100" stroke-dasharray="${len} ${100 - len}" stroke-linecap="round" style="animation:flow ${duration}s linear ${delay}s infinite"`,
  );

// A complete, legible first frame also serves clients with animation disabled.
export function svg(name, width, height, title, content, css = '', mobile = false) {
  const dir = mobile ? new URL('mobile/', root) : root;
  mkdirSync(dir, { recursive: true });
  const result = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img">
<title>${esc(title)}</title>
<defs>
<radialGradient id="glow"><stop stop-color="#fff5cf"/><stop offset=".14" stop-color="#ffad47"/><stop offset=".45" stop-color="#ff580d" stop-opacity=".56"/><stop offset="1" stop-color="#ff4700" stop-opacity="0"/></radialGradient>
<linearGradient id="laser"><stop stop-color="#ff5000" stop-opacity="0"/><stop offset=".27" stop-color="#ff5e12"/><stop offset=".5" stop-color="#ffe5b0"/><stop offset=".73" stop-color="#ff6818"/><stop offset="1" stop-color="#ff6818" stop-opacity="0"/></linearGradient>
<style>
text{font-family:Arial,Helvetica,sans-serif;font-weight:500}
.bold{font-weight:700;letter-spacing:-.045em}
.mono{font-family:Consolas,'Liberation Mono',monospace;letter-spacing:.02em}
@keyframes point{0%,50%,80%,100%{transform:translate(0,0)}59%{transform:translate(-3px,3px)}66%{transform:translate(5px,-5px);stroke:#ff9749}}
@keyframes active{0%,19%,100%{opacity:0}5%,13%{opacity:1}}
@keyframes route{0%,13%{opacity:.85}25%,100%{opacity:0}}
@keyframes eject{0%{opacity:1;stroke-dashoffset:33}14%,100%{opacity:0;stroke-dashoffset:-100}}
@keyframes flow{to{stroke-dashoffset:-100}}
@keyframes pulse{0%,100%{opacity:.2}45%{opacity:1}}
@keyframes enter{from{opacity:.56;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
.moving{display:inline}
.enter{animation:enter .65s ease-out both}
${css}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
</defs>
<rect width="100%" height="100%" fill="${ink}"/>
${content}
</svg>
`;

  for (const [, id] of result.matchAll(/url\(#([\w-]+)\)/g)) {
    if (!result.includes(`id="${id}"`)) throw new Error(`Missing SVG definition ${id} in ${name}`);
  }
  writeFileSync(new URL(name + '.svg', dir), result);
  // Image documents do not inherit motion preferences in every browser.
  if (/animation:|<animate |<!--motion-->/.test(content)) {
    animated.add(name);
    const still = new URL('still/', dir);
    mkdirSync(still, { recursive: true });
    const staticSvg = result
      .replace(/<!--motion-->[\s\S]*?<!--end-motion-->/g, '')
      .replace(/<animate [^>]+\/>/g, '')
      .replace(/<style>[\s\S]*?<\/style>/, (style) => style.split('@keyframes')[0] + '</style>')
      .replace(/animation:[^";]*/g, '');
    writeFileSync(new URL(name + '.svg', still), staticSvg);
  }
}
