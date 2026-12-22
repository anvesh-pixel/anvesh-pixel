// Draws the profile README artwork. Run: node build.mjs
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import opentype from 'opentype.js';
const font = w => { const b = readFileSync(new URL(`./node_modules/@fontsource/fredoka/files/fredoka-latin-${w}-normal.woff`, import.meta.url)); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)); };
const F = { 400: font(400), 500: font(500) };
// Text becomes outlines, so it looks the same on every device.
const text = (s, x, y, size, w, fill, mid) => `<path fill="${fill}" d="${F[w].getPath(s, mid ? x - F[w].getAdvanceWidth(s, size) / 2 : x, y, size).toPathData(1)}"/>`;
const out = new URL('./assets/', import.meta.url); mkdirSync(out, { recursive: true });
const BLACK = '#08060c', INK = '#1d1729', SOFT = '#5d5470';
const HEAD = 'M-106-134Q-117-138-118-125L-119-34C-150 14-136 80-90 106C-48 130 48 130 90 106C136 80 150 14 119-34L118-125Q117-138 106-134Q68-118 40-92Q0-100-40-92Q-68-118-106-134Z';
const defs = `<filter id="b2" filterUnits="userSpaceOnUse" x="-400" y="-400" width="1700" height="1200"><feGaussianBlur stdDeviation="2"/></filter><filter id="b8" filterUnits="userSpaceOnUse" x="-400" y="-400" width="1700" height="1200"><feGaussianBlur stdDeviation="8"/></filter><filter id="b16" filterUnits="userSpaceOnUse" x="-400" y="-400" width="1700" height="1200"><feGaussianBlur stdDeviation="16"/></filter><filter id="b40" filterUnits="userSpaceOnUse" x="-400" y="-400" width="1700" height="1200"><feGaussianBlur stdDeviation="38"/></filter>`;
const still = '@media(prefers-reduced-motion:reduce){*{animation:none!important}}';
const blink = (d, delay) => `@keyframes bl{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.08)}}.eye{transform-box:fill-box;transform-origin:center;animation:bl ${d}s ${delay}s infinite}`;
const eyes = (r = 17, dx = 55, y = 6) => `<circle class="eye" cx="${-dx}" cy="${y}" r="${r}" fill="#fff"/><circle class="eye" cx="${dx}" cy="${y}" r="${r}" fill="#fff"/>`;

// ---------- header ----------
const T = 14;
writeFileSync(new URL('hello.svg', out), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 846 320" role="img" aria-label="Hi, I'm Anveshh. A black cat with a rainbow glow watches a drifting light."><style>
${blink(T / 2, 1)}
.look{animation:look ${T}s ease-in-out infinite}@keyframes look{0%,100%{transform:translate(-13px,3px)}25%{transform:translate(-7px,-11px)}50%{transform:translate(12px,-7px)}75%{transform:translate(-2px,-12px)}}
.orb{animation:orb ${T}s ease-in-out infinite}@keyframes orb{0%,100%{transform:translate(395px,215px)}25%{transform:translate(490px,48px)}50%{transform:translate(800px,92px)}75%{transform:translate(610px,30px)}}
.pulse{animation:pu 3.5s ease-in-out infinite alternate}@keyframes pu{from{opacity:.82}to{opacity:1}}
.ear{transform-box:fill-box;transform-origin:0 100%;animation:ear ${T}s infinite}@keyframes ear{0%,46%,52%,100%{transform:none}48%{transform:rotate(7deg)}50%{transform:rotate(-2deg)}}
.m1{animation:m1 13s ease-in-out infinite alternate}@keyframes m1{to{transform:translate(120px,40px)}}.m2{animation:m2 17s ease-in-out infinite alternate}@keyframes m2{to{transform:translate(-140px,-50px)}}
${still}</style><defs>${defs}<mask id="fade" maskUnits="userSpaceOnUse" x="-220" y="-220" width="460" height="460"><rect x="-220" y="-220" width="460" height="460" fill="#fff"/><path d="M-220-46C-92-50-84-4-80 34C-76 88-20 94 14 145L0 260H-220Z" fill="#000" filter="url(#b8)"/></mask><clipPath id="p"><rect width="846" height="320" rx="28"/></clipPath></defs><g clip-path="url(#p)"><rect width="846" height="320" fill="#fbfaff"/>
<g filter="url(#b40)"><ellipse class="m1" cx="430" cy="290" rx="150" ry="80" fill="#a9ecff"/><ellipse class="m2" cx="800" cy="120" rx="130" ry="110" fill="#e3c8ff"/><ellipse class="m1" cx="250" cy="10" rx="190" ry="45" fill="#ffd9ec"/><ellipse class="m2" cx="120" cy="320" rx="170" ry="45" fill="#d3f8ea"/></g>
<g transform="translate(622 194) scale(1.08)"><g mask="url(#fade)"><path d="${HEAD}" fill="#4b3a78" opacity=".5" filter="url(#b16)" transform="translate(10 4) scale(1.05)"/><g class="ear"><path d="M40-92Q68-118 106-134Q117-138 118-125L119-34L60-40Z" fill="${BLACK}"/></g><path d="${HEAD}" fill="${BLACK}" filter="url(#b2)"/></g>
<g class="pulse"><path d="M-118-52C-78-60-62-16-60 28C-58 72-2 80 34 134" fill="none" stroke="#ff7fd0" stroke-width="20" opacity=".85" filter="url(#b8)"/><path d="M-126-40C-90-46-78-8-76 34C-74 84-18 92 14 140" fill="none" stroke="#38bdff" stroke-width="22" filter="url(#b8)"/><path d="M-138-22C-108-20-98 12-96 48C-92 100-40 112-10 150" fill="none" stroke="#a9f5ea" stroke-width="26" filter="url(#b16)"/></g>
<g class="look">${eyes(18)}</g></g>
<g class="orb"><circle r="26" fill="#ffd66b" opacity=".6" filter="url(#b8)"/><circle r="7" fill="#fff3c4"/><circle r="4.5" fill="#fff"/></g>
${text("hi, I'm", 58, 128, 40, 400, SOFT)}${text('Anveshh', 54, 206, 84, 500, INK)}</g></svg>`);

// ---------- project tiles ----------
const glow = (d, t = '') => `<g transform="${t}"><path d="${d}" fill="#ff7fd0" filter="url(#b8)" transform="translate(-4 2)"/><path d="${d}" fill="#27b4ff" filter="url(#b8)" transform="translate(-10 6)" opacity=".8"/><path d="${d}" fill="${BLACK}"/></g>`;
const head = (x, y, s, o = {}) => `<g transform="translate(${x} ${y}) scale(${s}) rotate(${o.r || 0})"><path d="${HEAD}" fill="#ff7fd0" filter="url(#b16)" transform="translate(-10 4)"/><path d="${HEAD}" fill="#27b4ff" filter="url(#b16)" transform="translate(-26 14)" opacity=".85"/><path d="${HEAD}" fill="${BLACK}"/>${o.eyes ?? eyes(19)}${o.extra || ''}</g>`;
const plain = (x, y, s, e = eyes(19)) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="${HEAD}" fill="${BLACK}"/>${e}</g>`;
const closed = `<path d="M-74 8q19 17 38 0M36 8q19 17 38 0" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`;
const tail = (d, w = 13) => `<path d="${d}" fill="none" stroke="${BLACK}" stroke-width="${w}" stroke-linecap="round"/>`;
const tiles = {
  'session-backgrounds': ['Session Backgrounds', 'dreamy scenes behind', 'your Claude chats', '#e6dcff',
    `<g filter="url(#b8)" class="sway"><path d="M20 70Q80 20 140 60T250 40" fill="none" stroke="#7be8d0" stroke-width="20"/><path d="M10 96Q90 50 150 84T260 66" fill="none" stroke="#b58cff" stroke-width="18"/><path d="M30 48Q90 8 160 34T250 16" fill="none" stroke="#ff9fd8" stroke-width="12"/></g>`
    + glow('M102 146Q98 98 130 92Q162 98 158 146Z') + tail('M150 139Q186 140 180 112') + `<path d="${HEAD}" fill="${BLACK}" transform="translate(130 80) scale(.21)"/>`],
  'ClaudeUsageBar': ['Claude Usage Bar', 'your Claude limits,', 'right in the taskbar', '#ffe6d3',
    glow('M36 138V112Q36 90 58 90H190Q212 90 212 112V138Q212 146 204 146H196Q190 146 190 138V134H60V138Q60 146 52 146H44Q36 146 36 138Z')
    + `<rect x="56" y="104" width="100" height="14" rx="7" fill="#3b3350"/><rect class="fill" x="56" y="104" width="66" height="14" rx="7" fill="#ff9a5c"/>` + tail('M42 112Q16 108 26 76') + plain(204, 82, .29)],
  'make-sound': ['Make Sound', 'a soft ping when', 'Claude needs you', '#ffdcea',
    head(130, 82, .4, { r: -5 }) + `<circle cx="133" cy="138" r="11" fill="#ffc94d"/><path d="M125 139h16" stroke="#8a5a00" stroke-width="2.5" stroke-linecap="round"/><g class="ring" fill="none" stroke="#e0609c" stroke-width="5" stroke-linecap="round"><path d="M202 60q13 20 0 40M218 48q21 32 0 64M56 60q-13 20 0 40M40 48q-21 32 0 64"/></g>`],
  'claude-who-locks': ['Who Locks', "finds who's sitting", 'on your file', '#d3f5ec',
    `<rect x="66" y="112" width="128" height="38" rx="7" fill="#fff" stroke="#1aa88b" stroke-width="4"/><path d="M82 138h58" stroke="#9adfce" stroke-width="5" stroke-linecap="round"/>` + glow('M82 116Q78 74 130 72Q182 74 178 116Z') + tail('M170 109Q214 108 206 136') + plain(118, 66, .3, eyes(20))],
  'rgb-studio': ['RGB Studio', 'colour your PC lights', 'from the browser', '#dbe5ff',
    `<path d="M196 0V44" stroke="${INK}" stroke-width="3"/><circle class="hue" cx="196" cy="62" r="34" fill="#ff5a8a" opacity=".6" filter="url(#b8)"/><circle class="hue" cx="196" cy="62" r="17" fill="#ff5a8a"/><rect x="188" y="38" width="16" height="11" rx="3" fill="${INK}"/>` + glow('M62 146Q58 100 100 96Q142 100 138 146Z') + tail('M70 139Q30 140 40 108') + `<path d="M126 118Q152 108 166 84" stroke="${BLACK}" stroke-width="17" stroke-linecap="round"/>` + plain(104, 82, .29, `<g transform="translate(12 -10)">${eyes(20)}</g>`)],
  'notion-brain': ['Notion Brain', 'a diary of everything', 'you do with Claude', '#fff1c9',
    head(130, 78, .38) + `<path d="M130 112Q98 96 58 104V148Q98 140 130 154Q162 140 202 148V104Q162 96 130 112Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M130 112V153M74 118q22-3 40 3M74 131q22-3 40 3M146 121q18-6 40-3M146 134q18-6 40-3" stroke="#cbbd93" stroke-width="3.5" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="126" rx="10" ry="12" fill="${BLACK}"/><ellipse cx="200" cy="126" rx="10" ry="12" fill="${BLACK}"/>`],
};
const extra = `.sway{animation:sw 7s ease-in-out infinite alternate}@keyframes sw{to{transform:translate(-14px,10px)}}.fill{animation:fi 6s ease-in-out infinite alternate}@keyframes fi{from{width:22px}to{width:96px}}.ring{animation:ri 3s ease-out infinite}@keyframes ri{0%,100%{opacity:.15}30%{opacity:1}}.hue{animation:hu 8s linear infinite}@keyframes hu{0%,100%{fill:#ff5a8a}18%{fill:#ffa03a}36%{fill:#ffdc4a}52%{fill:#5fdc8a}68%{fill:#3ab8ff}84%{fill:#9a6bff}}`;
Object.entries(tiles).forEach(([f, [t, a, b, bg, art]], i) => writeFileSync(new URL(`${f}.svg`, out),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 256" role="img" aria-label="${t}: ${a} ${b}"><style>${blink(5 + i * .7, i * .9)}${extra}${still}</style><defs>${defs}<linearGradient id="g" x2="0" y2="1"><stop stop-color="${bg}"/><stop offset=".75" stop-color="#fdfcff"/></linearGradient><clipPath id="p"><rect width="260" height="256" rx="26"/></clipPath></defs><g clip-path="url(#p)"><rect width="260" height="256" fill="url(#g)"/><g transform="translate(0 8)">${art}</g>${text(t, 130, 194, 22, 500, INK, 1)}${text(a, 130, 217, 16, 400, SOFT, 1)}${text(b, 130, 236, 16, 400, SOFT, 1)}</g></svg>`));

const R = 'https://github.com/anvesh-pixel/';
writeFileSync(new URL('./README.md', import.meta.url), `<p align="center"><img src="assets/hello.svg" width="100%" alt="Hi, I'm Anveshh. A black cat with a rainbow glow watches a drifting light."></p>

<p align="center">I make little helpers for Claude Code and Windows.<br>Pick a cat to see what it does.</p>

<p align="center">
${Object.entries(tiles).map(([f, [t, a, b]]) => `<a href="${R}${f}"><img src="assets/${f}.svg" width="256" alt="${t}: ${a} ${b}"></a>`).join('\n')}
</p>

### More little helpers

- [Exit Decoder](${R}claude-exit-decoder) explains cryptic crash codes
- [Path Refresh](${R}claude-path-refresh) finds newly installed programs without a restart
- [Metered Guard](${R}claude-metered-guard) asks before big downloads on a hotspot
- [Session Sorter](${R}claude-session-sorter) tidies sessions into sidebar sections
- [Files Output](${R}claude-files-output) sorts generated files into folders by type
`);

// ---------- repo banners: node build.mjs banners <folder> ----------
if (process.argv[2] === 'banners') {
  const dir = process.argv[3]; mkdirSync(dir, { recursive: true });
  const sheet = (x, y, r, c) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-24" y="-32" width="48" height="64" rx="7" fill="${c}"/><path d="M-13-14h26M-13 0h26M-13 14h15" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/></g>`;
  const folder = (x, c) => `<path d="M${x} 104q0-7 7-7h18l7 8h28q7 0 7 7v32q0 7-7 7h-53q-7 0-7-7Z" fill="${c}"/>`;
  const more = {
    'claude-exit-decoder': ['Exit Decoder', 'explains what cryptic', 'crash codes mean', '#ffe0d6',
      head(98, 88, .4, { r: -4 }) + `<path d="M205 104L228 134" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><circle cx="184" cy="76" r="36" fill="#fff" stroke="${INK}" stroke-width="6"/>${text('137', 184, 85, 26, 500, '#e2583e', 1)}`],
    'claude-path-refresh': ['Path Refresh', 'finds newly installed programs', 'without restarting Claude', '#d9f0ff',
      `<path class="walk" d="M18 138C50 90 84 142 112 122" fill="none" stroke="#3a9be0" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 17"/>` + glow('M144 146Q140 98 172 92Q204 98 200 146Z') + tail('M192 139Q230 140 222 110') + plain(172, 80, .3)],
    'claude-metered-guard': ['Metered Guard', 'asks before big downloads', 'on a phone hotspot', '#fff0c2',
      `<g class="ring" fill="none" stroke="#e59a1c" stroke-width="8" stroke-linecap="round"><path d="M84 40Q130 4 176 40M104 60Q130 40 156 60"/></g>` + head(130, 112, .36)],
    'claude-session-sorter': ['Session Sorter', 'tidies Claude chats', 'into sidebar sections', '#e4e0ff',
      head(130, 78, .36) + folder(20, '#ff9fc6') + folder(97, '#8f86f0') + folder(174, '#5fcdb4')],
    'claude-files-output': ['Files Output', 'sorts generated files', 'into folders by type', '#d8f6e4',
      sheet(62, 88, -16, '#ff9a5c') + sheet(198, 88, 16, '#4fb4f5') + sheet(130, 40, 0, '#a78bfa') + head(130, 108, .36)],
    'Slika': ['Slika', 'share photos, videos', 'and GIFs', '#fbdcff',
      `<rect x="62" y="8" width="136" height="142" rx="10" fill="#fff" stroke="#d9b8e4" stroke-width="3"/><rect x="74" y="20" width="112" height="98" rx="5" fill="#cfe9ff"/><circle cx="164" cy="40" r="10" fill="#ffd66b"/>` + plain(126, 80, .27) + `<path d="M130 145C116 135 118 126 124 126q4 0 6 4q2-4 6-4c6 0 8 9-6 19Z" fill="#ff6fa5"/>`],
  };
  const walk = '.walk{animation:wa 2.5s linear infinite}@keyframes wa{to{stroke-dashoffset:-36}}';
  Object.entries({ ...tiles, ...more }).forEach(([f, [t, a, b, bg, art]], i) => writeFileSync(`${dir}/${f}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 846 220" role="img" aria-label="${t}: ${a} ${b}"><style>${blink(5 + i * .5, i * .6)}${extra}${walk}${still}</style><defs>${defs}<linearGradient id="g"><stop stop-color="#fdfcff"/><stop offset=".45" stop-color="#fdfcff"/><stop offset="1" stop-color="${bg}"/></linearGradient><clipPath id="p"><rect width="846" height="220" rx="24"/></clipPath></defs><g clip-path="url(#p)"><rect width="846" height="220" fill="url(#g)"/><g transform="translate(528 12) scale(1.2)">${art}</g>${text(t, 50, 98, 50, 500, INK)}${text(a, 53, 142, 24, 400, SOFT)}${text(b, 53, 172, 24, 400, SOFT)}</g></svg>`));
}
