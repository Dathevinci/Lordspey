const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const wwwDir = path.join(rootDir, 'www');

if (fs.existsSync(wwwDir)) {
  fs.rmSync(wwwDir, { recursive: true, force: true });
}
fs.mkdirSync(wwwDir, { recursive: true });

fs.copyFileSync(path.join(rootDir, 'index.html'), path.join(wwwDir, 'index.html'));
fs.cpSync(path.join(rootDir, 'css'), path.join(wwwDir, 'css'), { recursive: true, force: true });
fs.cpSync(path.join(rootDir, 'js'), path.join(wwwDir, 'js'), { recursive: true, force: true });
if (fs.existsSync(path.join(rootDir, 'assets'))) {
  fs.cpSync(path.join(rootDir, 'assets'), path.join(wwwDir, 'assets'), { recursive: true, force: true });
}

const expectedAssets = [
  'index.html',
  'css/style.css',
  'css/mobile-pc-polish.css',
  'css/obsidian-graph.css',
  'css/map-creator-pro.css',
  'js/storage.js',
  'js/markdown.js',
  'js/app.js',
  'js/obsidian-graph.js',
  'js/map-creator-pro.js',
  'js/author-polish.js'
];

const missing = expectedAssets.filter(rel => !fs.existsSync(path.join(wwwDir, rel)));
if (missing.length > 0) {
  console.warn(`⚠ Note: Some optional/pending bundle assets were not present in root yet: ${missing.join(', ')}`);
} else {
  console.log(`✓ Verified all ${expectedAssets.length} core & pro web assets synchronized into www/.`);
}

console.log('✓ Successfully prepared www directory for mobile web assets.');
