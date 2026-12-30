import { art, dot, glow, group, path, trace, seq, motion, orange, white } from './svg.mjs';

// Use a consistent 620 x 290 viewport so the drawings can trade places without
// moving the project titles. Every light path is in the artwork's own coordinates.
const illustrations = [
  ['villa', 666, 307, 'M0 37H122V0H320V37H666V307H0Z'],
  ['network', 692, 251, 'M0 100H63V4H692V251H0Z'],
  ['phones', 696, 249, 'M0 0H696V249H0Z'],
  ['circuit', 714, 246, 'M0 77H97V0H714V246H0Z'],
];

function effects(index) {
  switch (index) {
    case 0:
      return (
        trace('M86 155L173 174L334 148V190L173 219L86 194Z', 3, 0, 3, white, 20) +
        trace('M336 182Q404 116 481 196', 1.2, 0, 4, '#ffcf83', 18) +
        trace('M336 182Q389 153 478 215', 1.2, -0.6, 3, orange, 18) +
        seq(2, (i) =>
          path(
            `M480 ${174 + i * 32}q53 18 107 0`,
            '#ffad49',
            4,
            `style="animation:pulse 1.2s -${i * 0.6}s infinite"`,
          ),
        )
      );
    case 1:
      return (
        trace(
          'M22 141H74L84 108L92 169L99 141H176L185 111L193 160L201 141H362L376 114L382 157L391 141H519',
          1.6,
          0,
          4,
          '#ffe3a6',
          11,
        ) +
        glow(251, 141, 53, 'style="animation:heart 1.6s ease-out infinite"') +
        seq(5, (i) =>
          trace(`M433 141L519 ${55 + i * 41}L611 ${94 + 40 * (i % 3)}`, 1.6, -0.21 * i, 2.5, orange, 15),
        ) +
        seq(18, (i) =>
          group(
            268,
            141,
            dot(
              0,
              0,
              1.8 + (i % 2),
              orange,
              `style="--dy:${i * 9 - 81}px;animation:scatter 1.85s -${i * 0.21}s infinite linear"`,
            ),
          ),
        )
      );
    case 2:
      return (
        trace('M320 58A52 52 0 1 1 269 115', 2, 0, 9, '#ffe2a6', 19) +
        group(
          425,
          140,
          seq(6, (i) =>
            path(
              `M${18 * i} 0v-${15 + 10 * i}`,
              '#ffc076',
              7,
              `style="animation:level 1.65s -${i * 0.23}s ease-in-out infinite"`,
            ),
          ),
        ) +
        trace('M17 159Q15 140 96 117M530 194Q700 132 553 104', 2.8, 0, 3, white, 9)
      );
    case 3:
      return (
        seq(7, (i) => trace(`M${270 + i * 17} 63v88`, 1.6, -0.17 * i, 2.4, '#ffa33c', 20)) +
        trace('M263 156L310 177L411 153L476 140L490 143V83', 1.6, 0, 3, '#ffdf87', 27) +
        glow(491, 83, 58, 'style="animation:led 1.6s infinite"') +
        trace('M509 107H550V76H571V107H593V76H614V107H636V76H657V107H690', 1.6, -0.35, 4, white, 20)
      );
  }
}

export const showcaseCss = `
@keyframes scatter{0%{opacity:0;transform:translate(0,0)}33%,60%{opacity:1}100%{opacity:0;transform:translate(161px,var(--dy))}}
@keyframes featured{0%,19%,97%,100%{opacity:1}26%,90%{opacity:0}}
@keyframes original{0%,18%,98%,100%{opacity:0}25%,90%{opacity:1}}
`;
export const cycle = (i) => `13.6s ease-in-out ${i * 2.1}s infinite both`;
export function showcase(i) {
  const [name, w, h, outline] = illustrations[i];
  const scale = Math.min(620 / w, 290 / h);
  return group(
    (620 - w * scale) / 2,
    (290 - h * scale) / 2,
    `<g style="animation:featured ${cycle(i)}"><clipPath id="drawing"><path d="${outline}"/></clipPath>
      <g clip-path="url(#drawing)">${art(name, w, h)}${motion(effects(i))}</g>
    </g>`,
    scale,
  );
}
