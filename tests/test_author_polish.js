/* ═══════════════════════════════════════════════════════════════════════════
   Lord Spey — Author Polish, Mobile/PC Ergonomics & Integration Test Suite
   Verifies:
   1. Custom DOM Events (lordspey:*) & Specialist Bridge Hooks (Graph + Map)
   2. Mobile Bottom Navigation Bar & More Sheet (wiring, active sync, Escape)
   3. Touch Swipe-to-Close Gestures & Mobile Viewport (--app-dvh / keyboard)
   4. Smart Quick Switcher (Notes, @Codex, #Timeline, ~Atlas, >Commands)
   5. Editor Slash Commands (/) & Obsidian Wiki-Link Autocomplete ([[)
   6. Timeline Mobile Stream Default, Edit/Add Fixes, Codex & Toast Dedupe
   ═══════════════════════════════════════════════════════════════════════════ */

const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('=== RUNNING LORD SPEY AUTHOR POLISH & INTEGRATION TEST SUITE ===\n');

// ── Minimal Stateful Mock Browser Environment ──
const mockStorage = new Map();
global.localStorage = {
  getItem: (k) => (mockStorage.has(k) ? mockStorage.get(k) : null),
  setItem: (k, v) => mockStorage.set(k, String(v)),
  removeItem: (k) => mockStorage.delete(k),
  clear: () => mockStorage.clear(),
  key: (i) => Array.from(mockStorage.keys())[i] || null,
  get length() { return mockStorage.size; }
};
global.sessionStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {}
};

function createClassList(initial = []) {
  const set = new Set(initial);
  return {
    add: (...cls) => cls.forEach(c => { if (c) set.add(c); }),
    remove: (...cls) => cls.forEach(c => set.delete(c)),
    toggle: (c, force) => {
      if (typeof force === 'boolean') {
        if (force) set.add(c); else set.delete(c);
        return force;
      }
      if (set.has(c)) { set.delete(c); return false; }
      set.add(c); return true;
    },
    contains: (c) => set.has(c),
    toString: () => Array.from(set).join(' ')
  };
}

const elementsById = {};
const elementsBySelector = {};

function createMockElement(tag = 'div', id = '', initialClasses = []) {
  const listeners = {};
  const attrs = {};
  const styleProps = {};
  const style = new Proxy(styleProps, {
    get(target, prop) {
      if (prop === 'setProperty') return (k, v) => { target[k] = v; };
      if (prop === 'getPropertyValue') return (k) => target[k] || '';
      return target[prop] || '';
    },
    set(target, prop, val) {
      target[prop] = val;
      return true;
    }
  });

  const el = {
    tagName: tag.toUpperCase(),
    id,
    classList: createClassList(initialClasses),
    dataset: {},
    style,
    value: '',
    textContent: '',
    innerHTML: '',
    placeholder: '',
    checked: false,
    scrollTop: 0,
    scrollLeft: 0,
    scrollHeight: 400,
    selectionStart: 0,
    selectionEnd: 0,
    width: 1200,
    height: 800,
    children: [],
    parentElement: null,
    setAttribute(k, v) {
      attrs[k] = String(v);
      if (k === 'id') { el.id = String(v); elementsById[el.id] = el; }
    },
    getAttribute(k) { return attrs[k] !== undefined ? attrs[k] : null; },
    removeAttribute(k) { delete attrs[k]; },
    addEventListener(type, fn) {
      if (!listeners[type]) listeners[type] = [];
      listeners[type].push(fn);
    },
    dispatchEvent(evOrType, extra = {}) {
      const ev = typeof evOrType === 'string'
        ? Object.assign({ type: evOrType, target: el, preventDefault() {}, stopPropagation() {} }, extra)
        : Object.assign({ target: el, preventDefault() {}, stopPropagation() {} }, evOrType);
      (listeners[ev.type] || []).forEach(fn => fn(ev));
      if (typeof el['on' + ev.type] === 'function') el['on' + ev.type](ev);
      return true;
    },
    appendChild(child) {
      child.parentElement = el;
      el.children.push(child);
      if (child.id) elementsById[child.id] = child;
      return child;
    },
    removeChild(child) {
      el.children = el.children.filter(c => c !== child);
    },
    remove() {
      if (el.parentElement) el.parentElement.removeChild(el);
    },
    focus() { document.activeElement = el; },
    blur() { if (document.activeElement === el) document.activeElement = document.body; },
    select() {},
    setSelectionRange(s, e) { el.selectionStart = s; el.selectionEnd = e; },
    scrollIntoView() {},
    scrollTo(opts) { if (opts && typeof opts.left === 'number') el.scrollLeft = opts.left; },
    getBoundingClientRect() { return { left: 20, top: 80, width: 800, height: 600, right: 820, bottom: 680 }; },
    closest(sel) {
      if (!sel) return null;
      const parts = sel.split(',').map(s => s.trim());
      for (const p of parts) {
        if (p.startsWith('.') && el.classList.contains(p.slice(1))) return el;
        if (p.startsWith('#') && el.id === p.slice(1)) return el;
        if (p.startsWith('[') && p.endsWith(']') && el.getAttribute(p.slice(1, -1)) !== null) return el;
        if (p.toUpperCase() === el.tagName) return el;
      }
      return el.parentElement && el.parentElement.closest ? el.parentElement.closest(sel) : null;
    },
    querySelector(sel) {
      if (sel.startsWith('#')) return elementsById[sel.slice(1)] || null;
      if (sel.startsWith('.')) {
        const cls = sel.slice(1).split('.')[0];
        return el.children.find(c => c.classList && c.classList.contains(cls)) || null;
      }
      return null;
    },
    querySelectorAll(sel) {
      if (sel === '.mobile-nav-item') return mobileNavItems;
      if (sel === '.mobile-more-tile') return mobileMoreTiles;
      if (sel === '.switcher-item') return switcherRenderedItems;
      if (sel === '.author-popover-item') return [];
      return [];
    },
    getContext() {
      return {
        save() {}, restore() {}, clearRect() {}, scale() {}, translate() {},
        beginPath() {}, arc() {}, fill() {}, stroke() {}, moveTo() {}, lineTo() {},
        closePath() {}, fillRect() {}, strokeRect() {}, fillText() {}, drawImage() {},
        quadraticCurveTo() {}, setLineDash() {}, rect() {}, clip() {},
        measureText: (t) => ({ width: String(t || '').length * 7 }),
        createRadialGradient: () => ({ addColorStop() {} }),
        createLinearGradient: () => ({ addColorStop() {} })
      };
    },
    toDataURL: () => 'data:image/png;base64,MOCKPNG'
  };
  if (id) elementsById[id] = el;
  return el;
}

const hiddenModalIds = [
  'editor-area', 'outline-drawer', 'goal-modal', 'tutorial-overlay', 'intro-splash',
  'find-replace-bar', 'metrics-modal', 'modal-overlay', 'delete-overlay', 'wikicreate-modal',
  'switcher-modal', 'graph-modal', 'galaxy-empty-prompt', 'graph-location-hud',
  'map-modal', 'map-pin-preview', 'map-pin-modal', 'map-tutorial-modal', 'map-placement-hint',
  'map-region-placement-hint', 'map-region-modal', 'map-region-detail-modal', 'map-studio-toolbar',
  'map-layers-panel', 'map-dimensions-modal', 'atlas-map-modal',
  'timeline-modal', 'timeline-event-modal', 'timeline-tutorial-modal', 'timeline-empty-prompt',
  'timeline-stream-view', 'timeline-event-detail-modal',
  'codex-modal', 'codex-char-modal', 'codex-rel-modal', 'codex-tutorial-modal',
  'codex-empty-prompt', 'codex-web-view', 'codex-char-preview', 'codex-detail-modal',
  'graph-entity-modal', 'graph-link-modal', 'graph-node-detail-modal',
  'project-settings-modal', 'spey-import-modal', 'vault-reset-confirm-modal',
  'modal-sample-vault-confirm', 'sample-vault-restore-banner', 'spey-dropzone',
  'modal-update', 'update-banner', 'mobile-more-sheet', 'new-note-dropdown'
];

hiddenModalIds.forEach(id => createMockElement('div', id, ['hidden']));

// Visible core containers
['sidebar', 'main-menu', 'timeline-rail-view', 'codex-cards-view', 'toast-container'].forEach(id => createMockElement('div', id, []));
const noteBodyEl = createMockElement('textarea', 'note-body');
const noteTitleEl = createMockElement('input', 'note-title');
const noteTagsEl = createMockElement('input', 'note-tags');
const noteCategoryEl = createMockElement('select', 'note-category');
const switcherInputEl = createMockElement('input', 'switcher-input');
const switcherResultsEl = createMockElement('ul', 'switcher-results');
let switcherRenderedItems = [];

const graphCanvasEl = createMockElement('canvas', 'graph-canvas');
graphCanvasEl.parentElement = createMockElement('div', 'graph-canvas-wrap');
const codexWebCanvasEl = createMockElement('canvas', 'codex-web-canvas');
const mapCanvasEl = createMockElement('canvas', 'map-canvas');
const mapStageEl = createMockElement('div', 'map-stage');
const mapViewportEl = createMockElement('div', 'map-viewport');

// Mobile bottom nav & More sheet DOM (exact @ui-architect contract)
const mobileBottomNav = createMockElement('nav', 'mobile-bottom-nav');
const mobileNavItems = [
  ['mobile-nav-vault', 'vault'],
  ['mobile-nav-home', 'home'],
  ['mobile-nav-graph', 'graph'],
  ['mobile-nav-map', 'map'],
  ['mobile-nav-more', 'more']
].map(([id, key]) => {
  const b = createMockElement('button', id, ['mobile-nav-item']);
  b.dataset.mobileNav = key;
  mobileBottomNav.appendChild(b);
  return b;
});

const mobileMoreSheet = elementsById['mobile-more-sheet'];
const mobileMoreBackdrop = createMockElement('div', 'mobile-more-backdrop');
const mobileMoreCard = createMockElement('div', '', ['mobile-more-sheet-card']);
const btnCloseMobileMore = createMockElement('button', 'btn-close-mobile-more');
mobileMoreSheet.appendChild(mobileMoreBackdrop);
mobileMoreSheet.appendChild(mobileMoreCard);
mobileMoreCard.appendChild(btnCloseMobileMore);

const mobileMoreTiles = [
  ['mobile-more-timeline', 'timeline'],
  ['mobile-more-codex', 'codex'],
  ['mobile-more-search', 'search'],
  ['mobile-more-new-note', 'new-note'],
  ['mobile-more-sprint', 'sprint'],
  ['mobile-more-focus', 'focus'],
  ['mobile-more-settings', 'settings'],
  ['mobile-more-guide', 'guide']
].map(([id, act]) => {
  const t = createMockElement('button', id, ['mobile-more-tile']);
  t.dataset.mobileAction = act;
  mobileMoreCard.appendChild(t);
  return t;
});

const documentElement = createMockElement('html', '');
const documentHead = createMockElement('head', '');
const documentBody = createMockElement('body', '');
const docListeners = {};

global.document = {
  readyState: 'complete',
  documentElement,
  head: documentHead,
  body: documentBody,
  activeElement: documentBody,
  createElement: (tag) => createMockElement(tag),
  createElementNS: (_ns, tag) => createMockElement(tag),
  getElementById: (id) => elementsById[id] || null,
  querySelector: (sel) => {
    if (!sel) return null;
    const firstSel = sel.split(',')[0].trim();
    if (firstSel === '.mobile-more-sheet-card') return mobileMoreCard;
    if (firstSel.startsWith('#')) {
      const id = firstSel.slice(1);
      if (elementsById[id]) return elementsById[id];
      return createMockElement('div', id);
    }
    if (elementsBySelector[firstSel]) return elementsBySelector[firstSel];
    const el = createMockElement('div');
    elementsBySelector[firstSel] = el;
    return el;
  },
  querySelectorAll: (sel) => {
    if (sel === '.mobile-nav-item') return mobileNavItems;
    if (sel === '.mobile-more-tile') return mobileMoreTiles;
    return [];
  },
  addEventListener: (t, fn) => {
    if (!docListeners[t]) docListeners[t] = [];
    docListeners[t].push(fn);
  },
  dispatchEvent: (ev) => {
    (docListeners[ev.type] || []).forEach(fn => fn(ev));
  }
};

const winListeners = {};
const vvListeners = {};
const mockVisualViewport = {
  width: 390,
  height: 844,
  addEventListener: (t, fn) => {
    if (!vvListeners[t]) vvListeners[t] = [];
    vvListeners[t].push(fn);
  },
  dispatch: (t) => { (vvListeners[t] || []).forEach(fn => fn({ type: t })); }
};

global.CustomEvent = function CustomEvent(type, opts = {}) {
  this.type = type;
  this.detail = opts.detail || {};
};
global.Event = function Event(type) {
  this.type = type;
};

global.window = {
  innerWidth: 1440,
  innerHeight: 900,
  devicePixelRatio: 1,
  visualViewport: mockVisualViewport,
  localStorage: global.localStorage,
  document: global.document,
  addEventListener: (t, fn) => {
    if (!winListeners[t]) winListeners[t] = [];
    winListeners[t].push(fn);
  },
  dispatchEvent: (ev) => {
    (winListeners[ev.type] || []).forEach(fn => fn(ev));
    return true;
  },
  requestAnimationFrame: () => 1,
  cancelAnimationFrame: () => {},
  confirm: () => true,
  CSS: { supports: () => false }
};
global.requestAnimationFrame = global.window.requestAnimationFrame;
global.cancelAnimationFrame = global.window.cancelAnimationFrame;

// Load core scripts in exact production order
const rootDir = path.resolve(__dirname, '..');
const storageCode = fs.readFileSync(path.join(rootDir, 'js/storage.js'), 'utf8');
const markdownCode = fs.readFileSync(path.join(rootDir, 'js/markdown.js'), 'utf8');
const appCode = fs.readFileSync(path.join(rootDir, 'js/app.js'), 'utf8');
const polishCode = fs.readFileSync(path.join(rootDir, 'js/author-polish.js'), 'utf8');

global.Storage = new Function(`${storageCode}; return Storage;`)();
global.Markdown = new Function(`${markdownCode}; return Markdown;`)();
new Function(appCode)();
new Function(polishCode)();

assert(window.AuthorPolish, 'window.AuthorPolish must be registered');
assert(window.__LordSpeyGraphBridge, 'window.__LordSpeyGraphBridge must be registered');
console.log('✓ Core modules & js/author-polish.js evaluated cleanly in Node environment\n');

// ── TEST 1: Custom DOM Events & Specialist Bridge Contract ──
console.log('--- 1. Testing Custom Events & Specialist Integration Bridges ---');
const firedEvents = [];
[
  'lordspey:viewchange', 'lordspey:themechange', 'lordspey:graphopen',
  'lordspey:mapswitched', 'lordspey:mapresized', 'lordspey:mapstudiotoggle',
  'lordspey:notesaved', 'lordspey:noteopened', 'lordspey:codexwebopen',
  'lordspey:zenmode', 'lordspey:pagelayout'
].forEach(evName => {
  window.addEventListener(evName, (e) => firedEvents.push({ type: evName, detail: e.detail }));
});

Storage.loadStarterVault('replace', false);
window.openGraphView();
assert(firedEvents.some(e => e.type === 'lordspey:graphopen'), 'lordspey:graphopen must fire');
assert(firedEvents.some(e => e.type === 'lordspey:viewchange' && e.detail.view === 'graph'), 'lordspey:viewchange(graph) must fire');

const gState = window.__LordSpeyGraphBridge.getGraphState();
assert(Array.isArray(gState.nodes) && gState.nodes.length > 0, '__LordSpeyGraphBridge.getGraphState() must expose live nodes');

// MapCreatorPro PNG composite layer hook verification
let proDrawCalled = false;
window.MapCreatorPro = {
  drawProLayersToContext: (_ctx, w, h, mapId) => {
    proDrawCalled = Boolean(w > 0 && h > 0 && mapId);
  }
};
window.openMapView();
window.toggleMapStudio(true);
window.setMapCanvasShape('square');
window.exportMapAsPng();
assert.strictEqual(proDrawCalled, true, 'exportMapAsPng must call MapCreatorPro.drawProLayersToContext');
assert(firedEvents.some(e => e.type === 'lordspey:mapstudiotoggle' && e.detail.active === true), 'lordspey:mapstudiotoggle must fire');
assert(firedEvents.some(e => e.type === 'lordspey:mapresized' && e.detail.shape === 'square'), 'lordspey:mapresized must fire');
window.toggleMapStudio(false);
window.closeMapView();
delete window.MapCreatorPro;

// Theme & Zen & Page Layout events
window.applyAnimatedTheme('cosmic-void');
assert(firedEvents.some(e => e.type === 'lordspey:themechange'), 'lordspey:themechange must fire');
window.toggleZenMode();
assert(firedEvents.some(e => e.type === 'lordspey:zenmode' && e.detail.active === true), 'lordspey:zenmode must fire');
window.toggleZenMode();
window.applyPageLayoutMode('wide');
assert(firedEvents.some(e => e.type === 'lordspey:pagelayout' && e.detail.mode === 'wide'), 'lordspey:pagelayout must fire');
console.log('✓ Test 1 Passed: All lordspey:* events and specialist hooks verified\n');

// ── TEST 2: Mobile Bottom Nav, More Sheet, Escape & Swipe Gestures ──
console.log('--- 2. Testing Mobile Bottom Nav, More Sheet & Touch Gestures ---');
window.innerWidth = 390;
window.innerHeight = 844;
window.dispatchEvent(new Event('resize'));
window.showMainMenu();
window.AuthorPolish.syncMobileNav();

assert(elementsById['mobile-nav-home'].classList.contains('active'), 'Home mobile nav tab must be active on Dashboard');
assert.strictEqual(elementsById['mobile-nav-home'].getAttribute('aria-current'), 'page', 'Active mobile nav tab must set aria-current=page');

// Tap Graph tab -> opens Graph & highlights Graph tab
elementsById['mobile-nav-graph'].dispatchEvent('click');
assert(!elementsById['graph-modal'].classList.contains('hidden'), 'Mobile Graph tab must open graph modal');
assert(elementsById['mobile-nav-graph'].classList.contains('active'), 'Graph mobile nav tab must be active');

// Tap Atlas/Map tab -> switches cleanly from Graph to Map
elementsById['mobile-nav-map'].dispatchEvent('click');
assert(elementsById['graph-modal'].classList.contains('hidden'), 'Switching to Map must close Graph');
assert(!elementsById['map-modal'].classList.contains('hidden'), 'Mobile Map tab must open Map modal');
assert(elementsById['mobile-nav-map'].classList.contains('active'), 'Map mobile nav tab must be active');

// Tap More tab -> opens More bottom sheet & highlights More
elementsById['mobile-nav-more'].dispatchEvent('click');
assert(window.AuthorPolish.isMobileMoreSheetOpen(), 'Mobile More sheet must open');
assert(elementsById['mobile-nav-more'].classList.contains('active'), 'More tab must be active when sheet is open');

// Escape / Android Back dismisses More sheet BEFORE closing Map behind it
assert.strictEqual(window.handleAndroidBack(), true, 'Back button must handle open Mobile More sheet');
assert(!window.AuthorPolish.isMobileMoreSheetOpen(), 'Mobile More sheet must close on Escape/Back');
assert(!elementsById['map-modal'].classList.contains('hidden'), 'Underlying Map modal must stay open after dismissing More sheet');

// Tap Codex tile inside More sheet
elementsById['mobile-nav-more'].dispatchEvent('click');
elementsById['mobile-more-codex'].dispatchEvent('click');
assert(!window.AuthorPolish.isMobileMoreSheetOpen(), 'Tapping tile must close More sheet');
assert(!elementsById['codex-modal'].classList.contains('hidden'), 'Codex tile must open Character Codex');
assert(elementsById['mobile-nav-more'].classList.contains('active'), 'More tab stays active for Codex/Timeline views');

// Tap Home tab -> closes Codex & returns to Home Dashboard
elementsById['mobile-nav-home'].dispatchEvent('click');
assert(elementsById['codex-modal'].classList.contains('hidden'), 'Home tab must close Codex');
assert(!elementsById['main-menu'].classList.contains('hidden'), 'Home tab must show Dashboard');
assert(elementsById['mobile-nav-home'].classList.contains('active'), 'Home tab must become active');

// Tap Vault tab -> expands mobile sidebar, then swipe-left closes it!
elementsById['sidebar'].classList.add('collapsed');
elementsById['mobile-nav-vault'].dispatchEvent('click');
assert(!elementsById['sidebar'].classList.contains('collapsed'), 'Vault tab must open collapsed mobile sidebar');
assert(elementsById['mobile-nav-vault'].classList.contains('active'), 'Vault tab must highlight when drawer open');

elementsById['sidebar'].dispatchEvent('touchstart', { touches: [{ clientX: 240, clientY: 200 }] });
elementsById['sidebar'].dispatchEvent('touchmove', { touches: [{ clientX: 150, clientY: 204 }] });
elementsById['sidebar'].dispatchEvent('touchend', {});
assert(elementsById['sidebar'].classList.contains('collapsed'), 'Left swipe >= 56px must collapse mobile sidebar');

// Swipe-down on More sheet closes it
window.AuthorPolish.openMobileMoreSheet();
assert(window.AuthorPolish.isMobileMoreSheetOpen(), 'Sheet open before swipe-down');
mobileMoreCard.dispatchEvent('touchstart', { touches: [{ clientX: 180, clientY: 500 }] });
mobileMoreCard.dispatchEvent('touchmove', { touches: [{ clientX: 182, clientY: 590 }] });
mobileMoreCard.dispatchEvent('touchend', {});
assert(!window.AuthorPolish.isMobileMoreSheetOpen(), 'Swipe-down >= 64px must dismiss More sheet');
console.log('✓ Test 2 Passed: Mobile Bottom Nav, More Sheet, Back hierarchy & touch swipes verified\n');

// ── TEST 3: Mobile Viewport Height Stabilization (--app-dvh & Virtual Keyboard) ──
console.log('--- 3. Testing Mobile Viewport Stabilization (--app-dvh & Keyboard Detection) ---');
mockVisualViewport.width = 390;
mockVisualViewport.height = 844;
window.AuthorPolish.updateViewportMetrics();
assert.strictEqual(documentElement.style.getPropertyValue('--app-dvh'), '844px', '--app-dvh must match visualViewport height');
assert(!documentBody.classList.contains('mobile-keyboard-open'), 'Keyboard class must be off at full height');

// Simulate virtual keyboard opening while editing noteBody
noteBodyEl.focus();
mockVisualViewport.height = 510;
mockVisualViewport.dispatch('resize');
assert.strictEqual(documentElement.style.getPropertyValue('--app-dvh'), '510px', '--app-dvh must update when keyboard opens');
assert(documentBody.classList.contains('mobile-keyboard-open'), 'body.mobile-keyboard-open must toggle ON when keyboard shrinks viewport');

// Keyboard closes
mockVisualViewport.height = 844;
mockVisualViewport.dispatch('resize');
assert(!documentBody.classList.contains('mobile-keyboard-open'), 'body.mobile-keyboard-open must clear when keyboard closes');
noteBodyEl.blur();
console.log('✓ Test 3 Passed: --app-dvh and virtual keyboard stabilization verified\n');

// ── TEST 4: Smart Quick Switcher (Notes, Codex, Timeline, Atlas, Actions) ──
console.log('--- 4. Testing Smart Quick Switcher (Ctrl+K Universal Command Palette) ---');
const allMatches = window.getEnhancedSwitcherItems('Vespera');
assert(allMatches.some(m => m.type === 'character' && m.title.includes('Vespera')), 'Universal search must surface Codex character Vespera');
assert(allMatches.some(m => m.type === 'note'), 'Universal search must also surface notes mentioning Vespera in body');

const charPrefixMatches = window.getEnhancedSwitcherItems('@Corvus');
assert(charPrefixMatches.length > 0 && charPrefixMatches.every(m => m.type === 'character'), '@ prefix must filter exclusively to Codex characters');

const timelinePrefixMatches = window.getEnhancedSwitcherItems('#Veil');
assert(timelinePrefixMatches.length > 0 && timelinePrefixMatches.every(m => m.type === 'timeline'), '# prefix must filter exclusively to Timeline events');

const mapPrefixMatches = window.getEnhancedSwitcherItems('~');
assert(mapPrefixMatches.length > 0 && mapPrefixMatches.every(m => m.type === 'map'), '~ prefix must list Atlas maps');

const actionPrefixMatches = window.getEnhancedSwitcherItems('>Page Sheet');
assert(actionPrefixMatches.length > 0 && actionPrefixMatches.every(m => m.type === 'action'), '> prefix must filter to Quick Actions');

// Activate a character entry -> opens Codex + Detail modal
window.activateSwitcherItem(charPrefixMatches[0]);
assert(!elementsById['codex-modal'].classList.contains('hidden'), 'Activating switcher character must open Codex');
assert(!elementsById['codex-detail-modal'].classList.contains('hidden'), 'Activating switcher character must open Character detail modal');
window.closeCodexView();

// Activate a timeline entry -> opens Timeline + Event detail modal
window.activateSwitcherItem(timelinePrefixMatches[0]);
assert(!elementsById['timeline-modal'].classList.contains('hidden'), 'Activating switcher timeline event must open Timeline');
assert(!elementsById['timeline-event-detail-modal'].classList.contains('hidden'), 'Activating switcher timeline event must open Event detail modal');
window.closeTimelineView();
console.log('✓ Test 4 Passed: Smart Quick Switcher searches & activates Notes, Codex, Timeline, Maps, and Actions\n');

// ── TEST 5: Editor Slash Commands (/) & Obsidian Wiki-Link Autocomplete ([[) ──
console.log('--- 5. Testing Editor Slash Commands (/) & Wiki-Link Autocomplete ([[) ---');
const slashAll = window.AuthorPolish.getSlashCommands('');
assert(slashAll.length >= 10, 'Slash commands catalog should expose rich authoring blocks');
const calloutMatches = window.AuthorPolish.getSlashCommands('callout');
assert(calloutMatches.some(c => c.id === 'callout'), 'Slash search must find Note Callout');

// Apply slash command mid-document
noteBodyEl.value = 'Opening line.\n/call';
noteBodyEl.selectionStart = noteBodyEl.value.length;
noteBodyEl.selectionEnd = noteBodyEl.value.length;
window.AuthorPolish.evaluateEditorTrigger(noteBodyEl);
const popEl = elementsById['author-editor-popover'];
assert(popEl && !popEl.classList.contains('hidden'), 'Typing /call must open slash popover');
window.AuthorPolish.applySlashCommand(calloutMatches[0], noteBodyEl, 14, 19);
assert.strictEqual(noteBodyEl.value, 'Opening line.\n> [!NOTE]\n> ', 'Applying /call must insert Obsidian callout cleanly');

// Wiki-link autocomplete merges notes + Codex characters
const wikiSuggestions = window.AuthorPolish.getWikiSuggestions('Ashen');
assert(wikiSuggestions.some(s => s.title === 'The Ashen Vale'), 'Wiki autocomplete must find matching vault note');
noteBodyEl.value = 'Journey toward [[Ashen';
noteBodyEl.selectionStart = noteBodyEl.value.length;
noteBodyEl.selectionEnd = noteBodyEl.value.length;
window.AuthorPolish.evaluateEditorTrigger(noteBodyEl);
assert(!popEl.classList.contains('hidden'), 'Typing [[Ashen must open wiki-link popover');
window.AuthorPolish.applyWikiSuggestion('The Ashen Vale', noteBodyEl, 15, 22);
assert.strictEqual(noteBodyEl.value, 'Journey toward [[The Ashen Vale]]', 'Wiki autocomplete must insert clean [[Target]] link');
console.log('✓ Test 5 Passed: Editor Slash Commands and Obsidian Wiki-Link Autocomplete verified\n');

// ── TEST 6: Mobile Timeline Stream Default, Edit/Add Fixes & Toast Dedupe ──
console.log('--- 6. Testing Timeline Mobile Default, Edit Fixes, Filter Empty States & Toast Dedupe ---');
// Mobile viewport (390px) opens Timeline in Stream mode by default!
window.innerWidth = 390;
window.openTimelineView();
assert(!elementsById['timeline-stream-view'].classList.contains('hidden'), 'Mobile Timeline must default to Stream view on <= 768px');
assert(elementsById['timeline-rail-view'].classList.contains('hidden'), 'Mobile Timeline Rail view must be hidden when defaulting to Stream');

// Search yielding 0 matches should NOT trigger the empty-vault onboarding prompt
elementsById['timeline-search'].value = 'zzzz-nonexistent-query';
window.renderTimeline();
assert(elementsById['timeline-empty-prompt'].classList.contains('hidden'), 'Non-matching Timeline search must NOT show empty-vault onboarding prompt');
assert(elementsById['timeline-stream-container'].innerHTML.includes('Clear Search'), 'Non-matching Timeline search must show Clear Search recovery action');
elementsById['timeline-search'].value = '';
window.renderTimeline();

// Edit Timeline Event preserves linked noteId dropdown options
const firstEvt = Storage.getAllTimelineEvents()[0];
window.openTimelineEventDetailModal(firstEvt);
elementsById['btn-timeline-detail-edit'].dispatchEvent('click');
assert(elementsById['timeline-input-note'].innerHTML.includes('option'), 'Edit Timeline modal must populate note dropdown options');
assert.strictEqual(elementsById['timeline-input-note'].value, firstEvt.noteId || '', 'Edit Timeline modal must preserve linked noteId');

// Adding a new event after editing must NOT overwrite the edited event
const countBeforeAdd = Storage.getTimelineEvents().length;
elementsById['btn-timeline-add'].dispatchEvent('click');
elementsById['timeline-input-year'].value = 'Year 999';
elementsById['timeline-input-title'].value = 'Brand New Epoch';
elementsById['btn-timeline-event-save'].dispatchEvent('click');
assert.strictEqual(Storage.getTimelineEvents().length, countBeforeAdd + 1, 'Adding event after edit must create a NEW event instead of overwriting');
window.closeTimelineView();

// Codex search empty-match recovery (not onboarding prompt)
window.openCodexView();
elementsById['codex-search'].value = 'zzzz-nobody';
window.renderCodex();
assert(elementsById['codex-empty-prompt'].classList.contains('hidden'), 'Non-matching Codex search must NOT show empty-vault onboarding prompt');
assert(elementsById['codex-grid'].innerHTML.includes('Clear Search'), 'Non-matching Codex search must show Clear Search recovery action');
elementsById['codex-search'].value = '';
window.renderCodex();
window.closeCodexView();

// Toast deduplication guard (fixes duplicate tutorial skip toast)
const toastContainer = elementsById['toast-container'];
toastContainer.children = [];
window.showLordSpeyToast('Tutorial completed. Access it anytime via the top guide icon.', 'info');
window.showLordSpeyToast('Tutorial completed. Access it anytime via the top guide icon.', 'info');
assert.strictEqual(toastContainer.children.length, 1, 'Rapid identical duplicate toasts must be deduplicated to 1');

// Dashboard recent cards display word counts
window.renderMainMenuRecent();
assert(elementsById['menu-recent-grid'].innerHTML.includes('menu-recent-meta'), 'Dashboard recent cards must display subtle word count metadata');
console.log('✓ Test 6 Passed: Timeline mobile stream default, edit/add fixes, filter states & toast dedupe verified\n');

console.log('=== ALL AUTHOR POLISH & INTEGRATION TESTS PASSED (100%) ===\n');
