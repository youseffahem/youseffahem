import { instrumentCss, equalizer, typeDust, sticks, modeStrip } from './instrument.mjs';
import { tracking, halo, stageMotion, drumPlay, spectrum } from './motion.mjs';
import {
  motion,
  liftIn,
  svg,
  seq,
  fmt,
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
} from './svg.mjs';

// Elliptical projection of the playing surface. Each tap starts four pressure waves.
function playingSurface() {
  const mesh = seq(56, (i) => {
    const k = (i + 1) / 56;
    return `<ellipse rx="${fmt(306 * k)}" ry="${fmt(66 * k)}" stroke-dasharray="1.2 3" stroke-width="1.4" stroke-opacity="${fmt(0.17 + k * 0.58)}"/>`;
  });
  const ripples = seq(
    4,
    (i) =>
      `<ellipse rx="281" ry="61" stroke="${orange}" stroke-width="3" transform="scale(${0.18 + i * 0.19})" style="animation:ripple 1.6s linear -${fmt(i * 0.4)}s infinite"/>`,
  );
  return group(
    78,
    410,
    `<g transform="scale(1.22 1)"><g style="animation:recoil 1.6s infinite"><g fill="none" stroke="#dad7ce">${mesh}<ellipse rx="306" ry="66" opacity=".65"/>${ripples}</g>${motion(halo())}${equalizer()}</g></g>`,
  );
}

// Deterministic trajectories. Vertical acceleration brings the sparks back to the pad.
function sparks(count) {
  return seq(count, (i) => {
    const dx = fmt(Math.sin(i * 13.2) * (32 + (i % 7) * 19));
    const h = fmt(34 + ((i * 47) % 119));
    return dot(
      0,
      0,
      1 + (i % 3) * 0.45,
      i % 4 ? orange : white,
      `class="spark" style="--x:${dx}px;--y:-${h}px;animation-delay:${fmt((i % 8) * 0.012)}s"`,
    );
  });
}

const heroCss = `
.hand{transform-origin:475px 10px;animation:tap 1.6s infinite}
@keyframes tap{
  0%,7%,100%{transform:rotate(0deg)}
  40%{transform:rotate(5deg)}
  60%{transform:rotate(5deg)}
  84%{transform:rotate(7.5deg);animation-timing-function:cubic-bezier(.42,0,.85,.3)}
}
@keyframes ripple{0%{transform:scale(.06);opacity:1}50%{opacity:.76}100%{transform:scale(1.08);opacity:0}}
.spark{opacity:0;animation:fly 1.6s linear infinite}
@keyframes fly{
  0%{opacity:1;transform:translate(0,0);animation-timing-function:cubic-bezier(.25,.65,.4,1)}
  28%{opacity:1;transform:translate(calc(var(--x)*.6),var(--y))}
  54%,100%{transform:translate(var(--x),14px);opacity:0}
}
@keyframes impact{0%,100%{opacity:1}28%,90%{opacity:.04}}
.impact{animation:impact 1.6s infinite}
`;

function hand() {
  const silhouette =
    'M61 406L88 331L67 325L64 245L96 133L327 38L355 0H568V180L456 206L308 368H145L141 348L118 380L104 401Q80 424 61 406Z';
  const skeleton = 'M426 99L395 209L331 271L278 316M228 129L148 239L108 328L73 404M228 129L117 189L92 263';
  return (
    playingSurface() +
    `<defs><linearGradient id="fade" x2="0" y2="1"><stop stop-color="black"/><stop offset=".14" stop-color="white"/></linearGradient><mask id="wrist"><rect width="568" height="415" fill="url(#fade)"/></mask><clipPath id="silhouette"><path d="${silhouette}"/></clipPath></defs>
    <g class="hand"><g clip-path="url(#silhouette)" mask="url(#wrist)">${art('hand', 568, 415)}</g>
    ${trace(skeleton, 1.6, 0, 2.6, '#ffe7b6', 12)}
    ${[
      [426, 99],
      [395, 209],
      [331, 271],
      [278, 316],
      [228, 129],
      [148, 239],
      [108, 328],
      [117, 189],
      [92, 263],
    ]
      .map(([x, y], i) => glow(x, y, 10, `style="animation:pulse 1.6s ${i * 0.09}s infinite"`))
      .join('')}
    ${motion(tracking())}</g>` +
    group(78, 410, glow(0, 0, 67, 'class="impact"') + sparks(46))
  );
}

export function hero(mobile) {
  const w = mobile ? 680 : 1122,
    y = mobile ? 65 : 70;
  const title = `<g><rect x="41" y="${y - 18}" width="18" height="18" fill="${orange}"/>
    ${liftIn(mono(78, y, 23, 'SOFTWARE ENGINEER', white, 'letter-spacing="2"'))}
    ${liftIn(txt(37, y + 101, 93, 'Youssef', white, 'bold', fit(356)), 0.09)}
    ${liftIn(txt(37, y + 188, 93, 'Fahim Amin', white, 'bold', fit(482)), 0.18)}
    <rect x="529" y="${y + 173}" width="16" height="16" rx="3" fill="${orange}"/>
    ${liftIn(
      txt(41, y + 241, 30, 'I build software that turns human', gray, 'bold', fit(468)) +
        txt(41, y + 274, 30, 'movement into sound.', gray, 'bold'),
      0.33,
    )}
    </g>`;
  const topics = mono(
    41,
    mobile ? 805 : 383,
    mobile ? 22 : 18,
    'Computer vision  /  Machine learning  /  Backend',
    white,
    fit(mobile ? 595 : 416),
  );
  svg(
    'hero',
    w,
    mobile ? 845 : 582,
    'Youssef Fahim Amin — Software Engineer',
    line(w, 2) +
      (mobile ? group(280, 353, hand(), 0.78) : group(554, 60, hand())) +
      title +
      liftIn(topics, 0.47) +
      motion(
        `<clipPath id="signature">${txt(37, y + 101, 93, 'Youssef', white, 'bold', fit(356))}${txt(37, y + 188, 93, 'Fahim Amin', white, 'bold', fit(482))}</clipPath>
      <g clip-path="url(#signature)"><g style="animation:sign 6.4s ease-in-out -2.1s infinite"><path d="M0 304L92 0H226L134 304Z" fill="url(#laser)" opacity=".87"/></g></g>` +
          group(331, y - 10, spectrum(20, 5.4, 15)) +
          typeDust(y),
      ),
    heroCss + stageMotion + instrumentCss,
    mobile,
  );
}

const drumCss = `
@keyframes hit{0%{opacity:1}20%,100%{opacity:0}}
@keyframes rim{0%{opacity:1;transform:scale(.15)}17%,100%{opacity:0;transform:scale(1.12)}}
@keyframes step{0%,17%{opacity:.65}27%,100%{opacity:.12}}
@keyframes beat{0%,100%{transform:scaleY(.5)}45%{transform:scaleY(1.35)}}
`;
function kit() {
  const pads = [
    [502, 225, 119, 43],
    [187, 46, 115, 30],
    [388, 93, 81, 26],
    [578, 85, 81, 25],
    [227, 191, 119, 43],
    [755, 144, 91, 32],
    [860, 42, 129, 37],
    [388, 93, 81, 26],
  ];
  return (
    art('kit', 1050, 350) +
    motion(drumPlay(pads)) +
    sticks() +
    pads
      .map(([x, y, rx, ry], i) => {
        const timing = `3.2s ease-out -${fmt(3.2 - i * 0.4)}s infinite`;
        return group(
          x,
          y,
          `<ellipse rx="${rx}" ry="${ry}" fill="url(#glow)" opacity="0" style="animation:hit ${timing}"/>
      <ellipse rx="${rx}" ry="${ry}" stroke="${orange}" stroke-width="4" fill="none" opacity="0" style="animation:rim ${timing}"/>`,
        );
      })
      .join('') +
    trace(
      'M505 229H574Q619 226 648 250L654 239L661 255L667 228L675 272L683 211L690 281L698 228L708 276L717 228L728 268L736 237L744 263L754 244L763 258L774 250H1030',
      0.8,
      0,
      3.5,
      '#ffe6b9',
      24,
    )
  );
}

function pipeline(m = false) {
  const icons = [
    path('M-16 14H16M0 7V14M-17 -10a17 17 0 1 0 34 0a17 17 0 1 0 -34 0', white, 3) +
      dot(0, -10, 7, 'none', `stroke="${white}" stroke-width="3"`) +
      dot(0, -10, 3),
    path('M-19 -8V-23H-6M5 -23H19V-8M19 5V19H5M-6 19H-19V5M-12 0L-2 -11L10 -4L4 9', white, 2.5) +
      dot(-2, -11, 4) +
      dot(4, 9, 4),
    dot(0, 0, 20, 'none', `stroke="${white}" stroke-width="2"`) +
      dot(0, 0, 14, 'none', `stroke="${white}" stroke-width="2"`) +
      dot(0, 0, 8),
    seq(
      7,
      (i) =>
        `<rect x="${i * 6 - 20}" y="-${6 + (i % 4) * 5}" width="4" height="${12 + (i % 4) * 10}" fill="${white}" style="animation:beat .57s -${i * 0.1}s infinite"/>`,
    ),
  ];
  return ['WEBCAM', 'TRACKING', 'STRIKE DETECTION', 'AUDIO']
    .map((s, i) => {
      if (m) {
        const cx = [92, 249, 433, 596][i];
        const caption = i === 2 ? 'STRIKE' : s;
        return (
          group(
            cx,
            0,
            icons[i] +
              mono(0, 53, 21, caption, white, 'text-anchor="middle"') +
              glow(0, 0, 25, `opacity="0" style="animation:step 1.6s ${i * 0.32}s infinite"`),
          ) + (i < 3 ? group([160, 324, 511][i], 0, path('M0 0H24L17 -7M24 0L17 7', orange, 3)) : '')
        );
      }
      const x = [65, 324, 592, 936][i];
      const edge = [237, 494, 846][i];
      return (
        group(
          x,
          0,
          icons[i] +
            mono(36, 7, 21, s) +
            glow(0, 0, 23, `opacity="0" style="animation:step 1.6s ${i * 0.32}s infinite"`),
        ) + (i < 3 ? group(edge, 0, path('M0 0H36L27 -9M36 0L27 9', orange, 3)) : '')
      );
    })
    .join('');
}
export function drums(m) {
  const w = m ? 680 : 1122;
  let scene = section(w, '01', 'FEATURED PROJECT', m ? '' : 'GRADUATION PROJECT');
  scene += txt(39, 146, m ? 67 : 79, 'Space Drums', white, 'bold', fit(m ? 406 : 486));
  if (m) scene += arrow(466, 99, 40);
  else
    scene +=
      `<rect x="829" y="91" width="252" height="55" stroke="${white}" stroke-width="2" fill="none"/>` +
      txt(849, 127, 25, 'View repository', white, 'bold') +
      arrow(1036, 108, 18, white);
  scene += m
    ? txt(41, 202, 31, 'Play a virtual drum kit with your', gray) +
      txt(41, 240, 31, 'fingertips or red-tipped sticks.', gray)
    : txt(41, 197, 30, 'Play a virtual drum kit with your fingertips or red-tipped sticks.', gray);
  scene += group(41, m ? 269 : 223, modeStrip(), m ? 1.18 : 1);
  scene += m ? group(14, 372, kit(), 0.62) : group(40, 343, kit());
  scene += m ? group(0, 641, pipeline(true)) : group(19, 743, pipeline());
  const y = m ? 722 : 806;
  scene += line(w, y);
  ['PASSING TESTS', 'DESIGN DECISIONS', 'INPUT MODES'].forEach((label, i) => {
    const x = m ? [40, 251, 494][i] : [40, 432, 823][i];
    scene += liftIn(
      txt(x, y + (m ? 66 : 88), m ? 57 : 79, ['1,997', '48', '2'][i], white, 'bold') +
        mono(x, y + (m ? 99 : 129), m ? 19 : 22, label),
      0.15 + i * 0.13,
    );
    if (i) scene += path(`M${x - (m ? 19 : 37)} ${y + 24}v${m ? 80 : 110}`, gray, 1);
  });
  svg(
    'space-drums',
    w,
    y + (m ? 134 : 166),
    'Space Drums — a webcam drum kit',
    scene,
    drumCss + stageMotion + instrumentCss,
    m,
  );
}
