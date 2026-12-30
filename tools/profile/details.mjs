import {
  svg,
  art,
  motion,
  glow,
  dot,
  liftIn,
  seq,
  group,
  txt,
  mono,
  line,
  path,
  arrow,
  gray,
  white,
  orange,
  fit,
  section,
  end,
  trace,
  logo,
  fmt,
} from './svg.mjs';

const tools = [
  [
    'Vision & audio',
    'OpenCV   /   MediaPipe   /   sounddevice',
    'M0 13V3H11M29 3H40V13M40 27V37H29M11 37H0V27M20 10a10 10 0 1 1 0 20a10 10 0 1 1 0 -20M20 17v6',
  ],
  [
    'Machine learning',
    'PyTorch   /   scikit-learn   /   LightGBM',
    'M16 10L6 29M11 34H29M34 29L24 10M20 1a5 5 0 1 0 .1 0M6 29a5 5 0 1 0 .1 0M34 29a5 5 0 1 0 .1 0',
  ],
  [
    'Backend',
    'Python   /   Flask   /   MySQL',
    'M1 4H39V17H1ZM1 23H39V36H1ZM6 11H9M6 29H9M32 11H35M32 29H35',
  ],
  [
    'Mobile & embedded',
    'Flutter   /   Dart   /   C++   /   Arduino',
    'M0 1H19V39H0ZM7 33H12M25 11H40V29H25ZM30 6V11M35 6V11M30 29V34M35 29V34',
  ],
  [
    'Testing & delivery',
    'pytest   /   Docker   /   GitHub Actions',
    'M0 10L20 1L40 10L20 19ZM0 20L20 29L40 20M0 30L20 39L40 30',
  ],
];
export function stack(m) {
  const w = m ? 680 : 1122;
  let body = section(w, '05', 'TECH STACK');
  tools.forEach(([name, list, d], i) => {
    const y = 122 + i * (m ? 103 : 71);
    const delay = fmt(i * 1.28 - 6.4);
    const focus = motion(`<g style="animation:active 6.4s ease-in-out ${delay}s infinite">
      <rect x="19" y="${y - 41}" width="${w - 38}" height="${m ? 97 : 56}" fill="#ff7728" opacity=".07"/>
      <rect x="20" y="${y - 39}" width="4" height="${m ? 93 : 52}" fill="${orange}"/>
      ${glow(64, y - 11, 33, 'opacity=".38"')}
      ${txt(121, y, 32, name, '#ff9955', 'bold')}
      </g>`);
    const icon = group(45, y - 31, path(d, orange, 2.8) + trace(d, 2.2, -i * 0.5, 3));
    const toolsList = mono(
      m ? 43 : 483,
      m ? y + 41 : y,
      24,
      list,
      gray,
      fit(Math.min(584, list.length * 14)),
    );
    body += liftIn(icon + txt(121, y, 32, name, white, 'bold') + toolsList, 0.12 * i) + focus;
  });
  svg('stack', w, m ? 612 : 445, 'Technology stack', body, '', m);
}

const entries = [
  [
    'ibm',
    'IBM / Coursera',
    'Computer Vision and Image Processing',
    '2026',
    'https://www.coursera.org/account/accomplishments/verify/6BTESGX3E39M',
  ],
  ['ray', 'Ray Group', 'Full-Stack Development with Python', '2026'],
  ['gate', 'IT-GATE', 'AI and Machine Learning', '2025'],
  [
    'sprints',
    'Microsoft & Sprints',
    'AI and Machine Learning Summer Camp',
    '2024',
    'https://sprints.ai/en-eg/journeys/learning/ID%20-%20SPR%20-%20I92F5Y/view-certificate-serial',
  ],
  [
    'python',
    'Ex-Fresher',
    'Python Programming',
    '6 months',
    'https://drive.google.com/file/d/1iwOjD47GwBEmMF3y_Fk5r1kqdF14VJzQ/view',
  ],
];

export const education = [entries[3], entries[2], entries[1], entries[0], entries[4]];

function mark(key) {
  const icons = {
    education: 'M-32 20L0 -20L32 20M-14 20L2 0L17 20',
    sprints: 'M-23 -23H-3V-3H-23ZM3 -23H23V-3H3ZM-23 3H-3V23H-23ZM3 3H23V23H3Z',
    ray: 'M-27 -11L0 -25L27 -11L0 3ZM-27 0L0 14L27 0M-27 11L0 25L27 11',
    python: 'M-12 -15L-30 0L-12 15M12 -15L30 0L12 15M5 -22L-5 22',
  };
  if (key === 'ibm')
    return (
      `<pattern id="stripes" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="3.5" fill="${white}"/></pattern>` +
      txt(0, 14, 43, 'IBM', 'url(#stripes)', 'bold', 'text-anchor="middle"')
    );
  if (key === 'gate') return txt(0, 12, 36, 'ITG', white, 'bold', 'text-anchor="middle" font-style="italic"');
  if (key === 'sprints') return `<path d="${icons[key]}" fill="${white}"/>`;
  return path(icons[key], white, key === 'education' ? 6 : 3.4);
}

export function training(m) {
  const w = m ? 680 : 1122;
  const list = [
    ['education', 'B.Sc. Computer Science', 'Modern Academy, Maadi', '2023 – 2027'],
    ...education,
  ];
  list.forEach(([key, school, course, year, url], i) => {
    const first = i === 0;
    const y = first ? 78 : 0,
      h = m ? 142 : 105;
    const rail = m ? 32 : 66,
      mid = h / 2;
    const phase = fmt(i * 1.2 - 7.2);
    const track =
      path(`M${rail} ${first ? mid : 0}V${i === list.length - 1 ? mid : h}`, orange, 3) +
      dot(rail, mid, 9, orange) +
      dot(rail, mid, 4, white) +
      motion(
        group(
          rail,
          mid,
          `<g style="animation:visit 7.2s ${phase}s infinite">${glow(0, 0, 27)}${dot(0, 0, 15, 'none', `stroke="${orange}" stroke-width="2"`)}</g>`,
        ),
      );
    const len = Math.min(m ? 534 : 585, course.length * (m ? 15 : 15.7));
    const x = m ? 69 : 413;
    const body =
      group(m ? 90 : 349, m ? 33 : mid, mark(key), m ? 0.64 : 1) +
      mono(m ? 141 : 111, m ? 41 : mid + 9, m ? 23 : 25, year, white) +
      (m ? '' : path('M286 24V81', '#767777', 1.6)) +
      txt(x, m ? 81 : 45, m ? 32 : 36, school, white, 'bold') +
      mono(x, m ? 119 : 80, m ? 24 : 25, course, gray, fit(len)) +
      (url ? arrow(x + len + 14, m ? 101 : 61, 18, orange) : '');
    const divider = i === list.length - 1 ? '' : path(`M${rail + 27} ${h - 1}H${w - 40}`, '#565a61', 1.4);
    svg(
      key,
      w,
      h + y,
      school + ' — ' + course,
      (first ? section(w, '08', 'EDUCATION & TRAINING') : '') +
        group(0, y, track + liftIn(body, i * 0.065) + divider),
      `@keyframes visit{0%,8%{opacity:1;transform:scale(1.1)}17%,92%{opacity:0;transform:scale(.75)}100%{opacity:1;transform:scale(1.1)}}`,
      m,
    );
  });
}

export const links = [
  ['profile', '@youseffahem', 'https://github.com/youseffahem'],
  ['portfolio', 'Portfolio', 'https://portfolio-youseffahim.vercel.app/'],
  ['linkedin', 'LinkedIn', 'https://www.linkedin.com/in/yousef-fahem/'],
  ['email', 'Email', 'mailto:yousef.fahem11@gmail.com'],
  ['social', 'X', 'https://x.com/YousefFahem0'],
  ['back', 'Back to top', '#top'],
  ['github', 'GitHub', 'https://github.com/youseffahem'],
  ['signature', 'Youssef Fahim Amin', 'https://github.com/youseffahem'],
];

export function navigation() {
  for (const [key, label] of links) {
    const width = {
      profile: 515,
      signature: 515,
      portfolio: 202,
      linkedin: 196,
      email: 176,
      social: 101,
      back: 595,
      github: 191,
    }[key];
    const body =
      key === 'profile' || key === 'signature'
        ? group(40, 21, logo) + txt(118, 48, 28, label, white, 'bold')
        : key === 'back'
          ? txt(width - 88, 48, 27, label, white, '', end) +
            path('M535 49V26L525 36M535 26L545 36', orange, 3)
          : txt(width / 2 - 15, 48, 27, label, white, '', 'text-anchor="middle"') +
            arrow(width / 2 + label.length * 6.4 + 1, 31, 17, white);
    const index = links.findIndex((item) => item[0] === key);
    const delay = fmt(index * 0.42);
    const reflection =
      key === 'profile' || key === 'signature'
        ? group(
            40,
            21,
            `<g style="animation:brand 4.8s ease-in-out infinite">${logo.replace(white, orange)}</g>`,
          ) +
          seq(10, (i) =>
            group(
              (key === 'signature' ? 390 : 340) + 9 * i,
              38,
              `<rect x="-2" y="-${5 + ((i * 7) % 13)}" width="4" height="${10 + 2 * ((i * 7) % 13)}" fill="${orange}" style="animation:voice 1.6s -${fmt(i * 0.22)}s ease-in-out infinite"/>`,
            ),
          )
        : group(
            key === 'back' ? width - 225 : 20,
            64,
            path(
              `M0 0h${key === 'back' ? 179 : width - 40}`,
              orange,
              2.4,
              `style="animation:underline 4.2s -${delay}s ease-in-out infinite"`,
            ),
          );
    svg(
      key,
      width,
      78,
      label,
      liftIn(body, index * 0.055) + motion(reflection),
      `
      @keyframes brand{0%,100%{opacity:0;transform:translate(-8px,6px)}24%,70%{opacity:1;transform:translate(0,0)}85%{opacity:0;transform:translate(7px,-5px)}}
      @keyframes voice{0%,100%{transform:scaleY(.22)}30%{transform:scaleY(1)}75%{transform:scaleY(.45)}}
      @keyframes underline{0%,54%,100%{transform:scaleX(.06);opacity:.18}72%{transform:scaleX(1);opacity:1}}
    `,
    );
  }
}

// A traveling wave sampled at different depths. The two colour bands cross in 3D.
function ribbon() {
  const tau = Math.PI * 2;
  function strand(i, t) {
    const z = i / 31,
      phi = z * 2.8;
    return seq(33, (j) => {
      const u = j / 32;
      const phase = 10 * u + phi + Math.sin(t * tau + u * 3.7) * 0.97;
      const x = u * 740;
      const y =
        217 -
        107 * u +
        (47 + 43 * u) * Math.sin(phase) +
        19 * Math.cos(2 * phase + t * tau) +
        27 * Math.cos(phi + t * tau);
      return (j ? 'L' : 'M') + fmt(x) + ' ' + fmt(y);
    });
  }
  const gradients = `<linearGradient id="threads" gradientUnits="userSpaceOnUse" x1="0" x2="740"><stop stop-color="#d1d5dd" stop-opacity="0"/><stop offset=".19" stop-color="#fff"/><stop offset=".55" stop-color="#ede4d8"/><stop offset=".62" stop-color="#ff7a26"/><stop offset=".9" stop-color="#ff530a"/><stop offset="1" stop-color="#fc8235"/></linearGradient>`;
  return (
    gradients +
    seq(32, (i) => {
      const frames = Array.from({ length: 13 }, (_, k) => strand(i, k / 12));
      return `<path d="${frames[0]}" fill="none" stroke="url(#threads)" stroke-width="${i % 4 ? 2 : 3.1}" stroke-linecap="round" stroke-dasharray=".2 5.7" opacity="${fmt(0.48 + (0.5 * (i % 5)) / 4)}"><animate attributeName="d" dur="4.8s" repeatCount="indefinite" values="${frames.join(';')}"/></path>`;
    })
  );
}
export function contact(m) {
  const w = m ? 680 : 1122;
  const jet = `<clipPath id="plane"><path d="M16 82L109 51L342 6L183 187L184 174L118 204L109 139L59 86Z"/></clipPath>
  <g style="animation:soar 4.8s ease-in-out infinite"><g clip-path="url(#plane)">${art('jet', 350, 204)}</g>
  ${trace('M112 120L338 8L109 51L17 82', 3.2, 0, 2.2, '#ffc176', 18)}${glow(111, 120, 23, 'style="animation:pulse 1.6s infinite"')}</g>`;
  const trail = `<g transform="translate(${m ? 7 : 9} ${m ? 275 : 193}) scale(${m ? '.69 .63' : '1.17 .74'})">${ribbon()}</g>`;
  const plumes = seq(20, (i) =>
    dot(
      0,
      0,
      1 + (i % 3) * 0.55,
      i % 3 ? orange : white,
      `opacity="0" style="--dy:${i * 6 - 78}px;animation:plume 2.4s -${fmt(0.12 * i)}s linear infinite"`,
    ),
  );
  const body =
    line(w, 3) +
    trail +
    group(m ? 382 : 731, m ? 204 : 32, jet + motion(group(110, 125, plumes)), m ? 0.8 : 1) +
    liftIn(
      txt(38, 126, 77, 'Let’s connect', white, 'bold', fit(470)) +
        `<rect x="520" y="112" width="15" height="15" fill="${orange}" rx="2"/>` +
        txt(41, 188, 32, 'yousef.fahem11@gmail.com', gray, 'bold', fit(409)) +
        arrow(467, 165, 22, orange),
      0.15,
    );
  svg(
    'contact',
    w,
    m ? 512 : 431,
    'Get in touch',
    body + line(w, m ? 509 : 428),
    `
    @keyframes soar{0%,100%{transform:translate(-9px,9px)}50%{transform:translate(8px,-12px)}}
    @keyframes plume{0%,100%{opacity:0}14%{opacity:1}100%{transform:translate(-221px,calc(90px + var(--dy)))}}
  `,
    m,
  );
}
