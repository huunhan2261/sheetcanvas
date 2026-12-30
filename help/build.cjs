// Writes docs/help/*.html and docs/help/search-index.js from help/content.md, and docs/guides/*.html from help/guides/*.md (pictures: docs/help/img).  Run: node help/build.cjs
const fs = require('fs'), path = require('path'), assert = require('assert'), thumb = require('./thumbs.cjs');
const out = path.join(__dirname, '..', 'docs', 'help'), gout = path.join(__dirname, '..', 'docs', 'guides');
const md = fs.readFileSync(path.join(__dirname, 'content.md'), 'utf8').replace(/\r/g, '');

// short names for the menu bar, in the order of the chapters
const MENU = ['Get started', 'Canvas', 'Markup', 'Comments', 'Compare', 'Clouds', 'Revit', 'PDF pages', 'Tabs', 'AI', 'Shortcuts', 'Problems'];
// article -> clip in docs/videos
const CLIPS = {
  'Prepare the PDFs in Revit': 'naming', 'Create a project': 'project', 'Import the first issue': 'import',
  'Group, filter, sort and colour': 'canvas', 'Find and copy text': 'find', 'Save styles in My Tools': 'markup',
  'Read comments from other PDF apps': 'comments', 'Read the result': 'compare', 'Send a cloud to Revit': 'clouds',
  'Edit sheet data': 'data', 'Insert, delete and reorder pages (Quick view)': 'insert', 'What AI can do': 'ai',
  'Thin lines': 'thin', 'Sort the changes with AI': 'sort', 'Packages and Set Groups': 'issues'
};
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const chapters = md.split(/^# (?=\d+\. )/m).slice(1).map((part, i) => {
  const [head, ...arts] = part.replace(/^---\s*$/gm, '').split(/^## /m);
  const [title, ...intro] = head.split('\n');
  const name = title.replace(/^\d+\. /, '').trim();
  return { name, menu: MENU[i], file: slug(name) + '.html', intro: intro.join('\n').trim(),
    arts: arts.map(a => { const n = a.indexOf('\n'), t = a.slice(0, n).trim(); return { t, id: slug(t), body: a.slice(n).trim() }; }) };
});
assert.equal(chapters.length, MENU.length, 'one menu name per chapter');
const links = new Map(chapters.flatMap(c => c.arts.map(a => [a.t, '../help/' + c.file + '#' + a.id])));
// a guide: "# title", an intro, then "## " parts; the file name gives the order and the address
const gdir = path.join(__dirname, 'guides');
const guides = fs.readdirSync(gdir).filter(f => f.endsWith('.md')).sort((a, b) => parseInt(a) - parseInt(b)).map(f => {
  const [head, ...arts] = fs.readFileSync(path.join(gdir, f), 'utf8').replace(/\r/g, '').split(/^## /m), [title, ...intro] = head.trim().split('\n');
  const key = f.replace(/^\d+-|\.md$/g, '');
  return { name: title.replace(/^# /, ''), key, file: key + '.html', intro: intro.join('\n').trim(),
    arts: arts.map(a => { const n = a.indexOf('\n'), t = a.slice(0, n).trim(); return { t, id: slug(t), body: a.slice(n).trim() }; }) };
});
for (const g of guides) links.set(g.name, '../guides/' + g.file);
for (const t in CLIPS) assert(links.has(t), 'clip for an unknown article: ' + t);

const inline = s => esc(s)
  .replace(/`(.+?)`/g, '<code>$1</code>')
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\*(.+?)\*/g, (m, t) => links.has(t) ? `<a href="${links.get(t)}">${t}</a>` : `<em>${t}</em>`)
  .replace('the latest release', '<a href="https://github.com/huunhan2261/sheetcanvas/releases/latest">the latest release</a>');

function video(name, label) {
  assert(fs.existsSync(path.join(out, '..', 'videos', name + '.mp4')), 'no such clip: ' + name);
  return `<video src="../videos/${name}.mp4" poster="../videos/${name}.jpg" muted playsinline controls preload="none" aria-label="${esc(label)}, screen recording"></video>`;
}
// lossy WebP (VP8), as ffmpeg writes it: the size keeps the page from jumping while pictures load
function webpSize(f) {
  const d = fs.readFileSync(f); assert.equal(d.toString('latin1', 12, 16), 'VP8 ', 'not a lossy webp: ' + f);
  return [d.readUInt16LE(26) & 0x3fff, d.readUInt16LE(28) & 0x3fff];
}
// the text before a picture or clip goes in a pair with it: side by side on a wide screen, below each other on a small one
function html(body, end) {
  const done = [], flat = blocks(body).concat(end || []), side = t => `<div>\n${t.join('\n')}\n</div>`; let text = [];
  for (const b of flat) {
    if (!/^<(video|a class="pic")/.test(b)) { text.push(b); continue; }
    done.push(text.length ? `<div class="pair">${side(text)}\n${b}</div>` : b); text = [];
  }
  if (text.length && done.length === 1 && !done[0].startsWith('<div')) return `<div class="pair">${done[0]}\n${side(text)}</div>`;   // the picture comes first
  return done.concat(text).join('\n');
}
function blocks(body) {
  return body.split(/\n{2,}/).filter(b => b.trim()).map(b => {
    const clip = /^!video\[(.+)\]\((\w+)\)$/.exec(b.trim());
    if (clip) return video(clip[2], clip[1]);
    const l = b.split('\n'), pic = /^!\[(.+)\]\(([\w-]+\.webp)\)$/.exec(b.trim());
    if (pic) {
      const [w, h] = webpSize(path.join(out, 'img', pic[2]));
      return `<a class="pic" href="../help/img/${pic[2]}"><img src="../help/img/${pic[2]}" width="${w}" height="${h}" alt="${esc(pic[1])}" loading="lazy"></a>`;
    }
    if (l[0].startsWith('|')) {
      const rows = l.filter(r => !/^[|\s-]+$/.test(r)).map(r => r.trim().slice(1, -1).split('|').map(c => inline(c.trim())));
      return `<div class="table"><table><thead><tr>${rows[0].map(c => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>${rows.slice(1).map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
    const num = /^(\d+)\. /.exec(l[0]);
    if (num || l[0].startsWith('- ')) {
      const items = [];
      for (const x of l) {
        if (/^\s+- /.test(x)) items[items.length - 1].sub.push(inline(x.trim().slice(2)));
        else { assert(/^(\d+\.|-) /.test(x), 'list line not understood: ' + x); items.push({ t: inline(x.replace(/^(\d+\.|-) /, '')), sub: [] }); }
      }
      const li = items.map(i => `<li>${i.t}${i.sub.length ? `<ul>${i.sub.map(s => `<li>${s}</li>`).join('')}</ul>` : ''}</li>`).join('\n');
      return num ? `<ol${num[1] === '1' ? '' : ` start="${num[1]}"`}>\n${li}\n</ol>` : `<ul>\n${li}\n</ul>`;
    }
    return `<p${/^\*\*(Note|Tip|Important):/.test(b) ? ' class="note"' : ''}>${inline(l.join(' '))}</p>`;
  });
}

// current: a chapter of the Help, null for its first page, or guides: that part of the website stands on its own, without the menu and search of the Help
const page = (title, desc, current, main) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="theme-color" content="#1B2621">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="icon" type="image/png" href="../assets/favicon.png">
<link rel="stylesheet" href="../help/help.css">
</head>
<body${current === guides ? ' class="guide"' : ''}>
<a class="skip" href="#main">Skip to content</a>
<header>
  <div class="wrap bar">
    <a class="brand" href="../"><img src="../assets/favicon.png" alt="">Sheet Canvas</a>
    <a class="nav" href="../#features">Features</a>
    <a class="nav" href="../#install">Install</a>
    <a class="nav" href="../guides/"${current === guides ? ' aria-current="true"' : ''}>Guides</a>
    <a class="nav" href="../help/"${current === guides ? '' : ' aria-current="true"'}>Help</a>
    <a class="nav" href="https://huunhan2261.github.io/archiloom/">ArchiLoom</a>
    <a class="btn" href="https://github.com/huunhan2261/sheetcanvas/releases/latest">Download</a>
  </div>${current === guides ? '' : `
  <nav class="wrap menu" aria-label="Help topics">
${chapters.map(c => `    <a href="${c.file}"${c === current ? ' aria-current="page"' : ''}>${esc(c.menu)}</a>`).join('\n')}
  </nav>
  <div class="wrap search" role="search">
    <input id="q" type="search" placeholder="Search Help" aria-label="Search Help" autocomplete="off">
    <div id="results" aria-live="polite" hidden></div>
  </div>`}
</header>
<main id="main" class="wrap">
${main}
</main>
<footer><div class="wrap">
  <img src="../assets/logo.png" alt="ArchiLoom">
  <a href="../guides/">Guides</a>
  <a href="../help/">Help</a>
  <a href="https://github.com/huunhan2261/sheetcanvas/issues">Report a problem</a>
  <a href="https://github.com/huunhan2261/sheetcanvas">GitHub</a>
  <a href="https://buymeacoffee.com/huunhan2261">Buy me a coffee</a>
</div></footer>
${current === guides ? '<script src="../help/guides.js"></script>' : '<script src="search-index.js"></script>\n<script src="search.js"></script>'}
</body>
</html>
`;

for (const d of [out, gout]) { fs.mkdirSync(d, { recursive: true }); for (const f of fs.readdirSync(d)) if (f.endsWith('.html')) fs.unlinkSync(path.join(d, f)); }   // a renamed chapter leaves no old page

const firstLine = g => g.intro.split(/\n{2,}/)[0];
const card = g => `<li><a href="../guides/${g.file}">${thumb(g.key)}<span class="text"><strong>${esc(g.name)}</strong></span></a></li>`;
// the list page: every guide has its own place and shape (.s1 to .s8 in help.css); pages lie in a row, so that scene is a strip
fs.writeFileSync(path.join(gout, 'index.html'), page('Guides | Sheet Canvas', 'Step-by-step guides to Sheet Canvas: ' + guides.map(g => g.name).join('; ') + '.', guides,
`<ol class="tour">
<li class="hello"><h1>Guides</h1><p>Each guide takes you through one job from start to finish. For a single button or setting, see the <a href="../help/">Help</a>.</p></li>
${guides.map((g, i) => `<li class="s${i + 1}"><a href="${g.file}">${g.key.startsWith('combine') ? thumb(g.key, 62, 84) : thumb(g.key)}<span class="text"><i aria-hidden="true">${i + 1}</i><strong>${esc(g.name)}</strong><span>${esc(firstLine(g))}</span></span></a></li>`).join('\n')}
</ol>`));
// the address of the first day, 2026-12-26
fs.writeFileSync(path.join(out, 'guides.html'), '<!DOCTYPE html><title>Guides</title><meta http-equiv="refresh" content="0; url=../guides/"><a href="../guides/">Guides</a>\n');
guides.forEach((g, i) => {
  const prev = guides[i - 1], next = guides[i + 1], own = g.arts.filter(a => !links.has(a.t));
  own.forEach(a => links.set(a.t, '#' + a.id));   // *Title* of a part of this same guide
  fs.writeFileSync(path.join(gout, g.file), page(g.name + ' | Sheet Canvas', firstLine(g), guides,
`<div class="topic">
<aside aria-label="In this guide"><strong>In this guide</strong>
<ul>
${g.arts.map(a => `<li><a href="#${a.id}">${esc(a.t)}</a></li>`).join('\n')}
</ul></aside>
<div class="body">
<p class="crumb"><a href="./">Guides</a></p>
<div class="top"><div><h1>${esc(g.name)}</h1>
${html(g.intro)}</div>${thumb(g.key)}</div>
${g.arts.map(a => `<article id="${a.id}">
<h2>${esc(a.t)}</h2>
${html(a.body)}
</article>`).join('\n')}
<nav class="next" aria-label="Previous and next guide">${prev ? `<a href="${prev.file}">← ${esc(prev.name)}</a>` : '<span></span>'}${next ? `<a href="${next.file}">${esc(next.name)} →</a>` : ''}</nav>
</div>
</div>`));
  own.forEach(a => links.delete(a.t));
});

fs.writeFileSync(path.join(out, 'index.html'), page('Sheet Canvas Help', 'How to use Sheet Canvas: canvas, markups, compare, revision clouds, Revit, PDF pages and shortcuts.', null,
`<h1>Welcome to Sheet Canvas Help</h1>
<p class="lead">Find a topic with the search bar, the menu, or the lists below. New here? Start with <a href="../guides/${guides[0].file}">${esc(guides[0].name)}</a>.</p>
<section class="guides"><h2><a href="../guides/">Guides</a></h2>
<ul class="strip">
${guides.map(g => card(g)).join('\n')}
</ul></section>
<div class="boxes">
${chapters.map(c => `<section>
  <h2><a href="${c.file}">${esc(c.name)}</a></h2>
  <ul>
${c.arts.map(a => `    <li><a href="${c.file}#${a.id}">${esc(a.t)}</a></li>`).join('\n')}
  </ul>
</section>`).join('\n')}
</div>
<script src="guides.js" defer></script>`));

chapters.forEach((c, i) => {
  const prev = chapters[i - 1], next = chapters[i + 1];
  fs.writeFileSync(path.join(out, c.file), page(c.name + ' | Sheet Canvas Help', c.name + ' in Sheet Canvas: ' + c.arts.map(a => a.t).join(', ') + '.', c,
`<div class="topic">
<aside aria-label="On this page"><strong>On this page</strong>
<ul>
${c.arts.map(a => `<li><a href="#${a.id}">${esc(a.t)}</a></li>`).join('\n')}
</ul></aside>
<div class="body">
<p class="crumb"><a href="index.html">Help</a> / ${esc(c.name)}</p>
<h1>${esc(c.name)}</h1>
${html(c.intro)}
${c.arts.map(a => `<article id="${a.id}">
<h2>${esc(a.t)}</h2>
${html(a.body, CLIPS[a.t] && video(CLIPS[a.t], a.t))}
</article>`).join('\n')}
<nav class="next" aria-label="Previous and next topic">${prev ? `<a href="${prev.file}">← ${esc(prev.name)}</a>` : '<span></span>'}${next ? `<a href="${next.file}">${esc(next.name)} →</a>` : ''}</nav>
</div>
</div>`));
});

const plain = s => s.replace(/^[|\s-]+$/gm, '').replace(/\*|^\s*(\d+\.|-) /gm, '').replace(/\|/g, ' ').replace(/\s+/g, ' ').trim();
fs.writeFileSync(path.join(out, 'search-index.js'), 'window.HELP_INDEX = ' + JSON.stringify(
  chapters.flatMap(c => c.arts.map(a => ({ t: a.t, c: c.name, u: c.file + '#' + a.id, x: plain(a.body) }))).concat(guides.flatMap(g => g.arts.map(a => ({ t: a.t, c: 'Guide: ' + g.name, u: '../guides/' + g.file + '#' + a.id, x: plain(a.body.replace(/^!(video)?\[.*$/gm, '')) })))), null, 0).replace(/\},\{/g, '},\n{') + ';\n');
console.log(`${chapters.length} topics, ${links.size - guides.length} articles, ${guides.length} guides`);
