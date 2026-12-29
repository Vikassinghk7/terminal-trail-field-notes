const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');
const root = path.join(__dirname, 'public');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml' };
function createServer() {
  return http.createServer(async (req, res) => {
    try {
      const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      const target = path.resolve(root, '.' + (urlPath === '/' ? '/index.html' : urlPath));
      if (!target.startsWith(root + path.sep)) { res.writeHead(403); return res.end('Forbidden'); }
      const body = await fs.readFile(target);
      res.writeHead(200, { 'Content-Type': types[path.extname(target)] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff' });
      res.end(body);
    } catch { res.writeHead(404); res.end('Not found'); }
  });
}
if (require.main === module) createServer().listen(process.env.PORT || 3002, '127.0.0.1', () => console.log('Field Notes → http://localhost:' + (process.env.PORT || 3002)));
module.exports = { createServer };
