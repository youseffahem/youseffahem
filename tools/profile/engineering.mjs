import {
  svg,
  art,
  group,
  txt,
  fmt,
  path,
  arrow,
  glow,
  dot,
  trace,
  motion,
  section,
  white,
  orange,
  gray,
  liftIn,
} from './svg.mjs';

const stages = ['Capture', 'Tracking', 'Geometry', 'Strike', 'Audio'];
const positions = [152, 355, 565, 775, 971];

function sequence() {
  const signal = positions
    .map((x, i) => {
      const pulse = `style="animation:process 4s ${fmt(i * 0.8 - 4)}s infinite"`;
      const points = [
        [[182, 142]],
        [
          [342, 207],
          [366, 154],
          [328, 135],
          [358, 118],
          [380, 122],
          [320, 76],
          [359, 42],
          [391, 33],
          [425, 53],
          [439, 138],
        ],
        [
          [552, 143],
          [589, 150],
          [527, 190],
        ],
        [
          [767, 98],
          [771, 156],
          [777, 214],
        ],
        [[975, 183]],
      ][i];
      return `<g ${pulse}>${points.map(([px, py]) => glow(px, py, i === 1 ? 18 : 40)).join('')}</g>`;
    })
    .join('');
  return (
    art('pipeline', 1122, 317) +
    motion(
      signal +
        trace('M342 207L366 154L359 119L375 75L392 33', 1.6, 0, 2, white) +
        trace('M749 125Q767 19 827 21', 1.6, 0, 3, orange) +
        trace('M975 183Q1004 141 1034 188T1102 181', 1.6, 0, 3, '#ffd69c') +
        [201, 410, 650, 836]
          .map((x, i) =>
            group(
              x,
              189,
              `<g style="animation:transmit 4s ${fmt(i * 0.8 - 3.52)}s infinite">${glow(0, 0, 26)}<rect x="-6" y="-6" width="12" height="12" fill="${white}"/></g>`,
            ),
          )
          .join(''),
    )
  );
}

export function engineering(m) {
  const w = m ? 680 : 1122;
  const intro =
    section(w, '04', 'ENGINEERING ARCHITECTURE') +
    liftIn(
      txt(39, 136, m ? 48 : 60, 'From motion to sound', white, 'bold') +
        txt(39, 177, m ? 28 : 30, 'Inside Space Drums', gray, 'bold'),
    );
  const diagram = group(0, m ? 196 : 184, sequence(), w / 1122);
  const labels = stages
    .map((name, i) => {
      const x = (positions[i] * w) / 1122;
      const y = m ? 411 : 540;
      return (
        txt(x, y, m ? 23 : 29, name, white, 'bold', 'text-anchor="middle"') +
        motion(
          `<g style="animation:process 4s ${fmt(i * 0.8 - 4)}s infinite">${txt(x, y, m ? 23 : 29, name, orange, 'bold', 'text-anchor="middle"')}${path(`M${x - 30} ${y + 14}h60`, orange, 3)}</g>`,
        )
      );
    })
    .join('');
  svg(
    'architecture',
    w,
    m ? 454 : 584,
    'Space Drums engineering architecture',
    intro + diagram + labels,
    `
    @keyframes process{0%,11%{opacity:1}25%,94%{opacity:0}100%{opacity:1}}
    @keyframes transmit{0%{opacity:0;transform:translateX(0)}5%{opacity:1}13%,100%{transform:translateX(92px);opacity:0}}
  `,
    m,
  );
  const anticipation =
    `<clipPath id="target"><path d="M0 0H737V362H0V198L62 177V105L0 70Z"/></clipPath>
    <g clip-path="url(#target)">${art('anticipation', 737, 362)}</g>` +
    motion(
      trace('M620 53Q489 17 343 199', 2.4, 0, 4, '#ffdb98', 15) +
        group(
          620,
          54,
          `<g style="animation:lock 2.4s infinite">${path('M-35 -14V-35H-14M14 -35H35V-14M35 14V35H14M-14 35H-35V14', orange, 3)}${dot(0, 0, 7, white)}</g>`,
        ) +
        group(
          348,
          226,
          `<ellipse rx="220" ry="42" fill="none" stroke="${orange}" stroke-width="4" style="animation:predict 2.4s linear infinite"/>${glow(0, 0, 56, 'style="animation:pulse 2.4s .9s infinite"')}`,
        ),
    );
  const body =
    section(w, '06', 'CURRENTLY BUILDING') +
    glow(405, 35, 19, 'style="animation:pulse 1.6s ease-in-out infinite"') +
    group(m ? 26 : 421, m ? 240 : 80, anticipation, m ? 0.86 : 0.95) +
    liftIn(
      txt(40, m ? 140 : 201, 51, 'Space Drums', white, 'bold') +
        arrow(359, m ? 104 : 165, 29, white) +
        txt(42, m ? 187 : 252, 28, 'Exploring how to anticipate', gray) +
        txt(42, m ? 222 : 287, 28, 'a strike before impact.', gray),
    );
  svg(
    'building',
    w,
    m ? 568 : 435,
    'Currently building — strike anticipation in Space Drums',
    body,
    `
    @keyframes lock{0%,100%{transform:scale(.6);opacity:.35}50%{transform:scale(1.38);opacity:1}}
    @keyframes predict{0%,73%{opacity:0;transform:scale(.2)}75%{opacity:1}100%{opacity:0;transform:scale(1.35)}}
  `,
    m,
  );
}
