import { dot, glow, group, seq, fmt, path, white, orange, trace } from './svg.mjs';

// Local SVG timelines keep working when GitHub displays each section as an image.
export const beat = 0.4;
export const bar = beat * 8;
export const timing = (step, period = bar) => `${period}s linear ${fmt(step * beat - period)}s infinite`;

// Alternate the point cloud and the captured landmarks along the scanner edge.
export function tracking() {
  const mesh =
    'M426 99L228 129L117 189L92 263M228 129L148 239L108 328L76 400M426 99L395 209L331 271L278 316M228 129L395 209L148 239M117 189L148 239L92 263L108 328M228 129L331 271';
  const points = [
    [426, 99],
    [228, 129],
    [117, 189],
    [92, 263],
    [148, 239],
    [108, 328],
    [76, 400],
    [395, 209],
    [331, 271],
    [278, 316],
  ];
  return `<clipPath id="readout"><rect x="0" y="-460" width="568" height="455" style="animation:readout 6.4s ease-in-out infinite"/></clipPath>
    <g clip-path="url(#readout)">
      <rect width="568" height="420" fill="#100b08" opacity=".51" clip-path="url(#silhouette)" mask="url(#wrist)"/>
      ${path(mesh, '#ff712a', 2.4)}
      ${trace(mesh, 1.6, 0, 3.3, '#ffe7c4', 9)}
      ${points.map(([x, y]) => group(x, y, dot(0, 0, 10, 'none', 'stroke="#ff7b3c" stroke-width="2"') + dot(0, 0, 4, white) + glow(0, 0, 19, 'style="animation:pulse .8s infinite"'))).join('')}
    </g>
    <g style="animation:readout 6.4s ease-in-out infinite">
      <rect x="65" y="-7" width="422" height="3" fill="url(#laser)"/>
      <rect x="65" y="-12" width="422" height="14" fill="url(#laser)" opacity=".16"/>
    </g>`;
}

export const stageMotion = `
@keyframes readout{0%,14%{transform:translateY(0);opacity:0}16%{opacity:1}37%,56%{transform:translateY(431px);opacity:0}57%,73%{opacity:1}77%,100%{transform:translateY(0);opacity:0}}
@keyframes recoil{0%,100%{transform:scaleY(1)}6%{transform:scaleY(.84)}16%{transform:scaleY(1.08)}29%,90%{transform:scaleY(1)}}
@keyframes lift{0%,100%{opacity:.1;transform:translateY(8px)}40%{opacity:1}82%{opacity:.55}100%{opacity:0;transform:translateY(-64px)}}
@keyframes strike{0%{opacity:1;transform:scale(.9)}8%{opacity:.85;transform:scale(1.1)}23%,100%{opacity:0;transform:scale(1.35)}}
@keyframes orbit{to{stroke-dashoffset:-100}}
@keyframes meter{0%,100%{transform:scaleY(.16)}12%{transform:scaleY(1)}36%{transform:scaleY(.38)}56%{transform:scaleY(.78)}78%{transform:scaleY(.2)}}
@keyframes stepLight{0%{fill:#fff4dc}5%{fill:#ff681d}13%,100%{fill:#35383c}}
@keyframes stepNote{0%,8%{opacity:1;transform:translateY(0)}13%,100%{opacity:0;transform:translateY(-4px)}}
@keyframes sign{0%,53%,100%{transform:translateX(-190px)}80%,99%{transform:translateX(630px)}}
@keyframes dial{to{transform:rotate(360deg)}}
@keyframes register{0%,100%{opacity:.35;transform:scale(1.14)}48%{opacity:1;transform:scale(.86)}}
`;

export function halo() {
  const arcs = seq(
    3,
    (i) =>
      `<ellipse rx="${312 + i * 6}" ry="${68 + i * 2}" stroke="${i === 1 ? '#ff7a38' : '#ffddad'}" stroke-width="${i === 1 ? 3 : 1.4}" pathLength="100" stroke-dasharray="8 2 .6 1 1 21 9 57.4" style="animation:orbit ${fmt(3.2 + i * 1.6)}s linear -${i}s infinite ${i === 1 ? 'reverse' : 'normal'}"/>`,
  );
  const ticks = seq(96, (i) => {
    const a = (Math.PI * i) / 48,
      k = i % 8 ? 1 : 1.026;
    return path(
      `M${fmt(327 * Math.cos(a))} ${fmt(72 * Math.sin(a))}L${fmt(335 * k * Math.cos(a))} ${fmt(75 * k * Math.sin(a))}`,
      i % 8 ? '#858589' : orange,
      1.6,
    );
  });
  return (
    `<g fill="none">${arcs}${ticks}</g>` +
    seq(27, (i) => {
      const a = (4.3 * i) / 27 - 0.85;
      return group(
        fmt(265 * Math.cos(a)),
        fmt(58 * Math.sin(a)),
        dot(
          0,
          0,
          1.7,
          i % 3 ? orange : white,
          `style="animation:lift ${fmt(1.6 + (i % 4) * 0.3)}s -${fmt(i * 0.31)}s infinite"`,
        ),
      );
    })
  );
}

export function spectrum(n, dx, h) {
  return seq(n, (i) => {
    const height = fmt(
      h *
        (0.19 + 0.81 * Math.abs(Math.sin(i * 0.42) * Math.cos(0.12 * i))) *
        Math.sin((Math.PI * (i + 1)) / (n + 1)),
    );
    return group(
      fmt(dx * i),
      0,
      `<rect x="0" y="-${height}" width="${fmt(dx * 0.52)}" height="${fmt(height * 2)}" fill="${i % 5 ? '#ff661f' : '#ffce94'}" rx="1.2" style="animation:meter ${fmt(0.8 + (i % 4) * 0.2)}s ease-in-out -${fmt(i * 0.116)}s infinite"/>`,
    );
  });
}

// Interpolate ballistic arcs between real drum centres. The eight path segments
// are equally timed, irrespective of distance, so the ball lands on each beat.
export function drumPlay(pads) {
  let arcs = '';
  const frames = [];
  pads.forEach(([x, y, rx, ry], i) => {
    const [nextX, nextY] = pads[(i + 1) % pads.length];
    const peak = Math.min(y, nextY) - Math.min(62, Math.min(y, nextY) * 0.77);
    const mid = (x + nextX) / 2;
    const d = `M${x} ${y}Q${mid} ${peak} ${nextX} ${nextY}`;
    arcs += path(
      d,
      '#ff8542',
      2.2,
      `opacity="0" stroke-dasharray="3 5" style="animation:route ${timing(i)}"`,
    );
    for (let j = 0; j < 10; j++) {
      const t = j / 10;
      frames.push([
        fmt((1 - t) * x + t * nextX),
        fmt((1 - t) ** 2 * y + 2 * t * (1 - t) * peak + t * t * nextY),
      ]);
    }
    const time = timing(i);
    arcs += group(
      x,
      y,
      `<g style="animation:strike ${time}">
      <ellipse rx="${rx}" ry="${ry}" fill="#fc6529" opacity=".22" stroke="#ff601a" stroke-width="6"/>
      <ellipse rx="${rx - 2}" ry="${ry - 2}" fill="none" stroke="#ff983e" stroke-width="3.4"/>
      </g>` +
        seq(7, (j) => {
          const angle = ((j + 1) * Math.PI) / 8;
          return path(
            `M0 0L${fmt(rx * 0.8 * Math.cos(angle))} -${fmt(ry * 0.93 * Math.sin(angle))}`,
            '#ffd7a1',
            2,
            `pathLength="100" stroke-dasharray="33 120" style="animation:eject ${time}"`,
          );
        }),
    );
  });
  const head = seq(6, (k) => {
    const shift = 5 - k;
    const positions = frames.map((_, j) => frames[(j + frames.length - shift) % frames.length].join(' '));
    positions.push(positions[0]);
    return `<g><animateTransform attributeName="transform" type="translate" values="${positions.join(';')}" dur="${bar}s" repeatCount="indefinite"/>${k === 5 ? glow(0, 0, 26) : ''}${dot(0, 0, fmt(1 + k * 0.94), k === 5 ? white : orange, `opacity="${fmt(0.2 + k * 0.16)}"`)}</g>`;
  });
  const strip = seq(8, (i) =>
    group(
      315 + i * 54,
      333,
      `<rect width="44" height="6" rx="3" fill="#363739" style="animation:stepLight ${timing(i)}"/>`,
    ),
  );
  return arcs + head + strip + group(792, 251, spectrum(45, 5, 33));
}
