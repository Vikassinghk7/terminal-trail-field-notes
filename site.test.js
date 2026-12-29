const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { createServer } = require('./server');
const { build } = require('./build');
test('Node server serves assets and rejects missing or escaped paths', async t => {
  const server = createServer(); await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => server.close(resolve)));
  const base = 'http://127.0.0.1:' + server.address().port;
  const response = await fetch(base); assert.equal(response.status, 200); assert.match(await response.text(), /A small command/);
  assert.match((await fetch(base + '/style.css')).headers.get('content-type'), /text\/css/);
  assert.equal((await fetch(base + '/missing')).status, 404);
  assert.equal((await fetch(base + '/%2e%2e%2fpackage.json')).status, 403);
});
test('Pages build contains matching assets with repository-relative URLs', async () => {
  await build();
  for (const filename of ['index.html', 'style.css', 'app.js', 'icon.svg']) assert.deepEqual(await fs.readFile(path.join(__dirname, 'public', filename)), await fs.readFile(path.join(__dirname, 'docs', filename)));
  const html = await fs.readFile(path.join(__dirname, 'docs/index.html'), 'utf8');
  assert.match(html, /href="\.\/style.css"/); assert.match(html, /src="\.\/app.js"/);
  assert.equal((html.match(/role="tab"/g) || []).length, 6);
  await fs.access(path.join(__dirname, 'docs/.nojekyll'));
});
