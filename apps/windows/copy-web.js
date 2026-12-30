// Copies the static web app into dist/ so Tauri bundles only the app files.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', '..', 'web');
const out = path.join(__dirname, '..', '..', 'dist');

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const file of ['index.html', 'styles.css', 'app.js', 'scenery.js', 'buddy.js', 'sw.js', 'manifest.json', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png']) {
  fs.copyFileSync(path.join(root, file), path.join(out, file));
}
