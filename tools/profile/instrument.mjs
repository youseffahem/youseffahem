import { group, fmt, seq, mono, orange, white, glow, dot, path } from './svg.mjs';

export const instrumentCss = `
@keyframes sticks{0%,42%,100%{opacity:1}50%,92%{opacity:0}}
@keyframes fingers{0%,42%,100%{opacity:0}50%,92%{opacity:1}}
@keyframes pluck{0%,100%{transform:translateY(0)}35%{transform:translateY(-26px)}78%{transform:translateY(-39px)}}
@keyframes tapStick{0%,100%{transform:rotate(0)}20%{transform:rotate(7deg)}65%{transform:rotate(10deg)}82%{transform:rotate(12deg);animation-timing-function:ease-in}}
@keyframes echo{0%{transform:scale(.2);opacity:1}67%,100%{transform:scale(1.3);opacity:0}}
@keyframes dust{0%,100%{transform:translate(0,0);opacity:0}14%{opacity:1}50%{transform:translate(var(--dx),var(--dy));opacity:.78}85%{opacity:0}}
@keyframes bars{0%,100%{transform:scaleY(.38)}12%{transform:scaleY(1.08)}38%{transform:scaleY(.22)}64%{transform:scaleY(.85)}}
`;

export function equalizer() {
  return seq(121, (i) => {
    const a = 0.055 + (3.03 * i) / 120;
    const h = 6 + Math.abs(Math.sin(i * 1.47)) * (12 + 26 * Math.cos(i * 0.12) ** 4);
    return group(
      fmt(307 * Math.cos(a)),
      fmt(69 * Math.sin(a)),
      `<rect x="-1" width="2.3" y="-${fmt(h)}" height="${fmt(h)}" rx="1" fill="${i % 6 ? orange : '#ffcca2'}" style="animation:bars 1.6s -${fmt((i % 25) * 0.055)}s ease-in-out infinite"/>`,
    );
  });
}
export function typeDust(y) {
  return seq(2, (j) =>
    group(
      50,
      y + 43 + j * 89,
      seq(66, (i) => {
        const x = (i * 17) % 29,
          h = (i * 37) % 56;
        return dot(
          x,
          h,
          0.65 + (i % 3) * 0.35,
          i % 4 ? white : orange,
          `opacity="0" style="--dx:-${((i * 13) % 57) + 15}px;--dy:${(i % 23) - 12}px;animation:dust 3.2s -${fmt((i % 11) * 0.095 + j * 0.25)}s infinite"`,
        );
      }),
    ),
  );
}

export function modeStrip() {
  return ['FINGERTIPS', 'RED-TIP STICKS']
    .map((label, i) => {
      const width = i ? 222 : 174;
      const face = (color) =>
        `<rect width="${width}" height="36" rx="18" fill="#101114" stroke="${color}" stroke-width="1.7"/>${mono(width / 2, 25, 19, label, color, 'text-anchor="middle"')}`;
      return group(
        i ? 188 : 0,
        0,
        face('#a5a6a7') +
          `<g opacity="${i}" style="animation:${i ? 'sticks' : 'fingers'} 6.4s ease-in-out infinite">${face(orange)}</g>`,
      );
    })
    .join('');
}

function landmarks() {
  // Twenty-one landmarks, wrist first, then each finger from base to tip.
  const points = [
    [115, -132],
    [116, -99],
    [124, -76],
    [136, -59],
    [147, -51],
    [44, -86],
    [26, -56],
    [12, -27],
    [0, 0],
    [65, -88],
    [52, -56],
    [54, -33],
    [66, -26],
    [84, -89],
    [77, -60],
    [80, -43],
    [94, -40],
    [99, -92],
    [104, -72],
    [108, -60],
    [120, -60],
  ];
  const chains = [
    [0, 1, 2, 3, 4],
    [0, 5, 6, 7, 8],
    [5, 9, 10, 11, 12],
    [9, 13, 14, 15, 16],
    [13, 17, 18, 19, 20],
    [17, 0],
  ];
  const lines = chains
    .map((ids) => path('M' + ids.map((i) => points[i].join(' ')).join('L'), '#ff8847', 2.7))
    .join('');
  const hand =
    lines + points.map(([x, y], i) => dot(x, y, i === 8 ? 6 : 3.9, white)).join('') + glow(0, 0, 23);
  return `<g opacity="0" style="animation:fingers 6.4s ease-in-out infinite">
    ${group(502, 225, `<g style="animation:pluck .8s ease-in-out infinite">${hand}</g>`, 1.2)}
    ${group(227, 191, `<g transform="scale(-1 1)"><g style="animation:pluck .8s -.4s ease-in-out infinite">${hand}</g></g>`)}
    </g>`;
}
// The red caps pivot about the grips, half a cycle apart.
export function sticks() {
  const shaft = `<defs>
  <linearGradient id="shaft" x2="0" y2="1"><stop stop-color="#858486"/><stop offset=".24" stop-color="#343437"/><stop offset=".46" stop-color="#0c0c0d"/><stop offset=".88" stop-color="#131418"/><stop offset="1" stop-color="#aaa8a5"/></linearGradient>
  <g id="stick"><path d="M0 -6L78 -10H301Q316 0 301 10H78L0 6Z" fill="url(#shaft)" stroke="#aba9a5" stroke-width="1.4"/>
  <path d="M-5 -6Q-15 0 -5 6L18 6V-6Z" fill="#ff4917" stroke="#ffcd84" stroke-width="1.5"/>
  <path d="M190 -10V10M198 -10V10" stroke="${orange}" stroke-width="3"/></g></defs>`;
  const parts = [
    [502, 225, -42, 1, 0],
    [187, 46, -21, 0.64, 0.4],
  ];
  return (
    shaft +
    landmarks() +
    `<g style="animation:sticks 6.4s ease-in-out infinite">` +
    parts
      .map(([x, y, angle, k, delay]) =>
        group(
          x,
          y,
          `<g transform="rotate(${angle}) scale(${k})"><g style="transform-origin:265px 0;animation:tapStick .8s ${delay}s infinite">
      <use xlink:href="#stick"/>${glow(0, 0, 18)}</g></g>
      <g transform="scale(1 .32)"><circle r="77" fill="none" stroke="${orange}" stroke-width="4" opacity="0" style="animation:echo .8s ${delay}s infinite"/></g>`,
        ),
      )
      .join('') +
    '</g>'
  );
}
