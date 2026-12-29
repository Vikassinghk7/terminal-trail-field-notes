const fs = require('node:fs/promises');
const path = require('node:path');
async function build() {
  const output = path.join(__dirname, 'docs');
  await fs.mkdir(output, { recursive: true });
  for (const filename of ['index.html', 'style.css', 'app.js', 'icon.svg']) {
    await fs.copyFile(path.join(__dirname, 'public', filename), path.join(output, filename));
  }
  await fs.writeFile(path.join(output, '.nojekyll'), '');
  console.log('Built docs/ for GitHub Pages. No runtime dependencies.');
}
if (require.main === module) build().catch(error => { console.error(error); process.exitCode = 1; });
module.exports = { build };
