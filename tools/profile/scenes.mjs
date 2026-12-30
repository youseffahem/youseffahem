import {
  group,
  txt,
  mono,
  path,
  dot,
  glow,
  seq,
  fmt,
  white,
  orange,
  gray,
  ink,
  trace,
  motion,
} from './svg.mjs';

export const sceneCss = `
@keyframes panel{0%,41%,88%,100%{transform:translateX(0)}50%,78%{transform:translateX(618px)}}
@keyframes hatch{0%,41%,51%,77%,88%,100%{opacity:0}43%,48%,80%,86%{opacity:1}}
@keyframes throb{0%,100%{opacity:.25}50%{opacity:1}}
@keyframes rows{0%,100%{transform:scaleX(.23)}65%{transform:scaleX(1)}}
@keyframes weight{0%,8%,100%{transform:translateY(33px)}42%,58%{transform:translateY(-30px)}}
@keyframes gauge{0%,100%{stroke-dashoffset:84}48%,58%{stroke-dashoffset:12}}
@keyframes buildLine{0%,100%{stroke-dashoffset:95}32%,79%{stroke-dashoffset:0}}
@keyframes bulb{0%,100%{opacity:.15}40%,60%{opacity:.95}}
@keyframes drift{from{transform:translateX(0)}to{transform:translateX(-216px)}}
@keyframes packet{0%{transform:translateX(0);opacity:0}18%,80%{opacity:1}100%{transform:translateX(120px);opacity:0}}
@keyframes sparkle{to{stroke-dashoffset:-32}}
@keyframes snap{0%,63%,100%{transform:scale(1)}73%{transform:scale(.87)}81%{transform:scale(1.07)}}
@keyframes node{0%,100%{fill:#34363c}30%,50%{fill:#ff742a}}
`;

function grid() {
  return (
    seq(21, (i) => path(`M${i * 28} 44V227`, '#222830', 1)) +
    seq(7, (i) => path(`M0 ${48 + i * 28}H560`, '#222830', 1)) +
    [
      [0, 48],
      [560, 48],
      [0, 216],
      [560, 216],
    ]
      .map(([x, y]) => group(x, y, path('M-5 0H5M0 -5V5', '#aaa', 1.4)))
      .join('')
  );
}
function header(title) {
  return (
    mono(0, 25, 20, title, white, 'letter-spacing="1"') +
    seq(
      5,
      (i) =>
        `<rect x="${493 + 14 * i}" y="11" width="8" height="14" fill="${orange}" style="animation:node 1.8s -${i * 0.16}s infinite"/>`,
    )
  );
}
function realestate() {
  const house =
    'M10 134L96 82L183 121L98 171ZM10 134V188L98 226L183 175V121M98 171V226M10 134V85L94 46L183 78V121M10 85L98 123L183 78M98 123V171M43 153V193M70 166V208M141 144V198M110 164V217';
  const data = seq(3, (i) =>
    group(
      443,
      100 + i * 42,
      `<path d="M-77 0V29A77 18 0 0 0 77 29V0" fill="#12191e" stroke="#aeaca8" stroke-width="2"/>
    <ellipse rx="77" ry="18" fill="#252628" stroke="${white}" stroke-width="2"/>
    ${seq(4, (j) => dot(-52 + j * 12, 27, 3.2, orange, `style="animation:node 1.6s ${fmt(i * 0.3 + j * 0.16)}s infinite"`))}`,
    ),
  );
  const route = seq(3, (i) =>
    group(
      207,
      105 + 32 * i,
      path('M0 0H133', '#744126', 1.6, 'stroke-dasharray="4 5"') +
        path('M125 -7L133 0L125 7', orange, 2.7) +
        `<g style="animation:packet 1.4s -${fmt(i * 0.41)}s linear infinite">${glow(0, 0, 13)}<rect x="-5" y="-5" width="10" height="10" fill="#ffcc90"/></g>`,
    ),
  );
  return (
    header('PROPERTY DATA   /   MySQL') +
    group(
      0,
      5,
      `<path d="M10 85L98 123L183 78V121L98 171L10 134Z" fill="#ff7423" style="animation:throb 2.4s ease-in-out infinite" fill-opacity=".7"/>` +
        path(house, '#efe8df', 2.35) +
        trace(house, 3.2, 0, 3.6, orange, 22),
    ) +
    data +
    route
  );
}

function heart() {
  const ecg =
    'M-6 102H25L36 89L46 108L59 52L69 137L82 101H126L139 93L152 108L167 58L180 136L192 101H237L249 93L261 109L275 51L286 138L299 101H345L357 93L370 110L384 57L396 140L409 102H451L465 90L478 110L493 55L505 139L520 102H561';
  return (
    header('RANDOM FOREST   /   UCI HEART') +
    path(ecg, '#a74325', 2.3) +
    trace(ecg, 2.2, 0, 5, '#ff7025', 27) +
    trace(ecg, 2.2, -0.03, 2.5, '#ffebcc', 8) +
    [
      ['85.2%', 'ACCURACY'],
      ['0.847', 'F1 SCORE'],
      ['0.901', 'ROC-AUC'],
    ]
      .map(([n, label], i) =>
        group(
          22 + i * 187,
          0,
          txt(0, 190, 44, n, white, 'bold') +
            mono(0, 219, 19, label, gray) +
            path('M0 230H134', orange, 4, `style="animation:rows 2s -${fmt(i * 0.4)}s ease-in-out infinite"`),
        ),
      )
      .join('')
  );
}

function gym() {
  const rings = seq(3, (i) => {
    const r = 79 - i * 17;
    return (
      dot(0, 0, r, 'none', 'stroke="#2e3134" stroke-width="12"') +
      dot(
        0,
        0,
        r,
        'none',
        `transform="rotate(-90)" pathLength="100" stroke="${[orange, '#ffa251', white][i]}" stroke-width="11" stroke-linecap="round" stroke-dasharray="100 100" style="animation:gauge 3.2s -${i * 0.24}s ease-in-out infinite"`,
      )
    );
  });
  const bars = seq(7, (i) =>
    group(
      223 + i * 27,
      203,
      `<rect y="-132" width="16" height="132" rx="5" fill="#24282c"/>
     <rect y="-${[86, 63, 112, 99, 86, 128, 112][i]}" width="16" height="${[86, 63, 112, 99, 86, 128, 112][i]}" rx="5" fill="${i % 2 ? orange : '#ffb374'}" style="animation:level 2.4s -${fmt(i * 0.19)}s ease-in-out infinite"/>`,
    ),
  );
  const weights =
    path('M-62 0H62', white, 8) +
    [-1, 1]
      .map((d) =>
        group(
          39 * d,
          0,
          `<rect x="-7" y="-32" width="14" height="64" rx="4" fill="${orange}"/><rect x="${d * 14 - 4}" y="-23" width="8" height="46" rx="4" fill="${white}"/>`,
        ),
      )
      .join('');
  return (
    header('WORKOUT PROGRESS') +
    group(98, 138, rings + path('M-15 0L-4 12L18 -12', white, 6, 'stroke-linejoin="round"')) +
    bars +
    group(486, 141, `<g style="animation:weight 1.6s ease-in-out infinite">${weights}</g>`)
  );
}

function circuit() {
  const pwm = seq(6, (i) => `V${i % 2 ? 120 : 83}h${i % 2 ? 32 : 76}V183h${i % 2 ? 76 : 32}`);
  const chip =
    seq(6, (i) => path(`M-12 ${i * 17}H0M104 ${i * 17}H116`, '#c6c1b8', 6)) +
    `<rect y="-14" width="104" height="115" rx="9" fill="#1b1c21" stroke="${white}" stroke-width="2.5"/>` +
    dot(15, 0, 4, orange) +
    mono(20, 53, 34, 'PWM');
  const lamp =
    path('M-24 87V30M24 87V30', gray, 6) +
    `<path d="M-35 30V-23A35 35 0 0 1 35 -23V30ZM-43 30H43V40H-43Z" stroke="#ffcb97" stroke-width="3" fill="#b93209"/>` +
    glow(0, -13, 86, 'style="animation:bulb 1.6s infinite"') +
    path('M-14 30V0L0 12L14 0V30', white, 3);
  return (
    header('PWM   /   LED BRIGHTNESS') +
    group(24, 90, chip) +
    `<clipPath id="pulseWindow"><rect x="156" y="60" width="219" height="142"/></clipPath>
    <g clip-path="url(#pulseWindow)"><g style="animation:drift 1.6s linear infinite">${path('M145 183' + pwm, orange, 4)}</g></g>` +
    group(467, 136, lamp)
  );
}

// The moving edge reveals the next scene, then reverses to restore the artwork.
export function transition(key, index, w, h) {
  const draw = { realestate, heartguard: heart, gym, arduino: circuit }[key];
  const timing = `13.6s cubic-bezier(.65,0,.26,1) ${fmt(index * 2.1)}s infinite both`;
  return motion(
    group(
      fmt((w - 560) / 2),
      fmt((h - 240) / 2),
      `
    <clipPath id="shutter"><rect x="-664" y="-46" width="622" height="332" style="animation:panel ${timing}"/></clipPath>
    <g clip-path="url(#shutter)">
      <rect x="-44" y="-46" width="648" height="332" fill="${ink}"/>
      ${grid()}${draw()}
    </g>
    <g style="animation:panel ${timing}">
      <g style="animation:hatch ${timing}">
        <rect x="-70" y="0" width="56" height="235" fill="url(#laser)" opacity=".26"/>
        ${path('M-42 0V235', orange, 3)}
        ${glow(-42, 120, 19)}
      </g>
    </g>`,
    ),
  );
}

export function experiment(key) {
  if (key === 'volume')
    return seq(11, (i) =>
      group(
        i * 11,
        0,
        `<rect x="-3" y="-${8 + i}" width="6" height="${16 + i * 2}" rx="3" fill="${i < 7 ? white : orange}" style="animation:level 1.25s -${fmt(i * 0.14)}s ease-in-out infinite"/>`,
      ),
    );
  if (key === 'digits') {
    const digits = [
      '111101101101111',
      '010110010010111',
      '111001111100111',
      '111001111001111',
      '101101111001001',
      '111100111001111',
      '111100111101111',
      '111001010010010',
      '111101111101111',
      '111101111001111',
    ];
    return seq(4, (i) =>
      group(
        i * 30,
        -15,
        seq(15, (j) => {
          const values = seq(
            11,
            (n) =>
              (n ? ';' : '') + (digits[(n + i * 3) % 10][j] === '1' ? (i === 3 ? orange : white) : '#292b30'),
          );
          return `<rect x="${(j % 3) * 7}" y="${Math.floor(j / 3) * 7}" width="5" height="5" rx="1"><animate attributeName="fill" calcMode="discrete" dur="5.5s" repeatCount="indefinite" values="${values}"/></rect>`;
        }),
      ),
    );
  }
  const route = 'M0 0H22L30 -7L39 10L50 -20L59 17L67 -5L78 0H110';
  return path(route, '#b94d23', 2.5) + trace(route, 1.4, 0, 3.5, white, 28);
}
