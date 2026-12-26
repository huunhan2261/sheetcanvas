// Shows docs/ at http://localhost:8321 (the 3D scene needs a server, not a double-click on index.html).  Run: node preview.cjs
const http = require('http'), fs = require('fs'), path = require('path'), root = path.join(__dirname, 'docs');
const TYPES = { html: 'text/html', css: 'text/css', js: 'text/javascript', webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png', mp4: 'video/mp4', woff2: 'font/woff2' };
http.createServer((q, r) => {
  let f = path.join(root, decodeURIComponent(q.url.split('?')[0]));
  if (f !== root && !f.startsWith(root + path.sep)) return r.writeHead(403).end();
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) return r.writeHead(404).end('Not found');
  const size = fs.statSync(f).size, m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || ''), a = m ? +m[1] : 0, b = m && m[2] ? Math.min(+m[2], size - 1) : size - 1;
  r.writeHead(m ? 206 : 200, { 'Content-Type': TYPES[f.split('.').pop()] || 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Content-Length': b - a + 1, 'Cache-Control': 'no-store', ...(m && { 'Content-Range': `bytes ${a}-${b}/${size}` }) });
  fs.createReadStream(f, { start: a, end: b }).on('error', () => r.destroy()).pipe(r);
}).listen(8321, '127.0.0.1', () => console.log('http://localhost:8321'));
