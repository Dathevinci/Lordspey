const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const docsDir = path.join(rootDir, 'docs');
const docsAppDir = path.join(docsDir, 'app');
const docsAssetsDir = path.join(docsDir, 'assets');

// 1. Ensure directories exist
fs.mkdirSync(docsDir, { recursive: true });
fs.mkdirSync(docsAppDir, { recursive: true });
fs.mkdirSync(docsAssetsDir, { recursive: true });

// Clean stale css/js directories in docs/app before syncing
['css', 'js'].forEach(sub => {
  const target = path.join(docsAppDir, sub);
  if (fs.existsSync(target)) {
    fs.rmSync(target, { recursive: true, force: true });
  }
});

// 2. Synchronize full Lord Spey web application to docs/app
fs.copyFileSync(path.join(rootDir, 'index.html'), path.join(docsAppDir, 'index.html'));

// Copy CSS, JS, and Assets to docs/app
fs.cpSync(path.join(rootDir, 'css'), path.join(docsAppDir, 'css'), { recursive: true, force: true });
fs.cpSync(path.join(rootDir, 'js'), path.join(docsAppDir, 'js'), { recursive: true, force: true });
if (fs.existsSync(path.join(rootDir, 'assets'))) {
  fs.cpSync(path.join(rootDir, 'assets'), path.join(docsAppDir, 'assets'), { recursive: true, force: true });
}

// 3. Copy shared brand assets to docs/assets for the landing page
if (fs.existsSync(path.join(rootDir, 'assets'))) {
  fs.cpSync(path.join(rootDir, 'assets'), docsAssetsDir, { recursive: true, force: true });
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

const missing = expectedAssets.filter(rel => !fs.existsSync(path.join(docsAppDir, rel)));
if (missing.length > 0) {
  console.warn(`⚠ Note: Some optional/pending bundle assets were not present in root yet: ${missing.join(', ')}`);
} else {
  console.log(`✓ Verified all ${expectedAssets.length} core & pro web assets synchronized into docs/app/.`);
}

console.log('✓ Successfully synchronized GitHub Pages website and web application in docs/');
