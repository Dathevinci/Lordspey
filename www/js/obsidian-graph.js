/* ═══════════════════════════════════════════════════════════════════════════
   LORD SPEY — OBSIDIAN GRAPH PRO & CHARACTER CODEX WEB ENGINE
   True Obsidian-faithful interactive canvas, HiDPI nodes, neighbor dimming,
   Local/Global graph, live physics forces, search & highlight, PC + Mobile
   ═══════════════════════════════════════════════════════════════════════════ */

(function (globalScope) {
  'use strict';

  const STORAGE_KEY = 'lordspey_obsidian_graph_opts_v1';

  const DEFAULT_OPTIONS = {
    mode: 'global',         // 'global' | 'local'
    localDepth: 1,          // 1 | 2
    neighborDepth: 1,       // 1 | 2
    searchQuery: '',
    showOrphans: true,
    showHubs: true,
    showEntities: true,
    showTags: false,
    showArrows: true,
    showLabels: true,
    labelFadeZoom: 0.55,    // 0.2 - 1.4
    nodeSizeScale: 1.0,     // 0.65 - 1.6
    linkThickness: 1.0,     // 0.5 - 2.2
    centerForce: 0.35,      // 0.05 - 1.0
    repelForce: 0.55,       // 0.1 - 1.0
    linkForce: 0.50,        // 0.1 - 1.0
    linkDistance: 165,      // 80 - 320
    isolatedGroup: null,    // null | 'chapter' | 'lore' | 'world' | 'draft' | 'entity' | 'tag'
  };

  // ── Safe Environment Helpers ──
  const hasWindow = typeof window !== 'undefined';
  const hasDocument = typeof document !== 'undefined';

  function safeRaf(fn) {
    if (hasWindow && typeof window.requestAnimationFrame === 'function') {
      return window.requestAnimationFrame(fn);
    }
    return setTimeout(fn, 16);
  }

  function safeCancelRaf(id) {
    if (id == null) return;
    if (hasWindow && typeof window.cancelAnimationFrame === 'function') {
      window.cancelAnimationFrame(id);
    } else {
      clearTimeout(id);
    }
  }

  function safeNow() {
    if (typeof performance !== 'undefined' && typeof performance.now === 'function') {
      return performance.now();
    }
    return Date.now();
  }

  function clamp(val, min, max) {
    const num = Number(val);
    if (!Number.isFinite(num)) return min;
    return Math.min(max, Math.max(min, num));
  }

  function getBridge() {
    return (hasWindow && window.__LordSpeyGraphBridge) ? window.__LordSpeyGraphBridge : null;
  }

  function getStorage() {
    // Check lexical `const Storage` from js/storage.js first (real browsers expose native Web Storage API on `window.Storage`)
    if (typeof Storage !== 'undefined' && Storage && typeof Storage.getAllNotes === 'function') return Storage;
    if (hasWindow && window.Storage && typeof window.Storage.getAllNotes === 'function') return window.Storage;
    if (typeof global !== 'undefined' && global.Storage && typeof global.Storage.getAllNotes === 'function') return global.Storage;
    return null;
  }

  function getMarkdown() {
    if (typeof Markdown !== 'undefined' && Markdown && typeof Markdown.extractWikiLinks === 'function') return Markdown;
    if (hasWindow && window.Markdown && typeof window.Markdown.extractWikiLinks === 'function') return window.Markdown;
    if (typeof global !== 'undefined' && global.Markdown && typeof global.Markdown.extractWikiLinks === 'function') return global.Markdown;
    return null;
  }

  function extractWikiLinksSafe(body) {
    const md = getMarkdown();
    if (md && typeof md.extractWikiLinks === 'function') {
      try {
        return md.extractWikiLinks(body || '');
      } catch (_) {}
    }
    const text = String(body || '');
    const results = [];
    const seen = new Set();
    const cleaned = text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
    const re = /\[\[([^|\[\]\n]+)(?:\|[^\[\]\n]*)?\]\]/g;
    let m;
    while ((m = re.exec(cleaned)) !== null) {
      const target = (m[1] || '').trim();
      const key = target.toLowerCase();
      if (target && !seen.has(key)) {
        seen.add(key);
        results.push(target);
      }
    }
    return results;
  }

  function extractTagsFromNote(note) {
    const tags = new Set();
    if (note && typeof note.tags === 'string') {
      note.tags.split(',').forEach(raw => {
        const clean = raw.trim().replace(/^#+/, '').toLowerCase();
        if (clean) tags.add(clean);
      });
    }
    if (note && typeof note.body === 'string') {
      const cleaned = note.body.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
      const re = /(?:^|[\s(])#([a-zA-Z][a-zA-Z0-9_-]{1,28})\b/g;
      let m;
      while ((m = re.exec(cleaned)) !== null) {
        const tag = (m[1] || '').toLowerCase();
        if (tag && tag !== 'timeline') tags.add(tag);
      }
    }
    return Array.from(tags);
  }

  function makeExcerpt(body, maxLen = 135) {
    if (!body) return 'Empty note — double-click or open to begin writing.';
    const stripped = String(body)
      .replace(/^---[\s\S]*?---\s*/m, '')
      .replace(/```[\s\S]*?```/g, ' ')
      .replace(/^#{1,6}\s+.*$/gm, '')
      .replace(/^>\s*\[![^\]]+\]\s*/gm, '')
      .replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '$2')
      .replace(/\[\[([^\]]+)\]\]/g, '$1')
      .replace(/[*_~`>#|]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!stripped) return 'No prose preview yet.';
    return stripped.length > maxLen ? stripped.slice(0, maxLen - 1).trimEnd() + '…' : stripped;
  }

  function countWords(body) {
    const text = String(body || '').trim();
    if (!text) return 0;
    return text.split(/\s+/).filter(Boolean).length;
  }

  function formatBranchName(rawTag, category, title) {
    if (rawTag && typeof rawTag === 'string') {
      const trimmed = rawTag.trim().replace(/^#+/, '');
      if (trimmed) {
        return trimmed
          .split(/[-_]+/)
          .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
          .join(' ');
      }
    }
    if (title && typeof title === 'string') {
      const match = title.match(/^(act\s+[0-9ivxlcdm]+|chapter\s+[0-9ivxlcdm]+|prologue|epilogue|interlude|part\s+[0-9ivxlcdm]+)/i);
      if (match) return match[1].charAt(0).toUpperCase() + match[1].slice(1);
    }
    const defaults = { chapter: 'Manuscript', lore: 'Codex', world: 'Geography', draft: 'Outlines' };
    return defaults[category] || 'Main';
  }

  function hexToRgba(hex, alpha) {
    if (!hex || typeof hex !== 'string') return `rgba(167, 139, 250, ${alpha})`;
    const clean = hex.trim();
    if (clean.startsWith('rgba(') || clean.startsWith('rgb(')) return clean;
    const h = clean.replace('#', '');
    if (h.length === 3) {
      const r = parseInt(h[0] + h[0], 16);
      const g = parseInt(h[1] + h[1], 16);
      const b = parseInt(h[2] + h[2], 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
    if (h.length === 6) {
      const r = parseInt(h.slice(0, 2), 16);
      const g = parseInt(h.slice(2, 4), 16);
      const b = parseInt(h.slice(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
    return `rgba(167, 139, 250, ${alpha})`;
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, w, h, r);
    } else {
      const rr = Math.min(r, w / 2, h / 2);
      ctx.moveTo(x + rr, y);
      ctx.arcTo(x + w, y, x + w, y + h, rr);
      ctx.arcTo(x + w, y + h, x, y + h, rr);
      ctx.arcTo(x, y + h, x, y, rr);
      ctx.arcTo(x, y, x + w, y, rr);
      ctx.closePath();
    }
  }

  function getInitials(name) {
    const parts = String(name || 'C').trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'C';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  // ── Theme Detection & Palettes (Dark, Light, Sepia) ──
  function detectBaseTheme() {
    if (hasDocument) {
      const root = document.documentElement;
      const body = document.body;
      const dt = (root && root.getAttribute && (root.getAttribute('data-theme') || root.getAttribute('data-base-theme')))
        || (body && body.getAttribute && (body.getAttribute('data-theme') || body.getAttribute('data-base-theme')));
      if (dt === 'light' || dt === 'sepia' || dt === 'dark') return dt;
    }
    const bridge = getBridge();
    if (bridge && typeof bridge.getGraphState === 'function') {
      const st = bridge.getGraphState();
      if (st && (st.baseTheme === 'light' || st.baseTheme === 'sepia' || st.baseTheme === 'dark')) {
        return st.baseTheme;
      }
    }
    const store = getStorage();
    if (store && typeof store.getBaseTheme === 'function') {
      try { return store.getBaseTheme() || 'dark'; } catch (_) {}
    }
    return 'dark';
  }

  function readCssVar(name, fallback) {
    if (!hasWindow || !hasDocument || typeof window.getComputedStyle !== 'function' || !document.documentElement) {
      return fallback;
    }
    try {
      const val = window.getComputedStyle(document.documentElement).getPropertyValue(name);
      return (val && val.trim()) ? val.trim() : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function getThemePalette() {
    const base = detectBaseTheme();
    const accent = readCssVar('--accent', '#a78bfa');

    if (base === 'light') {
      return {
        base: 'light',
        bg: '#f6f5f2',
        dot: 'rgba(28, 25, 23, 0.075)',
        accent,
        nodeText: '#1c1917',
        nodeTextMuted: '#57534e',
        textHalo: 'rgba(246, 245, 242, 0.92)',
        edgeWiki: 'rgba(71, 85, 105, 0.30)',
        edgeTag: 'rgba(180, 83, 9, 0.24)',
        edgeFocus: accent,
        hubBg: '#ffffff',
        nodeStroke: 'rgba(28, 25, 23, 0.16)',
        activeRing: '#1c1917',
        pillBg: 'rgba(255, 255, 255, 0.94)',
        pillBorder: 'rgba(28, 25, 23, 0.14)',
        categories: {
          chapter: { name: 'Chapters', color: '#7c3aed' },
          lore:    { name: 'Lore',     color: '#0284c7' },
          world:   { name: 'World Building', color: '#059669' },
          draft:   { name: 'Drafts',   color: '#64748b' },
          entity:  { name: 'Entities', color: '#d97706' },
          tag:     { name: 'Tags',     color: '#b45309' },
        },
      };
    }

    if (base === 'sepia') {
      return {
        base: 'sepia',
        bg: '#f4ecd6',
        dot: 'rgba(92, 68, 42, 0.095)',
        accent,
        nodeText: '#2c221b',
        nodeTextMuted: '#6b5644',
        textHalo: 'rgba(244, 236, 214, 0.94)',
        edgeWiki: 'rgba(102, 78, 52, 0.30)',
        edgeTag: 'rgba(161, 98, 7, 0.25)',
        edgeFocus: accent,
        hubBg: '#fbf4e2',
        nodeStroke: 'rgba(60, 42, 24, 0.20)',
        activeRing: '#2c221b',
        pillBg: 'rgba(251, 244, 226, 0.95)',
        pillBorder: 'rgba(92, 68, 42, 0.22)',
        categories: {
          chapter: { name: 'Chapters', color: '#6d28d9' },
          lore:    { name: 'Lore',     color: '#0369a1' },
          world:   { name: 'World Building', color: '#047857' },
          draft:   { name: 'Drafts',   color: '#78716c' },
          entity:  { name: 'Entities', color: '#b45309' },
          tag:     { name: 'Tags',     color: '#a16207' },
        },
      };
    }

    return {
      base: 'dark',
      bg: '#0c0d11',
      dot: 'rgba(255, 255, 255, 0.042)',
      accent,
      nodeText: '#e4e4ec',
      nodeTextMuted: '#9898a8',
      textHalo: 'rgba(12, 13, 17, 0.90)',
      edgeWiki: 'rgba(161, 161, 178, 0.26)',
      edgeTag: 'rgba(245, 158, 11, 0.22)',
      edgeFocus: accent,
      hubBg: '#16171f',
      nodeStroke: 'rgba(255, 255, 255, 0.16)',
      activeRing: '#ffffff',
      pillBg: 'rgba(18, 20, 28, 0.92)',
      pillBorder: 'rgba(255, 255, 255, 0.14)',
      categories: {
        chapter: { name: 'Chapters', color: readCssVar('--cat-chapter', '#a78bfa') },
        lore:    { name: 'Lore',     color: readCssVar('--cat-lore', '#38bdf8') },
        world:   { name: 'World Building', color: readCssVar('--cat-world', '#34d399') },
        draft:   { name: 'Drafts',   color: readCssVar('--cat-draft', '#94a3b8') },
        entity:  { name: 'Entities', color: '#f59e0b' },
        tag:     { name: 'Tags',     color: '#fbbf24' },
      },
    };
  }

  // ── Relationship Classification for Codex Web ──
  function classifyRelationship(typeStr) {
    const raw = String(typeStr || 'Linked').trim();
    const lower = raw.toLowerCase();
    if (/(romant|lover|love|spouse|partner|beloved|married|betrothed|crush)/.test(lower)) {
      return { category: 'romantic', color: '#ec4899', label: raw || 'Romantic' };
    }
    if (/(mentor|pupil|teacher|master|apprentice|student|advis|train|guide)/.test(lower)) {
      return { category: 'mentor', color: '#f59e0b', label: raw || 'Mentor' };
    }
    if (/(rival|enemy|nemesis|pursue|hostile|feud|betray|foe|hunt|oppos|hate)/.test(lower)) {
      return { category: 'rival', color: '#ef4444', label: raw || 'Rival' };
    }
    if (/(kin|family|sibling|brother|sister|parent|child|blood|bound|house|clan|twin)/.test(lower)) {
      return { category: 'kin', color: '#a855f7', label: raw || 'Kin' };
    }
    if (/(ally|allied|friend|comrade|oath|trust|guard|protect|sworn|companion)/.test(lower)) {
      return { category: 'ally', color: '#10b981', label: raw || 'Allied' };
    }
    return { category: 'neutral', color: '#64748b', label: raw || 'Linked' };
  }

  // ── Options Persistence ──
  function loadOptions() {
    const opts = { ...DEFAULT_OPTIONS };
    try {
      if (typeof localStorage !== 'undefined') {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') {
            Object.assign(opts, sanitizeOptions(parsed));
          }
        }
      }
    } catch (_) {}
    return opts;
  }

  function sanitizeOptions(partial) {
    const out = {};
    if (!partial || typeof partial !== 'object') return out;
    if (partial.mode === 'global' || partial.mode === 'local') out.mode = partial.mode;
    if (partial.localDepth !== undefined) out.localDepth = clamp(Math.round(partial.localDepth), 1, 2);
    if (partial.neighborDepth !== undefined) out.neighborDepth = clamp(Math.round(partial.neighborDepth), 1, 2);
    if (typeof partial.searchQuery === 'string') out.searchQuery = partial.searchQuery;
    ['showOrphans', 'showHubs', 'showEntities', 'showTags', 'showArrows', 'showLabels'].forEach(k => {
      if (typeof partial[k] === 'boolean') out[k] = partial[k];
    });
    if (partial.labelFadeZoom !== undefined) out.labelFadeZoom = clamp(partial.labelFadeZoom, 0.2, 1.4);
    if (partial.nodeSizeScale !== undefined) out.nodeSizeScale = clamp(partial.nodeSizeScale, 0.65, 1.6);
    if (partial.linkThickness !== undefined) out.linkThickness = clamp(partial.linkThickness, 0.5, 2.2);
    if (partial.centerForce !== undefined) out.centerForce = clamp(partial.centerForce, 0.05, 1.0);
    if (partial.repelForce !== undefined) out.repelForce = clamp(partial.repelForce, 0.1, 1.0);
    if (partial.linkForce !== undefined) out.linkForce = clamp(partial.linkForce, 0.1, 1.0);
    if (partial.linkDistance !== undefined) out.linkDistance = clamp(partial.linkDistance, 80, 320);
    if (partial.isolatedGroup === null || typeof partial.isolatedGroup === 'string') {
      out.isolatedGroup = partial.isolatedGroup || null;
    }
    return out;
  }

  function saveOptions(opts) {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(opts));
      }
    } catch (_) {}
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // GRAPH ENGINE STATE
  // ═══════════════════════════════════════════════════════════════════════════
  let options = loadOptions();
  let palette = getThemePalette();

  let allNodes = [];
  let allEdges = [];
  let visibleNodes = [];
  let visibleEdges = [];
  let nodeById = new Map();
  let positionCache = new Map();
  let matchedNodeIds = new Set();

  let hoveredNodeId = null;
  let selectedNodeId = null;
  let localAnchorId = null;

  let camera = { x: 0, y: 0, zoom: 1 };
  let targetCamera = { x: 0, y: 0, zoom: 1 };
  let panInertia = { x: 0, y: 0 };

  let simAlpha = 1.0;
  let rafId = null;
  let isGraphOpen = false;
  let needsAutoFit = true;
  let isDrawerOpen = false;

  // Pointer / Touch State
  let isDraggingNode = false;
  let draggedNode = null;
  let isPanning = false;
  let panStart = { x: 0, y: 0 };
  let panLast = { x: 0, y: 0 };
  let lastPanTime = 0;
  let pointerDownPos = null;
  let didDrag = false;
  let lastClickTime = 0;
  let lastClickNodeId = null;
  let pinchStartDist = 0;
  let pinchStartZoom = 1;
  let pinchLastMid = null;

  // DOM References (injected lazily)
  let domBound = false;
  let uiInjected = false;
  let uiEls = {};

  // ═══════════════════════════════════════════════════════════════════════════
  // CODEX RELATIONSHIP WEB STATE
  // ═══════════════════════════════════════════════════════════════════════════
  let codexChars = [];
  let codexRels = [];
  let codexNodes = [];
  let codexPositions = new Map();
  let codexCamera = { x: 0, y: 0, zoom: 1 };
  let codexTargetCamera = { x: 0, y: 0, zoom: 1 };
  let codexHoveredId = null;
  let codexSelectedId = null;
  let codexDraggedNode = null;
  let codexIsPanning = false;
  let codexPanStart = { x: 0, y: 0 };
  let codexDragStart = null;
  let codexDidDrag = false;
  let codexPinchDist = 0;
  let codexPinchZoom = 1;
  let codexPinchMid = null;
  let codexBound = false;
  let codexControlsInjected = false;
  let codexNeedsFit = true;
  let codexImageCache = new Map();
  let codexResizeObserver = null;
  let lastCodexSize = { w: 0, h: 0 };
  let graphResizeObserver = null;
  let lastGraphSize = { w: 0, h: 0 };

  // ═══════════════════════════════════════════════════════════════════════════
  // PURE GRAPH ALGORITHMS (BFS Neighborhood, Filtering, Search)
  // ═══════════════════════════════════════════════════════════════════════════
  function computeNeighborhood(startNodeId, maxHops = 1, edgePool = null) {
    const nodeIds = new Set();
    const edgeSet = new Set();
    const distances = new Map();
    if (!startNodeId) return { nodeIds, edgeSet, distances };

    const edges = edgePool || visibleEdges;
    const hops = clamp(Math.round(maxHops || 1), 1, 3);
    const adj = new Map();

    for (const e of edges) {
      const sId = e.source.id;
      const tId = e.target.id;
      if (!adj.has(sId)) adj.set(sId, []);
      if (!adj.has(tId)) adj.set(tId, []);
      adj.get(sId).push({ neighborId: tId, edge: e });
      adj.get(tId).push({ neighborId: sId, edge: e });
    }

    const queue = [{ id: startNodeId, dist: 0 }];
    nodeIds.add(startNodeId);
    distances.set(startNodeId, 0);

    while (queue.length > 0) {
      const { id, dist } = queue.shift();
      if (dist >= hops) continue;
      const neighbors = adj.get(id) || [];
      for (const item of neighbors) {
        edgeSet.add(item.edge);
        if (!distances.has(item.neighborId)) {
          distances.set(item.neighborId, dist + 1);
          nodeIds.add(item.neighborId);
          queue.push({ id: item.neighborId, dist: dist + 1 });
        }
      }
    }

    // Also include edges connecting any two nodes within the discovered set at dist <= hops
    for (const e of edges) {
      const ds = distances.get(e.source.id);
      const dt = distances.get(e.target.id);
      if (ds !== undefined && dt !== undefined && (ds < hops || dt < hops)) {
        edgeSet.add(e);
      }
    }

    return { nodeIds, edgeSet, distances };
  }

  function getCanvasLogicalSize(canvasEl) {
    if (!canvasEl) return { w: 1000, h: 700, dpr: 1 };
    const dpr = clamp((hasWindow && window.devicePixelRatio) || 1, 1, 2.5);
    let w = 0;
    let h = 0;
    if (canvasEl.parentElement && typeof canvasEl.parentElement.getBoundingClientRect === 'function') {
      const rect = canvasEl.parentElement.getBoundingClientRect();
      w = rect.width || 0;
      h = rect.height || 0;
    }
    if ((!w || !h) && typeof canvasEl.getBoundingClientRect === 'function') {
      const rect = canvasEl.getBoundingClientRect();
      w = w || rect.width || 0;
      h = h || rect.height || 0;
    }
    if (!w) w = (canvasEl.width ? canvasEl.width / dpr : 1000) || 1000;
    if (!h) h = (canvasEl.height ? canvasEl.height / dpr : 700) || 700;
    return { w, h, dpr };
  }

  function ensureCanvasHiDPI(canvasEl) {
    if (!canvasEl) return { w: 1000, h: 700, dpr: 1 };
    const { w, h, dpr } = getCanvasLogicalSize(canvasEl);
    const targetW = Math.max(1, Math.round(w * dpr));
    const targetH = Math.max(1, Math.round(h * dpr));
    if (canvasEl.width !== targetW || canvasEl.height !== targetH) {
      canvasEl.width = targetW;
      canvasEl.height = targetH;
      if (canvasEl.style) {
        canvasEl.style.width = `${w}px`;
        canvasEl.style.height = `${h}px`;
      }
    }
    return { w, h, dpr };
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // BUILD & SYNC GRAPH DATA
  // ═══════════════════════════════════════════════════════════════════════════
  function buildCompleteGraphData(bridgeNodes, bridgeEdges) {
    const store = getStorage();
    const bridge = getBridge();
    const bridgeState = (bridge && typeof bridge.getGraphState === 'function') ? bridge.getGraphState() : null;
    const activeFilter = (bridgeState && bridgeState.filter) || 'all';

    // Persist existing coordinates so nodes don't jump on filter/option tweaks
    for (const n of allNodes) {
      if (Number.isFinite(n.x) && Number.isFinite(n.y)) {
        positionCache.set(n.id, { x: n.x, y: n.y, vx: n.vx || 0, vy: n.vy || 0 });
      }
    }

    const canvas = hasDocument ? document.getElementById('graph-canvas') : null;
    const { w, h } = getCanvasLogicalSize(canvas);
    const cx = w / 2;
    const cy = h / 2;

    const allNotes = store && typeof store.getAllNotes === 'function' ? store.getAllNotes() : [];
    const filteredNotes = activeFilter === 'all'
      ? allNotes
      : allNotes.filter(n => n.category === activeFilter);

    const allManualEntities = store && typeof store.getGraphNodes === 'function' ? store.getGraphNodes() : [];
    const filteredEntities = allManualEntities.filter(mn => {
      if (activeFilter === 'all') return true;
      return mn.type === activeFilter || mn.category === activeFilter;
    });

    // Build lookup of bridge positions if bridge supplied nodes
    const bridgePosMap = new Map();
    if (Array.isArray(bridgeNodes)) {
      for (const bn of bridgeNodes) {
        if (bn && bn.id && Number.isFinite(bn.x) && Number.isFinite(bn.y)) {
          bridgePosMap.set(bn.id, { x: bn.x, y: bn.y });
        }
      }
    }

    const nodes = [];
    const edges = [];
    const idMap = new Map();
    const titleMap = new Map();
    const hubMap = new Map();
    const hubAngles = {
      chapter: -3 * Math.PI / 4,
      lore: -Math.PI / 4,
      world: Math.PI / 4,
      draft: 3 * Math.PI / 4,
    };
    const catNames = {
      chapter: 'Chapters',
      lore: 'Lore',
      world: 'World Building',
      draft: 'Drafts',
    };

    const categories = ['chapter', 'lore', 'world', 'draft'];
    const activeCats = activeFilter === 'all'
      ? categories.filter(c => filteredNotes.some(n => n.category === c))
      : (filteredNotes.length > 0 ? [activeFilter] : []);

    const hubRadiusDist = Math.max(190, Math.min(w, h) * 0.28);

    // 1. Category Hubs
    for (const cat of activeCats) {
      const id = 'hub-' + cat;
      const catNotes = filteredNotes.filter(n => n.category === cat);
      const angle = hubAngles[cat] || 0;
      const defaultX = activeFilter === 'all' ? cx + Math.cos(angle) * hubRadiusDist : cx;
      const defaultY = activeFilter === 'all' ? cy + Math.sin(angle) * hubRadiusDist : cy;
      const cached = positionCache.get(id) || bridgePosMap.get(id);

      const hub = {
        id,
        kind: 'hub',
        isHub: true,
        isManualEntity: false,
        isTag: false,
        category: cat,
        title: catNames[cat] || cat,
        subBranch: 'Category Hub',
        excerpt: `${catNotes.length} ${catNotes.length === 1 ? 'note' : 'notes'} in ${catNames[cat] || cat}.`,
        wordCount: 0,
        nodeCount: catNotes.length,
        tags: [],
        x: cached ? cached.x : defaultX,
        y: cached ? cached.y : defaultY,
        targetX: defaultX,
        targetY: defaultY,
        vx: cached ? (cached.vx || 0) : 0,
        vy: cached ? (cached.vy || 0) : 0,
        outLinks: new Set(),
        inLinks: new Set(),
        degree: 0,
        isOrphan: false,
        radius: 16,
        visualAlpha: 1,
        hoverMix: 0,
      };
      nodes.push(hub);
      idMap.set(id, hub);
      hubMap.set(cat, hub);
    }

    // 2. Note Nodes
    filteredNotes.forEach((n, idx) => {
      const cat = n.category || 'draft';
      const hub = hubMap.get(cat);
      const angle = (idx / Math.max(1, filteredNotes.length)) * Math.PI * 2;
      const dist = 120 + (idx % 3) * 42;
      const defaultX = (hub ? hub.x : cx) + Math.cos(angle) * dist;
      const defaultY = (hub ? hub.y : cy) + Math.sin(angle) * dist;
      const cached = positionCache.get(n.id) || bridgePosMap.get(n.id);
      const tags = extractTagsFromNote(n);
      const subBranch = formatBranchName(tags[0] || '', cat, n.title);

      const noteNode = {
        id: n.id,
        kind: 'note',
        isHub: false,
        isManualEntity: false,
        isTag: false,
        category: cat,
        title: n.title || 'Untitled',
        subBranch,
        tags,
        rawTags: n.tags || '',
        body: n.body || '',
        excerpt: makeExcerpt(n.body || ''),
        wordCount: countWords(n.body || ''),
        hubRef: hub || null,
        x: cached ? cached.x : defaultX,
        y: cached ? cached.y : defaultY,
        vx: cached ? (cached.vx || 0) : 0,
        vy: cached ? (cached.vy || 0) : 0,
        outLinks: new Set(),
        inLinks: new Set(),
        degree: 0,
        isOrphan: true,
        radius: 7,
        visualAlpha: 1,
        hoverMix: 0,
      };
      nodes.push(noteNode);
      idMap.set(noteNode.id, noteNode);
      const lowTitle = noteNode.title.trim().toLowerCase();
      if (lowTitle) titleMap.set(lowTitle, noteNode);
      const colonIdx = lowTitle.indexOf(':');
      if (colonIdx !== -1) {
        const sub = lowTitle.slice(colonIdx + 1).trim();
        if (sub && !titleMap.has(sub)) titleMap.set(sub, noteNode);
      }
    });

    // Map characters linked to notes so [[Character Name]] resolves cleanly
    try {
      const chars = store && typeof store.getAllCharacters === 'function' ? store.getAllCharacters() : [];
      for (const c of chars) {
        if (c && c.name && c.noteId && idMap.has(c.noteId)) {
          const key = c.name.trim().toLowerCase();
          if (!titleMap.has(key)) titleMap.set(key, idMap.get(c.noteId));
        }
      }
    } catch (_) {}

    // 3. Manual Custom Entities (Theme, Plot Arc, Faction, Concept)
    filteredEntities.forEach((mn, idx) => {
      const angle = (idx / Math.max(1, filteredEntities.length)) * Math.PI * 2 + 0.4;
      const dist = Math.min(w, h) * 0.24;
      const defaultX = Number.isFinite(mn.x) ? mn.x : cx + Math.cos(angle) * dist;
      const defaultY = Number.isFinite(mn.y) ? mn.y : cy + Math.sin(angle) * dist;
      const cached = positionCache.get(mn.id) || bridgePosMap.get(mn.id);

      const entNode = {
        id: mn.id,
        kind: 'entity',
        isHub: false,
        isManualEntity: true,
        isTag: false,
        type: mn.type || mn.entityType || 'concept',
        category: 'entity',
        origCategory: mn.category || mn.type || 'concept',
        title: mn.title || 'Entity',
        subBranch: (mn.type || mn.entityType || 'Entity'),
        description: mn.description || '',
        excerpt: mn.description || 'Custom story entity node.',
        color: mn.color || '#f59e0b',
        tags: [],
        wordCount: 0,
        x: cached ? cached.x : defaultX,
        y: cached ? cached.y : defaultY,
        vx: cached ? (cached.vx || 0) : 0,
        vy: cached ? (cached.vy || 0) : 0,
        outLinks: new Set(),
        inLinks: new Set(),
        degree: 0,
        isOrphan: false,
        radius: 10,
        visualAlpha: 1,
        hoverMix: 0,
      };
      nodes.push(entNode);
      idMap.set(entNode.id, entNode);
      const low = entNode.title.trim().toLowerCase();
      if (low && !titleMap.has(low)) titleMap.set(low, entNode);
    });

    // 4. Tag Nodes (#tag)
    const tagNodeMap = new Map();
    const noteNodesOnly = nodes.filter(n => n.kind === 'note');
    for (const nn of noteNodesOnly) {
      for (const tag of nn.tags) {
        let tNode = tagNodeMap.get(tag);
        if (!tNode) {
          const tid = 'tag-' + tag;
          const cached = positionCache.get(tid);
          tNode = {
            id: tid,
            kind: 'tag',
            isHub: false,
            isManualEntity: false,
            isTag: true,
            category: 'tag',
            title: '#' + tag,
            tagName: tag,
            subBranch: 'Tag',
            excerpt: '',
            tags: [tag],
            wordCount: 0,
            x: cached ? cached.x : nn.x + (Math.random() - 0.5) * 90,
            y: cached ? cached.y : nn.y + (Math.random() - 0.5) * 90,
            vx: cached ? (cached.vx || 0) : 0,
            vy: cached ? (cached.vy || 0) : 0,
            outLinks: new Set(),
            inLinks: new Set(),
            degree: 0,
            isOrphan: false,
            radius: 6.5,
            visualAlpha: 1,
            hoverMix: 0,
          };
          tagNodeMap.set(tag, tNode);
          nodes.push(tNode);
          idMap.set(tid, tNode);
        }
        edges.push({
          id: `edge-tag-${nn.id}-${tNode.id}`,
          source: nn,
          target: tNode,
          kind: 'tag',
          isTagEdge: true,
          isHierarchy: false,
          isWiki: false,
          isManualLink: false,
          directed: false,
          visualAlpha: 0.25,
        });
        tNode.inLinks.add(nn.id);
      }
    }
    for (const tNode of tagNodeMap.values()) {
      const cnt = tNode.inLinks.size;
      tNode.excerpt = `Tag shared by ${cnt} ${cnt === 1 ? 'note' : 'notes'}.`;
    }

    // 5. Hierarchy Edges (Hub -> Note)
    for (const nn of noteNodesOnly) {
      if (nn.hubRef) {
        edges.push({
          id: `edge-hub-${nn.hubRef.id}-${nn.id}`,
          source: nn.hubRef,
          target: nn,
          kind: 'hierarchy',
          category: nn.category,
          isHierarchy: true,
          isWiki: false,
          isManualLink: false,
          isTagEdge: false,
          directed: false,
          visualAlpha: 0.22,
        });
        nn.hubRef.outLinks.add(nn.id);
      }
    }

    // 6. Directed Wiki Cross-Links
    const wikiPairCounts = new Map();
    for (const nn of noteNodesOnly) {
      const targets = extractWikiLinksSafe(nn.body || '');
      for (const rawTarget of targets) {
        const targetNode = titleMap.get(String(rawTarget).trim().toLowerCase());
        if (!targetNode || targetNode === nn) continue;
        const dirKey = `${nn.id}->${targetNode.id}`;
        if (wikiPairCounts.has(dirKey)) continue;
        wikiPairCounts.set(dirKey, true);

        const revKey = `${targetNode.id}->${nn.id}`;
        const existingRev = edges.find(e => e.isWiki && e.source === targetNode && e.target === nn);
        const edge = {
          id: `edge-wiki-${dirKey}`,
          source: nn,
          target: targetNode,
          kind: 'wiki',
          isWiki: true,
          isHierarchy: false,
          isManualLink: false,
          isTagEdge: false,
          directed: true,
          curveDir: existingRev ? 1 : 0,
          visualAlpha: 0.28,
        };
        if (existingRev) existingRev.curveDir = -1;
        edges.push(edge);
        nn.outLinks.add(targetNode.id);
        targetNode.inLinks.add(nn.id);
      }
    }

    // 7. Manual Custom Links
    const manualLinks = store && typeof store.getGraphLinks === 'function' ? store.getGraphLinks() : [];
    for (const ml of manualLinks) {
      const srcKey = ml.source || ml.sourceId || '';
      const tgtKey = ml.target || ml.targetId || '';
      const s = idMap.get(srcKey) || titleMap.get(String(srcKey).toLowerCase());
      const t = idMap.get(tgtKey) || titleMap.get(String(tgtKey).toLowerCase());
      if (!s || !t || s === t) continue;
      edges.push({
        id: ml.id || `edge-manual-${s.id}-${t.id}`,
        source: s,
        target: t,
        kind: 'manual',
        label: ml.label || '',
        color: ml.color || '#818cf8',
        isManualLink: true,
        isWiki: false,
        isHierarchy: false,
        isTagEdge: false,
        directed: true,
        curveDir: 0.6,
        visualAlpha: 0.45,
      });
      s.outLinks.add(t.id);
      t.inLinks.add(s.id);
    }

    // 8. Compute Degrees, Orphan status, & Smooth Obsidian Radii
    for (const node of nodes) {
      if (node.kind === 'hub') {
        node.degree = node.nodeCount || 0;
        node.isOrphan = false;
        node.radius = clamp(14 + Math.sqrt(node.degree) * 2.0, 14, 21);
      } else if (node.kind === 'tag') {
        node.degree = node.inLinks.size;
        node.isOrphan = false;
        node.radius = clamp(5.5 + Math.sqrt(node.degree) * 1.4, 5.5, 11);
      } else if (node.kind === 'entity') {
        node.degree = node.outLinks.size + node.inLinks.size;
        node.isOrphan = node.degree === 0;
        node.radius = clamp(8.5 + Math.sqrt(node.degree) * 1.8, 8.5, 14.5);
      } else {
        // Note node: degree = outgoing wiki/manual + incoming backlinks
        node.degree = node.outLinks.size + node.inLinks.size;
        node.isOrphan = node.degree === 0;
        node.radius = clamp(5.5 + Math.sqrt(node.degree) * 2.2, 5.5, 15.5);
      }
    }

    allNodes = nodes;
    allEdges = edges;
    nodeById = idMap;

    // Validate selected / anchor IDs
    if (selectedNodeId && !nodeById.has(selectedNodeId)) selectedNodeId = null;
    if (localAnchorId && !nodeById.has(localAnchorId)) localAnchorId = null;

    applyFiltersAndSearch();
    updateDrawerStatsAndGroups();
    if (selectedNodeId) renderInspectorCard(nodeById.get(selectedNodeId));
  }

  function resolveLocalRootId() {
    if (selectedNodeId && nodeById.has(selectedNodeId)) return selectedNodeId;
    if (localAnchorId && nodeById.has(localAnchorId)) return localAnchorId;
    const bridge = getBridge();
    if (bridge && typeof bridge.getGraphState === 'function') {
      const st = bridge.getGraphState();
      if (st && st.activeNoteId && nodeById.has(st.activeNoteId)) return st.activeNoteId;
    }
    const notes = allNodes.filter(n => n.kind === 'note');
    if (notes.length > 0) {
      notes.sort((a, b) => b.degree - a.degree);
      return notes[0].id;
    }
    return allNodes.length > 0 ? allNodes[0].id : null;
  }

  function applyFiltersAndSearch() {
    // 1. Base visibility filter by toggles & isolated group
    const allowedIds = new Set();
    for (const n of allNodes) {
      if (n.kind === 'hub' && !options.showHubs) continue;
      if (n.kind === 'entity' && !options.showEntities) continue;
      if (n.kind === 'tag' && !options.showTags) continue;
      if (n.kind === 'note' && n.isOrphan && !options.showOrphans) continue;

      if (options.isolatedGroup) {
        if (options.isolatedGroup === 'entity' && n.kind !== 'entity') continue;
        else if (options.isolatedGroup === 'tag' && n.kind !== 'tag') continue;
        else if (['chapter', 'lore', 'world', 'draft'].includes(options.isolatedGroup)) {
          if (n.category !== options.isolatedGroup && n.kind !== 'tag') continue;
          if (n.kind === 'tag') {
            // Only keep tags linked to notes in this isolated category
            const hasInCat = allEdges.some(e => e.isTagEdge && e.target === n && e.source.category === options.isolatedGroup);
            if (!hasInCat) continue;
          }
        }
      }
      allowedIds.add(n.id);
    }

    let vNodes = allNodes.filter(n => allowedIds.has(n.id));
    let vEdges = allEdges.filter(e => allowedIds.has(e.source.id) && allowedIds.has(e.target.id));

    // 2. Local Graph Mode Filter (BFS from root up to options.localDepth)
    if (options.mode === 'local') {
      const rootId = resolveLocalRootId();
      localAnchorId = rootId;
      if (rootId && nodeById.has(rootId)) {
        // Ensure root is included even if orphan filter was on
        const semanticEdges = vEdges.filter(e => !e.isHierarchy);
        const bfs = computeNeighborhood(rootId, options.localDepth, semanticEdges);
        bfs.nodeIds.add(rootId);
        // If root has no semantic neighbors and showHubs is true, include its hub for context
        if (bfs.nodeIds.size === 1 && options.showHubs) {
          const rootNode = nodeById.get(rootId);
          if (rootNode && rootNode.hubRef && allowedIds.has(rootNode.hubRef.id)) {
            bfs.nodeIds.add(rootNode.hubRef.id);
          }
        }
        vNodes = allNodes.filter(n => bfs.nodeIds.has(n.id));
        vEdges = vEdges.filter(e => bfs.nodeIds.has(e.source.id) && bfs.nodeIds.has(e.target.id));
      }
    }

    visibleNodes = vNodes;
    visibleEdges = vEdges;

    // 3. Search & Highlight Matching
    matchedNodeIds = new Set();
    const rawQ = String(options.searchQuery || '').trim().toLowerCase();
    if (rawQ) {
      const isTagQuery = rawQ.startsWith('#') || rawQ.startsWith('tag:');
      const isCatQuery = rawQ.startsWith('cat:') || rawQ.startsWith('category:');
      const term = rawQ.replace(/^(#|tag:|cat:|category:)/, '').trim();

      for (const n of visibleNodes) {
        if (isTagQuery) {
          if (n.isTag && n.tagName.includes(term)) matchedNodeIds.add(n.id);
          else if (Array.isArray(n.tags) && n.tags.some(t => t.includes(term))) matchedNodeIds.add(n.id);
        } else if (isCatQuery) {
          if (String(n.category || '').toLowerCase().includes(term)) matchedNodeIds.add(n.id);
        } else {
          const hay = `${n.title || ''} ${n.category || ''} ${n.subBranch || ''} ${n.rawTags || ''} ${n.type || ''} ${n.excerpt || ''}`.toLowerCase();
          if (hay.includes(term)) matchedNodeIds.add(n.id);
        }
      }
    }

    updateSearchAndModeBadges();
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // ALPHA-COOLED FORCE PHYSICS ENGINE
  // ═══════════════════════════════════════════════════════════════════════════
  function reheat(alpha = 0.72) {
    simAlpha = Math.max(simAlpha, clamp(alpha, 0.15, 1.0));
  }

  function stepPhysics() {
    const canvas = hasDocument ? document.getElementById('graph-canvas') : null;
    const { w, h } = getCanvasLogicalSize(canvas);
    const cx = w / 2;
    const cy = h / 2;

    const nodes = visibleNodes;
    const edges = visibleEdges;
    const nCount = nodes.length;

    if (simAlpha > 0.008 && nCount > 0) {
      const repelScale = options.repelForce * 24000;
      const centerScale = options.centerForce * 0.012;
      const linkScale = options.linkForce * 0.042;
      const restDist = options.linkDistance;

      // 1. Repulsion & Anti-Overlap
      for (let i = 0; i < nCount; i++) {
        const n1 = nodes[i];
        for (let j = i + 1; j < nCount; j++) {
          const n2 = nodes[j];
          let dx = n2.x - n1.x;
          let dy = n2.y - n1.y;
          let distSq = dx * dx + dy * dy;
          if (distSq < 1) {
            dx = (Math.random() - 0.5) * 2;
            dy = (Math.random() - 0.5) * 2;
            distSq = dx * dx + dy * dy;
          }
          const dist = Math.sqrt(distSq);
          const maxR = (n1.isHub || n2.isHub) ? 620 : 440;
          if (dist < maxR) {
            const weight = (n1.isHub && n2.isHub) ? 2.2 : (n1.isHub || n2.isHub) ? 1.45 : 1.0;
            const force = (repelScale * weight) / (distSq + 900);
            const fx = (dx / dist) * force * simAlpha;
            const fy = (dy / dist) * force * simAlpha;
            if (n1 !== draggedNode) { n1.vx -= fx; n1.vy -= fy; }
            if (n2 !== draggedNode) { n2.vx += fx; n2.vy += fy; }
          }

          // Minimum radius collision padding
          const minDist = (n1.radius + n2.radius) * options.nodeSizeScale + 26;
          if (dist < minDist) {
            const overlap = (minDist - dist) * 0.22;
            const px = (dx / dist) * overlap;
            const py = (dy / dist) * overlap;
            if (n1 !== draggedNode) { n1.vx -= px; n1.vy -= py; }
            if (n2 !== draggedNode) { n2.vx += px; n2.vy += py; }
          }
        }
      }

      // 2. Spring Link Forces
      for (const e of edges) {
        const dx = e.target.x - e.source.x;
        const dy = e.target.y - e.source.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        let ideal = restDist;
        let k = linkScale;
        if (e.isHierarchy) {
          ideal = restDist * 0.92;
          k = linkScale * 0.85;
        } else if (e.isTagEdge) {
          ideal = restDist * 0.72;
          k = linkScale * 0.65;
        } else if (e.isManualLink) {
          ideal = restDist * 1.05;
          k = linkScale * 0.75;
        }
        const delta = dist - ideal;
        const fx = (dx / dist) * delta * k * simAlpha;
        const fy = (dy / dist) * delta * k * simAlpha;
        if (e.source !== draggedNode) { e.source.vx += fx; e.source.vy += fy; }
        if (e.target !== draggedNode) { e.target.vx -= fx; e.target.vy -= fy; }
      }

      // 3. Center Gravity + Velocity Integration
      const maxVel = 8.0;
      for (const n of nodes) {
        if (n === draggedNode) continue;
        const isLocalCenter = options.mode === 'local' && n.id === localAnchorId;
        const grav = isLocalCenter ? centerScale * 4.0 : (n.isHub ? centerScale * 1.2 : centerScale);
        n.vx += (cx - n.x) * grav * simAlpha;
        n.vy += (cy - n.y) * grav * simAlpha;

        // Gentle hub quadrant bias in global mode so categories stay cleanly separated
        if (n.isHub && options.mode === 'global' && Number.isFinite(n.targetX)) {
          n.vx += (n.targetX - n.x) * 0.014 * simAlpha;
          n.vy += (n.targetY - n.y) * 0.014 * simAlpha;
        }

        n.vx *= 0.82;
        n.vy *= 0.82;
        n.vx = clamp(n.vx, -maxVel, maxVel);
        n.vy = clamp(n.vy, -maxVel, maxVel);
        n.x += n.vx;
        n.y += n.vy;
      }

      if (isDraggingNode) {
        simAlpha = Math.max(simAlpha * 0.995, 0.28);
      } else {
        simAlpha *= 0.986;
        if (simAlpha < 0.008) simAlpha = 0;
      }
    }

    // 4. Smooth Camera Lerp & Inertia
    if (!isPanning) {
      if (Math.abs(panInertia.x) > 0.05 || Math.abs(panInertia.y) > 0.05) {
        targetCamera.x += panInertia.x;
        targetCamera.y += panInertia.y;
        panInertia.x *= 0.89;
        panInertia.y *= 0.89;
      }
      camera.x += (targetCamera.x - camera.x) * 0.18;
      camera.y += (targetCamera.y - camera.y) * 0.18;
      camera.zoom += (targetCamera.zoom - camera.zoom) * 0.18;
    }

    // 5. Update Zoom Readout gently
    if (uiEls.zoomReadout) {
      const pct = Math.round(camera.zoom * 100) + '%';
      if (uiEls.zoomReadout.textContent !== pct) uiEls.zoomReadout.textContent = pct;
    }
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // CRISP OBSIDIAN CANVAS RENDERER
  // ═══════════════════════════════════════════════════════════════════════════
  function getNodeColor(node) {
    if (node.kind === 'entity' && node.color) return node.color;
    const catInfo = palette.categories[node.category] || palette.categories.chapter;
    return catInfo ? catInfo.color : palette.accent;
  }

  function renderGalaxy() {
    if (!hasDocument) return;
    const canvas = document.getElementById('graph-canvas');
    if (!canvas || typeof canvas.getContext !== 'function') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { w, h, dpr } = ensureCanvasHiDPI(canvas);
    palette = getThemePalette();

    const bridge = getBridge();
    const bridgeState = (bridge && typeof bridge.getGraphState === 'function') ? bridge.getGraphState() : null;
    const activeNoteId = bridgeState ? bridgeState.activeNoteId : null;

    ctx.save();
    ctx.setTransform ? ctx.setTransform(1, 0, 0, 1, 0, 0) : null;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.scale(dpr, dpr);

    // 1. Clean Matte Obsidian Canvas Backdrop
    ctx.fillStyle = palette.bg;
    if (typeof ctx.fillRect === 'function') {
      ctx.fillRect(0, 0, w, h);
    }

    // 2. Whisper-Subtle Obsidian Dot Grid
    const gridSpacing = 32 * camera.zoom;
    if (gridSpacing >= 14 && gridSpacing <= 96) {
      const ox = ((camera.x % gridSpacing) + gridSpacing) % gridSpacing;
      const oy = ((camera.y % gridSpacing) + gridSpacing) % gridSpacing;
      const dotR = clamp(0.8 * camera.zoom, 0.55, 1.2);
      ctx.fillStyle = palette.dot;
      for (let gx = ox; gx < w; gx += gridSpacing) {
        for (let gy = oy; gy < h; gy += gridSpacing) {
          ctx.beginPath();
          ctx.arc(gx, gy, dotR, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Determine active Obsidian focus / neighbor dimming set
    const focusRootId = hoveredNodeId || selectedNodeId;
    const hasSearch = Boolean(String(options.searchQuery || '').trim());
    let focusNodeIds = null;
    let focusEdgeSet = null;

    if (focusRootId && visibleNodes.some(n => n.id === focusRootId)) {
      const bfs = computeNeighborhood(focusRootId, options.neighborDepth, visibleEdges);
      focusNodeIds = bfs.nodeIds;
      focusEdgeSet = bfs.edgeSet;
    }

    // Update smooth per-node visual opacities & hover factor
    for (const n of visibleNodes) {
      let targetAlpha = 1.0;
      if (focusNodeIds) {
        targetAlpha = focusNodeIds.has(n.id) ? 1.0 : 0.14;
      } else if (hasSearch) {
        targetAlpha = matchedNodeIds.has(n.id) ? 1.0 : 0.14;
      }
      n.visualAlpha = n.visualAlpha === undefined ? targetAlpha : (n.visualAlpha + (targetAlpha - n.visualAlpha) * 0.22);

      const isPrimaryFocus = n.id === hoveredNodeId || n.id === selectedNodeId;
      const targetHover = isPrimaryFocus ? 1.0 : 0.0;
      n.hoverMix = (n.hoverMix || 0) + (targetHover - (n.hoverMix || 0)) * 0.24;
    }

    ctx.save();
    ctx.translate(camera.x, camera.y);
    ctx.scale(camera.zoom, camera.zoom);

    // 3. Draw Edges (Dimmed first, Focused on top)
    const sortedEdges = visibleEdges.slice().sort((a, b) => {
      const af = focusEdgeSet && focusEdgeSet.has(a) ? 1 : 0;
      const bf = focusEdgeSet && focusEdgeSet.has(b) ? 1 : 0;
      return af - bf;
    });

    for (const e of sortedEdges) {
      const isFocusedEdge = Boolean(focusEdgeSet && focusEdgeSet.has(e));
      const isSearchEdge = hasSearch && !focusEdgeSet && (matchedNodeIds.has(e.source.id) && matchedNodeIds.has(e.target.id));

      let targetEdgeAlpha;
      if (focusEdgeSet) {
        targetEdgeAlpha = isFocusedEdge ? 0.90 : 0.06;
      } else if (hasSearch) {
        targetEdgeAlpha = isSearchEdge ? 0.72 : 0.06;
      } else {
        targetEdgeAlpha = e.isManualLink ? 0.48 : e.isWiki ? 0.34 : e.isTagEdge ? 0.22 : 0.20;
      }
      e.visualAlpha = e.visualAlpha === undefined ? targetEdgeAlpha : (e.visualAlpha + (targetEdgeAlpha - e.visualAlpha) * 0.22);

      const sx = e.source.x;
      const sy = e.source.y;
      const tx = e.target.x;
      const ty = e.target.y;
      const dx = tx - sx;
      const dy = ty - sy;
      const dist = Math.hypot(dx, dy) || 1;

      const curveOffset = e.curveDir ? (e.curveDir * Math.min(28, dist * 0.14)) : 0;
      const midX = (sx + tx) / 2 - (dy / dist) * curveOffset;
      const midY = (sy + ty) / 2 + (dx / dist) * curveOffset;

      let strokeColor;
      if (isFocusedEdge) {
        strokeColor = e.color || (e.isHierarchy ? getNodeColor(e.target) : palette.edgeFocus);
      } else if (e.isManualLink && e.color) {
        strokeColor = e.color;
      } else if (e.isHierarchy) {
        strokeColor = getNodeColor(e.target);
      } else if (e.isTagEdge) {
        strokeColor = palette.categories.tag.color;
      } else {
        strokeColor = palette.edgeWiki;
      }

      ctx.save();
      ctx.globalAlpha = clamp(e.visualAlpha, 0.04, 1);
      ctx.strokeStyle = strokeColor;
      const baseWidth = e.isManualLink ? 1.35 : e.isWiki ? 1.15 : 0.9;
      ctx.lineWidth = (isFocusedEdge ? baseWidth * 1.55 : baseWidth) * options.linkThickness;

      if (e.isTagEdge && !isFocusedEdge && typeof ctx.setLineDash === 'function') {
        ctx.setLineDash([3, 4]);
      } else if (e.isHierarchy && !isFocusedEdge && typeof ctx.setLineDash === 'function') {
        ctx.setLineDash([2, 3]);
      }

      ctx.beginPath();
      ctx.moveTo(sx, sy);
      if (curveOffset !== 0 && typeof ctx.quadraticCurveTo === 'function') {
        ctx.quadraticCurveTo(midX, midY, tx, ty);
      } else {
        ctx.lineTo(tx, ty);
      }
      ctx.stroke();

      // Crisp Directional Arrowheads (Obsidian-style)
      if (options.showArrows && e.directed && dist > 18 && e.visualAlpha > 0.10) {
        const targetR = e.target.radius * options.nodeSizeScale + 4.5;
        const fromX = curveOffset !== 0 ? midX : sx;
        const fromY = curveOffset !== 0 ? midY : sy;
        const ang = Math.atan2(ty - fromY, tx - fromX);
        const tipX = tx - Math.cos(ang) * targetR;
        const tipY = ty - Math.sin(ang) * targetR;
        const arrowLen = (isFocusedEdge ? 7.5 : 5.8) * Math.sqrt(options.linkThickness);
        const spread = 0.42;

        if (typeof ctx.setLineDash === 'function') ctx.setLineDash([]);
        ctx.fillStyle = strokeColor;
        ctx.beginPath();
        ctx.moveTo(tipX, tipY);
        ctx.lineTo(tipX - Math.cos(ang - spread) * arrowLen, tipY - Math.sin(ang - spread) * arrowLen);
        ctx.lineTo(tipX - Math.cos(ang + spread) * arrowLen, tipY - Math.sin(ang + spread) * arrowLen);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    }

    // 4. Draw Nodes (Dimmed first, Focused/Hovered/Selected on top)
    const sortedNodes = visibleNodes.slice().sort((a, b) => {
      const pa = (a.id === hoveredNodeId ? 4 : a.id === selectedNodeId ? 3 : (focusNodeIds && focusNodeIds.has(a.id) ? 2 : (a.isHub ? 1 : 0)));
      const pb = (b.id === hoveredNodeId ? 4 : b.id === selectedNodeId ? 3 : (focusNodeIds && focusNodeIds.has(b.id) ? 2 : (b.isHub ? 1 : 0)));
      return pa - pb;
    });

    for (const n of sortedNodes) {
      const color = getNodeColor(n);
      const isHovered = n.id === hoveredNodeId;
      const isSelected = n.id === selectedNodeId;
      const isCurrentDoc = activeNoteId && n.id === activeNoteId;
      const isMatched = hasSearch && matchedNodeIds.has(n.id);
      const isLocalRoot = options.mode === 'local' && n.id === localAnchorId;
      const r = n.radius * options.nodeSizeScale + (n.hoverMix || 0) * 2.2;

      ctx.save();
      ctx.globalAlpha = clamp(n.visualAlpha, 0.08, 1);

      // Subtle Obsidian accent halo ONLY on hover / selection / active / search match (NO noisy glowing soup!)
      if (isHovered || isSelected || isMatched || isLocalRoot) {
        const haloR = r + 7.5;
        ctx.beginPath();
        ctx.arc(n.x, n.y, haloR, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(isMatched ? palette.accent : color, isHovered || isSelected ? 0.22 : 0.16);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x, n.y, r + 3.2, 0, Math.PI * 2);
        ctx.strokeStyle = isSelected || isHovered ? palette.activeRing : color;
        ctx.lineWidth = isSelected ? 1.6 : 1.25;
        ctx.stroke();
      } else if (isCurrentDoc) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, r + 3.5, 0, Math.PI * 2);
        ctx.strokeStyle = palette.accent;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      if (n.kind === 'hub') {
        // Architectural Obsidian Category Hub (clean matte core + crisp colored ring)
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = isHovered || isSelected ? color : palette.hubBg;
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = isHovered || isSelected ? 2.2 : 1.75;
        ctx.stroke();

        // Inner subtle ring
        ctx.beginPath();
        ctx.arc(n.x, n.y, Math.max(4, r - 4), 0, Math.PI * 2);
        ctx.strokeStyle = hexToRgba(color, isHovered || isSelected ? 0.45 : 0.28);
        ctx.lineWidth = 0.9;
        ctx.stroke();

        // Category monogram letter
        ctx.font = `700 ${Math.round(clamp(r * 0.62, 10, 14))}px Inter, -apple-system, BlinkMacSystemFont, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = (isHovered || isSelected) ? '#ffffff' : color;
        ctx.fillText(n.title.charAt(0).toUpperCase(), n.x, n.y + 0.5);
      } else if (n.kind === 'entity') {
        // Crisp Hexagon silhouette for Manual Entities (Themes, Factions, Arcs)
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const ang = (Math.PI / 3) * k - Math.PI / 6;
          const px = n.x + Math.cos(ang) * r;
          const py = n.y + Math.sin(ang) * r;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
        ctx.strokeStyle = isHovered || isSelected ? palette.activeRing : palette.nodeStroke;
        ctx.lineWidth = isHovered || isSelected ? 1.8 : 1.1;
        ctx.stroke();
      } else if (n.kind === 'tag') {
        // Crisp Diamond silhouette for #tag nodes
        ctx.beginPath();
        ctx.moveTo(n.x, n.y - r);
        ctx.lineTo(n.x + r, n.y);
        ctx.lineTo(n.x, n.y + r);
        ctx.lineTo(n.x - r, n.y);
        ctx.closePath();
        ctx.fillStyle = palette.hubBg;
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = isHovered || isSelected ? 1.8 : 1.3;
        ctx.stroke();
      } else {
        // Pure Obsidian Crisp Note Node (solid clean vector circle + subtle ring)
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.strokeStyle = (isHovered || isSelected) ? palette.activeRing : palette.nodeStroke;
        ctx.lineWidth = (isHovered || isSelected) ? 1.6 : 0.95;
        ctx.stroke();

        // Subtle center dot for active open note
        if (isCurrentDoc) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, Math.max(2, r * 0.3), 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        }
      }

      ctx.restore();
    }

    ctx.restore(); // End world transform — draw labels in crisp screen space!

    // 5. Screen-Space Crisp Zoom-Adaptive Typography with Collision Avoidance
    const placedBoxes = [];
    const labelCandidates = visibleNodes.slice().sort((a, b) => {
      const score = (n) => {
        let s = (n.degree || 0) * 2;
        if (n.id === hoveredNodeId) s += 10000;
        if (n.id === selectedNodeId) s += 8000;
        if (hasSearch && matchedNodeIds.has(n.id)) s += 5000;
        if (activeNoteId && n.id === activeNoteId) s += 3000;
        if (options.mode === 'local' && n.id === localAnchorId) s += 4000;
        if (n.kind === 'hub') s += 1500;
        if (focusNodeIds && focusNodeIds.has(n.id)) s += 1000;
        return s;
      };
      return score(b) - score(a);
    });

    const zoomFadeStart = options.labelFadeZoom;
    const baseZoomAlpha = clamp((camera.zoom - (zoomFadeStart - 0.22)) / 0.38, 0, 1);

    for (const n of labelCandidates) {
      const isPriority = n.id === hoveredNodeId || n.id === selectedNodeId || (hasSearch && matchedNodeIds.has(n.id)) || (options.mode === 'local' && n.id === localAnchorId);
      const isNeighbor = Boolean(focusNodeIds && focusNodeIds.has(n.id));

      if (!options.showLabels && !isPriority && !isNeighbor) continue;

      let labelAlpha = n.visualAlpha;
      if (!isPriority && !isNeighbor && n.kind !== 'hub') {
        // High-degree landmark notes remain gently legible slightly longer while zooming out
        const degreeBoost = n.degree >= 4 ? 0.35 : 0;
        labelAlpha *= clamp(baseZoomAlpha + degreeBoost, 0, 1);
      }
      if (labelAlpha < 0.08) continue;

      const sx = n.x * camera.zoom + camera.x;
      const sy = n.y * camera.zoom + camera.y;
      const screenR = (n.radius * options.nodeSizeScale + (n.hoverMix || 0) * 2.2) * camera.zoom;

      // Off-screen cull
      if (sx < -140 || sx > w + 140 || sy < -60 || sy > h + 60) continue;

      const fontSize = n.kind === 'hub'
        ? clamp(10.5 + camera.zoom * 1.2, 10.5, 13)
        : clamp(10 + camera.zoom * 1.4, 10, 12.5);
      const fontWeight = (isPriority || n.kind === 'hub') ? '600' : '500';
      const maxChars = isPriority ? 42 : 26;
      const text = n.title.length > maxChars ? n.title.slice(0, maxChars - 1) + '…' : n.title;

      ctx.font = `${fontWeight} ${fontSize.toFixed(1)}px Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
      const textW = (typeof ctx.measureText === 'function' ? ctx.measureText(text).width : text.length * 6.4);
      const boxX = sx - textW / 2 - 4;
      const boxY = sy + screenR + 4;
      const boxW = textW + 8;
      const boxH = fontSize + 5;

      // Greedy screen-space overlap rejection (always allow hovered/selected)
      if (!isPriority) {
        let collides = false;
        for (const b of placedBoxes) {
          if (boxX < b.x + b.w && boxX + boxW > b.x && boxY < b.y + b.h && boxY + boxH > b.y) {
            collides = true;
            break;
          }
        }
        if (collides) continue;
      }
      placedBoxes.push({ x: boxX, y: boxY, w: boxW, h: boxH });

      ctx.save();
      ctx.globalAlpha = clamp(labelAlpha, 0, 1);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';

      // Crisp clean text halo (readable over edges with zero heavy dark boxes)
      ctx.lineWidth = 3.2;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = palette.textHalo;
      if (typeof ctx.strokeText === 'function') {
        ctx.strokeText(text, sx, sy + screenR + 5);
      }

      ctx.fillStyle = isPriority
        ? palette.nodeText
        : (n.kind === 'hub' ? getNodeColor(n) : (n.kind === 'tag' ? palette.nodeTextMuted : palette.nodeText));
      ctx.fillText(text, sx, sy + screenR + 5);
      ctx.restore();
    }

    // 6. Screen-Space Collision-Aware Custom Relationship Edge Labels (never collide with node labels!)
    for (const e of sortedEdges) {
      if (!e.isManualLink || !e.label) continue;
      const isFocusedEdge = Boolean(focusEdgeSet && focusEdgeSet.has(e));
      if (!isFocusedEdge && (focusEdgeSet || camera.zoom < 0.72)) continue;

      const sx1 = e.source.x * camera.zoom + camera.x;
      const sy1 = e.source.y * camera.zoom + camera.y;
      const sx2 = e.target.x * camera.zoom + camera.x;
      const sy2 = e.target.y * camera.zoom + camera.y;
      const dist = Math.hypot(sx2 - sx1, sy2 - sy1) || 1;
      const curveOff = e.curveDir ? (e.curveDir * Math.min(28 * camera.zoom, dist * 0.14)) : 0;
      const cpx = (sx1 + sx2) / 2 - ((sy2 - sy1) / dist) * curveOff;
      const cpy = (sy1 + sy2) / 2 + ((sx2 - sx1) / dist) * curveOff;
      const lx = curveOff !== 0 ? (sx1 + 2 * cpx + sx2) / 4 : cpx;
      const ly = curveOff !== 0 ? (sy1 + 2 * cpy + sy2) / 4 : cpy;

      ctx.font = '500 9.5px Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
      const tw = (typeof ctx.measureText === 'function' ? ctx.measureText(e.label).width : e.label.length * 5.8);
      const box = { x: lx - tw / 2 - 4, y: ly - 9, w: tw + 8, h: 15 };

      if (!isFocusedEdge) {
        let overlaps = false;
        for (const b of placedBoxes) {
          if (box.x < b.x + b.w && box.x + box.w > b.x && box.y < b.y + b.h && box.y + box.h > b.y) {
            overlaps = true;
            break;
          }
        }
        if (overlaps) continue;
      }
      placedBoxes.push(box);

      ctx.save();
      ctx.globalAlpha = isFocusedEdge ? 0.96 : 0.78;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 3.2;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = palette.textHalo;
      if (typeof ctx.strokeText === 'function') ctx.strokeText(e.label, lx, ly);
      ctx.fillStyle = isFocusedEdge ? palette.nodeText : (e.color || palette.nodeTextMuted);
      ctx.fillText(e.label, lx, ly);
      ctx.restore();
    }

    ctx.restore();
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // CAMERA UTILITIES & HIT TESTING
  // ═══════════════════════════════════════════════════════════════════════════
  function fitToView(padding = 72) {
    const canvas = hasDocument ? document.getElementById('graph-canvas') : null;
    const { w, h } = getCanvasLogicalSize(canvas);
    const nodes = visibleNodes.length > 0 ? visibleNodes : allNodes;

    if (!nodes || nodes.length === 0) {
      targetCamera = { x: 0, y: 0, zoom: 1 };
      camera = { ...targetCamera };
      return targetCamera;
    }

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const n of nodes) {
      const r = (n.radius || 10) + 26;
      if (n.x - r < minX) minX = n.x - r;
      if (n.x + r > maxX) maxX = n.x + r;
      if (n.y - r < minY) minY = n.y - r;
      if (n.y + r + 18 > maxY) maxY = n.y + r + 18;
    }

    const isMobile = w <= 768;
    const padLeft = isMobile ? 28 : Math.min(padding, w * 0.14);
    const padRight = isMobile ? 28 : Math.min(padding, w * 0.14);
    const padTop = isMobile ? 62 : Math.min(padding, h * 0.14);
    const padBottom = isMobile ? 64 : Math.min(padding, h * 0.14);

    const spanW = Math.max(120, maxX - minX);
    const spanH = Math.max(120, maxY - minY);
    const availW = Math.max(140, w - padLeft - padRight);
    const availH = Math.max(140, h - padTop - padBottom);
    const zoom = clamp(Math.min(availW / spanW, availH / spanH), 0.30, 1.45);

    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;
    const targetCenterX = padLeft + availW / 2;
    const targetCenterY = padTop + availH / 2;
    targetCamera = {
      x: targetCenterX - midX * zoom,
      y: targetCenterY - midY * zoom,
      zoom,
    };
    panInertia = { x: 0, y: 0 };
    return { ...targetCamera };
  }

  function centerOnNode(node, desiredZoom = null) {
    if (!node) return;
    const canvas = hasDocument ? document.getElementById('graph-canvas') : null;
    const { w, h } = getCanvasLogicalSize(canvas);
    const z = desiredZoom !== null ? clamp(desiredZoom, 0.35, 3.0) : clamp(Math.max(camera.zoom, 1.05), 0.65, 2.2);
    targetCamera = {
      x: w / 2 - node.x * z,
      y: h / 2 - node.y * z,
      zoom: z,
    };
    panInertia = { x: 0, y: 0 };
  }

  function zoomByFactor(factor, screenX, screenY) {
    const canvas = hasDocument ? document.getElementById('graph-canvas') : null;
    const { w, h } = getCanvasLogicalSize(canvas);
    const cx = screenX !== undefined ? screenX : w / 2;
    const cy = screenY !== undefined ? screenY : h / 2;
    const newZoom = clamp(targetCamera.zoom * factor, 0.18, 4.0);
    const ratio = newZoom / (targetCamera.zoom || 1);
    targetCamera.x = cx - (cx - targetCamera.x) * ratio;
    targetCamera.y = cy - (cy - targetCamera.y) * ratio;
    targetCamera.zoom = newZoom;
  }

  function getWorldPoint(clientX, clientY) {
    const canvas = hasDocument ? document.getElementById('graph-canvas') : null;
    const rect = (canvas && typeof canvas.getBoundingClientRect === 'function')
      ? canvas.getBoundingClientRect()
      : { left: 0, top: 0, width: 1000, height: 700 };
    const mouseX = clientX - rect.left;
    const mouseY = clientY - rect.top;
    const worldX = (mouseX - camera.x) / (camera.zoom || 1);
    const worldY = (mouseY - camera.y) / (camera.zoom || 1);
    return { worldX, worldY, mouseX, mouseY };
  }

  function findNodeAtWorld(worldX, worldY, isTouch = false) {
    const z = camera.zoom || 1;
    const pad = (isTouch ? 18 : 10) / z;
    // Check non-hub nodes first, then hubs
    for (let pass = 0; pass < 2; pass++) {
      for (let i = visibleNodes.length - 1; i >= 0; i--) {
        const n = visibleNodes[i];
        if ((pass === 0 && n.isHub) || (pass === 1 && !n.isHub)) continue;
        const r = n.radius * options.nodeSizeScale + pad;
        const dx = worldX - n.x;
        const dy = worldY - n.y;
        if (dx * dx + dy * dy <= r * r) return n;
      }
    }
    return null;
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // GRAPH CANVAS POINTER & TOUCH HANDLERS
  // ═══════════════════════════════════════════════════════════════════════════
  function updateLegacyLocationHud(node) {
    if (!hasDocument) return;
    const hud = document.getElementById('graph-location-hud');
    if (!hud) return;
    if (!node || selectedNodeId) {
      hud.classList.add('hidden');
      return;
    }
    hud.classList.remove('hidden');
    const dot = document.getElementById('hud-category-dot');
    const catName = document.getElementById('hud-category-name');
    const subEl = document.getElementById('hud-sub-branch');
    const titleEl = document.getElementById('hud-node-title');
    const connEl = document.getElementById('hud-connections-count');
    const hintEl = document.getElementById('hud-action-hint');

    if (dot) dot.style.background = getNodeColor(node);
    if (catName) catName.textContent = (palette.categories[node.category]?.name || node.category || 'NOTE').toUpperCase();
    if (subEl) subEl.textContent = node.subBranch || 'Vault';
    if (titleEl) titleEl.textContent = node.title;
    if (connEl) connEl.textContent = `${node.degree || 0} connection${node.degree === 1 ? '' : 's'}`;
    if (hintEl) hintEl.textContent = 'Click to inspect · Double-click to open';
  }

  function openNodePrimaryAction(node) {
    if (!node) return;
    const bridge = getBridge();
    if (node.kind === 'note') {
      if (bridge && typeof bridge.openNoteAndClose === 'function') {
        bridge.openNoteAndClose(node.id);
      } else if (hasWindow && typeof window.openNote === 'function') {
        window.openNote(node.id);
        if (typeof window.closeGraphView === 'function') window.closeGraphView();
      }
      if (bridge && typeof bridge.toast === 'function') {
        bridge.toast(`Opened "${node.title}"`, 'success');
      }
    } else if (node.kind === 'entity') {
      if (bridge && typeof bridge.openEntityDetail === 'function') {
        bridge.openEntityDetail(node);
      }
    } else if (node.kind === 'hub') {
      const next = options.isolatedGroup === node.category ? null : node.category;
      setOptions({ isolatedGroup: next });
      fitToView();
    } else if (node.kind === 'tag') {
      setSearch('#' + node.tagName);
      openDrawer(true);
    }
  }

  function handleGraphPointerDown(clientX, clientY, isTouch = false) {
    const { worldX, worldY, mouseX, mouseY } = getWorldPoint(clientX, clientY);
    const hit = findNodeAtWorld(worldX, worldY, isTouch);
    pointerDownPos = { x: mouseX, y: mouseY };
    didDrag = false;

    if (hit) {
      isDraggingNode = true;
      draggedNode = hit;
      reheat(0.42);
    } else {
      isPanning = true;
      panStart = { x: mouseX - camera.x, y: mouseY - camera.y };
      panLast = { x: mouseX, y: mouseY };
      panInertia = { x: 0, y: 0 };
      lastPanTime = safeNow();
    }
  }

  function handleGraphPointerMove(clientX, clientY, isTouch = false) {
    if (!isGraphOpen) return;
    const { worldX, worldY, mouseX, mouseY } = getWorldPoint(clientX, clientY);

    if (pointerDownPos) {
      const moved = Math.hypot(mouseX - pointerDownPos.x, mouseY - pointerDownPos.y);
      if (moved > (isTouch ? 8 : 5)) didDrag = true;
    }

    if (isDraggingNode && draggedNode) {
      draggedNode.x = worldX;
      draggedNode.y = worldY;
      draggedNode.vx = 0;
      draggedNode.vy = 0;
      if (draggedNode.isHub) {
        draggedNode.targetX = worldX;
        draggedNode.targetY = worldY;
      }
      return;
    }

    if (isPanning) {
      const nx = mouseX - panStart.x;
      const ny = mouseY - panStart.y;
      panInertia = {
        x: clamp(mouseX - panLast.x, -26, 26),
        y: clamp(mouseY - panLast.y, -26, 26),
      };
      panLast = { x: mouseX, y: mouseY };
      lastPanTime = safeNow();
      camera.x = nx;
      camera.y = ny;
      targetCamera.x = nx;
      targetCamera.y = ny;
      return;
    }

    if (!isTouch) {
      const hit = findNodeAtWorld(worldX, worldY, false);
      const nextId = hit ? hit.id : null;
      if (nextId !== hoveredNodeId) {
        hoveredNodeId = nextId;
        const canvas = hasDocument ? document.getElementById('graph-canvas') : null;
        if (canvas && canvas.style) canvas.style.cursor = hit ? 'pointer' : 'grab';
        updateLegacyLocationHud(hit);
      }
    }
  }

  function handleGraphPointerUp() {
    if (!isGraphOpen) return;

    if (isPanning) {
      if (safeNow() - lastPanTime > 70) panInertia = { x: 0, y: 0 };
      if (!didDrag) {
        // Clicked empty canvas -> clear selection & inspector
        clearFocus();
      }
    }

    if (draggedNode && !didDrag) {
      const now = safeNow();
      const isDoubleClick = (lastClickNodeId === draggedNode.id && (now - lastClickTime) < 340);
      lastClickTime = now;
      lastClickNodeId = draggedNode.id;

      if (isDoubleClick) {
        openNodePrimaryAction(draggedNode);
      } else {
        focusNode(draggedNode.id, { openInspector: true, center: false });
      }
    }

    isDraggingNode = false;
    draggedNode = null;
    isPanning = false;
    pointerDownPos = null;
    didDrag = false;
  }

  function bindGraphCanvasEvents() {
    if (domBound || !hasDocument) return;
    const canvas = document.getElementById('graph-canvas');
    if (!canvas || typeof canvas.addEventListener !== 'function') return;
    domBound = true;

    canvas.addEventListener('mousedown', (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      handleGraphPointerDown(e.clientX, e.clientY, false);
    });

    if (hasWindow && typeof window.addEventListener === 'function') {
      window.addEventListener('mousemove', (e) => {
        if (!isGraphOpen) return;
        handleGraphPointerMove(e.clientX, e.clientY, false);
      });
      window.addEventListener('mouseup', () => {
        if (!isGraphOpen) return;
        handleGraphPointerUp();
      });
      window.addEventListener('resize', () => {
        if (isGraphOpen) {
          ensureCanvasHiDPI(canvas);
          renderGalaxy();
        }
      });
      window.addEventListener('lordspey:themechange', () => {
        palette = getThemePalette();
        if (isGraphOpen) renderGalaxy();
        if (codexNodes.length > 0) drawCodexWeb();
      });
      window.addEventListener('lordspey:notesaved', () => {
        if (isGraphOpen) refresh();
      });
    }

    canvas.addEventListener('wheel', (e) => {
      if (!isGraphOpen) return;
      if (typeof e.preventDefault === 'function') e.preventDefault();
      const rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : { left: 0, top: 0 };
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const factor = e.deltaY < 0 ? 1.14 : 0.88;
      zoomByFactor(factor, mx, my);
    }, { passive: false });

    canvas.addEventListener('touchstart', (e) => {
      if (!isGraphOpen || !e.touches) return;
      if (e.touches.length === 1) {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        handleGraphPointerDown(e.touches[0].clientX, e.touches[0].clientY, true);
      } else if (e.touches.length === 2) {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        isDraggingNode = false;
        draggedNode = null;
        isPanning = false;
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        pinchStartDist = Math.hypot(dx, dy);
        pinchStartZoom = camera.zoom;
        const rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : { left: 0, top: 0 };
        pinchLastMid = {
          x: ((e.touches[0].clientX + e.touches[1].clientX) / 2) - rect.left,
          y: ((e.touches[0].clientY + e.touches[1].clientY) / 2) - rect.top,
        };
      }
    }, { passive: false });

    canvas.addEventListener('touchmove', (e) => {
      if (!isGraphOpen || !e.touches) return;
      if (e.touches.length === 1) {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        handleGraphPointerMove(e.touches[0].clientX, e.touches[0].clientY, true);
      } else if (e.touches.length === 2 && pinchStartDist > 0) {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const curDist = Math.hypot(dx, dy);
        const newZoom = clamp(pinchStartZoom * (curDist / pinchStartDist), 0.18, 4.0);
        const rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : { left: 0, top: 0 };
        const midX = ((e.touches[0].clientX + e.touches[1].clientX) / 2) - rect.left;
        const midY = ((e.touches[0].clientY + e.touches[1].clientY) / 2) - rect.top;

        if (pinchLastMid) {
          camera.x += (midX - pinchLastMid.x);
          camera.y += (midY - pinchLastMid.y);
        }
        const zRatio = newZoom / (camera.zoom || 1);
        camera.x = midX - (midX - camera.x) * zRatio;
        camera.y = midY - (midY - camera.y) * zRatio;
        camera.zoom = newZoom;
        targetCamera = { ...camera };
        pinchLastMid = { x: midX, y: midY };
      }
    }, { passive: false });

    canvas.addEventListener('touchend', (e) => {
      if (!isGraphOpen) return;
      if (!e.touches || e.touches.length === 0) {
        pinchStartDist = 0;
        pinchLastMid = null;
        handleGraphPointerUp();
      }
    });

    // Responsive HiDPI ResizeObserver on #graph-wrapper
    if (typeof ResizeObserver !== 'undefined' && canvas.parentElement) {
      try {
        graphResizeObserver = new ResizeObserver(() => {
          if (!isGraphOpen) return;
          const sz = ensureCanvasHiDPI(canvas);
          if (Math.abs(sz.w - lastGraphSize.w) > 20 || Math.abs(sz.h - lastGraphSize.h) > 20) {
            lastGraphSize = { w: sz.w, h: sz.h };
            fitToView();
          }
          renderGalaxy();
        });
        graphResizeObserver.observe(canvas.parentElement);
      } catch (_) {}
    }

    // Observe theme attribute mutations so Dark/Light/Sepia updates instantaneously even without custom event
    if (typeof MutationObserver !== 'undefined' && document.documentElement) {
      try {
        const mo = new MutationObserver(() => {
          palette = getThemePalette();
          if (isGraphOpen) renderGalaxy();
          if (codexNodes.length > 0) drawCodexWeb();
        });
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-base-theme', 'data-accent'] });
        if (document.body) {
          mo.observe(document.body, { attributes: true, attributeFilter: ['data-theme', 'data-base-theme', 'data-accent'] });
        }
      } catch (_) {}
    }
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // FLOATING OBSIDIAN UI INJECTION (Zero-Clutter Controls & Inspector Card)
  // ═══════════════════════════════════════════════════════════════════════════
  function injectGraphUI() {
    if (uiInjected || !hasDocument || typeof document.createElement !== 'function') return;
    const wrapper = document.getElementById('graph-wrapper');
    if (!wrapper || typeof wrapper.appendChild !== 'function') return;
    uiInjected = true;

    // 1. Top-Left Local vs Global Segmented Bar
    const topLeft = document.createElement('div');
    topLeft.id = 'og-top-left-bar';
    topLeft.className = 'og-top-left-bar';
    topLeft.innerHTML = `
      <div class="og-segmented" role="tablist" aria-label="Graph scope">
        <button type="button" id="og-btn-global" class="og-seg-btn ${options.mode === 'global' ? 'active' : ''}" data-mode="global" role="tab" aria-selected="${options.mode === 'global'}">Global</button>
        <button type="button" id="og-btn-local" class="og-seg-btn ${options.mode === 'local' ? 'active' : ''}" data-mode="local" role="tab" aria-selected="${options.mode === 'local'}">Local</button>
      </div>
      <div id="og-depth-group" class="og-segmented og-depth-group ${options.mode === 'local' ? '' : 'hidden'}" role="group" aria-label="Local graph depth">
        <button type="button" class="og-seg-btn ${options.localDepth === 1 ? 'active' : ''}" data-local-depth="1">1-hop</button>
        <button type="button" class="og-seg-btn ${options.localDepth === 2 ? 'active' : ''}" data-local-depth="2">2-hop</button>
      </div>
      <div id="og-local-badge" class="og-local-badge ${options.mode === 'local' ? '' : 'hidden'}">
        <span class="og-local-badge-dot"></span>
        <span id="og-local-badge-text" class="og-local-badge-text">Local Graph</span>
      </div>
    `;
    wrapper.appendChild(topLeft);

    // 2. Top-Right Collapsible Display & Forces Anchor + Drawer (Collapsed by default!)
    const anchor = document.createElement('div');
    anchor.id = 'og-controls-anchor';
    anchor.className = 'og-controls-anchor';
    anchor.innerHTML = `
      <button type="button" id="og-controls-toggle" class="og-controls-toggle" aria-expanded="false" aria-controls="og-drawer" title="Display & Forces Settings">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>
        <span class="og-controls-toggle-label">Display &amp; Forces</span>
        <span class="og-active-dot" aria-hidden="true"></span>
      </button>
      <div id="og-drawer" class="og-drawer hidden" role="region" aria-label="Graph Display and Physics Settings">
        <div class="og-drawer-handle" aria-hidden="true"></div>
        <div class="og-drawer-header">
          <span class="og-drawer-title">Graph Settings</span>
          <button type="button" id="og-drawer-close" class="og-drawer-close" aria-label="Close graph settings">✕</button>
        </div>

        <div class="og-search-wrap">
          <span class="og-search-icon" aria-hidden="true">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          </span>
          <input type="text" id="og-search-input" class="og-search-input" placeholder="Search notes, #tags, cat:lore…" autocomplete="off" />
          <span id="og-search-count" class="og-search-count"></span>
          <button type="button" id="og-search-clear" class="og-search-clear hidden" aria-label="Clear search">✕</button>
        </div>

        <!-- Filters Section -->
        <div class="og-section" data-section="filters">
          <button type="button" class="og-section-btn" aria-expanded="true">
            <span>Filters</span>
            <svg class="og-section-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <div class="og-section-body">
            <label class="og-toggle-row">
              <span>Orphan notes</span>
              <span class="og-toggle"><input type="checkbox" data-opt="showOrphans" /><span class="og-toggle-track"></span></span>
            </label>
            <label class="og-toggle-row">
              <span>Category hubs</span>
              <span class="og-toggle"><input type="checkbox" data-opt="showHubs" /><span class="og-toggle-track"></span></span>
            </label>
            <label class="og-toggle-row">
              <span>Custom entities</span>
              <span class="og-toggle"><input type="checkbox" data-opt="showEntities" /><span class="og-toggle-track"></span></span>
            </label>
            <label class="og-toggle-row">
              <span>Tags (#tag)</span>
              <span class="og-toggle"><input type="checkbox" data-opt="showTags" /><span class="og-toggle-track"></span></span>
            </label>
            <label class="og-toggle-row">
              <span>Directional arrows</span>
              <span class="og-toggle"><input type="checkbox" data-opt="showArrows" /><span class="og-toggle-track"></span></span>
            </label>
            <label class="og-toggle-row">
              <span>Node labels</span>
              <span class="og-toggle"><input type="checkbox" data-opt="showLabels" /><span class="og-toggle-track"></span></span>
            </label>
            <div class="og-toggle-row">
              <span>Neighbor highlight</span>
              <div class="og-inline-seg" role="group" aria-label="Hover neighbor hop depth">
                <button type="button" data-neighbor-depth="1">1-hop</button>
                <button type="button" data-neighbor-depth="2">2-hop</button>
              </div>
            </div>
          </div>
        </div>

        <!-- Groups / Color Coding Section -->
        <div class="og-section" data-section="groups">
          <button type="button" class="og-section-btn" aria-expanded="true">
            <span>Groups (1-Click Isolate)</span>
            <svg class="og-section-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <div class="og-section-body">
            <div id="og-groups-list" class="og-groups-list"></div>
          </div>
        </div>

        <!-- Display Section -->
        <div class="og-section collapsed" data-section="display">
          <button type="button" class="og-section-btn" aria-expanded="false">
            <span>Display</span>
            <svg class="og-section-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <div class="og-section-body">
            <div class="og-slider-row">
              <div class="og-slider-label"><span>Node size</span><span class="og-slider-val" data-val-for="nodeSizeScale">1.0×</span></div>
              <input type="range" class="og-slider" data-opt="nodeSizeScale" min="0.65" max="1.6" step="0.05" />
            </div>
            <div class="og-slider-row">
              <div class="og-slider-label"><span>Link thickness</span><span class="og-slider-val" data-val-for="linkThickness">1.0×</span></div>
              <input type="range" class="og-slider" data-opt="linkThickness" min="0.5" max="2.2" step="0.1" />
            </div>
            <div class="og-slider-row">
              <div class="og-slider-label"><span>Text fade threshold</span><span class="og-slider-val" data-val-for="labelFadeZoom">55%</span></div>
              <input type="range" class="og-slider" data-opt="labelFadeZoom" min="0.2" max="1.4" step="0.05" />
            </div>
          </div>
        </div>

        <!-- Forces Section -->
        <div class="og-section collapsed" data-section="forces">
          <button type="button" class="og-section-btn" aria-expanded="false">
            <span>Forces</span>
            <svg class="og-section-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
          <div class="og-section-body">
            <div class="og-slider-row">
              <div class="og-slider-label"><span>Center force</span><span class="og-slider-val" data-val-for="centerForce">0.35</span></div>
              <input type="range" class="og-slider" data-opt="centerForce" min="0.05" max="1.0" step="0.05" />
            </div>
            <div class="og-slider-row">
              <div class="og-slider-label"><span>Repel force</span><span class="og-slider-val" data-val-for="repelForce">0.55</span></div>
              <input type="range" class="og-slider" data-opt="repelForce" min="0.1" max="1.0" step="0.05" />
            </div>
            <div class="og-slider-row">
              <div class="og-slider-label"><span>Link force</span><span class="og-slider-val" data-val-for="linkForce">0.50</span></div>
              <input type="range" class="og-slider" data-opt="linkForce" min="0.1" max="1.0" step="0.05" />
            </div>
            <div class="og-slider-row">
              <div class="og-slider-label"><span>Link distance</span><span class="og-slider-val" data-val-for="linkDistance">165px</span></div>
              <input type="range" class="og-slider" data-opt="linkDistance" min="80" max="320" step="5" />
            </div>
          </div>
        </div>

        <div class="og-drawer-actions">
          <button type="button" id="og-btn-fit" class="og-action-btn">Fit View</button>
          <button type="button" id="og-btn-reheat" class="og-action-btn">Animate</button>
          <button type="button" id="og-btn-reset" class="og-reset-link">Reset defaults</button>
        </div>
      </div>
    `;
    wrapper.appendChild(anchor);

    // 3. Bottom-Right Minimal Zoom Controls
    const zoomPill = document.createElement('div');
    zoomPill.id = 'og-zoom-controls';
    zoomPill.className = 'og-zoom-controls';
    zoomPill.innerHTML = `
      <button type="button" id="og-zoom-out" class="og-zoom-btn" title="Zoom out" aria-label="Zoom out">−</button>
      <span id="og-zoom-readout" class="og-zoom-readout">100%</span>
      <button type="button" id="og-zoom-in" class="og-zoom-btn" title="Zoom in" aria-label="Zoom in">+</button>
      <span class="og-zoom-sep" aria-hidden="true"></span>
      <button type="button" id="og-zoom-fit" class="og-zoom-btn" title="Fit graph to view" aria-label="Fit graph to view">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
      </button>
      <button type="button" id="og-zoom-reheat" class="og-zoom-btn" title="Reheat physics" aria-label="Reheat physics">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
      </button>
    `;
    wrapper.appendChild(zoomPill);

    // 4. Floating Node Inspector Card
    const inspector = document.createElement('div');
    inspector.id = 'og-inspector-card';
    inspector.className = 'og-inspector-card hidden';
    inspector.setAttribute('role', 'region');
    inspector.setAttribute('aria-label', 'Selected Node Inspector');
    inspector.innerHTML = `
      <div class="og-inspector-top">
        <div class="og-inspector-badges">
          <span id="og-ins-dot" class="og-inspector-dot"></span>
          <span id="og-ins-cat" class="og-inspector-cat">CHAPTER</span>
          <span id="og-ins-sub" class="og-inspector-sub">Act 1</span>
        </div>
        <button type="button" id="og-ins-close" class="og-drawer-close" aria-label="Close node inspector">✕</button>
      </div>
      <h4 id="og-ins-title" class="og-inspector-title">Node Title</h4>
      <p id="og-ins-excerpt" class="og-inspector-excerpt"></p>
      <div id="og-ins-metrics" class="og-inspector-metrics"></div>
      <div id="og-ins-neighbors" class="og-inspector-neighbors"></div>
      <div class="og-inspector-actions">
        <button type="button" id="og-ins-open" class="og-action-btn primary">Open Note</button>
        <button type="button" id="og-ins-local" class="og-action-btn">Local Graph</button>
        <button type="button" id="og-ins-center" class="og-action-btn">Center</button>
      </div>
    `;
    wrapper.appendChild(inspector);

    // Cache DOM refs
    uiEls = {
      topLeft,
      btnGlobal: document.getElementById('og-btn-global'),
      btnLocal: document.getElementById('og-btn-local'),
      depthGroup: document.getElementById('og-depth-group'),
      localBadge: document.getElementById('og-local-badge'),
      localBadgeText: document.getElementById('og-local-badge-text'),
      controlsToggle: document.getElementById('og-controls-toggle'),
      drawer: document.getElementById('og-drawer'),
      drawerClose: document.getElementById('og-drawer-close'),
      searchInput: document.getElementById('og-search-input'),
      searchCount: document.getElementById('og-search-count'),
      searchClear: document.getElementById('og-search-clear'),
      groupsList: document.getElementById('og-groups-list'),
      btnFit: document.getElementById('og-btn-fit'),
      btnReheat: document.getElementById('og-btn-reheat'),
      btnReset: document.getElementById('og-btn-reset'),
      zoomIn: document.getElementById('og-zoom-in'),
      zoomOut: document.getElementById('og-zoom-out'),
      zoomFit: document.getElementById('og-zoom-fit'),
      zoomReheat: document.getElementById('og-zoom-reheat'),
      zoomReadout: document.getElementById('og-zoom-readout'),
      inspector,
      insDot: document.getElementById('og-ins-dot'),
      insCat: document.getElementById('og-ins-cat'),
      insSub: document.getElementById('og-ins-sub'),
      insTitle: document.getElementById('og-ins-title'),
      insExcerpt: document.getElementById('og-ins-excerpt'),
      insMetrics: document.getElementById('og-ins-metrics'),
      insNeighbors: document.getElementById('og-ins-neighbors'),
      insClose: document.getElementById('og-ins-close'),
      insOpen: document.getElementById('og-ins-open'),
      insLocal: document.getElementById('og-ins-local'),
      insCenter: document.getElementById('og-ins-center'),
    };

    wireGraphUIEvents();
    syncUIControlsFromOptions();
    updateDrawerStatsAndGroups();
  }

  function openDrawer(forceState) {
    isDrawerOpen = forceState !== undefined ? Boolean(forceState) : !isDrawerOpen;
    if (uiEls.drawer) uiEls.drawer.classList.toggle('hidden', !isDrawerOpen);
    if (uiEls.controlsToggle && typeof uiEls.controlsToggle.setAttribute === 'function') {
      uiEls.controlsToggle.setAttribute('aria-expanded', String(isDrawerOpen));
    }
  }

  function wireGraphUIEvents() {
    if (uiEls.btnGlobal) uiEls.btnGlobal.addEventListener('click', () => setMode('global'));
    if (uiEls.btnLocal) uiEls.btnLocal.addEventListener('click', () => setMode('local'));

    if (uiEls.depthGroup && typeof uiEls.depthGroup.querySelectorAll === 'function') {
      uiEls.depthGroup.querySelectorAll('[data-local-depth]').forEach(btn => {
        btn.addEventListener('click', () => setLocalDepth(Number(btn.getAttribute('data-local-depth')) || 1));
      });
    }

    if (uiEls.controlsToggle) uiEls.controlsToggle.addEventListener('click', () => openDrawer());
    if (uiEls.drawerClose) uiEls.drawerClose.addEventListener('click', () => openDrawer(false));

    if (uiEls.drawer && typeof uiEls.drawer.querySelectorAll === 'function') {
      // Accordion sections
      uiEls.drawer.querySelectorAll('.og-section-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const sec = btn.parentElement;
          if (!sec) return;
          const nowCollapsed = sec.classList.toggle('collapsed');
          if (typeof btn.setAttribute === 'function') {
            btn.setAttribute('aria-expanded', String(!nowCollapsed));
          }
        });
      });

      // Checkbox toggles
      uiEls.drawer.querySelectorAll('input[type="checkbox"][data-opt]').forEach(inp => {
        inp.addEventListener('change', () => {
          const key = inp.getAttribute('data-opt');
          if (key) setOptions({ [key]: Boolean(inp.checked) });
        });
      });

      // Range sliders
      uiEls.drawer.querySelectorAll('input[type="range"][data-opt]').forEach(inp => {
        inp.addEventListener('input', () => {
          const key = inp.getAttribute('data-opt');
          if (key) setOptions({ [key]: Number(inp.value) });
        });
      });

      // Neighbor highlight hop depth
      uiEls.drawer.querySelectorAll('[data-neighbor-depth]').forEach(btn => {
        btn.addEventListener('click', () => {
          const d = Number(btn.getAttribute('data-neighbor-depth')) || 1;
          setOptions({ neighborDepth: d });
        });
      });
    }

    if (uiEls.searchInput) {
      uiEls.searchInput.addEventListener('input', () => setSearch(uiEls.searchInput.value));
      uiEls.searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && matchedNodeIds.size > 0) {
          const firstId = Array.from(matchedNodeIds)[0];
          focusNode(firstId, { openInspector: true, center: true });
        } else if (e.key === 'Escape') {
          if (uiEls.searchInput.value) {
            setSearch('');
          } else {
            openDrawer(false);
          }
        }
      });
    }

    if (uiEls.searchClear) {
      uiEls.searchClear.addEventListener('click', () => {
        setSearch('');
        if (uiEls.searchInput && typeof uiEls.searchInput.focus === 'function') uiEls.searchInput.focus();
      });
    }

    if (uiEls.btnFit) uiEls.btnFit.addEventListener('click', () => fitToView());
    if (uiEls.btnReheat) uiEls.btnReheat.addEventListener('click', () => reheat(1.0));
    if (uiEls.btnReset) {
      uiEls.btnReset.addEventListener('click', () => {
        setOptions({ ...DEFAULT_OPTIONS });
        reheat(0.85);
        setTimeout(() => fitToView(), 120);
      });
    }

    if (uiEls.zoomIn) uiEls.zoomIn.addEventListener('click', () => zoomByFactor(1.24));
    if (uiEls.zoomOut) uiEls.zoomOut.addEventListener('click', () => zoomByFactor(0.80));
    if (uiEls.zoomFit) uiEls.zoomFit.addEventListener('click', () => fitToView());
    if (uiEls.zoomReheat) uiEls.zoomReheat.addEventListener('click', () => reheat(0.95));

    if (uiEls.insClose) uiEls.insClose.addEventListener('click', () => clearFocus());
    if (uiEls.insOpen) {
      uiEls.insOpen.addEventListener('click', () => {
        const n = selectedNodeId ? nodeById.get(selectedNodeId) : null;
        if (n) openNodePrimaryAction(n);
      });
    }
    if (uiEls.insLocal) {
      uiEls.insLocal.addEventListener('click', () => {
        if (!selectedNodeId) return;
        localAnchorId = selectedNodeId;
        if (options.mode === 'local') {
          setMode('global');
        } else {
          setMode('local');
        }
      });
    }
    if (uiEls.insCenter) {
      uiEls.insCenter.addEventListener('click', () => {
        const n = selectedNodeId ? nodeById.get(selectedNodeId) : null;
        if (n) centerOnNode(n, 1.3);
      });
    }
  }

  function syncUIControlsFromOptions() {
    if (!uiInjected) return;
    if (uiEls.btnGlobal) {
      uiEls.btnGlobal.classList.toggle('active', options.mode === 'global');
      if (uiEls.btnGlobal.setAttribute) uiEls.btnGlobal.setAttribute('aria-selected', String(options.mode === 'global'));
    }
    if (uiEls.btnLocal) {
      uiEls.btnLocal.classList.toggle('active', options.mode === 'local');
      if (uiEls.btnLocal.setAttribute) uiEls.btnLocal.setAttribute('aria-selected', String(options.mode === 'local'));
    }
    if (uiEls.depthGroup) {
      uiEls.depthGroup.classList.toggle('hidden', options.mode !== 'local');
      if (uiEls.depthGroup.querySelectorAll) {
        uiEls.depthGroup.querySelectorAll('[data-local-depth]').forEach(btn => {
          btn.classList.toggle('active', Number(btn.getAttribute('data-local-depth')) === options.localDepth);
        });
      }
    }
    if (uiEls.searchInput && uiEls.searchInput.value !== options.searchQuery) {
      uiEls.searchInput.value = options.searchQuery;
    }

    if (uiEls.drawer && uiEls.drawer.querySelectorAll) {
      uiEls.drawer.querySelectorAll('input[type="checkbox"][data-opt]').forEach(inp => {
        const key = inp.getAttribute('data-opt');
        if (key in options) inp.checked = Boolean(options[key]);
      });
      uiEls.drawer.querySelectorAll('input[type="range"][data-opt]').forEach(inp => {
        const key = inp.getAttribute('data-opt');
        if (key in options) inp.value = String(options[key]);
      });
      uiEls.drawer.querySelectorAll('[data-neighbor-depth]').forEach(btn => {
        btn.classList.toggle('active', Number(btn.getAttribute('data-neighbor-depth')) === options.neighborDepth);
      });

      const formatVal = (k, v) => {
        if (k === 'nodeSizeScale' || k === 'linkThickness') return `${Number(v).toFixed(1)}×`;
        if (k === 'labelFadeZoom') return `${Math.round(Number(v) * 100)}%`;
        if (k === 'linkDistance') return `${Math.round(Number(v))}px`;
        return Number(v).toFixed(2);
      };
      uiEls.drawer.querySelectorAll('[data-val-for]').forEach(el => {
        const k = el.getAttribute('data-val-for');
        if (k in options) el.textContent = formatVal(k, options[k]);
      });
    }

    const hasCustomFilters = Boolean(
      options.searchQuery ||
      options.isolatedGroup ||
      !options.showOrphans ||
      !options.showHubs ||
      !options.showEntities ||
      options.showTags
    );
    if (uiEls.controlsToggle) {
      uiEls.controlsToggle.classList.toggle('has-active-filters', hasCustomFilters);
    }
    updateSearchAndModeBadges();
  }

  function updateSearchAndModeBadges() {
    if (!uiInjected) return;
    const hasQ = Boolean(String(options.searchQuery || '').trim());
    if (uiEls.searchClear) uiEls.searchClear.classList.toggle('hidden', !hasQ);
    if (uiEls.searchCount) {
      uiEls.searchCount.textContent = hasQ ? `${matchedNodeIds.size}` : '';
    }
    if (uiEls.localBadge && uiEls.localBadgeText) {
      const showLocal = options.mode === 'local';
      uiEls.localBadge.classList.toggle('hidden', !showLocal);
      if (showLocal) {
        const anchor = localAnchorId ? nodeById.get(localAnchorId) : null;
        uiEls.localBadgeText.textContent = anchor ? anchor.title : 'Local Graph';
      }
    }
    if (uiEls.insLocal) {
      uiEls.insLocal.textContent = (options.mode === 'local' && localAnchorId === selectedNodeId) ? 'Global Graph' : 'Local Graph';
    }
  }

  function updateDrawerStatsAndGroups() {
    if (!uiInjected || !uiEls.groupsList) return;
    const counts = {
      chapter: 0, lore: 0, world: 0, draft: 0, entity: 0, tag: 0,
    };
    for (const n of allNodes) {
      if (n.kind === 'note' && counts[n.category] !== undefined) counts[n.category]++;
      else if (n.kind === 'entity') counts.entity++;
      else if (n.kind === 'tag') counts.tag++;
    }

    const groups = [
      { key: 'chapter', label: 'Chapters', color: palette.categories.chapter.color, count: counts.chapter },
      { key: 'lore',    label: 'Lore',     color: palette.categories.lore.color, count: counts.lore },
      { key: 'world',   label: 'World Building', color: palette.categories.world.color, count: counts.world },
      { key: 'draft',   label: 'Drafts',   color: palette.categories.draft.color, count: counts.draft },
      { key: 'entity',  label: 'Custom Entities', color: palette.categories.entity.color, count: counts.entity, shape: 'diamond' },
      { key: 'tag',     label: 'Tags (#tag)', color: palette.categories.tag.color, count: counts.tag, shape: 'diamond' },
    ];

    uiEls.groupsList.innerHTML = '';
    for (const g of groups) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `og-group-row${options.isolatedGroup === g.key ? ' active' : ''}`;
      btn.innerHTML = `
        <span class="og-group-left">
          <span class="og-group-swatch${g.shape === 'diamond' ? ' shape-diamond' : ''}" style="background:${g.color}"></span>
          <span>${g.label}</span>
        </span>
        <span class="og-group-count">${g.count}</span>
      `;
      btn.addEventListener('click', () => {
        const next = options.isolatedGroup === g.key ? null : g.key;
        const patch = { isolatedGroup: next };
        if (next === 'tag' && !options.showTags) patch.showTags = true;
        if (next === 'entity' && !options.showEntities) patch.showEntities = true;
        setOptions(patch);
        fitToView();
      });
      uiEls.groupsList.appendChild(btn);
    }
  }

  function renderInspectorCard(node) {
    if (!hasDocument) return;
    const modal = document.getElementById('graph-modal');
    if (!uiInjected || !uiEls.inspector) return;

    if (!node) {
      uiEls.inspector.classList.add('hidden');
      if (modal) modal.classList.remove('og-inspector-open');
      return;
    }

    if (modal) modal.classList.add('og-inspector-open');
    uiEls.inspector.classList.remove('hidden');

    const color = getNodeColor(node);
    const catName = (palette.categories[node.category]?.name || node.category || 'Note').toUpperCase();

    if (uiEls.insDot) uiEls.insDot.style.background = color;
    if (uiEls.insCat) uiEls.insCat.textContent = catName;
    if (uiEls.insSub) uiEls.insSub.textContent = node.subBranch || 'Vault';
    if (uiEls.insTitle) uiEls.insTitle.textContent = node.title;
    if (uiEls.insExcerpt) uiEls.insExcerpt.textContent = node.excerpt || '';

    if (uiEls.insMetrics) {
      if (node.kind === 'note') {
        uiEls.insMetrics.innerHTML = `
          <span><strong>${node.outLinks.size}</strong> outgoing</span>
          <span>·</span>
          <span><strong>${node.inLinks.size}</strong> backlinks</span>
          <span>·</span>
          <span><strong>${node.wordCount}</strong> words</span>
        `;
      } else if (node.kind === 'hub') {
        uiEls.insMetrics.innerHTML = `<span><strong>${node.nodeCount || 0}</strong> notes in category</span>`;
      } else {
        uiEls.insMetrics.innerHTML = `<span><strong>${node.degree || 0}</strong> connections</span>`;
      }
    }

    // Neighbor Quick-Jump Chips
    if (uiEls.insNeighbors) {
      uiEls.insNeighbors.innerHTML = '';
      const bfs = computeNeighborhood(node.id, 1, visibleEdges);
      const neighborNodes = Array.from(bfs.nodeIds)
        .filter(id => id !== node.id)
        .map(id => nodeById.get(id))
        .filter(Boolean)
        .slice(0, 5);

      for (const nb of neighborNodes) {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'og-neighbor-chip';
        chip.textContent = nb.title;
        chip.title = `Focus "${nb.title}"`;
        chip.addEventListener('click', () => {
          focusNode(nb.id, { openInspector: true, center: true });
        });
        uiEls.insNeighbors.appendChild(chip);
      }
    }

    if (uiEls.insOpen) {
      uiEls.insOpen.textContent = node.kind === 'note' ? 'Open Note'
        : node.kind === 'entity' ? 'Entity Details'
        : node.kind === 'hub' ? (options.isolatedGroup === node.category ? 'Show All' : 'Isolate')
        : 'Filter Tag';
    }
    updateSearchAndModeBadges();
    updateLegacyLocationHud(null);
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // ANIMATION LOOP & LIFECYCLE
  // ═══════════════════════════════════════════════════════════════════════════
  function startLoop() {
    if (rafId) safeCancelRaf(rafId);
    function tick() {
      if (!isGraphOpen) {
        rafId = null;
        return;
      }
      stepPhysics();
      renderGalaxy();
      rafId = safeRaf(tick);
    }
    rafId = safeRaf(tick);
  }

  function onGraphOpen() {
    isGraphOpen = true;
    palette = getThemePalette();
    injectGraphUI();
    bindGraphCanvasEvents();
    const canvas = hasDocument ? document.getElementById('graph-canvas') : null;
    if (canvas) ensureCanvasHiDPI(canvas);

    const bridge = getBridge();
    const st = (bridge && typeof bridge.getGraphState === 'function') ? bridge.getGraphState() : null;
    buildCompleteGraphData(st ? st.nodes : null, st ? st.edges : null);
    reheat(0.88);
    // Run a few silent warmup physics ticks so initial layout lands crisp and balanced
    for (let i = 0; i < 24; i++) stepPhysics();
    fitToView();
    camera = { ...targetCamera };
    needsAutoFit = false;
    startLoop();
  }

  function onGraphClose() {
    isGraphOpen = false;
    if (rafId) {
      safeCancelRaf(rafId);
      rafId = null;
    }
    hoveredNodeId = null;
    isDraggingNode = false;
    draggedNode = null;
    isPanning = false;
    openDrawer(false);
    clearFocus();
  }

  let lastBridgeFilter = 'all';

  function onDataBuilt(rawNodes, rawEdges) {
    const bridge = getBridge();
    const st = (bridge && typeof bridge.getGraphState === 'function') ? bridge.getGraphState() : null;
    const curFilter = (st && st.filter) || 'all';
    if (curFilter !== lastBridgeFilter) {
      lastBridgeFilter = curFilter;
      if (options.isolatedGroup) {
        options.isolatedGroup = null;
        saveOptions(options);
      }
    }
    buildCompleteGraphData(rawNodes, rawEdges);
    reheat(0.75);
    if (isGraphOpen) {
      for (let i = 0; i < 16; i++) stepPhysics();
      fitToView();
      camera = { ...targetCamera };
      renderGalaxy();
    }
  }

  function handleEscape() {
    if (isDrawerOpen) {
      openDrawer(false);
      return true;
    }
    if (selectedNodeId) {
      clearFocus();
      return true;
    }
    if (options.searchQuery) {
      setSearch('');
      return true;
    }
    return false;
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // CHARACTER CODEX RELATIONSHIP WEB UPGRADE (#codex-web-canvas)
  // ═══════════════════════════════════════════════════════════════════════════
  const ARCHETYPE_COLORS = {
    protagonist: '#ef4444',
    antagonist:  '#a855f7',
    mentor:      '#f59e0b',
    ally:        '#10b981',
    rival:       '#f43f5e',
    deity:       '#38bdf8',
    sovereign:   '#ec4899',
    wanderer:    '#6366f1',
  };

  function preloadPortrait(char) {
    if (!char || !char.image || typeof Image === 'undefined') return null;
    const cached = codexImageCache.get(char.image);
    if (cached) return cached.complete && cached.naturalWidth > 0 ? cached : null;
    try {
      const img = new Image();
      img.onload = () => drawCodexWeb();
      img.src = char.image;
      codexImageCache.set(char.image, img);
      return img.complete && img.naturalWidth > 0 ? img : null;
    } catch (_) {
      return null;
    }
  }

  function injectCodexControls() {
    if (codexControlsInjected || !hasDocument || typeof document.createElement !== 'function') return;
    const wrap = document.getElementById('codex-web-canvas-wrap');
    if (!wrap || typeof wrap.appendChild !== 'function') return;
    codexControlsInjected = true;

    const bar = document.createElement('div');
    bar.id = 'codex-web-controls';
    bar.className = 'codex-web-controls';
    bar.innerHTML = `
      <button type="button" id="codex-zoom-out" class="og-zoom-btn" title="Zoom out" aria-label="Zoom out">−</button>
      <button type="button" id="codex-zoom-in" class="og-zoom-btn" title="Zoom in" aria-label="Zoom in">+</button>
      <span class="og-zoom-sep" aria-hidden="true"></span>
      <button type="button" id="codex-zoom-fit" class="og-zoom-btn" title="Fit relationship web" aria-label="Fit relationship web">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
      </button>
      <button type="button" id="codex-layout-reset" class="og-zoom-btn" title="Reset character positions" aria-label="Reset character positions">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
      </button>
    `;
    wrap.appendChild(bar);

    const zIn = document.getElementById('codex-zoom-in');
    const zOut = document.getElementById('codex-zoom-out');
    const zFit = document.getElementById('codex-zoom-fit');
    const zReset = document.getElementById('codex-layout-reset');

    const zoomCodex = (factor) => {
      const canvas = document.getElementById('codex-web-canvas');
      const { w, h } = getCanvasLogicalSize(canvas);
      const nz = clamp(codexCamera.zoom * factor, 0.3, 3.2);
      const r = nz / (codexCamera.zoom || 1);
      codexCamera.x = (w / 2) - ((w / 2) - codexCamera.x) * r;
      codexCamera.y = (h / 2) - ((h / 2) - codexCamera.y) * r;
      codexCamera.zoom = nz;
      codexTargetCamera = { ...codexCamera };
      drawCodexWeb();
    };

    if (zIn) zIn.addEventListener('click', () => zoomCodex(1.22));
    if (zOut) zOut.addEventListener('click', () => zoomCodex(0.82));
    if (zFit) zFit.addEventListener('click', () => { fitCodexToView(); drawCodexWeb(); });
    if (zReset) {
      zReset.addEventListener('click', () => {
        codexPositions.clear();
        codexNeedsFit = true;
        renderCodexWeb(codexChars, codexRels);
      });
    }

    // Upgrade codex legend cleanly to include Mentor & Romantic
    const legend = document.querySelector('#codex-web-view .codex-web-legend');
    if (legend) {
      legend.innerHTML = `
        <span class="legend-item"><span class="legend-dot dot-allied"></span> Ally</span>
        <span class="legend-item"><span class="legend-dot dot-mentor"></span> Mentor</span>
        <span class="legend-item"><span class="legend-dot dot-rival"></span> Rival</span>
        <span class="legend-item"><span class="legend-dot dot-kin"></span> Kin</span>
        <span class="legend-item"><span class="legend-dot dot-romantic"></span> Romantic</span>
      `;
    }
  }

  function getCodexWorldPoint(clientX, clientY) {
    const canvas = hasDocument ? document.getElementById('codex-web-canvas') : null;
    const rect = (canvas && typeof canvas.getBoundingClientRect === 'function')
      ? canvas.getBoundingClientRect()
      : { left: 0, top: 0, width: 1000, height: 700 };
    const cx = clientX - rect.left;
    const cy = clientY - rect.top;
    return {
      canvasX: cx,
      canvasY: cy,
      worldX: (cx - codexCamera.x) / (codexCamera.zoom || 1),
      worldY: (cy - codexCamera.y) / (codexCamera.zoom || 1),
    };
  }

  function findCodexNodeAt(worldX, worldY, isTouch = false) {
    const pad = (isTouch ? 16 : 6) / (codexCamera.zoom || 1);
    for (let i = codexNodes.length - 1; i >= 0; i--) {
      const n = codexNodes[i];
      if (Math.hypot(n.x - worldX, n.y - worldY) <= n.r + pad) return n;
    }
    return null;
  }

  function fitCodexToView() {
    const canvas = hasDocument ? document.getElementById('codex-web-canvas') : null;
    const { w, h } = getCanvasLogicalSize(canvas);
    if (!codexNodes || codexNodes.length === 0) {
      codexCamera = { x: 0, y: 0, zoom: 1 };
      codexTargetCamera = { ...codexCamera };
      return codexCamera;
    }
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const n of codexNodes) {
      const padR = n.r + 56;
      if (n.x - padR < minX) minX = n.x - padR;
      if (n.x + padR > maxX) maxX = n.x + padR;
      if (n.y - padR < minY) minY = n.y - padR;
      if (n.y + padR + 20 > maxY) maxY = n.y + padR + 20;
    }
    const isMobile = w <= 768;
    const padX = isMobile ? 24 : 56;
    const padTop = isMobile ? 28 : 44;
    const padBottom = isMobile ? 66 : 68;
    const spanW = Math.max(200, maxX - minX);
    const spanH = Math.max(200, maxY - minY);
    const availW = Math.max(140, w - padX * 2);
    const availH = Math.max(140, h - padTop - padBottom);
    const zoom = clamp(Math.min(availW / spanW, availH / spanH), 0.38, 1.32);
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;
    codexCamera = {
      x: padX + availW / 2 - midX * zoom,
      y: padTop + availH / 2 - midY * zoom,
      zoom,
    };
    codexTargetCamera = { ...codexCamera };
    return { ...codexCamera };
  }

  function bindCodexCanvasEvents() {
    if (codexBound || !hasDocument) return;
    const canvas = document.getElementById('codex-web-canvas');
    if (!canvas || typeof canvas.addEventListener !== 'function') return;
    codexBound = true;

    const handleDown = (clientX, clientY, isTouch) => {
      const { worldX, worldY } = getCodexWorldPoint(clientX, clientY);
      codexDragStart = { x: clientX, y: clientY };
      codexDidDrag = false;
      const hit = findCodexNodeAt(worldX, worldY, isTouch);
      if (hit) {
        codexDraggedNode = hit;
      } else {
        codexIsPanning = true;
        codexPanStart = { x: clientX - codexCamera.x, y: clientY - codexCamera.y };
      }
    };

    const handleMove = (clientX, clientY, isTouch) => {
      const webView = document.getElementById('codex-web-view');
      if (webView && webView.classList && webView.classList.contains('hidden')) return;

      if (codexDragStart) {
        if (Math.hypot(clientX - codexDragStart.x, clientY - codexDragStart.y) > (isTouch ? 7 : 5)) {
          codexDidDrag = true;
        }
      }
      if (codexDraggedNode) {
        const { worldX, worldY } = getCodexWorldPoint(clientX, clientY);
        codexDraggedNode.x = worldX;
        codexDraggedNode.y = worldY;
        codexPositions.set(codexDraggedNode.char.id, { x: worldX, y: worldY });
        drawCodexWeb();
        return;
      }
      if (codexIsPanning) {
        codexCamera.x = clientX - codexPanStart.x;
        codexCamera.y = clientY - codexPanStart.y;
        codexTargetCamera = { ...codexCamera };
        drawCodexWeb();
        return;
      }
      if (!isTouch) {
        const { worldX, worldY } = getCodexWorldPoint(clientX, clientY);
        const hit = findCodexNodeAt(worldX, worldY, false);
        const nextId = hit ? hit.char.id : null;
        if (nextId !== codexHoveredId) {
          codexHoveredId = nextId;
          if (canvas.style) canvas.style.cursor = hit ? 'pointer' : 'grab';
          drawCodexWeb();
        }
      }
    };

    const handleUp = () => {
      if (codexDraggedNode && !codexDidDrag) {
        codexSelectedId = codexDraggedNode.char.id;
        const bridge = getBridge();
        if (bridge && typeof bridge.showCodexInspector === 'function') {
          bridge.showCodexInspector(codexDraggedNode.char);
        }
        drawCodexWeb();
      } else if (codexIsPanning && !codexDidDrag) {
        codexSelectedId = null;
        const preview = document.getElementById('codex-char-preview');
        if (preview) {
          preview.classList.add('hidden');
          if (preview.style) preview.style.display = 'none';
        }
        drawCodexWeb();
      }
      codexDraggedNode = null;
      codexIsPanning = false;
      codexDragStart = null;
    };

    canvas.addEventListener('mousedown', (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      handleDown(e.clientX, e.clientY, false);
    });

    if (hasWindow && typeof window.addEventListener === 'function') {
      window.addEventListener('mousemove', (e) => handleMove(e.clientX, e.clientY, false));
      window.addEventListener('mouseup', () => {
        if (codexDraggedNode || codexIsPanning) handleUp();
      });
    }

    canvas.addEventListener('wheel', (e) => {
      if (typeof e.preventDefault === 'function') e.preventDefault();
      const { canvasX, canvasY } = getCodexWorldPoint(e.clientX, e.clientY);
      const factor = e.deltaY < 0 ? 1.14 : 0.88;
      const newZoom = clamp(codexCamera.zoom * factor, 0.3, 3.2);
      const ratio = newZoom / (codexCamera.zoom || 1);
      codexCamera.x = canvasX - (canvasX - codexCamera.x) * ratio;
      codexCamera.y = canvasY - (canvasY - codexCamera.y) * ratio;
      codexCamera.zoom = newZoom;
      drawCodexWeb();
    }, { passive: false });

    canvas.addEventListener('touchstart', (e) => {
      if (!e.touches) return;
      if (e.touches.length === 1) {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        handleDown(e.touches[0].clientX, e.touches[0].clientY, true);
      } else if (e.touches.length === 2) {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        codexDraggedNode = null;
        codexIsPanning = false;
        codexPinchDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        codexPinchZoom = codexCamera.zoom;
        const rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : { left: 0, top: 0 };
        codexPinchMid = {
          x: ((e.touches[0].clientX + e.touches[1].clientX) / 2) - rect.left,
          y: ((e.touches[0].clientY + e.touches[1].clientY) / 2) - rect.top,
        };
      }
    }, { passive: false });

    canvas.addEventListener('touchmove', (e) => {
      if (!e.touches) return;
      if (e.touches.length === 1) {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        handleMove(e.touches[0].clientX, e.touches[0].clientY, true);
      } else if (e.touches.length === 2 && codexPinchDist > 0) {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        const curDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        const newZoom = clamp(codexPinchZoom * (curDist / codexPinchDist), 0.3, 3.2);
        const rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : { left: 0, top: 0 };
        const midX = ((e.touches[0].clientX + e.touches[1].clientX) / 2) - rect.left;
        const midY = ((e.touches[0].clientY + e.touches[1].clientY) / 2) - rect.top;
        if (codexPinchMid) {
          codexCamera.x += (midX - codexPinchMid.x);
          codexCamera.y += (midY - codexPinchMid.y);
        }
        const zRatio = newZoom / (codexCamera.zoom || 1);
        codexCamera.x = midX - (midX - codexCamera.x) * zRatio;
        codexCamera.y = midY - (midY - codexCamera.y) * zRatio;
        codexCamera.zoom = newZoom;
        codexPinchMid = { x: midX, y: midY };
        drawCodexWeb();
      }
    }, { passive: false });

    canvas.addEventListener('touchend', (e) => {
      if (!e.touches || e.touches.length === 0) {
        codexPinchDist = 0;
        codexPinchMid = null;
        if (codexDraggedNode || codexIsPanning) handleUp();
      }
    });

    // Responsive HiDPI ResizeObserver
    if (typeof ResizeObserver !== 'undefined' && canvas.parentElement) {
      try {
        codexResizeObserver = new ResizeObserver(() => {
          if (codexNodes.length === 0) return;
          const sz = getCanvasLogicalSize(canvas);
          if (Math.abs(sz.w - lastCodexSize.w) > 20 || Math.abs(sz.h - lastCodexSize.h) > 20) {
            lastCodexSize = { w: sz.w, h: sz.h };
            fitCodexToView();
          }
          drawCodexWeb();
        });
        codexResizeObserver.observe(canvas.parentElement);
      } catch (_) {}
    }
  }

  function renderCodexWeb(chars, rels) {
    codexChars = Array.isArray(chars) ? chars : [];
    codexRels = Array.isArray(rels) ? rels : [];

    injectCodexControls();
    bindCodexCanvasEvents();

    const canvas = hasDocument ? document.getElementById('codex-web-canvas') : null;
    const { w, h } = getCanvasLogicalSize(canvas);
    const cx = w / 2;
    const cy = h / 2;
    const layoutR = Math.max(120, Math.min(w, h) * 0.30);

    // Count connections per character for subtle degree sizing
    const relCounts = new Map();
    for (const r of codexRels) {
      relCounts.set(r.sourceId, (relCounts.get(r.sourceId) || 0) + 1);
      relCounts.set(r.targetId, (relCounts.get(r.targetId) || 0) + 1);
    }

    codexNodes = codexChars.map((c, idx) => {
      let pos = codexPositions.get(c.id);
      if (!pos) {
        const angle = (idx / Math.max(1, codexChars.length)) * Math.PI * 2 - Math.PI / 2;
        pos = {
          x: codexChars.length === 1 ? cx : cx + Math.cos(angle) * layoutR,
          y: codexChars.length === 1 ? cy : cy + Math.sin(angle) * layoutR,
        };
        codexPositions.set(c.id, pos);
      }
      const deg = relCounts.get(c.id) || 0;
      preloadPortrait(c);
      return {
        char: c,
        x: pos.x,
        y: pos.y,
        r: clamp(24 + Math.sqrt(deg) * 3.5, 24, 34),
        degree: deg,
      };
    });

    const szChanged = Math.abs(w - lastCodexSize.w) > 20 || Math.abs(h - lastCodexSize.h) > 20;
    if (codexNeedsFit || szChanged) {
      lastCodexSize = { w, h };
      fitCodexToView();
      codexNeedsFit = false;
    }
    drawCodexWeb();
  }

  function drawCodexWeb() {
    if (!hasDocument) return;
    const canvas = document.getElementById('codex-web-canvas');
    if (!canvas || typeof canvas.getContext !== 'function') return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { w, h, dpr } = ensureCanvasHiDPI(canvas);
    palette = getThemePalette();

    ctx.save();
    if (ctx.setTransform) ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.scale(dpr, dpr);

    // 1. Clean Obsidian Canvas Backdrop + Dot Grid
    ctx.fillStyle = palette.bg;
    if (typeof ctx.fillRect === 'function') ctx.fillRect(0, 0, w, h);

    const gridSpacing = 32 * codexCamera.zoom;
    if (gridSpacing >= 14 && gridSpacing <= 96) {
      const ox = ((codexCamera.x % gridSpacing) + gridSpacing) % gridSpacing;
      const oy = ((codexCamera.y % gridSpacing) + gridSpacing) % gridSpacing;
      ctx.fillStyle = palette.dot;
      for (let gx = ox; gx < w; gx += gridSpacing) {
        for (let gy = oy; gy < h; gy += gridSpacing) {
          ctx.beginPath();
          ctx.arc(gx, gy, 0.85, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    ctx.save();
    ctx.translate(codexCamera.x, codexCamera.y);
    ctx.scale(codexCamera.zoom, codexCamera.zoom);

    const nodeMap = new Map();
    codexNodes.forEach(n => nodeMap.set(n.char.id, n));

    const focusCharId = codexHoveredId || codexSelectedId;
    const connectedIds = new Set();
    if (focusCharId) {
      connectedIds.add(focusCharId);
      for (const r of codexRels) {
        if (r.sourceId === focusCharId) connectedIds.add(r.targetId);
        if (r.targetId === focusCharId) connectedIds.add(r.sourceId);
      }
    }

    // Track multiple relationships between same character pair so curves separate cleanly
    const pairCounters = new Map();

    // 2. Draw Curved Color-Coded Relationship Edges + Labels
    for (const r of codexRels) {
      const s = nodeMap.get(r.sourceId);
      const t = nodeMap.get(r.targetId);
      if (!s || !t) continue;

      const pairKey = [r.sourceId, r.targetId].sort().join('::');
      const idx = pairCounters.get(pairKey) || 0;
      pairCounters.set(pairKey, idx + 1);
      const sign = idx % 2 === 0 ? 1 : -1;
      const curveMag = 24 + Math.floor(idx / 2) * 26;

      const info = classifyRelationship(r.type);
      const isHighlight = focusCharId && (r.sourceId === focusCharId || r.targetId === focusCharId);
      const isDimmed = Boolean(focusCharId && !isHighlight);

      const dx = t.x - s.x;
      const dy = t.y - s.y;
      const dist = Math.hypot(dx, dy) || 1;
      const cpx = (s.x + t.x) / 2 - (dy / dist) * curveMag * sign;
      const cpy = (s.y + t.y) / 2 + (dx / dist) * curveMag * sign;

      ctx.save();
      ctx.globalAlpha = isDimmed ? 0.14 : (isHighlight ? 0.96 : 0.68);
      ctx.strokeStyle = info.color;
      ctx.lineWidth = isHighlight ? 2.4 : 1.5;

      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      if (typeof ctx.quadraticCurveTo === 'function') {
        ctx.quadraticCurveTo(cpx, cpy, t.x, t.y);
      } else {
        ctx.lineTo(t.x, t.y);
      }
      ctx.stroke();

      // Subtle directional arrowhead at target rim
      const ang = Math.atan2(t.y - cpy, t.x - cpx);
      const tipX = t.x - Math.cos(ang) * (t.r + 4);
      const tipY = t.y - Math.sin(ang) * (t.r + 4);
      const arrowLen = isHighlight ? 8.5 : 6.8;
      ctx.fillStyle = info.color;
      ctx.beginPath();
      ctx.moveTo(tipX, tipY);
      ctx.lineTo(tipX - Math.cos(ang - 0.42) * arrowLen, tipY - Math.sin(ang - 0.42) * arrowLen);
      ctx.lineTo(tipX - Math.cos(ang + 0.42) * arrowLen, tipY - Math.sin(ang + 0.42) * arrowLen);
      ctx.closePath();
      ctx.fill();

      // Relationship label pill at quadratic midpoint
      if (!isDimmed && typeof ctx.fillText === 'function') {
        const lx = (s.x + 2 * cpx + t.x) / 4;
        const ly = (s.y + 2 * cpy + t.y) / 4;
        ctx.font = '600 10px Inter, -apple-system, BlinkMacSystemFont, sans-serif';
        const tw = typeof ctx.measureText === 'function' ? ctx.measureText(info.label).width : info.label.length * 6;
        const pw = tw + 14;
        const ph = 18;

        ctx.fillStyle = palette.pillBg;
        ctx.strokeStyle = hexToRgba(info.color, isHighlight ? 0.9 : 0.5);
        ctx.lineWidth = 1;
        ctx.beginPath();
        drawRoundedRect(ctx, lx - pw / 2, ly - ph / 2, pw, ph, 9);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isHighlight ? palette.nodeText : info.color;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(info.label, lx, ly + 0.5);
      }

      ctx.restore();
    }

    // 3. Draw Crisp Character Nodes (Portraits or Monogram Initials)
    for (const n of codexNodes) {
      const isFocus = focusCharId === n.char.id;
      const isConn = !focusCharId || connectedIds.has(n.char.id);
      const archKey = String(n.char.archetype || '').toLowerCase();
      const accent = ARCHETYPE_COLORS[archKey] || palette.accent || '#ef4444';

      ctx.save();
      ctx.globalAlpha = isConn ? 1.0 : 0.16;

      // Subtle Obsidian halo ONLY when focused/hovered
      if (isFocus) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + 8, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(accent, 0.22);
        ctx.fill();
      }

      // Node base circle
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = palette.hubBg;
      ctx.fill();

      // Portrait image clipped inside circle (or crisp monogram initials)
      const img = preloadPortrait(n.char);
      if (img && typeof ctx.clip === 'function' && typeof ctx.drawImage === 'function') {
        ctx.save();
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r - 1.5, 0, Math.PI * 2);
        ctx.clip();
        const size = (n.r - 1.5) * 2;
        ctx.drawImage(img, n.x - n.r + 1.5, n.y - n.r + 1.5, size, size);
        ctx.restore();
      } else if (typeof ctx.fillText === 'function') {
        // Subtle tinted fill for monogram disc
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r - 3, 0, Math.PI * 2);
        ctx.fillStyle = hexToRgba(accent, palette.base === 'dark' ? 0.16 : 0.12);
        ctx.fill();

        ctx.font = `700 ${Math.round(n.r * 0.56)}px Inter, -apple-system, BlinkMacSystemFont, sans-serif`;
        ctx.fillStyle = palette.base === 'dark' ? '#ffffff' : accent;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(getInitials(n.char.name), n.x, n.y + 0.5);
      }

      // Crisp Archetype Ring
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.strokeStyle = isFocus ? palette.activeRing : accent;
      ctx.lineWidth = isFocus ? 2.6 : 2.0;
      ctx.stroke();

      // Crisp Character Name + Archetype Subtitle (with theme-matched text halo)
      if (typeof ctx.fillText === 'function') {
        const name = n.char.name || 'Character';
        ctx.font = `${isFocus ? '700' : '600'} 12px Inter, -apple-system, BlinkMacSystemFont, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.lineWidth = 3.5;
        ctx.lineJoin = 'round';
        ctx.strokeStyle = palette.textHalo;
        if (typeof ctx.strokeText === 'function') ctx.strokeText(name, n.x, n.y + n.r + 7);
        ctx.fillStyle = palette.nodeText;
        ctx.fillText(name, n.x, n.y + n.r + 7);

        if (n.char.archetype) {
          const arch = String(n.char.archetype).toUpperCase();
          ctx.font = '600 9px Inter, -apple-system, BlinkMacSystemFont, sans-serif';
          if (typeof ctx.strokeText === 'function') ctx.strokeText(arch, n.x, n.y + n.r + 23);
          ctx.fillStyle = accent;
          ctx.fillText(arch, n.x, n.y + n.r + 23);
        }
      }

      ctx.restore();
    }

    ctx.restore();
    ctx.restore();
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // PUBLIC API (window.ObsidianGraphPro)
  // ═══════════════════════════════════════════════════════════════════════════
  function refresh() {
    palette = getThemePalette();
    const bridge = getBridge();
    const st = (bridge && typeof bridge.getGraphState === 'function') ? bridge.getGraphState() : null;
    buildCompleteGraphData(st ? st.nodes : null, st ? st.edges : null);
    reheat(0.65);
    if (isGraphOpen) renderGalaxy();
    return getStats();
  }

  function setOptions(partial) {
    const clean = sanitizeOptions(partial);
    const prevForces = `${options.centerForce}|${options.repelForce}|${options.linkForce}|${options.linkDistance}`;
    const prevLayout = `${options.mode}|${options.localDepth}|${options.showHubs}|${options.showTags}|${options.showOrphans}|${options.showEntities}|${options.isolatedGroup}`;

    options = { ...options, ...clean };
    saveOptions(options);

    applyFiltersAndSearch();
    syncUIControlsFromOptions();
    updateDrawerStatsAndGroups();

    const nextForces = `${options.centerForce}|${options.repelForce}|${options.linkForce}|${options.linkDistance}`;
    const nextLayout = `${options.mode}|${options.localDepth}|${options.showHubs}|${options.showTags}|${options.showOrphans}|${options.showEntities}|${options.isolatedGroup}`;

    if (prevForces !== nextForces || prevLayout !== nextLayout) {
      reheat(0.75);
      if (isGraphOpen && prevLayout !== nextLayout) {
        for (let i = 0; i < 10; i++) stepPhysics();
        fitToView();
      }
    }
    if (isGraphOpen) renderGalaxy();
    return getOptions();
  }

  function getOptions() {
    return { ...options };
  }

  function setMode(mode) {
    if (mode !== 'global' && mode !== 'local') return options.mode;
    setOptions({ mode });
    if (isGraphOpen) fitToView();
    return options.mode;
  }

  function setLocalDepth(depth) {
    const d = clamp(Math.round(Number(depth) || 1), 1, 2);
    setOptions({ localDepth: d });
    if (isGraphOpen && options.mode === 'local') fitToView();
    return options.localDepth;
  }

  function setSearch(query) {
    const q = String(query || '');
    setOptions({ searchQuery: q });
    const matches = visibleNodes.filter(n => matchedNodeIds.has(n.id));
    if (matches.length === 1 && isGraphOpen) {
      centerOnNode(matches[0], 1.25);
    }
    return matches;
  }

  function focusNode(idOrTitle, opts = {}) {
    if (!idOrTitle) {
      clearFocus();
      return null;
    }
    let node = nodeById.get(idOrTitle);
    if (!node) {
      const low = String(idOrTitle).trim().toLowerCase();
      node = allNodes.find(n => (n.title || '').trim().toLowerCase() === low) || null;
    }
    if (!node) return null;

    selectedNodeId = node.id;
    localAnchorId = node.id;
    if (opts.setLocal) {
      setOptions({ mode: 'local' });
    }
    if (opts.openInspector !== false) {
      renderInspectorCard(node);
    }
    if (opts.center) {
      centerOnNode(node, opts.zoom || 1.25);
    }
    if (isGraphOpen) renderGalaxy();
    return node;
  }

  function clearFocus() {
    selectedNodeId = null;
    renderInspectorCard(null);
    if (isGraphOpen) renderGalaxy();
  }

  function getVisibleGraph() {
    return {
      nodes: visibleNodes.slice(),
      edges: visibleEdges.slice(),
    };
  }

  function getStats() {
    const noteNodes = allNodes.filter(n => n.kind === 'note');
    return {
      totalNotes: noteNodes.length,
      totalNodes: allNodes.length,
      visibleNodes: visibleNodes.length,
      visibleEdges: visibleEdges.length,
      wikiEdges: visibleEdges.filter(e => e.isWiki).length,
      hierarchyEdges: visibleEdges.filter(e => e.isHierarchy).length,
      manualEdges: visibleEdges.filter(e => e.isManualLink).length,
      tagNodes: allNodes.filter(n => n.kind === 'tag').length,
      manualEntities: allNodes.filter(n => n.kind === 'entity').length,
      orphanCount: noteNodes.filter(n => n.isOrphan).length,
      mode: options.mode,
      localDepth: options.localDepth,
      neighborDepth: options.neighborDepth,
      focusedNodeId: selectedNodeId,
      hoveredNodeId,
      matchCount: matchedNodeIds.size,
      zoom: Number((camera.zoom || 1).toFixed(2)),
      theme: palette.base,
      codexNodes: codexNodes.length,
      codexEdges: codexRels.length,
    };
  }

  const ObsidianGraphPro = {
    version: '2.2.0',
    active: true,
    handlesCanvasInput: true,
    handlesCodexInput: true,
    DEFAULT_OPTIONS: { ...DEFAULT_OPTIONS },

    // Public API
    refresh,
    setOptions,
    getOptions,
    focusNode,
    clearFocus,
    fitToView,
    setLocalDepth,
    setMode,
    setSearch,
    reheat,
    getStats,
    getVisibleGraph,
    computeNeighborhood,
    classifyRelationship,
    openDrawer,

    // App.js Lifecycle & Delegation Hooks
    onGraphOpen,
    onGraphClose,
    onDataBuilt,
    stepPhysics,
    renderGalaxy,
    handleEscape,

    // Codex Web API & Hooks
    renderCodexWeb,
    drawCodexWeb,
    fitCodexToView,
  };

  // Auto-init safely in browser without breaking Node tests
  function bootstrap() {
    if (!hasDocument) return;
    palette = getThemePalette();
    injectGraphUI();
    bindGraphCanvasEvents();
    injectCodexControls();
    bindCodexCanvasEvents();
  }

  if (hasWindow) {
    window.ObsidianGraphPro = ObsidianGraphPro;
  }
  if (hasDocument) {
    if (document.readyState === 'loading' && typeof document.addEventListener === 'function') {
      document.addEventListener('DOMContentLoaded', bootstrap);
    } else {
      bootstrap();
    }
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ObsidianGraphPro;
  }
})(typeof window !== 'undefined' ? window : globalThis);
