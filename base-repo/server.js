const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 4200;
const DIST = path.join(__dirname, 'dist', 'base-repo');
const INDEX = path.join(DIST, 'index.html');

const MIME = {
  '.html': 'text/html',
  '.js':   'application/javascript',
  '.mjs':  'application/javascript',
  '.css':  'text/css',
  '.json': 'application/json',
  '.ico':  'image/x-icon',
  '.png':  'image/png',
  '.svg':  'image/svg+xml',
  '.woff': 'font/woff',
  '.woff2':'font/woff2',
  '.ttf':  'font/ttf',
};

http.createServer((req, res) => {
  const url  = req.url.split('?')[0];
  const file = path.join(DIST, url);

  fs.readFile(file, (err, data) => {
    if (err) {
      // SPA fallback — let Angular router handle it
      fs.readFile(INDEX, (e, html) => {
        if (e) { res.writeHead(404); res.end('Not found'); return; }
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(html);
      });
      return;
    }
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    res.end(data);
  });

}).listen(PORT, () => console.log(`Running at http://localhost:${PORT}`));
