import { showcase, showcaseCss, cycle } from './showcase.mjs';
import { transition, sceneCss, experiment } from './scenes.mjs';
import {
  motion,
  liftIn,
  svg,
  seq,
  group,
  path,
  art,
  glow,
  dot,
  txt,
  mono,
  line,
  fit,
  arrow,
  section,
  white,
  orange,
  gray,
  trace,
  end,
} from './svg.mjs';

const lighting = `
@keyframes reveal{from{opacity:.08;transform:translateX(36px)}to{opacity:1;transform:translateX(0)}}
@keyframes glint{0%{transform:translateX(-160px)}36%,100%{transform:translateX(810px)}}
@keyframes heart{0%,20%,42%,100%{opacity:.12}11%,32%{opacity:1}}
@keyframes level{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
@keyframes led{0%,54%,95%,100%{opacity:.04}68%,80%{opacity:.9}}
@keyframes build{0%{transform:translateY(34px);opacity:0}38%{opacity:1}100%{transform:translateY(-103px);opacity:0}}
`;
function projectArt(key) {
  switch (key) {
    case 'realestate':
      return (
        `<clipPath id="roof"><path d="M0 26H278L355 0L435 25H600V287H0Z"/></clipPath>
      <g clip-path="url(#roof)">${art('house', 600, 298)}</g>` +
        trace('M103 179L237 220L431 167V115L237 167L169 147', 2.8, 0, 3.5, '#fff4cd', 23) +
        path(
          'M103 179L237 220L431 167L367 144',
          '#ff9b4d',
          2,
          'style="animation:build 3.4s ease-in-out infinite"',
        )
      );
    case 'heartguard':
      return (
        `<clipPath id="heart"><path d="M0 16H206L258 0H319L332 16H578V272H0Z"/></clipPath>
      <g clip-path="url(#heart)">${art('heart', 578, 274)}</g>` +
        trace(
          'M0 159H95L101 163L111 119L122 187L128 158H213L221 163L230 119L240 184L250 158H399L405 162L416 113L426 181L433 159H552',
          1.6,
          0,
          3.5,
          '#ffdb9e',
          19,
        ) +
        glow(293, 158, 53, 'style="animation:heart 1.6s ease-out infinite"')
      );
    case 'gym':
      return (
        `<clipPath id="screen"><rect y="2" width="641" height="253"/></clipPath>
      <g clip-path="url(#screen)">${art('gym', 642, 257)}</g>` +
        trace('M277 101C257 166 356 144 369 93Q376 66 342 62', 2.2, 0, 7, '#ffda9d', 24) +
        `<g transform="matrix(1 .075 -.6 1 224 191)">${seq(7, (i) => `<rect x="${i * 13}" y="-${[14, 21, 17, 24, 31, 25, 30][i]}" width="5" height="${[14, 21, 17, 24, 31, 25, 30][i]}" fill="#ffc985" style="animation:level 1.2s -${i * 0.23}s ease-in-out infinite"/>`)}</g>`
      );
    case 'arduino':
      return (
        `<clipPath id="pcb"><rect x="25" y="1" width="562" height="250"/></clipPath>
      <g clip-path="url(#pcb)">${art('board', 593, 252)}</g>` +
        trace('M213 136L228 98L304 77L339 94L358 92L367 75L405 65L420 51', 1.65, 0, 3, '#fff5c5', 20) +
        trace('M348 114L383 99L390 83L411 78L422 55', 1.65, -0.13, 2.5, '#ffbc6c', 15) +
        glow(421, 38, 55, 'style="animation:led 1.65s infinite"')
      );
  }
}

const cards = [
  [
    'realestate',
    'RealEstate',
    312,
    ['Property listings, agents and', 'inquiries in one database.'],
    'Flask  /  MySQL  /  274 passing tests',
    600,
    298,
  ],
  [
    'heartguard',
    'HeartGuard AI',
    428,
    ['Comparing four models on the', 'UCI Heart Disease dataset.'],
    'Random Forest  /  0.901 ROC-AUC',
    578,
    274,
  ],
  [
    'gym',
    'Gym App',
    263,
    ['Plan workouts and track', 'progress across devices.'],
    'Flutter  /  Firebase  /  Hive',
    642,
    257,
  ],
  [
    'arduino',
    'Arduino Projects',
    458,
    ['Five experiments in', 'embedded systems.'],
    'C++  /  PWM  /  GPIO',
    593,
    252,
  ],
];

const rows = [
  [
    'volume',
    'Hand Gesture Volume Control',
    'MediaPipe',
    'M9 39L1 26Q0 20 6 23L12 29V9Q15 5 18 9V21V3Q21 -1 24 3V21V5Q27 1 30 5V22V11Q33 7 36 11V32Q30 46 16 45Z',
  ],
  [
    'digits',
    'Digits Classifier Comparison',
    'scikit-learn',
    'M2 12L22 2L42 12L22 22ZM2 22L22 32L42 22M2 32L22 42L42 32',
  ],
  [
    'hospital',
    'Hospital Management System',
    'C++',
    'M9 41V3H34V41M1 41V17H9M34 17H42V41ZM14 14H29M21 7V21M17 41V29H26V41',
  ],
];

export function projects(m) {
  const w = m ? 680 : 1122;
  cards.forEach(([key, name, len, lines, stack, aw, ah], i) => {
    const y = i === 0 ? 78 : 0;
    const s = Math.min(620 / aw, 290 / ah);
    const h = m ? 514 : 315;
    const top = i === 0 ? section(w, '02', 'SELECTED WORK') : '';
    let card =
      txt(40, m ? 62 : 94, m ? 54 : 56, name, white, 'bold', fit(m ? len * 0.88 : len * 0.84)) +
      arrow(56 + (m ? len * 0.88 : len * 0.84), m ? 27 : 61, m ? 27 : 28);
    card += lines
      .map((t, j) =>
        txt(41, (m ? 110 : 148) + j * 37, m ? 30 : 29, t, gray, '', t.length > 31 ? fit(m ? 520 : 415) : ''),
      )
      .join('');
    card += mono(
      41,
      m ? 479 : 251,
      m ? 22 : 20,
      stack,
      white,
      fit(Math.min(m ? 582 : 415, stack.length * (m ? 14 : 12))),
    );
    // Sweep a narrow reflection through bright edges only, keeping the ink background flat.
    const light = `<defs>
      <linearGradient id="shine"><stop stop-color="black"/><stop offset=".54" stop-color="#ffc69c"/><stop offset="1" stop-color="black"/></linearGradient>
      <mask id="highlights"><use xlink:href="#model"/></mask>
    </defs>
    <g class="moving" display="none" mask="url(#highlights)" opacity=".48" style="mix-blend-mode:screen">
      <g style="animation:glint 5s ${i * 0.35}s infinite ease-in-out"><path fill="url(#shine)" d="M0 0H112L6 300H-106Z"/></g>
    </g>`;
    const original = `<g style="animation:reveal .8s cubic-bezier(.2,.7,.3,1) both"><g id="model">${projectArt(key)}</g>${light}<clipPath id="bounds"><rect width="${aw}" height="${ah}"/></clipPath><g clip-path="url(#bounds)">${transition(key, i, aw, ah)}</g></g>`;
    const illustration =
      `<g style="animation:original ${cycle(i)}" opacity="0">
      <g class="moving" display="none">${group((620 - aw * s) / 2, (290 - ah * s) / 2, original, s)}</g></g>` +
      showcase(i);
    card = `<g class="enter">${card}</g>` + group(m ? 30 : 479, m ? 161 : 12, illustration);
    svg(
      key,
      w,
      h + y,
      name,
      top + group(0, y, card + (i === 3 ? '' : line(w, h - 2))),
      lighting + sceneCss + showcaseCss,
      m,
    );
  });
  rows.forEach(([key, title, stack, d], i) => {
    const y = i === 0 ? 81 : 0,
      h = m ? 106 : 88;
    const art = group(
      46,
      m ? 26 : 22,
      path(d, orange, 2.5, 'stroke-linecap="round" stroke-linejoin="round"') + trace(d, 3, 0, 2.6),
    );
    svg(
      key,
      w,
      h + y,
      title,
      (i === 0 ? section(w, '03', 'MORE EXPERIMENTS') : '') +
        group(
          0,
          y,
          art +
            liftIn(txt(118, m ? 45 : 55, 31, title, white, 'bold'), i * 0.15) +
            motion(group(m ? 425 : 664, m ? 76 : 44, experiment(key), m ? 0.85 : 1)) +
            mono(m ? 118 : 995, m ? 80 : 53, 23, stack, gray, m ? '' : end) +
            arrow(w - 70, m ? 41 : 32, 22, white) +
            (i === 2 ? '' : line(w, h - 2)),
        ),
      sceneCss + lighting,
      m,
    );
  });
}
