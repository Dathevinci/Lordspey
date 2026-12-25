const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('=== RUNNING LORD SPEY OBSIDIAN GRAPH PRO & CODEX WEB TEST SUITE ===\n');

const ROOT = path.join(__dirname, '..');

// ── 0. Static Asset & CSS Verification ──
console.log('--- 0. Static Assets, Responsive & Multi-Theme CSS Verification ---');
const cssPath = path.join(ROOT, 'css', 'obsidian-graph.css');
const jsPath = path.join(ROOT, 'js', 'obsidian-graph.js');
assert(fs.existsSync(cssPath), 'css/obsidian-graph.css must exist');
assert(fs.existsSync(jsPath), 'js/obsidian-graph.js must exist');

const cssContent = fs.readFileSync(cssPath, 'utf8');
assert(cssContent.includes('[data-theme="light"]'), 'CSS must support light theme');
assert(cssContent.includes('[data-theme="sepia"]'), 'CSS must support sepia theme');
assert(cssContent.includes('[data-theme="dark"]'), 'CSS must support dark theme');
assert(cssContent.includes('@media (max-width: 768px)'), 'CSS must include mobile breakpoint <= 768px');
assert(cssContent.includes('min-height: 44px'), 'CSS must enforce 44px touch targets on mobile');
assert(cssContent.includes('.og-drawer'), 'CSS must style collapsible Obsidian settings drawer');
assert(cssContent.includes('.og-inspector-card'), 'CSS must style floating Node Inspector card');
assert(cssContent.includes('.codex-web-controls'), 'CSS must style Codex Web zoom/fit controls');
console.log('✓ css/obsidian-graph.css verified for Dark/Light/Sepia themes, PC & Mobile ergonomics');

// ── 1. Headless Node Safety Test (No DOM/window) ──
console.log('\n--- 1. Headless Node Safety Verification ---');
const headlessModule = require('../js/obsidian-graph.js');
assert(headlessModule && typeof headlessModule.refresh === 'function', 'Module must export ObsidianGraphPro safely in headless Node');
assert.strictEqual(typeof headlessModule.setOptions, 'function');
assert.strictEqual(typeof headlessModule.getOptions, 'function');
assert.strictEqual(typeof headlessModule.focusNode, 'function');
assert.strictEqual(typeof headlessModule.fitToView, 'function');
assert.strictEqual(typeof headlessModule.setLocalDepth, 'function');
assert.strictEqual(typeof headlessModule.getStats, 'function');
assert.strictEqual(headlessModule.classifyRelationship('Nemesis of').category, 'rival');
assert.strictEqual(headlessModule.classifyRelationship('Pursues').category, 'rival');
assert.strictEqual(headlessModule.classifyRelationship('Mentor to').category, 'mentor');
assert.strictEqual(headlessModule.classifyRelationship('Advises').category, 'mentor');
assert.strictEqual(headlessModule.classifyRelationship('Allied with').category, 'ally');
assert.strictEqual(headlessModule.classifyRelationship('Blood Kin').category, 'kin');
assert.strictEqual(headlessModule.classifyRelationship('Beloved Partner').category, 'romantic');
assert.strictEqual(headlessModule.classifyRelationship('Acquaintance').category, 'neutral');
console.log('✓ Headless Node import & Codex relationship classifier verified (all 6 archetypes)');

// ── 2. Full Mock Browser + app.js + obsidian-graph.js Integration Setup ──
const mockLocalStorage = {};
global.localStorage = {
  getItem: k => (k in mockLocalStorage ? mockLocalStorage[k] : null),
  setItem: (k, v) => { mockLocalStorage[k] = String(v); },
  removeItem: k => { delete mockLocalStorage[k]; },
  clear: () => { for (const k of Object.keys(mockLocalStorage)) delete mockLocalStorage[k]; }
};

const storageCode = fs.readFileSync(path.join(ROOT, 'js', 'storage.js'), 'utf8');
const Storage = eval(`(function() { ${storageCode}; return Storage; })()`);
global.Storage = Storage;

const Markdown = require('../js/markdown.js');
global.Markdown = Markdown;

const elementsMap = {};
let graphParentRect = { width: 1200, height: 780 };
let codexParentRect = { width: 1180, height: 740 };

function createMockElement(id = '', tag = 'div') {
  const classes = new Set();
  const listeners = {};
  const dataset = {};
  const attributes = {};
  const children = [];
  const el = {
    id,
    tagName: tag.toUpperCase(),
    classes,
    classList: {
      add: (...c) => c.forEach(x => classes.add(x)),
      remove: (...c) => c.forEach(x => classes.delete(x)),
      contains: c => classes.has(c),
      toggle: (c, force) => {
        if (force === undefined) {
          if (classes.has(c)) classes.delete(c); else classes.add(c);
        } else if (force) classes.add(c); else classes.delete(c);
        return classes.has(c);
      }
    },
    dataset,
    attributes,
    setAttribute: function(k, v) {
      attributes[k] = String(v);
      if (k === 'id') {
        this.id = String(v);
        elementsMap[this.id] = this;
      }
      if (k === 'class') {
        classes.clear();
        String(v).split(/\s+/).filter(Boolean).forEach(c => classes.add(c));
      }
    },
    getAttribute: function(k) { return k in attributes ? attributes[k] : null; },
    removeAttribute: function(k) { delete attributes[k]; },
    style: {},
    get className() { return Array.from(classes).join(' '); },
    set className(v) {
      classes.clear();
      String(v || '').split(/\s+/).filter(Boolean).forEach(c => classes.add(c));
    },
    value: '',
    checked: false,
    textContent: '',
    _innerHTML: '',
    get innerHTML() { return this._innerHTML; },
    set innerHTML(val) {
      this._innerHTML = String(val);
      // Extract injected elements (id + class) so getElementById reflects real DOM classes
      const tagRe = /<[a-zA-Z0-9-]+\s+[^>]*id="([^"]+)"[^>]*>/g;
      let m;
      while ((m = tagRe.exec(this._innerHTML)) !== null) {
        const fullTag = m[0];
        const cid = m[1];
        if (!elementsMap[cid]) {
          elementsMap[cid] = createMockElement(cid);
        }
        const clsMatch = fullTag.match(/class="([^"]*)"/);
        if (clsMatch) {
          elementsMap[cid].setAttribute('class', clsMatch[1]);
        }
      }
    },
    children,
    parentElement: {
      getBoundingClientRect: () => (id === 'codex-web-canvas' ? codexParentRect : graphParentRect)
    },
    getBoundingClientRect: () => {
      const r = id === 'codex-web-canvas' ? codexParentRect : graphParentRect;
      return { left: 0, top: 0, width: r.width, height: r.height };
    },
    addEventListener: (ev, fn) => {
      if (!listeners[ev]) listeners[ev] = [];
      listeners[ev].push(fn);
    },
    removeEventListener: (ev, fn) => {
      if (listeners[ev]) listeners[ev] = listeners[ev].filter(f => f !== fn);
    },
    dispatchEvent: function(ev, payload = {}) {
      if (listeners[ev]) listeners[ev].forEach(fn => fn(payload));
      if (typeof this['on' + ev] === 'function') this['on' + ev](payload);
    },
    focus: () => {},
    select: () => {},
    remove: () => {},
    appendChild: function(child) {
      children.push(child);
      child.parentElement = this;
      if (child.id) elementsMap[child.id] = child;
      return child;
    },
    querySelector: (sel) => {
      if (sel && sel.startsWith('#')) return elementsMap[sel.slice(1)] || null;
      return null;
    },
    querySelectorAll: () => [],
    closest: () => null,
  };
  return el;
}

const drawStats = {
  graph: { clearRect: 0, fillRect: 0, arc: 0, stroke: 0, fillText: 0, strokeText: 0, quadraticCurveTo: 0, scaleArgs: [] },
  codex: { clearRect: 0, fillRect: 0, arc: 0, stroke: 0, fillText: 0, strokeText: 0, quadraticCurveTo: 0, scaleArgs: [] },
};

function makeTrackedContext(bucket) {
  return {
    save: () => {},
    restore: () => {},
    setTransform: () => {},
    clearRect: () => { bucket.clearRect++; },
    fillRect: () => { bucket.fillRect++; },
    scale: (x, y) => { bucket.scaleArgs.push([x, y]); },
    translate: () => {},
    rotate: () => {},
    beginPath: () => {},
    closePath: () => {},
    moveTo: () => {},
    lineTo: () => {},
    arc: () => { bucket.arc++; },
    arcTo: () => {},
    ellipse: () => {},
    clip: () => {},
    drawImage: () => {},
    quadraticCurveTo: () => { bucket.quadraticCurveTo++; },
    fill: () => {},
    stroke: () => { bucket.stroke++; },
    setLineDash: () => {},
    createRadialGradient: () => ({ addColorStop: () => {} }),
    createLinearGradient: () => ({ addColorStop: () => {} }),
    measureText: (txt) => ({ width: String(txt || '').length * 6.5 }),
    fillText: () => { bucket.fillText++; },
    strokeText: () => { bucket.strokeText++; },
    roundRect: () => {},
  };
}

const mockGraphCanvas = createMockElement('graph-canvas', 'canvas');
mockGraphCanvas.width = 1200;
mockGraphCanvas.height = 780;
mockGraphCanvas.getContext = () => makeTrackedContext(drawStats.graph);

const mockCodexCanvas = createMockElement('codex-web-canvas', 'canvas');
mockCodexCanvas.width = 1180;
mockCodexCanvas.height = 740;
mockCodexCanvas.getContext = () => makeTrackedContext(drawStats.codex);

const baseIds = [
  'main-menu', 'menu-recent-section', 'menu-recent-grid', 'editor-area',
  'sidebar', 'sidebar-backdrop', 'sidebar-toggle', 'sidebar-expand',
  'btn-quick-switcher', 'btn-back-menu', 'btn-zen-mode', 'btn-preview',
  'btn-split', 'btn-save-as', 'btn-export', 'btn-new-doc', 'btn-delete',
  'btn-word-goal', 'btn-outline', 'outline-drawer', 'outline-list',
  'btn-close-outline', 'note-title', 'note-tags', 'note-category',
  'note-body', 'note-preview', 'editor-wrapper', 'save-status', 'stat-words',
  'stat-chars', 'stat-read-time', 'search-notes', 'search-clear', 'backlinks-list',
  'modal-overlay', 'new-note-modal', 'modal-note-title', 'modal-note-category',
  'btn-cancel-modal', 'btn-create-modal', 'delete-overlay', 'btn-cancel-delete',
  'btn-confirm-delete', 'goal-modal', 'input-word-goal', 'input-sprint-time',
  'btn-cancel-goal', 'btn-start-sprint', 'sprint-banner', 'sprint-progress',
  'sprint-words', 'sprint-timer', 'btn-cancel-sprint-banner', 'switcher-modal',
  'switcher-input', 'switcher-results', 'toast-container',
  'btn-graph-view', 'graph-modal', 'graph-wrapper', 'btn-close-graph',
  'graph-node-count', 'graph-edge-count', 'galaxy-empty-prompt',
  'galaxy-btn-create-first', 'galaxy-btn-load-demo', 'graph-location-hud',
  'hud-category-dot', 'hud-category-name', 'hud-sub-branch', 'hud-node-title',
  'hud-connections-count', 'hud-action-hint', 'list-chapter', 'list-lore',
  'list-world', 'list-draft', 'menu-btn-chapter', 'menu-btn-lore',
  'menu-btn-world', 'menu-btn-draft', 'menu-btn-tutorial', 'menu-btn-graph',
  'menu-btn-switcher', 'menu-btn-sample', 'btn-tutorial-sidebar', 'tutorial-overlay',
  'btn-tutorial-prev', 'btn-tutorial-next', 'btn-tutorial-skip', 'tutorial-dots',
  'tutorial-card', 'logo-home',
  'btn-codex-view', 'codex-modal', 'btn-close-codex', 'codex-character-count',
  'codex-rel-count', 'codex-search', 'btn-codex-mode-cards', 'btn-codex-mode-web',
  'codex-cards-view', 'codex-web-view', 'codex-web-canvas-wrap', 'codex-grid',
  'codex-char-preview', 'codex-empty-prompt', 'inspector-archetype-badge',
  'inspector-name', 'inspector-faction', 'inspector-bio', 'inspector-rels-list',
  'btn-inspector-close', 'btn-inspector-open-note', 'btn-inspector-delete-char',
  'btn-inspector-dossier'
];
baseIds.forEach(id => { elementsMap[id] = createMockElement(id); });
elementsMap['graph-canvas'] = mockGraphCanvas;
elementsMap['codex-web-canvas'] = mockCodexCanvas;
elementsMap['graph-modal'].classList.add('hidden');
elementsMap['codex-modal'].classList.add('hidden');
elementsMap['codex-web-view'].classList.add('hidden');
elementsMap['codex-char-preview'].classList.add('hidden');

const docRoot = createMockElement('html', 'html');
docRoot.setAttribute('data-theme', 'dark');
const docBody = createMockElement('body', 'body');
docBody.setAttribute('data-theme', 'dark');

const filterPills = ['all', 'chapter', 'lore', 'world', 'draft'].map(f => {
  const el = createMockElement('', 'button');
  el.dataset.filter = f;
  if (f === 'all') el.classList.add('active');
  return el;
});

const dynamicInjectedPrefixes = ['og-', 'codex-web-controls', 'codex-zoom-', 'codex-layout-'];
function isDynamicInjectedId(id) {
  return dynamicInjectedPrefixes.some(p => id && id.startsWith(p));
}

global.document = {
  readyState: 'complete',
  documentElement: docRoot,
  body: docBody,
  getElementById: (id) => {
    if (elementsMap[id]) return elementsMap[id];
    if (isDynamicInjectedId(id)) return null;
    elementsMap[id] = createMockElement(id);
    return elementsMap[id];
  },
  querySelector: (sel) => {
    if (sel && sel.startsWith('#')) {
      const id = sel.slice(1);
      if (elementsMap[id]) return elementsMap[id];
      if (isDynamicInjectedId(id)) return null;
      elementsMap[id] = createMockElement(id);
      return elementsMap[id];
    }
    return createMockElement();
  },
  querySelectorAll: (sel) => {
    if (sel === '.filter-pill') return filterPills;
    return [];
  },
  createElement: (tag) => createMockElement('', tag),
  addEventListener: () => {},
};

const windowListeners = {};
// Simulate real browser native DOM Web Storage constructor on window.Storage (regression guard for browser lexical `const Storage`)
function NativeBrowserWebStorage() {}
global.window = {
  Storage: NativeBrowserWebStorage,
  Markdown,
  devicePixelRatio: 2,
  addEventListener: (ev, fn) => {
    if (!windowListeners[ev]) windowListeners[ev] = [];
    windowListeners[ev].push(fn);
  },
  removeEventListener: (ev, fn) => {
    if (windowListeners[ev]) windowListeners[ev] = windowListeners[ev].filter(f => f !== fn);
  },
  dispatchEvent: (ev, payload) => {
    const type = typeof ev === 'string' ? ev : ev.type;
    if (windowListeners[type]) windowListeners[type].forEach(fn => fn(payload || ev));
  },
  getComputedStyle: () => ({ getPropertyValue: () => '' }),
  requestAnimationFrame: (cb) => setTimeout(cb, 16),
  cancelAnimationFrame: (id) => clearTimeout(id),
};
global.requestAnimationFrame = global.window.requestAnimationFrame;
global.cancelAnimationFrame = global.window.cancelAnimationFrame;

// Evaluate app.js first, then obsidian-graph.js (exact browser load order!)
const appCode = fs.readFileSync(path.join(ROOT, 'js', 'app.js'), 'utf8');
eval(`(function() {\n${appCode}\n})()`);

const ogCode = fs.readFileSync(jsPath, 'utf8');
eval(`(function() {\n${ogCode}\n})()`);

const OGP = global.window.ObsidianGraphPro;
assert(OGP && OGP.active === true, 'window.ObsidianGraphPro must initialize cleanly after app.js');
console.log('✓ Integrated app.js + obsidian-graph.js loaded cleanly at 2x HiDPI');

// ── Test 2: Empty Vault Safety ──
console.log('\n--- 2. Empty Vault & UI Injection Verification ---');
global.window.openGraphView();
assert(!elementsMap['graph-modal'].classList.contains('hidden'), 'Graph modal should open');
assert(!elementsMap['galaxy-empty-prompt'].classList.contains('hidden'), 'Empty prompt visible with 0 notes');
assert.strictEqual(OGP.getStats().totalNotes, 0, 'Empty vault reports 0 notes');

// Verify clean UI injection & collapsed-by-default drawer
assert(elementsMap['og-top-left-bar'], 'Top-left Local/Global pill must be injected');
assert(elementsMap['og-controls-toggle'], 'Collapsible Display & Forces trigger must be injected');
assert(elementsMap['og-drawer'], 'Display & Forces drawer must be injected');
assert(elementsMap['og-drawer'].classList.contains('hidden'), 'Drawer MUST be collapsed by default (zero clutter!)');
assert(elementsMap['og-inspector-card'].classList.contains('hidden'), 'Inspector card MUST start hidden');
assert(elementsMap['og-zoom-controls'], 'Zoom/Fit pill must be injected');
console.log('✓ Empty vault safe & collapsible Obsidian UI injected (drawer collapsed by default)');

// ── Test 3: Starter Vault HiDPI Rendering, Degree Sizing & Stats ──
console.log('\n--- 3. Starter Vault HiDPI Rendering & Node Enrichment ---');
Storage.loadStarterVault();
OGP.refresh();
OGP.onGraphOpen();

const stats = OGP.getStats();
assert.strictEqual(stats.totalNotes, 9, `Expected 9 starter notes, got ${stats.totalNotes}`);
assert.strictEqual(stats.manualEntities, 3, `Expected 3 starter manual entities, got ${stats.manualEntities}`);
assert(stats.wikiEdges > 10, `Expected rich wiki-link graph (>10 directed edges), got ${stats.wikiEdges}`);
assert(stats.manualEdges >= 2, `Expected >=2 custom entity links, got ${stats.manualEdges}`);
assert.strictEqual(mockGraphCanvas.width, 1200 * 2, 'Graph canvas buffer must scale by devicePixelRatio (2x)');
assert.strictEqual(mockGraphCanvas.height, 780 * 2, 'Graph canvas height must scale by devicePixelRatio (2x)');
assert(drawStats.graph.arc > 20, 'HiDPI canvas must draw crisp vector nodes');
assert(drawStats.graph.strokeText > 0 && drawStats.graph.fillText > 0, 'Canvas must render clean haloed labels');
console.log(`✓ Starter vault rendered at 2x HiDPI (${stats.visibleNodes} visible nodes, ${stats.wikiEdges} directed wiki-links, ${stats.manualEntities} entities)`);

// ── Test 4: Obsidian Neighbor Focus (1-hop vs 2-hop) & Inspector Card ──
console.log('\n--- 4. Obsidian Neighbor Focus (1-hop vs 2-hop) & Floating Inspector ---');
const visible = OGP.getVisibleGraph();
const sampleNote = visible.nodes.find(n => n.kind === 'note' && n.degree >= 2);
assert(sampleNote, 'Must find a connected note node');
assert(sampleNote.outLinks.size > 0 || sampleNote.inLinks.size > 0, 'Connected note must track outgoing/incoming links');
assert(sampleNote.excerpt && sampleNote.excerpt.length > 10, 'Note must have plain-text excerpt for inspector');

const hop1 = OGP.computeNeighborhood(sampleNote.id, 1);
const hop2 = OGP.computeNeighborhood(sampleNote.id, 2);
assert(hop1.nodeIds.has(sampleNote.id), '1-hop neighborhood includes root');
assert(hop1.nodeIds.size >= 2, '1-hop neighborhood includes direct neighbors');
assert(hop2.nodeIds.size >= hop1.nodeIds.size, '2-hop neighborhood must be >= 1-hop neighborhood');

const focused = OGP.focusNode(sampleNote.id, { openInspector: true, center: true });
assert.strictEqual(focused.id, sampleNote.id, 'focusNode must return focused node');
assert(!elementsMap['og-inspector-card'].classList.contains('hidden'), 'Inspector card must open on node focus');
assert.strictEqual(elementsMap['og-ins-title'].textContent, sampleNote.title, 'Inspector title must match focused node');
assert(elementsMap['graph-modal'].classList.contains('og-inspector-open'), 'Modal gets og-inspector-open class to prevent legend/HUD overlap');

// Escape dismisses inspector first without closing graph modal!
assert.strictEqual(OGP.handleEscape(), true, 'handleEscape must intercept and close inspector card first');
assert(elementsMap['og-inspector-card'].classList.contains('hidden'), 'Inspector card hidden after Escape');
assert(!elementsMap['graph-modal'].classList.contains('hidden'), 'Graph modal remains open after dismissing inspector');
console.log(`✓ Neighbor BFS (1-hop=${hop1.nodeIds.size}, 2-hop=${hop2.nodeIds.size}), Inspector Card & Escape hierarchy verified`);

// ── Test 5: Local Graph vs Global Graph Toggle & Depth ──
console.log('\n--- 5. Local Graph vs Global Graph Toggle & Depth Persistence ---');
const globalCount = OGP.getVisibleGraph().nodes.length;
OGP.focusNode(sampleNote.id, { openInspector: false });
OGP.setLocalDepth(1);
OGP.setMode('local');
const local1Count = OGP.getVisibleGraph().nodes.length;
assert.strictEqual(OGP.getOptions().mode, 'local');
assert.strictEqual(OGP.getOptions().localDepth, 1);
assert(local1Count <= globalCount && local1Count >= 2, `Local 1-hop subgraph (${local1Count}) should isolate local neighborhood from global (${globalCount})`);

OGP.setLocalDepth(2);
const local2Count = OGP.getVisibleGraph().nodes.length;
assert.strictEqual(OGP.getOptions().localDepth, 2);
assert(local2Count >= local1Count, `Local 2-hop (${local2Count}) should be >= 1-hop (${local1Count})`);

// Verify localStorage persistence
const persisted = JSON.parse(global.localStorage.getItem('lordspey_obsidian_graph_opts_v1'));
assert.strictEqual(persisted.mode, 'local', 'Mode persisted to localStorage');
assert.strictEqual(persisted.localDepth, 2, 'localDepth persisted to localStorage');

OGP.setMode('global');
assert.strictEqual(OGP.getVisibleGraph().nodes.length, globalCount, 'Returning to global restores full node set');
console.log(`✓ Local Graph (1-hop=${local1Count}, 2-hop=${local2Count}) vs Global (${globalCount}) & persistence verified`);

// ── Test 6: Filters (Orphans, Tags, Hubs, Entities, Group Isolation) & Search ──
console.log('\n--- 6. Filters (Orphans, Tags, Hubs, Entities, Groups) & Search ---');
const orphanNote = Storage.createNote({
  title: 'Isolated Field Note',
  category: 'draft',
  tags: 'solitary, sketch',
  body: 'An unlinked solitary idea with #fieldnote.'
});
OGP.refresh();
assert(OGP.getStats().orphanCount >= 1, 'Orphan note must be detected');
assert(OGP.getVisibleGraph().nodes.some(n => n.id === orphanNote.id), 'Orphan visible when showOrphans=true');

OGP.setOptions({ showOrphans: false });
assert(!OGP.getVisibleGraph().nodes.some(n => n.id === orphanNote.id), 'Orphan hidden when showOrphans=false');
OGP.setOptions({ showOrphans: true });

// Tags toggle
assert(!OGP.getVisibleGraph().nodes.some(n => n.isTag), 'Tags hidden by default (clutter-free)');
OGP.setOptions({ showTags: true });
assert(OGP.getVisibleGraph().nodes.some(n => n.isTag && n.tagName === 'fieldnote'), 'Inline #fieldnote tag node must appear when showTags=true');
assert(OGP.getVisibleGraph().nodes.some(n => n.isTag && n.tagName === 'solitary'), 'Metadata tag #solitary must appear when showTags=true');
OGP.setOptions({ showTags: false });

// Hubs & Entities toggles
OGP.setOptions({ showHubs: false });
assert(!OGP.getVisibleGraph().nodes.some(n => n.isHub), 'Hubs hidden when showHubs=false');
OGP.setOptions({ showEntities: false });
assert(!OGP.getVisibleGraph().nodes.some(n => n.isManualEntity), 'Manual entities hidden when showEntities=false');
OGP.setOptions({ showHubs: true, showEntities: true });

// Group isolation
OGP.setOptions({ isolatedGroup: 'lore' });
const loreOnly = OGP.getVisibleGraph().nodes;
assert(loreOnly.length > 0 && loreOnly.every(n => n.category === 'lore'), 'Group isolation must restrict to lore category');
OGP.setOptions({ isolatedGroup: null });

// Search & Highlight
const matchesTitle = OGP.setSearch('Astrolabe');
assert(matchesTitle.some(n => n.title.includes('Astrolabe')), 'Title search must match The Star Astrolabe');
const matchesTag = OGP.setSearch('#act-1');
assert(matchesTag.length >= 2, '#tag search must match notes tagged act-1');
const matchesCat = OGP.setSearch('cat:world');
assert(matchesCat.every(n => n.category === 'world') && matchesCat.length >= 3, 'cat:world prefix must match world notes');
OGP.setSearch('');
console.log('✓ Orphan, Tag, Hub, Entity, Group Isolation & Smart Search (#tag, cat:) verified');

// ── Test 7: Live Physics Force Sliders, Clamping & Stability ──
console.log('\n--- 7. Live Physics Forces, Clamping & Numerical Stability ---');
const clamped = OGP.setOptions({
  centerForce: 99,
  repelForce: -5,
  linkForce: 0.75,
  linkDistance: 210,
  nodeSizeScale: 1.25,
  linkThickness: 1.4,
});
assert.strictEqual(clamped.centerForce, 1.0, 'centerForce clamped to <= 1.0');
assert.strictEqual(clamped.repelForce, 0.1, 'repelForce clamped to >= 0.1');
assert.strictEqual(clamped.linkDistance, 210, 'linkDistance applied cleanly');

OGP.reheat(1.0);
for (let i = 0; i < 40; i++) OGP.stepPhysics();
OGP.fitToView();
OGP.renderGalaxy();

for (const n of OGP.getVisibleGraph().nodes) {
  assert(Number.isFinite(n.x) && Number.isFinite(n.y), `Node ${n.id} coordinates must be finite`);
}
console.log('✓ 40 physics steps + force clamping + fitToView produced zero NaN/Infinity coordinates');

// ── Test 8: Multi-Theme Rendering (Dark, Light, Sepia) ──
console.log('\n--- 8. Multi-Theme Rendering (Dark, Light, Sepia) ---');
for (const theme of ['light', 'sepia', 'dark']) {
  docRoot.setAttribute('data-theme', theme);
  docBody.setAttribute('data-theme', theme);
  Storage.setBaseTheme(theme);
  global.window.dispatchEvent('lordspey:themechange', { theme });
  OGP.renderGalaxy();
  assert.strictEqual(OGP.getStats().theme, theme, `Graph theme must adapt cleanly to ${theme}`);
}
console.log('✓ Dark, Light, and Sepia themes rendered cleanly');

// ── Test 9: PC Wheel Zoom & Mobile 2-Finger Pinch-to-Zoom ──
console.log('\n--- 9. PC Wheel Zoom & Mobile Touch Pinch-to-Zoom ---');
const zoomBeforeWheel = OGP.getStats().zoom;
mockGraphCanvas.dispatchEvent('wheel', { deltaY: -120, clientX: 600, clientY: 390, preventDefault: () => {} });
for (let i = 0; i < 15; i++) OGP.stepPhysics();
assert(OGP.getStats().zoom > zoomBeforeWheel, 'Mouse wheel up must smoothly zoom in');

const zoomBeforePinch = OGP.getStats().zoom;
mockGraphCanvas.dispatchEvent('touchstart', {
  touches: [{ clientX: 400, clientY: 380 }, { clientX: 600, clientY: 380 }],
  preventDefault: () => {}
});
mockGraphCanvas.dispatchEvent('touchmove', {
  touches: [{ clientX: 300, clientY: 380 }, { clientX: 700, clientY: 380 }],
  preventDefault: () => {}
});
mockGraphCanvas.dispatchEvent('touchend', { touches: [] });
assert(OGP.getStats().zoom > zoomBeforePinch, '2-finger pinch spread must zoom in smoothly');
console.log(`✓ Wheel zoom & 2-finger mobile pinch-to-zoom verified (final zoom: ${OGP.getStats().zoom}x)`);

// ── Test 10: Character Codex Relationship Web HiDPI & Responsive Aspect Ratio ──
console.log('\n--- 10. Character Codex Relationship Web Upgrade (PC & Mobile HiDPI) ---');
const chars = Storage.getAllCharacters();
const rels = Storage.getAllRelationships();
assert(chars.length >= 4 && rels.length >= 4, 'Starter vault must provide characters & relationships');

// Desktop aspect ratio
codexParentRect = { width: 1180, height: 740 };
OGP.renderCodexWeb(chars, rels);
assert.strictEqual(mockCodexCanvas.width, 1180 * 2, 'Desktop Codex Web canvas must scale cleanly to 2x HiDPI');
assert.strictEqual(mockCodexCanvas.height, 740 * 2, 'Desktop Codex Web height must match container * DPR');
assert(elementsMap['codex-web-controls'], 'Codex Web zoom/fit/reset controls must be injected');
assert(drawStats.codex.quadraticCurveTo >= rels.length, 'Codex Web must draw curved relationship arcs');

// Mobile aspect ratio (390px phone — NO 1200x800 horizontal squishing!)
codexParentRect = { width: 370, height: 520 };
OGP.renderCodexWeb(chars, rels);
assert.strictEqual(mockCodexCanvas.width, 370 * 2, 'Mobile Codex Web buffer width must match mobile CSS width * DPR (zero oval distortion!)');
assert.strictEqual(mockCodexCanvas.height, 520 * 2, 'Mobile Codex Web buffer height must match mobile CSS height * DPR');

// Mobile touch pan & pinch on Codex Web
mockCodexCanvas.dispatchEvent('touchstart', { touches: [{ clientX: 180, clientY: 240 }], preventDefault: () => {} });
mockCodexCanvas.dispatchEvent('touchmove', { touches: [{ clientX: 210, clientY: 260 }], preventDefault: () => {} });
mockCodexCanvas.dispatchEvent('touchend', { touches: [] });
mockCodexCanvas.dispatchEvent('touchstart', {
  touches: [{ clientX: 120, clientY: 250 }, { clientX: 240, clientY: 250 }],
  preventDefault: () => {}
});
mockCodexCanvas.dispatchEvent('touchmove', {
  touches: [{ clientX: 80, clientY: 250 }, { clientX: 280, clientY: 250 }],
  preventDefault: () => {}
});
mockCodexCanvas.dispatchEvent('touchend', { touches: [] });
console.log(`✓ Codex Web rendered cleanly on Desktop (1180×740@2x) & Mobile (370×520@2x) with zero oval distortion`);

// ── Test 11: 50-Note Stress Test ──
console.log('\n--- 11. 50-Note Scale & Performance Stress Test ---');
Storage.clearAllNotes();
for (let i = 1; i <= 50; i++) {
  const prevTitle = i > 1 ? `[[Chronicle ${i - 1}]]` : '';
  Storage.createNote({
    title: `Chronicle ${i}`,
    category: ['chapter', 'lore', 'world', 'draft'][i % 4],
    tags: `arc-${(i % 5) + 1}, volume-1`,
    body: `Entry ${i} referencing ${prevTitle} and #constellation.`
  });
}
OGP.setOptions({ showTags: true, showHubs: true, mode: 'global' });
OGP.refresh();
for (let step = 0; step < 25; step++) OGP.stepPhysics();
OGP.fitToView();
OGP.renderGalaxy();
const stressStats = OGP.getStats();
assert.strictEqual(stressStats.totalNotes, 50, '50 notes loaded');
assert(stressStats.wikiEdges >= 45, `Expected >=45 wiki edges in chain, got ${stressStats.wikiEdges}`);
assert(stressStats.tagNodes >= 6, `Expected >=6 tag nodes, got ${stressStats.tagNodes}`);
for (const n of OGP.getVisibleGraph().nodes) {
  assert(Number.isFinite(n.x) && Number.isFinite(n.y), 'All 50+ stress nodes must have valid coordinates');
}
global.window.closeGraphView();
console.log(`✓ 50-note stress test passed (${stressStats.visibleNodes} nodes, ${stressStats.visibleEdges} edges, zero NaNs)`);

console.log('\n=== ALL OBSIDIAN GRAPH PRO & CODEX WEB TESTS PASSED (100%) ===\n');
process.exit(0);
