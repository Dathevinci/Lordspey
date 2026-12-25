/* ══════════════════════════════════════════════════════════════════════════════
   test_map_creator_pro.js — Lord Spey Map Creator Pro & Cartography Studio Suite
   Verifies:
   1. Deterministic PRNG & 2D Value Noise / fBm cartography math
   2. All 7 procedural templates + 5 cartography themes & live preview rendering
   3. Multi-realm isolation (labels, routes, overlays keyed strictly per mapId)
   4. Typography Label CRUD, Vector Route CRUD, Overlay Grid/Compass/Scale Bar
   5. Distance Measurement Ruler accuracy (2-point & multi-segment paths)
   6. Guided Map Creation Wizard, Mobile Tools Bottom Sheet & Escape hierarchy
   7. High-Res Composite PNG Export & app.js hook integration
   8. CSS structural integrity (balanced braces, Desktop + Mobile media queries)
   ══════════════════════════════════════════════════════════════════════════════ */

const assert = require('assert');
const fs = require('fs');
const path = require('path');

console.log('=== RUNNING LORD SPEY MAP CREATOR PRO TEST SUITE ===\n');

// ── 1. Setup Mock Browser & Storage Environment ──
const mockLocalStorage = {};
global.localStorage = {
  getItem: k => (k in mockLocalStorage ? mockLocalStorage[k] : null),
  setItem: (k, v) => { mockLocalStorage[k] = String(v); },
  removeItem: k => { delete mockLocalStorage[k]; },
  clear: () => { for (const k of Object.keys(mockLocalStorage)) delete mockLocalStorage[k]; }
};

const storageCode = fs.readFileSync(path.join(__dirname, '..', 'js/storage.js'), 'utf8');
const Storage = eval(`(function() { ${storageCode}; return Storage; })()`);
global.Storage = Storage;

function createMockElement(id = '', tag = 'div') {
  const classes = new Set();
  const listeners = {};
  const attrs = {};
  const dataset = {};
  const children = [];

  const el = {
    id,
    tagName: tag.toUpperCase(),
    get className() {
      return Array.from(classes).join(' ');
    },
    set className(val) {
      classes.clear();
      String(val || '').split(/\s+/).filter(Boolean).forEach(c => classes.add(c));
    },
    classList: {
      add: (...c) => c.forEach(x => classes.add(x)),
      remove: (...c) => c.forEach(x => classes.delete(x)),
      contains: (c) => classes.has(c),
      toggle: (c, force) => {
        if (force === undefined) {
          if (classes.has(c)) classes.delete(c); else classes.add(c);
        } else if (force) classes.add(c); else classes.delete(c);
      }
    },
    dataset,
    style: {
      width: '',
      height: '',
      display: '',
      left: '',
      top: '',
      transform: '',
      borderRadius: '',
      setProperty: () => {}
    },
    value: '',
    checked: false,
    disabled: false,
    textContent: '',
    innerHTML: '',
    children,
    parentNode: null,
    firstChild: null,
    width: 1600,
    height: 1000,
    focus: () => {},
    select: () => {},
    click: () => {
      el.dispatchEvent('click', { preventDefault: () => {}, stopPropagation: () => {}, target: el });
    },
    closest: (sel) => {
      if (!sel) return null;
      if (sel.startsWith('#') && el.id === sel.slice(1)) return el;
      if (sel.startsWith('.') && classes.has(sel.slice(1))) return el;
      return null;
    },
    contains: (node) => node === el || children.some(c => c && c.contains && c.contains(node)),
    setAttribute: (k, v) => {
      attrs[k] = String(v);
      if (k === 'class') {
        String(v).split(/\s+/).filter(Boolean).forEach(c => classes.add(c));
      }
      if (k === 'id') el.id = String(v);
    },
    getAttribute: (k) => (k in attrs ? attrs[k] : null),
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 1600, height: 1000 }),
    getContext: () => {
      if (!el._ctx) {
        el._ctx = {
          _calls: [],
          save: () => {},
          restore: () => {},
          clearRect: () => {},
          beginPath: () => {},
          moveTo: () => {},
          lineTo: () => {},
          arc: () => {},
          rect: () => {},
          ellipse: () => {},
          clip: () => {},
          closePath: () => {},
          fill: () => {},
          stroke: () => {},
          drawImage: () => {},
          fillRect: () => {},
          strokeRect: () => {},
          fillText: (txt) => { el._ctx._calls.push({ op: 'fillText', txt }); },
          strokeText: () => {},
          quadraticCurveTo: () => {},
          bezierCurveTo: () => {},
          setLineDash: () => {},
          translate: () => {},
          rotate: () => {},
          scale: () => {},
          createRadialGradient: () => ({ addColorStop: () => {} }),
          createImageData: (w, h) => ({ width: w, height: h, data: new Uint8ClampedArray(w * h * 4) }),
          getImageData: (x, y, w, h) => ({ width: w, height: h, data: new Uint8ClampedArray(w * h * 4) }),
          putImageData: () => {},
          measureText: (txt) => ({ width: (txt || '').length * 8 })
        };
      }
      return el._ctx;
    },
    toDataURL: (type) => `data:${type || 'image/png'};base64,mockprodata`,
    addEventListener: (ev, fn) => {
      if (!listeners[ev]) listeners[ev] = [];
      listeners[ev].push(fn);
    },
    removeEventListener: (ev, fn) => {
      if (listeners[ev]) listeners[ev] = listeners[ev].filter(f => f !== fn);
    },
    dispatchEvent: (ev, payload = {}) => {
      if (listeners[ev]) {
        listeners[ev].forEach(fn => fn(Object.assign({ preventDefault: () => {}, stopPropagation: () => {}, target: el }, payload)));
      }
    },
    appendChild: (child) => {
      if (child) {
        child.parentNode = el;
        children.push(child);
        if (child.id) elementsMap[child.id] = child;
        el.firstChild = children[0] || null;
      }
      return child;
    },
    insertBefore: (child, ref) => {
      if (child) {
        child.parentNode = el;
        const idx = children.indexOf(ref);
        if (idx === -1) children.push(child);
        else children.splice(idx, 0, child);
        if (child.id) elementsMap[child.id] = child;
        el.firstChild = children[0] || null;
      }
      return child;
    },
    removeChild: (child) => {
      const idx = children.indexOf(child);
      if (idx !== -1) children.splice(idx, 1);
      el.firstChild = children[0] || null;
      return child;
    },
    querySelector: (sel) => {
      if (sel.startsWith('#')) return elementsMap[sel.slice(1)] || null;
      if (sel.startsWith('.')) {
        const cls = sel.slice(1);
        return children.find(c => c.classList && c.classList.contains(cls)) || null;
      }
      return null;
    },
    querySelectorAll: () => []
  };
  return el;
}

const elementsMap = {};
const getEl = (id, tag = 'div') => {
  if (!elementsMap[id]) elementsMap[id] = createMockElement(id, tag);
  return elementsMap[id];
};

// Seed required map DOM nodes
const mapModal = getEl('map-modal');
const mapViewport = getEl('map-viewport');
const mapStage = getEl('map-stage');
const mapCanvas = getEl('map-canvas', 'canvas');
const mapPaintCanvas = getEl('map-paint-canvas', 'canvas');
const mapActionBtns = createMockElement('', 'div');
mapActionBtns.classList.add('map-action-btns');
const btnCloseMap = getEl('btn-close-map', 'button');
mapActionBtns.appendChild(btnCloseMap);
mapModal.appendChild(mapActionBtns);
mapModal.appendChild(mapViewport);
mapViewport.appendChild(mapStage);
mapStage.appendChild(mapCanvas);
mapStage.appendChild(mapPaintCanvas);
getEl('btn-map-paint-mode', 'button');
getEl('btn-map-drop-pin', 'button');
getEl('btn-map-quick-region', 'button');
getEl('btn-map-zoom-reset', 'button');
getEl('map-placement-hint');
getEl('map-region-placement-hint');
elementsMap['map-placement-hint'].classList.add('hidden');
elementsMap['map-region-placement-hint'].classList.add('hidden');

const windowListeners = {};
global.window = {
  addEventListener: (ev, fn) => {
    if (!windowListeners[ev]) windowListeners[ev] = [];
    windowListeners[ev].push(fn);
  },
  removeEventListener: (ev, fn) => {
    if (windowListeners[ev]) windowListeners[ev] = windowListeners[ev].filter(f => f !== fn);
  },
  dispatchEvent: (ev, payload) => {
    const name = typeof ev === 'string' ? ev : (ev && ev.type);
    if (windowListeners[name]) windowListeners[name].forEach(fn => fn(payload || ev));
  },
  setMapCanvasShape: (shape, w, h, frame) => {
    mapStage.dataset.shape = shape;
    mapStage.dataset.boundaryShape = frame || shape;
    mapCanvas.width = w || 1600;
    mapCanvas.height = h || 1000;
    mapPaintCanvas.width = w || 1600;
    mapPaintCanvas.height = h || 1000;
  },
  switchAtlasMap: (id) => {
    Storage.setActiveMapId(id);
  },
  updateAtlasNavigationUI: () => {},
  resetMapCamera: () => {},
  renderCompositeLayers: () => {},
  showLordSpeyToast: () => {}
};

global.document = {
  readyState: 'complete',
  body: createMockElement('body', 'body'),
  getElementById: (id) => elementsMap[id] || null,
  querySelector: (sel) => {
    if (sel.startsWith('#')) return elementsMap[sel.slice(1)] || null;
    return null;
  },
  querySelectorAll: () => [],
  createElement: (tag) => createMockElement('', tag),
  createElementNS: (ns, tag) => createMockElement('', tag),
  addEventListener: () => {}
};

// Load MapCreatorPro
const proCode = fs.readFileSync(path.join(__dirname, '..', 'js/map-creator-pro.js'), 'utf8');
eval(proCode);

const Pro = global.window.MapCreatorPro;
assert(Pro, 'window.MapCreatorPro must be exposed');
console.log('✓ js/map-creator-pro.js loaded & initialized cleanly in Node mock environment');

// ── 2. Deterministic Seeded PRNG & fBm Value Noise Tests ──
console.log('\n--- 1. Testing Deterministic Seeded PRNG & fBm Noise ---');

const rngA = Pro.createPRNG('Aethelgard-2026');
const rngB = Pro.createPRNG('Aethelgard-2026');
const rngC = Pro.createPRNG('Different-Seed');

const seqA = Array.from({ length: 10 }, () => rngA());
const seqB = Array.from({ length: 10 }, () => rngB());
const seqC = Array.from({ length: 10 }, () => rngC());

assert.deepStrictEqual(seqA, seqB, 'Identical seeds must produce bit-identical PRNG sequences');
assert.notDeepStrictEqual(seqA, seqC, 'Different seeds must produce distinct PRNG sequences');
seqA.forEach(v => assert(v >= 0 && v < 1, 'PRNG outputs must be in [0, 1)'));

const n1 = Pro.createNoise2D(777);
const n2 = Pro.createNoise2D(777);
for (let i = 0; i < 15; i++) {
  const x = i * 0.37;
  const y = i * 0.61;
  const f1 = n1.fbm(x, y, 5);
  const f2 = n2.fbm(x, y, 5);
  assert.strictEqual(f1, f2, '2D fBm must be deterministic for same seed');
  assert(f1 >= 0 && f1 <= 1, 'fBm output must be within [0, 1]');
  const r1 = n1.ridged(x, y, 4);
  assert(r1 >= 0 && r1 <= 1, 'ridged noise output must be within [0, 1]');
}
console.log('✓ Deterministic Mulberry32 PRNG, 2D fBm, and ridged noise verified');

// ── 3. Procedural Cartography Engine (All 7 Templates × Themes) ──
console.log('\n--- 2. Testing All 7 Procedural Map Templates & Themes ---');

const templates = Pro.getTemplates();
assert.strictEqual(templates.length, 7, 'Must expose all 7 templates');
const expectedTemplateIds = ['continent', 'archipelago', 'kingdoms', 'galaxy', 'starsystem', 'city', 'blank'];
expectedTemplateIds.forEach(id => {
  assert(templates.some(t => t.id === id), `Missing template: ${id}`);
});

const themes = ['standard-parchment', 'oceanic-azure', 'cosmic-void', 'nebula', 'obsidian-grid'];
expectedTemplateIds.forEach((tplId, idx) => {
  const theme = themes[idx % themes.length];
  const res = Pro.generateProceduralWorld({
    template: tplId,
    seed: `seed-${idx + 100}`,
    theme,
    density: 55,
    gridType: idx % 2 === 0 ? 'hex' : 'polar',
    showCompass: true,
    showScaleBar: true,
    title: `Test ${tplId}`
  });
  assert(res, `generateProceduralWorld must return result for ${tplId}`);
  assert.strictEqual(res.template, tplId);
  assert.strictEqual(res.theme, theme);
  assert(res.width >= 900 && res.height >= 900, 'Generated dimensions must be valid');
  assert(res.dataUrl && res.dataUrl.startsWith('data:image/'), 'Generated map must produce dataUrl');
  assert(Storage.getCustomMapImage(res.mapId), 'Generated map must persist image via Storage.saveCustomMapImage');
  if (tplId !== 'blank') {
    assert(res.labelsAdded >= 2, `Starter labels should be generated for ${tplId}`);
  }
});
console.log('✓ All 7 procedural templates (continent, archipelago, kingdoms, galaxy, starsystem, city, blank) verified');

// Verify createNewRealm generates isolated child Atlas realm
const newRealmRes = Pro.generateProceduralWorld({
  template: 'galaxy',
  seed: 9999,
  theme: 'nebula',
  title: 'Nebula Sector Nine',
  createNewRealm: true
});
assert.notStrictEqual(newRealmRes.mapId, 'default', 'createNewRealm must create a new Atlas map ID');
assert.strictEqual(Storage.getActiveMapId(), newRealmRes.mapId, 'Active Atlas map must switch to newly created realm');
const createdRealmMeta = Storage.getMapById(newRealmRes.mapId);
assert(createdRealmMeta && createdRealmMeta.tier === 'galaxy', 'Created galaxy realm must persist tier=galaxy in registry');
console.log('✓ createNewRealm integrates cleanly with Universe Atlas Registry');

// ── 4. Multi-Realm Isolation for Labels, Routes & Overlays ──
console.log('\n--- 3. Testing Strict Multi-Realm Isolation (Labels, Routes, Overlays) ---');

const realmA = 'default';
const realmB = newRealmRes.mapId;

// Configure distinct overlays on realmA vs realmB
Pro.setOverlayOptions({ gridType: 'square', gridSize: 100, showCompass: true, scaleUnit: 'leagues', mapWidthInUnits: 1200 }, realmA);
Pro.setOverlayOptions({ gridType: 'polar', gridSize: 140, showCompass: false, scaleUnit: 'ly', mapWidthInUnits: 80000 }, realmB);

const ovA = Pro.getOverlayOptions(realmA);
const ovB = Pro.getOverlayOptions(realmB);
assert.strictEqual(ovA.gridType, 'square');
assert.strictEqual(ovA.scaleUnit, 'leagues');
assert.strictEqual(ovB.gridType, 'polar');
assert.strictEqual(ovB.scaleUnit, 'ly');
assert.strictEqual(ovB.showCompass, false);

// Add distinct labels & routes to realmA vs realmB
const lblA = Pro.addLabel({ x: 25, y: 30, text: 'Eldoria Crown', style: 'kingdom', size: 28 }, realmA);
const lblB = Pro.addLabel({ x: 60, y: 70, text: 'Orion Relay', style: 'sector', size: 15 }, realmB);
assert(Pro.getLabels(realmA).some(l => l.id === lblA.id), 'Realm A must contain its label');
assert(!Pro.getLabels(realmA).some(l => l.id === lblB.id), 'Realm A must NOT contain Realm B label');
assert(Pro.getLabels(realmB).some(l => l.id === lblB.id), 'Realm B must contain its label');
assert(!Pro.getLabels(realmB).some(l => l.id === lblA.id), 'Realm B must NOT contain Realm A label');

// Update & delete label
const updatedLblA = Pro.updateLabel(lblA.id, { text: 'Empire of Eldoria', rotation: -12, x: 32 }, realmA);
assert.strictEqual(updatedLblA.text, 'Empire of Eldoria');
assert.strictEqual(updatedLblA.rotation, -12);
assert.strictEqual(updatedLblA.x, 32);
assert.strictEqual(Pro.deleteLabel(lblA.id, realmA), true);
assert(!Pro.getLabels(realmA).some(l => l.id === lblA.id));

// Vector routes CRUD + isolation
assert.strictEqual(Pro.addRoute({ name: 'Too Short', points: [{ x: 10, y: 10 }] }, realmA), null, 'Route with < 2 points must be rejected');
const routeA = Pro.addRoute({
  name: 'Amber Spice Road',
  style: 'trade',
  points: [{ x: 15, y: 40 }, { x: 40, y: 35 }, { x: 70, y: 50 }]
}, realmA);
const routeB = Pro.addRoute({
  name: 'Core Warp Conduit',
  style: 'hyperlane',
  points: [{ x: 20, y: 20 }, { x: 80, y: 80 }]
}, realmB);

assert(routeA && routeA.id, 'Route A must be created');
assert(Pro.getRoutes(realmA).some(r => r.id === routeA.id));
assert(!Pro.getRoutes(realmA).some(r => r.id === routeB.id), 'Routes must be isolated per mapId');
assert(Pro.getRoutes(realmB).some(r => r.id === routeB.id));
assert.strictEqual(Pro.deleteRoute(routeA.id, realmA), true);
assert(!Pro.getRoutes(realmA).some(r => r.id === routeA.id));
console.log('✓ Labels, Routes & Overlay Options are 100% isolated per Atlas mapId');

// ── 5. Distance Measurement Ruler Math ──
console.log('\n--- 4. Testing Distance Measurement Ruler Calculations ---');

// Across 50% width of 1200-league map = exactly 600 leagues
const dHalf = Pro.measureDistance({ x: 25, y: 50 }, { x: 75, y: 50 }, {
  width: 1600,
  height: 1000,
  scaleUnit: 'leagues',
  mapWidthInUnits: 1200
});
assert.strictEqual(dHalf.percentDistance, 50);
assert.strictEqual(dHalf.pixelDistance, 800);
assert.strictEqual(dHalf.distance, 600);
assert.strictEqual(dHalf.unit, 'leagues');
assert(dHalf.formatted.includes('600') && dHalf.formatted.includes('leagues'), `Unexpected formatted span: ${dHalf.formatted}`);

// Multi-point chain measurement in light-years
const dChain = Pro.measureDistance(
  [{ x: 10, y: 50 }, { x: 35, y: 50 }, { x: 60, y: 50 }],
  null,
  { width: 2000, height: 1000, scaleUnit: 'ly', mapWidthInUnits: 100000 }
);
assert.strictEqual(dChain.distance, 50000);
assert(dChain.formatted.includes('50,000') && dChain.formatted.includes('ly'));
console.log('✓ 2-point and multi-segment Distance Ruler calculations verified');

// ── 6. Interactive Modes, Wizard, Mobile Sheet & Escape Hierarchy ──
console.log('\n--- 5. Testing Wizard, Mobile Tools Sheet, Tool Modes & Escape Hierarchy ---');

Pro.openWizard({ template: 'kingdoms', step: 2, seed: 5512 });
assert(!elementsMap['map-pro-wizard-modal'].classList.contains('hidden'), 'Wizard modal should be open');
assert.strictEqual(Pro.handleEscape(), true, 'Escape should close open Wizard modal');
assert(elementsMap['map-pro-wizard-modal'].classList.contains('hidden'), 'Wizard modal must be hidden after Escape');

Pro.openMobileSheet('overlay');
assert(!elementsMap['map-pro-mobile-sheet'].classList.contains('hidden'), 'Mobile sheet should be open');
assert.strictEqual(Pro.handleEscape(), true, 'Escape should close Mobile sheet');
assert(elementsMap['map-pro-mobile-sheet'].classList.contains('hidden'), 'Mobile sheet must be hidden after Escape');

Pro.setActiveTool('route');
assert.strictEqual(Pro.getActiveTool(), 'route');
assert(elementsMap['map-pro-interact-layer'].classList.contains('active'), 'Interact layer must activate in route mode');
assert.strictEqual(Pro.handleEscape(), true, 'Escape should exit active route tool');
assert.strictEqual(Pro.getActiveTool(), 'pan');
assert(!elementsMap['map-pro-interact-layer'].classList.contains('active'));
assert.strictEqual(Pro.handleEscape(), false, 'Escape in idle pan mode returns false so app.js can close map');
console.log('✓ Wizard, Mobile Tools Sheet, Interactive Tool Modes & Escape hierarchy verified');

// ── 7. High-Res Composite PNG Export & Overlay Context Drawing ──
console.log('\n--- 6. Testing High-Res Composite PNG Export & Overlay Context Rendering ---');

window.switchAtlasMap(realmB);
const exportRes = Pro.exportHighResPng({ scale: 2, download: false });
assert(exportRes && exportRes.dataUrl.startsWith('data:image/png'), 'High-res PNG export must return valid PNG dataUrl');
assert.strictEqual(exportRes.width, mapCanvas.width * 2, '2x high-res export must double canvas width');
assert.strictEqual(exportRes.height, mapCanvas.height * 2, '2x high-res export must double canvas height');

// Direct drawProLayersToContext test (hook used by app.js exportMapAsPng)
const mockExportCanvas = createMockElement('mock-exp', 'canvas');
const mockCtx = mockExportCanvas.getContext('2d');
Pro.drawProLayersToContext(mockCtx, 1600, 1000, realmB);
assert(
  mockCtx._calls.some(c => c.op === 'fillText' && String(c.txt).replace(/\u200A/g, '').includes('ORION')),
  'drawProLayersToContext must render persisted typography labels'
);

// Regression test (#18 Bug 4): refreshOverlay() must NOT wipe #map-pro-overlay-canvas via redundant width/height reassignment
const ovCanvas = elementsMap['map-pro-overlay-canvas'];
assert(ovCanvas, '#map-pro-overlay-canvas must exist');
let widthAssignmentsAfterDraw = 0;
let _w = ovCanvas.width;
let _h = ovCanvas.height;
Object.defineProperty(ovCanvas, 'width', {
  get: () => _w,
  set: (v) => { _w = v; widthAssignmentsAfterDraw++; },
  configurable: true
});
Object.defineProperty(ovCanvas, 'height', {
  get: () => _h,
  set: (v) => { _h = v; widthAssignmentsAfterDraw++; },
  configurable: true
});
Pro.setOverlayOptions({ gridType: 'hex', showCompass: true, showScaleBar: true }, realmB);
widthAssignmentsAfterDraw = 0;
Pro.refreshOverlay(realmB);
assert.strictEqual(widthAssignmentsAfterDraw, 0, 'refreshOverlay() must NOT reassign overlayCanvas width/height when dimensions are unchanged (which would wipe the drawn bitmap!)');
console.log('✓ High-res 2× PNG composite export, drawProLayersToContext, and overlay bitmap preservation verified');

// ── 8. CSS Structural & Responsive Integrity Audit ──
console.log('\n--- 7. Auditing css/map-creator-pro.css Braces & Responsive Rules ---');

const proCss = fs.readFileSync(path.join(__dirname, '..', 'css/map-creator-pro.css'), 'utf8');
const openBraces = (proCss.match(/\{/g) || []).length;
const closeBraces = (proCss.match(/\}/g) || []).length;
assert.strictEqual(openBraces, closeBraces, `Unbalanced CSS braces in css/map-creator-pro.css (${openBraces} vs ${closeBraces})`);
assert(proCss.includes('@media (max-width: 768px)'), 'Must define <=768px mobile layout rules');
assert(proCss.includes('.map-pro-rail'), 'Must style desktop floating cartography rail');
assert(proCss.includes('.map-pro-mobile-sheet'), 'Must style mobile collapsible tools bottom sheet');
assert(proCss.includes('.map-pro-wizard-dialog'), 'Must style Guided Map Creator Wizard');
assert(proCss.includes('.map-pro-label-item'), 'Must style typography map labels');
console.log(`✓ css/map-creator-pro.css valid (${openBraces} balanced rule blocks, PC & Mobile rules present)`);

console.log('\n=== ALL LORD SPEY MAP CREATOR PRO TESTS PASSED (100%) ===\n');
