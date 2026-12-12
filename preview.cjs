const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const files = {
  '/': ['index.html', 'text/html'],
  '/index.html': ['index.html', 'text/html'],
  '/styles.css': ['styles.css', 'text/css'],
  '/planner.js': ['planner.js', 'text/javascript'],
  '/assets/department-logo.png': ['assets/department-logo.png', 'image/png'],
  '/assets/department-logo-small.png': ['assets/department-logo-small.png', 'image/png'],
  '/share.jpg': ['share.jpg', 'image/jpeg']
};
http.createServer((req, res) => {
  const file = files[new URL(req.url, 'http://localhost').pathname];
  if (!file) { res.writeHead(404); res.end('Not found'); return; }
  fs.readFile(path.join(__dirname, file[0]), (error, data) => {
    if (error) { res.writeHead(500); res.end('Unable to read preview file'); return; }
    res.writeHead(200, { 'Content-Type': file[1] + '; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(data);
  });
}).listen(4173, '127.0.0.1', () => console.log('Mission March preview: http://127.0.0.1:4173'));
