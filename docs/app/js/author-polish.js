/* ═══════════════════════════════════════════════════════════════════════════
   Lord Spey — Core Author Polish, Mobile Navigation & Ergonomics Controller
   Wires Material Design 3 Mobile Bottom Nav & More Sheet, swipe-to-close
   gestures, visualViewport keyboard stabilization (--app-dvh), Editor Slash
   Commands (/), Obsidian Wiki-Link Autocomplete ([[), and focus ergonomics.
   ═══════════════════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  const MOBILE_BREAKPOINT = 768;

  const $ = (sel, ctx) => {
    const root = ctx || (typeof document !== 'undefined' ? document : null);
    if (!root || typeof root.querySelector !== 'function') return null;
    return root.querySelector(sel);
  };

  const $$ = (sel, ctx) => {
    const root = ctx || (typeof document !== 'undefined' ? document : null);
    if (!root || typeof root.querySelectorAll !== 'function') return [];
    return [...(root.querySelectorAll(sel) || [])];
  };

  function isMobileViewport() {
    if (typeof window === 'undefined') return false;
    const w = Number(window.innerWidth) || 0;
    return w > 0 && w <= MOBILE_BREAKPOINT;
  }

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ── State ──
  let initialized = false;
  let baselineHeight = 0;
  let lastOrientationWidth = 0;
  let mobileMoreOpen = false;
  let popoverEl = null;
  let popoverMode = null; // 'slash' | 'wiki' | null
  let popoverItems = [];
  let popoverIndex = 0;
  let popoverTriggerStart = 0;
  let popoverCursorEnd = 0;

  // ── Stylesheet Injection (Minimal, Theme-Aware via CSS Custom Properties) ──
  function injectPolishStyles() {
    if (typeof document === 'undefined' || typeof document.createElement !== 'function') return;
    if (!document.head || typeof document.head.appendChild !== 'function') return;
    if ($('#author-polish-styles')) return;

    const style = document.createElement('style');
    style.id = 'author-polish-styles';
    style.textContent = `
      .author-editor-popover {
        position: fixed;
        z-index: 320;
        width: min(330px, calc(100vw - 24px));
        max-height: 268px;
        overflow-y: auto;
        background: var(--md-sys-color-surface-container-high, var(--bg-elevated, #181b25));
        color: var(--md-sys-color-on-surface, var(--text-primary, #f1f5f9));
        border: 1px solid var(--md-sys-color-outline-variant, var(--border, rgba(255,255,255,0.12)));
        border-radius: 14px;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.34), 0 2px 8px rgba(0, 0, 0, 0.2);
        padding: 6px;
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
      }
      .author-editor-popover.hidden {
        display: none !important;
      }
      .author-popover-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 4px 10px 6px;
        font-size: 0.7rem;
        font-weight: 600;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        color: var(--md-sys-color-on-surface-variant, var(--text-muted, #94a3b8));
        border-bottom: 1px solid var(--md-sys-color-outline-variant, var(--border, rgba(255,255,255,0.08)));
        margin-bottom: 4px;
      }
      .author-popover-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        width: 100%;
        min-height: 38px;
        padding: 7px 10px;
        border: none;
        border-radius: 10px;
        background: transparent;
        color: inherit;
        text-align: left;
        cursor: pointer;
        transition: background 120ms ease;
      }
      .author-popover-item:hover,
      .author-popover-item.selected {
        background: var(--md-sys-color-primary-container, rgba(239, 68, 68, 0.16));
      }
      .author-popover-item-left {
        display: flex;
        align-items: center;
        gap: 9px;
        min-width: 0;
        flex: 1;
      }
      .author-popover-glyph {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 26px;
        height: 26px;
        border-radius: 7px;
        flex-shrink: 0;
        font-size: 0.76rem;
        font-weight: 700;
        background: color-mix(in srgb, var(--accent, #ef4444) 14%, transparent);
        color: var(--md-sys-color-primary, var(--accent, #ef4444));
      }
      .author-popover-text {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .author-popover-title {
        font-size: 0.83rem;
        font-weight: 600;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .author-popover-desc {
        font-size: 0.72rem;
        color: var(--md-sys-color-on-surface-variant, var(--text-muted, #94a3b8));
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .author-popover-tag {
        font-size: 0.66rem;
        font-weight: 600;
        padding: 2px 7px;
        border-radius: 999px;
        flex-shrink: 0;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        background: color-mix(in srgb, var(--md-sys-color-on-surface-variant, #94a3b8) 14%, transparent);
        color: var(--md-sys-color-on-surface-variant, var(--text-muted, #94a3b8));
      }
      .menu-recent-meta {
        margin-top: 2px;
        font-size: 0.72rem;
        opacity: 0.78;
      }
      @media (max-width: 768px) {
        .author-editor-popover {
          left: 12px !important;
          right: 12px !important;
          width: auto !important;
          max-height: 236px;
        }
        .author-popover-item {
          min-height: 44px;
          padding: 9px 12px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  // ═════════════════════════════════════════════════════════════════════════
  // 1. Mobile Bottom Navigation Bar & More Sheet Controller
  // ═════════════════════════════════════════════════════════════════════════

  function getActiveOverlayView() {
    const graphModal = $('#graph-modal');
    const mapModal = $('#map-modal');
    const timelineModal = $('#timeline-modal');
    const codexModal = $('#codex-modal');
    if (graphModal && !graphModal.classList.contains('hidden')) return 'graph';
    if (mapModal && !mapModal.classList.contains('hidden')) return 'map';
    if (timelineModal && !timelineModal.classList.contains('hidden')) return 'timeline';
    if (codexModal && !codexModal.classList.contains('hidden')) return 'codex';
    return null;
  }

  function collapseMobileSidebar() {
    const sidebar = $('#sidebar');
    const btnRibbonVault = $('#btn-ribbon-vault');
    if (sidebar && sidebar.classList && !sidebar.classList.contains('collapsed')) {
      sidebar.classList.add('collapsed');
      if (btnRibbonVault && btnRibbonVault.classList) btnRibbonVault.classList.remove('active');
      if (typeof window !== 'undefined' && typeof window.emitLordSpeyEvent === 'function') {
        window.emitLordSpeyEvent('lordspey:sidebar', { collapsed: true });
      }
    }
  }

  function openMobileSidebar() {
    const sidebar = $('#sidebar');
    const btnRibbonVault = $('#btn-ribbon-vault');
    if (sidebar && sidebar.classList) {
      sidebar.classList.remove('collapsed');
      if (btnRibbonVault && btnRibbonVault.classList) btnRibbonVault.classList.add('active');
      if (typeof window !== 'undefined' && typeof window.emitLordSpeyEvent === 'function') {
        window.emitLordSpeyEvent('lordspey:sidebar', { collapsed: false });
      }
    }
  }

  function openMobileMoreSheet() {
    const sheet = $('#mobile-more-sheet');
    if (!sheet) return;
    collapseMobileSidebar();
    sheet.classList.remove('hidden');
    mobileMoreOpen = true;
    const moreBtn = $('#mobile-nav-more');
    if (moreBtn && typeof moreBtn.setAttribute === 'function') {
      moreBtn.setAttribute('aria-expanded', 'true');
    }
    syncMobileNav();
  }

  function closeMobileMoreSheet() {
    const sheet = $('#mobile-more-sheet');
    mobileMoreOpen = false;
    if (sheet && sheet.classList) {
      sheet.classList.add('hidden');
    }
    const card = sheet ? $('.mobile-more-sheet-card', sheet) : null;
    if (card && card.style) {
      card.style.transform = '';
      card.style.transition = '';
    }
    const moreBtn = $('#mobile-nav-more');
    if (moreBtn && typeof moreBtn.setAttribute === 'function') {
      moreBtn.setAttribute('aria-expanded', 'false');
    }
    syncMobileNav();
  }

  function isMobileMoreSheetOpen() {
    const sheet = $('#mobile-more-sheet');
    if (!sheet || !sheet.classList) return false;
    return mobileMoreOpen && !sheet.classList.contains('hidden');
  }

  function syncMobileNav(explicitView) {
    const nav = $('#mobile-bottom-nav');
    if (!nav) return;

    const sidebar = $('#sidebar');
    const sidebarOpenMobile = isMobileViewport() && sidebar && sidebar.classList && !sidebar.classList.contains('collapsed');
    const overlayView = getActiveOverlayView();
    const editorArea = $('#editor-area');
    const inEditor = editorArea && editorArea.classList && !editorArea.classList.contains('hidden');

    let activeKey = 'home';
    if (isMobileMoreSheetOpen()) {
      activeKey = 'more';
    } else if (overlayView === 'graph') {
      activeKey = 'graph';
    } else if (overlayView === 'map') {
      activeKey = 'map';
    } else if (overlayView === 'timeline' || overlayView === 'codex') {
      activeKey = 'more';
    } else if (sidebarOpenMobile) {
      activeKey = 'vault';
    } else if (explicitView === 'graph' || explicitView === 'map') {
      activeKey = explicitView;
    } else if (explicitView === 'timeline' || explicitView === 'codex') {
      activeKey = 'more';
    } else if (explicitView === 'editor' || inEditor) {
      activeKey = 'vault';
    } else {
      activeKey = 'home';
    }

    const items = $$('.mobile-nav-item', nav);
    items.forEach(btn => {
      if (!btn || !btn.dataset) return;
      const isMatch = btn.dataset.mobileNav === activeKey;
      if (btn.classList && typeof btn.classList.toggle === 'function') {
        btn.classList.toggle('active', isMatch);
      }
      if (typeof btn.setAttribute === 'function' && typeof btn.removeAttribute === 'function') {
        if (isMatch) btn.setAttribute('aria-current', 'page');
        else btn.removeAttribute('aria-current');
      }
    });
  }

  function bindMobileNav() {
    const btnVault = $('#mobile-nav-vault');
    const btnHome = $('#mobile-nav-home');
    const btnGraph = $('#mobile-nav-graph');
    const btnMap = $('#mobile-nav-map');
    const btnMore = $('#mobile-nav-more');

    const moreBackdrop = $('#mobile-more-backdrop');
    const btnCloseMore = $('#btn-close-mobile-more');
    const sheet = $('#mobile-more-sheet');

    if (btnVault) {
      btnVault.addEventListener('click', () => {
        closeMobileMoreSheet();
        const overlay = getActiveOverlayView();
        if (overlay) {
          if (typeof window.setActiveWorkspaceView === 'function') {
            window.setActiveWorkspaceView('vault');
          }
          openMobileSidebar();
          syncMobileNav();
          return;
        }
        const sidebar = $('#sidebar');
        if (sidebar && sidebar.classList && sidebar.classList.contains('collapsed')) {
          openMobileSidebar();
        } else {
          collapseMobileSidebar();
        }
        syncMobileNav();
      });
    }

    if (btnHome) {
      btnHome.addEventListener('click', () => {
        closeMobileMoreSheet();
        collapseMobileSidebar();
        if (typeof window.setActiveWorkspaceView === 'function') {
          window.setActiveWorkspaceView('home');
        }
        if (typeof window.showMainMenu === 'function') {
          window.showMainMenu();
        }
        syncMobileNav('home');
      });
    }

    if (btnGraph) {
      btnGraph.addEventListener('click', () => {
        closeMobileMoreSheet();
        collapseMobileSidebar();
        const graphModal = $('#graph-modal');
        if (graphModal && !graphModal.classList.contains('hidden')) {
          if (typeof window.closeGraphView === 'function') window.closeGraphView();
        } else {
          if (typeof window.openGraphView === 'function') window.openGraphView();
        }
        syncMobileNav();
      });
    }

    if (btnMap) {
      btnMap.addEventListener('click', () => {
        closeMobileMoreSheet();
        collapseMobileSidebar();
        const mapModal = $('#map-modal');
        if (mapModal && !mapModal.classList.contains('hidden')) {
          if (typeof window.closeMapView === 'function') window.closeMapView();
        } else {
          if (typeof window.openMapView === 'function') window.openMapView();
        }
        syncMobileNav();
      });
    }

    if (btnMore) {
      btnMore.addEventListener('click', () => {
        if (isMobileMoreSheetOpen()) {
          closeMobileMoreSheet();
        } else {
          openMobileMoreSheet();
        }
      });
    }

    if (moreBackdrop) {
      moreBackdrop.addEventListener('click', closeMobileMoreSheet);
    }
    if (btnCloseMore) {
      btnCloseMore.addEventListener('click', closeMobileMoreSheet);
    }

    // Wire all 8 More Sheet tiles
    const tileActionMap = {
      timeline: () => { if (typeof window.openTimelineView === 'function') window.openTimelineView(); },
      codex: () => { if (typeof window.openCodexView === 'function') window.openCodexView(); },
      search: () => { if (typeof window.openQuickSwitcher === 'function') window.openQuickSwitcher(); },
      'new-note': () => { if (typeof window.openNewNoteModal === 'function') window.openNewNoteModal(); },
      sprint: () => { if (typeof window.openGoalModal === 'function') window.openGoalModal(); },
      focus: () => {
        if (typeof window.toggleZenMode === 'function') {
          window.toggleZenMode();
        }
      },
      settings: () => { if (typeof window.openProjectSettingsModal === 'function') window.openProjectSettingsModal('vault'); },
      guide: () => { if (typeof window.openTutorial === 'function') window.openTutorial(0); }
    };

    const tiles = sheet ? $$('.mobile-more-tile', sheet) : $$('.mobile-more-tile');
    tiles.forEach(tile => {
      if (!tile || !tile.dataset) return;
      tile.addEventListener('click', () => {
        const action = tile.dataset.mobileAction;
        closeMobileMoreSheet();
        collapseMobileSidebar();
        const fn = tileActionMap[action];
        if (typeof fn === 'function') fn();
        syncMobileNav();
      });
    });

    // Ensure mobile starts with drawer collapsed so content is immediately visible
    if (isMobileViewport()) {
      collapseMobileSidebar();
    }
    syncMobileNav();
  }

  // ═════════════════════════════════════════════════════════════════════════
  // 2. Touch Gestures: Swipe-to-Close Sidebar & Swipe-Down More Sheet
  // ═════════════════════════════════════════════════════════════════════════

  function bindTouchGestures() {
    const sidebar = $('#sidebar');
    if (sidebar && typeof sidebar.addEventListener === 'function') {
      let startX = 0;
      let startY = 0;
      let startTime = 0;
      let dragging = false;
      let lockMode = null; // 'h' | 'v' | null
      let lastDx = 0;

      sidebar.addEventListener('touchstart', (e) => {
        if (!isMobileViewport() || sidebar.classList.contains('collapsed')) return;
        if (!e.touches || e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        startTime = Date.now();
        dragging = true;
        lockMode = null;
        lastDx = 0;
      }, { passive: true });

      sidebar.addEventListener('touchmove', (e) => {
        if (!dragging || !e.touches || e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - startX;
        const dy = e.touches[0].clientY - startY;
        if (!lockMode && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) {
          lockMode = (Math.abs(dx) > Math.abs(dy) && dx < 0) ? 'h' : 'v';
        }
        if (lockMode === 'h') {
          lastDx = Math.min(0, dx);
          if (sidebar.style) {
            sidebar.style.transition = 'none';
            sidebar.style.transform = `translateX(${lastDx}px)`;
          }
        }
      }, { passive: true });

      const finishSidebarSwipe = () => {
        if (!dragging) return;
        dragging = false;
        const elapsed = Math.max(1, Date.now() - startTime);
        const velocity = Math.abs(lastDx) / elapsed;
        if (sidebar.style) {
          sidebar.style.transition = '';
          sidebar.style.transform = '';
        }
        if (lockMode === 'h' && (lastDx <= -56 || (lastDx <= -28 && velocity > 0.45))) {
          collapseMobileSidebar();
          syncMobileNav();
        }
        lockMode = null;
        lastDx = 0;
      };

      sidebar.addEventListener('touchend', finishSidebarSwipe, { passive: true });
      sidebar.addEventListener('touchcancel', finishSidebarSwipe, { passive: true });
    }

    // Swipe-down to dismiss More bottom sheet
    const sheetCard = $('.mobile-more-sheet-card');
    if (sheetCard && typeof sheetCard.addEventListener === 'function') {
      let sY = 0;
      let sTime = 0;
      let pulling = false;
      let lastDy = 0;

      sheetCard.addEventListener('touchstart', (e) => {
        if (!isMobileMoreSheetOpen()) return;
        if (!e.touches || e.touches.length !== 1) return;
        if (sheetCard.scrollTop > 4) return;
        sY = e.touches[0].clientY;
        sTime = Date.now();
        pulling = true;
        lastDy = 0;
      }, { passive: true });

      sheetCard.addEventListener('touchmove', (e) => {
        if (!pulling || !e.touches || e.touches.length !== 1) return;
        const dy = e.touches[0].clientY - sY;
        if (dy > 0) {
          lastDy = dy;
          if (sheetCard.style) {
            sheetCard.style.transition = 'none';
            sheetCard.style.transform = `translateY(${Math.min(260, dy)}px)`;
          }
        }
      }, { passive: true });

      const finishSheetSwipe = () => {
        if (!pulling) return;
        pulling = false;
        const elapsed = Math.max(1, Date.now() - sTime);
        const velocity = lastDy / elapsed;
        if (lastDy >= 64 || (lastDy >= 32 && velocity > 0.45)) {
          closeMobileMoreSheet();
        } else if (sheetCard.style) {
          sheetCard.style.transition = '';
          sheetCard.style.transform = '';
        }
        lastDy = 0;
      };

      sheetCard.addEventListener('touchend', finishSheetSwipe, { passive: true });
      sheetCard.addEventListener('touchcancel', finishSheetSwipe, { passive: true });
    }
  }

  // ═════════════════════════════════════════════════════════════════════════
  // 3. Mobile Viewport Height Stabilization (--app-dvh & Virtual Keyboard)
  // ═════════════════════════════════════════════════════════════════════════

  function isEditableElementFocused() {
    if (typeof document === 'undefined' || !document.activeElement) return false;
    const tag = String(document.activeElement.tagName || '').toUpperCase();
    if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT') return true;
    if (document.activeElement.isContentEditable) return true;
    return false;
  }

  function updateViewportMetrics() {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const vv = window.visualViewport;
    const curW = (vv && vv.width) ? vv.width : (window.innerWidth || 0);
    const curH = (vv && vv.height) ? vv.height : (window.innerHeight || 0);
    const fullH = window.innerHeight || curH;

    if (curH > 0) {
      // Reset orientation baseline whenever width shifts significantly (portrait <-> landscape)
      if (!baselineHeight || Math.abs(curW - lastOrientationWidth) > 80) {
        baselineHeight = Math.max(fullH, curH);
        lastOrientationWidth = curW;
      } else if (curH > baselineHeight) {
        baselineHeight = curH;
      }

      const rootEl = document.documentElement;
      if (rootEl && rootEl.style && typeof rootEl.style.setProperty === 'function') {
        rootEl.style.setProperty('--app-dvh', `${Math.round(curH)}px`);
      }

      const heightDrop = baselineHeight - curH;
      const keyboardOpen = isMobileViewport() && heightDrop > 140 && isEditableElementFocused();
      if (document.body && document.body.classList && typeof document.body.classList.toggle === 'function') {
        document.body.classList.toggle('mobile-keyboard-open', keyboardOpen);
      }
    }
  }

  function bindViewportStabilization() {
    if (typeof window === 'undefined') return;
    let wasMobile = isMobileViewport();
    updateViewportMetrics();

    if (typeof window.addEventListener === 'function') {
      window.addEventListener('resize', () => {
        const nowMobile = isMobileViewport();
        if (!wasMobile && nowMobile) {
          collapseMobileSidebar();
        }
        wasMobile = nowMobile;
        updateViewportMetrics();
        syncMobileNav();
      });
      window.addEventListener('orientationchange', () => {
        baselineHeight = 0;
        setTimeout(() => {
          const nowMobile = isMobileViewport();
          if (!wasMobile && nowMobile) {
            collapseMobileSidebar();
          }
          wasMobile = nowMobile;
          updateViewportMetrics();
          syncMobileNav();
        }, 120);
      });
    }

    if (window.visualViewport && typeof window.visualViewport.addEventListener === 'function') {
      window.visualViewport.addEventListener('resize', updateViewportMetrics);
      window.visualViewport.addEventListener('scroll', updateViewportMetrics);
    }

    if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
      document.addEventListener('focusin', () => setTimeout(updateViewportMetrics, 80));
      document.addEventListener('focusout', () => setTimeout(updateViewportMetrics, 120));
    }
  }

  // ═════════════════════════════════════════════════════════════════════════
  // 4. Editor Quick Slash Commands (/) & Obsidian Wiki-Link Autocomplete ([[)
  // ═════════════════════════════════════════════════════════════════════════

  const SLASH_COMMANDS = [
    { id: 'h1', glyph: 'H1', title: 'Heading 1', desc: 'Chapter or major section heading', keywords: 'h1 title heading header', insert: '# ' },
    { id: 'h2', glyph: 'H2', title: 'Heading 2', desc: 'Scene or subsection heading', keywords: 'h2 subtitle heading header', insert: '## ' },
    { id: 'h3', glyph: 'H3', title: 'Heading 3', desc: 'Minor subheading', keywords: 'h3 heading header', insert: '### ' },
    { id: 'scene', glyph: '***', title: 'Scene Break', desc: 'Insert literary scene separator (* * *)', keywords: 'scene break divider separator', insert: '* * *\n\n' },
    { id: 'callout', glyph: '✦', title: 'Note Callout', desc: 'Obsidian > [!NOTE] lore callout box', keywords: 'callout note box lore info', insert: '> [!NOTE]\n> ' },
    { id: 'warning', glyph: '!', title: 'Warning Callout', desc: 'Obsidian > [!WARNING] plot alert box', keywords: 'callout warning alert danger caution', insert: '> [!WARNING]\n> ' },
    { id: 'quote', glyph: '❝', title: 'Epigraph / Quote', desc: 'Blockquote for inscriptions & epigraphs', keywords: 'quote blockquote epigraph', insert: '> ' },
    { id: 'task', glyph: '☑', title: 'Checklist Task', desc: 'Revision or story beat checkbox (- [ ])', keywords: 'task todo checklist checkbox beat', insert: '- [ ] ' },
    { id: 'table', glyph: '▦', title: 'Markdown Table', desc: '3-column aligned reference table', keywords: 'table grid columns lore', insert: '| Column 1 | Column 2 | Column 3 |\n| :--- | :---: | ---: |\n| Value | Value | Value |\n' },
    { id: 'wikilink', glyph: '[[', title: 'Wiki-Link', desc: 'Link a note, location, or character', keywords: 'wiki link note mention obsidian', insert: '[[', keepOpenWiki: true },
    { id: 'footnote', glyph: '[^]', title: 'Footnote', desc: 'Auto-numbered reference & bottom note', keywords: 'footnote citation reference', isFootnote: true },
    { id: 'emdash', glyph: '—', title: 'Dialogue Em-Dash', desc: 'Literary dialogue dash (— )', keywords: 'dash emdash dialogue speech', insert: '— ' }
  ];

  function getSlashCommands(query = '') {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return SLASH_COMMANDS.slice();
    return SLASH_COMMANDS.filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.id.toLowerCase().includes(q) ||
      c.desc.toLowerCase().includes(q) ||
      c.keywords.toLowerCase().includes(q)
    );
  }

  function getWikiSuggestions(query = '') {
    const q = String(query || '').trim().toLowerCase();
    const seen = new Set();
    const items = [];

    const notes = (typeof Storage !== 'undefined' && typeof Storage.getAllNotes === 'function')
      ? Storage.getAllNotes()
      : [];
    notes.forEach(n => {
      const title = String(n.title || '').trim();
      if (!title) return;
      const key = title.toLowerCase();
      if (seen.has(key)) return;
      if (!q || key.includes(q) || String(n.category || '').toLowerCase().includes(q) || String(n.tags || '').toLowerCase().includes(q)) {
        seen.add(key);
        items.push({
          title,
          desc: `${n.category || 'note'}${n.tags ? ` · ${n.tags}` : ''}`,
          badge: n.category || 'note',
          glyph: '✦',
          score: !q ? 50 : (key.startsWith(q) ? 100 : 75)
        });
      }
    });

    const chars = (typeof Storage !== 'undefined' && typeof Storage.getAllCharacters === 'function')
      ? Storage.getAllCharacters()
      : [];
    chars.forEach(c => {
      const name = String(c.name || '').trim();
      if (!name) return;
      const key = name.toLowerCase();
      if (seen.has(key)) return;
      if (!q || key.includes(q) || String(c.faction || '').toLowerCase().includes(q) || String(c.archetype || '').toLowerCase().includes(q)) {
        seen.add(key);
        items.push({
          title: name,
          desc: `${c.archetype || 'Character'}${c.faction ? ` · ${c.faction}` : ''}`,
          badge: 'Codex',
          glyph: '@',
          score: !q ? 45 : (key.startsWith(q) ? 95 : 70)
        });
      }
    });

    items.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
    const sliced = items.slice(0, 10);

    if (q && !seen.has(q)) {
      sliced.push({
        title: query.trim(),
        desc: `Create wiki-link [[${query.trim()}]]`,
        badge: 'New Link',
        glyph: '+',
        score: 10
      });
    }
    return sliced;
  }

  function ensurePopoverEl() {
    if (popoverEl) return popoverEl;
    if (typeof document === 'undefined' || typeof document.createElement !== 'function' || !document.body) return null;
    popoverEl = document.createElement('div');
    popoverEl.id = 'author-editor-popover';
    popoverEl.className = 'author-editor-popover hidden';
    popoverEl.setAttribute('role', 'listbox');
    popoverEl.setAttribute('aria-label', 'Author Quick Insert');
    document.body.appendChild(popoverEl);
    return popoverEl;
  }

  function closeEditorPopover() {
    popoverMode = null;
    popoverItems = [];
    popoverIndex = 0;
    if (popoverEl && popoverEl.classList) {
      popoverEl.classList.add('hidden');
    }
  }

  function positionEditorPopover(ta) {
    if (!popoverEl || !ta) return;
    const rect = typeof ta.getBoundingClientRect === 'function'
      ? ta.getBoundingClientRect()
      : { left: 40, top: 140, width: 500, height: 300 };

    const vv = (typeof window !== 'undefined' && window.visualViewport) ? window.visualViewport : null;
    const vw = vv ? vv.width : ((typeof window !== 'undefined' && window.innerWidth) || 1024);
    const vh = vv ? vv.height : ((typeof window !== 'undefined' && window.innerHeight) || 768);

    if (isMobileViewport()) {
      const kbOpen = typeof document !== 'undefined' && document.body && document.body.classList && document.body.classList.contains('mobile-keyboard-open');
      const bottomClearance = kbOpen ? 248 : 316;
      const topPos = Math.max(64, Math.min(vh - bottomClearance, Math.max(rect.top + 36, vh * 0.30)));
      popoverEl.style.left = '12px';
      popoverEl.style.top = `${Math.round(topPos)}px`;
      return;
    }

    // Approximate line vertical offset inside textarea cleanly without heavy DOM cloning
    const valBefore = String(ta.value || '').slice(0, ta.selectionStart || 0);
    const lineIdx = valBefore.split('\n').length - 1;
    const computedLineH = 27;
    const scrollTop = ta.scrollTop || 0;
    const rawTop = rect.top + Math.max(16, (lineIdx + 1) * computedLineH - scrollTop + 10);
    const popH = 268;
    const top = (rawTop + popH > vh - 16) ? Math.max(56, rawTop - popH - 34) : Math.max(56, rawTop);
    const left = Math.max(16, Math.min(vw - 346, rect.left + 20));
    popoverEl.style.left = `${Math.round(left)}px`;
    popoverEl.style.top = `${Math.round(top)}px`;
  }

  function triggerTextareaSync(ta) {
    if (!ta) return;
    try {
      if (typeof Event === 'function' && typeof ta.dispatchEvent === 'function') {
        ta.dispatchEvent(new Event('input', { bubbles: true }));
      }
    } catch (_) {}
  }

  function applySlashCommand(cmd, ta, startIdx, endIdx) {
    if (!cmd || !ta) return false;
    const val = String(ta.value || '');
    const before = val.slice(0, startIdx);
    const after = val.slice(endIdx);

    if (cmd.isFootnote) {
      const existingNums = [...val.matchAll(/\[\^(\d+)\]/g)].map(m => parseInt(m[1], 10));
      const nextNum = existingNums.length > 0 ? Math.max(...existingNums) + 1 : 1;
      const ref = `[^${nextNum}]`;
      const def = `\n\n[^${nextNum}]: Footnote text`;
      ta.value = before + ref + after + def;
      const pos = startIdx + ref.length;
      if (typeof ta.setSelectionRange === 'function') ta.setSelectionRange(pos, pos);
      else { ta.selectionStart = pos; ta.selectionEnd = pos; }
      closeEditorPopover();
      triggerTextareaSync(ta);
      if (typeof ta.focus === 'function') ta.focus();
      return true;
    }

    const inserted = cmd.insert || '';
    ta.value = before + inserted + after;
    const newPos = startIdx + inserted.length;
    if (typeof ta.setSelectionRange === 'function') ta.setSelectionRange(newPos, newPos);
    else { ta.selectionStart = newPos; ta.selectionEnd = newPos; }

    triggerTextareaSync(ta);
    if (typeof ta.focus === 'function') ta.focus();

    if (cmd.keepOpenWiki) {
      evaluateEditorTrigger(ta);
    } else {
      closeEditorPopover();
    }
    return true;
  }

  function applyWikiSuggestion(title, ta, startIdx, endIdx) {
    if (!title || !ta) return false;
    const val = String(ta.value || '');
    const before = val.slice(0, startIdx);
    let after = val.slice(endIdx);
    // Avoid duplicating closing brackets if already typed ahead
    if (after.startsWith(']]')) {
      after = after.slice(2);
    }
    const inserted = `[[${title}]]`;
    ta.value = before + inserted + after;
    const newPos = startIdx + inserted.length;
    if (typeof ta.setSelectionRange === 'function') ta.setSelectionRange(newPos, newPos);
    else { ta.selectionStart = newPos; ta.selectionEnd = newPos; }
    closeEditorPopover();
    triggerTextareaSync(ta);
    if (typeof ta.focus === 'function') ta.focus();
    return true;
  }

  function renderEditorPopover(ta) {
    const el = ensurePopoverEl();
    if (!el) return;
    if (!popoverMode || popoverItems.length === 0) {
      closeEditorPopover();
      return;
    }

    const headerLabel = popoverMode === 'wiki' ? 'Obsidian Wiki-Link' : 'Quick Slash Insert';
    const headerHint = '↑↓ · Enter';

    el.innerHTML = `
      <div class="author-popover-header">
        <span>${headerLabel}</span>
        <span>${headerHint}</span>
      </div>
      ${popoverItems.map((item, idx) => `
        <button type="button" class="author-popover-item ${idx === popoverIndex ? 'selected' : ''}" data-pop-idx="${idx}" role="option" aria-selected="${idx === popoverIndex ? 'true' : 'false'}">
          <span class="author-popover-item-left">
            <span class="author-popover-glyph">${escHtml(item.glyph || '✦')}</span>
            <span class="author-popover-text">
              <span class="author-popover-title">${escHtml(item.title)}</span>
              <span class="author-popover-desc">${escHtml(item.desc || '')}</span>
            </span>
          </span>
          ${item.badge ? `<span class="author-popover-tag">${escHtml(item.badge)}</span>` : ''}
        </button>
      `).join('')}
    `;

    el.classList.remove('hidden');
    positionEditorPopover(ta);

    $$('.author-popover-item', el).forEach(btn => {
      const idx = parseInt(btn.dataset.popIdx, 10);
      btn.addEventListener('mousedown', (e) => {
        e.preventDefault();
        const chosen = popoverItems[idx];
        if (!chosen) return;
        if (popoverMode === 'slash') {
          applySlashCommand(chosen, ta, popoverTriggerStart, popoverCursorEnd);
        } else if (popoverMode === 'wiki') {
          applyWikiSuggestion(chosen.title, ta, popoverTriggerStart, popoverCursorEnd);
        }
      });
    });

    const sel = $('.author-popover-item.selected', el);
    if (sel && typeof sel.scrollIntoView === 'function') {
      try { sel.scrollIntoView({ block: 'nearest' }); } catch (_) {}
    }
  }

  function evaluateEditorTrigger(ta) {
    if (!ta || typeof ta.value !== 'string') {
      closeEditorPopover();
      return;
    }
    const pos = typeof ta.selectionStart === 'number' ? ta.selectionStart : 0;
    const endPos = typeof ta.selectionEnd === 'number' ? ta.selectionEnd : pos;
    if (pos !== endPos) {
      closeEditorPopover();
      return;
    }

    const before = ta.value.slice(0, pos);

    // 1. Check Obsidian Wiki-Link trigger: [[query
    const wikiMatch = before.match(/\[\[([^[\]\n]{0,48})$/);
    if (wikiMatch) {
      const q = wikiMatch[1];
      popoverMode = 'wiki';
      popoverTriggerStart = pos - wikiMatch[0].length;
      popoverCursorEnd = pos;
      popoverItems = getWikiSuggestions(q);
      popoverIndex = 0;
      renderEditorPopover(ta);
      return;
    }

    // 2. Check Slash command trigger: line start or whitespace followed by /word
    const slashMatch = before.match(/(?:^|\s)(\/([a-zA-Z0-9-]{0,18}))$/);
    if (slashMatch) {
      const fullToken = slashMatch[1];
      const q = slashMatch[2];
      const matches = getSlashCommands(q);
      if (matches.length > 0) {
        popoverMode = 'slash';
        popoverTriggerStart = pos - fullToken.length;
        popoverCursorEnd = pos;
        popoverItems = matches;
        popoverIndex = 0;
        renderEditorPopover(ta);
        return;
      }
    }

    closeEditorPopover();
  }

  function bindEditorErgonomics() {
    const noteBody = $('#note-body');
    if (!noteBody || typeof noteBody.addEventListener !== 'function') return;

    noteBody.addEventListener('input', () => evaluateEditorTrigger(noteBody));
    noteBody.addEventListener('click', () => evaluateEditorTrigger(noteBody));
    noteBody.addEventListener('blur', () => {
      setTimeout(closeEditorPopover, 140);
    });

    noteBody.addEventListener('keydown', (e) => {
      if (!popoverMode || popoverItems.length === 0) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        popoverIndex = (popoverIndex + 1) % popoverItems.length;
        renderEditorPopover(noteBody);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        popoverIndex = (popoverIndex - 1 + popoverItems.length) % popoverItems.length;
        renderEditorPopover(noteBody);
      } else if (e.key === 'Enter' || e.key === 'Tab') {
        e.preventDefault();
        const chosen = popoverItems[popoverIndex];
        if (chosen) {
          if (popoverMode === 'slash') {
            applySlashCommand(chosen, noteBody, popoverTriggerStart, popoverCursorEnd);
          } else if (popoverMode === 'wiki') {
            applyWikiSuggestion(chosen.title, noteBody, popoverTriggerStart, popoverCursorEnd);
          }
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closeEditorPopover();
      }
    });
  }

  // ═════════════════════════════════════════════════════════════════════════
  // 5. Workspace Keyboard Ergonomics & Lifecycle Sync
  // ═════════════════════════════════════════════════════════════════════════

  function bindWorkspaceErgonomics() {
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('lordspey:viewchange', (e) => {
        closeEditorPopover();
        const view = e && e.detail ? e.detail.view : undefined;
        syncMobileNav(view);
      });
      window.addEventListener('lordspey:sidebar', () => {
        syncMobileNav();
      });
      window.addEventListener('lordspey:zenmode', () => {
        syncMobileNav();
      });
      window.addEventListener('lordspey:notesaved', () => {
        const mainMenu = $('#main-menu');
        if (mainMenu && !mainMenu.classList.contains('hidden') && typeof window.renderMainMenuRecent === 'function') {
          window.renderMainMenuRecent();
        }
      });
    }

    // Pressing "/" inside Timeline or Codex focuses their instant search bar
    if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
      document.addEventListener('keydown', (e) => {
        if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
        if (isEditableElementFocused()) return;

        const codexModal = $('#codex-modal');
        if (codexModal && !codexModal.classList.contains('hidden')) {
          const codexSearch = $('#codex-search');
          if (codexSearch && typeof codexSearch.focus === 'function') {
            e.preventDefault();
            codexSearch.focus();
          }
          return;
        }

        const timelineModal = $('#timeline-modal');
        if (timelineModal && !timelineModal.classList.contains('hidden')) {
          const timelineSearch = $('#timeline-search');
          if (timelineSearch && typeof timelineSearch.focus === 'function') {
            e.preventDefault();
            timelineSearch.focus();
          }
        }
      });
    }
  }

  function init() {
    if (initialized) return;
    initialized = true;
    injectPolishStyles();
    bindMobileNav();
    bindTouchGestures();
    bindViewportStabilization();
    bindEditorErgonomics();
    bindWorkspaceErgonomics();
  }

  // Expose clean API for tests and cross-module coordination
  if (typeof window !== 'undefined') {
    window.AuthorPolish = {
      init,
      syncMobileNav,
      openMobileMoreSheet,
      closeMobileMoreSheet,
      isMobileMoreSheetOpen,
      updateViewportMetrics,
      getSlashCommands,
      getWikiSuggestions,
      applySlashCommand,
      applyWikiSuggestion,
      closeEditorPopover,
      evaluateEditorTrigger
    };
  }

  if (typeof document !== 'undefined' && document.readyState === 'loading' && typeof document.addEventListener === 'function') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
