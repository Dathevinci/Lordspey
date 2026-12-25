/* ══════════════════════════════════════════════════════════════════════════════
   Lord Spey — Map Creator Pro & Procedural Cartography Engine (v2.2.0)
   Zero-dependency deterministic fBm procedural world/universe cartographer,
   Guided 1-Click Map Creation Wizard, Grid/Compass/Scale Overlays,
   Interactive Typography Labels, Curved Vector Routes, Distance Ruler,
   High-Res Composite PNG Export, and Clutter-Free PC & Mobile HUD.
   ══════════════════════════════════════════════════════════════════════════════ */
(function (root) {
  'use strict';

  const STORAGE_PREFIX = 'lordspey_map_pro_v1_';

  const DEFAULT_OVERLAY = {
    gridType: 'none', // 'none' | 'square' | 'hex' | 'polar'
    gridSize: 80,
    gridOpacity: 0.24,
    showCompass: true,
    showScaleBar: true,
    scaleUnit: 'leagues', // 'leagues' | 'miles' | 'km' | 'au' | 'ly' | 'meters'
    mapWidthInUnits: 1200
  };

  const ROUTE_STYLES = {
    trade: {
      id: 'trade',
      label: 'Trade Road',
      color: '#d99b43',
      width: 3,
      dash: [10, 6],
      glow: false
    },
    river: {
      id: 'river',
      label: 'River',
      color: '#38bdf8',
      width: 3.5,
      dash: [],
      glow: false
    },
    hyperlane: {
      id: 'hyperlane',
      label: 'Hyperlane',
      color: '#38bdf8',
      width: 2.5,
      dash: [12, 5],
      glow: true
    },
    warfront: {
      id: 'warfront',
      label: 'War Front',
      color: '#ef4444',
      width: 3.2,
      dash: [8, 5],
      glow: false
    },
    sealane: {
      id: 'sealane',
      label: 'Sea Lane',
      color: '#7dd3fc',
      width: 2,
      dash: [3, 7],
      glow: false
    }
  };

  const LABEL_PRESETS = {
    kingdom: {
      id: 'kingdom',
      label: 'Kingdom / Realm',
      size: 24,
      color: '#f5e6c8',
      darkInkColor: '#2e1f12',
      uppercase: true,
      italic: false,
      font: 'Cinzel, Playfair Display, Georgia, serif',
      weight: '700',
      tracking: 0.22
    },
    ocean: {
      id: 'ocean',
      label: 'Ocean / Sea',
      size: 18,
      color: '#93c5fd',
      darkInkColor: '#3a5a75',
      uppercase: false,
      italic: true,
      font: 'Lora, Georgia, serif',
      weight: '500',
      tracking: 0.16
    },
    city: {
      id: 'city',
      label: 'City / Landmark',
      size: 14,
      color: '#f8fafc',
      darkInkColor: '#1f2937',
      uppercase: false,
      italic: false,
      font: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif',
      weight: '600',
      tracking: 0.04
    },
    sector: {
      id: 'sector',
      label: 'Sector / System',
      size: 14,
      color: '#7dd3fc',
      darkInkColor: '#0369a1',
      uppercase: true,
      italic: false,
      font: 'JetBrains Mono, monospace',
      weight: '600',
      tracking: 0.14
    },
    mountain: {
      id: 'mountain',
      label: 'Mountain / Region',
      size: 15,
      color: '#e2e8f0',
      darkInkColor: '#4a3a2a',
      uppercase: false,
      italic: true,
      font: 'Lora, Georgia, serif',
      weight: '600',
      tracking: 0.1
    }
  };

  const TEMPLATES = [
    {
      id: 'continent',
      name: 'Fantasy Continent',
      badge: 'World',
      tier: 'world',
      defaultTheme: 'standard-parchment',
      defaultShape: 'landscape',
      defaultGrid: 'none',
      defaultUnit: 'leagues',
      defaultWidthUnits: 1200,
      defaultTitle: 'Aethelgard Continent',
      desc: 'Organic fBm coastlines, shallow shelves, mountain chains, winding rivers & forests.'
    },
    {
      id: 'archipelago',
      name: 'Island Archipelago',
      badge: 'World',
      tier: 'world',
      defaultTheme: 'oceanic-azure',
      defaultShape: 'landscape',
      defaultGrid: 'none',
      defaultUnit: 'leagues',
      defaultWidthUnits: 800,
      defaultTitle: 'Shattered Isles',
      desc: 'Volcanic island arcs, turquoise lagoons, bathymetry rings & maritime sea lanes.'
    },
    {
      id: 'kingdoms',
      name: 'Political Kingdoms',
      badge: 'Realm',
      tier: 'world',
      defaultTheme: 'standard-parchment',
      defaultShape: 'parchment',
      defaultGrid: 'hex',
      defaultUnit: 'miles',
      defaultWidthUnits: 1600,
      defaultTitle: 'The Five Crowns',
      desc: 'Sovereign provinces separated by alpine ridges, dashed borders & trade roads.'
    },
    {
      id: 'galaxy',
      name: 'Universe / Galaxy',
      badge: 'Universe',
      tier: 'galaxy',
      defaultTheme: 'cosmic-void',
      defaultShape: 'ultrawide',
      defaultGrid: 'polar',
      defaultUnit: 'ly',
      defaultWidthUnits: 100000,
      defaultTitle: 'Andromeda Expanse',
      desc: 'Spiral arm starfields, luminous nebula dust clouds & jump-gate hyperlanes.'
    },
    {
      id: 'starsystem',
      name: 'Star System',
      badge: 'System',
      tier: 'system',
      defaultTheme: 'nebula',
      defaultShape: 'square',
      defaultGrid: 'polar',
      defaultUnit: 'au',
      defaultWidthUnits: 60,
      defaultTitle: 'Solis Prime System',
      desc: 'Central luminary, habitable Goldilocks zone, elliptical orbits, ringed giants & belt.'
    },
    {
      id: 'city',
      name: 'City / Citadel',
      badge: 'Local',
      tier: 'local',
      defaultTheme: 'standard-parchment',
      defaultShape: 'square',
      defaultGrid: 'square',
      defaultUnit: 'meters',
      defaultWidthUnits: 1800,
      defaultTitle: 'Citadel of Dawn',
      desc: 'Fortified curtain walls, bastion towers, radial districts, avenues & river canal.'
    },
    {
      id: 'blank',
      name: 'Blank Custom Canvas',
      badge: 'Custom',
      tier: 'world',
      defaultTheme: 'obsidian-grid',
      defaultShape: 'landscape',
      defaultGrid: 'square',
      defaultUnit: 'miles',
      defaultWidthUnits: 1000,
      defaultTitle: 'Uncharted Realm',
      desc: 'Clean cartographic sheet ready for freehand painting, pins, routes & custom labels.'
    }
  ];

  const THEMES = [
    { id: 'standard-parchment', name: 'Parchment Atlas', swatch: '#d9c398', lightBg: true },
    { id: 'oceanic-azure', name: 'Oceanic Azure', swatch: '#1d6996', lightBg: false },
    { id: 'cosmic-void', name: 'Cosmic Void', swatch: '#0e1b3d', lightBg: false },
    { id: 'nebula', name: 'Interstellar Nebula', swatch: '#6d28d9', lightBg: false },
    { id: 'obsidian-grid', name: 'Obsidian Tactical', swatch: '#1e293b', lightBg: false }
  ];

  // ══════════════════════════════════════════════════════════════════════════════
  // 1. Deterministic PRNG, Value Noise & fBm Procedural Math Engine
  // ══════════════════════════════════════════════════════════════════════════════

  function hashSeed(seed) {
    const str = String(seed === undefined || seed === null || seed === '' ? 4219 : seed);
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h || 1337;
  }

  function createPRNG(seed) {
    let a = hashSeed(seed);
    return function next() {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function createNoise2D(seed) {
    const rng = createPRNG(seed);
    const perm = new Uint8Array(512);
    const vals = new Float32Array(256);
    for (let i = 0; i < 256; i++) {
      perm[i] = i;
      vals[i] = rng();
    }
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      const tmp = perm[i];
      perm[i] = perm[j];
      perm[j] = tmp;
    }
    for (let i = 0; i < 256; i++) {
      perm[i + 256] = perm[i];
    }

    function fade(t) {
      return t * t * t * (t * (t * 6 - 15) + 10);
    }

    function lerp(a, b, t) {
      return a + t * (b - a);
    }

    function sample(x, y) {
      const xi = Math.floor(x);
      const yi = Math.floor(y);
      const xf = x - xi;
      const yf = y - yi;
      const X = xi & 255;
      const Y = yi & 255;
      const u = fade(xf);
      const v = fade(yf);

      const aa = vals[perm[perm[X] + Y]];
      const ba = vals[perm[perm[X + 1] + Y]];
      const ab = vals[perm[perm[X] + Y + 1]];
      const bb = vals[perm[perm[X + 1] + Y + 1]];

      return lerp(lerp(aa, ba, u), lerp(ab, bb, u), v);
    }

    function fbm(x, y, octaves, persistence, lacunarity) {
      const oct = octaves || 5;
      const pers = persistence || 0.5;
      const lac = lacunarity || 2.05;
      let total = 0;
      let amp = 1;
      let freq = 1;
      let maxAmp = 0;
      for (let i = 0; i < oct; i++) {
        total += sample(x * freq, y * freq) * amp;
        maxAmp += amp;
        amp *= pers;
        freq *= lac;
      }
      return total / (maxAmp || 1);
    }

    function ridged(x, y, octaves) {
      const oct = octaves || 4;
      let total = 0;
      let amp = 0.5;
      let freq = 1;
      let maxAmp = 0;
      for (let i = 0; i < oct; i++) {
        const n = 1 - Math.abs(sample(x * freq, y * freq) * 2 - 1);
        total += n * n * amp;
        maxAmp += amp;
        amp *= 0.5;
        freq *= 2.1;
      }
      return total / (maxAmp || 1);
    }

    return { sample, fbm, ridged };
  }

  function clamp(v, min, max) {
    return v < min ? min : (v > max ? max : v);
  }

  function mixRgb(a, b, t) {
    const k = clamp(t, 0, 1);
    return [
      Math.round(a[0] + (b[0] - a[0]) * k),
      Math.round(a[1] + (b[1] - a[1]) * k),
      Math.round(a[2] + (b[2] - a[2]) * k)
    ];
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // 2. Per-Map Isolated Persistence (keyed strictly by mapId)
  // ══════════════════════════════════════════════════════════════════════════════

  function getActiveMapIdSafe(explicitMapId) {
    if (explicitMapId) return String(explicitMapId);
    try {
      if (typeof Storage !== 'undefined' && Storage && typeof Storage.getActiveMapId === 'function') {
        return Storage.getActiveMapId() || 'default';
      }
    } catch (_) {}
    return 'default';
  }

  function getMapStorageKey(mapId) {
    return `${STORAGE_PREFIX}${getActiveMapIdSafe(mapId)}`;
  }

  function readProState(mapId) {
    const key = getMapStorageKey(mapId);
    try {
      if (typeof localStorage !== 'undefined' && localStorage) {
        const raw = localStorage.getItem(key);
        if (raw) {
          const parsed = JSON.parse(raw);
          return {
            overlay: Object.assign({}, DEFAULT_OVERLAY, parsed.overlay || {}),
            labels: Array.isArray(parsed.labels) ? parsed.labels : [],
            routes: Array.isArray(parsed.routes) ? parsed.routes : [],
            meta: parsed.meta || null
          };
        }
      }
    } catch (_) {}
    return {
      overlay: Object.assign({}, DEFAULT_OVERLAY),
      labels: [],
      routes: [],
      meta: null
    };
  }

  function writeProState(state, mapId) {
    const key = getMapStorageKey(mapId);
    try {
      if (typeof localStorage !== 'undefined' && localStorage) {
        localStorage.setItem(key, JSON.stringify({
          overlay: Object.assign({}, DEFAULT_OVERLAY, state.overlay || {}),
          labels: Array.isArray(state.labels) ? state.labels : [],
          routes: Array.isArray(state.routes) ? state.routes : [],
          meta: state.meta || null
        }));
      }
    } catch (err) {
      if (typeof console !== 'undefined' && console.warn) {
        console.warn('MapCreatorPro: Unable to persist pro state', err);
      }
    }
  }

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
  }

  function getOverlayOptions(mapId) {
    return Object.assign({}, DEFAULT_OVERLAY, readProState(mapId).overlay);
  }

  function setOverlayOptions(opts, mapId) {
    const targetId = getActiveMapIdSafe(mapId);
    const state = readProState(targetId);
    state.overlay = Object.assign({}, DEFAULT_OVERLAY, state.overlay, opts || {});
    state.overlay.gridSize = clamp(Number(state.overlay.gridSize) || 80, 32, 240);
    state.overlay.gridOpacity = clamp(Number(state.overlay.gridOpacity) || 0.24, 0.05, 0.75);
    state.overlay.mapWidthInUnits = Math.max(1, Number(state.overlay.mapWidthInUnits) || 1200);
    writeProState(state, targetId);
    if (targetId === getActiveMapIdSafe()) {
      refreshOverlay(targetId);
    }
    return state.overlay;
  }

  function getLabels(mapId) {
    return readProState(mapId).labels.map(l => Object.assign({}, l));
  }

  function addLabel(label, mapId) {
    const targetId = getActiveMapIdSafe(mapId);
    const state = readProState(targetId);
    const preset = LABEL_PRESETS[label && label.style] || LABEL_PRESETS.kingdom;
    const item = {
      id: (label && label.id) || uid('lbl'),
      x: clamp(Number(label && label.x !== undefined ? label.x : 50), 1, 99),
      y: clamp(Number(label && label.y !== undefined ? label.y : 50), 1, 99),
      text: String((label && label.text) || 'Unnamed Region').trim() || 'Unnamed Region',
      style: preset.id,
      size: clamp(Number(label && label.size) || preset.size, 10, 56),
      color: (label && label.color) || preset.color,
      rotation: clamp(Number(label && label.rotation) || 0, -45, 45)
    };
    state.labels.push(item);
    writeProState(state, targetId);
    if (targetId === getActiveMapIdSafe()) {
      renderLabelsLayer(targetId);
    }
    return Object.assign({}, item);
  }

  function updateLabel(labelId, patch, mapId) {
    const targetId = getActiveMapIdSafe(mapId);
    const state = readProState(targetId);
    const idx = state.labels.findIndex(l => l.id === labelId);
    if (idx === -1) return null;
    const next = Object.assign({}, state.labels[idx], patch || {});
    if (patch && patch.x !== undefined) next.x = clamp(Number(patch.x), 1, 99);
    if (patch && patch.y !== undefined) next.y = clamp(Number(patch.y), 1, 99);
    if (patch && patch.size !== undefined) next.size = clamp(Number(patch.size), 10, 56);
    if (patch && patch.rotation !== undefined) next.rotation = clamp(Number(patch.rotation), -45, 45);
    if (patch && patch.text !== undefined) next.text = String(patch.text).trim() || state.labels[idx].text;
    state.labels[idx] = next;
    writeProState(state, targetId);
    if (targetId === getActiveMapIdSafe()) {
      renderLabelsLayer(targetId);
    }
    return Object.assign({}, next);
  }

  function deleteLabel(labelId, mapId) {
    const targetId = getActiveMapIdSafe(mapId);
    const state = readProState(targetId);
    const before = state.labels.length;
    state.labels = state.labels.filter(l => l.id !== labelId);
    writeProState(state, targetId);
    if (targetId === getActiveMapIdSafe()) {
      renderLabelsLayer(targetId);
    }
    return state.labels.length < before;
  }

  function getRoutes(mapId) {
    return readProState(mapId).routes.map(r => Object.assign({}, r, {
      points: Array.isArray(r.points) ? r.points.map(p => ({ x: p.x, y: p.y })) : []
    }));
  }

  function addRoute(route, mapId) {
    const targetId = getActiveMapIdSafe(mapId);
    const state = readProState(targetId);
    const styleMeta = ROUTE_STYLES[route && route.style] || ROUTE_STYLES.trade;
    const rawPts = Array.isArray(route && route.points) ? route.points : [];
    if (rawPts.length < 2) return null;
    const points = rawPts.map(p => ({
      x: clamp(Number(p.x) || 0, 0, 100),
      y: clamp(Number(p.y) || 0, 0, 100)
    }));
    const item = {
      id: (route && route.id) || uid('rte'),
      name: String((route && route.name) || styleMeta.label).trim() || styleMeta.label,
      style: styleMeta.id,
      color: (route && route.color) || styleMeta.color,
      width: clamp(Number(route && route.width) || styleMeta.width, 1, 12),
      curved: route && route.curved !== undefined ? !!route.curved : true,
      points
    };
    state.routes.push(item);
    writeProState(state, targetId);
    if (targetId === getActiveMapIdSafe()) {
      renderRoutesSvg(targetId);
    }
    return Object.assign({}, item);
  }

  function deleteRoute(routeId, mapId) {
    const targetId = getActiveMapIdSafe(mapId);
    const state = readProState(targetId);
    const before = state.routes.length;
    state.routes = state.routes.filter(r => r.id !== routeId);
    writeProState(state, targetId);
    if (targetId === getActiveMapIdSafe()) {
      renderRoutesSvg(targetId);
    }
    return state.routes.length < before;
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // 3. Distance Measurement Engine
  // ══════════════════════════════════════════════════════════════════════════════

  function getCanvasDimensions() {
    if (typeof document !== 'undefined' && document.getElementById) {
      const c = document.getElementById('map-canvas');
      if (c && c.width && c.height) {
        return { width: c.width, height: c.height };
      }
    }
    try {
      if (typeof Storage !== 'undefined' && Storage && typeof Storage.getMap === 'function') {
        const m = Storage.getMap();
        if (m && m.width && m.height) return { width: m.width, height: m.height };
      }
    } catch (_) {}
    return { width: 1600, height: 1000 };
  }

  function measureDistance(p1, p2, options) {
    const opts = options || {};
    const mapId = opts.mapId || getActiveMapIdSafe();
    const overlay = getOverlayOptions(mapId);
    const dims = (opts.width && opts.height)
      ? { width: opts.width, height: opts.height }
      : getCanvasDimensions();

    const unit = opts.scaleUnit || overlay.scaleUnit || 'leagues';
    const mapWidthInUnits = Math.max(1, Number(opts.mapWidthInUnits || overlay.mapWidthInUnits) || 1200);

    let points;
    if (Array.isArray(p1)) {
      points = p1;
    } else if (p1 && p2) {
      points = [p1, p2];
    } else {
      return { percentDistance: 0, pixelDistance: 0, distance: 0, unit, formatted: `0 ${unit}` };
    }

    let pixelDistance = 0;
    let percentDistance = 0;
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1];
      const b = points[i];
      const dxPct = (Number(b.x) || 0) - (Number(a.x) || 0);
      const dyPct = (Number(b.y) || 0) - (Number(a.y) || 0);
      percentDistance += Math.hypot(dxPct, dyPct);
      const dxPx = (dxPct / 100) * dims.width;
      const dyPx = (dyPct / 100) * dims.height;
      pixelDistance += Math.hypot(dxPx, dyPx);
    }

    const unitsPerPixel = mapWidthInUnits / Math.max(1, dims.width);
    const distance = pixelDistance * unitsPerPixel;

    const unitLabels = {
      leagues: 'leagues',
      miles: 'mi',
      km: 'km',
      au: 'AU',
      ly: 'ly',
      meters: 'm'
    };
    const uLabel = unitLabels[unit] || unit;
    const rounded = distance >= 100 ? Math.round(distance).toLocaleString('en-US') :
      (distance >= 10 ? distance.toFixed(1) : distance.toFixed(2));

    return {
      percentDistance: Number(percentDistance.toFixed(2)),
      pixelDistance: Number(pixelDistance.toFixed(1)),
      distance: Number(distance.toFixed(2)),
      unit,
      formatted: `${rounded} ${uLabel}`
    };
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // 4. Procedural World & Universe Cartography Renderer (Zero External Deps!)
  // ══════════════════════════════════════════════════════════════════════════════

  function getPaletteForTheme(theme) {
    switch (theme) {
      case 'standard-parchment':
        return {
          light: true,
          deepWater: [189, 173, 140],
          midWater: [208, 193, 158],
          shelfWater: [223, 210, 178],
          shoreline: [84, 62, 40],
          lowland: [236, 224, 193],
          midland: [219, 200, 158],
          highland: [192, 166, 122],
          mountain: [148, 125, 95],
          peak: [248, 244, 232],
          ink: '#3a291a',
          river: '#49738c',
          forest: '#577045',
          forestDark: '#3f5432',
          mtnLight: '#cbb896',
          mtnDark: '#6b563e',
          gridColor: 'rgba(66, 46, 26, OP)',
          labelInk: '#2e1f12',
          oceanInk: '#4c6578',
          borderInk: 'rgba(72, 52, 32, 0.55)'
        };
      case 'oceanic-azure':
        return {
          light: false,
          deepWater: [9, 30, 58],
          midWater: [16, 56, 98],
          shelfWater: [38, 118, 156],
          shoreline: [125, 211, 252],
          lowland: [48, 96, 68],
          midland: [76, 124, 78],
          highland: [132, 134, 96],
          mountain: [118, 124, 132],
          peak: [232, 240, 248],
          ink: '#bae6fd',
          river: '#60a5fa',
          forest: '#24593c',
          forestDark: '#163d28',
          mtnLight: '#a6b4c2',
          mtnDark: '#475569',
          gridColor: 'rgba(125, 211, 252, OP)',
          labelInk: '#f8fafc',
          oceanInk: '#93c5fd',
          borderInk: 'rgba(125, 211, 252, 0.36)'
        };
      case 'nebula':
        return {
          light: false,
          deepWater: [13, 9, 30],
          midWater: [25, 16, 54],
          shelfWater: [58, 36, 102],
          shoreline: [192, 132, 252],
          lowland: [42, 35, 72],
          midland: [66, 52, 104],
          highland: [104, 78, 138],
          mountain: [134, 112, 168],
          peak: [241, 232, 255],
          ink: '#e9d5ff',
          river: '#38bdf8',
          forest: '#2e5e68',
          forestDark: '#1c3d47',
          mtnLight: '#c4b5fd',
          mtnDark: '#4c1d95',
          gridColor: 'rgba(192, 132, 252, OP)',
          labelInk: '#f5f3ff',
          oceanInk: '#c4b5fd',
          borderInk: 'rgba(192, 132, 252, 0.34)'
        };
      case 'obsidian-grid':
        return {
          light: false,
          deepWater: [10, 14, 22],
          midWater: [16, 23, 36],
          shelfWater: [28, 40, 58],
          shoreline: [148, 163, 184],
          lowland: [34, 44, 58],
          midland: [50, 62, 80],
          highland: [74, 88, 108],
          mountain: [108, 122, 140],
          peak: [226, 232, 240],
          ink: '#cbd5e1',
          river: '#38bdf8',
          forest: '#2e5147',
          forestDark: '#1e3830',
          mtnLight: '#94a3b8',
          mtnDark: '#334155',
          gridColor: 'rgba(148, 163, 184, OP)',
          labelInk: '#f1f5f9',
          oceanInk: '#94a3b8',
          borderInk: 'rgba(148, 163, 184, 0.32)'
        };
      case 'cosmic-void':
      default:
        return {
          light: false,
          deepWater: [5, 10, 24],
          midWater: [11, 22, 48],
          shelfWater: [24, 56, 98],
          shoreline: [56, 189, 248],
          lowland: [26, 44, 68],
          midland: [42, 66, 94],
          highland: [72, 96, 124],
          mountain: [112, 134, 158],
          peak: [224, 242, 254],
          ink: '#bae6fd',
          river: '#38bdf8',
          forest: '#225952',
          forestDark: '#143c37',
          mtnLight: '#93c5fd',
          mtnDark: '#1e3a5f',
          gridColor: 'rgba(56, 189, 248, OP)',
          labelInk: '#f0f9ff',
          oceanInk: '#7dd3fc',
          borderInk: 'rgba(56, 189, 248, 0.34)'
        };
    }
  }

  function renderTerrainWorld(ctx, w, h, cfg) {
    const template = cfg.template || 'continent';
    const seed = cfg.seed !== undefined ? cfg.seed : 4219;
    const density = clamp(Number(cfg.density !== undefined ? cfg.density : 52), 15, 85);
    const theme = cfg.theme || 'standard-parchment';
    const pal = getPaletteForTheme(theme);
    const rng = createPRNG(`${template}:${seed}`);
    const noiseElev = createNoise2D(`${seed}:elev`);
    const noiseWarp = createNoise2D(`${seed}:warp`);
    const noiseMoist = createNoise2D(`${seed}:moist`);

    // Offscreen field resolution: high-res silky coastlines on full render, ultra-fast on live preview
    const maxFieldW = cfg.previewOnly ? 220 : 760;
    const fw = Math.min(w, maxFieldW);
    const fh = Math.max(80, Math.round((fw * h) / Math.max(1, w)));
    const elev = new Float32Array(fw * fh);
    const moist = new Float32Array(fw * fh);
    const kingdomId = template === 'kingdoms' ? new Uint8Array(fw * fh) : null;

    // Tectonic centers for continent / archipelago / kingdoms
    const centers = [];
    if (template === 'continent') {
      const count = density > 62 ? 3 : 2;
      for (let i = 0; i < count; i++) {
        const fx = (i + 0.5) / count + (rng() - 0.5) * 0.14;
        const fy = 0.46 + (rng() - 0.5) * 0.22;
        centers.push({
          x: clamp(fx, 0.22, 0.78),
          y: clamp(fy, 0.28, 0.72),
          rx: 0.22 + rng() * 0.12,
          ry: 0.28 + rng() * 0.14
        });
      }
    } else if (template === 'kingdoms') {
      // Broad unified continental landmass + 4-5 Voronoi political realms
      centers.push({ x: 0.5, y: 0.5, rx: 0.44, ry: 0.42 });
      centers.push({ x: 0.30 + rng() * 0.08, y: 0.38 + rng() * 0.12, rx: 0.24, ry: 0.24 });
      centers.push({ x: 0.68 + rng() * 0.08, y: 0.56 - rng() * 0.12, rx: 0.24, ry: 0.24 });
    } else {
      // Archipelago: volcanic island arc + scattered atolls
      const arcCount = Math.round(7 + (density / 100) * 10);
      const phase = rng() * Math.PI * 2;
      for (let i = 0; i < arcCount; i++) {
        const t = i / Math.max(1, arcCount - 1);
        const ax = 0.14 + t * 0.72 + (rng() - 0.5) * 0.14;
        const ay = 0.50 + Math.sin(t * Math.PI * 1.9 + phase) * 0.24 + (rng() - 0.5) * 0.16;
        const rad = 0.045 + rng() * 0.085;
        centers.push({ x: clamp(ax, 0.1, 0.9), y: clamp(ay, 0.14, 0.86), rx: rad, ry: rad * (0.85 + rng() * 0.35) });
      }
    }

    // Political kingdom Voronoi seeds
    const kingdomSeeds = [];
    const kingdomTints = [
      [186, 134, 62],  // Antique Gold
      [96, 138, 102],  // Sage Crown
      [164, 78, 76],   // Heraldic Crimson
      [82, 114, 152],  // Azure March
      [148, 104, 150]  // Amethyst Duchy
    ];
    if (template === 'kingdoms') {
      const kCount = 4 + (rng() > 0.45 ? 1 : 0);
      for (let k = 0; k < kCount; k++) {
        const angle = (k / kCount) * Math.PI * 2 + rng() * 0.45;
        const rad = k === 0 ? 0.06 : 0.24 + rng() * 0.08;
        kingdomSeeds.push({
          x: clamp(0.5 + Math.cos(angle) * rad, 0.18, 0.82),
          y: clamp(0.5 + Math.sin(angle) * rad * 0.85, 0.2, 0.8),
          tint: kingdomTints[k % kingdomTints.length]
        });
      }
    }

    const seaLevel = clamp(0.68 - (density / 100) * 0.36, 0.34, 0.62);
    const freqScale = template === 'archipelago' ? 5.8 : 3.6;

    // 1. Compute Elevation & Moisture Fields
    for (let py = 0; py < fh; py++) {
      const ny = py / fh;
      for (let px = 0; px < fw; px++) {
        const nx = px / fw;
        const idx = py * fw + px;

        // Domain warping for organic fjords & peninsulas
        const wx = (noiseWarp.fbm(nx * 2.6 + 11.3, ny * 2.6 + 4.7, 3) - 0.5) * 0.22;
        const wy = (noiseWarp.fbm(nx * 2.6 + 29.1, ny * 2.6 + 19.4, 3) - 0.5) * 0.22;

        const baseFbm = noiseElev.fbm((nx + wx) * freqScale, (ny + wy) * freqScale, 5, 0.52, 2.04);
        const ridge = noiseElev.ridged((nx + wx * 0.7) * (freqScale * 0.85) + 5.2, (ny + wy * 0.7) * (freqScale * 0.85) + 8.1, 4);

        // Smooth C-infinity probabilistic union prevents sharp crease seams between continents
        let invMask = 1;
        for (let c = 0; c < centers.length; c++) {
          const ctr = centers[c];
          const dx = (nx - ctr.x) / ctr.rx;
          const dy = (ny - ctr.y) / ctr.ry;
          const d2 = dx * dx + dy * dy;
          const contrib = Math.exp(-d2 * 1.18);
          invMask *= (1 - contrib * 0.92);
        }
        const shapeMask = clamp(1 - invMask, 0, 1);

        // Smooth Hermite edge ocean falloff so continents stay framed cleanly inside border
        const ex = clamp(Math.min(nx, 1 - nx) / 0.12, 0, 1);
        const ey = clamp(Math.min(ny, 1 - ny) / 0.12, 0, 1);
        const edgeFade = (ex * ex * (3 - 2 * ex)) * (ey * ey * (3 - 2 * ey));

        const hVal = clamp((baseFbm * 0.64 + ridge * 0.24) * 0.68 + shapeMask * 0.56, 0, 1) * (0.34 + 0.66 * edgeFade);
        elev[idx] = hVal;
        moist[idx] = noiseMoist.fbm(nx * 4.2 + 3.1, ny * 4.2 + 7.7, 3);

        if (kingdomId) {
          let bestK = 0;
          let bestD = Infinity;
          const kx = nx + wx * 0.55;
          const ky = ny + wy * 0.55;
          for (let k = 0; k < kingdomSeeds.length; k++) {
            const ks = kingdomSeeds[k];
            const d = (kx - ks.x) * (kx - ks.x) + (ky - ks.y) * (ky - ks.y);
            if (d < bestD) {
              bestD = d;
              bestK = k;
            }
          }
          kingdomId[idx] = bestK;
        }
      }
    }

    // 2. Render Pixel Terrain with Bathymetry, Coastal Shelf & Directional NW Hillshading
    let renderedPixels = false;
    if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
      try {
        const off = document.createElement('canvas');
        off.width = fw;
        off.height = fh;
        const octx = off.getContext && off.getContext('2d');
        if (octx && typeof octx.createImageData === 'function' && typeof octx.putImageData === 'function') {
          const img = octx.createImageData(fw, fh);
          const data = img.data;

          for (let py = 0; py < fh; py++) {
            for (let px = 0; px < fw; px++) {
              const idx = py * fw + px;
              const e = elev[idx];
              let rgb;

              // Precompute smooth elevation gradient for both NW hillshading and anti-aliased contours
              const eL = elev[py * fw + Math.max(0, px - 1)];
              const eR = elev[py * fw + Math.min(fw - 1, px + 1)];
              const eU = elev[Math.max(0, py - 1) * fw + px];
              const eD = elev[Math.min(fh - 1, py + 1) * fw + px];
              const slopeX = (eR - eL) * (fw / 88);
              const slopeY = (eD - eU) * (fw / 88);
              const gradMag = Math.max(0.0022, Math.hypot(eR - eL, eD - eU) * 0.5);

              if (e < seaLevel) {
                const depth = clamp((seaLevel - e) / Math.max(0.05, seaLevel), 0, 1);
                if (depth < 0.11) {
                  rgb = mixRgb(pal.shelfWater, pal.midWater, depth / 0.11);
                } else if (depth < 0.42) {
                  rgb = mixRgb(pal.midWater, pal.deepWater, (depth - 0.11) / 0.31);
                } else {
                  rgb = pal.deepWater.slice();
                }
                // Soft anti-aliased bathymetry contour ripples near coast
                const ripple1 = 1 - clamp(Math.abs(depth - 0.055) / 0.011, 0, 1);
                const ripple2 = 1 - clamp(Math.abs(depth - 0.155) / 0.011, 0, 1);
                const rip = Math.max(ripple1, ripple2 * 0.72);
                if (rip > 0) {
                  rgb = mixRgb(rgb, pal.shoreline, rip * (pal.light ? 0.22 : 0.30));
                }
              } else {
                const landT = clamp((e - seaLevel) / Math.max(0.05, 1 - seaLevel), 0, 1);
                if (landT < 0.28) {
                  rgb = mixRgb(pal.lowland, pal.midland, landT / 0.28);
                } else if (landT < 0.62) {
                  rgb = mixRgb(pal.midland, pal.highland, (landT - 0.28) / 0.34);
                } else if (landT < 0.84) {
                  rgb = mixRgb(pal.highland, pal.mountain, (landT - 0.62) / 0.22);
                } else {
                  rgb = mixRgb(pal.mountain, pal.peak, (landT - 0.84) / 0.16);
                }

                // Political kingdom soft heraldic wash
                if (kingdomId && kingdomSeeds[kingdomId[idx]]) {
                  rgb = mixRgb(rgb, kingdomSeeds[kingdomId[idx]].tint, pal.light ? 0.22 : 0.28);
                }

                // Directional NW Hillshading
                const shade = clamp((-slopeX - slopeY) * 0.78, -0.20, 0.20);
                rgb[0] = clamp(Math.round(rgb[0] * (1 + shade)), 0, 255);
                rgb[1] = clamp(Math.round(rgb[1] * (1 + shade)), 0, 255);
                rgb[2] = clamp(Math.round(rgb[2] * (1 + shade)), 0, 255);

                if (kingdomId) {
                  const kCur = kingdomId[idx];
                  const isBorder =
                    (px < fw - 1 && elev[idx + 1] >= seaLevel && kingdomId[idx + 1] !== kCur) ||
                    (py < fh - 1 && elev[idx + fw] >= seaLevel && kingdomId[idx + fw] !== kCur);
                  if (isBorder && ((px + py) % 8 < 5)) {
                    rgb = mixRgb(rgb, pal.light ? [82, 42, 32] : [245, 208, 120], 0.72);
                  }
                }
              }

              // Crisp anti-aliased hand-inked coastline stroke (~1.2px field-space distance)
              const pxCoastDist = Math.abs(e - seaLevel) / gradMag;
              if (pxCoastDist < 1.35) {
                const inkAlpha = (1 - pxCoastDist / 1.35) * 0.84;
                rgb = mixRgb(rgb, pal.shoreline, inkAlpha);
              }

              // Subtle parchment / cartographic grain
              const grain = (((px * 37 + py * 17) ^ (px * py)) & 15) - 7;
              const pIdx = idx * 4;
              data[pIdx] = clamp(rgb[0] + Math.round(grain * 0.45), 0, 255);
              data[pIdx + 1] = clamp(rgb[1] + Math.round(grain * 0.45), 0, 255);
              data[pIdx + 2] = clamp(rgb[2] + Math.round(grain * 0.45), 0, 255);
              data[pIdx + 3] = 255;
            }
          }

          octx.putImageData(img, 0, 0);
          ctx.save();
          ctx.imageSmoothingEnabled = true;
          ctx.drawImage(off, 0, 0, w, h);
          ctx.restore();
          renderedPixels = true;
        }
      } catch (_) {
        renderedPixels = false;
      }
    }

    if (!renderedPixels) {
      // Clean fallback for minimal headless mock canvases (e.g. Node tests)
      ctx.fillStyle = `rgb(${pal.midWater[0]},${pal.midWater[1]},${pal.midWater[2]})`;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = `rgb(${pal.midland[0]},${pal.midland[1]},${pal.midland[2]})`;
      centers.forEach(c => {
        ctx.beginPath();
        if (typeof ctx.ellipse === 'function') {
          ctx.ellipse(c.x * w, c.y * h, c.rx * w * 0.6, c.ry * h * 0.6, 0, 0, Math.PI * 2);
        } else if (typeof ctx.arc === 'function') {
          ctx.arc(c.x * w, c.y * h, c.rx * w * 0.5, 0, Math.PI * 2);
        }
        ctx.fill();
      });
    }

    const scale = w / 1600;

    // 3. Winding Rivers (steepest-descent trace from high ridges to sea level)
    if (template !== 'archipelago') {
      const riverCount = cfg.previewOnly ? 4 : 9;
      const mountainSources = [];
      for (let py = 6; py < fh - 6; py += 4) {
        for (let px = 6; px < fw - 6; px += 4) {
          const e = elev[py * fw + px];
          if (e > seaLevel + (1 - seaLevel) * 0.52) {
            mountainSources.push({ px, py, e });
          }
        }
      }
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let r = 0; r < riverCount && mountainSources.length > 0; r++) {
        const pickIdx = Math.floor(rng() * mountainSources.length);
        let cur = mountainSources.splice(pickIdx, 1)[0];
        let cx = cur.px;
        let cy = cur.py;
        const path = [{ x: (cx / fw) * w, y: (cy / fh) * h }];
        const visited = new Set([`${cx},${cy}`]);
        let hitSea = false;

        for (let step = 0; step < 90; step++) {
          let bestX = cx;
          let bestY = cy;
          let bestE = elev[cy * fw + cx];
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              if (dx === 0 && dy === 0) continue;
              const nx = cx + dx;
              const ny = cy + dy;
              if (nx <= 1 || nx >= fw - 2 || ny <= 1 || ny >= fh - 2) continue;
              const key = `${nx},${ny}`;
              if (visited.has(key)) continue;
              const ne = elev[ny * fw + nx];
              if (ne < bestE) {
                bestE = ne;
                bestX = nx;
                bestY = ny;
              }
            }
          }
          if (bestX === cx && bestY === cy) break;
          cx = bestX;
          cy = bestY;
          visited.add(`${cx},${cy}`);
          if (step % 2 === 0 || bestE < seaLevel) {
            path.push({ x: (cx / fw) * w, y: (cy / fh) * h });
          }
          if (bestE < seaLevel) {
            hitSea = true;
            break;
          }
        }

        if (hitSea && path.length >= 4) {
          ctx.strokeStyle = pal.river;
          ctx.globalAlpha = pal.light ? 0.76 : 0.84;
          for (let i = 1; i < path.length; i++) {
            const prog = i / path.length;
            ctx.lineWidth = Math.max(1.1, (1.2 + prog * 2.2) * scale);
            ctx.beginPath();
            ctx.moveTo(path[i - 1].x, path[i - 1].y);
            ctx.lineTo(path[i].x, path[i].y);
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    }

    // 4. Hand-Drawn Cartographic Mountain Peak Chains
    const peakStep = Math.max(8, Math.round(fw / (cfg.previewOnly ? 24 : 38)));
    const peakThreshold = seaLevel + (1 - seaLevel) * 0.56;
    ctx.save();
    for (let py = 6; py < fh - 6; py += peakStep) {
      for (let px = 6; px < fw - 6; px += peakStep) {
        const e = elev[py * fw + px];
        if (e < peakThreshold) continue;
        if (rng() > 0.68) continue;

        const mx = ((px + (rng() - 0.5) * 4) / fw) * w;
        const my = ((py + (rng() - 0.5) * 4) / fh) * h;
        const heightNorm = clamp((e - peakThreshold) / Math.max(0.08, 1 - peakThreshold), 0, 1);
        const mw = (11 + heightNorm * 13) * scale;
        const mh = (12 + heightNorm * 16) * scale;

        // Left sunlit face
        ctx.fillStyle = pal.mtnLight;
        ctx.beginPath();
        ctx.moveTo(mx - mw, my + mh * 0.55);
        ctx.lineTo(mx, my - mh * 0.65);
        ctx.lineTo(mx + mw * 0.08, my + mh * 0.55);
        ctx.closePath();
        ctx.fill();

        // Right shaded face
        ctx.fillStyle = pal.mtnDark;
        ctx.beginPath();
        ctx.moveTo(mx, my - mh * 0.65);
        ctx.lineTo(mx + mw, my + mh * 0.55);
        ctx.lineTo(mx + mw * 0.08, my + mh * 0.55);
        ctx.closePath();
        ctx.fill();

        // Crisp ink ridge outline
        ctx.strokeStyle = pal.light ? 'rgba(52, 36, 22, 0.72)' : 'rgba(15, 23, 42, 0.75)';
        ctx.lineWidth = Math.max(0.8, 1.15 * scale);
        ctx.beginPath();
        ctx.moveTo(mx - mw, my + mh * 0.55);
        ctx.lineTo(mx, my - mh * 0.65);
        ctx.lineTo(mx + mw, my + mh * 0.55);
        ctx.stroke();

        // Snow cap on tall peaks
        if (heightNorm > 0.35) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
          ctx.beginPath();
          ctx.moveTo(mx, my - mh * 0.65);
          ctx.lineTo(mx - mw * 0.32, my - mh * 0.12);
          ctx.lineTo(mx, my - mh * 0.22);
          ctx.lineTo(mx + mw * 0.30, my - mh * 0.10);
          ctx.closePath();
          ctx.fill();
        }
      }
    }
    ctx.restore();

    // 5. Forested Clusters (sampled from fertile mid-elevation moisture pockets)
    const treeStep = Math.max(9, Math.round(fw / (cfg.previewOnly ? 22 : 35)));
    const landBandLow = seaLevel + (1 - seaLevel) * 0.09;
    const landBandHigh = seaLevel + (1 - seaLevel) * 0.48;
    ctx.save();
    for (let py = 8; py < fh - 8; py += treeStep) {
      for (let px = 8; px < fw - 8; px += treeStep) {
        const idx = py * fw + px;
        const e = elev[idx];
        const m = moist[idx];
        if (e < landBandLow || e > landBandHigh || m < 0.53) continue;
        if (rng() > 0.58) continue;

        const fx = (px / fw) * w;
        const fy = (py / fh) * h;
        const cluster = 3 + Math.floor(rng() * 3);
        for (let k = 0; k < cluster; k++) {
          const tx = fx + (rng() - 0.5) * 18 * scale;
          const ty = fy + (rng() - 0.5) * 12 * scale;
          const tr = (4.2 + rng() * 3.8) * scale;
          ctx.fillStyle = k % 2 === 0 ? pal.forest : pal.forestDark;
          ctx.globalAlpha = 0.72;
          ctx.beginPath();
          ctx.arc(tx, ty, tr, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();

    // 6. Nautical Rhumb Lines on Archipelago or subtle Atlas Double-Border Frame
    ctx.save();
    if (template === 'archipelago') {
      ctx.strokeStyle = pal.light ? 'rgba(72, 52, 32, 0.14)' : 'rgba(125, 211, 252, 0.13)';
      ctx.lineWidth = Math.max(0.8, scale);
      const rx = w * 0.18;
      const ry = h * 0.76;
      for (let a = 0; a < 16; a++) {
        const ang = (a / 16) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx + Math.cos(ang) * w * 1.1, ry + Math.sin(ang) * w * 1.1);
        ctx.stroke();
      }
    }

    // Refined Double Atlas Frame
    const pad = Math.round(18 * scale);
    ctx.strokeStyle = pal.borderInk;
    ctx.lineWidth = Math.max(1, 1.6 * scale);
    ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
    ctx.lineWidth = Math.max(0.7, 0.9 * scale);
    ctx.strokeRect(pad + 6 * scale, pad + 6 * scale, w - (pad + 6 * scale) * 2, h - (pad + 6 * scale) * 2);
    ctx.restore();

    return { centers, kingdomSeeds };
  }

  function renderGalaxyWorld(ctx, w, h, cfg) {
    const seed = cfg.seed !== undefined ? cfg.seed : 4219;
    const density = clamp(Number(cfg.density !== undefined ? cfg.density : 52), 15, 85);
    const theme = cfg.theme || 'cosmic-void';
    const isNebula = theme === 'nebula';
    const rng = createPRNG(`galaxy:${seed}`);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const scale = w / 1600;

    // 1. Deep space backdrop
    if (typeof ctx.createRadialGradient === 'function') {
      const bg = ctx.createRadialGradient(cx, cy, 20 * scale, cx, cy, Math.max(w, h) * 0.72);
      if (isNebula) {
        bg.addColorStop(0, '#1e103d');
        bg.addColorStop(0.45, '#0c0720');
        bg.addColorStop(1, '#04030c');
      } else {
        bg.addColorStop(0, '#0d1836');
        bg.addColorStop(0.48, '#060b1c');
        bg.addColorStop(1, '#02040a');
      }
      ctx.fillStyle = bg;
    } else {
      ctx.fillStyle = isNebula ? '#0c0720' : '#060b1c';
    }
    ctx.fillRect(0, 0, w, h);

    const arms = 3 + (rng() > 0.45 ? 1 : 0);
    const armTwist = 2.6 + rng() * 1.4;
    const maxR = Math.min(w * 0.45, h * 0.46);
    const aspectX = (w / h) > 1.5 ? 1.38 : 1.15;

    // 2. Volumetric Nebula Dust Clouds along Spiral Arms
    const cloudColors = isNebula
      ? ['rgba(168, 85, 247, 0.16)', 'rgba(236, 72, 153, 0.14)', 'rgba(56, 189, 248, 0.13)', 'rgba(99, 102, 241, 0.14)']
      : ['rgba(56, 189, 248, 0.11)', 'rgba(99, 102, 241, 0.11)', 'rgba(139, 92, 246, 0.10)', 'rgba(45, 212, 191, 0.09)'];

    const cloudCount = cfg.previewOnly ? 18 : 38;
    for (let i = 0; i < cloudCount; i++) {
      const arm = i % arms;
      const distNorm = 0.12 + rng() * 0.85;
      const baseAngle = (arm / arms) * Math.PI * 2 + distNorm * armTwist;
      const spread = (rng() - 0.5) * 0.52;
      const x = cx + Math.cos(baseAngle + spread) * distNorm * maxR * aspectX;
      const y = cy + Math.sin(baseAngle + spread) * distNorm * maxR;
      const r = (55 + rng() * 125) * scale;
      if (typeof ctx.createRadialGradient === 'function') {
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, cloudColors[i % cloudColors.length]);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
    }

    // 3. Galactic Core Glow
    if (typeof ctx.createRadialGradient === 'function') {
      const core = ctx.createRadialGradient(cx, cy, 0, cx, cy, 170 * scale);
      core.addColorStop(0, 'rgba(255, 250, 235, 0.92)');
      core.addColorStop(0.18, isNebula ? 'rgba(232, 121, 249, 0.52)' : 'rgba(147, 197, 253, 0.55)');
      core.addColorStop(0.5, isNebula ? 'rgba(124, 58, 237, 0.18)' : 'rgba(56, 189, 248, 0.16)');
      core.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = core;
      ctx.fillRect(cx - 170 * scale, cy - 170 * scale, 340 * scale, 340 * scale);
    }

    // 4. Spiral Arm Starfield Distribution (multi-spectral magnitudes)
    const starCount = Math.round((cfg.previewOnly ? 320 : 1400) * (0.55 + (density / 100) * 0.95));
    const spectral = ['#ffffff', '#bae6fd', '#e0f2fe', '#fef08a', '#fed7aa', '#e9d5ff'];
    ctx.save();
    for (let i = 0; i < starCount; i++) {
      let sx;
      let sy;
      if (i < starCount * 0.78) {
        const arm = i % arms;
        const distNorm = Math.pow(rng(), 0.78);
        const angle = (arm / arms) * Math.PI * 2 + distNorm * armTwist + (rng() - 0.5) * (0.35 + distNorm * 0.55);
        const scatter = (rng() - 0.5) * 44 * scale * (0.4 + distNorm);
        sx = cx + Math.cos(angle) * distNorm * maxR * aspectX + scatter;
        sy = cy + Math.sin(angle) * distNorm * maxR + scatter * 0.7;
      } else {
        sx = rng() * w;
        sy = rng() * h;
      }
      if (sx < 14 || sx > w - 14 || sy < 14 || sy > h - 14) continue;
      const bright = rng();
      const sr = (bright > 0.96 ? 2.4 : bright > 0.8 ? 1.5 : 0.85) * Math.max(0.7, scale);
      ctx.fillStyle = spectral[i % spectral.length];
      ctx.globalAlpha = 0.28 + bright * 0.72;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();

      // Subtle 4-point diffraction cross on brightest supergiants
      if (bright > 0.982) {
        ctx.strokeStyle = spectral[i % spectral.length];
        ctx.lineWidth = Math.max(0.7, 0.8 * scale);
        ctx.globalAlpha = 0.6;
        const fl = 9 * scale;
        ctx.beginPath();
        ctx.moveTo(sx - fl, sy); ctx.lineTo(sx + fl, sy);
        ctx.moveTo(sx, sy - fl); ctx.lineTo(sx, sy + fl);
        ctx.stroke();
      }
    }
    ctx.restore();

    // 5. Jump-Gate Hyperlane Constellations (MST + strategic ring loops)
    const hubCount = Math.round(6 + (density / 100) * 6);
    const hubs = [{ x: cx, y: cy, name: 'GALACTIC CORE' }];
    for (let i = 0; i < hubCount; i++) {
      const arm = i % arms;
      const distNorm = 0.28 + ((i + 0.5) / hubCount) * 0.62;
      const ang = (arm / arms) * Math.PI * 2 + distNorm * armTwist + (rng() - 0.5) * 0.25;
      const hx = clamp(cx + Math.cos(ang) * distNorm * maxR * aspectX, w * 0.1, w * 0.9);
      const hy = clamp(cy + Math.sin(ang) * distNorm * maxR, h * 0.12, h * 0.88);
      hubs.push({ x: hx, y: hy, name: `SECTOR ${String.fromCharCode(65 + (i % 26))}-${10 + i * 7}` });
    }

    // Build minimum spanning tree so hyperlanes look authentically networked
    const connected = [0];
    const remaining = hubs.map((_, idx) => idx).slice(1);
    const edges = [];
    while (remaining.length > 0) {
      let bestA = 0;
      let bestBIdx = 0;
      let bestD = Infinity;
      for (const a of connected) {
        for (let bi = 0; bi < remaining.length; bi++) {
          const b = remaining[bi];
          const d = Math.hypot(hubs[a].x - hubs[b].x, hubs[a].y - hubs[b].y);
          if (d < bestD) {
            bestD = d;
            bestA = a;
            bestBIdx = bi;
          }
        }
      }
      const nextNode = remaining.splice(bestBIdx, 1)[0];
      edges.push([bestA, nextNode]);
      connected.push(nextNode);
    }

    // Add 2 cross-arm shortcut hyperlanes
    if (hubs.length > 5) {
      edges.push([2, hubs.length - 1]);
      edges.push([1, Math.min(4, hubs.length - 2)]);
    }

    ctx.save();
    ctx.lineCap = 'round';
    edges.forEach(([a, b]) => {
      const p1 = hubs[a];
      const p2 = hubs[b];
      ctx.strokeStyle = isNebula ? 'rgba(216, 180, 254, 0.24)' : 'rgba(56, 189, 248, 0.24)';
      ctx.lineWidth = Math.max(3, 5.5 * scale);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();

      ctx.strokeStyle = isNebula ? '#e879f9' : '#38bdf8';
      ctx.lineWidth = Math.max(1, 1.6 * scale);
      if (ctx.setLineDash) ctx.setLineDash([7 * scale, 5 * scale]);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
      if (ctx.setLineDash) ctx.setLineDash([]);
    });

    hubs.forEach((hub, idx) => {
      ctx.strokeStyle = idx === 0 ? '#fef08a' : (isNebula ? '#f0abfc' : '#7dd3fc');
      ctx.lineWidth = Math.max(1.2, 1.8 * scale);
      ctx.beginPath();
      ctx.arc(hub.x, hub.y, (idx === 0 ? 11 : 7.5) * scale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(hub.x, hub.y, (idx === 0 ? 4.5 : 3) * scale, 0, Math.PI * 2);
      ctx.fill();
    });

    // Subtle cosmic outer bracket frame
    const pad = Math.round(18 * scale);
    ctx.strokeStyle = isNebula ? 'rgba(192, 132, 252, 0.30)' : 'rgba(56, 189, 248, 0.28)';
    ctx.lineWidth = Math.max(1, 1.4 * scale);
    ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
    ctx.restore();

    return { hubs };
  }

  function renderStarSystemWorld(ctx, w, h, cfg) {
    const seed = cfg.seed !== undefined ? cfg.seed : 4219;
    const density = clamp(Number(cfg.density !== undefined ? cfg.density : 52), 15, 85);
    const theme = cfg.theme || 'nebula';
    const isNebula = theme === 'nebula';
    const rng = createPRNG(`starsystem:${seed}`);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const minDim = Math.min(w, h);
    const scale = w / 1600;

    // 1. Deep astral backdrop
    if (typeof ctx.createRadialGradient === 'function') {
      const bg = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(w, h) * 0.7);
      bg.addColorStop(0, isNebula ? '#1a1036' : '#0b1429');
      bg.addColorStop(0.55, '#060a17');
      bg.addColorStop(1, '#02040a');
      ctx.fillStyle = bg;
    } else {
      ctx.fillStyle = '#060a17';
    }
    ctx.fillRect(0, 0, w, h);

    // 2. Background starfield
    const bgStars = cfg.previewOnly ? 140 : 420;
    for (let i = 0; i < bgStars; i++) {
      ctx.fillStyle = i % 7 === 0 ? '#bae6fd' : (i % 11 === 0 ? '#fef08a' : '#ffffff');
      ctx.globalAlpha = 0.2 + rng() * 0.72;
      ctx.beginPath();
      ctx.arc(rng() * w, rng() * h, (0.6 + rng() * 1.3) * Math.max(0.7, scale), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 3. Habitable Goldilocks Zone Band
    const ecc = 0.78; // slight perspective tilt
    const habInner = minDim * 0.19;
    const habOuter = minDim * 0.29;
    ctx.save();
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.13)';
    ctx.lineWidth = habOuter - habInner;
    ctx.beginPath();
    if (typeof ctx.ellipse === 'function') {
      ctx.ellipse(cx, cy, (habInner + habOuter) / 2, ((habInner + habOuter) / 2) * ecc, 0, 0, Math.PI * 2);
    } else {
      ctx.arc(cx, cy, (habInner + habOuter) / 2, 0, Math.PI * 2);
    }
    ctx.stroke();
    ctx.restore();

    // 4. Orbital Ellipses, Asteroid Belt & Shaded Planets
    const planetCount = Math.round(4 + (density / 100) * 4);
    const planetPalettes = [
      { type: 'rock', fill: '#d97757', rim: '#fed7aa' },
      { type: 'ocean', fill: '#2563eb', rim: '#7dd3fc', clouds: true },
      { type: 'terrestrial', fill: '#15803d', rim: '#86efac', clouds: true },
      { type: 'desert', fill: '#ca8a04', rim: '#fef08a' },
      { type: 'gas', fill: '#c084fc', rim: '#f5d0fe', rings: true },
      { type: 'gas', fill: '#d97706', rim: '#fde68a', rings: true },
      { type: 'ice', fill: '#38bdf8', rim: '#e0f2fe' }
    ];

    const beltOrbitR = minDim * 0.31;
    // Asteroid belt
    ctx.save();
    const beltCount = cfg.previewOnly ? 90 : 220;
    for (let a = 0; a < beltCount; a++) {
      const ang = rng() * Math.PI * 2;
      const rr = beltOrbitR + (rng() - 0.5) * minDim * 0.045;
      const ax = cx + Math.cos(ang) * rr;
      const ay = cy + Math.sin(ang) * rr * ecc;
      ctx.fillStyle = a % 3 === 0 ? 'rgba(148, 163, 184, 0.72)' : 'rgba(203, 213, 225, 0.45)';
      ctx.beginPath();
      ctx.arc(ax, ay, (0.8 + rng() * 1.4) * Math.max(0.7, scale), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    const planets = [];
    for (let i = 0; i < planetCount; i++) {
      const t = (i + 1) / (planetCount + 0.5);
      const rx = minDim * (0.11 + t * 0.36);
      const ry = rx * ecc;

      ctx.save();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
      ctx.lineWidth = Math.max(0.9, 1.15 * scale);
      if (ctx.setLineDash) ctx.setLineDash([5 * scale, 6 * scale]);
      ctx.beginPath();
      if (typeof ctx.ellipse === 'function') {
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      } else {
        ctx.arc(cx, cy, rx, 0, Math.PI * 2);
      }
      ctx.stroke();
      if (ctx.setLineDash) ctx.setLineDash([]);
      ctx.restore();

      const angle = rng() * Math.PI * 2;
      const px = cx + Math.cos(angle) * rx;
      const py = cy + Math.sin(angle) * ry;
      const isHabitable = rx >= habInner && rx <= habOuter;
      const pStyle = isHabitable
        ? planetPalettes[1 + (i % 2)]
        : (i >= planetCount - 2 ? planetPalettes[4 + (i % 3)] : planetPalettes[i % planetPalettes.length]);
      const pr = (pStyle.rings ? 15 + rng() * 7 : 7 + rng() * 6) * Math.max(0.75, scale);

      planets.push({ x: px, y: py, r: pr, isHabitable, index: i + 1 });

      ctx.save();
      if (pStyle.rings && typeof ctx.ellipse === 'function') {
        ctx.strokeStyle = 'rgba(253, 230, 138, 0.55)';
        ctx.lineWidth = Math.max(2, 3.2 * scale);
        ctx.beginPath();
        ctx.ellipse(px, py, pr * 2.15, pr * 0.62, -0.28, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (typeof ctx.createRadialGradient === 'function') {
        const pg = ctx.createRadialGradient(px - pr * 0.35, py - pr * 0.35, pr * 0.1, px, py, pr);
        pg.addColorStop(0, pStyle.rim);
        pg.addColorStop(0.55, pStyle.fill);
        pg.addColorStop(1, '#090d1a');
        ctx.fillStyle = pg;
      } else {
        ctx.fillStyle = pStyle.fill;
      }
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fill();

      // Orbiting moon for larger worlds
      if (pr > 10 * Math.max(0.75, scale)) {
        const ma = rng() * Math.PI * 2;
        const md = pr * 1.75;
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath();
        ctx.arc(px + Math.cos(ma) * md, py + Math.sin(ma) * md * 0.75, Math.max(1.8, 2.5 * scale), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 5. Central Luminary Star (with binary companion option)
    const isBinary = rng() > 0.72;
    const drawStar = (sx, sy, sr, tint) => {
      if (typeof ctx.createRadialGradient === 'function') {
        const sg = ctx.createRadialGradient(sx, sy, 2, sx, sy, sr * 3.4);
        sg.addColorStop(0, '#ffffff');
        sg.addColorStop(0.24, tint);
        sg.addColorStop(0.58, 'rgba(245, 158, 11, 0.35)');
        sg.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = sg;
        ctx.fillRect(sx - sr * 3.4, sy - sr * 3.4, sr * 6.8, sr * 6.8);
      }
      ctx.fillStyle = '#fffbeb';
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    };
    if (isBinary) {
      drawStar(cx - 14 * scale, cy - 5 * scale, 18 * scale, '#fef08a');
      drawStar(cx + 16 * scale, cy + 7 * scale, 12 * scale, '#93c5fd');
    } else {
      drawStar(cx, cy, 24 * scale, '#fef08a');
    }

    const pad = Math.round(18 * scale);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.28)';
    ctx.lineWidth = Math.max(1, 1.4 * scale);
    ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

    return { planets };
  }

  function renderCityCitadelWorld(ctx, w, h, cfg) {
    const seed = cfg.seed !== undefined ? cfg.seed : 4219;
    const density = clamp(Number(cfg.density !== undefined ? cfg.density : 52), 15, 85);
    const theme = cfg.theme || 'standard-parchment';
    const pal = getPaletteForTheme(theme);
    const rng = createPRNG(`city:${seed}`);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const minDim = Math.min(w, h);
    const scale = w / 1600;

    // 1. Parchment / Blueprint Ground
    ctx.fillStyle = pal.light ? '#efe4c8' : `rgb(${pal.deepWater[0] + 10}, ${pal.deepWater[1] + 14}, ${pal.deepWater[2] + 20})`;
    ctx.fillRect(0, 0, w, h);

    // Subtle outer fields / terraced countryside patches
    ctx.save();
    for (let i = 0; i < 16; i++) {
      const fx = rng() * w;
      const fy = rng() * h;
      const fw = (80 + rng() * 160) * scale;
      const fh = (50 + rng() * 110) * scale;
      ctx.fillStyle = pal.light ? 'rgba(130, 146, 98, 0.14)' : 'rgba(56, 189, 248, 0.05)';
      ctx.strokeStyle = pal.light ? 'rgba(92, 72, 46, 0.12)' : 'rgba(148, 163, 184, 0.09)';
      ctx.lineWidth = Math.max(0.8, scale);
      ctx.fillRect(fx - fw / 2, fy - fh / 2, fw, fh);
      ctx.strokeRect(fx - fw / 2, fy - fh / 2, fw, fh);
    }
    ctx.restore();

    // 2. Winding River Canal cutting gracefully across the lower/eastern city
    const canalY = h * (0.64 + (rng() - 0.5) * 0.12);
    ctx.save();
    ctx.strokeStyle = pal.light ? '#8db1c4' : '#1d4ed8';
    ctx.lineWidth = Math.max(18, 42 * scale);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-20, canalY - 60 * scale);
    ctx.bezierCurveTo(w * 0.3, canalY + 95 * scale, w * 0.68, canalY - 85 * scale, w + 20, canalY + 40 * scale);
    ctx.stroke();

    ctx.strokeStyle = pal.light ? '#b8d3e0' : '#38bdf8';
    ctx.lineWidth = Math.max(10, 26 * scale);
    ctx.stroke();
    ctx.restore();

    // 3. Fortified Polygonal Curtain Wall & Bastions
    const wallSides = 7 + Math.floor(rng() * 3);
    const wallR = minDim * (0.31 + (density / 100) * 0.09);
    const wallVerts = [];
    for (let i = 0; i < wallSides; i++) {
      const a = (i / wallSides) * Math.PI * 2 - Math.PI / 2;
      const jitter = 0.90 + rng() * 0.18;
      wallVerts.push({
        x: cx + Math.cos(a) * wallR * jitter,
        y: cy + Math.sin(a) * wallR * jitter * 0.92
      });
    }

    // Inner city stone paving fill
    ctx.save();
    ctx.fillStyle = pal.light ? '#e2d2ad' : '#1b2434';
    ctx.beginPath();
    wallVerts.forEach((v, i) => (i === 0 ? ctx.moveTo(v.x, v.y) : ctx.lineTo(v.x, v.y)));
    ctx.closePath();
    ctx.fill();

    // Clip architectural districts inside walls
    ctx.clip();

    // Radial Grand Avenues from Central Plaza to Gatehouses
    const roadColor = pal.light ? '#cbb589' : '#2d3b52';
    ctx.strokeStyle = roadColor;
    ctx.lineWidth = Math.max(6, 14 * scale);
    wallVerts.forEach((v, idx) => {
      if (idx % 2 === 0) {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(v.x, v.y);
        ctx.stroke();
      }
    });

    // Concentric Ring Boulevard
    ctx.lineWidth = Math.max(4, 10 * scale);
    ctx.beginPath();
    ctx.arc(cx, cy, wallR * 0.56, 0, Math.PI * 2);
    ctx.stroke();

    // Architectural Building Blocks grouped in radial wards
    const rings = [
      { rMin: wallR * 0.24, rMax: wallR * 0.50, count: Math.round(28 + density * 0.45), size: 22 },
      { rMin: wallR * 0.62, rMax: wallR * 0.90, count: Math.round(48 + density * 0.8), size: 17 }
    ];
    const roofPalette = pal.light
      ? ['#b8734d', '#a66242', '#9c8365', '#c48a5a', '#7c6a55']
      : ['#475569', '#334155', '#64748b', '#52637a', '#3e4e66'];

    rings.forEach(ring => {
      for (let i = 0; i < ring.count; i++) {
        const ang = (i / ring.count) * Math.PI * 2 + (rng() - 0.5) * 0.08;
        const dist = ring.rMin + rng() * (ring.rMax - ring.rMin);
        const bx = cx + Math.cos(ang) * dist;
        const by = cy + Math.sin(ang) * dist;
        const bw = (ring.size * (0.7 + rng() * 0.9)) * scale;
        const bh = (ring.size * (0.55 + rng() * 0.75)) * scale;

        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(ang + Math.PI / 2);
        // Subtle architectural shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
        ctx.fillRect(-bw / 2 + 2.5 * scale, -bh / 2 + 2.5 * scale, bw, bh);
        // Building roof
        ctx.fillStyle = roofPalette[i % roofPalette.length];
        ctx.fillRect(-bw / 2, -bh / 2, bw, bh);
        ctx.strokeStyle = pal.light ? 'rgba(52, 34, 20, 0.65)' : 'rgba(148, 163, 184, 0.42)';
        ctx.lineWidth = Math.max(0.7, 1 * scale);
        ctx.strokeRect(-bw / 2, -bh / 2, bw, bh);
        ctx.restore();
      }
    });

    // Central Citadel Keep & Plaza
    const keepR = Math.max(24, 52 * scale);
    ctx.fillStyle = pal.light ? '#d4c19a' : '#263247';
    ctx.beginPath();
    ctx.arc(cx, cy, keepR * 1.45, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = pal.light ? '#8f7b62' : '#475569';
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = Math.max(1.5, 2.4 * scale);
    ctx.fillRect(cx - keepR * 0.72, cy - keepR * 0.58, keepR * 1.44, keepR * 1.16);
    ctx.strokeRect(cx - keepR * 0.72, cy - keepR * 0.58, keepR * 1.44, keepR * 1.16);
    // Keep inner courtyard
    ctx.fillStyle = pal.light ? '#e8dab8' : '#1e293b';
    ctx.fillRect(cx - keepR * 0.34, cy - keepR * 0.26, keepR * 0.68, keepR * 0.52);

    ctx.restore();

    // 4. Heavy Curtain Wall Stroke + Corner Circular Bastion Watchtowers
    ctx.save();
    ctx.strokeStyle = pal.light ? '#3d2c1e' : '#cbd5e1';
    ctx.lineWidth = Math.max(3.5, 7 * scale);
    ctx.lineJoin = 'round';
    ctx.beginPath();
    wallVerts.forEach((v, i) => (i === 0 ? ctx.moveTo(v.x, v.y) : ctx.lineTo(v.x, v.y)));
    ctx.closePath();
    ctx.stroke();

    ctx.strokeStyle = pal.light ? '#8f7b62' : '#475569';
    ctx.lineWidth = Math.max(1.5, 3 * scale);
    ctx.stroke();

    wallVerts.forEach(v => {
      ctx.fillStyle = pal.light ? '#6b5844' : '#64748b';
      ctx.strokeStyle = pal.light ? '#2e1f12' : '#e2e8f0';
      ctx.lineWidth = Math.max(1.2, 2 * scale);
      ctx.beginPath();
      ctx.arc(v.x, v.y, Math.max(5, 10 * scale), 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    // Outer orchards / trees around city walls
    for (let i = 0; i < 42; i++) {
      const a = rng() * Math.PI * 2;
      const dist = wallR * (1.14 + rng() * 0.38);
      const tx = cx + Math.cos(a) * dist;
      const ty = cy + Math.sin(a) * dist * 0.92;
      if (tx < 25 || tx > w - 25 || ty < 25 || ty > h - 25) continue;
      ctx.fillStyle = i % 2 === 0 ? pal.forest : pal.forestDark;
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.arc(tx, ty, (5 + rng() * 5) * scale, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    const pad = Math.round(18 * scale);
    ctx.strokeStyle = pal.borderInk;
    ctx.lineWidth = Math.max(1, 1.5 * scale);
    ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
    ctx.restore();

    return { wallVerts };
  }

  function renderBlankWorld(ctx, w, h, cfg) {
    const theme = cfg.theme || 'obsidian-grid';
    const pal = getPaletteForTheme(theme);
    const scale = w / 1600;
    if (typeof ctx.createRadialGradient === 'function') {
      const g = ctx.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, Math.max(w, h) * 0.72);
      if (pal.light) {
        g.addColorStop(0, '#f5ebd1');
        g.addColorStop(1, '#dfd0ab');
      } else {
        g.addColorStop(0, `rgb(${pal.midWater[0]},${pal.midWater[1]},${pal.midWater[2]})`);
        g.addColorStop(1, `rgb(${pal.deepWater[0]},${pal.deepWater[1]},${pal.deepWater[2]})`);
      }
      ctx.fillStyle = g;
    } else {
      ctx.fillStyle = pal.light ? '#ede0c0' : '#0b1220';
    }
    ctx.fillRect(0, 0, w, h);

    const pad = Math.round(18 * scale);
    ctx.strokeStyle = pal.borderInk;
    ctx.lineWidth = Math.max(1, 1.5 * scale);
    ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
    return {};
  }

  function renderProceduralToCanvas(canvas, cfg) {
    if (!canvas || typeof canvas.getContext !== 'function') return null;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    const w = canvas.width || 1600;
    const h = canvas.height || 1000;
    const template = (cfg && cfg.template) || 'continent';

    if (typeof ctx.clearRect === 'function') {
      ctx.clearRect(0, 0, w, h);
    }

    let result;
    if (template === 'galaxy') {
      result = renderGalaxyWorld(ctx, w, h, cfg || {});
    } else if (template === 'starsystem') {
      result = renderStarSystemWorld(ctx, w, h, cfg || {});
    } else if (template === 'city') {
      result = renderCityCitadelWorld(ctx, w, h, cfg || {});
    } else if (template === 'blank') {
      result = renderBlankWorld(ctx, w, h, cfg || {});
    } else {
      result = renderTerrainWorld(ctx, w, h, cfg || {});
    }

    // If preview mode, render miniature grid + compass preview cleanly right on the preview canvas!
    if (cfg && cfg.previewOnly) {
      drawGridOverlay(ctx, w, h, {
        gridType: cfg.gridType || 'none',
        gridSize: Math.max(24, Math.round((cfg.gridSize || 80) * (w / 1600))),
        gridOpacity: cfg.gridOpacity || 0.25,
        theme: cfg.theme
      });
      if (cfg.showCompass !== false) {
        drawCompassRose(ctx, w, h, cfg.theme);
      }
      if (cfg.showScaleBar !== false) {
        drawScaleBar(ctx, w, h, {
          scaleUnit: cfg.scaleUnit || 'leagues',
          mapWidthInUnits: cfg.mapWidthInUnits || 1200,
          theme: cfg.theme
        });
      }
    }

    return result;
  }

  function buildStarterAnnotations(template, seed, theme) {
    const rng = createPRNG(`starter:${template}:${seed}`);
    const pal = getPaletteForTheme(theme);
    const labelColor = pal.light ? pal.labelInk : '#f8fafc';
    const oceanColor = pal.oceanInk;
    const labels = [];
    const routes = [];

    const realmNames = ['VALDRIS', 'AETHELGARD', 'SOLARIS MARCH', 'KARVOTH', 'ELDORIA', 'VEXIA', 'OSIRIA'];
    const seaNames = ['Sea of Whispers', 'Azure Reach', 'Shattered Gulf', 'Mirror Strait'];
    const pick = (arr, idx) => arr[(idx + Math.floor(rng() * arr.length)) % arr.length];

    if (template === 'continent') {
      labels.push(
        { x: 29, y: 42, text: pick(realmNames, 0), style: 'kingdom', size: 24, color: labelColor },
        { x: 71, y: 48, text: pick(realmNames, 2), style: 'kingdom', size: 22, color: labelColor },
        { x: 50, y: 74, text: pick(seaNames, 1), style: 'ocean', size: 17, color: oceanColor }
      );
      routes.push({
        name: 'King’s Trade Road',
        style: 'trade',
        points: [{ x: 22, y: 52 }, { x: 34, y: 45 }, { x: 48, y: 50 }, { x: 64, y: 46 }, { x: 77, y: 55 }]
      });
    } else if (template === 'archipelago') {
      labels.push(
        { x: 34, y: 34, text: 'CORAL REACH', style: 'kingdom', size: 20, color: labelColor },
        { x: 68, y: 60, text: 'VOLCANIC ATOLLS', style: 'kingdom', size: 19, color: labelColor },
        { x: 24, y: 74, text: pick(seaNames, 0), style: 'ocean', size: 17, color: oceanColor }
      );
      routes.push({
        name: 'Monsoon Sea Lane',
        style: 'sealane',
        points: [{ x: 18, y: 42 }, { x: 38, y: 46 }, { x: 58, y: 52 }, { x: 80, y: 44 }]
      });
    } else if (template === 'kingdoms') {
      labels.push(
        { x: 33, y: 32, text: 'NORTHERN CROWN', style: 'kingdom', size: 22, color: labelColor },
        { x: 67, y: 34, text: 'EASTERN MARCH', style: 'kingdom', size: 20, color: labelColor },
        { x: 46, y: 66, text: 'SOUTHERN DOMINION', style: 'kingdom', size: 21, color: labelColor }
      );
      routes.push(
        {
          name: 'Imperial Silk Road',
          style: 'trade',
          points: [{ x: 28, y: 38 }, { x: 46, y: 45 }, { x: 68, y: 39 }]
        },
        {
          name: 'Border Frontier',
          style: 'warfront',
          points: [{ x: 44, y: 55 }, { x: 54, y: 60 }, { x: 65, y: 64 }]
        }
      );
    } else if (template === 'galaxy') {
      labels.push(
        { x: 50, y: 42, text: 'CORE NEXUS', style: 'sector', size: 16, color: '#fef08a' },
        { x: 24, y: 28, text: 'SECTOR ALPHA-01', style: 'sector', size: 13, color: '#7dd3fc' },
        { x: 76, y: 72, text: 'OUTER RIM EXPANSE', style: 'sector', size: 13, color: '#c4b5fd' }
      );
      routes.push({
        name: 'Core-Rim Hyperlane',
        style: 'hyperlane',
        points: [{ x: 24, y: 34 }, { x: 42, y: 46 }, { x: 58, y: 52 }, { x: 76, y: 66 }]
      });
    } else if (template === 'starsystem') {
      labels.push(
        { x: 50, y: 57, text: 'SOLIS LUMINARY', style: 'sector', size: 13, color: '#fef08a' },
        { x: 69, y: 34, text: 'HABITABLE ZONE', style: 'sector', size: 12, color: '#6ee7b7' },
        { x: 25, y: 72, text: 'OUTER ASTEROID BELT', style: 'sector', size: 12, color: '#93c5fd' }
      );
    } else if (template === 'city') {
      labels.push(
        { x: 50, y: 50, text: 'CITADEL KEEP', style: 'kingdom', size: 17, color: labelColor },
        { x: 34, y: 34, text: 'NOBLE QUARTER', style: 'city', size: 13, color: labelColor },
        { x: 66, y: 36, text: 'MARKET WARD', style: 'city', size: 13, color: labelColor },
        { x: 56, y: 71, text: 'Grand Canal', style: 'ocean', size: 14, color: oceanColor }
      );
    }
    return { labels, routes };
  }

  function generateProceduralWorld(config) {
    const cfg = config || {};
    const tpl = TEMPLATES.find(t => t.id === cfg.template) || TEMPLATES[0];
    const seed = cfg.seed !== undefined && cfg.seed !== '' ? cfg.seed : Math.floor(1000 + Math.random() * 89999);
    const theme = cfg.theme || tpl.defaultTheme;
    const shape = cfg.shape || tpl.defaultShape;
    const density = clamp(Number(cfg.density !== undefined ? cfg.density : 52), 15, 85);
    const gridType = cfg.gridType !== undefined ? cfg.gridType : tpl.defaultGrid;
    const showCompass = cfg.showCompass !== undefined ? !!cfg.showCompass : true;
    const showScaleBar = cfg.showScaleBar !== undefined ? !!cfg.showScaleBar : true;
    const scaleUnit = cfg.scaleUnit || tpl.defaultUnit;
    const mapWidthInUnits = Math.max(1, Number(cfg.mapWidthInUnits || tpl.defaultWidthUnits) || 1200);
    const title = String(cfg.title || tpl.defaultTitle).trim() || tpl.defaultTitle;

    // Resolve target mapId (optionally creating a new Universe Atlas realm)
    let targetMapId = getActiveMapIdSafe(cfg.mapId);
    if (cfg.createNewRealm && typeof Storage !== 'undefined' && Storage && typeof Storage.createChildMap === 'function') {
      const parentId = tpl.tier === 'galaxy' ? null : targetMapId;
      const created = Storage.createChildMap(parentId, {
        title,
        tier: tpl.tier,
        celestialTheme: theme,
        shape,
        orbitalRings: tpl.id === 'starsystem' || gridType === 'polar'
      });
      if (created && created.id) {
        targetMapId = created.id;
        if (typeof root !== 'undefined' && typeof root.switchAtlasMap === 'function') {
          root.switchAtlasMap(created.id);
        } else if (typeof Storage.setActiveMapId === 'function') {
          Storage.setActiveMapId(created.id);
        }
      }
    }

    // Apply shape/dimensions
    const dims = (typeof Storage !== 'undefined' && Storage && typeof Storage.getDimensionsForShape === 'function')
      ? Storage.getDimensionsForShape(shape, cfg.width, cfg.height)
      : { width: cfg.width || 1600, height: cfg.height || 1000 };
    const w = cfg.width || dims.width;
    const h = cfg.height || dims.height;

    if (typeof root !== 'undefined' && typeof root.setMapCanvasShape === 'function' && !cfg.targetCanvas) {
      root.setMapCanvasShape(shape, w, h, shape === 'oval' ? 'oval' : (shape === 'parchment' ? 'parchment' : 'landscape'), { skipLayerResize: true });
    }

    // Update map metadata in Storage
    if (typeof Storage !== 'undefined' && Storage && typeof Storage.saveMap === 'function') {
      const existing = (typeof Storage.getMap === 'function' ? Storage.getMap(targetMapId) : {}) || {};
      Storage.saveMap(Object.assign({}, existing, {
        title,
        name: title,
        tier: tpl.tier,
        shape,
        width: w,
        height: h,
        celestialTheme: theme,
        orbitalRings: tpl.id === 'starsystem'
      }), targetMapId);
      if (typeof Storage.saveMapToRegistry === 'function') {
        const regItem = (typeof Storage.getMapById === 'function' ? Storage.getMapById(targetMapId) : null) || {};
        Storage.saveMapToRegistry(Object.assign({}, regItem, {
          id: targetMapId,
          title,
          name: title,
          tier: tpl.tier,
          shape,
          width: w,
          height: h,
          celestialTheme: theme,
          orbitalRings: tpl.id === 'starsystem'
        }));
      }
    }

    // Pick render target canvas
    let canvas = cfg.targetCanvas || null;
    if (!canvas && typeof document !== 'undefined' && document.getElementById) {
      canvas = document.getElementById('map-canvas');
    }
    if (!canvas && typeof document !== 'undefined' && typeof document.createElement === 'function') {
      canvas = document.createElement('canvas');
    }
    if (canvas) {
      canvas.width = w;
      canvas.height = h;
      renderProceduralToCanvas(canvas, {
        template: tpl.id,
        seed,
        theme,
        density,
        previewOnly: false
      });
    }

    // Save generated canvas image per mapId so multi-realm switching & reloads preserve it 100%
    let dataUrl = null;
    if (canvas && typeof canvas.toDataURL === 'function') {
      try {
        dataUrl = canvas.toDataURL('image/jpeg', 0.88) || canvas.toDataURL('image/png');
      } catch (_) {
        try { dataUrl = canvas.toDataURL(); } catch (__) {}
      }
    }
    if (dataUrl && typeof Storage !== 'undefined' && Storage && typeof Storage.saveCustomMapImage === 'function') {
      const saved = Storage.saveCustomMapImage(dataUrl, targetMapId);
      if (saved === false && canvas && typeof canvas.toDataURL === 'function') {
        try {
          const compact = canvas.toDataURL('image/jpeg', 0.68);
          if (compact) Storage.saveCustomMapImage(compact, targetMapId);
        } catch (_) {}
      }
    }

    // Ensure #map-canvas stays visible and #map-custom-img doesn't show stale image
    if (!cfg.targetCanvas && typeof document !== 'undefined' && document.getElementById) {
      const baseEl = document.getElementById('map-canvas');
      if (baseEl) {
        baseEl.classList.remove('hidden');
        baseEl.style.display = 'block';
      }
      const customImg = document.getElementById('map-custom-img');
      if (customImg) {
        customImg.classList.add('hidden');
        customImg.style.display = 'none';
      }
    }

    // Save Overlay Options & optional Starter Labels/Routes
    const state = readProState(targetMapId);
    state.overlay = {
      gridType,
      gridSize: clamp(Number(cfg.gridSize) || 80, 32, 240),
      gridOpacity: clamp(Number(cfg.gridOpacity) || 0.24, 0.05, 0.75),
      showCompass,
      showScaleBar,
      scaleUnit,
      mapWidthInUnits
    };
    state.meta = { template: tpl.id, seed: String(seed), density, theme, generatedAt: Date.now() };

    let labelsAdded = 0;
    let routesAdded = 0;
    if (cfg.addStarterContent !== false) {
      const starters = buildStarterAnnotations(tpl.id, seed, theme);
      if (cfg.replaceAnnotations !== false) {
        state.labels = [];
        state.routes = [];
      }
      starters.labels.forEach(l => {
        const preset = LABEL_PRESETS[l.style] || LABEL_PRESETS.kingdom;
        state.labels.push({
          id: uid('lbl'),
          x: l.x,
          y: l.y,
          text: l.text,
          style: preset.id,
          size: l.size || preset.size,
          color: l.color || preset.color,
          rotation: l.rotation || 0
        });
        labelsAdded++;
      });
      starters.routes.forEach(r => {
        const st = ROUTE_STYLES[r.style] || ROUTE_STYLES.trade;
        state.routes.push({
          id: uid('rte'),
          name: r.name || st.label,
          style: st.id,
          color: r.color || st.color,
          width: r.width || st.width,
          curved: true,
          points: r.points
        });
        routesAdded++;
      });
    }
    writeProState(state, targetMapId);

    // Sync existing Atlas navigation UI & camera
    if (!cfg.targetCanvas && typeof root !== 'undefined') {
      if (typeof root.updateAtlasNavigationUI === 'function') {
        try { root.updateAtlasNavigationUI(); } catch (_) {}
      }
      refreshOverlay(targetMapId);
      if (typeof root.resetMapCamera === 'function') {
        try { root.resetMapCamera(); } catch (_) {}
      }
    }

    return {
      mapId: targetMapId,
      template: tpl.id,
      seed: String(seed),
      theme,
      width: w,
      height: h,
      labelsAdded,
      routesAdded,
      dataUrl
    };
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // 5. Overlay Canvas Renderer (Grid, Compass Rose, Scale Bar) & Composite Export
  // ══════════════════════════════════════════════════════════════════════════════

  function resolveMapTheme(mapId) {
    try {
      if (typeof Storage !== 'undefined' && Storage && typeof Storage.getMap === 'function') {
        const m = Storage.getMap(mapId);
        if (m && m.celestialTheme) return m.celestialTheme;
      }
    } catch (_) {}
    return 'obsidian-grid';
  }

  function drawGridOverlay(ctx, w, h, opts) {
    const gridType = (opts && opts.gridType) || 'none';
    if (gridType === 'none') return;
    const pal = getPaletteForTheme((opts && opts.theme) || resolveMapTheme());
    const opacity = clamp(Number(opts && opts.gridOpacity) || 0.24, 0.05, 0.75);
    const size = clamp(Number(opts && opts.gridSize) || 80, 24, 240);
    const strokeCol = pal.gridColor.replace('OP', opacity.toFixed(2));
    const scale = Math.max(0.5, w / 1600);

    ctx.save();
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = Math.max(0.8, 1 * scale);

    if (gridType === 'square') {
      let colIdx = 0;
      for (let x = size; x < w; x += size) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
        colIdx++;
      }
      for (let y = size; y < h; y += size) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      // Subtle alphanumeric grid ticks along top & left margins
      if (typeof ctx.fillText === 'function' && w >= 600) {
        ctx.fillStyle = pal.gridColor.replace('OP', Math.min(0.75, opacity + 0.25).toFixed(2));
        ctx.font = `${Math.round(10 * scale)}px JetBrains Mono, monospace`;
        ctx.textAlign = 'center';
        for (let i = 0; i * size + size / 2 < w; i++) {
          const code = i < 26 ? String.fromCharCode(65 + i) : `${String.fromCharCode(65 + Math.floor(i / 26) - 1)}${String.fromCharCode(65 + (i % 26))}`;
          ctx.fillText(code, i * size + size / 2, Math.round(16 * scale));
        }
        ctx.textAlign = 'left';
        for (let j = 0; j * size + size / 2 < h; j++) {
          ctx.fillText(String(j + 1), Math.round(8 * scale), j * size + size / 2 + 4 * scale);
        }
      }
    } else if (gridType === 'hex') {
      const r = size * 0.58;
      const hexH = Math.sqrt(3) * r;
      const stepX = 1.5 * r;
      ctx.beginPath();
      for (let col = -1, x = 0; x < w + r * 2; col++, x = col * stepX) {
        const yOff = (col & 1) ? hexH / 2 : 0;
        for (let y = -hexH + yOff; y < h + hexH; y += hexH) {
          for (let side = 0; side < 6; side++) {
            const ang = (Math.PI / 3) * side;
            const vx = x + r * Math.cos(ang);
            const vy = y + r * Math.sin(ang);
            if (side === 0) ctx.moveTo(vx, vy);
            else ctx.lineTo(vx, vy);
          }
          ctx.closePath();
        }
      }
      ctx.stroke();
    } else if (gridType === 'polar') {
      const cx = w / 2;
      const cy = h / 2;
      const maxR = Math.hypot(cx, cy);
      if (ctx.setLineDash) ctx.setLineDash([5 * scale, 5 * scale]);
      for (let rr = size; rr < maxR; rr += size) {
        ctx.beginPath();
        ctx.arc(cx, cy, rr, 0, Math.PI * 2);
        ctx.stroke();
      }
      if (ctx.setLineDash) ctx.setLineDash([]);
      for (let deg = 0; deg < 360; deg += 30) {
        const rad = (deg * Math.PI) / 180;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(rad) * maxR, cy + Math.sin(rad) * maxR);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawCompassRose(ctx, w, h, theme) {
    const pal = getPaletteForTheme(theme || resolveMapTheme());
    const scale = Math.max(0.45, Math.min(1.6, w / 1600));
    const r = 42 * scale;
    const cx = w - 76 * scale;
    const cy = h - 76 * scale;

    ctx.save();
    // Subtle translucent backing ring for crisp legibility
    ctx.fillStyle = pal.light ? 'rgba(245, 236, 214, 0.65)' : 'rgba(9, 13, 24, 0.58)';
    ctx.beginPath();
    ctx.arc(cx, cy, r * 1.18, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = pal.borderInk;
    ctx.lineWidth = Math.max(1, 1.3 * scale);
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
    ctx.stroke();

    // 8-point mariner rose (intercardinals + cardinals)
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4 - Math.PI / 2;
      const isCardinal = i % 2 === 0;
      const len = isCardinal ? r * 0.96 : r * 0.58;
      const base = isCardinal ? r * 0.22 : r * 0.14;

      // Bright half
      ctx.fillStyle = i === 0 ? '#ef4444' : (isCardinal ? pal.ink : (pal.light ? '#78644c' : '#64748b'));
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(ang - 0.35) * base, cy + Math.sin(ang - 0.35) * base);
      ctx.lineTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
      ctx.closePath();
      ctx.fill();

      // Shaded half
      ctx.fillStyle = pal.light ? '#4a3520' : '#1e293b';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(ang + 0.35) * base, cy + Math.sin(ang + 0.35) * base);
      ctx.lineTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
      ctx.closePath();
      ctx.fill();
    }

    if (typeof ctx.fillText === 'function') {
      ctx.font = `700 ${Math.round(12 * scale)}px Cinzel, Georgia, serif`;
      ctx.fillStyle = pal.labelInk;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('N', cx, cy - r - 12 * scale);
      ctx.font = `600 ${Math.round(10 * scale)}px Cinzel, Georgia, serif`;
      ctx.fillText('S', cx, cy + r + 11 * scale);
      ctx.fillText('E', cx + r + 11 * scale, cy);
      ctx.fillText('W', cx - r - 12 * scale, cy);
    }
    ctx.restore();
  }

  function drawScaleBar(ctx, w, h, opts) {
    const pal = getPaletteForTheme((opts && opts.theme) || resolveMapTheme());
    const scale = Math.max(0.45, Math.min(1.6, w / 1600));
    const unit = (opts && opts.scaleUnit) || 'leagues';
    const mapWidthInUnits = Math.max(1, Number(opts && opts.mapWidthInUnits) || 1200);

    // Choose a clean nice round bar distance (~14% of map width)
    const targetUnits = mapWidthInUnits * 0.14;
    const mag = Math.pow(10, Math.floor(Math.log10(Math.max(0.01, targetUnits))));
    const norm = targetUnits / mag;
    const nice = norm < 1.5 ? 1 : (norm < 3.5 ? 2 : (norm < 7.5 ? 5 : 10));
    const barUnits = nice * mag;
    const barPx = clamp((barUnits / mapWidthInUnits) * w, 80 * scale, 260 * scale);

    const x = 44 * scale;
    const y = h - 48 * scale;
    const barH = 7 * scale;
    const segs = 4;
    const segW = barPx / segs;

    ctx.save();
    // Soft backing pill for legibility
    ctx.fillStyle = pal.light ? 'rgba(245, 236, 214, 0.72)' : 'rgba(9, 13, 24, 0.62)';
    if (typeof ctx.fillRect === 'function') {
      ctx.fillRect(x - 10 * scale, y - 22 * scale, barPx + 24 * scale, 36 * scale);
    }

    for (let i = 0; i < segs; i++) {
      ctx.fillStyle = i % 2 === 0 ? pal.ink : (pal.light ? '#f7f0dc' : '#1e293b');
      ctx.fillRect(x + i * segW, y, segW, barH);
    }
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = Math.max(0.9, 1.2 * scale);
    ctx.strokeRect(x, y, barPx, barH);

    if (typeof ctx.fillText === 'function') {
      const unitLabels = { leagues: 'leagues', miles: 'mi', km: 'km', au: 'AU', ly: 'ly', meters: 'm' };
      const uLabel = unitLabels[unit] || unit;
      const fmtVal = (val) => (val >= 1000 ? Math.round(val).toLocaleString('en-US') : (Number.isInteger(val) ? String(val) : val.toFixed(1)));
      ctx.font = `600 ${Math.round(10.5 * scale)}px JetBrains Mono, monospace`;
      ctx.fillStyle = pal.labelInk;
      ctx.textBaseline = 'bottom';
      ctx.textAlign = 'left';
      ctx.fillText('0', x, y - 5 * scale);
      ctx.textAlign = 'center';
      ctx.fillText(fmtVal(barUnits / 2), x + barPx / 2, y - 5 * scale);
      ctx.textAlign = 'right';
      ctx.fillText(`${fmtVal(barUnits)} ${uLabel}`, x + barPx, y - 5 * scale);
    }
    ctx.restore();
  }

  // Smooth Catmull-Rom to Cubic Bezier SVG path string (canvas px coordinates)
  function buildSmoothPathD(points, w, h, curved) {
    if (!points || points.length < 2) return '';
    const pts = points.map(p => ({ x: (p.x / 100) * w, y: (p.y / 100) * h }));
    if (!curved || pts.length === 2) {
      return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    }
    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.y + (p2.y - p0.y) / 6;
      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.y - (p3.y - p1.y) / 6;
      d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
    }
    return d;
  }

  function traceSmoothPathOnCtx(ctx, points, w, h, curved) {
    if (!points || points.length < 2) return;
    const pts = points.map(p => ({ x: (p.x / 100) * w, y: (p.y / 100) * h }));
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    if (!curved || pts.length === 2 || typeof ctx.bezierCurveTo !== 'function') {
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      return;
    }
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(pts.length - 1, i + 2)];
      ctx.bezierCurveTo(
        p1.x + (p2.x - p0.x) / 6, p1.y + (p2.y - p0.y) / 6,
        p2.x - (p3.x - p1.x) / 6, p2.y - (p3.y - p1.y) / 6,
        p2.x, p2.y
      );
    }
  }

  function drawRoutesToContext(ctx, w, h, routes) {
    if (!routes || routes.length === 0) return;
    const scale = Math.max(0.6, w / 1600);
    routes.forEach(route => {
      const st = ROUTE_STYLES[route.style] || ROUTE_STYLES.trade;
      const col = route.color || st.color;
      const lw = (route.width || st.width) * scale;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (st.glow || route.style === 'hyperlane') {
        ctx.strokeStyle = col;
        ctx.globalAlpha = 0.28;
        ctx.lineWidth = lw * 2.8;
        traceSmoothPathOnCtx(ctx, route.points, w, h, route.curved !== false);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      ctx.strokeStyle = col;
      ctx.lineWidth = lw;
      if (ctx.setLineDash && st.dash && st.dash.length) {
        ctx.setLineDash(st.dash.map(v => v * scale));
      }
      traceSmoothPathOnCtx(ctx, route.points, w, h, route.curved !== false);
      ctx.stroke();
      if (ctx.setLineDash) ctx.setLineDash([]);

      // Endpoint nodes
      if (route.points.length >= 2) {
        const start = route.points[0];
        const end = route.points[route.points.length - 1];
        ctx.fillStyle = col;
        [start, end].forEach(pt => {
          ctx.beginPath();
          ctx.arc((pt.x / 100) * w, (pt.y / 100) * h, Math.max(2.5, lw * 0.95), 0, Math.PI * 2);
          ctx.fill();
        });
      }
      ctx.restore();
    });
  }

  function drawLabelsToContext(ctx, w, h, labels, theme) {
    if (!labels || labels.length === 0 || typeof ctx.fillText !== 'function') return;
    const scale = Math.max(0.6, w / 1600);
    const pal = getPaletteForTheme(theme || resolveMapTheme());
    labels.forEach(lbl => {
      const preset = LABEL_PRESETS[lbl.style] || LABEL_PRESETS.kingdom;
      const lx = (lbl.x / 100) * w;
      const ly = (lbl.y / 100) * h;
      const fSize = Math.round((lbl.size || preset.size) * scale);
      const rawText = preset.uppercase ? String(lbl.text || '').toUpperCase() : String(lbl.text || '');
      const text = preset.tracking >= 0.14 ? rawText.split('').join('\u200A') : rawText;

      ctx.save();
      ctx.translate(lx, ly);
      if (lbl.rotation) {
        ctx.rotate((Number(lbl.rotation) * Math.PI) / 180);
      }
      ctx.font = `${preset.italic ? 'italic ' : ''}${preset.weight} ${fSize}px ${preset.font}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Subtle contrast halo
      if (typeof ctx.strokeText === 'function') {
        ctx.lineWidth = Math.max(2.5, fSize * 0.16);
        ctx.lineJoin = 'round';
        ctx.strokeStyle = pal.light ? 'rgba(248, 240, 222, 0.85)' : 'rgba(6, 10, 20, 0.82)';
        ctx.strokeText(text, 0, 0);
      }
      ctx.fillStyle = lbl.color || (pal.light ? preset.darkInkColor : preset.color);
      ctx.fillText(text, 0, 0);
      ctx.restore();
    });
  }

  function drawProLayersToContext(ctx, w, h, mapId, opts) {
    if (!ctx) return;
    const targetId = getActiveMapIdSafe(mapId);
    const state = readProState(targetId);
    const overlay = state.overlay || DEFAULT_OVERLAY;
    const theme = resolveMapTheme(targetId);
    const options = opts || {};

    if (options.includeOverlays !== false && overlay.gridType && overlay.gridType !== 'none') {
      drawGridOverlay(ctx, w, h, Object.assign({}, overlay, { theme }));
    }
    if (options.includeRoutes !== false) {
      drawRoutesToContext(ctx, w, h, state.routes);
    }
    if (options.includeLabels !== false) {
      drawLabelsToContext(ctx, w, h, state.labels, theme);
    }
    if (options.includeOverlays !== false && overlay.showCompass) {
      drawCompassRose(ctx, w, h, theme);
    }
    if (options.includeOverlays !== false && overlay.showScaleBar) {
      drawScaleBar(ctx, w, h, Object.assign({}, overlay, { theme }));
    }
  }

  function exportHighResPng(options) {
    if (typeof document === 'undefined' || typeof document.createElement !== 'function') return null;
    const opts = options || {};
    const activeMapId = getActiveMapIdSafe(opts.mapId);
    const dims = getCanvasDimensions();
    const mult = clamp(Number(opts.scale) || 1, 1, 2);
    const w = Math.round(dims.width * mult);
    const h = Math.round(dims.height * mult);

    const expCanvas = document.createElement('canvas');
    expCanvas.width = w;
    expCanvas.height = h;
    const ctx = expCanvas.getContext && expCanvas.getContext('2d');
    if (!ctx) return null;

    const mapStage = document.getElementById('map-stage');
    const curMap = (typeof Storage !== 'undefined' && Storage && typeof Storage.getMap === 'function')
      ? (Storage.getMap(activeMapId) || {}) : {};
    const stageBoundary = mapStage && mapStage.dataset ? (mapStage.dataset.boundaryShape || mapStage.dataset.shape) : null;
    const isOval = stageBoundary === 'oval' || curMap.boundaryShape === 'oval' || curMap.shape === 'oval';

    if (isOval && typeof ctx.ellipse === 'function' && typeof ctx.clip === 'function') {
      ctx.beginPath();
      ctx.ellipse(w / 2, h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
      ctx.clip();
    }

    // 1. Base map canvas or uploaded custom image
    const baseCanvas = document.getElementById('map-canvas');
    const customImg = document.getElementById('map-custom-img');
    let drewCustom = false;
    if (customImg && customImg.classList && !customImg.classList.contains('hidden') && customImg.style.display !== 'none') {
      try {
        ctx.drawImage(customImg, 0, 0, w, h);
        drewCustom = true;
      } catch (_) {}
    }
    if (!drewCustom && baseCanvas) {
      try { ctx.drawImage(baseCanvas, 0, 0, w, h); } catch (_) {}
    }

    // 2. Paint studio composite canvas
    if (typeof root !== 'undefined' && typeof root.renderCompositeLayers === 'function') {
      try { root.renderCompositeLayers(); } catch (_) {}
    }
    const paintCanvas = document.getElementById('map-paint-canvas');
    if (paintCanvas) {
      try { ctx.drawImage(paintCanvas, 0, 0, w, h); } catch (_) {}
    }

    // 3. Territory Regions
    if (opts.includeRegions !== false && typeof Storage !== 'undefined' && Storage && typeof Storage.getAllMapRegions === 'function') {
      const regions = Storage.getAllMapRegions(activeMapId) || [];
      const s = w / 1600;
      regions.forEach(reg => {
        ctx.save();
        ctx.strokeStyle = reg.color || '#ef4444';
        ctx.fillStyle = reg.color || '#ef4444';
        ctx.lineWidth = Math.max(1.5, 2 * s);
        if (reg.shape === 'circle') {
          const c = (reg.points && reg.points[0]) || { x: 50, y: 50 };
          ctx.globalAlpha = 0.22;
          ctx.beginPath();
          ctx.arc((c.x / 100) * w, (c.y / 100) * h, (reg.radius || 90) * s, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 0.82;
          ctx.stroke();
        } else if (Array.isArray(reg.points) && reg.points.length >= 3) {
          ctx.globalAlpha = 0.22;
          ctx.beginPath();
          reg.points.forEach((pt, idx) => {
            const rx = (pt.x / 100) * w;
            const ry = (pt.y / 100) * h;
            if (idx === 0) ctx.moveTo(rx, ry);
            else ctx.lineTo(rx, ry);
          });
          ctx.closePath();
          ctx.fill();
          ctx.globalAlpha = 0.82;
          ctx.stroke();
        }
        ctx.restore();
      });
    }

    // 4. Pro Cartography Overlays (Grid, Vector Routes, Typography Labels, Compass, Scale Bar)
    drawProLayersToContext(ctx, w, h, activeMapId, opts);

    // 5. Landmark Pins
    if (opts.includePins !== false && typeof Storage !== 'undefined' && Storage && typeof Storage.getAllMapPins === 'function') {
      const pins = Storage.getAllMapPins(activeMapId) || [];
      const s = w / 1600;
      pins.forEach(pin => {
        const px = (pin.x / 100) * w;
        const py = (pin.y / 100) * h;
        ctx.save();
        ctx.fillStyle = pin.pinColor || pin.color || '#ef4444';
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = Math.max(1.5, 2 * s);
        ctx.beginPath();
        ctx.arc(px, py, Math.round(6.5 * s), 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        if (typeof ctx.fillText === 'function') {
          ctx.font = `600 ${Math.round(12 * s)}px Inter, sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillStyle = '#f8fafc';
          ctx.fillText(pin.title || 'Landmark', px, py + Math.round(18 * s));
        }
        ctx.restore();
      });
    }

    let dataUrl = '';
    try {
      dataUrl = typeof expCanvas.toDataURL === 'function' ? expCanvas.toDataURL('image/png') : '';
    } catch (_) {}

    if (opts.download !== false && dataUrl && typeof document.createElement === 'function') {
      try {
        const a = document.createElement('a');
        a.href = dataUrl;
        const slug = (curMap.title || curMap.name || 'world').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'world';
        a.download = `lordspey-${slug}-pro-${w}x${h}.png`;
        if (document.body && typeof document.body.appendChild === 'function') {
          document.body.appendChild(a);
          if (typeof a.click === 'function') a.click();
          document.body.removeChild(a);
        }
        showToast(`Exported high-res map (${w}×${h} PNG)`, 'success');
      } catch (_) {}
    }

    return { dataUrl, width: w, height: h };
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // 6. Live Interactive Stage Layers (Overlay Canvas, SVG Routes, HTML Labels)
  // ══════════════════════════════════════════════════════════════════════════════

  const uiState = {
    initialized: false,
    activeTool: 'pan', // 'pan' | 'route' | 'label' | 'measure'
    activeFlyout: null, // 'route' | 'label' | 'measure' | 'overlay' | null
    mobileSheetOpen: false,
    mobileSubpanel: null,
    labelPopoverOpen: false,
    wizardOpen: false,
    wizardStep: 1,
    wizardConfig: {
      template: 'continent',
      seed: '4219',
      theme: 'standard-parchment',
      density: 52,
      shape: 'landscape',
      gridType: 'none',
      showCompass: true,
      showScaleBar: true,
      scaleUnit: 'leagues',
      mapWidthInUnits: 1200,
      title: 'Aethelgard Continent',
      addStarterContent: true,
      createNewRealm: false
    },
    routeDraft: {
      style: 'trade',
      name: '',
      color: ROUTE_STYLES.trade.color,
      width: ROUTE_STYLES.trade.width,
      points: [],
      hoverPt: null
    },
    labelDraft: {
      style: 'kingdom',
      size: 24,
      color: '#f5e6c8',
      rotation: 0,
      editingId: null,
      pendingCoords: null
    },
    measurePoints: [],
    measureHover: null,
    blankDismissedMapIds: new Set(),
    draggedLabel: null,
    labelDragMoved: false
  };

  function showToast(msg, type) {
    if (typeof root !== 'undefined' && typeof root.showLordSpeyToast === 'function') {
      root.showLordSpeyToast(msg, type || 'info');
    }
  }

  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function ensureStageLayers() {
    if (typeof document === 'undefined' || !document.getElementById) return null;
    const stage = document.getElementById('map-stage');
    if (!stage) return null;
    const dims = getCanvasDimensions();

    let overlayCanvas = document.getElementById('map-pro-overlay-canvas');
    if (!overlayCanvas) {
      overlayCanvas = document.createElement('canvas');
      overlayCanvas.id = 'map-pro-overlay-canvas';
      overlayCanvas.className = 'map-pro-overlay-canvas';
      stage.appendChild(overlayCanvas);
    }
    if (overlayCanvas.width !== dims.width) overlayCanvas.width = dims.width;
    if (overlayCanvas.height !== dims.height) overlayCanvas.height = dims.height;

    let routesSvg = document.getElementById('map-pro-routes-svg');
    if (!routesSvg && typeof document.createElementNS === 'function') {
      routesSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      routesSvg.id = 'map-pro-routes-svg';
      routesSvg.setAttribute('class', 'map-pro-routes-svg');
      routesSvg.setAttribute('preserveAspectRatio', 'none');
      stage.appendChild(routesSvg);
    }
    if (routesSvg) {
      routesSvg.setAttribute('viewBox', `0 0 ${dims.width} ${dims.height}`);
    }

    let labelsLayer = document.getElementById('map-pro-labels-layer');
    if (!labelsLayer) {
      labelsLayer = document.createElement('div');
      labelsLayer.id = 'map-pro-labels-layer';
      labelsLayer.className = 'map-pro-labels-layer';
      stage.appendChild(labelsLayer);
    }

    let interactLayer = document.getElementById('map-pro-interact-layer');
    if (!interactLayer) {
      interactLayer = document.createElement('div');
      interactLayer.id = 'map-pro-interact-layer';
      interactLayer.className = 'map-pro-interact-layer';
      stage.appendChild(interactLayer);
      bindInteractLayerEvents(interactLayer);
    }

    return { stage, overlayCanvas, routesSvg, labelsLayer, interactLayer, dims };
  }

  function renderOverlayCanvas(mapId) {
    const layers = ensureStageLayers();
    if (!layers || !layers.overlayCanvas || typeof layers.overlayCanvas.getContext !== 'function') return;
    const ctx = layers.overlayCanvas.getContext('2d');
    if (!ctx) return;
    const w = layers.dims.width;
    const h = layers.dims.height;
    ctx.clearRect(0, 0, w, h);

    const targetId = getActiveMapIdSafe(mapId);
    const overlay = getOverlayOptions(targetId);
    const theme = resolveMapTheme(targetId);

    if (overlay.gridType && overlay.gridType !== 'none') {
      drawGridOverlay(ctx, w, h, Object.assign({}, overlay, { theme }));
    }
    if (overlay.showCompass) {
      drawCompassRose(ctx, w, h, theme);
    }
    if (overlay.showScaleBar) {
      drawScaleBar(ctx, w, h, Object.assign({}, overlay, { theme }));
    }
  }

  function renderRoutesSvg(mapId) {
    const layers = ensureStageLayers();
    if (!layers || !layers.routesSvg) return;
    const svg = layers.routesSvg;
    const w = layers.dims.width;
    const h = layers.dims.height;
    const targetId = getActiveMapIdSafe(mapId);
    const routes = getRoutes(targetId);
    const scale = Math.max(0.65, w / 1600);

    if (svg.classList) {
      svg.classList.toggle('routes-interactive', uiState.activeTool === 'route');
    }

    const parts = [];
    parts.push(`<defs><filter id="map-pro-glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`);

    routes.forEach(route => {
      const st = ROUTE_STYLES[route.style] || ROUTE_STYLES.trade;
      const col = route.color || st.color;
      const lw = (route.width || st.width) * scale;
      const d = buildSmoothPathD(route.points, w, h, route.curved !== false);
      if (!d) return;
      const dashAttr = st.dash && st.dash.length ? `stroke-dasharray="${st.dash.map(v => (v * scale).toFixed(1)).join(' ')}"` : '';
      const filterAttr = (st.glow || route.style === 'hyperlane') ? 'filter="url(#map-pro-glow)"' : '';
      parts.push(
        `<g data-route-id="${escHtml(route.id)}">`,
        `<path class="map-pro-route-hit" data-route-id="${escHtml(route.id)}" d="${d}" fill="none" stroke="transparent" stroke-width="${Math.max(14, lw * 4)}" stroke-linecap="round" />`,
        `<path class="map-pro-route-stroke" d="${d}" fill="none" stroke="${escHtml(col)}" stroke-width="${lw.toFixed(1)}" stroke-linecap="round" stroke-linejoin="round" ${dashAttr} ${filterAttr} />`,
        `</g>`
      );
      const pFirst = route.points[0];
      const pLast = route.points[route.points.length - 1];
      [pFirst, pLast].forEach(pt => {
        parts.push(`<circle cx="${((pt.x / 100) * w).toFixed(1)}" cy="${((pt.y / 100) * h).toFixed(1)}" r="${Math.max(3, lw * 1.05).toFixed(1)}" fill="${escHtml(col)}" />`);
      });
    });

    // Live Route Draft Preview
    if (uiState.activeTool === 'route' && uiState.routeDraft.points.length > 0) {
      const previewPts = uiState.routeDraft.hoverPt
        ? uiState.routeDraft.points.concat([uiState.routeDraft.hoverPt])
        : uiState.routeDraft.points;
      const st = ROUTE_STYLES[uiState.routeDraft.style] || ROUTE_STYLES.trade;
      const col = uiState.routeDraft.color || st.color;
      if (previewPts.length >= 2) {
        const d = buildSmoothPathD(previewPts, w, h, true);
        parts.push(`<path d="${d}" fill="none" stroke="${escHtml(col)}" stroke-width="${(3 * scale).toFixed(1)}" stroke-dasharray="6 5" opacity="0.9" />`);
      }
      uiState.routeDraft.points.forEach((pt, idx) => {
        parts.push(`<circle cx="${((pt.x / 100) * w).toFixed(1)}" cy="${((pt.y / 100) * h).toFixed(1)}" r="${(idx === 0 ? 6 : 4.5) * scale}" fill="${escHtml(col)}" stroke="#ffffff" stroke-width="${1.5 * scale}" />`);
      });
    }

    // Live Distance Measurement Ruler Line
    if (uiState.activeTool === 'measure' && uiState.measurePoints.length > 0) {
      const mPts = uiState.measureHover && uiState.measurePoints.length === 1
        ? uiState.measurePoints.concat([uiState.measureHover])
        : uiState.measurePoints;
      if (mPts.length >= 2) {
        const d = buildSmoothPathD(mPts, w, h, false);
        parts.push(`<path d="${d}" fill="none" stroke="#facc15" stroke-width="${(2.6 * scale).toFixed(1)}" stroke-dasharray="8 4" />`);
        const res = measureDistance(mPts, null, { mapId: targetId, width: w, height: h });
        const last = mPts[mPts.length - 1];
        const prev = mPts[mPts.length - 2];
        const mx = (((last.x + prev.x) / 2) / 100) * w;
        const my = (((last.y + prev.y) / 2) / 100) * h - 14 * scale;
        parts.push(
          `<rect x="${(mx - 62 * scale).toFixed(1)}" y="${(my - 12 * scale).toFixed(1)}" width="${(124 * scale).toFixed(1)}" height="${(22 * scale).toFixed(1)}" rx="${(11 * scale).toFixed(1)}" fill="rgba(15, 23, 42, 0.9)" stroke="#facc15" stroke-width="${scale.toFixed(1)}" />`,
          `<text x="${mx.toFixed(1)}" y="${(my + 3 * scale).toFixed(1)}" text-anchor="middle" fill="#fef08a" font-family="JetBrains Mono, monospace" font-size="${Math.round(12 * scale)}" font-weight="600">${escHtml(res.formatted)}</text>`
        );
      }
      uiState.measurePoints.forEach(pt => {
        parts.push(`<circle cx="${((pt.x / 100) * w).toFixed(1)}" cy="${((pt.y / 100) * h).toFixed(1)}" r="${(5.5 * scale).toFixed(1)}" fill="#facc15" stroke="#0f172a" stroke-width="${(2 * scale).toFixed(1)}" />`);
      });
    }

    svg.innerHTML = parts.join('');
  }

  function renderLabelsLayer(mapId) {
    const layers = ensureStageLayers();
    if (!layers || !layers.labelsLayer) return;
    const container = layers.labelsLayer;
    const targetId = getActiveMapIdSafe(mapId);
    const labels = getLabels(targetId);
    const pal = getPaletteForTheme(resolveMapTheme(targetId));

    container.innerHTML = '';
    labels.forEach(lbl => {
      const el = document.createElement('div');
      el.className = `map-pro-label-item style-${lbl.style || 'kingdom'}${pal.light ? ' is-dark-ink' : ''}`;
      el.dataset.labelId = lbl.id;
      el.style.left = `${lbl.x}%`;
      el.style.top = `${lbl.y}%`;
      el.style.fontSize = `${lbl.size || 20}px`;
      el.style.color = lbl.color || (pal.light ? pal.labelInk : '#f8fafc');
      el.style.transform = `translate(-50%, -50%) rotate(${lbl.rotation || 0}deg)`;
      el.textContent = lbl.text;
      el.title = 'Drag to reposition · Double-click to edit';

      const onDown = (ev) => {
        if (ev.touches && ev.touches.length > 1) return;
        if (ev.button !== undefined && ev.button !== 0) return;
        if (typeof ev.stopPropagation === 'function') ev.stopPropagation();
        const clientX = ev.clientX !== undefined ? ev.clientX : (ev.touches && ev.touches[0] ? ev.touches[0].clientX : 0);
        const clientY = ev.clientY !== undefined ? ev.clientY : (ev.touches && ev.touches[0] ? ev.touches[0].clientY : 0);
        uiState.draggedLabel = {
          id: lbl.id,
          el,
          startX: clientX,
          startY: clientY
        };
        uiState.labelDragMoved = false;
        el.classList.add('dragging');
      };

      el.addEventListener('mousedown', onDown);
      el.addEventListener('touchstart', onDown, { passive: true });
      el.addEventListener('dblclick', (ev) => {
        if (typeof ev.stopPropagation === 'function') ev.stopPropagation();
        openLabelEditorPopover(lbl);
      });
      el.addEventListener('click', (ev) => {
        if (typeof ev.stopPropagation === 'function') ev.stopPropagation();
        if (!uiState.labelDragMoved && uiState.activeTool === 'label') {
          openLabelEditorPopover(lbl);
        }
      });

      container.appendChild(el);
    });
  }

  function refreshOverlay(mapId) {
    const targetId = getActiveMapIdSafe(mapId);
    renderOverlayCanvas(targetId);
    renderRoutesSvg(targetId);
    renderLabelsLayer(targetId);
    syncBlankMapStarterPill(targetId);
    if (uiState.activeFlyout) {
      renderFlyoutContent(uiState.activeFlyout);
    }
    if (uiState.mobileSheetOpen && uiState.mobileSubpanel) {
      renderMobileSheet();
    }
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // 7. Interactive Stage Pointer Handling (Routes, Labels, Distance Ruler)
  // ══════════════════════════════════════════════════════════════════════════════

  function clientToStagePercent(ev) {
    const stage = typeof document !== 'undefined' && document.getElementById ? document.getElementById('map-stage') : null;
    if (!stage || typeof stage.getBoundingClientRect !== 'function') return { x: 50, y: 50 };
    const rect = stage.getBoundingClientRect();
    const touch = (ev.touches && ev.touches[0]) || (ev.changedTouches && ev.changedTouches[0]);
    const cx = ev.clientX !== undefined ? ev.clientX : (touch ? touch.clientX : 0);
    const cy = ev.clientY !== undefined ? ev.clientY : (touch ? touch.clientY : 0);
    const x = clamp(((cx - rect.left) / Math.max(1, rect.width)) * 100, 0, 100);
    const y = clamp(((cy - rect.top) / Math.max(1, rect.height)) * 100, 0, 100);
    return { x, y };
  }

  function bindInteractLayerEvents(interactLayer) {
    const handleTap = (ev) => {
      if (uiState.activeTool === 'pan') return;
      if (ev.touches && ev.touches.length > 1) return; // Allow 2-finger pinch zoom!
      if (ev.button !== undefined && ev.button !== 0) return;
      if (typeof ev.stopPropagation === 'function') ev.stopPropagation();
      if (typeof ev.preventDefault === 'function') ev.preventDefault();

      const pt = clientToStagePercent(ev);
      if (uiState.activeTool === 'route') {
        uiState.routeDraft.points.push(pt);
        renderRoutesSvg();
        updateModeBanner();
      } else if (uiState.activeTool === 'label') {
        openLabelEditorPopover({
          x: pt.x,
          y: pt.y,
          style: uiState.labelDraft.style,
          size: uiState.labelDraft.size,
          color: uiState.labelDraft.color,
          rotation: uiState.labelDraft.rotation
        });
      } else if (uiState.activeTool === 'measure') {
        uiState.measurePoints.push(pt);
        renderRoutesSvg();
        updateModeBanner();
      }
    };

    interactLayer.addEventListener('mousedown', handleTap);
    interactLayer.addEventListener('touchstart', (ev) => {
      if (ev.touches && ev.touches.length === 1) {
        handleTap(ev);
      }
    }, { passive: false });

    interactLayer.addEventListener('mousemove', (ev) => {
      if (uiState.activeTool === 'route' && uiState.routeDraft.points.length > 0) {
        uiState.routeDraft.hoverPt = clientToStagePercent(ev);
        renderRoutesSvg();
      } else if (uiState.activeTool === 'measure' && uiState.measurePoints.length === 1) {
        uiState.measureHover = clientToStagePercent(ev);
        renderRoutesSvg();
      }
    });

    interactLayer.addEventListener('dblclick', (ev) => {
      if (uiState.activeTool === 'route' && uiState.routeDraft.points.length >= 2) {
        if (typeof ev.stopPropagation === 'function') ev.stopPropagation();
        commitDraftRoute();
      }
    });
  }

  function commitDraftRoute() {
    if (uiState.routeDraft.points.length < 2) {
      showToast('Place at least 2 points to complete a route', 'warning');
      return null;
    }
    const st = ROUTE_STYLES[uiState.routeDraft.style] || ROUTE_STYLES.trade;
    const saved = addRoute({
      name: uiState.routeDraft.name || st.label,
      style: uiState.routeDraft.style,
      color: uiState.routeDraft.color || st.color,
      width: uiState.routeDraft.width || st.width,
      curved: true,
      points: uiState.routeDraft.points
    });
    uiState.routeDraft.points = [];
    uiState.routeDraft.hoverPt = null;
    uiState.routeDraft.name = '';
    renderRoutesSvg();
    updateModeBanner();
    if (uiState.activeFlyout === 'route') renderFlyoutContent('route');
    showToast(`Added ${saved.name}`, 'success');
    return saved;
  }

  function setActiveTool(toolName) {
    const next = ['pan', 'route', 'label', 'measure'].includes(toolName) ? toolName : 'pan';
    uiState.activeTool = next;

    // Deactivate Paint Studio if engaging a Pro cartography tool
    if (next !== 'pan') {
      const stage = typeof document !== 'undefined' && document.getElementById ? document.getElementById('map-stage') : null;
      if (stage && stage.classList && stage.classList.contains('paint-mode-active') && typeof root.toggleMapStudio === 'function') {
        root.toggleMapStudio(false);
      }
      const cancelDrop = document.getElementById('btn-map-cancel-drop');
      const hintDrop = document.getElementById('map-placement-hint');
      if (cancelDrop && hintDrop && !hintDrop.classList.contains('hidden')) cancelDrop.click();
      const cancelReg = document.getElementById('btn-map-cancel-region');
      const hintReg = document.getElementById('map-region-placement-hint');
      if (cancelReg && hintReg && !hintReg.classList.contains('hidden')) cancelReg.click();
    }

    if (next !== 'route') {
      uiState.routeDraft.points = [];
      uiState.routeDraft.hoverPt = null;
    }
    if (next !== 'measure') {
      uiState.measurePoints = [];
      uiState.measureHover = null;
    }

    const interact = typeof document !== 'undefined' && document.getElementById ? document.getElementById('map-pro-interact-layer') : null;
    if (interact && interact.classList) {
      interact.classList.toggle('active', next !== 'pan');
    }

    updateRailActiveStates();
    updateModeBanner();
    renderRoutesSvg();
  }

  function getActiveTool() {
    return uiState.activeTool;
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // 8. UI Injection: Header Button, Desktop Floating Rail, Flyouts, Mobile Sheet
  // ══════════════════════════════════════════════════════════════════════════════

  const ICONS = {
    sparkle: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.8L19 9.5l-5.2 1.7L12 16l-1.8-4.8L5 9.5l5.2-1.7L12 3z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/></svg>',
    pan: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9l-3 3 3 3"/><path d="M9 5l3-3 3 3"/><path d="M15 19l-3 3-3-3"/><path d="M19 9l3 3-3 3"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="12" y1="2" x2="12" y2="22"/></svg>',
    pin: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    territory: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 21 7 18 19 6 21 3 9 12 2"/></svg>',
    paint: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.37 2.63L14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3z"/><path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/></svg>',
    route: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="6" r="2.5"/><path d="M7.2 16.8C11 14 9 9 16.8 7.2"/></svg>',
    label: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>',
    ruler: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/></svg>',
    grid: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>',
    exportPng: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    fit: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
    tools: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>',
    atlas: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    search: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    upload: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>'
  };

  function injectProUI() {
    if (typeof document === 'undefined' || !document.getElementById) return;
    const mapModal = document.getElementById('map-modal');
    const viewport = document.getElementById('map-viewport');
    if (!mapModal || !viewport) return;

    // 1. Header Create Map Wizard pill + Mobile Fit button
    const actionBtns = mapModal.querySelector ? mapModal.querySelector('.map-action-btns') : null;
    if (actionBtns && !document.getElementById('btn-map-pro-wizard')) {
      const wizardBtn = document.createElement('button');
      wizardBtn.type = 'button';
      wizardBtn.id = 'btn-map-pro-wizard';
      wizardBtn.className = 'map-pro-wizard-trigger map-pro-hud';
      wizardBtn.setAttribute('data-map-hud', 'true');
      wizardBtn.title = 'Open Guided World & Universe Map Creator Wizard';
      wizardBtn.innerHTML = `${ICONS.sparkle}<span>Create<span class="wizard-btn-text-long"> Map</span></span>`;
      wizardBtn.addEventListener('click', (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        openWizard();
      });

      const mobileFitBtn = document.createElement('button');
      mobileFitBtn.type = 'button';
      mobileFitBtn.id = 'btn-map-pro-mobile-fit';
      mobileFitBtn.className = 'map-pro-mobile-fit-btn map-pro-hud';
      mobileFitBtn.setAttribute('data-map-hud', 'true');
      mobileFitBtn.setAttribute('aria-label', 'Fit map to screen');
      mobileFitBtn.title = 'Fit Map to Screen';
      mobileFitBtn.innerHTML = ICONS.fit;
      mobileFitBtn.addEventListener('click', (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        if (typeof root.resetMapCamera === 'function') {
          root.resetMapCamera();
        } else {
          const resetBtn = document.getElementById('btn-map-zoom-reset');
          if (resetBtn) resetBtn.click();
        }
      });

      const closeBtn = document.getElementById('btn-close-map');
      if (closeBtn && closeBtn.parentNode === actionBtns && typeof actionBtns.insertBefore === 'function') {
        actionBtns.insertBefore(wizardBtn, actionBtns.firstChild);
        actionBtns.insertBefore(mobileFitBtn, closeBtn);
      } else {
        actionBtns.appendChild(wizardBtn);
        actionBtns.appendChild(mobileFitBtn);
      }
    }

    // 2. Desktop Slim Floating Cartography Rail
    if (!document.getElementById('map-pro-rail')) {
      const rail = document.createElement('div');
      rail.id = 'map-pro-rail';
      rail.className = 'map-pro-rail map-pro-hud';
      rail.setAttribute('data-map-hud', 'true');
      rail.setAttribute('role', 'toolbar');
      rail.setAttribute('aria-label', 'Cartography Studio Tools');
      rail.innerHTML = `
        <button type="button" class="map-pro-rail-btn rail-wizard-btn" data-pro-action="wizard" data-tooltip="Create World Wizard">${ICONS.sparkle}</button>
        <div class="map-pro-rail-sep"></div>
        <button type="button" class="map-pro-rail-btn active" data-pro-action="pan" data-tooltip="Pan & Select">${ICONS.pan}</button>
        <button type="button" class="map-pro-rail-btn" data-pro-action="pin" data-tooltip="Drop Landmark Pin">${ICONS.pin}</button>
        <button type="button" class="map-pro-rail-btn" data-pro-action="region" data-tooltip="Draw Territory Border">${ICONS.territory}</button>
        <button type="button" class="map-pro-rail-btn" data-pro-action="paint" data-tooltip="Paint Studio">${ICONS.paint}</button>
        <div class="map-pro-rail-sep"></div>
        <button type="button" class="map-pro-rail-btn" data-pro-action="route" data-tooltip="Trade Routes & Hyperlanes">${ICONS.route}</button>
        <button type="button" class="map-pro-rail-btn" data-pro-action="label" data-tooltip="Stamp Typography Label">${ICONS.label}</button>
        <button type="button" class="map-pro-rail-btn" data-pro-action="measure" data-tooltip="Distance Ruler">${ICONS.ruler}</button>
        <button type="button" class="map-pro-rail-btn" data-pro-action="overlay" data-tooltip="Grid, Compass & Scale">${ICONS.grid}</button>
        <div class="map-pro-rail-sep"></div>
        <button type="button" class="map-pro-rail-btn" data-pro-action="export" data-tooltip="Export High-Res PNG">${ICONS.exportPng}</button>
      `;
      rail.addEventListener('mousedown', e => e.stopPropagation());
      rail.addEventListener('click', (e) => {
        e.stopPropagation();
        const btn = e.target && e.target.closest ? e.target.closest('[data-pro-action]') : null;
        if (!btn) return;
        handleRailAction(btn.dataset.proAction);
      });
      viewport.appendChild(rail);
    }

    // 3. Desktop Grouped Flyout Container
    if (!document.getElementById('map-pro-flyout')) {
      const flyout = document.createElement('div');
      flyout.id = 'map-pro-flyout';
      flyout.className = 'map-pro-flyout map-pro-hud hidden';
      if (flyout.classList) flyout.classList.add('hidden');
      flyout.setAttribute('data-map-hud', 'true');
      flyout.addEventListener('mousedown', e => e.stopPropagation());
      flyout.addEventListener('click', e => e.stopPropagation());
      viewport.appendChild(flyout);
    }

    // 4. Contextual Active Tool Top Banner
    if (!document.getElementById('map-pro-mode-banner')) {
      const banner = document.createElement('div');
      banner.id = 'map-pro-mode-banner';
      banner.className = 'map-pro-mode-banner map-pro-hud hidden';
      if (banner.classList) banner.classList.add('hidden');
      banner.setAttribute('data-map-hud', 'true');
      banner.addEventListener('mousedown', e => e.stopPropagation());
      banner.addEventListener('click', e => e.stopPropagation());
      viewport.appendChild(banner);
    }

    // 5. Non-intrusive Blank Map Starter Suggestion Pill
    if (!document.getElementById('map-pro-blank-pill')) {
      const pill = document.createElement('div');
      pill.id = 'map-pro-blank-pill';
      pill.className = 'map-pro-blank-pill map-pro-hud hidden';
      if (pill.classList) pill.classList.add('hidden');
      pill.setAttribute('data-map-hud', 'true');
      pill.innerHTML = `
        <span>Blank canvas — generate a world or star chart in 1 click</span>
        <div class="map-pro-mode-actions">
          <button type="button" id="btn-map-pro-blank-launch" class="btn btn-xs btn-primary">✨ Create Map</button>
          <button type="button" id="btn-map-pro-blank-dismiss" class="icon-btn btn-xs" aria-label="Dismiss">✕</button>
        </div>
      `;
      pill.addEventListener('mousedown', e => e.stopPropagation());
      pill.addEventListener('click', (e) => {
        e.stopPropagation();
        if (e.target && e.target.closest && e.target.closest('#btn-map-pro-blank-launch')) {
          openWizard();
        } else if (e.target && e.target.closest && e.target.closest('#btn-map-pro-blank-dismiss')) {
          uiState.blankDismissedMapIds.add(getActiveMapIdSafe());
          pill.classList.add('hidden');
        }
      });
      viewport.appendChild(pill);
    }

    // 6. Inline Label Stamp Editor Popover
    if (!document.getElementById('map-pro-label-popover')) {
      const pop = document.createElement('div');
      pop.id = 'map-pro-label-popover';
      pop.className = 'map-pro-label-popover map-pro-hud hidden';
      if (pop.classList) pop.classList.add('hidden');
      pop.setAttribute('data-map-hud', 'true');
      pop.addEventListener('mousedown', e => e.stopPropagation());
      pop.addEventListener('click', e => e.stopPropagation());
      viewport.appendChild(pop);
    }

    // 7. Mobile Floating Bottom Bar + Collapsible Tools Bottom Sheet
    if (!document.getElementById('map-pro-mobile-bar')) {
      const bar = document.createElement('div');
      bar.id = 'map-pro-mobile-bar';
      bar.className = 'map-pro-mobile-bar map-pro-hud';
      bar.setAttribute('data-map-hud', 'true');
      bar.innerHTML = `
        <button type="button" class="map-pro-mobile-pill-btn primary" data-mob-bar="wizard">${ICONS.sparkle}<span>Create</span></button>
        <button type="button" class="map-pro-mobile-pill-btn" data-mob-bar="tools">${ICONS.tools}<span>Tools</span></button>
        <button type="button" class="map-pro-mobile-pill-btn" data-mob-bar="paint">${ICONS.paint}<span>Paint</span></button>
      `;
      bar.addEventListener('touchstart', e => e.stopPropagation(), { passive: true });
      bar.addEventListener('mousedown', e => e.stopPropagation());
      bar.addEventListener('click', (e) => {
        e.stopPropagation();
        const btn = e.target && e.target.closest ? e.target.closest('[data-mob-bar]') : null;
        if (!btn) return;
        const act = btn.dataset.mobBar;
        if (act === 'wizard') openWizard();
        else if (act === 'tools') openMobileSheet();
        else if (act === 'paint') {
          closeMobileSheet();
          setActiveTool('pan');
          const pBtn = document.getElementById('btn-map-paint-mode');
          if (pBtn) pBtn.click();
        }
      });
      viewport.appendChild(bar);
    }

    if (!document.getElementById('map-pro-mobile-sheet')) {
      const backdrop = document.createElement('div');
      backdrop.id = 'map-pro-mobile-sheet-backdrop';
      backdrop.className = 'map-pro-mobile-sheet-backdrop map-pro-hud hidden';
      if (backdrop.classList) backdrop.classList.add('hidden');
      backdrop.setAttribute('data-map-hud', 'true');
      backdrop.addEventListener('click', closeMobileSheet);

      const sheet = document.createElement('div');
      sheet.id = 'map-pro-mobile-sheet';
      sheet.className = 'map-pro-mobile-sheet map-pro-hud hidden';
      if (sheet.classList) sheet.classList.add('hidden');
      sheet.setAttribute('data-map-hud', 'true');
      sheet.setAttribute('role', 'dialog');
      sheet.setAttribute('aria-label', 'Map Tools');
      sheet.addEventListener('click', e => e.stopPropagation());

      if (document.body) {
        document.body.appendChild(backdrop);
        document.body.appendChild(sheet);
      }
    }

    // 8. Guided Map Creator Wizard Modal
    if (!document.getElementById('map-pro-wizard-modal')) {
      const wiz = document.createElement('div');
      wiz.id = 'map-pro-wizard-modal';
      wiz.className = 'map-pro-wizard-overlay map-pro-modal hidden';
      if (wiz.classList) wiz.classList.add('hidden');
      wiz.setAttribute('data-map-hud', 'true');
      wiz.setAttribute('role', 'dialog');
      wiz.setAttribute('aria-modal', 'true');
      wiz.setAttribute('aria-label', 'Guided Map Creator Wizard');
      wiz.addEventListener('click', (e) => {
        if (e.target === wiz) closeWizard();
      });
      if (document.body) {
        document.body.appendChild(wiz);
      }
    }
  }

  function handleRailAction(action) {
    if (action === 'wizard') {
      closeFlyout();
      openWizard();
    } else if (action === 'pan') {
      closeFlyout();
      setActiveTool('pan');
      const stage = document.getElementById('map-stage');
      if (stage && stage.classList.contains('paint-mode-active') && typeof root.toggleMapStudio === 'function') {
        root.toggleMapStudio(false);
      }
    } else if (action === 'pin') {
      closeFlyout();
      setActiveTool('pan');
      const btn = document.getElementById('btn-map-drop-pin');
      if (btn) btn.click();
    } else if (action === 'region') {
      closeFlyout();
      setActiveTool('pan');
      const btn = document.getElementById('btn-map-quick-region') || document.getElementById('btn-map-draw-region');
      if (btn) btn.click();
    } else if (action === 'paint') {
      closeFlyout();
      setActiveTool('pan');
      const btn = document.getElementById('btn-map-paint-mode');
      if (btn) btn.click();
    } else if (action === 'route') {
      if (uiState.activeTool === 'route' && uiState.activeFlyout === 'route') {
        closeFlyout();
        setActiveTool('pan');
      } else {
        setActiveTool('route');
        openFlyout('route');
      }
    } else if (action === 'label') {
      if (uiState.activeTool === 'label' && uiState.activeFlyout === 'label') {
        closeFlyout();
        setActiveTool('pan');
      } else {
        setActiveTool('label');
        openFlyout('label');
      }
    } else if (action === 'measure') {
      if (uiState.activeTool === 'measure' && uiState.activeFlyout === 'measure') {
        closeFlyout();
        setActiveTool('pan');
      } else {
        setActiveTool('measure');
        openFlyout('measure');
      }
    } else if (action === 'overlay') {
      if (uiState.activeFlyout === 'overlay') {
        closeFlyout();
      } else {
        openFlyout('overlay');
      }
    } else if (action === 'export') {
      closeFlyout();
      exportHighResPng({ scale: 1 });
    }
    updateRailActiveStates();
  }

  function updateRailActiveStates() {
    if (typeof document === 'undefined' || !document.getElementById) return;
    const rail = document.getElementById('map-pro-rail');
    if (!rail || !rail.querySelectorAll) return;
    const stage = document.getElementById('map-stage');
    const paintOn = !!(stage && stage.classList && stage.classList.contains('paint-mode-active'));
    const pinBtn = document.getElementById('btn-map-drop-pin');
    const pinOn = !!(pinBtn && pinBtn.classList && pinBtn.classList.contains('active'));
    const regBtn = document.getElementById('btn-map-quick-region');
    const regOn = !!(regBtn && regBtn.classList && regBtn.classList.contains('active'));

    rail.querySelectorAll('[data-pro-action]').forEach(btn => {
      const a = btn.dataset.proAction;
      let active = false;
      if (a === 'pan') active = uiState.activeTool === 'pan' && !paintOn && !pinOn && !regOn;
      else if (a === 'paint') active = paintOn;
      else if (a === 'pin') active = pinOn;
      else if (a === 'region') active = regOn;
      else if (a === 'overlay') active = uiState.activeFlyout === 'overlay';
      else active = uiState.activeTool === a;
      btn.classList.toggle('active', active);
    });
  }

  function updateModeBanner() {
    if (typeof document === 'undefined' || !document.getElementById) return;
    const banner = document.getElementById('map-pro-mode-banner');
    if (!banner) return;

    if (uiState.activeTool === 'route') {
      const count = uiState.routeDraft.points.length;
      const st = ROUTE_STYLES[uiState.routeDraft.style] || ROUTE_STYLES.trade;
      banner.classList.remove('hidden');
      banner.innerHTML = `
        <span><strong>${escHtml(st.label)}</strong>: Tap map to place points (${count})</span>
        <div class="map-pro-mode-actions">
          ${count > 0 ? '<button type="button" class="btn btn-xs btn-ghost" data-banner-act="undo-pt">Undo</button>' : ''}
          ${count >= 2 ? '<button type="button" class="btn btn-xs btn-primary" data-banner-act="finish-route">Finish ✓</button>' : ''}
          <button type="button" class="btn btn-xs btn-ghost" data-banner-act="cancel-tool">Done</button>
        </div>
      `;
    } else if (uiState.activeTool === 'label') {
      const preset = LABEL_PRESETS[uiState.labelDraft.style] || LABEL_PRESETS.kingdom;
      banner.classList.remove('hidden');
      banner.innerHTML = `
        <span><strong>Label Stamp (${escHtml(preset.label)})</strong>: Click map to stamp · Double-click label to edit</span>
        <div class="map-pro-mode-actions">
          <button type="button" class="btn btn-xs btn-ghost" data-banner-act="cancel-tool">Done</button>
        </div>
      `;
    } else if (uiState.activeTool === 'measure') {
      const count = uiState.measurePoints.length;
      const res = count >= 2 ? measureDistance(uiState.measurePoints) : null;
      banner.classList.remove('hidden');
      banner.innerHTML = `
        <span><strong>Distance Ruler</strong>: ${res ? `Total <strong>${escHtml(res.formatted)}</strong> (${count} pts)` : 'Click two or more points to measure'}</span>
        <div class="map-pro-mode-actions">
          ${count > 0 ? '<button type="button" class="btn btn-xs btn-ghost" data-banner-act="clear-measure">Clear</button>' : ''}
          <button type="button" class="btn btn-xs btn-ghost" data-banner-act="cancel-tool">Done</button>
        </div>
      `;
    } else {
      banner.classList.add('hidden');
      banner.innerHTML = '';
      return;
    }

    banner.querySelectorAll('[data-banner-act]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const act = btn.dataset.bannerAct;
        if (act === 'undo-pt') {
          uiState.routeDraft.points.pop();
          renderRoutesSvg();
          updateModeBanner();
        } else if (act === 'finish-route') {
          commitDraftRoute();
        } else if (act === 'clear-measure') {
          uiState.measurePoints = [];
          uiState.measureHover = null;
          renderRoutesSvg();
          updateModeBanner();
        } else if (act === 'cancel-tool') {
          closeFlyout();
          setActiveTool('pan');
        }
      });
    });
  }

  function openFlyout(kind) {
    uiState.activeFlyout = kind;
    renderFlyoutContent(kind);
    const el = document.getElementById('map-pro-flyout');
    if (el) el.classList.remove('hidden');
    updateRailActiveStates();
  }

  function closeFlyout() {
    uiState.activeFlyout = null;
    const el = document.getElementById('map-pro-flyout');
    if (el) el.classList.add('hidden');
    updateRailActiveStates();
  }

  function renderFlyoutContent(kind) {
    const el = document.getElementById('map-pro-flyout');
    if (!el) return;

    if (kind === 'route') {
      const routes = getRoutes();
      el.innerHTML = `
        <div class="map-pro-flyout-header">
          <span class="map-pro-flyout-title">${ICONS.route} Routes &amp; Paths</span>
          <button type="button" class="icon-btn btn-xs" data-fly-close>✕</button>
        </div>
        <div class="map-pro-field">
          <label>Path Style</label>
          <div class="map-pro-chip-group">
            ${Object.values(ROUTE_STYLES).map(s => `
              <button type="button" class="map-pro-chip${uiState.routeDraft.style === s.id ? ' active' : ''}" data-route-style="${s.id}">
                <span class="map-pro-dot" style="background:${s.color};"></span>${escHtml(s.label)}
              </button>
            `).join('')}
          </div>
        </div>
        <div class="map-pro-field">
          <label for="pro-route-name">Route Name</label>
          <input type="text" id="pro-route-name" placeholder="e.g. Royal Spice Road" value="${escHtml(uiState.routeDraft.name)}" />
        </div>
        <div class="map-pro-field-row">
          <div class="map-pro-field">
            <label for="pro-route-color">Color</label>
            <input type="color" id="pro-route-color" value="${escHtml(uiState.routeDraft.color)}" style="height:34px;padding:2px;" />
          </div>
          <div class="map-pro-field">
            <label for="pro-route-width">Width (${uiState.routeDraft.width}px)</label>
            <input type="range" id="pro-route-width" min="1" max="8" step="0.5" value="${uiState.routeDraft.width}" />
          </div>
        </div>
        ${routes.length > 0 ? `
          <div class="map-pro-field">
            <label>Saved Routes (${routes.length})</label>
            <div class="map-pro-list-mini">
              ${routes.map(r => `
                <div class="map-pro-list-row">
                  <span class="map-pro-list-row-name"><span class="map-pro-dot" style="background:${escHtml(r.color)};"></span>${escHtml(r.name)}</span>
                  <button type="button" class="icon-btn btn-xs" data-del-route="${escHtml(r.id)}" title="Delete route">✕</button>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      `;
      bindRouteControls(el);
    } else if (kind === 'label') {
      const labels = getLabels();
      el.innerHTML = `
        <div class="map-pro-flyout-header">
          <span class="map-pro-flyout-title">${ICONS.label} Typography Labels</span>
          <button type="button" class="icon-btn btn-xs" data-fly-close>✕</button>
        </div>
        <div class="map-pro-field">
          <label>Typography Style</label>
          <div class="map-pro-chip-group">
            ${Object.values(LABEL_PRESETS).map(p => `
              <button type="button" class="map-pro-chip${uiState.labelDraft.style === p.id ? ' active' : ''}" data-label-preset="${p.id}">${escHtml(p.label)}</button>
            `).join('')}
          </div>
        </div>
        <div class="map-pro-field-row">
          <div class="map-pro-field">
            <label for="pro-lbl-size">Size (${uiState.labelDraft.size}px)</label>
            <input type="range" id="pro-lbl-size" min="11" max="44" value="${uiState.labelDraft.size}" />
          </div>
          <div class="map-pro-field">
            <label for="pro-lbl-color">Ink</label>
            <input type="color" id="pro-lbl-color" value="${escHtml(uiState.labelDraft.color)}" style="height:34px;padding:2px;" />
          </div>
        </div>
        ${labels.length > 0 ? `
          <div class="map-pro-field">
            <label>Map Labels (${labels.length})</label>
            <div class="map-pro-list-mini">
              ${labels.map(l => `
                <div class="map-pro-list-row">
                  <span class="map-pro-list-row-name">${escHtml(l.text)}</span>
                  <button type="button" class="icon-btn btn-xs" data-del-label="${escHtml(l.id)}" title="Delete label">✕</button>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      `;
      bindLabelFlyoutControls(el);
    } else if (kind === 'measure') {
      const ov = getOverlayOptions();
      const res = uiState.measurePoints.length >= 2 ? measureDistance(uiState.measurePoints) : null;
      el.innerHTML = `
        <div class="map-pro-flyout-header">
          <span class="map-pro-flyout-title">${ICONS.ruler} Distance Ruler</span>
          <button type="button" class="icon-btn btn-xs" data-fly-close>✕</button>
        </div>
        <div class="map-pro-field">
          <label>Measured Span</label>
          <div class="map-pro-list-row" style="font-weight:700;justify-content:center;padding:8px;">
            ${res ? escHtml(res.formatted) : 'Click 2+ points on map'}
          </div>
        </div>
        <div class="map-pro-field-row">
          <div class="map-pro-field">
            <label for="pro-scale-width">Map Width</label>
            <input type="number" id="pro-scale-width" min="1" max="10000000" value="${ov.mapWidthInUnits}" />
          </div>
          <div class="map-pro-field">
            <label for="pro-scale-unit">Unit</label>
            <select id="pro-scale-unit">
              ${['leagues', 'miles', 'km', 'au', 'ly', 'meters'].map(u => `<option value="${u}"${ov.scaleUnit === u ? ' selected' : ''}>${u}</option>`).join('')}
            </select>
          </div>
        </div>
        <button type="button" class="btn btn-xs btn-ghost" data-clear-measure>Reset Ruler Points</button>
      `;
      bindMeasureControls(el);
    } else if (kind === 'overlay') {
      const ov = getOverlayOptions();
      el.innerHTML = `
        <div class="map-pro-flyout-header">
          <span class="map-pro-flyout-title">${ICONS.grid} Grid &amp; Map Overlays</span>
          <button type="button" class="icon-btn btn-xs" data-fly-close>✕</button>
        </div>
        <div class="map-pro-field">
          <label>Grid Overlay</label>
          <div class="map-pro-chip-group">
            ${[
              { id: 'none', name: 'None' },
              { id: 'square', name: 'Square' },
              { id: 'hex', name: 'Hex' },
              { id: 'polar', name: 'Polar Orbits' }
            ].map(g => `<button type="button" class="map-pro-chip${ov.gridType === g.id ? ' active' : ''}" data-grid-type="${g.id}">${g.name}</button>`).join('')}
          </div>
        </div>
        <div class="map-pro-field">
          <label for="pro-grid-size">Cell Size (${ov.gridSize}px)</label>
          <input type="range" id="pro-grid-size" min="40" max="180" step="10" value="${ov.gridSize}" />
        </div>
        <div class="map-pro-field">
          <label for="pro-grid-opacity">Opacity (${Math.round(ov.gridOpacity * 100)}%)</label>
          <input type="range" id="pro-grid-opacity" min="8" max="60" value="${Math.round(ov.gridOpacity * 100)}" />
        </div>
        <label class="map-pro-toggle-row">
          <span>Cartographer Compass Rose</span>
          <input type="checkbox" id="pro-ov-compass"${ov.showCompass ? ' checked' : ''} />
        </label>
        <label class="map-pro-toggle-row">
          <span>Distance Scale Bar</span>
          <input type="checkbox" id="pro-ov-scalebar"${ov.showScaleBar ? ' checked' : ''} />
        </label>
        <div class="map-pro-field-row">
          <div class="map-pro-field">
            <label for="pro-ov-width">Map Span</label>
            <input type="number" id="pro-ov-width" min="1" max="10000000" value="${ov.mapWidthInUnits}" />
          </div>
          <div class="map-pro-field">
            <label for="pro-ov-unit">Unit</label>
            <select id="pro-ov-unit">
              ${['leagues', 'miles', 'km', 'au', 'ly', 'meters'].map(u => `<option value="${u}"${ov.scaleUnit === u ? ' selected' : ''}>${u}</option>`).join('')}
            </select>
          </div>
        </div>
      `;
      bindOverlayControls(el);
    }

    const closeBtn = el.querySelector('[data-fly-close]');
    if (closeBtn) closeBtn.addEventListener('click', closeFlyout);
  }

  function bindRouteControls(container) {
    container.querySelectorAll('[data-route-style]').forEach(btn => {
      btn.addEventListener('click', () => {
        const st = ROUTE_STYLES[btn.dataset.routeStyle] || ROUTE_STYLES.trade;
        uiState.routeDraft.style = st.id;
        uiState.routeDraft.color = st.color;
        uiState.routeDraft.width = st.width;
        renderRoutesSvg();
        updateModeBanner();
        if (uiState.activeFlyout === 'route') renderFlyoutContent('route');
        if (uiState.mobileSheetOpen) renderMobileSheet();
      });
    });
    const nameIn = container.querySelector('#pro-route-name');
    if (nameIn) nameIn.addEventListener('input', () => { uiState.routeDraft.name = nameIn.value; });
    const colIn = container.querySelector('#pro-route-color');
    if (colIn) colIn.addEventListener('input', () => { uiState.routeDraft.color = colIn.value; renderRoutesSvg(); });
    const wIn = container.querySelector('#pro-route-width');
    if (wIn) wIn.addEventListener('input', () => { uiState.routeDraft.width = parseFloat(wIn.value) || 3; });
    container.querySelectorAll('[data-del-route]').forEach(btn => {
      btn.addEventListener('click', () => {
        deleteRoute(btn.dataset.delRoute);
        if (uiState.activeFlyout === 'route') renderFlyoutContent('route');
        if (uiState.mobileSheetOpen) renderMobileSheet();
      });
    });
  }

  function bindLabelFlyoutControls(container) {
    container.querySelectorAll('[data-label-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = LABEL_PRESETS[btn.dataset.labelPreset] || LABEL_PRESETS.kingdom;
        const pal = getPaletteForTheme(resolveMapTheme());
        uiState.labelDraft.style = p.id;
        uiState.labelDraft.size = p.size;
        uiState.labelDraft.color = pal.light ? p.darkInkColor : p.color;
        updateModeBanner();
        if (uiState.activeFlyout === 'label') renderFlyoutContent('label');
        if (uiState.mobileSheetOpen) renderMobileSheet();
      });
    });
    const szIn = container.querySelector('#pro-lbl-size');
    if (szIn) szIn.addEventListener('input', () => { uiState.labelDraft.size = parseInt(szIn.value, 10) || 20; });
    const colIn = container.querySelector('#pro-lbl-color');
    if (colIn) colIn.addEventListener('input', () => { uiState.labelDraft.color = colIn.value; });
    container.querySelectorAll('[data-del-label]').forEach(btn => {
      btn.addEventListener('click', () => {
        deleteLabel(btn.dataset.delLabel);
        if (uiState.activeFlyout === 'label') renderFlyoutContent('label');
        if (uiState.mobileSheetOpen) renderMobileSheet();
      });
    });
  }

  function bindMeasureControls(container) {
    const wIn = container.querySelector('#pro-scale-width');
    const uSel = container.querySelector('#pro-scale-unit');
    const sync = () => {
      setOverlayOptions({
        mapWidthInUnits: Math.max(1, Number(wIn ? wIn.value : 1200) || 1200),
        scaleUnit: uSel ? uSel.value : 'leagues'
      });
      renderRoutesSvg();
      updateModeBanner();
    };
    if (wIn) wIn.addEventListener('change', sync);
    if (uSel) uSel.addEventListener('change', sync);
    const clr = container.querySelector('[data-clear-measure]');
    if (clr) {
      clr.addEventListener('click', () => {
        uiState.measurePoints = [];
        uiState.measureHover = null;
        renderRoutesSvg();
        updateModeBanner();
        if (uiState.activeFlyout === 'measure') renderFlyoutContent('measure');
      });
    }
  }

  function bindOverlayControls(container) {
    container.querySelectorAll('[data-grid-type]').forEach(btn => {
      btn.addEventListener('click', () => {
        setOverlayOptions({ gridType: btn.dataset.gridType });
        if (uiState.activeFlyout === 'overlay') renderFlyoutContent('overlay');
        if (uiState.mobileSheetOpen) renderMobileSheet();
      });
    });
    const sz = container.querySelector('#pro-grid-size');
    if (sz) sz.addEventListener('input', () => setOverlayOptions({ gridSize: parseInt(sz.value, 10) || 80 }));
    const op = container.querySelector('#pro-grid-opacity');
    if (op) op.addEventListener('input', () => setOverlayOptions({ gridOpacity: (parseInt(op.value, 10) || 24) / 100 }));
    const cmp = container.querySelector('#pro-ov-compass');
    if (cmp) cmp.addEventListener('change', () => setOverlayOptions({ showCompass: !!cmp.checked }));
    const sb = container.querySelector('#pro-ov-scalebar');
    if (sb) sb.addEventListener('change', () => setOverlayOptions({ showScaleBar: !!sb.checked }));
    const wd = container.querySelector('#pro-ov-width');
    if (wd) wd.addEventListener('change', () => setOverlayOptions({ mapWidthInUnits: Math.max(1, Number(wd.value) || 1200) }));
    const un = container.querySelector('#pro-ov-unit');
    if (un) un.addEventListener('change', () => setOverlayOptions({ scaleUnit: un.value }));
  }

  // ── Label Stamp Inline Editor Popover ──
  function openLabelEditorPopover(target) {
    const pop = document.getElementById('map-pro-label-popover');
    if (!pop) return;
    const isEdit = Boolean(target && target.id);
    const preset = LABEL_PRESETS[(target && target.style) || uiState.labelDraft.style] || LABEL_PRESETS.kingdom;
    const pal = getPaletteForTheme(resolveMapTheme());
    const initColor = (target && target.color) || (pal.light ? preset.darkInkColor : preset.color);

    uiState.labelPopoverOpen = true;
    pop.classList.remove('hidden');
    pop.innerHTML = `
      <div class="map-pro-flyout-header">
        <span class="map-pro-flyout-title">${ICONS.label} ${isEdit ? 'Edit Map Label' : 'Stamp Map Label'}</span>
        <button type="button" class="icon-btn btn-xs" id="btn-pro-lbl-close">✕</button>
      </div>
      <div class="map-pro-field">
        <label for="pro-pop-lbl-text">Label Text</label>
        <input type="text" id="pro-pop-lbl-text" placeholder="e.g. Kingdom of Valdris" value="${escHtml((target && target.text) || '')}" autocomplete="off" />
      </div>
      <div class="map-pro-field-row">
        <div class="map-pro-field">
          <label for="pro-pop-lbl-style">Style</label>
          <select id="pro-pop-lbl-style">
            ${Object.values(LABEL_PRESETS).map(p => `<option value="${p.id}"${p.id === preset.id ? ' selected' : ''}>${escHtml(p.label)}</option>`).join('')}
          </select>
        </div>
        <div class="map-pro-field" style="flex:0.55;">
          <label for="pro-pop-lbl-size">Size</label>
          <input type="number" id="pro-pop-lbl-size" min="10" max="56" value="${(target && target.size) || preset.size}" />
        </div>
      </div>
      <div class="map-pro-field-row">
        <div class="map-pro-field">
          <label for="pro-pop-lbl-rot">Angle (${(target && target.rotation) || 0}°)</label>
          <input type="range" id="pro-pop-lbl-rot" min="-35" max="35" value="${(target && target.rotation) || 0}" />
        </div>
        <div class="map-pro-field" style="flex:0.5;">
          <label for="pro-pop-lbl-color">Color</label>
          <input type="color" id="pro-pop-lbl-color" value="${escHtml(initColor)}" style="height:34px;padding:2px;" />
        </div>
      </div>
      <div class="map-pro-field-row" style="margin-top:4px;">
        ${isEdit ? '<button type="button" id="btn-pro-lbl-del" class="btn btn-sm btn-danger">Delete</button>' : '<button type="button" id="btn-pro-lbl-cancel" class="btn btn-sm btn-ghost">Cancel</button>'}
        <button type="button" id="btn-pro-lbl-save" class="btn btn-sm btn-primary">${isEdit ? 'Save Label' : 'Stamp Label'}</button>
      </div>
    `;

    const textIn = pop.querySelector('#pro-pop-lbl-text');
    const styleSel = pop.querySelector('#pro-pop-lbl-style');
    const sizeIn = pop.querySelector('#pro-pop-lbl-size');
    const rotIn = pop.querySelector('#pro-pop-lbl-rot');
    const colorIn = pop.querySelector('#pro-pop-lbl-color');

    if (styleSel) {
      styleSel.addEventListener('change', () => {
        const p = LABEL_PRESETS[styleSel.value] || LABEL_PRESETS.kingdom;
        if (sizeIn) sizeIn.value = p.size;
        if (colorIn) colorIn.value = pal.light ? p.darkInkColor : p.color;
      });
    }

    const closePop = () => {
      uiState.labelPopoverOpen = false;
      pop.classList.add('hidden');
    };
    const save = () => {
      const txt = (textIn && textIn.value.trim()) || '';
      if (!txt) {
        if (textIn) textIn.focus();
        return;
      }
      const payload = {
        text: txt,
        style: (styleSel && styleSel.value) || 'kingdom',
        size: parseInt(sizeIn && sizeIn.value, 10) || 20,
        rotation: parseInt(rotIn && rotIn.value, 10) || 0,
        color: (colorIn && colorIn.value) || initColor
      };
      uiState.labelDraft.style = payload.style;
      uiState.labelDraft.size = payload.size;
      uiState.labelDraft.color = payload.color;
      if (isEdit) {
        updateLabel(target.id, payload);
        showToast('Map label updated', 'success');
      } else {
        addLabel(Object.assign({ x: target.x, y: target.y }, payload));
        showToast(`Stamped "${txt}"`, 'success');
      }
      closePop();
      if (uiState.activeFlyout === 'label') renderFlyoutContent('label');
    };

    const btnClose = pop.querySelector('#btn-pro-lbl-close');
    const btnCancel = pop.querySelector('#btn-pro-lbl-cancel');
    const btnDel = pop.querySelector('#btn-pro-lbl-del');
    const btnSave = pop.querySelector('#btn-pro-lbl-save');
    if (btnClose) btnClose.addEventListener('click', closePop);
    if (btnCancel) btnCancel.addEventListener('click', closePop);
    if (btnSave) btnSave.addEventListener('click', save);
    if (btnDel && isEdit) {
      btnDel.addEventListener('click', () => {
        deleteLabel(target.id);
        closePop();
        showToast('Map label removed', 'info');
      });
    }
    if (textIn) {
      textIn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          save();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          closePop();
        }
      });
      setTimeout(() => { try { textIn.focus(); textIn.select(); } catch (_) {} }, 40);
    }
  }

  // ── Blank Map Auto-Suggestion Pill ──
  function syncBlankMapStarterPill(mapId) {
    const pill = document.getElementById('map-pro-blank-pill');
    if (!pill) return;
    const targetId = getActiveMapIdSafe(mapId);
    if (uiState.blankDismissedMapIds.has(targetId) || uiState.wizardOpen) {
      pill.classList.add('hidden');
      return;
    }
    let isBlank = true;
    try {
      if (typeof Storage !== 'undefined' && Storage) {
        const img = Storage.getCustomMapImage ? Storage.getCustomMapImage(targetId) : null;
        const mapData = Storage.getMap ? Storage.getMap(targetId) : null;
        const pins = Storage.getAllMapPins ? Storage.getAllMapPins(targetId) : [];
        const hasDrawing = !!(mapData && mapData.drawingData);
        const hasLayers = !!(mapData && Array.isArray(mapData.layers) && mapData.layers.some(l => l && l.dataUrl));
        if (img || hasDrawing || hasLayers || (pins && pins.length > 0)) {
          isBlank = false;
        }
      }
    } catch (_) {}
    const proState = readProState(targetId);
    if ((proState.labels && proState.labels.length > 0) || (proState.routes && proState.routes.length > 0)) {
      isBlank = false;
    }
    pill.classList.toggle('hidden', !isBlank);
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // 9. Mobile Collapsible Cartography Tools Bottom Sheet
  // ══════════════════════════════════════════════════════════════════════════════

  function openMobileSheet(subpanel) {
    uiState.mobileSheetOpen = true;
    uiState.mobileSubpanel = subpanel || null;
    renderMobileSheet();
    const backdrop = document.getElementById('map-pro-mobile-sheet-backdrop');
    const sheet = document.getElementById('map-pro-mobile-sheet');
    if (backdrop) backdrop.classList.remove('hidden');
    if (sheet) sheet.classList.remove('hidden');
  }

  function closeMobileSheet() {
    uiState.mobileSheetOpen = false;
    uiState.mobileSubpanel = null;
    const backdrop = document.getElementById('map-pro-mobile-sheet-backdrop');
    const sheet = document.getElementById('map-pro-mobile-sheet');
    if (backdrop) backdrop.classList.add('hidden');
    if (sheet) sheet.classList.add('hidden');
  }

  function renderMobileSheet() {
    const sheet = document.getElementById('map-pro-mobile-sheet');
    if (!sheet) return;
    const ov = getOverlayOptions();
    const sub = uiState.mobileSubpanel;

    let subHtml = '';
    if (sub === 'route') {
      const routes = getRoutes();
      subHtml = `
        <div class="map-pro-sheet-subpanel">
          <div class="map-pro-flyout-title">${ICONS.route} Route Style (then tap map)</div>
          <div class="map-pro-chip-group">
            ${Object.values(ROUTE_STYLES).map(s => `
              <button type="button" class="map-pro-chip${uiState.routeDraft.style === s.id ? ' active' : ''}" data-route-style="${s.id}" style="min-height:38px;">
                <span class="map-pro-dot" style="background:${s.color};"></span>${escHtml(s.label)}
              </button>
            `).join('')}
          </div>
          <button type="button" class="btn btn-sm btn-primary" data-mob-start="route" style="min-height:44px;">Start Drawing Route</button>
          ${routes.length > 0 ? `
            <div class="map-pro-list-mini">
              ${routes.map(r => `
                <div class="map-pro-list-row">
                  <span class="map-pro-list-row-name"><span class="map-pro-dot" style="background:${escHtml(r.color)};"></span>${escHtml(r.name)}</span>
                  <button type="button" class="icon-btn btn-xs" data-del-route="${escHtml(r.id)}" aria-label="Delete route">✕</button>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;
    } else if (sub === 'label') {
      const labels = getLabels();
      subHtml = `
        <div class="map-pro-sheet-subpanel">
          <div class="map-pro-flyout-title">${ICONS.label} Label Typography Style</div>
          <div class="map-pro-chip-group">
            ${Object.values(LABEL_PRESETS).map(p => `
              <button type="button" class="map-pro-chip${uiState.labelDraft.style === p.id ? ' active' : ''}" data-label-preset="${p.id}" style="min-height:38px;">${escHtml(p.label)}</button>
            `).join('')}
          </div>
          <button type="button" class="btn btn-sm btn-primary" data-mob-start="label" style="min-height:44px;">Tap Map to Stamp Label</button>
          ${labels.length > 0 ? `
            <div class="map-pro-list-mini">
              ${labels.map(l => `
                <div class="map-pro-list-row">
                  <span class="map-pro-list-row-name">${escHtml(l.text)}</span>
                  <button type="button" class="icon-btn btn-xs" data-del-label="${escHtml(l.id)}" aria-label="Delete label">✕</button>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      `;
    } else if (sub === 'overlay') {
      subHtml = `
        <div class="map-pro-sheet-subpanel">
          <div class="map-pro-flyout-title">${ICONS.grid} Grid, Compass &amp; Scale</div>
          <div class="map-pro-chip-group">
            ${[
              { id: 'none', name: 'None' },
              { id: 'square', name: 'Square' },
              { id: 'hex', name: 'Hex' },
              { id: 'polar', name: 'Polar' }
            ].map(g => `<button type="button" class="map-pro-chip${ov.gridType === g.id ? ' active' : ''}" data-grid-type="${g.id}" style="min-height:38px;">${g.name}</button>`).join('')}
          </div>
          <label class="map-pro-toggle-row" style="min-height:40px;">
            <span>Compass Rose</span>
            <input type="checkbox" id="pro-ov-compass"${ov.showCompass ? ' checked' : ''} />
          </label>
          <label class="map-pro-toggle-row" style="min-height:40px;">
            <span>Distance Scale Bar</span>
            <input type="checkbox" id="pro-ov-scalebar"${ov.showScaleBar ? ' checked' : ''} />
          </label>
        </div>
      `;
    }

    sheet.innerHTML = `
      <div class="map-pro-sheet-handle"></div>
      <div class="map-pro-sheet-header">
        <span class="map-pro-sheet-title font-cinzel">Cartography Tools</span>
        <button type="button" class="icon-btn" id="btn-mob-sheet-close" style="width:40px;height:40px;" aria-label="Close tools">✕</button>
      </div>
      ${subHtml}
      <div class="map-pro-sheet-grid">
        <button type="button" class="map-pro-sheet-tile" data-mob-tile="wizard">${ICONS.sparkle}<span>Create Map</span></button>
        <button type="button" class="map-pro-sheet-tile" data-mob-tile="paint">${ICONS.paint}<span>Paint Studio</span></button>
        <button type="button" class="map-pro-sheet-tile" data-mob-tile="pin">${ICONS.pin}<span>Drop Pin</span></button>
        <button type="button" class="map-pro-sheet-tile" data-mob-tile="region">${ICONS.territory}<span>Territory</span></button>
        <button type="button" class="map-pro-sheet-tile${sub === 'route' || uiState.activeTool === 'route' ? ' active' : ''}" data-mob-tile="route">${ICONS.route}<span>Routes</span></button>
        <button type="button" class="map-pro-sheet-tile${sub === 'label' || uiState.activeTool === 'label' ? ' active' : ''}" data-mob-tile="label">${ICONS.label}<span>Labels</span></button>
        <button type="button" class="map-pro-sheet-tile${uiState.activeTool === 'measure' ? ' active' : ''}" data-mob-tile="measure">${ICONS.ruler}<span>Measure</span></button>
        <button type="button" class="map-pro-sheet-tile${sub === 'overlay' ? ' active' : ''}" data-mob-tile="overlay">${ICONS.grid}<span>Grid &amp; Scale</span></button>
        <button type="button" class="map-pro-sheet-tile" data-mob-tile="filter">${ICONS.search}<span>Filter Pins</span></button>
        <button type="button" class="map-pro-sheet-tile" data-mob-tile="submap">${ICONS.atlas}<span>+ Sub-Map</span></button>
        <button type="button" class="map-pro-sheet-tile" data-mob-tile="upload">${ICONS.upload}<span>Upload Img</span></button>
        <button type="button" class="map-pro-sheet-tile" data-mob-tile="export">${ICONS.exportPng}<span>Export PNG</span></button>
      </div>
    `;

    const closeBtn = sheet.querySelector('#btn-mob-sheet-close');
    if (closeBtn) closeBtn.addEventListener('click', closeMobileSheet);

    if (sub === 'route') bindRouteControls(sheet);
    else if (sub === 'label') bindLabelFlyoutControls(sheet);
    else if (sub === 'overlay') bindOverlayControls(sheet);

    sheet.querySelectorAll('[data-mob-start]').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = btn.dataset.mobStart;
        closeMobileSheet();
        setActiveTool(t);
      });
    });

    sheet.querySelectorAll('[data-mob-tile]').forEach(btn => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.mobTile;
        if (act === 'wizard') { closeMobileSheet(); openWizard(); }
        else if (act === 'paint') { closeMobileSheet(); setActiveTool('pan'); const p = document.getElementById('btn-map-paint-mode'); if (p) p.click(); }
        else if (act === 'pin') { closeMobileSheet(); setActiveTool('pan'); const p = document.getElementById('btn-map-drop-pin'); if (p) p.click(); }
        else if (act === 'region') { closeMobileSheet(); setActiveTool('pan'); const p = document.getElementById('btn-map-quick-region') || document.getElementById('btn-map-draw-region'); if (p) p.click(); }
        else if (act === 'route' || act === 'label' || act === 'overlay') {
          uiState.mobileSubpanel = uiState.mobileSubpanel === act ? null : act;
          renderMobileSheet();
        }
        else if (act === 'measure') { closeMobileSheet(); setActiveTool('measure'); }
        else if (act === 'filter') {
          closeMobileSheet();
          const dock = document.querySelector('#map-modal .map-floating-filter-dock');
          if (dock) dock.classList.toggle('mobile-filter-open');
        }
        else if (act === 'submap') { closeMobileSheet(); if (typeof root.openAtlasMapModal === 'function') root.openAtlasMapModal(); }
        else if (act === 'upload') { closeMobileSheet(); const inp = document.getElementById('map-file-input'); if (inp) inp.click(); }
        else if (act === 'export') { closeMobileSheet(); exportHighResPng({ scale: 1 }); }
      });
    });
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // 10. Clean Guided 1-Click Map Creation Wizard (Step 1: Scale, Step 2: Live Preview)
  // ══════════════════════════════════════════════════════════════════════════════

  function openWizard(options) {
    injectProUI();
    const opts = options || {};
    if (opts.template) {
      applyTemplateDefaultsToWizard(opts.template);
    }
    if (opts.seed !== undefined) {
      uiState.wizardConfig.seed = String(opts.seed);
    }
    uiState.wizardStep = opts.step === 2 ? 2 : 1;
    uiState.wizardOpen = true;
    closeFlyout();
    closeMobileSheet();
    const pill = document.getElementById('map-pro-blank-pill');
    if (pill) pill.classList.add('hidden');

    const modal = document.getElementById('map-pro-wizard-modal');
    if (modal) {
      modal.classList.remove('hidden');
      renderWizardModal();
    }
  }

  function closeWizard() {
    uiState.wizardOpen = false;
    const modal = document.getElementById('map-pro-wizard-modal');
    if (modal) modal.classList.add('hidden');
  }

  function applyTemplateDefaultsToWizard(templateId) {
    const tpl = TEMPLATES.find(t => t.id === templateId) || TEMPLATES[0];
    uiState.wizardConfig.template = tpl.id;
    uiState.wizardConfig.theme = tpl.defaultTheme;
    uiState.wizardConfig.shape = tpl.defaultShape;
    uiState.wizardConfig.gridType = tpl.defaultGrid;
    uiState.wizardConfig.scaleUnit = tpl.defaultUnit;
    uiState.wizardConfig.mapWidthInUnits = tpl.defaultWidthUnits;
    uiState.wizardConfig.title = tpl.defaultTitle;
    uiState.wizardConfig.showCompass = tpl.id !== 'galaxy' && tpl.id !== 'starsystem';
  }

  function renderWizardModal() {
    const modal = document.getElementById('map-pro-wizard-modal');
    if (!modal) return;
    const cfg = uiState.wizardConfig;
    const isStep1 = uiState.wizardStep === 1;

    modal.innerHTML = `
      <div class="map-pro-wizard-dialog">
        <div class="map-pro-wizard-header">
          <div class="map-pro-wizard-heading">
            <h3 class="font-cinzel">${ICONS.sparkle} Map Creator Studio</h3>
            <p>${isStep1 ? 'Choose a world or universe scale to craft your starter atlas.' : 'Fine-tune seed, style & overlays with instant live procedural preview.'}</p>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <div class="map-pro-wizard-steps" role="tablist">
              <button type="button" class="map-pro-step-pill${isStep1 ? ' active' : ''}" data-wiz-step="1">1. Template</button>
              <button type="button" class="map-pro-step-pill${!isStep1 ? ' active' : ''}" data-wiz-step="2">2. Preview &amp; Craft</button>
            </div>
            <button type="button" class="icon-btn" id="btn-wiz-close" aria-label="Close wizard">✕</button>
          </div>
        </div>

        <div class="map-pro-wizard-body">
          ${isStep1 ? renderWizardStep1Html(cfg) : renderWizardStep2Html(cfg)}
        </div>

        <div class="map-pro-wizard-footer">
          ${isStep1 ? `
            <button type="button" class="btn btn-ghost" id="btn-wiz-cancel">Cancel</button>
            <button type="button" class="btn btn-primary" id="btn-wiz-next">Customize &amp; Preview →</button>
          ` : `
            <button type="button" class="btn btn-ghost" id="btn-wiz-back">← Back to Templates</button>
            <div style="display:flex;gap:8px;align-items:center;">
              <button type="button" class="btn btn-secondary" id="btn-wiz-randomize-footer">🎲 New Seed</button>
              <button type="button" class="btn btn-primary" id="btn-wiz-create">✨ Create Map</button>
            </div>
          `}
        </div>
      </div>
    `;

    bindWizardEvents(modal);

    // Render live thumbnails (Step 1) or instant real-time preview (Step 2)
    if (isStep1) {
      modal.querySelectorAll('canvas[data-tpl-thumb]').forEach(c => {
        const tid = c.dataset.tplThumb;
        const tpl = TEMPLATES.find(t => t.id === tid) || TEMPLATES[0];
        renderProceduralToCanvas(c, {
          template: tpl.id,
          seed: 4219,
          theme: tpl.defaultTheme,
          density: 54,
          previewOnly: true,
          gridType: tpl.defaultGrid,
          showCompass: false,
          showScaleBar: false
        });
      });
    } else {
      updateWizardLivePreview();
    }
  }

  function renderWizardStep1Html(cfg) {
    return `
      <div class="map-pro-template-grid">
        ${TEMPLATES.map(tpl => `
          <button type="button" class="map-pro-template-card${cfg.template === tpl.id ? ' selected' : ''}" data-wiz-tpl="${tpl.id}">
            <span class="map-pro-tpl-thumb"><canvas width="200" height="110" data-tpl-thumb="${tpl.id}"></canvas></span>
            <div class="map-pro-tpl-top">
              <span class="map-pro-tpl-name">${escHtml(tpl.name)}</span>
              <span class="map-pro-tpl-badge">${escHtml(tpl.badge)}</span>
            </div>
            <p class="map-pro-tpl-desc">${escHtml(tpl.desc)}</p>
          </button>
        `).join('')}
      </div>
      <div class="map-pro-upload-banner">
        <span>Already have commissioned artwork or a hand-drawn map image?</span>
        <button type="button" class="btn btn-sm btn-secondary" id="btn-wiz-upload-img">📁 Upload Custom Image</button>
      </div>
    `;
  }

  function renderWizardStep2Html(cfg) {
    const tpl = TEMPLATES.find(t => t.id === cfg.template) || TEMPLATES[0];
    const densityLabel = cfg.template === 'galaxy' ? 'Star & Arm Density'
      : cfg.template === 'starsystem' ? 'Planetary Bodies'
      : cfg.template === 'city' ? 'District Density'
      : 'Landmass Coverage';

    return `
      <div class="map-pro-step2-layout">
        <div class="map-pro-preview-pane">
          <div class="map-pro-preview-frame${cfg.shape === 'oval' ? ' shape-oval' : ''}" id="map-pro-preview-frame">
            <canvas id="map-pro-wizard-preview" width="480" height="300"></canvas>
          </div>
          <div class="map-pro-preview-meta">
            <span>Scale: <strong>${escHtml(tpl.name)}</strong></span>
            <span>Seed: <strong id="wiz-preview-seed-readout">#${escHtml(cfg.seed)}</strong></span>
          </div>
          <div class="map-pro-field" style="margin-top:4px;">
            <label for="wiz-map-title">Map / Realm Name</label>
            <input type="text" id="wiz-map-title" value="${escHtml(cfg.title)}" placeholder="e.g. The Shattered Isles" autocomplete="off" />
          </div>
        </div>

        <div class="map-pro-controls-pane">
          <div class="map-pro-field">
            <label for="wiz-seed-input">World Seed</label>
            <div class="map-pro-seed-row">
              <input type="text" id="wiz-seed-input" value="${escHtml(cfg.seed)}" autocomplete="off" />
              <button type="button" class="btn btn-sm btn-secondary" id="btn-wiz-rand-seed" title="Generate random seed">🎲 Randomize</button>
            </div>
          </div>

          <div class="map-pro-field">
            <label>Cartography Style &amp; Theme</label>
            <div class="map-pro-theme-pills">
              ${THEMES.map(th => `
                <button type="button" class="map-pro-theme-btn${cfg.theme === th.id ? ' active' : ''}" data-wiz-theme="${th.id}">
                  <span class="map-pro-theme-swatch" style="background:${th.swatch};"></span>
                  <span>${escHtml(th.name)}</span>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="map-pro-field">
            <label for="wiz-density-slider">${densityLabel}: <strong id="wiz-density-val">${cfg.density}%</strong></label>
            <input type="range" id="wiz-density-slider" min="18" max="82" value="${cfg.density}" />
          </div>

          <div class="map-pro-field-row">
            <div class="map-pro-field">
              <label for="wiz-shape-select">Canvas Shape</label>
              <select id="wiz-shape-select">
                <option value="landscape"${cfg.shape === 'landscape' ? ' selected' : ''}>Landscape 16:9</option>
                <option value="parchment"${cfg.shape === 'parchment' ? ' selected' : ''}>Parchment 4:3</option>
                <option value="square"${cfg.shape === 'square' ? ' selected' : ''}>Square 1:1</option>
                <option value="ultrawide"${cfg.shape === 'ultrawide' ? ' selected' : ''}>Ultrawide 21:9</option>
                <option value="oval"${cfg.shape === 'oval' ? ' selected' : ''}>Oval Realm</option>
              </select>
            </div>
            <div class="map-pro-field">
              <label for="wiz-grid-select">Grid Overlay</label>
              <select id="wiz-grid-select">
                <option value="none"${cfg.gridType === 'none' ? ' selected' : ''}>None</option>
                <option value="square"${cfg.gridType === 'square' ? ' selected' : ''}>Square Grid</option>
                <option value="hex"${cfg.gridType === 'hex' ? ' selected' : ''}>Hex Grid</option>
                <option value="polar"${cfg.gridType === 'polar' ? ' selected' : ''}>Polar Orbits</option>
              </select>
            </div>
          </div>

          <label class="map-pro-toggle-row">
            <span>Compass Rose &amp; Distance Scale Bar</span>
            <input type="checkbox" id="wiz-toggle-compass"${cfg.showCompass || cfg.showScaleBar ? ' checked' : ''} />
          </label>
          <label class="map-pro-toggle-row">
            <span>Include Editable Starter Labels &amp; Routes</span>
            <input type="checkbox" id="wiz-toggle-starters"${cfg.addStarterContent ? ' checked' : ''} />
          </label>
          <label class="map-pro-toggle-row">
            <span>Create as New Atlas Sub-Map / Realm</span>
            <input type="checkbox" id="wiz-toggle-new-realm"${cfg.createNewRealm ? ' checked' : ''} />
          </label>
        </div>
      </div>
    `;
  }

  function updateWizardLivePreview() {
    const c = document.getElementById('map-pro-wizard-preview');
    if (!c) return;
    const cfg = uiState.wizardConfig;
    const frame = document.getElementById('map-pro-preview-frame');
    if (frame) {
      frame.classList.toggle('shape-oval', cfg.shape === 'oval');
    }
    const readout = document.getElementById('wiz-preview-seed-readout');
    if (readout) readout.textContent = `#${cfg.seed}`;
    renderProceduralToCanvas(c, {
      template: cfg.template,
      seed: cfg.seed,
      theme: cfg.theme,
      density: cfg.density,
      gridType: cfg.gridType,
      showCompass: cfg.showCompass,
      showScaleBar: cfg.showScaleBar,
      scaleUnit: cfg.scaleUnit,
      mapWidthInUnits: cfg.mapWidthInUnits,
      previewOnly: true
    });
  }

  function bindWizardEvents(modal) {
    const closeBtn = modal.querySelector('#btn-wiz-close');
    const cancelBtn = modal.querySelector('#btn-wiz-cancel');
    if (closeBtn) closeBtn.addEventListener('click', closeWizard);
    if (cancelBtn) cancelBtn.addEventListener('click', closeWizard);

    modal.querySelectorAll('[data-wiz-step]').forEach(btn => {
      btn.addEventListener('click', () => {
        uiState.wizardStep = parseInt(btn.dataset.wizStep, 10) || 1;
        renderWizardModal();
      });
    });

    modal.querySelectorAll('[data-wiz-tpl]').forEach(card => {
      card.addEventListener('click', () => {
        applyTemplateDefaultsToWizard(card.dataset.wizTpl);
        modal.querySelectorAll('[data-wiz-tpl]').forEach(c => c.classList.toggle('selected', c === card));
      });
      card.addEventListener('dblclick', () => {
        applyTemplateDefaultsToWizard(card.dataset.wizTpl);
        uiState.wizardStep = 2;
        renderWizardModal();
      });
    });

    const uploadBtn = modal.querySelector('#btn-wiz-upload-img');
    if (uploadBtn) {
      uploadBtn.addEventListener('click', () => {
        closeWizard();
        const fileIn = document.getElementById('map-file-input');
        if (fileIn) fileIn.click();
      });
    }

    const nextBtn = modal.querySelector('#btn-wiz-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        uiState.wizardStep = 2;
        renderWizardModal();
      });
    }

    const backBtn = modal.querySelector('#btn-wiz-back');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        uiState.wizardStep = 1;
        renderWizardModal();
      });
    }

    const randomizeSeed = () => {
      uiState.wizardConfig.seed = String(Math.floor(1000 + Math.random() * 89999));
      const seedIn = modal.querySelector('#wiz-seed-input');
      if (seedIn) seedIn.value = uiState.wizardConfig.seed;
      updateWizardLivePreview();
    };
    const rand1 = modal.querySelector('#btn-wiz-rand-seed');
    const rand2 = modal.querySelector('#btn-wiz-randomize-footer');
    if (rand1) rand1.addEventListener('click', randomizeSeed);
    if (rand2) rand2.addEventListener('click', randomizeSeed);

    const seedIn = modal.querySelector('#wiz-seed-input');
    if (seedIn) {
      seedIn.addEventListener('input', () => {
        uiState.wizardConfig.seed = seedIn.value || '1';
        updateWizardLivePreview();
      });
    }

    const titleIn = modal.querySelector('#wiz-map-title');
    if (titleIn) {
      titleIn.addEventListener('input', () => {
        uiState.wizardConfig.title = titleIn.value;
      });
    }

    modal.querySelectorAll('[data-wiz-theme]').forEach(btn => {
      btn.addEventListener('click', () => {
        uiState.wizardConfig.theme = btn.dataset.wizTheme;
        modal.querySelectorAll('[data-wiz-theme]').forEach(b => b.classList.toggle('active', b === btn));
        updateWizardLivePreview();
      });
    });

    const densSlider = modal.querySelector('#wiz-density-slider');
    const densVal = modal.querySelector('#wiz-density-val');
    if (densSlider) {
      densSlider.addEventListener('input', () => {
        uiState.wizardConfig.density = parseInt(densSlider.value, 10) || 52;
        if (densVal) densVal.textContent = `${uiState.wizardConfig.density}%`;
        updateWizardLivePreview();
      });
    }

    const shapeSel = modal.querySelector('#wiz-shape-select');
    if (shapeSel) {
      shapeSel.addEventListener('change', () => {
        uiState.wizardConfig.shape = shapeSel.value;
        updateWizardLivePreview();
      });
    }

    const gridSel = modal.querySelector('#wiz-grid-select');
    if (gridSel) {
      gridSel.addEventListener('change', () => {
        uiState.wizardConfig.gridType = gridSel.value;
        updateWizardLivePreview();
      });
    }

    const compChk = modal.querySelector('#wiz-toggle-compass');
    if (compChk) {
      compChk.addEventListener('change', () => {
        uiState.wizardConfig.showCompass = !!compChk.checked;
        uiState.wizardConfig.showScaleBar = !!compChk.checked;
        updateWizardLivePreview();
      });
    }

    const starterChk = modal.querySelector('#wiz-toggle-starters');
    if (starterChk) {
      starterChk.addEventListener('change', () => {
        uiState.wizardConfig.addStarterContent = !!starterChk.checked;
      });
    }

    const newRealmChk = modal.querySelector('#wiz-toggle-new-realm');
    if (newRealmChk) {
      newRealmChk.addEventListener('change', () => {
        uiState.wizardConfig.createNewRealm = !!newRealmChk.checked;
      });
    }

    const createBtn = modal.querySelector('#btn-wiz-create');
    if (createBtn) {
      createBtn.addEventListener('click', () => {
        const res = generateProceduralWorld(Object.assign({}, uiState.wizardConfig));
        closeWizard();
        showToast(`✨ Generated "${uiState.wizardConfig.title || res.template}" (seed #${res.seed})`, 'success');
      });
    }
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // 11. Global Drag Handlers, Escape Hierarchy & Event Wiring
  // ══════════════════════════════════════════════════════════════════════════════

  function handleEscape() {
    if (uiState.wizardOpen) {
      closeWizard();
      return true;
    }
    if (uiState.labelPopoverOpen) {
      uiState.labelPopoverOpen = false;
      const pop = typeof document !== 'undefined' && document.getElementById ? document.getElementById('map-pro-label-popover') : null;
      if (pop && pop.classList) pop.classList.add('hidden');
      return true;
    }
    if (uiState.mobileSheetOpen) {
      closeMobileSheet();
      return true;
    }
    if (uiState.activeFlyout) {
      closeFlyout();
      return true;
    }
    if (uiState.activeTool !== 'pan') {
      setActiveTool('pan');
      return true;
    }
    return false;
  }

  function bindGlobalListeners() {
    if (typeof window === 'undefined' || typeof window.addEventListener !== 'function') return;

    // Label drag move & drop
    const onMove = (ev) => {
      if (!uiState.draggedLabel) return;
      const touch = ev.touches && ev.touches[0];
      const cx = ev.clientX !== undefined ? ev.clientX : (touch ? touch.clientX : 0);
      const cy = ev.clientY !== undefined ? ev.clientY : (touch ? touch.clientY : 0);
      if (Math.hypot(cx - uiState.draggedLabel.startX, cy - uiState.draggedLabel.startY) > 4) {
        uiState.labelDragMoved = true;
      }
      if (!uiState.labelDragMoved) return;
      const pt = clientToStagePercent(ev);
      uiState.draggedLabel.el.style.left = `${pt.x}%`;
      uiState.draggedLabel.el.style.top = `${pt.y}%`;
      uiState.draggedLabel.nextPt = pt;
    };

    const onUp = () => {
      if (!uiState.draggedLabel) return;
      const dl = uiState.draggedLabel;
      dl.el.classList.remove('dragging');
      uiState.draggedLabel = null;
      if (uiState.labelDragMoved && dl.nextPt) {
        updateLabel(dl.id, { x: dl.nextPt.x, y: dl.nextPt.y });
      }
      setTimeout(() => { uiState.labelDragMoved = false; }, 80);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onUp);

    // Enter finishes route; Escape follows Pro hierarchy cleanly
    window.addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable)) {
        return;
      }
      if (e.key === 'Enter' && uiState.activeTool === 'route' && uiState.routeDraft.points.length >= 2) {
        e.preventDefault();
        commitDraftRoute();
      }
    });

    // Core app.js events (from #11)
    window.addEventListener('lordspey:mapopen', () => {
      injectProUI();
      ensureStageLayers();
      refreshOverlay();
      updateRailActiveStates();
    });

    window.addEventListener('lordspey:mapclose', () => {
      closeWizard();
      closeFlyout();
      closeMobileSheet();
      setActiveTool('pan');
    });

    window.addEventListener('lordspey:mapswitched', (e) => {
      const mapId = e && e.detail && e.detail.mapId ? e.detail.mapId : getActiveMapIdSafe();
      setActiveTool('pan');
      closeFlyout();
      refreshOverlay(mapId);
    });

    window.addEventListener('lordspey:mapresized', () => {
      ensureStageLayers();
      refreshOverlay();
    });

    window.addEventListener('lordspey:mapstudiotoggle', (e) => {
      if (e && e.detail && e.detail.active) {
        setActiveTool('pan');
        closeFlyout();
      }
      updateRailActiveStates();
    });

    window.addEventListener('lordspey:themechange', () => {
      refreshOverlay();
    });

    window.addEventListener('lordspey:mappinsrendered', () => {
      syncBlankMapStarterPill();
    });

    // Safe fallback if switchAtlasMap is called without event or in standalone tests
    if (typeof window.switchAtlasMap === 'function' && !window.switchAtlasMap.__mapProWrapped) {
      const origSwitch = window.switchAtlasMap;
      const wrapped = function (targetMapId) {
        const res = origSwitch.apply(this, arguments);
        try {
          setActiveTool('pan');
          refreshOverlay(targetMapId);
        } catch (_) {}
        return res;
      };
      wrapped.__mapProWrapped = true;
      window.switchAtlasMap = wrapped;
    }
  }

  function init() {
    if (uiState.initialized) return;
    uiState.initialized = true;
    try {
      injectProUI();
      ensureStageLayers();
      bindGlobalListeners();
      refreshOverlay();
    } catch (err) {
      if (typeof console !== 'undefined' && console.warn) {
        console.warn('MapCreatorPro init guard:', err);
      }
    }
  }

  const MapCreatorPro = {
    version: '2.2.0',
    init,
    openWizard,
    closeWizard,
    generateProceduralWorld,
    renderProceduralToCanvas,
    addLabel,
    updateLabel,
    deleteLabel,
    getLabels,
    addRoute,
    deleteRoute,
    getRoutes,
    setOverlayOptions,
    getOverlayOptions,
    measureDistance,
    refreshOverlay,
    drawProLayersToContext,
    exportHighResPng,
    setActiveTool,
    getActiveTool,
    handleEscape,
    openMobileSheet,
    closeMobileSheet,
    getTemplates: () => TEMPLATES.map(t => Object.assign({}, t)),
    getThemes: () => THEMES.map(t => Object.assign({}, t)),
    getRouteStyles: () => Object.assign({}, ROUTE_STYLES),
    getLabelPresets: () => Object.assign({}, LABEL_PRESETS),
    createPRNG,
    createNoise2D,
    hashSeed
  };

  if (typeof root !== 'undefined') {
    root.MapCreatorPro = MapCreatorPro;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = MapCreatorPro;
  }

  // Auto-initialize cleanly in browser environments
  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }
})(typeof window !== 'undefined' ? window : (typeof global !== 'undefined' ? global : this));
