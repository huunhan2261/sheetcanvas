// Writes docs/help/*.html and docs/help/search-index.js from help/content.md.  Run: node help/build.cjs
const fs = require('fs'), path = require('path'), assert = require('assert');
const out = path.join(__dirname, '..', 'docs', 'help');
const md = fs.readFileSync(path.join(__dirname, 'content.md'), 'utf8').replace(/\r/g, '');

// short names for the menu bar, in the order of the chapters
const MENU = ['Get started', 'Canvas', 'Markup', 'Comments', 'Compare', 'Clouds', 'Revit', 'PDF pages', 'Tabs', 'AI', 'Shortcuts', 'Problems'];
// article -> clip in docs/videos
const CLIPS = {
  'Prepare the PDFs in Revit': 'naming', 'Create a project': 'project', 'Import the first issue': 'import',
  'Group, filter, sort and colour': 'canvas', 'Find and copy text': 'find', 'Save styles in My Tools': 'markup',
  'Read comments from other PDF apps': 'comments', 'Read the result': 'compare', 'Send a cloud to Revit': 'clouds',
  'Edit sheet data': 'data', 'Insert, delete and reorder pages (Quick view)': 'insert', 'What AI can do': 'ai'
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
const links = new Map(chapters.flatMap(c => c.arts.map(a => [a.t, c.file + '#' + a.id])));
for (const t in CLIPS) assert(links.has(t), 'clip for an unknown article: ' + t);

const inline = s => esc(s)
  .replace(/`(.+?)`/g, '<code>$1</code>')
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\*(.+?)\*/g, (m, t) => links.has(t) ? `<a href="${links.get(t)}">${t}</a>` : `<em>${t}</em>`)
  .replace('the latest release', '<a href="https://github.com/huunhan2261/sheetcanvas/releases/latest">the latest release</a>');

function html(body) {
  return body.split(/\n{2,}/).filter(b => b.trim()).map(b => {
    const l = b.split('\n');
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
  }).join('\n');
}

const page = (title, desc, current, main) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="theme-color" content="#1B2621">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="icon" type="image/png" href="../assets/favicon.png">
<link rel="stylesheet" href="help.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header>
  <div class="wrap bar">
    <a class="brand" href="../"><img src="../assets/favicon.png" alt="">Sheet Canvas</a>
    <a class="nav" href="../#features">Features</a>
    <a class="nav" href="../#install">Install</a>
    <a class="nav" href="./" aria-current="true">Help</a>
    <a class="nav" href="https://huunhan2261.github.io/archiloom/">ArchiLoom</a>
    <a class="btn" href="https://github.com/huunhan2261/sheetcanvas/releases/latest">Download</a>
  </div>
  <nav class="wrap menu" aria-label="Help topics">
${chapters.map(c => `    <a href="${c.file}"${c === current ? ' aria-current="page"' : ''}>${esc(c.menu)}</a>`).join('\n')}
  </nav>
  <div class="wrap search" role="search">
    <input id="q" type="search" placeholder="Search Help" aria-label="Search Help" autocomplete="off">
    <div id="results" aria-live="polite" hidden></div>
  </div>
</header>
<main id="main" class="wrap">
${main}
</main>
<footer><div class="wrap">
  <img src="../assets/logo.png" alt="ArchiLoom">
  <a href="./">Help</a>
  <a href="https://github.com/huunhan2261/sheetcanvas/issues">Report a problem</a>
  <a href="https://github.com/huunhan2261/sheetcanvas">GitHub</a>
  <a href="https://buymeacoffee.com/huunhan2261">Buy me a coffee</a>
</div></footer>
<script src="search-index.js"></script>
<script src="search.js"></script>
</body>
</html>
`;

fs.mkdirSync(out, { recursive: true });
for (const f of fs.readdirSync(out)) if (f.endsWith('.html')) fs.unlinkSync(path.join(out, f));   // a renamed chapter leaves no old page

fs.writeFileSync(path.join(out, 'index.html'), page('Sheet Canvas Help', 'How to use Sheet Canvas: canvas, markups, compare, revision clouds, Revit, PDF pages and shortcuts.', null,
`<h1>Welcome to Sheet Canvas Help</h1>
<p class="lead">Find a topic with the search bar, the menu, or the lists below. New here? Start with <a href="${links.get('Project or Quick view')}">Project or Quick view</a>.</p>
<div class="boxes">
${chapters.map(c => `<section>
  <h2><a href="${c.file}">${esc(c.name)}</a></h2>
  <ul>
${c.arts.map(a => `    <li><a href="${c.file}#${a.id}">${esc(a.t)}</a></li>`).join('\n')}
  </ul>
</section>`).join('\n')}
</div>`));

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
${html(a.body)}${CLIPS[a.t] ? `
<video src="../videos/${CLIPS[a.t]}.mp4" poster="../videos/${CLIPS[a.t]}.jpg" muted playsinline controls preload="none" aria-label="${esc(a.t)}, screen recording"></video>` : ''}
</article>`).join('\n')}
<nav class="next" aria-label="Previous and next topic">${prev ? `<a href="${prev.file}">← ${esc(prev.name)}</a>` : '<span></span>'}${next ? `<a href="${next.file}">${esc(next.name)} →</a>` : ''}</nav>
</div>
</div>`));
});

const plain = s => s.replace(/^[|\s-]+$/gm, '').replace(/\*|^\s*(\d+\.|-) /gm, '').replace(/\|/g, ' ').replace(/\s+/g, ' ').trim();
fs.writeFileSync(path.join(out, 'search-index.js'), 'window.HELP_INDEX = ' + JSON.stringify(
  chapters.flatMap(c => c.arts.map(a => ({ t: a.t, c: c.name, u: c.file + '#' + a.id, x: plain(a.body) }))), null, 0).replace(/\},\{/g, '},\n{') + ';\n');
console.log(`${chapters.length} topics, ${links.size} articles`);
