/**
 * LORD SPEY v2.0 AUTOMATED TEST SUITE
 * Verifies:
 * 1. Version 2.0.0 configuration across package.json, build.gradle, and app.js
 * 2. Obsidian-Grade Activity Ribbon DOM, styling, and navigation event hooks
 * 3. Obsidian Workspace Tabs Bar (active document sync, close, new note, view modes)
 * 4. Obsidian Bottom Status Bar (live word/char count, reading time, doc title, backlinks, mode, save indicator, v2.0.0)
 * 5. Universe Starchart & Multi-Tier Cosmic Atlas Template generation
 * 6. Version 2.0 Celebration Launch Announcement ("We finally made it to Version 2.0!")
 * 7. Hardware-accelerated fluid transitions (cubic-bezier(0.16, 1, 0.3, 1))
 */

const fs = require('fs');
const path = require('path');
const assert = require('assert');

console.log('=== RUNNING LORD SPEY v2.0 OBSIDIAN UI & UNIVERSE ATLAS SUITE ===\n');

// 1. Version 2.2.0 Configuration
console.log('--- 1. Version 2.2.0 Configuration Across Ecosystem ---');
const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8'));
assert.strictEqual(pkg.version, '2.2.0', 'package.json must be 2.2.0');

const gradleContent = fs.readFileSync(path.join(__dirname, '..', 'android', 'app', 'build.gradle'), 'utf8');
assert(gradleContent.includes('versionCode 220'), 'build.gradle must have versionCode 220');
assert(gradleContent.includes('versionName "2.2.0"'), 'build.gradle must have versionName "2.2.0"');

const appJsRaw = fs.readFileSync(path.join(__dirname, '..', 'js', 'app.js'), 'utf8');
assert(appJsRaw.includes("const APP_VERSION = '2.2.0'"), 'js/app.js APP_VERSION must be 2.2.0');

const indexHtml = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
assert(indexHtml.includes('css/style.css?v=2.2.0'), 'index.html style.css link must have ?v=2.2.0');
assert(indexHtml.includes('js/app.js?v=2.2.0'), 'index.html app.js link must have ?v=2.2.0');
console.log('✓ v2.2.0 synchronized across package.json, build.gradle, app.js, and index.html');

// 2. Obsidian Activity Ribbon Markup & Controls
console.log('--- 2. Obsidian Activity Ribbon Markup & Controls ---');
assert(indexHtml.includes('id="activity-ribbon"'), 'Missing activity-ribbon in index.html');
assert(indexHtml.includes('id="btn-ribbon-vault"'), 'Missing btn-ribbon-vault in activity-ribbon');
assert(indexHtml.includes('id="btn-ribbon-search"'), 'Missing btn-ribbon-search in activity-ribbon');
assert(indexHtml.includes('id="btn-ribbon-graph"'), 'Missing btn-ribbon-graph in activity-ribbon');
assert(indexHtml.includes('id="btn-ribbon-map"'), 'Missing btn-ribbon-map in activity-ribbon');
assert(indexHtml.includes('id="btn-ribbon-timeline"'), 'Missing btn-ribbon-timeline in activity-ribbon');
assert(indexHtml.includes('id="btn-ribbon-codex"'), 'Missing btn-ribbon-codex in activity-ribbon');
assert(indexHtml.includes('id="btn-ribbon-sprint"'), 'Missing btn-ribbon-sprint in activity-ribbon');
assert(indexHtml.includes('id="btn-ribbon-help"'), 'Missing btn-ribbon-help in activity-ribbon');
assert(indexHtml.includes('id="btn-ribbon-settings"'), 'Missing btn-ribbon-settings in activity-ribbon');
console.log('✓ Obsidian Activity Ribbon verified with all 9 dedicated navigation buttons');

// 3. Obsidian Workspace Tabs Bar
console.log('--- 3. Obsidian Workspace Tabs Bar Markup ---');
assert(indexHtml.includes('id="workspace-tabs-bar"'), 'Missing workspace-tabs-bar in index.html');
assert(indexHtml.includes('id="active-tab-title"'), 'Missing active-tab-title in workspace-tabs-bar');
assert(indexHtml.includes('id="btn-tab-close"'), 'Missing btn-tab-close in workspace-tabs-bar');
assert(indexHtml.includes('id="btn-tab-new"'), 'Missing btn-tab-new in workspace-tabs-bar');
assert(indexHtml.includes('id="btn-tab-reading-mode"'), 'Missing btn-tab-reading-mode in workspace-tabs-bar');
assert(indexHtml.includes('id="btn-tab-split"'), 'Missing btn-tab-split in workspace-tabs-bar');
assert(indexHtml.includes('id="btn-tab-outline"'), 'Missing btn-tab-outline in workspace-tabs-bar');
console.log('✓ Obsidian Workspace Tabs Bar verified with active tab sync and pane actions');

// 4. Obsidian Bottom Status Bar
console.log('--- 4. Obsidian Bottom Status Bar Markup ---');
assert(indexHtml.includes('id="workspace-status-bar"'), 'Missing workspace-status-bar in index.html');
assert(indexHtml.includes('id="sb-word-count"'), 'Missing sb-word-count in status-bar');
assert(indexHtml.includes('id="sb-char-count"'), 'Missing sb-char-count in status-bar');
assert(indexHtml.includes('id="sb-read-time"'), 'Missing sb-read-time in status-bar');
assert(indexHtml.includes('id="sb-doc-name"'), 'Missing sb-doc-name in status-bar');
assert(indexHtml.includes('id="sb-backlink-count"'), 'Missing sb-backlink-count in status-bar');
assert(indexHtml.includes('id="sb-mode"'), 'Missing sb-mode in status-bar');
assert(indexHtml.includes('id="sb-save-status"'), 'Missing sb-save-status in status-bar');
assert(indexHtml.includes('id="sb-version"'), 'Missing sb-version in status-bar');
assert(indexHtml.includes('v2.2.0'), 'Status bar must display v2.2.0');
console.log('✓ Obsidian Status Bar verified with live metrics, backlinks, mode, and v2.2.0 badge');

// 5. Universe Starchart & Mapping Controls
console.log('--- 5. Universe Starchart & Mapping Controls ---');
assert(indexHtml.includes('class="map-tier-segmented"'), 'Missing map-tier-segmented in index.html');
assert(indexHtml.includes('id="tier-btn-galaxy"'), 'Missing tier-btn-galaxy in map-tier-segmented');
assert(indexHtml.includes('id="tier-btn-system"'), 'Missing tier-btn-system in map-tier-segmented');
assert(indexHtml.includes('id="tier-btn-world"'), 'Missing tier-btn-world in map-tier-segmented');
assert(indexHtml.includes('id="tier-btn-local"'), 'Missing tier-btn-local in map-tier-segmented');
assert(indexHtml.includes('id="btn-generate-universe-map"'), 'Missing btn-generate-universe-map in index.html');

const storageJsRaw = fs.readFileSync(path.join(__dirname, '..', 'js', 'storage.js'), 'utf8');
assert(storageJsRaw.includes('generateUniverseStarchartTemplate'), 'Storage must implement generateUniverseStarchartTemplate');
console.log('✓ Universe Starchart template generator and multi-tier controls verified');

// 6. Fluid Hardware-Accelerated CSS Transitions
console.log('--- 6. Fluid Hardware-Accelerated CSS Transitions ---');
const styleCss = fs.readFileSync(path.join(__dirname, '..', 'css', 'style.css'), 'utf8');
assert(styleCss.includes('.activity-ribbon'), 'style.css must style .activity-ribbon');
assert(styleCss.includes('.workspace-tabs-bar'), 'style.css must style .workspace-tabs-bar');
assert(styleCss.includes('.workspace-status-bar'), 'style.css must style .workspace-status-bar');
assert(styleCss.includes('.map-tier-segmented'), 'style.css must style .map-tier-segmented');
assert(styleCss.includes('cubic-bezier(0.16, 1, 0.3, 1)'), 'style.css must include fluid 60fps cubic-bezier curves');
console.log('✓ Obsidian interface styling and fluid transitions verified');

// 7. Version 2.2.0 Celebration Modal & Docked Non-Overlay Architecture
console.log('--- 7. Version 2.2.0 Celebration Launch Announcement & Docked Workspace ---');
assert(appJsRaw.includes('We finally made it to Version 2.2.0!'), 'app.js must proclaim "We finally made it to Version 2.2.0!"');
assert(appJsRaw.includes('lordspey_v2_2_0_seen'), 'app.js must check lordspey_v2_2_0_seen for auto-popup on launch');
assert(appJsRaw.includes('function setActiveWorkspaceView(viewName)'), 'app.js must implement setActiveWorkspaceView for non-overlay docked navigation');
assert(!appJsRaw.includes('THE ASHEN HIGHLANDS'), 'Default map must not hardcode fake country continents');
assert(appJsRaw.includes('UNIVERSE NEXUS'), 'Default map must render Universe Starchart scale');
console.log('✓ "We finally made it to Version 2.2.0!" celebration popup & docked Obsidian views verified');

// 8. Storage Universe Starchart Execution Test
console.log('--- 8. Storage Universe Starchart Functional Test ---');
const mockStorage = {};
global.localStorage = {
  getItem: k => mockStorage[k] || null,
  setItem: (k, v) => { mockStorage[k] = String(v); },
  removeItem: k => { delete mockStorage[k]; }
};

const StorageModule = eval(`(function() {\n${storageJsRaw}\nreturn Storage;\n})()`);
const universe = StorageModule.generateUniverseStarchartTemplate();
assert.strictEqual(universe.tier, 'galaxy', 'Universe root must be tier galaxy');
assert.strictEqual(universe.id, 'universe-root', 'Universe root id must be universe-root');

const registry = StorageModule.getMapRegistry();
assert(registry.some(m => m.id === 'universe-root'), 'Registry must contain universe-root');
assert(registry.some(m => m.id === 'sys-solitude' && m.tier === 'system'), 'Registry must contain sys-solitude');
assert(registry.some(m => m.id === 'world-aethelgard' && m.tier === 'world'), 'Registry must contain world-aethelgard');

const pins = StorageModule.getAllMapPins('universe-root');
assert(pins.length >= 3, 'Universe root must have celestial pins');
assert(pins.some(p => p.pinType === 'star' && p.subMapId === 'sys-solitude'), 'Must have star pin linking to solar system');
assert(pins.some(p => p.pinType === 'jump_gate'), 'Must have jump gate pin');

const solPins = StorageModule.getAllMapPins('sys-solitude');
assert(solPins.some(p => p.pinType === 'planet' && p.subMapId === 'world-aethelgard'), 'Solitude system must link to habitable planet');
console.log('✓ Storage.generateUniverseStarchartTemplate() functional test passed');

// 9. Redesigned UI, Luminescent Graph Nodes, Map Floating HUD Docks & Bento Settings
console.log('--- 9. Redesigned UI, Graph Nodes, Map HUD Docks & Bento Settings ---');
assert(indexHtml.includes('id="dashboard-writing-pulse"'), 'Missing #dashboard-writing-pulse in index.html');
assert(indexHtml.includes('id="pulse-total-words"'), 'Missing #pulse-total-words in index.html');
assert(indexHtml.includes('id="pulse-total-chapters"'), 'Missing #pulse-total-chapters in index.html');
assert(indexHtml.includes('id="pulse-total-lore"'), 'Missing #pulse-total-lore in index.html');
assert(indexHtml.includes('class="map-floating-filter-dock"'), 'Missing .map-floating-filter-dock in index.html');
assert(indexHtml.includes('class="map-floating-telemetry-dock"'), 'Missing .map-floating-telemetry-dock in index.html');
assert(indexHtml.includes('id="settings-search-input"'), 'Missing #settings-search-input in index.html');
assert(indexHtml.includes('id="settings-search-empty"'), 'Missing #settings-search-empty in index.html');
assert(indexHtml.includes('id="settings-typography-preview"'), 'Missing #settings-typography-preview in index.html');
assert(indexHtml.includes('id="settings-typography-sample"'), 'Missing #settings-typography-sample in index.html');
assert(indexHtml.includes('id="settings-typography-meta"'), 'Missing #settings-typography-meta in index.html');

assert(appJsRaw.includes('MAP_PIN_GLYPHS'), 'app.js must define MAP_PIN_GLYPHS for semantic landmark icons');
assert(appJsRaw.includes('map-pin-glyph'), 'renderMapPins() must render .map-pin-glyph inside .map-pin-dot');
assert(appJsRaw.includes('updateSettingsTypographyPreview'), 'app.js must implement updateSettingsTypographyPreview()');
assert(appJsRaw.includes('filterSettingsGroups'), 'app.js must implement filterSettingsGroups()');
assert(appJsRaw.includes('sphereGrad'), 'drawLivingGalaxy() must render 3D jewel sphere radial gradients on nodes');
assert(appJsRaw.includes('haloGrad'), 'drawLivingGalaxy() must render radial corona halos on category hubs');
assert(appJsRaw.includes('entSphereGrad'), 'drawLivingGalaxy() must render 3D jewel sphere radial gradients on manual entity nodes');
assert(appJsRaw.includes('codexAuraGrad'), 'renderCodexWeb() must render radial aura halos on character web nodes');
assert(appJsRaw.includes('codexCoreGrad'), 'renderCodexWeb() must render 3D jewel core spheres on character web nodes');

assert(styleCss.includes('.dashboard-writing-pulse'), 'style.css must style .dashboard-writing-pulse');
assert(styleCss.includes('.map-floating-filter-dock'), 'style.css must style .map-floating-filter-dock');
assert(styleCss.includes('.map-viewport.paint-mode-active .map-floating-filter-dock'), 'style.css must shift .map-floating-filter-dock below #map-studio-toolbar in paint mode');
assert(styleCss.includes('.map-floating-telemetry-dock'), 'style.css must style .map-floating-telemetry-dock');
assert(styleCss.includes('.map-pin-glyph'), 'style.css must style .map-pin-glyph');
assert(styleCss.includes('transform: rotate(45deg)'), 'style.css must counter-rotate .map-pin-glyph by 45deg against .map-pin-head');
assert(styleCss.includes('.settings-typography-preview'), 'style.css must style .settings-typography-preview');
assert(styleCss.includes('.settings-search-empty'), 'style.css must style .settings-search-empty');
console.log('✓ Dashboard Writing Pulse, Luminescent Graph & Codex Nodes, Map HUD Docks & Bento Settings verified');

// 10. Material Design 3 + Google Docs Page Sheet + Release Broadcast Center + Custom World Builder Audit
console.log('--- 10. Material Design 3, Google Docs Page Sheet, Broadcast Center & Map World Builder ---');
// 10a. Material Design 3 tokens & Google Docs Page Sheet toggle
assert(indexHtml.includes('id="btn-page-layout"'), 'Missing #btn-page-layout in workspace-tabs-bar');
assert(styleCss.includes('--md-sys-color-surface'), 'style.css must define Material Design 3 --md-sys-color-surface token');
assert(styleCss.includes('--md-sys-color-primary'), 'style.css must define Material Design 3 --md-sys-color-primary token');
assert(styleCss.includes('--md-sys-elevation-1'), 'style.css must define Material Design 3 --md-sys-elevation-1 token');
assert(styleCss.includes('--md-sys-shape-corner-full'), 'style.css must define Material Design 3 --md-sys-shape-corner-full token');
assert(styleCss.includes('.editor-area.page-sheet-mode'), 'style.css must style Google Docs .editor-area.page-sheet-mode');
assert(appJsRaw.includes('function applyPageLayoutMode(mode)'), 'app.js must implement applyPageLayoutMode(mode)');

// 10b. Material Design 3 Release & Update Broadcast Center
assert(indexHtml.includes('id="update-broadcast-studio"'), 'Missing #update-broadcast-studio in Settings');
assert(indexHtml.includes('id="broadcast-version-input"'), 'Missing #broadcast-version-input');
assert(indexHtml.includes('id="broadcast-channel-select"'), 'Missing #broadcast-channel-select');
assert(indexHtml.includes('id="broadcast-title-input"'), 'Missing #broadcast-title-input');
assert(indexHtml.includes('id="broadcast-notes-input"'), 'Missing #broadcast-notes-input');
assert(indexHtml.includes('id="btn-broadcast-autofill"'), 'Missing #btn-broadcast-autofill');
assert(indexHtml.includes('id="btn-broadcast-preview"'), 'Missing #btn-broadcast-preview');
assert(indexHtml.includes('id="btn-broadcast-copy-manifest"'), 'Missing #btn-broadcast-copy-manifest');
assert(indexHtml.includes('id="btn-broadcast-send"'), 'Missing #btn-broadcast-send');
assert(indexHtml.includes('id="broadcast-status-panel"'), 'Missing #broadcast-status-panel');
assert(indexHtml.includes('id="settings-btn-open-broadcaster-guides"'), 'Missing #settings-btn-open-broadcaster-guides');
assert(appJsRaw.includes('window.broadcastLordSpeyUpdate = executeBroadcastUpdate'), 'app.js must expose window.broadcastLordSpeyUpdate');
assert(styleCss.includes('.update-broadcast-studio'), 'style.css must style .update-broadcast-studio');

// 10c. Map Custom World & Universe Builder Bugfixes & Enhancements
assert(indexHtml.includes('id="btn-atlas-edit-map"'), 'Missing #btn-atlas-edit-map (Edit Realm) button');
assert(indexHtml.includes('id="btn-map-quick-region"'), 'Missing #btn-map-quick-region (+ Territory) button');
assert(indexHtml.includes('id="map-region-placement-hint"'), 'Missing #map-region-placement-hint banner');
assert(indexHtml.includes('id="btn-map-finish-region"'), 'Missing #btn-map-finish-region button');
assert(indexHtml.includes('id="btn-map-cancel-region"'), 'Missing #btn-map-cancel-region button');
assert(indexHtml.includes('data-biome="kingdoms"'), 'Missing Shattered Kingdoms biome preset');
assert(indexHtml.includes('data-biome="ringedplanet"'), 'Missing Ringed Planet & Moons biome preset');
assert(indexHtml.includes('value="oceanic-azure"'), 'Missing Oceanic Azure map backdrop theme');
assert(indexHtml.includes('value="obsidian-grid"'), 'Missing Obsidian Tactical Grid map backdrop theme');
assert(appJsRaw.includes('function isMapHudElement(target)'), 'app.js must implement isMapHudElement(target) to prevent HUD click bleed');
assert(appJsRaw.includes('function updateMapRegionDrawingUI()'), 'app.js must implement updateMapRegionDrawingUI()');
assert(appJsRaw.includes('function finishMapRegionDrawing()'), 'app.js must implement finishMapRegionDrawing()');
assert(styleCss.includes('.map-region-draft-poly'), 'style.css must style .map-region-draft-poly');
assert(styleCss.includes('.map-region-draft-vertex'), 'style.css must style .map-region-draft-vertex');

// Verify Storage multi-map isolation and title/name consistency
for (const k of Object.keys(mockStorage)) delete mockStorage[k];
const cleanReg = StorageModule.getMapRegistry();
assert.strictEqual(cleanReg.length, 1, 'Fresh registry must contain 1 default root map');
assert.strictEqual(cleanReg[0].title, 'Known Realm', 'Default root map must have title populated so dropdown is never blank');
assert.strictEqual(cleanReg[0].name, 'Known Realm', 'Default root map must have name populated');

// Customize root map and ensure newly created sub-map is NOT contaminated by root map's shape/theme
StorageModule.saveMap({ shape: 'oval', width: 2400, height: 1000, celestialTheme: 'nebula' });
const subWorld = StorageModule.saveMapToRegistry({
  title: 'Aurelia Prime',
  tier: 'world',
  parentId: 'default-map',
  celestialTheme: 'oceanic-azure'
});
const subWorldData = StorageModule.getMap(subWorld.id);
assert.strictEqual(subWorldData.title, 'Aurelia Prime', 'Sub-map must preserve its own title');
assert.strictEqual(subWorldData.celestialTheme, 'oceanic-azure', 'Sub-map must preserve its own backdrop theme without root contamination');
assert.strictEqual(subWorldData.shape, 'landscape', 'Sub-map must start with clean default landscape shape rather than inheriting active root map oval shape');

// 10d. Apple Cupertino Landing Page verification
const docsIndexHtml = fs.readFileSync(path.join(__dirname, '..', 'docs', 'index.html'), 'utf8');
const docsLandingCss = fs.readFileSync(path.join(__dirname, '..', 'docs', 'css', 'landing.css'), 'utf8');
assert(docsIndexHtml.includes('class="section section-light"'), 'docs/index.html must include alternating Apple alabaster light editorial sections');
assert(docsIndexHtml.includes('class="mockup-doc-sheet"'), 'docs/index.html showcase must depict Google Docs Page Sheet inside Obsidian Vault');
assert(docsLandingCss.includes('--apple-blue: #0071e3'), 'docs/css/landing.css must define signature Apple Blue CTA token');
assert(docsLandingCss.includes('.mockup-doc-sheet'), 'docs/css/landing.css must style .mockup-doc-sheet');
assert(docsLandingCss.includes('saturate(180%) blur(20px)'), 'docs/css/landing.css must style Apple frosted translucent global navigation');
console.log('✓ Material Design 3, Google Docs Page Sheet, Broadcast Center, Map World Builder & Apple Landing Page verified');

console.log('\n=== ALL v2.0 OBSIDIAN UI & UNIVERSE ATLAS TESTS PASSED (100%) ===\n');

