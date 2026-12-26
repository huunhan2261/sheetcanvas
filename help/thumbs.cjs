// The moving thumbnail of each guide: one SVG scene, 320 x 200, keyed by the address of the guide.
// The markup is the END of the motion; help.css plays each part from its start (fly, ink, fade, pop, wipe), --d = delay.
// Drawings: the Revit sample set only (docs/help/img/thumb-*.webp, docs/assets/scene/plan.webp).
const RED = '#E03131', GLOW = '#6EE7B7', INK = '#1E2A24';
const r = n => Math.round(n * 10) / 10;

// one sheet of the set picture (8 x 7 cells)
const sheet = (n, x, y, w, attrs = '') => `<g ${attrs}><svg x="${x}" y="${y}" width="${w}" height="${r(w * .715)}" viewBox="${n % 8 * 256} ${Math.floor(n / 8) * 183} 256 183"><image href="../help/img/thumb-set.webp" width="2048" height="1281"/></svg></g>`;
// a revision cloud: arcs bulging out along a box
function cloud(x, y, w, h, d, extra = '') {
  const side = (n, dx, dy) => `a${r(Math.hypot(dx, dy) / n / 1.7)} ${r(Math.hypot(dx, dy) / n / 1.7)} 0 0 1 ${r(dx / n)} ${r(dy / n)}`.repeat(n);
  const nx = Math.max(2, Math.round(w / 11)), ny = Math.max(2, Math.round(h / 11));
  return `<path class="ink" style="--d:${d}s" pathLength="1" d="M${x} ${y}${side(nx, w, 0)}${side(ny, 0, h)}${side(nx, -w, 0)}${side(ny, 0, -h)}Z" fill="${RED}1a" stroke="${RED}" stroke-width="2.4" stroke-linejoin="round" ${extra}/>`;
}
const text = (s, x, y, size, fill, attrs = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${attrs}>${s}</text>`;
const a401 = (x, y, w) => `<rect width="320" height="200" fill="#fff"/><image href="../help/img/thumb-a401.webp" x="${x}" y="${y}" width="${w}" height="${r(w * .714)}"/>`;

function overview() {
  // the window of the app (1600 x 900): the whole set in 8 columns, then in 11 columns, then in groups by sheet number prefix
  const W = 98, H = 70, groups = [['A - Architectural', '#F08A1D', 372, 176, 8, 10, 37], ['G - General', '#2F86E0', 1228, 176, 3, 0, 9], ['SD', '#E0559B', 372, 622, 7, 48, 7], ['C', '#12B886', 1126, 622, 1, 9, 1], ['K', '#8B5CF6', 1262, 622, 1, 47, 1]];
  const grid = (i, cols, w, x0, y0) => ({ x: x0 + i % cols * w * 1.085, y: y0 + Math.floor(i / cols) * w * .795, s: w / W });
  const move = (p, x, y, n) => `--x${n}:${r(p.x - x)}px;--y${n}:${r(p.y - y)}px;--s${n}:${Math.round(p.s * 1000) / 1000}`;
  return `<g transform="scale(.2)"><image href="../help/img/thumb-window.webp" width="1600" height="900"/>`
    + groups.map(([name, c, x, y, cols, , n]) => { const w = cols * 103 + 11, h = Math.ceil(n / cols) * 75 + 11, t = Math.min(w, name.length * 11 + 28); return `<g class="fade" style="--d:4s"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" fill-opacity=".2" stroke="${c}" stroke-width="2"/><rect x="${x - 1}" y="${y - 32}" width="${t}" height="32" fill="${c}"/>${text(name, x + 13, y - 10, 19, '#fff', 'font-weight="600"')}</g>`; }).join('')
    + groups.map(([, , x, y, cols, first, n]) => Array.from({ length: n }, (_, k) => {
      const i = first + k, px = x + 8 + k % cols * 103, py = y + 8 + Math.floor(k / cols) * 75;
      return `<g transform="translate(${px} ${py})">` + sheet(i, 0, 0, W, `class="lay" style="${move(grid(i, 8, 118, 436, 110), px, py, 1)};${move(grid(i, 11, 100, 350, 250), px, py, 2)};--d:${Math.round(i * .7) / 100}s"`) + '</g>';
    }).join('')).join('')
    + `<g class="gone" style="--d:3.4s"><rect x="1284" y="4" width="114" height="34" fill="#1B2621"/>${text('Group', 1341, 27, 15, '#A9BDB2', 'text-anchor="middle"')}</g></g>`;
}

const project = () => `<path d="M62 70h62l12 14h122v92H62z" fill="#3F7D5B"/>`
  + [[8, 78, -7], [16, 120, 0], [25, 162, 7]].map(([n, x, a], i) => `<g transform="rotate(${a} 160 170)">${sheet(n, x, 34 + Math.abs(i - 1) * 6, 82, `class="fly" style="--y:-120px;--d:${.1 + i * .18}s"`)}</g>`).join('')
  + `<path d="M54 100h212l-9 78H63z" fill="#5EA079"/>${text('Office tower', 78, 134, 17, '#121A16', 'font-weight="600"')}`
  + ['Issues', 'Markups', 'Revit'].map((s, i) => `<g class="pop" style="--d:${.95 + i * .16}s"><rect x="${78 + i * 56}" y="146" width="50" height="19" rx="4" fill="#1B2621"/>${text(s, 103 + i * 56, 159.5, 11, i === 2 ? GLOW : '#F1F6F3', 'text-anchor="middle"')}</g>`).join('');

function issues() {
  // a line per drawing through three issues: one gets a new number, one is removed, one is new
  const X = [96, 180, 264], dot = (x, y, c, d) => `<circle class="pop" style="--d:${d}s" cx="${x}" cy="${y}" r="6" fill="${c}"/>`;
  const line = (d, c, t) => `<path class="ink" style="--d:${t}s" pathLength="1" d="${d}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
  const label = (s, y) => text(s, 26, y + 4, 12.5, '#A9BDB2');
  return ['Tender', 'Permit', 'Construction'].map((s, i) => `<rect x="${X[i] - 38}" y="38" width="76" height="142" rx="4" fill="#223229" class="fade" style="--d:${i * .45}s"/>${text(s, X[i], 28, 12, '#F1F6F3', 'text-anchor="middle" font-weight="600"')}`).join('')
    + label('A101', 62) + label('A403', 96) + label('A405', 130) + label('A501', 164)
    + line('M96 62H264', '#5EA079', .2) + line('M96 96H180H264', GLOW, .35) + line('M96 130H180', '#5EA079', .35) + line('M180 164H264', '#4C9BE8', .8)
    + X.map((x, i) => dot(x, 62, '#5EA079', .2 + i * .4)).join('') + dot(96, 96, GLOW, .3) + dot(180, 96, GLOW, .7)
    + `<g class="pop" style="--d:1.2s"><rect x="242" y="85" width="44" height="22" rx="11" fill="${GLOW}"/>${text('A404', 264, 100.5, 12.5, '#121A16', 'text-anchor="middle" font-weight="600"')}</g>`
    + dot(96, 130, '#5EA079', .4) + dot(180, 130, '#5EA079', .7) + `<path class="ink" style="--d:1.35s" pathLength="1" d="M257 123l14 14M271 123l-14 14" stroke="#F47C63" stroke-width="3.4" stroke-linecap="round"/>`
    + dot(180, 164, '#4C9BE8', .8) + dot(264, 164, '#4C9BE8', 1.2);
}

const markup = () => a401(-30, -42, 380)
  + cloud(58, 92, 36, 76, .2)
  + `<path class="ink" style="--d:1.1s" pathLength="1" d="M196 138C166 128 138 124 106 126M117 118l-11 8 11 9" fill="none" stroke="#1971C2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`
  + `<g class="pop" style="--d:1.7s"><rect x="198" y="122" width="108" height="40" rx="7" fill="#FFE8A3" stroke="#D9A514" stroke-width="1.5"/><text style="font-family:Playpen,'Segoe Print',sans-serif" font-size="12.5" fill="${INK}"><tspan x="208" y="139">Check height</tspan><tspan x="208" y="155">on site</tspan></text></g>`;

const compare = () => `<image href="../help/img/thumb-changed.webp" width="320" height="200" preserveAspectRatio="xMidYMid slice"/><g class="wipe"><image href="../help/img/thumb-newer.webp" width="320" height="200" preserveAspectRatio="xMidYMid slice"/></g>`
  + `<g class="bar" transform="translate(140)"><g><rect x="-1.5" width="3" height="200" fill="#EB664B"/><circle cy="100" r="13" fill="#EB664B"/><path d="M-3.5 95l-5 5 5 5M3.5 95l5 5-5 5" fill="none" stroke="#17110F" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;

function revisions() {
  const pane = (x, name, c) => `<svg x="${x}" y="34" width="144" height="142" viewBox="0 0 144 142"><rect width="144" height="142" fill="#fff"/><image href="../assets/scene/plan.webp" x="-60" width="228" height="142"/></svg><circle cx="${x + 6}" cy="23" r="4" fill="${c}"/>${text(name, x + 16, 27, 12.5, '#F1F6F3', 'font-weight="600"')}`;
  const mark = `<path d="M124 132l11 19h-22z" fill="#fff" stroke="${RED}" stroke-width="1.8" stroke-linejoin="round"/>${text('2', 124, 147.5, 10.5, RED, 'text-anchor="middle" font-weight="600"')}`;
  return pane(10, 'Sheet Canvas', GLOW) + pane(166, 'Revit', '#4C9BE8') + cloud(44, 82, 62, 44, .2) + `<g class="pop" style="--d:1s">${mark}</g>`
    + `<g class="fly" style="--x:-156px;--r:0deg;--t:1s;--d:1.5s"><g transform="translate(156)">${cloud(44, 82, 62, 44, 0).replace('class="ink" ', '')}${mark}</g></g>`;
}

const combine = () => [[1, -60, 0], [12, -34, 0], [27, 0, -96], [35, 34, 0], [44, 60, 0]].map(([n, dx, dy], i) =>
  `<g class="fly" style="--x:${dx}px;--y:${dy}px;--d:${i === 2 ? .75 : .1}s">${sheet(n, 10 + i * 61, 68, 56)}<rect x="${10 + i * 61}" y="68" width="56" height="40" fill="none" stroke="${i === 2 ? GLOW : '#3A4E42'}" stroke-width="${i === 2 ? 2.5 : 1}"/>${text(i + 1, 38 + i * 61, 124, 12, i === 2 ? GLOW : '#A9BDB2', 'text-anchor="middle"')}</g>`).join('')
  + `<path class="ink" style="--d:1.3s" pathLength="1" d="M10 136v9h300v-9" fill="none" stroke="#5EA079" stroke-width="2"/><g class="pop" style="--d:1.75s"><rect x="112" y="153" width="96" height="23" rx="4" fill="#5EA079"/>${text('One PDF', 160, 169, 12.5, '#121A16', 'text-anchor="middle" font-weight="600"')}</g>`;

const ai = () => a401(-246, -56, 610)
  + `<g class="pop" style="--d:.1s"><rect x="96" y="12" width="212" height="30" rx="9" fill="#1B2621"/></g><g class="type">${text('Look for spelling mistakes', 110, 32, 14, '#F1F6F3')}</g>`
  + `<rect class="ink" style="--d:1.5s" pathLength="1" x="142" y="101" width="80" height="20" rx="3" fill="${GLOW}33" stroke="#1F9D6B" stroke-width="2.4"/>`
  + `<g class="pop" style="--d:2.1s"><path d="M178 134l6-9 6 9h36a5 5 0 0 1 5 5v17a5 5 0 0 1-5 5h-84a5 5 0 0 1-5-5v-17a5 5 0 0 1 5-5z" fill="${GLOW}"/>${text('Soap, not Soup', 184, 152, 12, '#121A16', 'text-anchor="middle" font-weight="600"')}</g>`;

const SCENES = { 'get-to-know-sheet-canvas': overview, 'what-is-a-project': project, 'manage-issue-sets': issues, 'use-the-markup-tools': markup,
  'compare-two-drawing-sets': compare, 'revisions-and-clouds-with-revit': revisions, 'combine-and-organize-pdf-pages': combine, 'use-ai-with-your-drawings': ai };

const PAPER = ['get-to-know-sheet-canvas', 'use-the-markup-tools', 'compare-two-drawing-sets', 'use-ai-with-your-drawings'];   // scenes on one picture: cut at the edge; the others lie free on the page

module.exports = (key, top = 0, height = key === 'get-to-know-sheet-canvas' ? 180 : 200) => {
  if (!SCENES[key]) throw new Error('no thumbnail for the guide ' + key + ': add a scene to help/thumbs.cjs');
  return `<span class="thumb${PAPER.includes(key) ? ' paper' : ''}" style="view-transition-name:${key}"><svg class="play" viewBox="0 ${top} 320 ${height}" preserveAspectRatio="xMidYMid ${height === 180 ? 'meet' : 'slice'}" aria-hidden="true">${SCENES[key]()}</svg></span>`;
};
