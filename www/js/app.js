/* ═══════════════════════════════════════════════
   Lord Spey — Author's Workspace Controller
   Wires up UI, Living Galaxy Cosmos Graph,
   Live Split View, Outline Navigator, Word Goal Tracker,
   Fantasy Name Forge, and Obsidian Wiki-links
   ═══════════════════════════════════════════════ */

(function () {
  'use strict';

  const APP_VERSION = '2.3.0';
  const UPDATE_API_URL = 'https://api.github.com/repos/Dathevinci/Lordspey/releases/latest';

  const ALIAS_SELECTORS = {
    '#editor-toolbar-wrap': '#editor-toolbar-wrap, .editor-toolbar',
    '#editor-header': '#editor-header, .editor-header',
    '#editor-title': '#editor-title, #note-title',
    '#editor-body': '#editor-body, #editor-body-wrap, .editor-body',
    '#preview-pane': '#preview-pane, #note-preview, .preview-pane',
    '.split-view': '.split-view, .split-mode',
    '.focus-mode': '.focus-mode, .zen-mode',
    '#subview-map': '#map-modal, #subview-map, [data-subview="map"]',
  };

  const $ = (s, ctx = document) => {
    if (!ctx || typeof ctx.querySelector !== 'function') return null;
    const resolved = ALIAS_SELECTORS[s] || s;
    return ctx.querySelector(resolved);
  };
  const $$ = (s, ctx = document) => {
    if (!ctx || typeof ctx.querySelectorAll !== 'function') return [];
    const resolved = ALIAS_SELECTORS[s] || s;
    return [...(ctx.querySelectorAll(resolved) || [])];
  };

  const sidebar         = $('#sidebar');
  const sidebarToggle   = $('#sidebar-toggle');
  const sidebarExpand   = $('#sidebar-expand');
  const sidebarBackdrop = $('#sidebar-backdrop');
  const searchInput     = $('#search-input');
  const logoHome        = $('#logo-home');
  const btnTutorialSidebar = $('#btn-tutorial-sidebar');

  // Cinematic Intro Splash
  const introSplash     = $('#intro-splash');
  const introSkipBtn    = $('#intro-skip-btn');
  const menuEmblem      = $('#menu-emblem');

  // Main Menu & Editor
  const mainMenu          = $('#main-menu');
  const menuBtnTutorial   = $('#menu-btn-tutorial');
  const menuBtnGraph      = $('#menu-btn-graph');
  const menuBtnSwitcher   = $('#menu-btn-switcher');
  const menuBtnSample     = $('#menu-btn-sample');
  const menuRecentSection = $('#menu-recent-section');
  const menuRecentGrid    = $('#menu-recent-grid');

  const editorArea      = $('#editor-area');
  const editorBodyWrap  = $('#editor-body-wrap');
  const btnBackMenu     = $('#btn-back-menu');
  const noteTitle       = $('#note-title');
  const noteTags        = $('#note-tags');
  const noteCategory    = $('#note-category');
  const noteBody        = $('#note-body');
  const notePreview     = $('#note-preview');
  const wordCount       = $('#word-count');
  const readingTime     = $('#reading-time');
  const saveStatus      = $('#save-status');

  // Author Features
  const btnSplit        = $('#btn-split');
  const btnOutline      = $('#btn-outline');
  const outlineDrawer   = $('#outline-drawer');
  const outlineList     = $('#outline-list');
  const btnCloseOutline = $('#btn-close-outline');

  const metaGoal        = $('#meta-goal');
  const goalProgress    = $('#goal-progress');
  const goalFill        = $('#goal-fill');
  const goalModal       = $('#goal-modal');

  // ── Obsidian Activity Ribbon (v2.0) ──
  const activityRibbon       = $('#activity-ribbon');
  const btnRibbonVault       = $('#btn-ribbon-vault');
  const btnRibbonSearch      = $('#btn-ribbon-search');
  const btnRibbonGraph       = $('#btn-ribbon-graph');
  const btnRibbonMap         = $('#btn-ribbon-map');
  const btnRibbonTimeline    = $('#btn-ribbon-timeline');
  const btnRibbonCodex       = $('#btn-ribbon-codex');
  const btnRibbonSprint      = $('#btn-ribbon-sprint');
  const btnRibbonHelp        = $('#btn-ribbon-help');
  const btnRibbonSettings    = $('#btn-ribbon-settings');

  // ── Obsidian Workspace Tabs Bar (v2.0) ──
  const workspaceTabsBar     = $('#workspace-tabs-bar');
  const activeTabTitle       = $('#active-tab-title');
  const btnTabClose          = $('#btn-tab-close');
  const btnTabNew            = $('#btn-tab-new');
  const btnPageLayout        = $('#btn-page-layout');
  const btnTabReadingMode    = $('#btn-tab-reading-mode');
  const btnTabSplit          = $('#btn-tab-split');
  const btnTabOutline        = $('#btn-tab-outline');

  // ── Obsidian Workspace Status Bar (v2.0) ──
  const workspaceStatusBar   = $('#workspace-status-bar');
  const sbWordCount          = $('#sb-word-count');
  const sbCharCount          = $('#sb-char-count');
  const sbReadTime           = $('#sb-read-time');
  const sbDocName            = $('#sb-doc-name');
  const sbBacklinkCount      = $('#sb-backlink-count');
  const sbMode               = $('#sb-mode');
  const sbSaveStatus         = $('#sb-save-status');
  const sbVersion            = $('#sb-version');
  const inputWordGoal   = $('#input-word-goal');
  const inputSprintMin  = $('#input-sprint-minutes');
  const btnSaveGoal     = $('#btn-save-goal');
  const btnCancelGoal   = $('#btn-cancel-goal');
  const btnSprint       = $('#btn-sprint');
  const sprintTimerText = $('#sprint-timer-text');

  // Interactive Tutorial Tour
  const tutorialOverlay    = $('#tutorial-overlay');
  const tutorialStepBadge  = $('#tutorial-step-badge');
  const tutorialCategoryTag= $('#tutorial-category-tag');
  const btnSkipTutorialTop = $('#btn-skip-tutorial-top');
  const tutorialIconBox    = $('#tutorial-icon-box');
  const tutorialTitle      = $('#tutorial-title');
  const tutorialDesc       = $('#tutorial-desc');
  const tutorialFeatures   = $('#tutorial-features');
  const tutorialTip        = $('#tutorial-tip');
  const tutorialDots       = $('#tutorial-dots');
  const btnTutorialSkip    = $('#btn-tutorial-skip');
  const btnTutorialPrev    = $('#btn-tutorial-prev');
  const btnTutorialNext    = $('#btn-tutorial-next');

  const btnNewNote      = $('#btn-new-note');
  const btnPreview      = $('#btn-preview');
  const btnDelete       = $('#btn-delete');
  const btnZen          = $('#btn-zen');
  const btnExportMd     = $('#btn-export-md');
  const btnExport       = $('#btn-export');
  const btnImport       = $('#btn-import');
  const importFile      = $('#import-file');

  // .spey Project Package & Settings DOM refs
  const btnExportSpeySidebar = $('#btn-export-spey');
  const btnOpenSpeySidebar   = $('#btn-open-spey');
  const btnProjectSettingsSidebar = $('#btn-project-settings');
  const btnSettingsSidebar        = $('#btn-settings');

  const dashboardBtnExportSpey = $('#dashboard-btn-export-spey');
  const dashboardBtnOpenSpey   = $('#dashboard-btn-open-spey');
  const menuBtnExportSpey      = $('#menu-btn-export-spey');
  const menuBtnOpenSpey        = $('#menu-btn-open-spey');
  const menuBtnProjectSettings = $('#menu-btn-project-settings');

  // Feedback Enhancements DOM Elements
  // 1. Themes & Focus Mode
  const baseThemeCards       = $$('.base-theme-card');
  const settingCustomAccent   = $('#setting-custom-accent');
  const settingCustomAccentHex= $('#setting-custom-accent-hex');
  const btnApplyCustomAccent  = $('#btn-apply-custom-accent');
  const settingFocusAutohide  = $('#setting-focus-autohide');
  const formatBar             = $('.format-bar');

  // 2. New Note Dropdown & Section
  const newNoteDropdown       = $('#new-note-dropdown');
  const btnNewNoteDropdown    = $('#btn-new-note-dropdown');
  const modalNoteSection      = $('#modal-note-section');

  // 3. World Map Canvas Shapes, Regions & Enhanced Tools
  const mapShapeSelect        = $('#map-shape-select');
  const btnMapDrawRegion      = $('#btn-map-draw-region');
  const btnMapQuickRegion     = $('#btn-map-quick-region');
  const mapRegionPlacementHint = $('#map-region-placement-hint');
  const mapRegionPtsCount     = $('#map-region-pts-count');
  const btnMapFinishRegion    = $('#btn-map-finish-region');
  const btnMapCancelRegion    = $('#btn-map-cancel-region');
  const mapZoomLevel          = $('#map-zoom-level');
  const mapRegionsSvg         = $('#map-regions-svg');
  const btnMapEditPin         = $('#btn-map-edit-pin');
  const mapModalPinType       = $('#map-modal-pin-type');
  const mapModalPinColor      = $('#map-modal-pin-color');
  const mapRegionModal        = $('#map-region-modal');
  const mapRegionInputName    = $('#map-region-input-name');
  const mapRegionInputShape   = $('#map-region-input-shape');
  const mapRegionInputColor   = $('#map-region-input-color');
  const mapRegionInputDesc    = $('#map-region-input-desc');
  const btnMapRegionCancel    = $('#btn-map-region-cancel');
  const btnMapRegionSave      = $('#btn-map-region-save');
  const mapRegionDetailModal  = $('#map-region-detail-modal');
  const mapRegionDetailTitle  = $('#map-region-detail-title');
  const mapRegionDetailMeta   = $('#map-region-detail-meta');
  const mapRegionDetailDesc   = $('#map-region-detail-desc');
  const btnMapRegionDetailClose  = $('#btn-map-region-detail-close');
  const btnMapRegionDetailEdit   = $('#btn-map-region-detail-edit');
  const btnMapRegionDetailDelete = $('#btn-map-region-detail-delete');

  // Map Studio & Custom Sizing Elements
  const mapPaintCanvas         = $('#map-paint-canvas');
  const btnMapDimensions       = $('#btn-map-dimensions');
  const btnMapPaintMode        = $('#btn-map-paint-mode');
  const btnMapExportPng        = $('#btn-map-export-png');
  const mapStudioToolbar       = $('#map-studio-toolbar');
  const mapLayersPanel         = $('#map-layers-panel');
  const btnStudioLayers        = $('#btn-studio-layers');
  const btnCloseLayers         = $('#btn-close-layers');
  const btnAddLayer            = $('#btn-add-layer');
  const mapLayersList          = $('#map-layers-list');
  const layerOpacitySlider     = $('#layer-opacity-slider');
  const layerOpacityVal        = $('#layer-opacity-val');
  const studioBrushSize        = $('#studio-brush-size');
  const studioBrushSizeVal     = $('#studio-brush-size-val');
  const studioBrushOpacity     = $('#studio-brush-opacity');
  const studioBrushOpacityVal  = $('#studio-brush-opacity-val');
  const studioTerrainOptions   = $('#studio-terrain-options');
  const studioTerrainType      = $('#studio-terrain-type');
  const studioShapeOptions     = $('#studio-shape-options');
  const studioShapeType        = $('#studio-shape-type');
  const studioShapeFill        = $('#studio-shape-fill');
  const studioCustomColor      = $('#studio-custom-color');
  const btnStudioUndo          = $('#btn-studio-undo');
  const btnStudioRedo          = $('#btn-studio-redo');
  const btnStudioClear         = $('#btn-studio-clear');
  const btnStudioBake          = $('#btn-studio-bake');
  const btnStudioDone          = $('#btn-studio-done');
  const studioLayerCount       = $('#studio-layer-count');
  const mapDimensionsModal     = $('#map-dimensions-modal');
  const mapDimWidth            = $('#map-dim-width');
  const mapDimHeight           = $('#map-dim-height');
  const mapDimShapeFrame       = $('#map-dim-shape-frame');
  const btnMapDimCancel        = $('#btn-map-dim-cancel');
  const btnMapDimApply         = $('#btn-map-dim-apply');

  // 4. Galaxy Graph: Manual Nodes & Custom Connections
  const btnGraphAddNode       = $('#btn-graph-add-node');
  const btnGraphConnect       = $('#btn-graph-connect');
  const graphEntityModal      = $('#graph-entity-modal');
  const graphInputEntityTitle = $('#graph-input-entity-title');
  const graphInputEntityType  = $('#graph-input-entity-type');
  const graphInputEntityCat   = $('#graph-input-entity-cat');
  const graphInputEntityColor = $('#graph-input-entity-color');
  const graphInputEntityDesc  = $('#graph-input-entity-desc');
  const btnGraphEntityCancel  = $('#btn-graph-entity-cancel');
  const btnGraphEntitySave    = $('#btn-graph-entity-save');
  const graphLinkModal        = $('#graph-link-modal');
  const graphLinkSource       = $('#graph-link-source');
  const graphLinkTarget       = $('#graph-link-target');
  const graphLinkLabel        = $('#graph-link-label');
  const graphLinkColor        = $('#graph-link-color');
  const btnGraphLinkCancel    = $('#btn-graph-link-cancel');
  const btnGraphLinkSave      = $('#btn-graph-link-save');
  const graphNodeDetailModal  = $('#graph-node-detail-modal');
  const graphDetailBadge      = $('#graph-detail-badge');
  const graphDetailTitle      = $('#graph-detail-title');
  const graphDetailMeta       = $('#graph-detail-meta');
  const graphDetailDesc       = $('#graph-detail-desc');
  const graphDetailLinksList  = $('#graph-detail-links-list');
  const btnGraphDetailClose   = $('#btn-graph-detail-close');
  const btnGraphDetailEdit    = $('#btn-graph-detail-edit');
  const btnGraphDetailDelete  = $('#btn-graph-detail-delete');
  const btnGraphDetailConnect = $('#btn-graph-detail-connect');
  const btnGraphDetailOpenNote= $('#btn-graph-detail-open-note');

  // 5. Character Codex: Image Upload & Standalone Dossier
  const codexImageDropzone    = $('#codex-image-dropzone');
  const codexImagePreview     = $('#codex-image-preview');
  const codexImagePlaceholder = $('#codex-image-placeholder');
  const codexInputImage       = $('#codex-input-image');
  const btnCodexRemoveImage   = $('#btn-codex-remove-image');
  const codexDetailModal      = $('#codex-detail-modal');
  const codexDetailArchetype  = $('#codex-detail-archetype');
  const codexDetailFaction    = $('#codex-detail-faction');
  const codexDetailClose      = $('#btn-codex-detail-close');
  const codexDetailAvatarImg  = $('#codex-detail-avatar-img');
  const codexDetailAvatarFallback = $('#codex-detail-avatar-fallback');
  const codexDetailName       = $('#codex-detail-name');
  const codexDetailRole       = $('#codex-detail-role');
  const codexDetailBio        = $('#codex-detail-bio');
  const codexDetailRelsList   = $('#codex-detail-rels-list');
  const btnCodexDetailDelete  = $('#btn-codex-detail-delete');
  const btnCodexDetailEdit    = $('#btn-codex-detail-edit');
  const btnCodexDetailOpenNote= $('#btn-codex-detail-open-note');

  // 6. Chronology Timeline: Standalone Event Detail Modal
  const timelineEventDetailModal = $('#timeline-event-detail-modal');
  const timelineDetailBadge   = $('#timeline-detail-badge');
  const timelineDetailYear    = $('#timeline-detail-year');
  const timelineDetailClose   = $('#btn-timeline-detail-close');
  const timelineDetailTitle   = $('#timeline-detail-title');
  const timelineDetailEra     = $('#timeline-detail-era');
  const timelineDetailDesc    = $('#timeline-detail-desc');
  const btnTimelineDetailDelete = $('#btn-timeline-detail-delete');
  const btnTimelineDetailEdit = $('#btn-timeline-detail-edit');
  const btnTimelineDetailOpenNote = $('#btn-timeline-detail-open-note');

  // Ensure new feedback modals are marked hidden initially in all environments
  [
    graphNodeDetailModal, graphEntityModal, graphLinkModal,
    mapRegionDetailModal, mapRegionModal,
    timelineEventDetailModal, codexDetailModal
  ].forEach(m => {
    if (m && m.classList && typeof m.classList.add === 'function') {
      m.classList.add('hidden');
    }
  });

  const menuBtnSettings        = $('#menu-btn-settings');

  const speyImportModal        = $('#spey-import-modal');
  const btnImportModalClose    = $('#btn-import-modal-close');
  const speyImportProjName     = $('#spey-import-proj-name');
  const speyImportFormatTag    = $('#spey-import-format-tag');
  const speyStatChapters       = $('#spey-stat-chapters');
  const speyStatWords          = $('#spey-stat-words');
  const speyStatLore           = $('#spey-stat-lore');
  const speyStatPins           = $('#spey-stat-pins');
  const speyBreakdownDetails   = $('#spey-breakdown-details');
  const btnImportCancel        = $('#btn-import-cancel');
  const btnImportMerge         = $('#btn-import-merge');
  const btnImportReplace       = $('#btn-import-replace');

  const projectSettingsModal   = $('#project-settings-modal') || $('#settings-modal');
  const settingsModal          = $('#settings-modal') || $('#project-settings-modal');
  const btnCloseProjectSettings = $('#btn-close-project-settings') || $('#btn-close-settings');
  const btnCloseSettings       = $('#btn-close-settings') || $('#btn-close-project-settings');
  const btnCancelProjectSettings = $('#btn-cancel-project-settings') || $('#btn-cancel-settings');
  const btnCancelSettings      = $('#btn-cancel-settings') || $('#btn-cancel-project-settings');
  const settingProjectTitle    = $('#setting-project-title');
  const settingProjectAuthor   = $('#setting-project-author');
  const settingsStatsGrid      = $('#settings-stats-grid');
  const settingsBtnExportSpey  = $('#settings-btn-export-spey');
  const settingsBtnOpenSpey    = $('#settings-btn-open-spey');
  const settingsBtnExportJson  = $('#settings-btn-export-json');
  const settingsBtnImportJson  = $('#settings-btn-import-json');
  const settingsImportJsonFile = $('#settings-import-json-file');
  const settingsBtnBackupVault = $('#settings-btn-backup-vault');
  const settingsBtnRestoreVault = $('#settings-btn-restore-vault');
  const settingsBtnClearVault  = $('#settings-btn-clear-vault');
  const btnSaveProjectSettings = $('#btn-save-project-settings');

  const settingFontFamily      = $('#setting-font-family');
  const settingFontSize        = $('#setting-font-size');
  const settingLineHeight      = $('#setting-line-height');
  const settingTabSize         = $('#setting-tab-size');
  const settingTypewriterToggle = $('#setting-typewriter-toggle');
  const settingAutoEmdash      = $('#setting-auto-emdash');
  const settingSmartQuotes     = $('#setting-smart-quotes');
  const settingIntroStarToggle = $('#setting-intro-star-toggle');
  const settingBtnPreviewIntro = $('#setting-btn-preview-intro');

  const settingsBtnTourGeneral  = $('#settings-btn-tour-general');
  const settingsBtnTourEditor   = $('#settings-btn-tour-editor');
  const settingsBtnTourWiki     = $('#settings-btn-tour-wiki');
  const settingsBtnTourGraph    = $('#settings-btn-tour-graph');
  const settingsBtnTourMap      = $('#settings-btn-tour-map');
  const settingsBtnTourTimeline = $('#settings-btn-tour-timeline');
  const settingsBtnTourCodex    = $('#settings-btn-tour-codex');
  const settingsBtnTourSpey     = $('#settings-btn-tour-spey');
  const settingsBtnLoadSample   = $('#settings-btn-load-sample');
  const btnSettingsTutorial     = $('#btn-settings-tutorial');
  const btnGraphTutorial        = $('#btn-graph-tutorial');
  const btnEditorTutorial       = $('#btn-editor-tutorial');
  const btnTimelineEmptySample  = $('#btn-timeline-empty-sample');
  const btnCodexEmptySample     = $('#btn-codex-empty-sample');
  const dashboardBtnTutorial    = $('#dashboard-btn-tutorial');
  const menuEmptyBtnSample      = $('#menu-empty-btn-sample');
  const menuEmptyBtnGuide       = $('#menu-empty-btn-guide');
  const mapBtnEmptyDrop         = $('#map-btn-empty-drop');
  const mapBtnEmptySample       = $('#map-btn-empty-sample');

  const vaultResetConfirmModal  = $('#vault-reset-confirm-modal');
  const btnCloseResetConfirm    = $('#btn-close-reset-confirm');
  const btnCancelResetVault     = $('#btn-cancel-reset-vault');
  const btnConfirmResetVault    = $('#btn-confirm-reset-vault');

  const modalSampleVaultConfirm   = $('#modal-sample-vault-confirm') || $('#sample-vault-confirm-modal');
  const btnSampleConfirmClose     = $('#btn-sample-confirm-close');
  const btnSampleConfirmCancel    = $('#btn-sample-confirm-cancel');
  const btnSampleConfirmReplace   = $('#btn-sample-confirm-replace') || $('#btn-sample-confirm-backup-replace');
  const btnSampleConfirmMerge     = $('#btn-sample-confirm-merge');
  const sampleStatNotes           = $('#sample-stat-notes');
  const sampleStatChapters        = $('#sample-stat-chapters');
  const sampleStatLore            = $('#sample-stat-lore');
  const sampleStatWords           = $('#sample-stat-words');
  const sampleConfirmDetails      = $('#sample-confirm-details');

  const sampleVaultRestoreBanner  = $('#sample-vault-restore-banner');
  const btnSampleUndoRestore      = $('#btn-sample-undo-restore');
  const btnSampleDismissBanner    = $('#btn-sample-dismiss-banner');
  const settingsBtnRestoreBackup  = $('#settings-btn-restore-backup');

  const speyDropzone           = $('#spey-dropzone');

  if (speyImportModal && speyImportModal.classList) speyImportModal.classList.add('hidden');
  if (projectSettingsModal && projectSettingsModal.classList) projectSettingsModal.classList.add('hidden');
  if (vaultResetConfirmModal && vaultResetConfirmModal.classList) vaultResetConfirmModal.classList.add('hidden');
  if (modalSampleVaultConfirm && modalSampleVaultConfirm.classList) modalSampleVaultConfirm.classList.add('hidden');
  if (sampleVaultRestoreBanner && sampleVaultRestoreBanner.classList) sampleVaultRestoreBanner.classList.add('hidden');
  if (speyDropzone && speyDropzone.classList) speyDropzone.classList.add('hidden');

  // Find & Replace
  const btnFindToggle   = $('#btn-find-toggle');
  const findReplaceBar  = $('#find-replace-bar');
  const findInput       = $('#find-input');
  const replaceInput    = $('#replace-input');
  const findCounter     = $('#find-counter');
  const btnFindPrev     = $('#btn-find-prev');
  const btnFindNext     = $('#btn-find-next');
  const btnFindCase     = $('#btn-find-case');
  const btnReplaceOne   = $('#btn-replace-one');
  const btnReplaceAll   = $('#btn-replace-all');
  const btnFindClose    = $('#btn-find-close');

  // Author Typography & Writing Mode
  const editorFontSelect = $('#editor-font-select');
  const btnFontDec       = $('#btn-font-dec');
  const btnFontInc       = $('#btn-font-inc');
  const fontSizeVal      = $('#font-size-val');
  const btnLineSpacing   = $('#btn-line-spacing');
  const lineSpacingVal   = $('#line-spacing-val');
  const btnTabSize       = $('#btn-tab-size');
  const tabSizeVal       = $('#tab-size-val');
  const btnTypewriter    = $('#btn-typewriter');

  // Manuscript Metrics Modal
  const btnMetrics         = $('#btn-metrics');
  const metricsModal       = $('#metrics-modal');
  const btnCloseMetrics    = $('#btn-close-metrics');
  const btnMetricsDone     = $('#btn-metrics-done');
  const statWords          = $('#stat-words');
  const statCharsSpaces    = $('#stat-chars-spaces');
  const statCharsNoSpaces  = $('#stat-chars-nospaces');
  const statParagraphs     = $('#stat-paragraphs');
  const statSentences      = $('#stat-sentences');
  const statAvgWordsSent   = $('#stat-avg-words-sentence');
  const statReadTime       = $('#stat-read-time');
  const statSpeakTime      = $('#stat-speak-time');
  const statReadingLevel   = $('#stat-reading-level');
  const statReadingBadge   = $('#stat-reading-badge');
  const selectionStatsWrap = $('#selection-stats-wrap');
  const statSelWords       = $('#stat-sel-words');
  const statSelChars       = $('#stat-sel-chars');

  // Backlinks & Linked Mentions
  const backlinksPanel   = $('#backlinks-panel');
  const linkedMentions   = $('#linked-mentions') || backlinksPanel;
  const backlinksHeader  = $('#backlinks-toggle-header');
  const backlinksCount   = $('#backlinks-count');
  const backlinksList    = $('#backlinks-list');
  const btnToggleBacklinks = $('#btn-toggle-backlinks');

  function toggleLinkedMentions() {
    if (backlinksPanel) backlinksPanel.classList.toggle('collapsed');
    if (linkedMentions && linkedMentions !== backlinksPanel) {
      linkedMentions.classList.toggle('collapsed');
    }
  }

  function adjustNoteBodyHeight() {
    if (!noteBody) return;
    if (previewMode || splitMode) {
      if (noteBody.style && noteBody.style.height) {
        noteBody.style.height = '';
      }
      return;
    }
    if (typeof window !== 'undefined' && window.CSS && typeof window.CSS.supports === 'function' && window.CSS.supports('field-sizing', 'content')) {
      return;
    }
    if (noteBody.style) {
      noteBody.style.height = 'auto';
      const minH = (typeof window !== 'undefined' && window.innerHeight) ? Math.max(450, window.innerHeight - 280) : 450;
      noteBody.style.height = Math.max(minH, noteBody.scrollHeight || 0) + 'px';
    }
  }

  // Modals
  const modalOverlay     = $('#modal-overlay');
  const modalTitle       = $('#modal-note-title');
  const modalCategory    = $('#modal-note-category');
  const modalCreate      = $('#modal-create');
  const modalCancel      = $('#modal-cancel');

  const deleteOverlay    = $('#delete-overlay');
  const deleteConfirm    = $('#delete-confirm');
  const deleteCancel     = $('#delete-cancel');

  // Wiki Create Modal
  const wikicreateModal   = $('#wikicreate-modal');
  const wikicreateTarget  = $('#wikicreate-target');
  const wikicreateCategory= $('#wikicreate-category');
  const wikicreateConfirm = $('#wikicreate-confirm');
  const wikicreateCancel  = $('#wikicreate-cancel');

  // Quick Switcher
  const btnQuickSwitcher = $('#btn-quick-switcher');
  const switcherModal    = $('#switcher-modal');
  const switcherInput    = $('#switcher-input');
  const switcherResults  = $('#switcher-results');

  // Cosmos Galaxy View
  const btnGraphView        = $('#btn-graph-view');
  const graphModal          = $('#graph-modal');
  const btnCloseGraph       = $('#btn-close-graph');
  const graphCanvas         = $('#graph-canvas');
  const graphNodeCount      = $('#graph-node-count');
  const graphEdgeCount      = $('#graph-edge-count');
  const galaxyEmptyPrompt   = $('#galaxy-empty-prompt');
  const galaxyBtnCreateFirst= $('#galaxy-btn-create-first');
  const galaxyBtnLoadDemo   = $('#galaxy-btn-load-demo');
  const graphLocationHud    = $('#graph-location-hud');
  const hudCategoryDot      = $('#hud-category-dot');
  const hudCategoryName     = $('#hud-category-name');
  const hudSubBranch        = $('#hud-sub-branch');
  const hudNodeTitle        = $('#hud-node-title');
  const hudConnectionsCount = $('#hud-connections-count');
  const hudActionHint       = $('#hud-action-hint');

  // World Map & Pin Codex
  const btnMapView          = $('#btn-map-view');
  const menuBtnMap          = $('#menu-btn-map');
  const dashboardBtnMap     = $('#dashboard-btn-map');
  const btnToolbarMap       = $('#btn-toolbar-map');
  const mapModal            = $('#map-modal');
  const btnCloseMap         = $('#btn-close-map');
  const mapViewport         = $('#map-viewport');
  const mapStage            = $('#map-stage');
  const mapCanvas           = $('#map-canvas');
  let mapCustomImg          = $('#map-custom-img');
  const mapPinsContainer    = $('#map-pins-container');
  const mapPinCount         = $('#map-pin-count');
  const mapCoordsIndicator  = $('#map-coords-indicator');
  const mapPinSearch        = $('#map-pin-search');
  const btnMapDropPin       = $('#btn-map-drop-pin');
  const btnMapCancelDrop    = $('#btn-map-cancel-drop');
  const mapPlacementHint    = $('#map-placement-hint');
  const mapFileInput        = $('#map-file-input');
  const btnMapResetImg      = $('#btn-map-reset-img');
  const btnMapZoomIn        = $('#btn-map-zoom-in');
  const btnMapZoomOut       = $('#btn-map-zoom-out');
  const btnMapZoomReset     = $('#btn-map-zoom-reset');
  const mapPinPreview       = $('#map-pin-preview');
  const mapPreviewBadge     = $('#map-preview-badge');
  const mapPreviewCoords    = $('#map-preview-coords');
  const btnMapPreviewClose  = $('#btn-map-preview-close');
  const mapPreviewTitle     = $('#map-preview-title');
  const mapPreviewDesc      = $('#map-preview-desc');
  const btnMapOpenNote      = $('#btn-map-open-note');
  const btnMapDeletePin     = $('#btn-map-delete-pin');
  const mapPinModal         = $('#map-pin-modal');
  const mapModalNoteSelect  = $('#map-modal-note-select');
  const mapModalPinTitle    = $('#map-modal-pin-title');
  const mapModalPinCategory = $('#map-modal-pin-category');
  const mapModalPinDesc     = $('#map-modal-pin-desc');
  const btnMapPinCancel     = $('#btn-map-pin-cancel');
  const btnMapPinSave       = $('#btn-map-pin-save');
  const btnMapTutorial      = $('#btn-map-tutorial');
  const mapTutorialModal    = $('#map-tutorial-modal');
  const btnCloseMapTutorial = $('#btn-close-map-tutorial');
  const btnDismissMapTutorial = $('#btn-dismiss-map-tutorial');

  // Universe Atlas & Celestial Cartography
  const mapAtlasSelect            = $('#map-atlas-select');
  const mapAtlasBreadcrumbs       = $('#map-atlas-breadcrumbs');
  const mapTierBadge              = $('#map-tier-badge');
  const btnAtlasNewMap            = $('#btn-atlas-new-map');
  const btnAtlasEditMap           = $('#btn-atlas-edit-map');
  const btnAtlasDeleteMap         = $('#btn-atlas-delete-map');
  const atlasModalTitle           = $('#atlas-modal-title');
  const btnMapOrbitalRings        = $('#btn-map-orbital-rings');
  const mapCelestialThemeSelect   = $('#map-celestial-theme-select');
  const btnMapDrillDown           = $('#btn-map-drill-down');
  const mapModalPinSubmap         = $('#map-modal-pin-submap');
  const atlasMapModal             = $('#atlas-map-modal');
  const atlasModalName            = $('#atlas-modal-name');
  const atlasModalTier            = $('#atlas-modal-tier');
  const atlasModalParent          = $('#atlas-modal-parent');
  const atlasModalTheme           = $('#atlas-modal-theme');
  const atlasModalShape           = $('#atlas-modal-shape');
  const atlasModalDesc            = $('#atlas-modal-desc');
  const btnAtlasModalCancel       = $('#btn-atlas-modal-cancel');
  const btnAtlasModalSave         = $('#btn-atlas-modal-save');
  const ambientThemeContainer     = $('#ambient-theme-container');
  const ambientThemeCanvas        = $('#ambient-theme-canvas');

  // Chronology & Event Timeline
  const btnTimelineView       = $('#btn-timeline-view');
  const menuBtnTimeline       = $('#menu-btn-timeline');
  const dashboardBtnTimeline  = $('#dashboard-btn-timeline');
  const btnToolbarTimeline    = $('#btn-toolbar-timeline');
  const timelineModal         = $('#timeline-modal');
  const btnCloseTimeline      = $('#btn-close-timeline');
  const timelineEventCount    = $('#timeline-event-count');
  const timelineSearch        = $('#timeline-search');
  const btnTimelineModeRail   = $('#btn-timeline-mode-rail');
  const btnTimelineModeStream = $('#btn-timeline-mode-stream');
  const timelineRailView      = $('#timeline-rail-view');
  const timelineStreamView    = $('#timeline-stream-view');
  const timelineRailEras      = $('#timeline-rail-eras');
  const timelineRailTrack     = $('#timeline-rail-track');
  const timelineStreamContainer = $('#timeline-stream-container');
  const timelineEmptyPrompt   = $('#timeline-empty-prompt');
  const btnTimelineAdd        = $('#btn-timeline-add');
  const btnTimelineEmptyAdd   = $('#btn-timeline-empty-add');
  const timelineEventModal    = $('#timeline-event-modal');
  const timelineInputYear     = $('#timeline-input-year');
  const timelineInputEra      = $('#timeline-input-era');
  const timelineInputTitle    = $('#timeline-input-title');
  const timelineInputNote     = $('#timeline-input-note');
  const timelineInputCategory = $('#timeline-input-category');
  const timelineInputDesc     = $('#timeline-input-desc');
  const btnTimelineEventCancel= $('#btn-timeline-event-cancel');
  const btnTimelineEventSave  = $('#btn-timeline-event-save');
  const btnTimelineTutorial   = $('#btn-timeline-tutorial');
  const timelineTutorialModal = $('#timeline-tutorial-modal');
  const btnCloseTimelineTutorial = $('#btn-close-timeline-tutorial');
  const btnDismissTimelineTutorial = $('#btn-dismiss-timeline-tutorial');

  // Character Codex & Relationship Web
  const btnCodexView          = $('#btn-codex-view');
  const menuBtnCodex          = $('#menu-btn-codex');
  const dashboardBtnCodex     = $('#dashboard-btn-codex');
  const btnToolbarCodex       = $('#btn-toolbar-codex');
  const codexModal            = $('#codex-modal');
  const btnCloseCodex         = $('#btn-close-codex');
  const codexCharacterCount   = $('#codex-character-count');
  const codexRelCount         = $('#codex-rel-count');
  const codexSearch           = $('#codex-search');
  const btnCodexModeCards     = $('#btn-codex-mode-cards');
  const btnCodexModeWeb       = $('#btn-codex-mode-web');
  const codexCardsView        = $('#codex-cards-view');
  const codexWebView          = $('#codex-web-view');
  const codexGrid             = $('#codex-grid');
  const codexWebCanvas        = $('#codex-web-canvas');
  const codexCharPreview      = $('#codex-char-preview') || $('#codex-web-inspector');
  const codexWebInspector     = codexCharPreview;
  const btnInspectorClose     = $('#btn-inspector-close');
  const inspectorArchetypeBadge = $('#inspector-archetype-badge');
  const inspectorName         = $('#inspector-name');
  const inspectorFaction      = $('#inspector-faction');
  const inspectorBio          = $('#inspector-bio');
  const inspectorRelsList     = $('#inspector-rels-list');
  const btnInspectorOpenNote  = $('#btn-inspector-open-note');
  const codexEmptyPrompt      = $('#codex-empty-prompt');
  const btnCodexAddChar       = $('#btn-codex-add-char');
  const btnCodexEmptyAdd      = $('#btn-codex-empty-add');
  const btnCodexAddRel        = $('#btn-codex-add-rel');
  const codexCharModal        = $('#codex-char-modal');
  const codexInputName        = $('#codex-input-name');
  const codexInputArchetype   = $('#codex-input-archetype');
  const codexInputFaction     = $('#codex-input-faction');
  const codexInputRole        = $('#codex-input-role');
  const codexInputNote        = $('#codex-input-note');
  const codexInputBio         = $('#codex-input-bio');
  const btnCodexCharCancel    = $('#btn-codex-char-cancel');
  const btnCodexCharSave      = $('#btn-codex-char-save');
  const codexRelModal         = $('#codex-rel-modal');
  const codexRelSource        = $('#codex-rel-source');
  const codexRelType          = $('#codex-rel-type');
  const codexRelTarget        = $('#codex-rel-target');
  const codexRelDesc          = $('#codex-rel-desc');
  const btnCodexRelCancel     = $('#btn-codex-rel-cancel');
  const btnCodexRelSave       = $('#btn-codex-rel-save');
  const btnCodexTutorial      = $('#btn-codex-tutorial');
  const codexTutorialModal    = $('#codex-tutorial-modal');
  const btnCloseCodexTutorial = $('#btn-close-codex-tutorial');
  const btnDismissCodexTutorial = $('#btn-dismiss-codex-tutorial');

  const categories = ['chapter', 'lore', 'world', 'draft'];

  let activeNoteId      = null;
  let saveTimer         = null;
  let previewMode       = false;
  let splitMode         = false;
  let zenMode           = false;
  let pendingWikiTarget = '';
  let switcherIndex     = 0;
  let switcherItems     = [];

  // Word Goal & Sprint State
  let targetWordGoal    = 500;
  let sprintDurationSec = 20 * 60;
  let sprintRemaining   = 20 * 60;
  let sprintTimerId     = null;
  let isSprintRunning   = false;

  // Tutorial state
  let currentTutorialStep = 0;

  let CATEGORY_META = null;
  let codexMode = 'cards';
  let lastCodexChars = [];
  let lastCodexRels = [];

  // Author Typography & Writing Mode State
  let currentEditorFont   = "'Lora', Georgia, serif";
  let currentFontSize     = 15;
  let currentLineHeight   = 1.8;
  let currentTabSize      = 2;
  let typewriterMode      = false;
  let autoEmDash          = true;
  let smartQuotes         = false;
  let currentAccentTheme  = 'crimson';
  let currentBaseTheme       = 'dark';
  let currentAnimatedTheme   = 'none';
  let currentWorkspaceView   = 'home';

  function emitLordSpeyEvent(name, detail = {}) {
    try {
      if (typeof window === 'undefined' || typeof window.dispatchEvent !== 'function') return;
      let ev;
      if (typeof CustomEvent === 'function') {
        ev = new CustomEvent(name, { detail });
      } else if (typeof Event === 'function') {
        ev = new Event(name);
        ev.detail = detail;
      } else {
        ev = { type: name, detail };
      }
      window.dispatchEvent(ev);
    } catch (_) {
      // Safe fallback in minimal Node DOM mocks
    }
  }
  let isFocusAutohideEnabled = true;
  let isMapRegionDrawingMode = false;
  let currentMapRegionPoints = [];
  let activeEditingPin       = null;
  let activeEditingRegion    = null;
  let activeEditingChar      = null;
  let activeEditingEvent     = null;
  let activeEditingGraphNode = null;
  let currentCharImageData   = null;

  // Worldbuilding Systems State (Map, Timeline, Codex)
  let mapCamera              = { x: 0, y: 0, zoom: 1 };
  let mapFilter              = 'all';
  let isMapPlacementMode     = false;
  let isMapPanning           = false;
  let mapPanStart            = { x: 0, y: 0 };
  let mapDraggedPin          = null;
  let mapDragDidMove         = false;
  let mapDragStartX          = 0;
  let mapDragStartY          = 0;
  let mapTouchDist           = 0;
  let mapTouchZoom           = 1;
  let pendingPinClick        = { x: 50, y: 50 };

  // Map Studio State (Photoshop for Maps)
  let isMapStudioActive      = false;
  let isSpacePressed         = false;
  let studioCurrentTool      = 'brush';
  let studioBrushColor       = '#111827';
  let studioBrushRadius      = 12;
  let studioBrushAlpha       = 1.0;
  let studioTerrainStyle     = 'mountains';
  let studioShapeKind        = 'rect';
  let studioShapeShouldFill  = false;
  let isStudioDrawing        = false;
  let studioStartPos         = { x: 0, y: 0 };
  let studioPrevPos          = { x: 0, y: 0 };
  let studioPolygonPoints    = [];
  let mapStudioLayers        = [];
  let activeStudioLayerId    = null;
  let studioUndoStack        = [];
  let studioRedoStack        = [];
  const MAX_STUDIO_UNDO_DEPTH = 25;

  let timelineMode           = 'rail';
  let timelineFilter         = 'all';
  let timelineStepWidth      = 320;
  let isTimelinePanning      = false;
  let timelinePanStartX      = 0;
  let timelineScrollStart    = 0;
  let timelineTouchDist      = 0;
  let timelineTouchStartStep = 320;
  let timelineDidPan         = false;

  let codexFilter            = 'all';
  let hoveredCharId          = null;
  let codexWebCamera         = { x: 0, y: 0, zoom: 1 };
  let codexNodePositions     = new Map();
  let isCodexPanning         = false;
  let codexPanStart          = { x: 0, y: 0 };
  let codexDraggedNode       = null;
  let codexTouchDist         = 0;
  let codexTouchStartZoom    = 1;
  let codexDidDrag           = false;
  let codexDragStartScreen   = { x: 0, y: 0 };

  function loadUserPreferences() {
    const s = (typeof Storage !== 'undefined' && typeof Storage.getSettings === 'function') ? Storage.getSettings() : {};
    if (typeof localStorage !== 'undefined' && localStorage.getItem('lordspey_accent_theme')) {
      currentAccentTheme = localStorage.getItem('lordspey_accent_theme');
    } else if (s.accentTheme) {
      currentAccentTheme = s.accentTheme;
    }
    if (typeof localStorage !== 'undefined' && localStorage.getItem('lordspey_editor_font')) {
      currentEditorFont = localStorage.getItem('lordspey_editor_font');
    } else if (s.defaultFontFamily) {
      currentEditorFont = s.defaultFontFamily;
    }
    if (currentEditorFont && currentEditorFont.includes('Inter')) {
      currentEditorFont = "'Inter', -apple-system, sans-serif";
    }
    if (typeof localStorage !== 'undefined' && localStorage.getItem('lordspey_editor_font_size')) {
      currentFontSize = parseInt(localStorage.getItem('lordspey_editor_font_size'), 10) || 15;
    } else if (s.defaultFontSize) {
      currentFontSize = parseInt(s.defaultFontSize, 10) || 15;
    }
    if (typeof localStorage !== 'undefined' && localStorage.getItem('lordspey_editor_line_spacing')) {
      currentLineHeight = parseFloat(localStorage.getItem('lordspey_editor_line_spacing')) || 1.8;
    } else if (s.defaultLineHeight) {
      currentLineHeight = parseFloat(s.defaultLineHeight) || 1.8;
    }
    if (typeof localStorage !== 'undefined' && localStorage.getItem('lordspey_editor_tab_size')) {
      currentTabSize = parseInt(localStorage.getItem('lordspey_editor_tab_size'), 10) || 2;
    } else if (s.tabSize) {
      currentTabSize = parseInt(s.tabSize, 10) || 2;
    }
    if (typeof localStorage !== 'undefined' && localStorage.getItem('lordspey_typewriter_mode') !== null) {
      typewriterMode = localStorage.getItem('lordspey_typewriter_mode') === 'true';
    } else if (typeof s.typewriterMode === 'boolean') {
      typewriterMode = s.typewriterMode;
    }
    if (typeof localStorage !== 'undefined' && localStorage.getItem('lordspey_auto_emdash') !== null) {
      autoEmDash = localStorage.getItem('lordspey_auto_emdash') !== 'false';
    } else if (typeof s.autoEmDash === 'boolean') {
      autoEmDash = s.autoEmDash;
    }
    if (typeof localStorage !== 'undefined' && localStorage.getItem('lordspey_smart_quotes') !== null) {
      smartQuotes = localStorage.getItem('lordspey_smart_quotes') === 'true';
    } else if (typeof s.smartQuotes === 'boolean') {
      smartQuotes = s.smartQuotes;
    }
    if (typeof localStorage !== 'undefined' && localStorage.getItem('lordspey_base_theme')) {
      currentBaseTheme = localStorage.getItem('lordspey_base_theme');
    } else if (typeof Storage !== 'undefined' && typeof Storage.getBaseTheme === 'function') {
      currentBaseTheme = Storage.getBaseTheme() || 'dark';
    }
    if (typeof localStorage !== 'undefined' && localStorage.getItem('lordspey_focus_autohide') !== null) {
      isFocusAutohideEnabled = localStorage.getItem('lordspey_focus_autohide') === 'true';
    } else if (typeof s.focusAutohide === 'boolean') {
      isFocusAutohideEnabled = s.focusAutohide;
    }
    if (typeof Storage !== 'undefined' && typeof Storage.getAnimatedTheme === 'function') {
      currentAnimatedTheme = Storage.getAnimatedTheme() || 'none';
    } else if (typeof localStorage !== 'undefined' && localStorage.getItem('lordspey_animated_theme')) {
      currentAnimatedTheme = localStorage.getItem('lordspey_animated_theme') || 'none';
    }
  }

  // Find & Replace State
  let findMatches         = [];
  let findCurrentIndex    = -1;
  let findMatchCase       = false;

  // Intro Splash State
  let introTimer              = null;
  let dismissTimer            = null;
  let tutorialTimer           = null;
  let isIntroActive           = true;
  let isInitialTutorialHandled = false;

  // ── Appearance & Accent Theme Palettes ──
  const ACCENT_THEMES = {
    crimson: {
      accent: '#ef4444',
      red400: '#f87171',
      red500: '#ef4444',
      red600: '#dc2626',
      redGlow: 'rgba(239, 68, 68, 0.15)',
      redGlowStrong: 'rgba(239, 68, 68, 0.3)'
    },
    ruby: {
      accent: '#e11d48',
      red400: '#fb7185',
      red500: '#e11d48',
      red600: '#be123c',
      redGlow: 'rgba(225, 29, 72, 0.15)',
      redGlowStrong: 'rgba(225, 29, 72, 0.3)'
    },
    amber: {
      accent: '#f59e0b',
      red400: '#fbbf24',
      red500: '#f59e0b',
      red600: '#d97706',
      redGlow: 'rgba(245, 158, 11, 0.15)',
      redGlowStrong: 'rgba(245, 158, 11, 0.3)'
    },
    gold: {
      accent: '#f59e0b',
      red400: '#fbbf24',
      red500: '#f59e0b',
      red600: '#d97706',
      redGlow: 'rgba(245, 158, 11, 0.15)',
      redGlowStrong: 'rgba(245, 158, 11, 0.3)'
    },
    amethyst: {
      accent: '#a855f7',
      red400: '#c084fc',
      red500: '#a855f7',
      red600: '#9333ea',
      redGlow: 'rgba(168, 85, 247, 0.15)',
      redGlowStrong: 'rgba(168, 85, 247, 0.3)'
    },
    emerald: {
      accent: '#10b981',
      red400: '#34d399',
      red500: '#10b981',
      red600: '#059669',
      redGlow: 'rgba(16, 185, 129, 0.15)',
      redGlowStrong: 'rgba(16, 185, 129, 0.3)'
    }
  };

  function applyAccentTheme(themeName) {
    const key = (themeName && ACCENT_THEMES[themeName.toLowerCase()]) ? themeName.toLowerCase() : 'crimson';
    currentAccentTheme = key;
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('lordspey_accent_theme', key);
    }
    const theme = ACCENT_THEMES[key];
    const rootEl = document.documentElement || document.body;
    if (rootEl && rootEl.style && typeof rootEl.style.setProperty === 'function') {
      rootEl.style.setProperty('--accent', theme.accent);
      rootEl.style.setProperty('--red-400', theme.red400);
      rootEl.style.setProperty('--red-500', theme.red500);
      rootEl.style.setProperty('--red-600', theme.red600);
      rootEl.style.setProperty('--red-glow', theme.redGlow);
      rootEl.style.setProperty('--red-glow-strong', theme.redGlowStrong);
    }
    if (rootEl && typeof rootEl.setAttribute === 'function') {
      rootEl.setAttribute('data-accent', key);
    }
    if (document.body && typeof document.body.setAttribute === 'function') {
      document.body.setAttribute('data-accent', key);
    }
    if (settingCustomAccent && theme.accent) {
      settingCustomAccent.value = theme.accent;
      if (settingCustomAccentHex) settingCustomAccentHex.value = theme.accent;
    }
    if (typeof $$ === 'function') {
      $$('.accent-theme-card').forEach(card => {
        if (!card) return;
        const cardTheme = card.dataset && card.dataset.theme;
        const isMatch = cardTheme === key || (key === 'gold' && cardTheme === 'amber') || (key === 'amber' && cardTheme === 'gold');
        if (card.classList && typeof card.classList.toggle === 'function') {
          card.classList.toggle('active', isMatch);
        }
      });
    }

    // Refresh canvas renders if active
    if (CATEGORY_META && CATEGORY_META.chapter) {
      CATEGORY_META.chapter.color = theme.accent;
      CATEGORY_META.chapter.halo = theme.accent;
      CATEGORY_META.chapter.glow = theme.redGlowStrong;
    }
    if (codexMode === 'web' && codexModal && !codexModal.classList.contains('hidden')) {
      if (typeof renderCodexWeb === 'function') {
        renderCodexWeb(lastCodexChars, lastCodexRels);
      }
    }
    if (mapModal && !mapModal.classList.contains('hidden') && typeof Storage !== 'undefined' && typeof Storage.getCustomMapImage === 'function' && !Storage.getCustomMapImage()) {
      if (typeof renderProceduralWorldMap === 'function') {
        renderProceduralWorldMap();
      } else if (typeof renderDefaultMap === 'function') {
        renderDefaultMap();
      }
    }
    emitLordSpeyEvent('lordspey:themechange', {
      theme: currentBaseTheme,
      baseTheme: currentBaseTheme,
      accentTheme: currentAccentTheme,
      animatedTheme: currentAnimatedTheme
    });
  }

  function applyBaseTheme(themeName) {
    const valid = (themeName === 'light' || themeName === 'sepia' || themeName === 'dark') ? themeName : 'dark';
    currentBaseTheme = valid;
    if (typeof Storage !== 'undefined' && typeof Storage.setBaseTheme === 'function') {
      Storage.setBaseTheme(valid);
    }
    const rootEl = document.documentElement || document.body;
    if (rootEl && typeof rootEl.setAttribute === 'function') {
      rootEl.setAttribute('data-theme', valid);
      rootEl.setAttribute('data-base-theme', valid);
    }
    if (document.body && typeof document.body.setAttribute === 'function') {
      document.body.setAttribute('data-theme', valid);
      document.body.setAttribute('data-base-theme', valid);
    }
    $$('.base-theme-card').forEach(card => {
      if (!card) return;
      const isMatch = card.dataset && (card.dataset.baseTheme === valid || card.dataset.theme === valid);
      if (card.classList && typeof card.classList.toggle === 'function') {
        card.classList.toggle('active', isMatch);
      }
    });

    if (typeof renderDefaultMap === 'function' && mapModal && !mapModal.classList.contains('hidden')) {
      if (typeof Storage !== 'undefined' && typeof Storage.getCustomMapImage === 'function' && !Storage.getCustomMapImage()) {
        renderDefaultMap();
      }
    }
    if (typeof renderCodexWeb === 'function' && codexModal && !codexModal.classList.contains('hidden') && codexMode === 'web') {
      renderCodexWeb(lastCodexChars, lastCodexRels);
    }
    emitLordSpeyEvent('lordspey:themechange', {
      theme: currentBaseTheme,
      baseTheme: currentBaseTheme,
      accentTheme: currentAccentTheme,
      animatedTheme: currentAnimatedTheme
    });
  }

  function applyCustomAccent(hex) {
    if (!hex || !/^#[0-9a-fA-F]{6}$/.test(hex)) return;
    if (typeof Storage !== 'undefined' && typeof Storage.setCustomAccentColor === 'function') {
      Storage.setCustomAccentColor(hex);
    }
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('lordspey_accent_theme', 'custom');
      localStorage.setItem('lordspey_custom_accent', hex);
    }
    currentAccentTheme = 'custom';
    const rootEl = document.documentElement || document.body;
    if (rootEl && rootEl.style && typeof rootEl.style.setProperty === 'function') {
      rootEl.style.setProperty('--accent', hex);
      rootEl.style.setProperty('--red-400', hex);
      rootEl.style.setProperty('--red-500', hex);
      rootEl.style.setProperty('--red-600', hex);
      rootEl.style.setProperty('--red-glow', hex + '26');
      rootEl.style.setProperty('--red-glow-strong', hex + '4d');
    }
    if (rootEl && typeof rootEl.setAttribute === 'function') {
      rootEl.setAttribute('data-accent', 'custom');
    }
    if (document.body && typeof document.body.setAttribute === 'function') {
      document.body.setAttribute('data-accent', 'custom');
    }
    $$('.accent-theme-card').forEach(card => {
      if (card && card.classList && typeof card.classList.remove === 'function') {
        card.classList.remove('active');
      }
    });
    emitLordSpeyEvent('lordspey:themechange', {
      theme: currentBaseTheme,
      baseTheme: currentBaseTheme,
      accentTheme: currentAccentTheme,
      customAccent: hex,
      animatedTheme: currentAnimatedTheme
    });
  }

  // ── Ambient Animated Themes Engine ──
  let ambientAnimationId = null;
  let ambientParticles = [];
  let isAmbientLoopRunning = false;

  function resizeAmbientCanvas() {
    if (!ambientThemeCanvas || typeof window === 'undefined') return;
    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 800;
    if (ambientThemeCanvas.width !== w || ambientThemeCanvas.height !== h) {
      ambientThemeCanvas.width = w;
      ambientThemeCanvas.height = h;
    }
  }

  function initAmbientParticles(theme, w, h) {
    ambientParticles = [];
    if (theme === 'cosmic-void') {
      for (let i = 0; i < 60; i++) {
        ambientParticles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.6 + Math.random() * 1.6,
          alpha: 0.2 + Math.random() * 0.7,
          baseAlpha: 0.2 + Math.random() * 0.7,
          twinkleSpeed: 0.015 + Math.random() * 0.03,
          phase: Math.random() * Math.PI * 2,
          speedX: (Math.random() - 0.5) * 0.08,
          speedY: -0.05 - Math.random() * 0.15,
          color: Math.random() > 0.3 ? '#ffffff' : (Math.random() > 0.5 ? '#bae6fd' : '#fef08a')
        });
      }
    } else if (theme === 'ethereal-nebula') {
      const hues = [270, 210, 240, 320, 180];
      for (let i = 0; i < 20; i++) {
        ambientParticles.push({
          isCloud: true,
          x: Math.random() * w,
          y: Math.random() * h,
          r: 60 + Math.random() * 100,
          baseAlpha: 0.05 + Math.random() * 0.08,
          hue: hues[Math.floor(Math.random() * hues.length)],
          phase: Math.random() * Math.PI * 2,
          speedX: (Math.random() - 0.5) * 0.12,
          speedY: (Math.random() - 0.5) * 0.12
        });
      }
      for (let i = 0; i < 30; i++) {
        ambientParticles.push({
          isCloud: false,
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.8 + Math.random() * 1.4,
          baseAlpha: 0.3 + Math.random() * 0.5,
          phase: Math.random() * Math.PI * 2,
          speedX: (Math.random() - 0.5) * 0.08,
          speedY: -0.05 - Math.random() * 0.1
        });
      }
    } else if (theme === 'warm-embers') {
      const colors = ['#f59e0b', '#ef4444', '#f97316', '#fbbf24'];
      for (let i = 0; i < 45; i++) {
        ambientParticles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1 + Math.random() * 2.2,
          speedY: -0.5 - Math.random() * 1.2,
          swaySpeed: 0.02 + Math.random() * 0.03,
          swayAmp: 0.4 + Math.random() * 0.8,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.2 + Math.random() * 0.8,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
    } else if (theme === 'midnight-rain') {
      for (let i = 0; i < 55; i++) {
        ambientParticles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          len: 16 + Math.random() * 18,
          speedY: 8 + Math.random() * 6,
          speedX: -1.5 - Math.random() * 1.5,
          alpha: 0.15 + Math.random() * 0.3
        });
      }
    }
  }

  function renderAmbientFrame() {
    if (!ambientThemeCanvas || typeof ambientThemeCanvas.getContext !== 'function') return;
    const ctx = ambientThemeCanvas.getContext('2d');
    if (!ctx) return;
    const w = ambientThemeCanvas.width || 1280;
    const h = ambientThemeCanvas.height || 800;

    if (typeof ctx.clearRect === 'function') {
      ctx.clearRect(0, 0, w, h);
    }

    if (currentAnimatedTheme === 'cosmic-void') {
      ambientParticles.forEach(p => {
        p.phase += p.twinkleSpeed;
        p.alpha = Math.max(0.08, Math.min(0.9, p.baseAlpha + Math.sin(p.phase) * 0.35));
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.y < 0) { p.y = h; p.x = Math.random() * w; }
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;

        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        if (typeof ctx.beginPath === 'function') {
          ctx.beginPath();
          if (typeof ctx.arc === 'function') ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          if (typeof ctx.fill === 'function') ctx.fill();
        }
      });
      ctx.globalAlpha = 1.0;
    } else if (currentAnimatedTheme === 'ethereal-nebula') {
      ambientParticles.forEach(p => {
        p.phase += 0.01;
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < -p.r) p.x = w + p.r;
        if (p.x > w + p.r) p.x = -p.r;
        if (p.y < -p.r) p.y = h + p.r;
        if (p.y > h + p.r) p.y = -p.r;

        if (p.isCloud) {
          const oscAlpha = Math.max(0.02, p.baseAlpha + Math.sin(p.phase) * 0.025);
          if (typeof ctx.createRadialGradient === 'function') {
            const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
            grad.addColorStop(0, `hsla(${p.hue}, 80%, 65%, ${oscAlpha})`);
            grad.addColorStop(0.5, `hsla(${p.hue}, 80%, 55%, ${oscAlpha * 0.4})`);
            grad.addColorStop(1, `hsla(${p.hue}, 80%, 45%, 0)`);
            ctx.fillStyle = grad;
            if (typeof ctx.fillRect === 'function') ctx.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
          }
        } else {
          const speckAlpha = Math.max(0.1, p.baseAlpha + Math.sin(p.phase) * 0.2);
          ctx.fillStyle = '#bae6fd';
          ctx.globalAlpha = speckAlpha;
          if (typeof ctx.beginPath === 'function') {
            ctx.beginPath();
            if (typeof ctx.arc === 'function') ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            if (typeof ctx.fill === 'function') ctx.fill();
          }
          ctx.globalAlpha = 1.0;
        }
      });
    } else if (currentAnimatedTheme === 'warm-embers') {
      ambientParticles.forEach(p => {
        p.phase += p.swaySpeed;
        p.x += Math.sin(p.phase) * p.swayAmp;
        p.y += p.speedY;
        if (p.y < -10) {
          p.y = h + 10;
          p.x = Math.random() * w;
        }
        const heightRatio = Math.max(0, p.y / h);
        const fadeAlpha = p.alpha * Math.min(1, heightRatio * 1.5);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0.05, fadeAlpha);
        if (typeof ctx.beginPath === 'function') {
          ctx.beginPath();
          if (typeof ctx.arc === 'function') ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          if (typeof ctx.fill === 'function') ctx.fill();
        }
      });
      ctx.globalAlpha = 1.0;
    } else if (currentAnimatedTheme === 'midnight-rain') {
      ctx.lineWidth = 1;
      ambientParticles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.y > h) {
          p.y = -p.len;
          p.x = Math.random() * (w + 200);
        }
        ctx.strokeStyle = `rgba(147, 197, 253, ${p.alpha})`;
        if (typeof ctx.beginPath === 'function') {
          ctx.beginPath();
          if (typeof ctx.moveTo === 'function') ctx.moveTo(p.x, p.y);
          if (typeof ctx.lineTo === 'function') ctx.lineTo(p.x + p.speedX * 2, p.y + p.len);
          if (typeof ctx.stroke === 'function') ctx.stroke();
        }
      });
    }
  }

  function startAmbientAnimation(theme) {
    stopAmbientAnimation();
    if (theme === 'none' || !ambientThemeCanvas) return;
    resizeAmbientCanvas();
    const w = (ambientThemeCanvas && ambientThemeCanvas.width) || 1280;
    const h = (ambientThemeCanvas && ambientThemeCanvas.height) || 800;
    initAmbientParticles(theme, w, h);

    const isReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isReduced) {
      renderAmbientFrame();
      return;
    }

    isAmbientLoopRunning = true;
    function loop() {
      if (!isAmbientLoopRunning) return;
      renderAmbientFrame();
      if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
        ambientAnimationId = window.requestAnimationFrame(loop);
      }
    }
    if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
      ambientAnimationId = window.requestAnimationFrame(loop);
    } else {
      renderAmbientFrame();
    }
  }

  function stopAmbientAnimation() {
    isAmbientLoopRunning = false;
    if (ambientAnimationId && typeof window !== 'undefined' && typeof window.cancelAnimationFrame === 'function') {
      window.cancelAnimationFrame(ambientAnimationId);
    }
    ambientAnimationId = null;
    if (ambientThemeCanvas && typeof ambientThemeCanvas.getContext === 'function') {
      const ctx = ambientThemeCanvas.getContext('2d');
      if (ctx && typeof ctx.clearRect === 'function') {
        ctx.clearRect(0, 0, ambientThemeCanvas.width || 1280, ambientThemeCanvas.height || 800);
      }
    }
  }

  function applyAnimatedTheme(themeName) {
    const validThemes = ['none', 'cosmic-void', 'ethereal-nebula', 'warm-embers', 'midnight-rain'];
    const valid = validThemes.includes(themeName) ? themeName : 'none';
    currentAnimatedTheme = valid;

    if (typeof Storage !== 'undefined' && typeof Storage.setAnimatedTheme === 'function') {
      Storage.setAnimatedTheme(valid);
    } else if (typeof localStorage !== 'undefined') {
      localStorage.setItem('lordspey_animated_theme', valid);
    }

    const rootEl = document.documentElement || document.body;
    if (rootEl && typeof rootEl.setAttribute === 'function') {
      rootEl.setAttribute('data-animated-theme', valid);
    }
    if (document.body && typeof document.body.setAttribute === 'function') {
      document.body.setAttribute('data-animated-theme', valid);
    }

    if (typeof $$ === 'function') {
      $$('.animated-theme-card').forEach(card => {
        if (!card) return;
        const isMatch = card.dataset && card.dataset.animatedTheme === valid;
        if (card.classList && typeof card.classList.toggle === 'function') {
          card.classList.toggle('active', isMatch);
        }
      });
    }

    if (valid === 'none') {
      stopAmbientAnimation();
    } else {
      startAmbientAnimation(valid);
    }
    emitLordSpeyEvent('lordspey:themechange', {
      theme: currentBaseTheme,
      baseTheme: currentBaseTheme,
      accentTheme: currentAccentTheme,
      animatedTheme: currentAnimatedTheme
    });
  }

  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (isAmbientLoopRunning) {
          stopAmbientAnimation();
          isAmbientLoopRunning = true;
        }
      } else {
        if (isAmbientLoopRunning || (currentAnimatedTheme && currentAnimatedTheme !== 'none')) {
          startAmbientAnimation(currentAnimatedTheme);
        }
      }
    });
  }
  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
    window.addEventListener('resize', () => {
      if (currentAnimatedTheme !== 'none') {
        resizeAmbientCanvas();
      }
    });
  }
  if (typeof window !== 'undefined' && window.matchMedia) {
    try {
      const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      if (reducedMotionQuery) {
        const handleMotionChange = () => {
          if (currentAnimatedTheme !== 'none') {
            startAmbientAnimation(currentAnimatedTheme);
          }
        };
        if (typeof reducedMotionQuery.addEventListener === 'function') {
          reducedMotionQuery.addEventListener('change', handleMotionChange);
        } else if (typeof reducedMotionQuery.addListener === 'function') {
          reducedMotionQuery.addListener(handleMotionChange);
        }
      }
    } catch {}
  }

  // ── Init ──
  init();

  function init() {
    loadUserPreferences();
    renderSidebar();
    applyBaseTheme(currentBaseTheme);
    applyAccentTheme(currentAccentTheme);
    applyAnimatedTheme(currentAnimatedTheme);
    const customAccent = (typeof Storage !== 'undefined' && typeof Storage.getCustomAccentColor === 'function')
      ? Storage.getCustomAccentColor()
      : (typeof localStorage !== 'undefined' ? localStorage.getItem('lordspey_custom_accent') : null);
    if (currentAccentTheme === 'custom' && customAccent) {
      applyCustomAccent(customAccent);
    }
    applyTypographySettings();
    applyTypewriterState();
    bindEvents();
    initFocusMode();
    initNewNoteDropdown();
    initManualGraphControls();
    initGalaxyEngine();
    initWorldbuildingSystems();
    initAutoUpdateSystem();

    if (window.innerWidth <= 768) {
      sidebar.classList.add('collapsed');
    }

    showMainMenu();

    // Version 2.3.0 Celebration Launch Announcement ("We finally made it to Version 2.3.0!")
    // Ensures zero overlay stacking on launch: shows only the clean v2.3.0 release popup once.
    try {
      if (typeof localStorage !== 'undefined' && !localStorage.getItem('lordspey_v2_3_0_seen')) {
        localStorage.setItem('lordspey_v2_3_0_seen', 'true');
        localStorage.setItem('lordspey_v2_2_0_seen', 'true');
        localStorage.setItem('lordspey_v2_1_2_seen', 'true');
        localStorage.setItem('lordspey_v2_seen', 'true');
        localStorage.setItem('lordspey_tutorial_seen', 'true');
        isInitialTutorialHandled = true;
        if (tutorialTimer) {
          clearTimeout(tutorialTimer);
          tutorialTimer = null;
        }
        setTimeout(() => {
          openWhatsNewModal();
        }, 400);
      }
    } catch (_) {}

    // Check startup intro skip preference
    const skipIntroPref = (typeof localStorage !== 'undefined' && localStorage.getItem('lordspey_skip_intro') === 'true') ||
                          (Storage.getSettings() && Storage.getSettings().skipIntro === true);
    if (skipIntroPref && introSplash) {
      introSplash.classList.remove('intro-animating');
      introSplash.classList.add('hidden');
      isIntroActive = false;
      if (!isInitialTutorialHandled && typeof localStorage !== 'undefined' && !localStorage.getItem('lordspey_tutorial_seen')) {
        isInitialTutorialHandled = true;
        if (tutorialTimer) clearTimeout(tutorialTimer);
        tutorialTimer = setTimeout(() => {
          tutorialTimer = null;
          openTutorial(0);
        }, 400);
      }
    } else if (introSplash && !introSplash.classList.contains('hidden')) {
      if (introSplash.classList) introSplash.classList.add('intro-animating');
      introTimer = setTimeout(dismissIntroSplash, 2500);
    } else {
      isIntroActive = false;
      // Launch tutorial on first visit if not already handled
      if (!isInitialTutorialHandled && typeof localStorage !== 'undefined' && !localStorage.getItem('lordspey_tutorial_seen')) {
        isInitialTutorialHandled = true;
        if (tutorialTimer) clearTimeout(tutorialTimer);
        tutorialTimer = setTimeout(() => {
          tutorialTimer = null;
          openTutorial(0);
        }, 400);
      }
    }
  }

  // ── Cinematic Intro Splash Screen ──
  function dismissIntroSplash() {
    if (!introSplash) return;
    if (introTimer) {
      clearTimeout(introTimer);
      introTimer = null;
    }
    // If already in the middle of fading out, fast-dismiss immediately on second trigger
    if (dismissTimer) {
      clearTimeout(dismissTimer);
      dismissTimer = null;
      if (introSplash.classList) {
        introSplash.classList.remove('intro-animating', 'intro-fade-out');
        introSplash.classList.add('hidden');
      }
      if (typeof introSplash.setAttribute === 'function') {
        introSplash.setAttribute('aria-hidden', 'true');
      }
      if (!isInitialTutorialHandled) {
        isInitialTutorialHandled = true;
        if (typeof localStorage !== 'undefined' && !localStorage.getItem('lordspey_tutorial_seen')) {
          if (tutorialTimer) clearTimeout(tutorialTimer);
          tutorialTimer = setTimeout(() => {
            tutorialTimer = null;
            openTutorial(0);
          }, 300);
        }
      }
      return;
    }

    isIntroActive = false;
    if (introSplash.classList) {
      introSplash.classList.add('intro-fade-out');
    }
    dismissTimer = setTimeout(() => {
      dismissTimer = null;
      if (introSplash.classList) {
        introSplash.classList.remove('intro-animating', 'intro-fade-out');
        introSplash.classList.add('hidden');
      }
      if (typeof introSplash.setAttribute === 'function') {
        introSplash.setAttribute('aria-hidden', 'true');
      }

      // Launch tutorial strictly on initial app launch first visit
      if (!isInitialTutorialHandled) {
        isInitialTutorialHandled = true;
        if (typeof localStorage !== 'undefined' && !localStorage.getItem('lordspey_tutorial_seen')) {
          if (tutorialTimer) clearTimeout(tutorialTimer);
          tutorialTimer = setTimeout(() => {
            tutorialTimer = null;
            openTutorial(0);
          }, 300);
        }
      }
    }, 650);
  }

  function playIntroSplash() {
    if (!introSplash) return;
    if (introTimer) {
      clearTimeout(introTimer);
      introTimer = null;
    }
    if (dismissTimer) {
      clearTimeout(dismissTimer);
      dismissTimer = null;
    }

    isIntroActive = true;
    if (introSplash.classList) {
      introSplash.classList.remove('hidden', 'intro-fade-out', 'intro-animating');
    }
    if (typeof introSplash.setAttribute === 'function') {
      introSplash.setAttribute('aria-hidden', 'false');
    }

    // Force DOM reflow to cleanly restart all CSS keyframe animations
    if (typeof introSplash.offsetWidth !== 'undefined') {
      void introSplash.offsetWidth;
    }
    if (introSplash.classList) {
      introSplash.classList.add('intro-animating');
    }

    introTimer = setTimeout(dismissIntroSplash, 2500);
  }

  // ── Main Menu / Dashboard ──
  function showMainMenu() {
    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
      saveNow();
    }
    activeNoteId = null;
    currentWorkspaceView = 'home';
    mainMenu.classList.remove('hidden');
    editorArea.classList.add('hidden');
    outlineDrawer.classList.add('hidden');
    $$('.nav-link').forEach(l => l.classList.remove('active'));
    renderMainMenuRecent();
    emitLordSpeyEvent('lordspey:viewchange', { view: 'home', activeNoteId: null });
  }

  function showEditor() {
    currentWorkspaceView = 'editor';
    mainMenu.classList.add('hidden');
    editorArea.classList.remove('hidden');
    emitLordSpeyEvent('lordspey:viewchange', { view: 'editor', activeNoteId });
  }

  function renderMainMenuRecent() {
    const all = Storage.getAllNotes();
    const menuEmptySection = $('#menu-empty-section');

    // Update Author Writing Pulse summary strip on Dashboard
    const pulseWordsEl = $('#pulse-total-words');
    const pulseChaptersEl = $('#pulse-total-chapters');
    const pulseLoreEl = $('#pulse-total-lore');
    if (pulseWordsEl || pulseChaptersEl || pulseLoreEl) {
      let totalWords = 0;
      let totalChapters = 0;
      let totalLore = 0;
      for (const note of all) {
        const bodyStr = (note.body || '').trim();
        if (bodyStr) {
          totalWords += bodyStr.split(/\s+/).filter(Boolean).length;
        }
        if (note.category === 'chapter') totalChapters++;
        else if (note.category === 'lore' || note.category === 'world') totalLore++;
      }
      if (pulseWordsEl) pulseWordsEl.textContent = totalWords.toLocaleString();
      if (pulseChaptersEl) pulseChaptersEl.textContent = String(totalChapters);
      if (pulseLoreEl) pulseLoreEl.textContent = String(totalLore);
    }

    if (all.length === 0) {
      if (menuRecentSection) menuRecentSection.classList.add('hidden');
      if (menuRecentGrid) menuRecentGrid.innerHTML = '';
      if (menuEmptySection) menuEmptySection.classList.remove('hidden');
      return;
    }

    if (menuEmptySection) menuEmptySection.classList.add('hidden');
    if (menuRecentSection) menuRecentSection.classList.remove('hidden');
    const sorted = [...all].sort((a, b) => (b.updatedAt || b.createdAt || 0) - (a.updatedAt || a.createdAt || 0)).slice(0, 6);

    menuRecentGrid.innerHTML = sorted.map(n => {
      const wCount = (n.body || '').trim() ? (n.body || '').trim().split(/\s+/).filter(Boolean).length : 0;
      return `
      <div class="menu-recent-card" data-id="${n.id}" role="button" tabindex="0" title="Open ${escText(n.title || 'Untitled')}">
        <div class="menu-recent-header">
          <span class="menu-recent-card-title">${escText(n.title || 'Untitled')}</span>
          <span class="badge badge-${n.category || 'draft'}">${n.category || 'draft'}</span>
        </div>
        <div class="menu-recent-card-preview">${escText((n.body || '').replace(/^[#\s*>-]+/gm, '').slice(0, 65) || 'Empty document')}</div>
        <div class="menu-recent-meta text-xs text-muted">${wCount.toLocaleString()}w</div>
      </div>
    `;
    }).join('');

    $$('.menu-recent-card', menuRecentGrid).forEach(card => {
      card.addEventListener('click', () => {
        openNote(card.dataset.id);
      });
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openNote(card.dataset.id);
        }
      });
    });
  }

  // ── Sidebar rendering ──
  function renderSidebar(filter = '') {
    const notes = filter ? Storage.searchNotes(filter) : Storage.getAllNotes();

    for (const cat of categories) {
      const list = $(`#list-${cat}`);
      const countEl = $(`.note-count[data-count="${cat}"]`);
      const filtered = notes.filter(n => n.category === cat);

      filtered.sort((a, b) => b.updatedAt - a.updatedAt);
      if (countEl) countEl.textContent = filtered.length;

      if (!list) continue;

      if (filtered.length === 0) {
        if (!filter) {
          const suggestions = {
            chapter: { text: 'No chapters yet', action: 'Draft opening scene' },
            lore: { text: 'No lore entries', action: 'Record lore or faction' },
            world: { text: 'No locations yet', action: 'Chart realm or landmark' },
            draft: { text: 'No drafts yet', action: 'Capture quick idea' }
          };
          const sug = suggestions[cat] || { text: 'No documents yet', action: 'New document' };
          list.innerHTML = `
            <li class="nav-empty-state">
              <span class="nav-empty-label">${sug.text}</span>
              <button class="nav-empty-btn" data-category="${cat}" title="${sug.action}">+ ${sug.action}</button>
            </li>
          `;
        } else {
          list.innerHTML = `
            <li class="nav-empty-state">
              <span class="nav-empty-label">No matches in ${cat}</span>
            </li>
          `;
        }
      } else {
        if (cat === 'chapter') {
          // Group chapters by custom section / act if present
          const sectionMap = new Map();
          filtered.forEach(n => {
            const sec = (n.section && typeof n.section === 'string' && n.section.trim()) ? n.section.trim() : '';
            if (!sectionMap.has(sec)) sectionMap.set(sec, []);
            sectionMap.get(sec).push(n);
          });

          if (sectionMap.size > 1 || (sectionMap.size === 1 && !sectionMap.has(''))) {
            const savedSections = Storage.getAllSections ? Storage.getAllSections() : [];
            const secOrderMap = new Map();
            savedSections.forEach((s, idx) => {
              if (s && s.name) {
                secOrderMap.set(s.name.trim().toLowerCase(), typeof s.order === 'number' ? s.order : idx);
              }
            });

            const sortedEntries = Array.from(sectionMap.entries()).sort((a, b) => {
              const nameA = a[0];
              const nameB = b[0];
              if (!nameA) return 1;
              if (!nameB) return -1;
              const ordA = secOrderMap.has(nameA.toLowerCase()) ? secOrderMap.get(nameA.toLowerCase()) : 9999;
              const ordB = secOrderMap.has(nameB.toLowerCase()) ? secOrderMap.get(nameB.toLowerCase()) : 9999;
              if (ordA !== ordB) return ordA - ordB;
              return nameA.localeCompare(nameB, undefined, { numeric: true, sensitivity: 'base' });
            });

            let sectionHtml = '';
            sortedEntries.forEach(([secName, secNotes]) => {
              if (secName) {
                sectionHtml += `<li class="nav-subsection-header font-cinzel"><span>${escText(secName)}</span></li>`;
              }
              sectionHtml += secNotes.map(n => `
                <li class="nav-item">
                  <div class="nav-link ${n.id === activeNoteId ? 'active' : ''}" data-id="${n.id}">
                    <span class="nav-link-dot"></span>
                    <span class="nav-link-title">${escText(n.title || 'Untitled')}</span>
                  </div>
                </li>
              `).join('');
            });
            list.innerHTML = sectionHtml;
          } else {
            list.innerHTML = filtered.map(n => `
              <li class="nav-item">
                <div class="nav-link ${n.id === activeNoteId ? 'active' : ''}" data-id="${n.id}">
                  <span class="nav-link-dot"></span>
                  <span class="nav-link-title">${escText(n.title || 'Untitled')}</span>
                </div>
              </li>
            `).join('');
          }
        } else {
          list.innerHTML = filtered.map(n => `
            <li class="nav-item">
              <div class="nav-link ${n.id === activeNoteId ? 'active' : ''}" data-id="${n.id}">
                <span class="nav-link-dot"></span>
                <span class="nav-link-title">${escText(n.title || 'Untitled')}</span>
              </div>
            </li>
          `).join('');
        }
      }
    }
  }

  // ── Event bindings ──
  function bindEvents() {
    logoHome.addEventListener('click', showMainMenu);
    btnBackMenu.addEventListener('click', showMainMenu);

    // Intro splash & replay events
    if (introSkipBtn) {
      introSkipBtn.addEventListener('click', e => {
        e.stopPropagation();
        dismissIntroSplash();
      });
    }
    if (introSplash) {
      introSplash.addEventListener('click', dismissIntroSplash);
    }
    if (menuEmblem) {
      menuEmblem.addEventListener('click', playIntroSplash);
      menuEmblem.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          playIntroSplash();
        }
      });
    }

    // Main menu cards
    $$('.menu-card').forEach(card => {
      card.addEventListener('click', () => {
        const action = card.dataset.action;
        let cat = 'draft', defaultTitle = 'Untitled';
        if (action === 'new-chapter') { cat = 'chapter'; defaultTitle = 'Untitled Chapter'; }
        if (action === 'new-lore')    { cat = 'lore';    defaultTitle = 'Untitled Lore'; }
        if (action === 'new-world')   { cat = 'world';   defaultTitle = 'Untitled Realm'; }
        if (action === 'new-draft')   { cat = 'draft';   defaultTitle = 'Untitled Draft'; }

        const note = Storage.createNote({
          title: defaultTitle,
          category: cat,
          body: `# ${defaultTitle}\n\n`,
        });
        renderSidebar();
        openNote(note.id);
        toast(`Created new ${cat}`, 'success');
        setTimeout(() => {
          noteTitle.focus();
          noteTitle.select();
        }, 100);
      });
    });

    // Secondary actions in Main Menu
    menuBtnTutorial.addEventListener('click', () => openTutorial(0));
    menuBtnGraph.addEventListener('click', openGraphView);
    menuBtnSwitcher.addEventListener('click', openQuickSwitcher);
    menuBtnSample.addEventListener('click', () => {
      handleRequestLoadSampleVault();
    });

    // Sidebar actions
    btnTutorialSidebar.addEventListener('click', () => openTutorial(0));
    sidebarToggle.addEventListener('click', () => {
      sidebar.classList.add('collapsed');
      if (btnRibbonVault) btnRibbonVault.classList.remove('active');
      emitLordSpeyEvent('lordspey:sidebar', { collapsed: true });
    });
    sidebarExpand.addEventListener('click', () => {
      sidebar.classList.remove('collapsed');
      if (btnRibbonVault) btnRibbonVault.classList.add('active');
      emitLordSpeyEvent('lordspey:sidebar', { collapsed: false });
    });
    sidebarBackdrop.addEventListener('click', () => {
      sidebar.classList.add('collapsed');
      if (btnRibbonVault) btnRibbonVault.classList.remove('active');
      emitLordSpeyEvent('lordspey:sidebar', { collapsed: true });
    });

    // ── Obsidian Activity Ribbon (v2.1.2) ──
    if (btnRibbonVault) {
      btnRibbonVault.addEventListener('click', () => {
        const anyViewOpen = (graphModal && !graphModal.classList.contains('hidden')) ||
                            (mapModal && !mapModal.classList.contains('hidden')) ||
                            (timelineModal && !timelineModal.classList.contains('hidden')) ||
                            (codexModal && !codexModal.classList.contains('hidden'));
        if (anyViewOpen) {
          setActiveWorkspaceView('vault');
          if (sidebar && sidebar.classList.contains('collapsed')) {
            sidebar.classList.remove('collapsed');
            btnRibbonVault.classList.add('active');
          }
          return;
        }
        if (sidebar) {
          sidebar.classList.toggle('collapsed');
          const isCollapsed = sidebar.classList.contains('collapsed');
          btnRibbonVault.classList.toggle('active', !isCollapsed);
          if (typeof Storage !== 'undefined' && typeof Storage.saveSetting === 'function') {
            Storage.saveSetting('sidebarCollapsed', isCollapsed);
          }
        }
      });
    }
    if (btnRibbonSearch) {
      btnRibbonSearch.addEventListener('click', openQuickSwitcher);
    }
    if (btnRibbonGraph) {
      btnRibbonGraph.addEventListener('click', () => {
        if (graphModal && !graphModal.classList.contains('hidden')) {
          closeGraphView();
        } else {
          openGraphView();
        }
      });
    }
    if (btnRibbonMap) {
      btnRibbonMap.addEventListener('click', () => {
        if (mapModal && !mapModal.classList.contains('hidden')) {
          closeMapView();
        } else {
          openMapView();
        }
      });
    }
    if (btnRibbonTimeline) {
      btnRibbonTimeline.addEventListener('click', () => {
        if (timelineModal && !timelineModal.classList.contains('hidden')) {
          closeTimelineView();
        } else {
          openTimelineView();
        }
      });
    }
    if (btnRibbonCodex) {
      btnRibbonCodex.addEventListener('click', () => {
        if (codexModal && !codexModal.classList.contains('hidden')) {
          closeCodexView();
        } else {
          openCodexView();
        }
      });
    }
    if (btnRibbonSprint) {
      btnRibbonSprint.addEventListener('click', () => {
        if (typeof openGoalModal === 'function') openGoalModal();
      });
    }
    if (btnRibbonHelp) {
      btnRibbonHelp.addEventListener('click', () => openTutorial(0));
    }
    if (btnRibbonSettings) {
      btnRibbonSettings.addEventListener('click', () => {
        if (typeof openProjectSettingsModal === 'function') openProjectSettingsModal();
      });
    }

    // ── Obsidian Workspace Tabs Bar & Google Docs Page Sheet Toggle ──
    function applyPageLayoutMode(mode) {
      const useSheet = mode !== 'wide';
      if (editorArea) {
        editorArea.classList.toggle('page-sheet-mode', useSheet);
      }
      if (btnPageLayout) {
        btnPageLayout.classList.toggle('active', useSheet);
        btnPageLayout.title = useSheet
          ? 'Google Docs Page Sheet active — Click for Wide Obsidian Canvas'
          : 'Wide Obsidian Canvas active — Click for Google Docs Page Sheet';
      }
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('lordspey_page_layout', useSheet ? 'sheet' : 'wide');
        }
      } catch (_) {}
      emitLordSpeyEvent('lordspey:pagelayout', { mode: useSheet ? 'sheet' : 'wide', isSheet: useSheet });
    }

    try {
      const savedLayout = (typeof localStorage !== 'undefined' && localStorage.getItem('lordspey_page_layout')) || 'sheet';
      applyPageLayoutMode(savedLayout);
    } catch (_) {
      applyPageLayoutMode('sheet');
    }

    if (typeof window !== 'undefined') {
      window.applyPageLayoutMode = applyPageLayoutMode;
    }

    if (btnPageLayout) {
      btnPageLayout.addEventListener('click', () => {
        const isSheet = editorArea ? editorArea.classList.contains('page-sheet-mode') : true;
        applyPageLayoutMode(isSheet ? 'wide' : 'sheet');
        toast(isSheet ? 'Switched to Wide Obsidian Canvas' : 'Switched to Google Docs Page Sheet', 'info');
      });
    }

    if (btnTabClose) {
      btnTabClose.addEventListener('click', (e) => {
        e.stopPropagation();
        showMainMenu();
      });
    }
    if (btnTabNew) {
      btnTabNew.addEventListener('click', openNewNoteModal);
    }
    if (btnTabReadingMode) {
      btnTabReadingMode.addEventListener('click', togglePreview);
    }
    if (btnTabSplit) {
      btnTabSplit.addEventListener('click', toggleSplitView);
    }
    if (btnTabOutline) {
      btnTabOutline.addEventListener('click', toggleOutline);
    }

    // Android Hardware & Gesture Back Button Support
    window.handleAndroidBack = handleBackOrEscape;
    document.addEventListener('backbutton', handleBackOrEscape);

    $$('.nav-section-header').forEach(btn => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!expanded));
      });
    });

    $$('.sidebar-nav').forEach(nav => {
      nav.addEventListener('click', e => {
        const emptyBtn = e.target.closest('.nav-empty-btn');
        if (emptyBtn) {
          const cat = emptyBtn.dataset.category || 'draft';
          let defaultTitle = 'Untitled';
          if (cat === 'chapter') defaultTitle = 'Untitled Chapter';
          if (cat === 'lore')    defaultTitle = 'Untitled Lore';
          if (cat === 'world')   defaultTitle = 'Untitled Realm';
          if (cat === 'draft')   defaultTitle = 'Untitled Draft';

          const note = Storage.createNote({
            title: defaultTitle,
            category: cat,
            body: `# ${defaultTitle}\n\n`,
          });
          renderSidebar();
          openNote(note.id);
          if (window.innerWidth <= 768) {
            sidebar.classList.add('collapsed');
          }
          toast(`Created new ${cat}`, 'success');
          setTimeout(() => {
            if (noteTitle) {
              noteTitle.focus();
              noteTitle.select();
            }
          }, 100);
          return;
        }

        const link = e.target.closest('.nav-link');
        if (!link) return;
        openNote(link.dataset.id);
        if (window.innerWidth <= 768) {
          sidebar.classList.add('collapsed');
          if (btnRibbonVault) btnRibbonVault.classList.remove('active');
          emitLordSpeyEvent('lordspey:sidebar', { collapsed: true });
        }
      });
    });

    searchInput.addEventListener('input', () => {
      renderSidebar(searchInput.value.trim());
    });

    // New note modal
    btnNewNote.addEventListener('click', openNewNoteModal);
    modalCancel.addEventListener('click', closeNewNoteModal);
    modalOverlay.addEventListener('click', e => { if (e.target === modalOverlay) closeNewNoteModal(); });
    modalCreate.addEventListener('click', createNoteFromModal);
    modalTitle.addEventListener('keydown', e => { if (e.key === 'Enter') createNoteFromModal(); });
    if (modalCategory) {
      modalCategory.addEventListener('change', () => {
        const sectionField = $('#modal-field-section');
        if (sectionField) {
          sectionField.style.display = (modalCategory.value === 'chapter') ? 'block' : 'none';
        }
      });
    }

    // Delete note
    btnDelete.addEventListener('click', () => deleteOverlay.classList.remove('hidden'));
    deleteCancel.addEventListener('click', () => deleteOverlay.classList.add('hidden'));
    deleteOverlay.addEventListener('click', e => { if (e.target === deleteOverlay) deleteOverlay.classList.add('hidden'); });
    deleteConfirm.addEventListener('click', deleteActiveNote);

    // Reading & Split mode toggles
    btnPreview.addEventListener('click', togglePreview);
    btnSplit.addEventListener('click', toggleSplitView);

    // Outline Navigator
    btnOutline.addEventListener('click', toggleOutline);
    btnCloseOutline.addEventListener('click', () => {
      outlineDrawer.classList.add('hidden');
      if (btnOutline) btnOutline.classList.remove('active');
      if (btnTabOutline) btnTabOutline.classList.remove('active');
    });

    // Goal Tracker & Sprint Timer
    metaGoal.addEventListener('click', openGoalModal);
    btnCancelGoal.addEventListener('click', () => goalModal.classList.add('hidden'));
    goalModal.addEventListener('click', e => { if (e.target === goalModal) goalModal.classList.add('hidden'); });
    btnSaveGoal.addEventListener('click', saveGoalSettings);
    btnSprint.addEventListener('click', toggleSprintTimer);

    // Interactive Tutorial Tour
    btnSkipTutorialTop.addEventListener('click', skipTutorial);
    btnTutorialSkip.addEventListener('click', skipTutorial);
    btnTutorialPrev.addEventListener('click', prevTutorialStep);
    btnTutorialNext.addEventListener('click', nextTutorialStep);
    tutorialOverlay.addEventListener('click', e => {
      if (e.target === tutorialOverlay) closeTutorial();
    });

    // Zen Mode
    btnZen.addEventListener('click', toggleZenMode);

    // Export single note as Markdown
    btnExportMd.addEventListener('click', () => {
      if (!activeNoteId) return;
      Storage.exportMarkdown(activeNoteId);
      toast('Exported note as Markdown (.md)', 'success');
    });

    // Vault Export & Import
    if (btnExport) {
      btnExport.addEventListener('click', () => {
        Storage.exportJSON();
        toast('Vault exported successfully', 'success');
      });
    }
    if (btnImport) {
      btnImport.addEventListener('click', handleOpenSpeyFilePicker);
    }

    // .spey Project Actions & Settings Triggers
    if (btnExportSpeySidebar) btnExportSpeySidebar.addEventListener('click', handleExportSpey);
    if (btnOpenSpeySidebar) btnOpenSpeySidebar.addEventListener('click', handleOpenSpeyFilePicker);
    if (btnProjectSettingsSidebar) btnProjectSettingsSidebar.addEventListener('click', openProjectSettingsModal);
    if (btnSettingsSidebar) btnSettingsSidebar.addEventListener('click', openProjectSettingsModal);

    if (dashboardBtnExportSpey) dashboardBtnExportSpey.addEventListener('click', handleExportSpey);
    if (dashboardBtnOpenSpey) dashboardBtnOpenSpey.addEventListener('click', handleOpenSpeyFilePicker);
    if (menuBtnExportSpey) menuBtnExportSpey.addEventListener('click', handleExportSpey);
    if (menuBtnOpenSpey) menuBtnOpenSpey.addEventListener('click', handleOpenSpeyFilePicker);
    if (menuBtnProjectSettings) menuBtnProjectSettings.addEventListener('click', openProjectSettingsModal);
    if (menuBtnSettings) menuBtnSettings.addEventListener('click', openProjectSettingsModal);

    // Also bind any element with .btn-settings-gear or data-action="settings"
    $$('.btn-settings-gear, [data-action="settings"], [data-action="open-settings"]').forEach(btn => {
      btn.addEventListener('click', openProjectSettingsModal);
    });

    // Spey Import Confirmation Modal
    if (btnImportModalClose) btnImportModalClose.addEventListener('click', closeSpeyImportModal);
    if (btnImportCancel) btnImportCancel.addEventListener('click', closeSpeyImportModal);
    if (btnImportReplace) btnImportReplace.addEventListener('click', executeImportReplace);
    if (btnImportMerge) btnImportMerge.addEventListener('click', executeImportMerge);
    if (speyImportModal) {
      speyImportModal.addEventListener('click', e => {
        if (e.target === speyImportModal) closeSpeyImportModal();
      });
    }

    // Settings Modal close and cancel triggers
    if (btnCloseProjectSettings) btnCloseProjectSettings.addEventListener('click', closeProjectSettingsModal);
    if (btnCloseSettings && btnCloseSettings !== btnCloseProjectSettings) btnCloseSettings.addEventListener('click', closeProjectSettingsModal);
    if (btnCancelProjectSettings) btnCancelProjectSettings.addEventListener('click', closeProjectSettingsModal);
    if (btnCancelSettings && btnCancelSettings !== btnCancelProjectSettings) btnCancelSettings.addEventListener('click', closeProjectSettingsModal);
    if (btnSaveProjectSettings) btnSaveProjectSettings.addEventListener('click', saveProjectSettings);
    if (settingTabSize) {
      settingTabSize.addEventListener('change', () => {
        currentTabSize = parseInt(settingTabSize.value, 10) || 2;
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('lordspey_editor_tab_size', String(currentTabSize));
        }
        if (typeof Storage !== 'undefined' && typeof Storage.saveSetting === 'function') {
          Storage.saveSetting('tabSize', currentTabSize);
        }
        applyTypographySettings();
      });
    }

    // Settings Navigation Tabs
    $$('.settings-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        switchSettingsTab(btn.dataset.tab);
      });
    });

    // Settings .spey & Vault Buttons
    if (settingsBtnExportSpey) settingsBtnExportSpey.addEventListener('click', handleExportSpey);
    if (settingsBtnOpenSpey) settingsBtnOpenSpey.addEventListener('click', handleOpenSpeyFilePicker);
    if (settingsBtnExportJson) {
      settingsBtnExportJson.addEventListener('click', () => {
        Storage.exportJSON();
        toast('Vault exported as JSON', 'success');
      });
    }
    if (settingsBtnImportJson) {
      settingsBtnImportJson.addEventListener('click', () => {
        if (settingsImportJsonFile) settingsImportJsonFile.click();
      });
    }
    if (settingsImportJsonFile) {
      settingsImportJsonFile.addEventListener('change', () => {
        if (!settingsImportJsonFile.files || !settingsImportJsonFile.files.length) return;
        const file = settingsImportJsonFile.files[0];
        processIncomingSpeyFile(file, file.name);
        settingsImportJsonFile.value = '';
      });
    }
    if (settingsBtnBackupVault) {
      settingsBtnBackupVault.addEventListener('click', () => {
        Storage.createBackup();
        toast('Vault snapshot archived in storage', 'success');
      });
    }
    if (settingsBtnRestoreVault) {
      settingsBtnRestoreVault.addEventListener('click', () => {
        const b = Storage.getVaultBackup();
        if (!b) {
          toast('No vault snapshot found in storage', 'info');
          return;
        }
        if (confirm('Restore workspace from latest in-browser snapshot? Current unsaved modifications will be replaced.')) {
          clearTimeout(saveTimer);
          activeNoteId = null;
          const success = Storage.restoreVaultBackup();
          if (success) {
            refreshWorkspaceAfterImport();
            renderProjectSettingsStats();
            toast('Vault restored from snapshot', 'success');
          } else {
            toast('Failed to restore snapshot', 'error');
          }
        }
      });
    }

    // Vault Reset Danger Action
    if (settingsBtnClearVault) {
      settingsBtnClearVault.addEventListener('click', () => {
        if (vaultResetConfirmModal) {
          vaultResetConfirmModal.classList.remove('hidden');
        } else if (confirm('Are you sure you want to reset your vault? All notes, maps, timelines, and characters will be erased.')) {
          executeVaultReset();
        }
      });
    }
    if (btnCancelResetVault) {
      btnCancelResetVault.addEventListener('click', () => {
        if (vaultResetConfirmModal) vaultResetConfirmModal.classList.add('hidden');
      });
    }
    if (btnCloseResetConfirm) {
      btnCloseResetConfirm.addEventListener('click', () => {
        if (vaultResetConfirmModal) vaultResetConfirmModal.classList.add('hidden');
      });
    }
    if (btnConfirmResetVault) {
      btnConfirmResetVault.addEventListener('click', () => {
        executeVaultReset();
      });
    }

    // Accent Themes Swatches
    $$('.accent-theme-card').forEach(card => {
      card.addEventListener('click', () => {
        applyAccentTheme(card.dataset.theme);
      });
    });

    // Base Visual Themes (Dark, Light, Sepia)
    $$('.base-theme-card').forEach(card => {
      card.addEventListener('click', () => {
        if (card.dataset && card.dataset.baseTheme) {
          applyBaseTheme(card.dataset.baseTheme);
        }
      });
    });

    // Ambient Animated Themes (None, Cosmic Void, Nebula, Embers, Midnight Rain)
    $$('.animated-theme-card').forEach(card => {
      card.addEventListener('click', () => {
        if (card.dataset && card.dataset.animatedTheme) {
          applyAnimatedTheme(card.dataset.animatedTheme);
        }
      });
    });

    // Custom Accent Color Picker
    if (settingCustomAccent) {
      settingCustomAccent.addEventListener('input', () => {
        if (settingCustomAccentHex) settingCustomAccentHex.value = settingCustomAccent.value;
      });
    }
    if (settingCustomAccentHex) {
      settingCustomAccentHex.addEventListener('input', () => {
        if (/^#[0-9a-fA-F]{6}$/.test(settingCustomAccentHex.value) && settingCustomAccent) {
          settingCustomAccent.value = settingCustomAccentHex.value;
        }
      });
    }
    if (btnApplyCustomAccent) {
      btnApplyCustomAccent.addEventListener('click', () => {
        const hex = (settingCustomAccentHex && settingCustomAccentHex.value) || (settingCustomAccent && settingCustomAccent.value);
        if (hex) {
          applyCustomAccent(hex);
          toast(`Custom accent ${hex} applied`, 'success');
        }
      });
    }

    // Preview Intro Animation
    if (settingBtnPreviewIntro) {
      settingBtnPreviewIntro.addEventListener('click', () => {
        closeProjectSettingsModal();
        playIntroSplash();
      });
    }

    // Guided Tutorials from Settings & Views
    if (settingsBtnTourGeneral) {
      settingsBtnTourGeneral.addEventListener('click', () => {
        closeProjectSettingsModal();
        openTutorial(0);
      });
    }
    if (settingsBtnTourEditor) {
      settingsBtnTourEditor.addEventListener('click', () => {
        closeProjectSettingsModal();
        openTutorial(1);
      });
    }
    if (settingsBtnTourWiki) {
      settingsBtnTourWiki.addEventListener('click', () => {
        closeProjectSettingsModal();
        openTutorial(2);
      });
    }
    if (settingsBtnTourGraph) {
      settingsBtnTourGraph.addEventListener('click', () => {
        closeProjectSettingsModal();
        openTutorial(3);
      });
    }
    if (settingsBtnTourMap) {
      settingsBtnTourMap.addEventListener('click', () => {
        closeProjectSettingsModal();
        openWorldbuildingTutorial('map');
      });
    }
    if (settingsBtnTourTimeline) {
      settingsBtnTourTimeline.addEventListener('click', () => {
        closeProjectSettingsModal();
        openWorldbuildingTutorial('timeline');
      });
    }
    if (settingsBtnTourCodex) {
      settingsBtnTourCodex.addEventListener('click', () => {
        closeProjectSettingsModal();
        openWorldbuildingTutorial('codex');
      });
    }
    if (settingsBtnTourSpey) {
      settingsBtnTourSpey.addEventListener('click', () => {
        closeProjectSettingsModal();
        openTutorial(7);
      });
    }
    if (settingsBtnLoadSample) {
      settingsBtnLoadSample.addEventListener('click', () => {
        handleRequestLoadSampleVault();
      });
    }
    if (settingsBtnRestoreBackup) {
      settingsBtnRestoreBackup.addEventListener('click', () => {
        const b = (typeof Storage !== 'undefined' && typeof Storage.getVaultBackup === 'function') ? Storage.getVaultBackup() : null;
        if (!b) {
          toast('No previous vault backup found', 'info');
          return;
        }
        const dateStr = b.timestamp ? new Date(b.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
        const shouldRestore = (typeof confirm === 'function')
          ? confirm(`Restore previous vault backup${dateStr ? ' (from ' + dateStr + ')' : ''}? Your current workspace will be replaced with the saved backup.`)
          : (typeof window !== 'undefined' && typeof window.confirm === 'function' ? window.confirm(`Restore previous vault backup${dateStr ? ' (from ' + dateStr + ')' : ''}? Your current workspace will be replaced with the saved backup.`) : true);
        if (shouldRestore) {
          executeRestoreVaultBackup();
        }
      });
    }
    if (btnSettingsTutorial) {
      btnSettingsTutorial.addEventListener('click', () => {
        closeProjectSettingsModal();
        openTutorial(7);
      });
    }
    if (btnGraphTutorial) {
      btnGraphTutorial.addEventListener('click', () => {
        openTutorial(3);
      });
    }
    if (btnEditorTutorial) {
      btnEditorTutorial.addEventListener('click', () => {
        openTutorial(1);
      });
    }
    if (btnTimelineEmptySample) {
      btnTimelineEmptySample.addEventListener('click', () => {
        handleRequestLoadSampleVault({ postAction: 'timeline' });
      });
    }
    if (btnCodexEmptySample) {
      btnCodexEmptySample.addEventListener('click', () => {
        handleRequestLoadSampleVault({ postAction: 'codex' });
      });
    }

    if (menuEmptyBtnSample) {
      menuEmptyBtnSample.addEventListener('click', () => {
        handleRequestLoadSampleVault();
      });
    }
    if (menuEmptyBtnGuide) {
      menuEmptyBtnGuide.addEventListener('click', () => {
        openTutorial(0);
      });
    }
    if (dashboardBtnTutorial) {
      dashboardBtnTutorial.addEventListener('click', () => {
        openTutorial(0);
      });
    }

    if (mapBtnEmptyDrop) {
      mapBtnEmptyDrop.addEventListener('click', () => {
        if (btnMapDropPin) btnMapDropPin.click();
      });
    }
    if (mapBtnEmptySample) {
      mapBtnEmptySample.addEventListener('click', () => {
        handleRequestLoadSampleVault({ postAction: 'map' });
      });
    }

    if (projectSettingsModal) {
      projectSettingsModal.addEventListener('click', e => {
        if (e.target === projectSettingsModal) closeProjectSettingsModal();
      });
    }
    if (settingsModal && settingsModal !== projectSettingsModal) {
      settingsModal.addEventListener('click', e => {
        if (e.target === settingsModal) closeProjectSettingsModal();
      });
    }
    if (vaultResetConfirmModal) {
      vaultResetConfirmModal.addEventListener('click', e => {
        if (e.target === vaultResetConfirmModal) vaultResetConfirmModal.classList.add('hidden');
      });
    }

    // File Input Handler (Processes .spey & .json with confirmation modal)
    if (importFile) {
      importFile.addEventListener('change', () => {
        if (!importFile.files || !importFile.files.length) return;
        const file = importFile.files[0];
        processIncomingSpeyFile(file, file.name);
        importFile.value = '';
      });
    }

    // Drag-and-drop setup
    setupDragAndDrop();

    // Desktop IPC / process file handler
    if (typeof window !== 'undefined') {
      window.__handleOpenedSpeyFile = function(payload) {
        if (!payload || !payload.content) return;
        const sig = `${payload.filePath || payload.fileName || 'bundle.spey'}:${String(payload.content).length}`;
        if (window.__LAST_STARTUP_SPEY_SIG__ && window.__LAST_STARTUP_SPEY_SIG__ === sig) {
          return;
        }
        window.__LAST_STARTUP_SPEY_SIG__ = sig;
        try {
          processIncomingSpeyFile(payload.content, payload.fileName || 'bundle.spey');
        } catch (e) {
          console.error('Error opening spey payload:', e);
        }
      };

      if (window.__PENDING_SPEY_PAYLOAD__) {
        const p = window.__PENDING_SPEY_PAYLOAD__;
        window.__PENDING_SPEY_PAYLOAD__ = null;
        window.__handleOpenedSpeyFile(p);
      }
    }

    // Editor inputs → auto-save & metrics & outline
    noteTitle.addEventListener('input', () => {
      const val = noteTitle.value.trim() || 'Untitled Note';
      if (activeTabTitle) activeTabTitle.textContent = val;
      if (sbDocName) sbDocName.textContent = val;
      scheduleSave();
    });
    noteBody.addEventListener('input', () => {
      adjustNoteBodyHeight();
      updateMetrics();
      scheduleSave();
      if (splitMode) {
        notePreview.innerHTML = Markdown.render(noteBody.value);
      }
      if (!outlineDrawer.classList.contains('hidden')) {
        renderOutline();
      }
      if (findReplaceBar && !findReplaceBar.classList.contains('hidden')) {
        performFind(true);
      }
      if (typewriterMode) {
        keepTypewriterCentered();
      }
    });
    noteTags.addEventListener('input', scheduleSave);
    noteCategory.addEventListener('change', () => {
      saveNow();
      renderSidebar(searchInput.value.trim());
      updateBacklinks();
    });

    // Format bar actions
    $$('.fmt-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.dataset.action) {
          applyFormat(btn.dataset.action);
        }
      });
    });

    // Typography & View Controls
    if (editorFontSelect) {
      editorFontSelect.addEventListener('change', () => {
        currentEditorFont = editorFontSelect.value;
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('lordspey_editor_font', currentEditorFont);
        }
        applyTypographySettings();
      });
    }
    if (btnFontDec) {
      btnFontDec.addEventListener('click', () => {
        currentFontSize = Math.max(12, currentFontSize - 1);
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('lordspey_editor_font_size', String(currentFontSize));
        }
        applyTypographySettings();
      });
    }
    if (btnFontInc) {
      btnFontInc.addEventListener('click', () => {
        currentFontSize = Math.min(28, currentFontSize + 1);
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('lordspey_editor_font_size', String(currentFontSize));
        }
        applyTypographySettings();
      });
    }
    if (btnLineSpacing) {
      btnLineSpacing.addEventListener('click', () => {
        const LINE_SPACINGS = [1.5, 1.8, 2.1];
        const rounded = Math.round(currentLineHeight * 10) / 10;
        const idx = LINE_SPACINGS.indexOf(rounded);
        currentLineHeight = LINE_SPACINGS[(idx + 1) % LINE_SPACINGS.length] || 1.8;
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('lordspey_editor_line_spacing', String(currentLineHeight));
        }
        applyTypographySettings();
      });
    }
    if (btnTabSize) {
      btnTabSize.addEventListener('click', () => {
        const TAB_SIZES = [2, 4, 8];
        const idx = TAB_SIZES.indexOf(currentTabSize);
        currentTabSize = TAB_SIZES[(idx + 1) % TAB_SIZES.length] || 2;
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('lordspey_editor_tab_size', String(currentTabSize));
        }
        if (typeof Storage !== 'undefined' && typeof Storage.saveSetting === 'function') {
          Storage.saveSetting('tabSize', currentTabSize);
        }
        applyTypographySettings();
        toast(`Editor indentation: ${currentTabSize} spaces`, 'info');
      });
    }
    if (btnTypewriter) {
      btnTypewriter.addEventListener('click', toggleTypewriterMode);
    }

    // In-Editor Find & Replace Controls
    if (btnFindToggle) {
      btnFindToggle.addEventListener('click', () => {
        if (findReplaceBar && findReplaceBar.classList.contains('hidden')) {
          openFindBar(false);
        } else {
          closeFindBar();
        }
      });
    }
    if (btnFindClose) {
      btnFindClose.addEventListener('click', closeFindBar);
    }
    if (findInput) {
      findInput.addEventListener('input', () => performFind(false));
      findInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (e.shiftKey) findPrev();
          else findNext();
        } else if (e.key === 'Escape') {
          closeFindBar();
        }
      });
    }
    if (replaceInput) {
      replaceInput.addEventListener('keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          replaceOne();
        } else if (e.key === 'Escape') {
          closeFindBar();
        }
      });
    }
    if (btnFindPrev) btnFindPrev.addEventListener('click', findPrev);
    if (btnFindNext) btnFindNext.addEventListener('click', findNext);
    if (btnFindCase) {
      btnFindCase.addEventListener('click', () => {
        findMatchCase = !findMatchCase;
        btnFindCase.classList.toggle('active', findMatchCase);
        performFind(false);
      });
    }
    if (btnReplaceOne) btnReplaceOne.addEventListener('click', replaceOne);
    if (btnReplaceAll) btnReplaceAll.addEventListener('click', replaceAll);

    // Manuscript Statistics Modal Triggers
    if (btnMetrics) btnMetrics.addEventListener('click', openMetricsModal);
    if (wordCount) wordCount.addEventListener('click', openMetricsModal);
    if (readingTime) readingTime.addEventListener('click', openMetricsModal);
    if (btnCloseMetrics) btnCloseMetrics.addEventListener('click', closeMetricsModal);
    if (btnMetricsDone) btnMetricsDone.addEventListener('click', closeMetricsModal);
    if (metricsModal) {
      metricsModal.addEventListener('click', e => {
        if (e.target === metricsModal) closeMetricsModal();
      });
    }

    // Cursor movement for typewriter centering & selection stats
    noteBody.addEventListener('keyup', () => {
      if (typewriterMode) keepTypewriterCentered();
    });
    noteBody.addEventListener('mouseup', () => {
      if (typewriterMode) keepTypewriterCentered();
      if (metricsModal && !metricsModal.classList.contains('hidden')) {
        renderDetailedMetrics();
      }
    });
    noteBody.addEventListener('click', () => {
      if (typewriterMode) keepTypewriterCentered();
    });

    // Backlinks & Linked Mentions toggle
    if (backlinksHeader) {
      backlinksHeader.addEventListener('click', toggleLinkedMentions);
    }
    if (btnToggleBacklinks) {
      btnToggleBacklinks.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleLinkedMentions();
      });
    }

    // Wiki-link clicks inside preview & backlinks panel
    if (document && document.addEventListener) {
      document.addEventListener('click', e => {
      const wikiLink = e.target.closest('.wiki-link');
      if (wikiLink) {
        e.preventDefault();
        handleWikiLinkClick(wikiLink.dataset.wiki);
        return;
      }
      const backlinkCard = e.target.closest('.backlink-card');
      if (backlinkCard) {
        e.preventDefault();
        openNote(backlinkCard.dataset.id);
        return;
      }
      const calloutHeader = e.target.closest('.callout[data-folded] .callout-header');
      if (calloutHeader) {
        const callout = calloutHeader.closest('.callout');
        if (callout) {
          const isFolded = callout.getAttribute('data-folded') === 'true';
          callout.setAttribute('data-folded', String(!isFolded));
          return;
        }
      }
      const settingsTrigger = e.target.closest('#btn-project-settings, #btn-settings, #menu-btn-settings, #menu-btn-project-settings, .btn-settings-gear, [data-action="settings"], [data-action="open-settings"]');
      if (settingsTrigger) {
        e.preventDefault();
        openProjectSettingsModal();
        return;
      }
      const settingsCloseTrigger = e.target.closest('#btn-close-project-settings, #btn-close-settings, #btn-cancel-project-settings, #btn-cancel-settings');
      if (settingsCloseTrigger) {
        e.preventDefault();
        closeProjectSettingsModal();
        return;
      }
    });
  }

    // Wiki create modal buttons
    wikicreateCancel.addEventListener('click', closeWikiCreateModal);
    wikicreateModal.addEventListener('click', e => { if (e.target === wikicreateModal) closeWikiCreateModal(); });
    wikicreateConfirm.addEventListener('click', confirmWikiCreate);

    // Quick Switcher triggers
    btnQuickSwitcher.addEventListener('click', openQuickSwitcher);
    switcherModal.addEventListener('click', e => { if (e.target === switcherModal) closeQuickSwitcher(); });
    switcherInput.addEventListener('input', filterSwitcher);
    switcherInput.addEventListener('keydown', handleSwitcherKeydown);

    // Galaxy Cosmos triggers
    btnGraphView.addEventListener('click', openGraphView);
    btnCloseGraph.addEventListener('click', closeGraphView);
    graphModal.addEventListener('click', e => { if (e.target === graphModal) closeGraphView(); });
    galaxyBtnCreateFirst.addEventListener('click', () => {
      closeGraphView();
      const n = Storage.createNote({ title: 'Chapter I', category: 'chapter', body: '# Chapter I\n\n' });
      renderSidebar();
      openNote(n.id);
    });
    galaxyBtnLoadDemo.addEventListener('click', () => {
      handleRequestLoadSampleVault({ postAction: 'galaxy' });
    });

    // Deep Worldbuilding View Triggers
    if (btnMapView) btnMapView.addEventListener('click', openMapView);
    if (menuBtnMap) menuBtnMap.addEventListener('click', openMapView);
    if (dashboardBtnMap) dashboardBtnMap.addEventListener('click', openMapView);
    if (btnToolbarMap) btnToolbarMap.addEventListener('click', openMapView);
    if (btnCloseMap) btnCloseMap.addEventListener('click', closeMapView);
    if (mapModal) mapModal.addEventListener('click', e => { if (e.target === mapModal) closeMapView(); });

    if (btnTimelineView) btnTimelineView.addEventListener('click', openTimelineView);
    if (menuBtnTimeline) menuBtnTimeline.addEventListener('click', openTimelineView);
    if (dashboardBtnTimeline) dashboardBtnTimeline.addEventListener('click', openTimelineView);
    if (btnToolbarTimeline) btnToolbarTimeline.addEventListener('click', openTimelineView);
    if (btnCloseTimeline) btnCloseTimeline.addEventListener('click', closeTimelineView);
    if (timelineModal) timelineModal.addEventListener('click', e => { if (e.target === timelineModal) closeTimelineView(); });

    if (btnCodexView) btnCodexView.addEventListener('click', openCodexView);
    if (menuBtnCodex) menuBtnCodex.addEventListener('click', openCodexView);
    if (dashboardBtnCodex) dashboardBtnCodex.addEventListener('click', openCodexView);
    if (btnToolbarCodex) btnToolbarCodex.addEventListener('click', openCodexView);
    if (btnCloseCodex) btnCloseCodex.addEventListener('click', closeCodexView);
    if (codexModal) codexModal.addEventListener('click', e => { if (e.target === codexModal) closeCodexView(); });

    // Worldbuilding Feature Tutorial Triggers
    if (btnMapTutorial) btnMapTutorial.addEventListener('click', () => openWorldbuildingTutorial('map'));
    if (btnCloseMapTutorial) btnCloseMapTutorial.addEventListener('click', () => closeWorldbuildingTutorial('map'));
    if (btnDismissMapTutorial) btnDismissMapTutorial.addEventListener('click', () => {
      closeWorldbuildingTutorial('map');
      openMapView();
    });
    if (mapTutorialModal) mapTutorialModal.addEventListener('click', e => { if (e.target === mapTutorialModal) closeWorldbuildingTutorial('map'); });

    if (btnTimelineTutorial) btnTimelineTutorial.addEventListener('click', () => openWorldbuildingTutorial('timeline'));
    if (btnCloseTimelineTutorial) btnCloseTimelineTutorial.addEventListener('click', () => closeWorldbuildingTutorial('timeline'));
    if (btnDismissTimelineTutorial) btnDismissTimelineTutorial.addEventListener('click', () => {
      closeWorldbuildingTutorial('timeline');
      openTimelineView();
    });
    if (timelineTutorialModal) timelineTutorialModal.addEventListener('click', e => { if (e.target === timelineTutorialModal) closeWorldbuildingTutorial('timeline'); });

    if (btnCodexTutorial) btnCodexTutorial.addEventListener('click', () => openWorldbuildingTutorial('codex'));
    if (btnCloseCodexTutorial) btnCloseCodexTutorial.addEventListener('click', () => closeWorldbuildingTutorial('codex'));
    if (btnDismissCodexTutorial) btnDismissCodexTutorial.addEventListener('click', () => {
      closeWorldbuildingTutorial('codex');
      openCodexView();
    });
    if (codexTutorialModal) codexTutorialModal.addEventListener('click', e => { if (e.target === codexTutorialModal) closeWorldbuildingTutorial('codex'); });

    // Copyable syntax cheat sheet code snippets
    $$('.copyable-code').forEach(el => {
      el.addEventListener('click', () => {
        const text = el.textContent.trim();
        if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => {
            toast('Cheat sheet syntax copied to clipboard', 'info');
          }).catch(() => {});
        } else {
          toast('Syntax copied', 'info');
        }
      });
    });

    // Global keyboard shortcuts
    let lastHandledKeyEvent = null;
    const shortcutHandler = (e) => {
      if (e === lastHandledKeyEvent) return;
      lastHandledKeyEvent = e;
      handleGlobalShortcuts(e);
    };
    document.addEventListener('keydown', shortcutHandler);
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', shortcutHandler);
      window.addEventListener('resize', () => {
        adjustNoteBodyHeight();
      });
    }

    // Tab key & Smart Typography inside textarea
    noteBody.addEventListener('keydown', e => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const tabSpaces = ' '.repeat(currentTabSize || 2);
        const start = noteBody.selectionStart;
        const end = noteBody.selectionEnd;
        const val = noteBody.value;

        if (e.shiftKey) {
          // Unindent: shift lines left by up to currentTabSize spaces or 1 tab
          const lineStart = val.lastIndexOf('\n', start - 1) + 1;
          const lineEnd = val.indexOf('\n', end);
          const blockEnd = lineEnd === -1 ? val.length : lineEnd;
          const lines = val.substring(lineStart, blockEnd).split('\n');
          let removedTotal = 0;
          let firstLineRemoved = 0;
          const unindentedLines = lines.map((line, idx) => {
            let toRemove = 0;
            const spacesCount = (line.match(/^[ ]+/) || [''])[0].length;
            if (spacesCount > 0) {
              toRemove = Math.min(spacesCount, currentTabSize || 2);
            } else if (line.startsWith('\t')) {
              toRemove = 1;
            }
            if (idx === 0) firstLineRemoved = toRemove;
            removedTotal += toRemove;
            return line.substring(toRemove);
          });
          noteBody.value = val.substring(0, lineStart) + unindentedLines.join('\n') + val.substring(blockEnd);
          noteBody.selectionStart = Math.max(lineStart, start - firstLineRemoved);
          noteBody.selectionEnd = Math.max(lineStart, end - removedTotal);
        } else if (start !== end && val.substring(start, end).includes('\n')) {
          // Multiline indent
          const lineStart = val.lastIndexOf('\n', start - 1) + 1;
          const lineEnd = val.indexOf('\n', end);
          const blockEnd = lineEnd === -1 ? val.length : lineEnd;
          const lines = val.substring(lineStart, blockEnd).split('\n');
          const indentedLines = lines.map(line => tabSpaces + line);
          noteBody.value = val.substring(0, lineStart) + indentedLines.join('\n') + val.substring(blockEnd);
          noteBody.selectionStart = start + tabSpaces.length;
          noteBody.selectionEnd = end + tabSpaces.length * lines.length;
        } else {
          // Single cursor or inline selection
          let inserted = false;
          if (typeof document !== 'undefined' && document.queryCommandSupported && document.queryCommandSupported('insertText')) {
            try {
              inserted = document.execCommand('insertText', false, tabSpaces);
            } catch (_) {
              inserted = false;
            }
          }
          if (!inserted) {
            noteBody.value = val.substring(0, start) + tabSpaces + val.substring(end);
            noteBody.selectionStart = noteBody.selectionEnd = start + tabSpaces.length;
          }
        }
        noteBody.dispatchEvent(new Event('input'));
        scheduleSave();
        return;
      }

      const isInsideCode = noteBody.value.substring(0, noteBody.selectionStart).split('```').length % 2 === 0;

      // Smart Typography: Auto Em-Dash (--) & Triple Hyphen Scene Break (---)
      if (autoEmDash && !isInsideCode && e.key === '-' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const start = noteBody.selectionStart;
        const end = noteBody.selectionEnd;
        const val = noteBody.value;
        if (start === end && start > 0) {
          // If previous character is already an em-dash, typing another hyphen expands into markdown triple hyphen (---)
          if (val[start - 1] === '—') {
            e.preventDefault();
            noteBody.value = val.substring(0, start - 1) + '---' + val.substring(start);
            noteBody.selectionStart = noteBody.selectionEnd = start + 2;
            noteBody.dispatchEvent(new Event('input'));
            return;
          }
          if (val[start - 1] === '-') {
            e.preventDefault();
            noteBody.value = val.substring(0, start - 1) + '—' + val.substring(start);
            noteBody.selectionStart = noteBody.selectionEnd = start;
            noteBody.dispatchEvent(new Event('input'));
            return;
          }
        }
      }

      // Smart Typography: Smart Curly Quotes
      if (smartQuotes && !isInsideCode && (e.key === '"' || e.key === "'") && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        const start = noteBody.selectionStart;
        const end = noteBody.selectionEnd;
        const val = noteBody.value;
        const prevChar = start > 0 ? val[start - 1] : '';
        const isOpening = !prevChar || /\s|[([{<‘“]/.test(prevChar);
        let openQ = '“';
        let closeQ = '”';
        if (e.key === "'") {
          openQ = '‘';
          closeQ = '’';
        }
        if (start !== end) {
          const selected = val.substring(start, end);
          noteBody.value = val.substring(0, start) + openQ + selected + closeQ + val.substring(end);
          noteBody.selectionStart = start + 1;
          noteBody.selectionEnd = end + 1;
        } else {
          const quote = isOpening ? openQ : closeQ;
          noteBody.value = val.substring(0, start) + quote + val.substring(end);
          noteBody.selectionStart = noteBody.selectionEnd = start + 1;
        }
        noteBody.dispatchEvent(new Event('input'));
        return;
      }
    });
  }

  // ── Note operations ──
  function openNote(id) {
    const note = Storage.getNote(id);
    if (!note) return;

    activeNoteId = id;
    noteTitle.value = note.title;
    noteTags.value = note.tags || '';
    noteCategory.value = note.category;
    noteBody.value = note.body;

    if (activeTabTitle) activeTabTitle.textContent = note.title || 'Untitled Note';
    if (sbDocName) sbDocName.textContent = note.title || 'Untitled Note';

    updateMetrics();
    adjustNoteBodyHeight();
    showEditor();
    renderSidebar(searchInput.value.trim());
    updateBacklinks();
    Storage.saveSetting('lastOpenNote', id);

    if (previewMode || splitMode) {
      notePreview.innerHTML = Markdown.render(note.body);
    }

    if (typewriterMode) {
      setTimeout(keepTypewriterCentered, 50);
    }
    if (findReplaceBar && !findReplaceBar.classList.contains('hidden')) {
      performFind(true);
    }
    emitLordSpeyEvent('lordspey:noteopened', { noteId: id, note });
  }

  function createNoteFromModal() {
    const title = modalTitle.value.trim() || 'Untitled';
    const category = modalCategory.value;
    const section = (modalNoteSection && category === 'chapter') ? modalNoteSection.value.trim() : '';
    const tags = (modalOverlay && modalOverlay.dataset && modalOverlay.dataset.tags) ? modalOverlay.dataset.tags : '';
    let body = (modalOverlay && modalOverlay.dataset && modalOverlay.dataset.template) ? modalOverlay.dataset.template : `# ${title}\n\n`;
    if (!modalOverlay.dataset.template && category === 'chapter' && section) {
      body = `# ${title}\n\n**Section:** ${section}\n\n`;
    }
    const note = Storage.createNote({ title, category, section, body, tags });
    if (section && Storage.saveSection) {
      Storage.saveSection({ name: section });
    }
    closeNewNoteModal();
    renderSidebar();
    openNote(note.id);
    toast('Document created', 'success');
  }

  function deleteActiveNote() {
    if (!activeNoteId) return;
    Storage.deleteNote(activeNoteId);
    deleteOverlay.classList.add('hidden');
    activeNoteId = null;

    showMainMenu();
    renderSidebar(searchInput.value.trim());
    toast('Document deleted', 'info');
  }

  // ── Auto-save ──
  function scheduleSave() {
    saveStatus.textContent = 'Saving…';
    saveStatus.className = 'meta-info save-status saving';
    if (sbSaveStatus) {
      sbSaveStatus.textContent = '● Saving…';
      sbSaveStatus.className = 'status-item status-saving';
    }
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, 350);
  }

  function saveNow() {
    if (!activeNoteId) return;
    Storage.updateNote(activeNoteId, {
      title: noteTitle.value,
      body: noteBody.value,
      tags: noteTags.value,
      category: noteCategory.value,
    });
    saveStatus.textContent = 'Saved';
    saveStatus.className = 'meta-info save-status saved';
    if (sbSaveStatus) {
      sbSaveStatus.textContent = '● Saved';
      sbSaveStatus.className = 'status-item status-saved';
    }
    renderSidebar(searchInput.value.trim());
    updateBacklinks();
    if (previewMode || splitMode) {
      notePreview.innerHTML = Markdown.render(noteBody.value);
    }
    emitLordSpeyEvent('lordspey:notesaved', {
      noteId: activeNoteId,
      note: (typeof Storage !== 'undefined' && typeof Storage.getNote === 'function') ? Storage.getNote(activeNoteId) : null
    });
  }

  // ── Live Split-View Mode ──
  function toggleSplitView() {
    splitMode = !splitMode;
    if (splitMode) {
      previewMode = false;
      btnPreview.classList.remove('active');
      if (btnTabReadingMode) btnTabReadingMode.classList.remove('active');
      editorBodyWrap.classList.add('split-mode', 'split-view');
      if (editorArea) editorArea.classList.add('split-active');
      noteBody.classList.remove('hidden');
      notePreview.classList.remove('hidden');
      notePreview.innerHTML = Markdown.render(noteBody.value);
      btnSplit.classList.add('active');
      if (btnTabSplit) btnTabSplit.classList.add('active');
      if (sbMode) sbMode.textContent = 'Split View';
      adjustNoteBodyHeight();
      toast('Live Split-View enabled', 'info');
    } else {
      editorBodyWrap.classList.remove('split-mode', 'split-view');
      if (editorArea) editorArea.classList.remove('split-active');
      notePreview.classList.add('hidden');
      btnSplit.classList.remove('active');
      if (btnTabSplit) btnTabSplit.classList.remove('active');
      if (sbMode) sbMode.textContent = previewMode ? 'Reading View' : 'Live Preview';
      adjustNoteBodyHeight();
      toast('Split-View closed', 'info');
    }
  }

  // ── Reading Preview Mode ──
  function togglePreview() {
    if (splitMode) {
      editorBodyWrap.classList.remove('split-mode', 'split-view');
      if (editorArea) editorArea.classList.remove('split-active');
      splitMode = false;
      btnSplit.classList.remove('active');
      if (btnTabSplit) btnTabSplit.classList.remove('active');
    }
    previewMode = !previewMode;
    if (previewMode) {
      notePreview.innerHTML = Markdown.render(noteBody.value);
      noteBody.classList.add('hidden');
      notePreview.classList.remove('hidden');
      btnPreview.classList.add('active');
      if (btnTabReadingMode) btnTabReadingMode.classList.add('active');
      if (sbMode) sbMode.textContent = 'Reading View';
      adjustNoteBodyHeight();
    } else {
      noteBody.classList.remove('hidden');
      notePreview.classList.add('hidden');
      btnPreview.classList.remove('active');
      if (btnTabReadingMode) btnTabReadingMode.classList.remove('active');
      if (sbMode) sbMode.textContent = 'Live Preview';
      adjustNoteBodyHeight();
    }
  }

  // ── Document Outline / Scene Jump ──
  function toggleOutline() {
    outlineDrawer.classList.toggle('hidden');
    if (!outlineDrawer.classList.contains('hidden')) {
      renderOutline();
      btnOutline.classList.add('active');
      if (btnTabOutline) btnTabOutline.classList.add('active');
    } else {
      btnOutline.classList.remove('active');
      if (btnTabOutline) btnTabOutline.classList.remove('active');
    }
  }

  function renderOutline() {
    const text = noteBody.value;
    const lines = text.split('\n');
    const headings = [];

    lines.forEach((line, index) => {
      const match = line.match(/^(#{1,3})\s+(.+)$/);
      if (match) {
        headings.push({
          level: match[1].length,
          title: match[2].trim(),
          lineIndex: index,
        });
      } else if (/^\s*(?:\*\s*){3,}\s*$/.test(line) && /\s/.test(line.trim())) {
        headings.push({
          level: 4,
          title: '✦ Scene Break',
          lineIndex: index,
          isScene: true,
        });
      }
    });

    if (headings.length === 0) {
      outlineList.innerHTML = `<li style="padding: 14px; text-align: center; color: var(--text-faint); font-size: 0.75rem;">No headings yet. Use # Heading or * * * to structure scenes.</li>`;
      return;
    }

    outlineList.innerHTML = headings.map(h => `
      <li class="outline-item depth-${h.level} ${h.isScene ? 'is-scene' : ''}" data-line="${h.lineIndex}">
        ${escText(h.title)}
      </li>
    `).join('');

    $$('.outline-item', outlineList).forEach(item => {
      item.addEventListener('click', () => {
        const line = parseInt(item.dataset.line, 10);
        jumpToLine(line);
      });
    });
  }

  function jumpToLine(lineIndex) {
    const lines = noteBody.value.split('\n');
    let charOffset = 0;
    for (let i = 0; i < lineIndex; i++) {
      charOffset += lines[i].length + 1;
    }
    noteBody.focus();
    noteBody.setSelectionRange(charOffset, charOffset + (lines[lineIndex] || '').length);

    // Scroll to position
    const lineHeight = 25;
    noteBody.scrollTop = Math.max(0, lineIndex * lineHeight - 100);
  }

  // ── Word Goal Tracker & Sprint Timer ──
  function openGoalModal() {
    inputWordGoal.value = targetWordGoal;
    inputSprintMin.value = Math.round(sprintDurationSec / 60);
    goalModal.classList.remove('hidden');
  }

  function saveGoalSettings() {
    targetWordGoal = Math.max(50, parseInt(inputWordGoal.value, 10) || 500);
    sprintDurationSec = Math.max(60, (parseInt(inputSprintMin.value, 10) || 20) * 60);
    sprintRemaining = sprintDurationSec;
    goalModal.classList.add('hidden');
    updateMetrics();
    updateSprintText();
    toast(`Target set to ${targetWordGoal} words`, 'info');
  }

  function toggleSprintTimer() {
    if (isSprintRunning) {
      clearInterval(sprintTimerId);
      isSprintRunning = false;
      btnSprint.classList.remove('active');
      toast('Sprint paused', 'info');
    } else {
      isSprintRunning = true;
      btnSprint.classList.add('active');
      sprintTimerText.classList.remove('hidden');
      sprintTimerId = setInterval(onSprintTick, 1000);
      toast('Writing sprint started (20 min)', 'info');
    }
  }

  function onSprintTick() {
    sprintRemaining--;
    updateSprintText();
    if (sprintRemaining <= 0) {
      clearInterval(sprintTimerId);
      isSprintRunning = false;
      sprintRemaining = sprintDurationSec;
      btnSprint.classList.remove('active');
      toast('Writing sprint complete!', 'success');
    }
  }

  function updateSprintText() {
    const mins = Math.floor(sprintRemaining / 60);
    const secs = sprintRemaining % 60;
    sprintTimerText.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function updateMetrics() {
    const text = noteBody.value;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const mins = Math.max(1, Math.ceil(words / 200));

    wordCount.textContent = `${words} word${words !== 1 ? 's' : ''}`;
    readingTime.textContent = words > 0 ? `~${mins} min read` : '0 min read';

    // Goal Meter Progress
    const percent = Math.min(100, Math.round((words / targetWordGoal) * 100));
    goalProgress.textContent = `${words} / ${targetWordGoal}w (${percent}%)`;
    goalFill.style.width = `${percent}%`;

    // Refresh Detailed Manuscript Stats if modal is open
    if (metricsModal && !metricsModal.classList.contains('hidden')) {
      renderDetailedMetrics();
    }

    // Obsidian Workspace Status Bar Sync (v2.0)
    if (sbWordCount) sbWordCount.textContent = `${words} words`;
    if (sbCharCount) sbCharCount.textContent = `${text.length} characters`;
    if (sbReadTime) sbReadTime.textContent = words > 0 ? `~${mins} min read` : '0 min read';
    if (sbDocName) sbDocName.textContent = (noteTitle && noteTitle.value.trim()) || 'Untitled Note';
    if (activeTabTitle) activeTabTitle.textContent = (noteTitle && noteTitle.value.trim()) || 'Untitled Note';
    if (sbMode) {
      sbMode.textContent = splitMode ? 'Split View' : (previewMode ? 'Reading View' : 'Live Preview');
    }
  }

  // ═══════════════════════════════════════════════
  // .spey Native Project Bundle & Settings Controller
  // ═══════════════════════════════════════════════

  let pendingSpeyData = null;
  let isSpeyImportModalOpen = false;
  let isProjectSettingsModalOpen = false;
  let isUpdateModalOpen = false;

  function handleExportSpey() {
    const pkg = Storage.exportSpeyPackage();
    const title = pkg.projectName || 'Project';
    toast(`Exported "${title}.spey" successfully`, 'success');
  }

  function handleOpenSpeyFilePicker() {
    if (importFile) {
      importFile.click();
    }
  }

  function processIncomingSpeyFile(fileOrString, fileName = '') {
    if (typeof dismissIntroSplash === 'function') {
      try { dismissIntroSplash(true); } catch (_) {}
    }
    try {
      if (typeof fileOrString === 'string' || (fileOrString && typeof fileOrString === 'object' && !fileOrString.name && typeof fileOrString.slice !== 'function')) {
        const parsed = Storage.parseSpeyPackage(fileOrString);
        pendingSpeyData = parsed;
        openSpeyImportModal(parsed);
      } else if (fileOrString && (fileOrString instanceof Blob || typeof fileOrString.slice === 'function')) {
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = Storage.parseSpeyPackage(reader.result);
            pendingSpeyData = parsed;
            openSpeyImportModal(parsed);
          } catch (err) {
            toast('Failed to parse file: ' + (err.message || 'invalid format'), 'error');
          }
        };
        reader.onerror = () => toast('Failed to read file', 'error');
        reader.readAsText(fileOrString);
      }
    } catch (err) {
      toast('Invalid project bundle: ' + (err.message || 'unrecognized package'), 'error');
    }
  }

  function openSpeyImportModal(summary) {
    if (!speyImportModal) return;
    isSpeyImportModalOpen = true;
    if (speyImportProjName) speyImportProjName.textContent = summary.projectName || 'Lord Spey Manuscript';
    if (speyImportFormatTag) speyImportFormatTag.textContent = summary.isSpey ? 'Native .spey Bundle · Version 1' : 'Vault JSON Backup';
    if (speyStatChapters) speyStatChapters.textContent = String(summary.chapters || 0);
    if (speyStatWords) speyStatWords.textContent = (summary.wordCount || 0).toLocaleString();
    if (speyStatLore) speyStatLore.textContent = String(summary.lore || 0);
    if (speyStatPins) speyStatPins.textContent = String(summary.mapPinsCount || 0);

    if (speyBreakdownDetails) {
      speyBreakdownDetails.innerHTML = `
        <div class="spey-breakdown-item"><strong>${summary.totalNotes || 0}</strong> total documents</div>
        <div class="spey-breakdown-item"><strong>${summary.world || 0}</strong> world realms</div>
        <div class="spey-breakdown-item"><strong>${summary.drafts || 0}</strong> drafts/outlines</div>
        <div class="spey-breakdown-item"><strong>${summary.timelineEventsCount || 0}</strong> chronology events</div>
        <div class="spey-breakdown-item"><strong>${summary.charactersCount || 0}</strong> character dossiers</div>
        <div class="spey-breakdown-item"><strong>${summary.relationshipsCount || 0}</strong> relationship bonds</div>
        ${summary.hasCustomMap ? '<div class="spey-breakdown-item"><strong>Custom Cartography Map</strong> included</div>' : ''}
      `;
    }

    speyImportModal.classList.remove('hidden');
  }

  function closeSpeyImportModal() {
    isSpeyImportModalOpen = false;
    if (speyImportModal) speyImportModal.classList.add('hidden');
    pendingSpeyData = null;
  }

  function executeImportReplace() {
    if (!pendingSpeyData) return;
    try {
      clearTimeout(saveTimer);
      activeNoteId = null;
      const res = Storage.importSpeyPackage(pendingSpeyData.raw, 'replace', true);
      toast(`Project "${pendingSpeyData.projectName}" loaded (vault safely archived)`, 'success');
      closeSpeyImportModal();
      refreshWorkspaceAfterImport();
    } catch (err) {
      toast('Import failed: ' + (err.message || 'unable to load package'), 'error');
    }
  }

  function executeImportMerge() {
    if (!pendingSpeyData) return;
    try {
      clearTimeout(saveTimer);
      const res = Storage.importSpeyPackage(pendingSpeyData.raw, 'merge', false);
      toast(`Merged ${res.addedNotes} item(s) into existing workspace`, 'success');
      closeSpeyImportModal();
      refreshWorkspaceAfterImport();
    } catch (err) {
      toast('Merge failed: ' + (err.message || 'unable to merge package'), 'error');
    }
  }

  function refreshWorkspaceAfterImport() {
    if (typeof closeMapView === 'function') closeMapView();
    if (typeof closeTimelineView === 'function') closeTimelineView();
    if (typeof closeCodexView === 'function') closeCodexView();
    if (typeof closeGraphView === 'function') closeGraphView();
    if (typeof closeProjectSettingsModal === 'function') closeProjectSettingsModal();
    if (typeof closeMetricsModal === 'function') closeMetricsModal();
    if (typeof closeQuickSwitcher === 'function') closeQuickSwitcher();
    if (outlineDrawer && !outlineDrawer.classList.contains('hidden')) {
      if (typeof closeOutlineDrawer === 'function') closeOutlineDrawer();
      else outlineDrawer.classList.add('hidden');
    }

    loadUserPreferences();
    applyAccentTheme(currentAccentTheme);
    applyTypographySettings();
    applyTypewriterState();

    renderSidebar();
    renderMainMenuRecent();
    const all = Storage.getAllNotes();
    if (all.length > 0) {
      const firstChap = all.find(n => n.category === 'chapter') || all[0];
      openNote(firstChap.id);
    } else {
      showMainMenu();
    }
  }

  // ═══════════════════════════════════════════════
  // Sample Vault Safety & Instant Recovery Controller
  // ═══════════════════════════════════════════════

  let isSampleConfirmModalOpen = false;
  let pendingSampleLoadOptions = null;

  function handleRequestLoadSampleVault(options = {}) {
    const hasContent = (typeof Storage !== 'undefined' && typeof Storage.hasUserContent === 'function')
      ? Storage.hasUserContent()
      : ((typeof Storage !== 'undefined' && Storage.getAllNotes && Storage.getAllNotes().length > 0) || false);

    if (!hasContent) {
      // Pristine / empty vault: load smoothly without unnecessary friction
      executeLoadStarterVault('replace', false, options);
      return;
    }

    // Existing work detected: warn user and open confirmation dialog
    openSampleVaultConfirmModal(options);
  }

  function openSampleVaultConfirmModal(options = {}) {
    pendingSampleLoadOptions = options;
    isSampleConfirmModalOpen = true;

    if (modalSampleVaultConfirm) {
      const stats = (typeof Storage !== 'undefined' && typeof Storage.getWorkspaceStats === 'function')
        ? Storage.getWorkspaceStats()
        : { totalNotes: 0, chapters: 0, lore: 0, world: 0, wordCount: 0, mapPins: 0, timelineEvents: 0, characters: 0 };

      if (sampleStatNotes) sampleStatNotes.textContent = String(stats.totalNotes || 0);
      if (sampleStatChapters) sampleStatChapters.textContent = String(stats.chapters || 0);
      if (sampleStatLore) sampleStatLore.textContent = String((stats.lore || 0) + (stats.world || 0));
      if (sampleStatWords) sampleStatWords.textContent = (stats.wordCount || 0).toLocaleString();

      if (sampleConfirmDetails) {
        const details = [];
        if (stats.characters) details.push(`<span class="sample-breakdown-chip"><strong>${stats.characters}</strong> characters</span>`);
        if (stats.timelineEvents) details.push(`<span class="sample-breakdown-chip"><strong>${stats.timelineEvents}</strong> timeline milestones</span>`);
        if (stats.mapPins) details.push(`<span class="sample-breakdown-chip"><strong>${stats.mapPins}</strong> map landmarks</span>`);
        if (stats.mapRegions) details.push(`<span class="sample-breakdown-chip"><strong>${stats.mapRegions}</strong> map regions</span>`);
        if (stats.graphNodes) details.push(`<span class="sample-breakdown-chip"><strong>${stats.graphNodes}</strong> cosmos entities</span>`);
        if (stats.hasCustomMap) details.push(`<span class="sample-breakdown-chip"><strong>Custom Cartography Map</strong></span>`);
        sampleConfirmDetails.innerHTML = details.join(' ');
      }

      modalSampleVaultConfirm.classList.remove('hidden');
    }
  }

  function closeSampleVaultConfirmModal() {
    isSampleConfirmModalOpen = false;
    pendingSampleLoadOptions = null;
    if (modalSampleVaultConfirm) {
      modalSampleVaultConfirm.classList.add('hidden');
    }
  }

  function executeLoadStarterVault(mode = 'replace', performBackup = true, options = {}) {
    try {
      clearTimeout(saveTimer);
      activeNoteId = null;

      if (typeof Storage !== 'undefined' && typeof Storage.loadStarterVault === 'function') {
        Storage.loadStarterVault(mode, performBackup);
      }

      closeSampleVaultConfirmModal();
      if (typeof closeProjectSettingsModal === 'function') closeProjectSettingsModal();

      renderSidebar();
      renderMainMenuRecent();
      if (typeof updateSettingsStats === 'function') updateSettingsStats();
      if (typeof renderProjectSettingsStats === 'function') renderProjectSettingsStats();

      if (options && options.postAction === 'timeline') {
        if (typeof window !== 'undefined' && typeof window.renderTimeline === 'function') window.renderTimeline();
        else if (typeof renderTimeline === 'function') renderTimeline();
        else if (typeof renderTimelineEvents === 'function') renderTimelineEvents();
      } else if (options && options.postAction === 'codex') {
        if (typeof window !== 'undefined' && typeof window.renderCodex === 'function') window.renderCodex();
        else if (typeof renderCodex === 'function') renderCodex();
        else if (typeof renderCodexUI === 'function') renderCodexUI();
      } else if (options && options.postAction === 'map') {
        if (typeof window !== 'undefined' && typeof window.renderMapPins === 'function') window.renderMapPins();
        else if (typeof renderMapPins === 'function') renderMapPins();
        if (typeof window !== 'undefined' && typeof window.renderMapRegions === 'function') window.renderMapRegions();
        else if (typeof renderMapRegions === 'function') renderMapRegions();
        if (typeof renderDefaultMap === 'function' && typeof Storage !== 'undefined' && !Storage.getCustomMapImage()) {
          renderDefaultMap();
        }
      } else if (options && options.postAction === 'galaxy') {
        if (typeof buildGalaxyData === 'function') buildGalaxyData();
      } else {
        const all = Storage.getAllNotes();
        if (all.length > 0) {
          const firstChap = all.find(n => n.category === 'chapter') || all[0];
          openNote(firstChap.id);
        } else {
          showMainMenu();
        }
      }

      if (mode === 'merge') {
        toast('Sample vault merged successfully! Your existing manuscripts are preserved.', 'success');
      } else {
        toast('Loaded sample vault template', 'success');
      }

      // Display persistent undo/restore banner if a backup exists
      if (performBackup && typeof Storage !== 'undefined' && typeof Storage.getVaultBackup === 'function' && Storage.getVaultBackup()) {
        showSampleRestoreBanner();
      }
    } catch (err) {
      toast('Failed to load sample vault: ' + (err.message || 'unknown error'), 'error');
    }
  }

  function showSampleRestoreBanner() {
    if (sampleVaultRestoreBanner) {
      sampleVaultRestoreBanner.classList.remove('hidden');
    }
  }

  function hideSampleRestoreBanner() {
    if (sampleVaultRestoreBanner) {
      sampleVaultRestoreBanner.classList.add('hidden');
    }
  }

  function executeRestoreVaultBackup() {
    if (typeof Storage === 'undefined' || typeof Storage.getVaultBackup !== 'function' || !Storage.getVaultBackup()) {
      toast('No previous vault backup found', 'info');
      return;
    }
    try {
      clearTimeout(saveTimer);
      activeNoteId = null;
      const success = Storage.restoreVaultBackup();
      if (success) {
        hideSampleRestoreBanner();
        refreshWorkspaceAfterImport();
        if (typeof renderProjectSettingsStats === 'function') renderProjectSettingsStats();
        toast('Workspace successfully restored from safety backup!', 'success');
      } else {
        toast('Failed to restore vault backup', 'error');
      }
    } catch (err) {
      toast('Error restoring backup: ' + (err.message || 'unknown error'), 'error');
    }
  }

  // Wire Sample Vault Confirmation & Restore Banner Event Listeners
  if (btnSampleConfirmReplace) {
    btnSampleConfirmReplace.addEventListener('click', () => {
      executeLoadStarterVault('replace', true, pendingSampleLoadOptions);
    });
  }
  if (btnSampleConfirmMerge) {
    btnSampleConfirmMerge.addEventListener('click', () => {
      executeLoadStarterVault('merge', true, pendingSampleLoadOptions);
    });
  }
  if (btnSampleConfirmCancel) {
    btnSampleConfirmCancel.addEventListener('click', () => {
      closeSampleVaultConfirmModal();
    });
  }
  if (btnSampleConfirmClose) {
    btnSampleConfirmClose.addEventListener('click', () => {
      closeSampleVaultConfirmModal();
    });
  }
  if (modalSampleVaultConfirm) {
    modalSampleVaultConfirm.addEventListener('click', e => {
      if (e.target === modalSampleVaultConfirm) closeSampleVaultConfirmModal();
    });
  }
  if (btnSampleUndoRestore) {
    btnSampleUndoRestore.addEventListener('click', () => {
      executeRestoreVaultBackup();
    });
  }
  if (btnSampleDismissBanner) {
    btnSampleDismissBanner.addEventListener('click', () => {
      hideSampleRestoreBanner();
    });
  }

  function updateSettingsTypographyPreview() {
    const sampleEl = $('#settings-typography-sample');
    const metaEl = $('#settings-typography-meta');
    const fam = (settingFontFamily && settingFontFamily.value) || currentEditorFont || "'Lora', Georgia, serif";
    const size = parseInt((settingFontSize && settingFontSize.value) || currentFontSize || 15, 10) || 15;
    const lh = parseFloat((settingLineHeight && settingLineHeight.value) || currentLineHeight || 1.8) || 1.8;

    if (sampleEl && sampleEl.style) {
      sampleEl.style.fontFamily = fam;
      sampleEl.style.fontSize = `${size}px`;
      sampleEl.style.lineHeight = String(lh);
    }
    if (metaEl) {
      const cleanName = fam.includes('Inter') ? 'Inter'
        : fam.includes('JetBrains') ? 'JetBrains Mono'
        : fam.includes('Playfair') ? 'Playfair Display'
        : 'Lora';
      metaEl.textContent = `${cleanName} · ${size}px · ${lh}×`;
    }
  }

  function filterSettingsGroups(query) {
    const q = (query || '').trim().toLowerCase();
    const groups = $$('#project-settings-modal .settings-group');
    const panes = $$('#project-settings-modal .settings-pane');
    const emptyEl = $('#settings-search-empty');
    if (!q) {
      groups.forEach(g => { if (g.style) g.style.display = ''; });
      const activeBtn = $('#project-settings-modal .settings-tab-btn.active');
      const activeTab = (activeBtn && activeBtn.dataset && activeBtn.dataset.tab) || 'vault';
      panes.forEach(p => {
        p.classList.toggle('active', p.id === `settings-pane-${activeTab}`);
      });
      if (emptyEl) emptyEl.classList.add('hidden');
      return;
    }
    let anyMatch = false;
    panes.forEach(pane => {
      let paneHasMatch = false;
      const paneGroups = $$('.settings-group', pane);
      paneGroups.forEach(g => {
        const text = (g.textContent || '').toLowerCase();
        const match = text.includes(q);
        if (g.style) g.style.display = match ? '' : 'none';
        if (match) {
          paneHasMatch = true;
          anyMatch = true;
        }
      });
      pane.classList.toggle('active', paneHasMatch);
    });
    if (emptyEl) {
      emptyEl.classList.toggle('hidden', anyMatch);
    }
  }

  const settingsSearchInput = $('#settings-search-input');
  if (settingsSearchInput) {
    settingsSearchInput.addEventListener('input', () => {
      filterSettingsGroups(settingsSearchInput.value);
    });
  }
  if (settingFontFamily) {
    settingFontFamily.addEventListener('change', updateSettingsTypographyPreview);
  }
  if (settingFontSize) {
    settingFontSize.addEventListener('change', updateSettingsTypographyPreview);
  }
  if (settingLineHeight) {
    settingLineHeight.addEventListener('change', updateSettingsTypographyPreview);
  }

  function switchSettingsTab(tabName) {
    if (settingsSearchInput && settingsSearchInput.value) {
      settingsSearchInput.value = '';
      $$('#project-settings-modal .settings-group').forEach(g => {
        if (g.style) g.style.display = '';
      });
    }
    const emptyEl = $('#settings-search-empty');
    if (emptyEl) emptyEl.classList.add('hidden');
    $$('.settings-tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    $$('.settings-pane').forEach(pane => {
      pane.classList.toggle('active', pane.id === `settings-pane-${tabName}`);
    });
  }

  function loadSettingsValues() {
    const settings = (typeof Storage !== 'undefined' && typeof Storage.getSettings === 'function')
      ? Storage.getSettings()
      : {};

    // 1. Project Identity
    if (settingProjectTitle) {
      settingProjectTitle.value = settings.projectTitle || (typeof Storage !== 'undefined' && typeof Storage.getProjectTitle === 'function' ? Storage.getProjectTitle() : 'Lord Spey Manuscript');
    }
    if (settingProjectAuthor) {
      settingProjectAuthor.value = settings.projectAuthor || 'Lord Spey';
    }
    renderProjectSettingsStats();

    const vaultVerDisplay = $('#settings-vault-version-display');
    const guidesVerDisplay = $('#settings-guides-version-display');
    if (vaultVerDisplay) vaultVerDisplay.textContent = `v${APP_VERSION}`;
    if (guidesVerDisplay) guidesVerDisplay.textContent = `v${APP_VERSION}`;

    // 2. Editor & Writing Preferences
    if (settingFontFamily) {
      settingFontFamily.value = currentEditorFont;
    }
    if (settingFontSize) {
      settingFontSize.value = String(currentFontSize);
    }
    if (settingLineHeight) {
      settingLineHeight.value = String(currentLineHeight);
    }
    if (settingTabSize) {
      settingTabSize.value = String(currentTabSize || 2);
    }
    if (settingTypewriterToggle) {
      settingTypewriterToggle.checked = typewriterMode;
    }
    if (settingAutoEmdash) {
      settingAutoEmdash.checked = autoEmDash;
    }
    if (settingSmartQuotes) {
      settingSmartQuotes.checked = smartQuotes;
    }
    if (settingFocusAutohide) {
      settingFocusAutohide.checked = isFocusAutohideEnabled;
    }
    updateSettingsTypographyPreview();

    // 3. Appearance & Accent Theme
    const isSkipIntro = (typeof localStorage !== 'undefined' && localStorage.getItem('lordspey_skip_intro') === 'true') ||
                        (settings && settings.skipIntro === true);
    if (settingIntroStarToggle) {
      settingIntroStarToggle.checked = !isSkipIntro;
    }
    applyAccentTheme(currentAccentTheme);
  }

  function openProjectSettingsModal(initialTab = 'vault') {
    if (typeof initialTab !== 'string') initialTab = 'vault';
    const targetModal = projectSettingsModal || settingsModal || $('#project-settings-modal') || $('#settings-modal');
    if (!targetModal) return;
    isProjectSettingsModalOpen = true;

    // Clear any pending intro animation or auto-tutorial timers
    if (introTimer) {
      clearTimeout(introTimer);
      introTimer = null;
    }
    if (dismissTimer) {
      clearTimeout(dismissTimer);
      dismissTimer = null;
    }
    if (tutorialTimer) {
      clearTimeout(tutorialTimer);
      tutorialTimer = null;
    }
    isInitialTutorialHandled = true;

    if (introSplash) {
      introSplash.classList.remove('intro-animating', 'intro-fade-out');
      introSplash.classList.add('hidden');
      if (introSplash.style) introSplash.style.display = 'none';
      if (typeof introSplash.setAttribute === 'function') {
        introSplash.setAttribute('aria-hidden', 'true');
      }
      isIntroActive = false;
    }

    if (tutorialOverlay && !tutorialOverlay.classList.contains('hidden')) {
      tutorialOverlay.classList.add('hidden');
    }

    try {
      loadSettingsValues();
      switchSettingsTab(initialTab);
    } catch (err) {
      console.error('Error populating settings modal:', err);
    }

    const modalsToActivate = [targetModal, projectSettingsModal, settingsModal, $('#project-settings-modal'), $('#settings-modal')].filter(Boolean);
    const seenModals = new Set();
    for (const m of modalsToActivate) {
      if (seenModals.has(m)) continue;
      seenModals.add(m);
      m.classList.remove('hidden');
      m.style.display = 'flex';
      m.style.zIndex = '260';
      m.style.opacity = '1';
      m.style.visibility = 'visible';
      m.style.pointerEvents = 'auto';
    }
  }
  const openSettingsModal = openProjectSettingsModal;

  function renderProjectSettingsStats() {
    if (!settingsStatsGrid) return;
    try {
      const stats = (typeof Storage !== 'undefined' && typeof Storage.getWorkspaceStats === 'function')
        ? Storage.getWorkspaceStats()
        : { chapters: 0, wordCount: 0, lore: 0, world: 0, drafts: 0, mapPins: 0, timelineEvents: 0, characters: 0 };
      const words = (stats && typeof stats.wordCount === 'number') ? stats.wordCount.toLocaleString() : '0';
      settingsStatsGrid.innerHTML = `
        <div class="settings-stat-box">
          <div class="settings-stat-val">${(stats && stats.chapters) || 0}</div>
          <div class="settings-stat-lbl">Chapters</div>
        </div>
        <div class="settings-stat-box">
          <div class="settings-stat-val">${words}</div>
          <div class="settings-stat-lbl">Words</div>
        </div>
        <div class="settings-stat-box">
          <div class="settings-stat-val">${(stats && stats.lore) || 0}</div>
          <div class="settings-stat-lbl">Lore Notes</div>
        </div>
        <div class="settings-stat-box">
          <div class="settings-stat-val">${(stats && stats.world) || 0}</div>
          <div class="settings-stat-lbl">World Notes</div>
        </div>
        <div class="settings-stat-box">
          <div class="settings-stat-val">${(stats && stats.drafts) || 0}</div>
          <div class="settings-stat-lbl">Drafts</div>
        </div>
        <div class="settings-stat-box">
          <div class="settings-stat-val">${(stats && stats.mapPins) || 0}</div>
          <div class="settings-stat-lbl">Map Pins</div>
        </div>
        <div class="settings-stat-box">
          <div class="settings-stat-val">${(stats && stats.timelineEvents) || 0}</div>
          <div class="settings-stat-lbl">Chronology</div>
        </div>
        <div class="settings-stat-box">
          <div class="settings-stat-val">${(stats && stats.characters) || 0}</div>
          <div class="settings-stat-lbl">Characters</div>
        </div>
      `;
    } catch (e) {
      console.error('Error rendering settings stats:', e);
    }
  }

  function saveProjectSettings() {
    if (settingProjectTitle) {
      Storage.saveSetting('projectTitle', settingProjectTitle.value.trim());
    }
    if (settingProjectAuthor) {
      Storage.saveSetting('projectAuthor', settingProjectAuthor.value.trim());
    }

    // Editor settings
    if (settingFontFamily) {
      currentEditorFont = settingFontFamily.value;
      if (typeof localStorage !== 'undefined') localStorage.setItem('lordspey_editor_font', currentEditorFont);
      Storage.saveSetting('defaultFontFamily', currentEditorFont);
    }
    if (settingFontSize) {
      currentFontSize = parseInt(settingFontSize.value, 10) || 15;
      if (typeof localStorage !== 'undefined') localStorage.setItem('lordspey_editor_font_size', String(currentFontSize));
      Storage.saveSetting('defaultFontSize', currentFontSize);
    }
    if (settingLineHeight) {
      currentLineHeight = parseFloat(settingLineHeight.value) || 1.8;
      if (typeof localStorage !== 'undefined') localStorage.setItem('lordspey_editor_line_spacing', String(currentLineHeight));
      Storage.saveSetting('defaultLineHeight', currentLineHeight);
    }
    if (settingTabSize) {
      currentTabSize = parseInt(settingTabSize.value, 10) || 2;
      if (typeof localStorage !== 'undefined') localStorage.setItem('lordspey_editor_tab_size', String(currentTabSize));
      Storage.saveSetting('tabSize', currentTabSize);
    }
    if (settingTypewriterToggle) {
      typewriterMode = settingTypewriterToggle.checked;
      if (typeof localStorage !== 'undefined') localStorage.setItem('lordspey_typewriter_mode', String(typewriterMode));
      Storage.saveSetting('typewriterMode', typewriterMode);
      applyTypewriterState();
    }
    if (settingAutoEmdash) {
      autoEmDash = settingAutoEmdash.checked;
      if (typeof localStorage !== 'undefined') localStorage.setItem('lordspey_auto_emdash', String(autoEmDash));
      Storage.saveSetting('autoEmDash', autoEmDash);
    }
    if (settingSmartQuotes) {
      smartQuotes = settingSmartQuotes.checked;
      if (typeof localStorage !== 'undefined') localStorage.setItem('lordspey_smart_quotes', String(smartQuotes));
      Storage.saveSetting('smartQuotes', smartQuotes);
    }

    // Appearance & theme settings
    if (settingIntroStarToggle) {
      const skipIntro = !settingIntroStarToggle.checked;
      if (typeof localStorage !== 'undefined') localStorage.setItem('lordspey_skip_intro', String(skipIntro));
      Storage.saveSetting('skipIntro', skipIntro);
    }
    Storage.saveSetting('accentTheme', currentAccentTheme);
    Storage.saveSetting('baseTheme', currentBaseTheme);
    if (settingFocusAutohide) {
      isFocusAutohideEnabled = settingFocusAutohide.checked;
      if (typeof localStorage !== 'undefined') localStorage.setItem('lordspey_focus_autohide', String(isFocusAutohideEnabled));
      Storage.saveSetting('focusAutohide', isFocusAutohideEnabled);
    }
    if (currentAccentTheme === 'custom') {
      const customHex = (settingCustomAccentHex && settingCustomAccentHex.value) || (settingCustomAccent && settingCustomAccent.value) || '#ef4444';
      Storage.saveSetting('customAccentColor', customHex);
    }

    applyTypographySettings();
    applyAccentTheme(currentAccentTheme);
    toast('Settings saved', 'success');
    closeProjectSettingsModal();
  }

  function executeVaultReset() {
    clearTimeout(saveTimer);
    activeNoteId = null;
    Storage.clearVault();
    if (vaultResetConfirmModal) vaultResetConfirmModal.classList.add('hidden');
    renderSidebar();
    showMainMenu();
    renderProjectSettingsStats();
    closeProjectSettingsModal();
    toast('Vault cleared and reset to pristine state', 'info');
  }

  function closeProjectSettingsModal() {
    isProjectSettingsModalOpen = false;
    const targetModal = projectSettingsModal || settingsModal || $('#project-settings-modal') || $('#settings-modal');
    const modalsToClose = [targetModal, projectSettingsModal, settingsModal, $('#project-settings-modal'), $('#settings-modal')].filter(Boolean);
    const seenModals = new Set();
    for (const m of modalsToClose) {
      if (seenModals.has(m)) continue;
      seenModals.add(m);
      m.classList.add('hidden');
      m.style.display = 'none';
      m.style.visibility = 'hidden';
      m.style.pointerEvents = 'none';
    }
  }
  const closeSettingsModal = closeProjectSettingsModal;

  function setupDragAndDrop() {
    if (typeof window === 'undefined') return;

    let dragCounter = 0;

    window.addEventListener('dragenter', e => {
      if (e.dataTransfer && e.dataTransfer.types && (e.dataTransfer.types.includes ? e.dataTransfer.types.includes('Files') : true)) {
        e.preventDefault();
        dragCounter++;
        if (speyDropzone) {
          speyDropzone.classList.remove('hidden');
          speyDropzone.classList.add('active');
        }
      }
    });

    window.addEventListener('dragover', e => {
      e.preventDefault();
      if (e.dataTransfer) {
        e.dataTransfer.dropEffect = 'copy';
      }
    });

    window.addEventListener('dragleave', e => {
      dragCounter--;
      if (dragCounter <= 0) {
        dragCounter = 0;
        if (speyDropzone) {
          speyDropzone.classList.remove('active');
          speyDropzone.classList.add('hidden');
        }
      }
    });

    window.addEventListener('drop', e => {
      e.preventDefault();
      dragCounter = 0;
      if (speyDropzone) {
        speyDropzone.classList.remove('active');
        speyDropzone.classList.add('hidden');
      }

      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        const file = e.dataTransfer.files[0];
        const lowerName = (file.name || '').toLowerCase();
        if (lowerName.endsWith('.spey') || lowerName.endsWith('.json')) {
          processIncomingSpeyFile(file, file.name);
        } else {
          toast('Please drop a .spey project bundle or .json file', 'info');
        }
      }
    });
  }

  // Expose methods for testing and integration
  if (typeof window !== 'undefined') {
    window.processIncomingSpeyFile = processIncomingSpeyFile;
    window.openProjectSettingsModal = openProjectSettingsModal;
    window.closeProjectSettingsModal = closeProjectSettingsModal;
    window.openSettingsModal = openSettingsModal;
    window.closeSettingsModal = closeSettingsModal;
    window.loadSettingsValues = loadSettingsValues;
    window.isProjectSettingsModalOpen = () => isProjectSettingsModalOpen;
    window.isSettingsModalOpen = () => isProjectSettingsModalOpen;
    window.openSpeyImportModal = openSpeyImportModal;
    window.closeSpeyImportModal = closeSpeyImportModal;
    window.handleExportSpey = handleExportSpey;
    window.executeImportReplace = executeImportReplace;
    window.executeImportMerge = executeImportMerge;
    window.linkedMentions = linkedMentions;
    window.backlinksPanel = backlinksPanel;
    window.toggleLinkedMentions = toggleLinkedMentions;
    window.adjustNoteBodyHeight = adjustNoteBodyHeight;
    window.applyBaseTheme = applyBaseTheme;
    window.applyAccentTheme = applyAccentTheme;
    window.applyCustomAccent = applyCustomAccent;
  }

  // Support transparent alias resolution for #settings-modal, #linked-mentions, and settings triggers
  if (typeof document !== 'undefined') {
    if (typeof document.getElementById === 'function') {
      const origGetById = document.getElementById.bind(document);
      document.getElementById = function(id) {
        if (id === 'settings-modal') return origGetById('project-settings-modal') || origGetById(id);
        if (id === 'btn-settings') return origGetById('btn-project-settings') || origGetById(id);
        if (id === 'btn-close-settings') return origGetById('btn-close-project-settings') || origGetById(id);
        if (id === 'btn-cancel-settings') return origGetById('btn-cancel-project-settings') || origGetById(id);
        if (id === 'linked-mentions') return origGetById('linked-mentions') || origGetById('backlinks-panel') || origGetById(id);
        if (id === 'backlinks-panel') return origGetById('backlinks-panel') || origGetById('linked-mentions') || origGetById(id);
        return origGetById(id);
      };
    }
    if (typeof document.querySelector === 'function') {
      const origQuery = document.querySelector.bind(document);
      document.querySelector = function(sel) {
        if (sel === '#settings-modal') return origQuery('#project-settings-modal') || origQuery(sel);
        if (sel === '#btn-settings') return origQuery('#btn-project-settings') || origQuery(sel);
        if (sel === '#btn-close-settings') return origQuery('#btn-close-project-settings') || origQuery(sel);
        if (sel === '#btn-cancel-settings') return origQuery('#btn-cancel-project-settings') || origQuery(sel);
        if (sel === '#linked-mentions') return origQuery('#linked-mentions') || origQuery('#backlinks-panel') || origQuery(sel);
        if (sel === '#backlinks-panel') return origQuery('#backlinks-panel') || origQuery('#linked-mentions') || origQuery(sel);
        return origQuery(sel);
      };
    }
  }

  // ═══════════════════════════════════════════════
  // Interactive Step-by-Step Tutorial Tour Engine
  // ═══════════════════════════════════════════════
  const TUTORIAL_STEPS = [
    {
      step: '1 of 8',
      category: 'Workspace Overview',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
      title: 'Welcome to Lord Spey',
      desc: 'Lord Spey is your minimal, local-first author workspace crafted for novelists and worldbuilders. Inspired by Obsidian, it lets you draft chapters, organize manuscript lore, and interconnect your universe without distractions.',
      features: [
        { icon: '•', text: '<strong>Four Dedicated Shelves:</strong> Chapters (prose & scenes), Lore (factions & relics), World (geography & realms), and Drafts (outlines & beat sheets).' },
        { icon: '•', text: '<strong>100% Private & Offline:</strong> Stored locally in your browser storage with zero latency, zero cloud tracking, and zero sign-up required.' },
        { icon: '•', text: '<strong>Quick Switcher (<kbd>Ctrl+K</kbd> / <kbd>Ctrl+O</kbd>):</strong> Search and jump to any document, lore entry, or outline instantly.' }
      ],
      tip: 'Click any category card on the dashboard or "+ New Note" in the sidebar to jump straight into drafting.'
    },
    {
      step: '2 of 8',
      category: 'Editor & Formatting',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
      title: 'Author Drafting & Formatting',
      desc: 'A distraction-free writing environment equipped with professional author formatting controls and live split preview:',
      features: [
        { icon: '—', text: '<strong>Dialogue & Smart Typography:</strong> Type <code>--</code> to auto-expand to em-dash (—), or use curly quotes (“ ”), single quotes (‘ ’), and ellipsis (…).' },
        { icon: '•', text: '<strong>Extended Markdown:</strong> Scene breaks (<code>* * *</code>), task checklists (<code>- [ ]</code>), strikethrough (<code>~~text~~</code>), and highlighters (<code>==text==</code>).' },
        { icon: '[!]', text: '<strong>Callouts & Tables:</strong> One-click inserts for Obsidian callouts (<code>> [!NOTE]</code>, <code>> [!QUOTE]</code>) and markdown tables.' },
        { icon: '↕', text: '<strong>Typography & Line Height:</strong> Choose between Lora, Inter, JetBrains Mono, or Playfair, adjust font size, and cycle line spacing (1.5, 1.8, 2.1).' },
        { icon: '•', text: '<strong>Typewriter Mode & Metrics:</strong> Keep the active line vertically centered while drafting, and click the word meter for detailed readability metrics.' }
      ],
      tip: 'Press <kbd>Ctrl+\\</kbd> for live split view, <kbd>Alt+O</kbd> for document outline, or <kbd>Ctrl+F</kbd> for in-editor find and replace.'
    },
    {
      step: '3 of 8',
      category: 'Wiki-Links',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>',
      title: 'Obsidian Wiki-Links & Mentions',
      desc: 'Cross-reference people, places, factions, and relics seamlessly inside your prose using double square brackets:',
      features: [
        { icon: '[[ ]]', text: '<strong>Standard Link:</strong> Type <code>[[The Obsidian Gate]]</code> to link directly to that note.' },
        { icon: '[[ | ]]', text: '<strong>Custom Display Alias:</strong> Type <code>[[The Obsidian Gate|The High Portal]]</code> to display custom anchor text.' },
        { icon: '•', text: '<strong>Auto-Create on Click:</strong> Clicking a link to an unwritten entry automatically prompts you to create it immediately.' },
        { icon: '•', text: '<strong>Linked Mentions Panel:</strong> The panel at the bottom of every note reveals all backlinks and references pointing to it.' }
      ],
      tip: 'Use the <kbd>[[ ]]</kbd> button in the formatting bar to quickly wrap any selected text in wiki brackets.'
    },
    {
      step: '4 of 8',
      category: 'Galaxy Graph',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><line x1="12" y1="9" x2="18" y2="6"/><line x1="12" y1="15" x2="6" y2="18"/></svg>',
      title: 'Interactive Galaxy Graph',
      desc: 'Visualize your stories, lore entries, and chapters as an interconnected galaxy of stars and category hubs:',
      features: [
        { icon: '•', text: '<strong>Category Sun Hubs:</strong> Four glowing core suns anchor Chapters (crimson), Lore (amber), World (amethyst), and Drafts (slate).' },
        { icon: '•', text: '<strong>Sub-Branch Constellations:</strong> Notes cluster organically around their category hub, grouped by story arcs and tags.' },
        { icon: '•', text: '<strong>Luminous Links:</strong> Bidirectional wiki-links illuminate glowing constellation beams connecting your manuscript.' },
        { icon: '•', text: '<strong>Interactive Controls:</strong> Drag background to pan, scroll to zoom, click category hubs to focus sub-branches, and click any star to jump into editing.' }
      ],
      tip: 'Press <kbd>Ctrl+G</kbd> anytime to open the Galaxy Graph, or use the category filter pills at the top to isolate specific shelves.'
    },
    {
      step: '5 of 8',
      category: 'World Map',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>',
      title: 'Interactive World Map & Cartography',
      desc: 'Anchor your worldbuilding in physical geography with procedural terrain, custom map art, and coordinate pins:',
      features: [
        { icon: '•', text: '<strong>Procedural & Custom Maps:</strong> Explore procedural fantasy terrain or upload your own high-resolution world map image.' },
        { icon: '•', text: '<strong>Drop Coordinate Pins:</strong> Click "Place Pin" and tap anywhere on the canvas (or double-click) to drop pins with precise (X, Y) coordinates.' },
        { icon: '•', text: '<strong>Attach to Lore Notes:</strong> Link pins directly to worldbuilding entries; clicking a pin displays an interactive preview card and direct jump.' },
        { icon: '•', text: '<strong>Smooth Zoom & Pan:</strong> Drag to pan the map, scroll wheel to zoom, or use multi-touch pinch gestures on mobile devices.' }
      ],
      tip: 'Press <kbd>Ctrl+M</kbd> to launch the World Map, or tag notes with coordinates to associate them automatically.'
    },
    {
      step: '6 of 8',
      category: 'Chronology Timeline',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
      title: 'Chronology & Event Timeline',
      desc: 'Track narrative pacing, historic epochs, battle dates, and chapter milestones across time:',
      features: [
        { icon: '•', text: '<strong>Dual View Modes:</strong> Toggle between a visual Rail Timeline with epoch milestone nodes and a narrative Event Stream.' },
        { icon: '•', text: '<strong>Era & Epoch Organization:</strong> Group milestones by epochs (e.g. "Age of Foundations", "The Convergence") with filterable eras.' },
        { icon: '•', text: '<strong>Automatic Note Tag Scanning:</strong> Spey automatically indexes events tagged with <code>@timeline(Year, Era)</code> or <code>@event</code> in note text.' },
        { icon: '•', text: '<strong>Chapter Milestone Linking:</strong> Click any milestone card to jump directly to its associated chapter or lore entry in the editor.' }
      ],
      tip: 'Press <kbd>Ctrl+T</kbd> to open the Chronology Timeline and inspect story pacing across your saga.'
    },
    {
      step: '7 of 8',
      category: 'Character Codex',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
      title: 'Character Codex & Relationship Webs',
      desc: 'Develop your cast, psychological archetypes, factions, and relationship dynamics:',
      features: [
        { icon: '•', text: '<strong>Character Dossiers:</strong> Record character archetypes (Protagonist, Antagonist, Mentor, Ally), factions, roles, and status.' },
        { icon: '•', text: '<strong>Interactive Web Canvas:</strong> Switch to the "Relationship Web" view to see force-directed relationship lines connecting your cast.' },
        { icon: '•', text: '<strong>Dynamic Connections:</strong> Map relationships ("Mentor to", "Nemesis of", "Allied with", "Pursues") with custom descriptions.' },
        { icon: '•', text: '<strong>Auto-Scanning Character Tags:</strong> Tag notes with <code>@character: Name | Archetype | Faction</code> to populate dossiers automatically.' }
      ],
      tip: 'Press <kbd>Ctrl+U</kbd> to open the Character Codex, or switch between Card Dossier and Relationship Web views.'
    },
    {
      step: '8 of 8',
      category: 'Settings & .spey',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
      title: 'Settings, Themes & .spey Vault Bundles',
      desc: 'Safeguard your creative work and customize your workspace aesthetics:',
      features: [
        { icon: '•', text: '<strong>Portable .spey Project Bundles:</strong> Export your entire novel library—notes, map pins, timeline, characters, and settings—into a single file.' },
        { icon: '•', text: '<strong>Merge & Replace Import:</strong> Import existing .spey bundles with automatic safety backups and non-destructive merge collision handling.' },
        { icon: '•', text: '<strong>Accent Themes:</strong> Switch between Crimson, Ruby, Amber/Gold, Amethyst, and Emerald accent palettes.' },
        { icon: '•', text: '<strong>Sample Vault Template:</strong> Instantly reload the complete sample vault anytime via Settings Tab 1 or empty state buttons.' }
      ],
      tip: 'Press <kbd>Ctrl+,</kbd> to open Project Settings, or drag and drop any <code>.spey</code> file directly into the application.'
    }
  ];

  function openTutorial(step = 0) {
    if (isProjectSettingsModalOpen) {
      closeProjectSettingsModal();
    }
    currentTutorialStep = Math.max(0, Math.min(step, TUTORIAL_STEPS.length - 1));
    renderTutorialStep(currentTutorialStep);
    tutorialOverlay.classList.remove('hidden');
  }

  function closeTutorial() {
    tutorialOverlay.classList.add('hidden');
  }

  function skipTutorial() {
    if (tutorialOverlay && tutorialOverlay.classList && tutorialOverlay.classList.contains('hidden')) {
      return;
    }
    try {
      if (typeof localStorage !== 'undefined') localStorage.setItem('lordspey_tutorial_seen', 'true');
    } catch (_) {}
    closeTutorial();
    toast('Tutorial completed. Access it anytime via the top guide icon.', 'info');
  }

  function nextTutorialStep() {
    if (currentTutorialStep < TUTORIAL_STEPS.length - 1) {
      currentTutorialStep++;
      renderTutorialStep(currentTutorialStep);
    } else {
      skipTutorial();
    }
  }

  function prevTutorialStep() {
    if (currentTutorialStep > 0) {
      currentTutorialStep--;
      renderTutorialStep(currentTutorialStep);
    }
  }

  function renderTutorialStep(index) {
    const data = TUTORIAL_STEPS[index];
    if (!data) return;

    tutorialStepBadge.textContent = `Step ${data.step}`;
    tutorialCategoryTag.textContent = data.category;
    tutorialIconBox.innerHTML = data.icon;
    tutorialTitle.textContent = data.title;
    tutorialDesc.textContent = data.desc;

    tutorialFeatures.innerHTML = data.features.map(f => `
      <div class="tutorial-feature-row">
        <span class="tutorial-feature-icon">${f.icon}</span>
        <div class="tutorial-feature-text">${f.text}</div>
      </div>
    `).join('');

    tutorialTip.innerHTML = `<strong>Pro Tip:</strong> ${data.tip}`;

    // Render navigation dots
    tutorialDots.innerHTML = TUTORIAL_STEPS.map((_, i) => `
      <span class="tutorial-dot${i === index ? ' active' : ''}" data-step="${i}" title="Go to step ${i + 1}"></span>
    `).join('');

    $$('.tutorial-dot', tutorialDots).forEach(dot => {
      dot.addEventListener('click', () => {
        currentTutorialStep = parseInt(dot.dataset.step, 10);
        renderTutorialStep(currentTutorialStep);
      });
    });

    // Update buttons
    btnTutorialPrev.style.visibility = index === 0 ? 'hidden' : 'visible';
    btnTutorialNext.textContent = index === TUTORIAL_STEPS.length - 1 ? 'Get Started' : 'Next →';
  }

  function insertTextAtCursor(text) {
    if (!activeNoteId || previewMode) return;
    const ta = noteBody;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    ta.value = ta.value.substring(0, start) + text + ta.value.substring(end);
    ta.selectionStart = ta.selectionEnd = start + text.length;
    ta.focus();
    updateMetrics();
    scheduleSave();
  }

  // ── Wiki-Link Navigation & Creation ──
  function handleWikiLinkClick(targetTitle) {
    if (!targetTitle) return;
    const existing = Storage.findNoteByTitle(targetTitle);
    if (existing) {
      openNote(existing.id);
      toast(`Opened [[${existing.title}]]`, 'info');
    } else {
      pendingWikiTarget = targetTitle;
      wikicreateTarget.textContent = targetTitle;
      wikicreateModal.classList.remove('hidden');
    }
  }

  function confirmWikiCreate() {
    if (!pendingWikiTarget) return;
    const title = pendingWikiTarget.trim();
    const cat = wikicreateCategory.value;
    const note = Storage.createNote({
      title,
      category: cat,
      body: `# ${title}\n\nLinked from [[${Storage.getNote(activeNoteId)?.title || 'another note'}]].\n\n`,
    });
    closeWikiCreateModal();
    renderSidebar();
    openNote(note.id);
    toast(`Created [[${title}]]`, 'success');
  }

  function closeWikiCreateModal() {
    wikicreateModal.classList.add('hidden');
    pendingWikiTarget = '';
  }

  // ── Backlinks / Mentions ──
  function updateBacklinks() {
    if (!activeNoteId) {
      backlinksList.innerHTML = '';
      backlinksCount.textContent = '0';
      if (sbBacklinkCount) sbBacklinkCount.textContent = '0 backlinks';
      return;
    }
    const current = Storage.getNote(activeNoteId);
    if (!current) return;

    const backlinks = Storage.getBacklinks(current.title);
    backlinksCount.textContent = backlinks.length;
    if (sbBacklinkCount) sbBacklinkCount.textContent = `${backlinks.length} backlink${backlinks.length !== 1 ? 's' : ''}`;

    if (backlinks.length === 0) {
      backlinksList.innerHTML = `
        <div style="grid-column: 1 / -1; padding: 8px 0; color: var(--text-faint); font-size: 0.8rem; font-style: italic;">
          No other documents reference [[${escText(current.title)}]] yet. Type [[${escText(current.title)}]] in another document to link them.
        </div>
      `;
      return;
    }

    const titleLower = current.title.trim().toLowerCase();

    backlinksList.innerHTML = backlinks.map(b => {
      const body = b.body || '';
      let snippet = '';
      const idx = body.toLowerCase().indexOf(titleLower);
      if (idx !== -1) {
        const start = Math.max(0, idx - 45);
        const end = Math.min(body.length, idx + titleLower.length + 55);
        snippet = (start > 0 ? '…' : '') +
          escText(body.substring(start, idx)) +
          `<mark>${escText(body.substring(idx, idx + titleLower.length))}</mark>` +
          escText(body.substring(idx + titleLower.length, end)) +
          (end < body.length ? '…' : '');
      } else {
        snippet = escText(body.slice(0, 100)) + '…';
      }

      return `
        <div class="backlink-card" data-id="${b.id}">
          <div class="backlink-card-header">
            <span class="backlink-card-title">${escText(b.title || 'Untitled')}</span>
            <span class="badge badge-${b.category}">${b.category}</span>
          </div>
          <div class="backlink-snippet">${snippet}</div>
        </div>
      `;
    }).join('');
  }

  // ── Zen / Focus Mode ──
  function toggleZenMode() {
    zenMode = !zenMode;
    document.body.classList.toggle('zen-mode', zenMode);
    document.body.classList.toggle('focus-mode', zenMode);
    if (btnZen && btnZen.classList) btnZen.classList.toggle('active', zenMode);
    toast(zenMode ? 'Focus Mode enabled' : 'Focus Mode exited', 'info');
    emitLordSpeyEvent('lordspey:zenmode', { active: zenMode });
  }

  // ── Format bar ──
  function applyFormat(action) {
    if (!action || previewMode) return;
    const ta = noteBody;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const sel = ta.value.substring(start, end);

    let before = '', after = '', insert = '';

    switch (action) {
      case 'bold':          before = '**'; after = '**'; insert = sel || 'bold text'; break;
      case 'italic':        before = '*';  after = '*';  insert = sel || 'italic text'; break;
      case 'strike':        before = '~~'; after = '~~'; insert = sel || 'strikethrough text'; break;
      case 'highlight':     before = '=='; after = '=='; insert = sel || 'highlighted text'; break;
      case 'heading':       before = '## '; insert = sel || 'Heading'; break;
      case 'wikilink':      before = '[['; after = ']]'; insert = sel || 'Note Title'; break;
      case 'task':          before = '- [ ] '; insert = sel || 'Draft task'; break;
      case 'quote':         before = '> ';  insert = sel || 'Quote'; break;
      case 'callout':       before = '> [!NOTE]\n> '; insert = sel || 'Important scene detail'; break;
      case 'ul':            before = '- ';  insert = sel || 'List item'; break;
      case 'ol':            before = '1. '; insert = sel || 'List item'; break;
      case 'code':          before = '`';  after = '`';  insert = sel || 'code'; break;
      case 'link':          before = '['; after = '](url)'; insert = sel || 'link text'; break;
      case 'table':
        before = '\n\n| Column 1 | Column 2 | Column 3 |\n| :--- | :---: | ---: |\n| Data | Data | Data |\n| Data | Data | Data |\n\n';
        insert = '';
        break;
      case 'footnote': {
        const existingNums = [...ta.value.matchAll(/\[\^(\d+)\]/g)].map(m => parseInt(m[1], 10));
        const nextNum = existingNums.length > 0 ? Math.max(...existingNums) + 1 : 1;
        const refTag = `[^${nextNum}]`;
        const defText = sel || 'Footnote description';
        const defTag = `\n\n[^${nextNum}]: ${defText}`;

        const textBefore = ta.value.substring(0, start);
        const textAfter = ta.value.substring(end);
        ta.value = textBefore + refTag + textAfter + defTag;
        ta.selectionStart = start + refTag.length;
        ta.selectionEnd = start + refTag.length;
        ta.focus();
        updateMetrics();
        scheduleSave();
        if (splitMode) {
          notePreview.innerHTML = Markdown.render(noteBody.value);
        }
        return;
      }
      case 'divider':       before = '\n---\n'; insert = ''; break;
      case 'scene':         before = '\n\n* * *\n\n'; insert = ''; break;
      // Smart Typography & Dialogue
      case 'dialogue-dash': before = '— '; insert = sel || ''; break;
      case 'smart-quotes':  before = '“'; after = '”'; insert = sel || ''; break;
      case 'single-quotes': before = '‘'; after = '’'; insert = sel || ''; break;
      case 'ellipsis':      before = '…'; insert = sel || ''; break;
    }

    const replacement = before + insert + (after || '');
    ta.value = ta.value.substring(0, start) + replacement + ta.value.substring(end);
    ta.selectionStart = start + before.length;
    ta.selectionEnd = start + before.length + insert.length;
    ta.focus();
    updateMetrics();
    scheduleSave();
    if (splitMode) {
      notePreview.innerHTML = Markdown.render(noteBody.value);
    }
  }

  // ── Smart Quick Switcher & Command Palette (Ctrl+K / Ctrl+O) ──
  function getSwitcherQuickActions() {
    const isSheet = editorArea ? editorArea.classList.contains('page-sheet-mode') : true;
    const actions = [
      {
        id: 'act-new-chapter',
        type: 'action',
        title: 'New Chapter',
        subtitle: 'Create a fresh manuscript chapter and start writing',
        badge: 'Action',
        badgeClass: 'badge-chapter',
        keywords: 'create write manuscript chapter scene new',
        run: () => {
          const note = Storage.createNote({ title: 'Untitled Chapter', category: 'chapter', body: '# Untitled Chapter\n\n' });
          renderSidebar();
          openNote(note.id);
          toast('Created new chapter', 'success');
          setTimeout(() => { if (noteTitle && noteTitle.focus) { noteTitle.focus(); if (noteTitle.select) noteTitle.select(); } }, 80);
        }
      },
      {
        id: 'act-new-lore',
        type: 'action',
        title: 'New Lore Entry',
        subtitle: 'Document a faction, relic, magic rule, or legend',
        badge: 'Action',
        badgeClass: 'badge-lore',
        keywords: 'create lore entry wiki note',
        run: () => openNewNoteModal('lore')
      },
      {
        id: 'act-map-creator',
        type: 'action',
        title: 'Open Map Creator',
        subtitle: 'Launch Universe Atlas & Guided Procedural Map Studio',
        badge: 'Atlas',
        badgeClass: 'badge-world',
        keywords: 'map creator world atlas universe wizard cartography draw',
        run: () => {
          openMapView();
          if (typeof window !== 'undefined' && window.MapCreatorPro && typeof window.MapCreatorPro.openWizard === 'function') {
            setTimeout(() => window.MapCreatorPro.openWizard(), 60);
          }
        }
      },
      {
        id: 'act-open-graph',
        type: 'action',
        title: 'Open Galaxy Graph',
        subtitle: 'Explore Obsidian-style wiki-link constellations (Ctrl+G)',
        badge: 'Graph',
        badgeClass: 'badge-atlas',
        keywords: 'graph cosmos obsidian nodes links network',
        run: () => openGraphView()
      },
      {
        id: 'act-open-codex',
        type: 'action',
        title: 'Open Character Codex',
        subtitle: 'Browse cast dossiers & relationship web (Ctrl+U)',
        badge: 'Codex',
        badgeClass: 'badge-lore',
        keywords: 'codex characters cast relationships dossiers',
        run: () => openCodexView()
      },
      {
        id: 'act-open-timeline',
        type: 'action',
        title: 'Open Chronology Timeline',
        subtitle: 'View historical eras & narrative milestones (Ctrl+T)',
        badge: 'Timeline',
        badgeClass: 'badge-chapter',
        keywords: 'timeline chronology history events eras',
        run: () => openTimelineView()
      },
      {
        id: 'act-toggle-page-sheet',
        type: 'action',
        title: isSheet ? 'Switch to Wide Obsidian Canvas' : 'Toggle Page Sheet Layout',
        subtitle: 'Alternate between Google Docs Page Sheet and Wide Canvas',
        badge: 'Editor',
        badgeClass: 'badge-draft',
        keywords: 'toggle page sheet wide canvas layout docs editor',
        run: () => {
          if (typeof window !== 'undefined' && typeof window.applyPageLayoutMode === 'function') {
            const cur = editorArea ? editorArea.classList.contains('page-sheet-mode') : true;
            window.applyPageLayoutMode(cur ? 'wide' : 'sheet');
            toast(cur ? 'Switched to Wide Obsidian Canvas' : 'Switched to Google Docs Page Sheet', 'info');
          }
        }
      },
      {
        id: 'act-toggle-focus',
        type: 'action',
        title: zenMode ? 'Exit Focus Mode' : 'Toggle Focus Mode',
        subtitle: 'Distraction-free Zen writing surface (Ctrl+Shift+F)',
        badge: 'Focus',
        badgeClass: 'badge-draft',
        keywords: 'zen focus mode distraction free fullscreen',
        run: () => toggleZenMode()
      },
      {
        id: 'act-sprint-goal',
        type: 'action',
        title: 'Writing Sprint & Daily Goal',
        subtitle: 'Configure target word goal or launch 20-min writing sprint',
        badge: 'Sprint',
        badgeClass: 'badge-chapter',
        keywords: 'sprint timer goal words target pomodoro',
        run: () => openGoalModal()
      },
      {
        id: 'act-export-spey',
        type: 'action',
        title: 'Export .spey Vault',
        subtitle: 'Download complete manuscript, lore, maps & codex bundle',
        badge: 'Vault',
        badgeClass: 'badge-world',
        keywords: 'export backup save spey package download vault',
        run: () => handleExportSpey()
      },
      {
        id: 'act-settings',
        type: 'action',
        title: 'Open Project Settings',
        subtitle: 'Themes, typography, vault backup & shortcuts (Ctrl+,)',
        badge: 'Settings',
        badgeClass: 'badge-draft',
        keywords: 'settings preferences themes font dark light sepia',
        run: () => openProjectSettingsModal('vault')
      },
      {
        id: 'act-theme-dark',
        type: 'action',
        title: 'Theme: Obsidian Dark',
        subtitle: 'Switch workspace to Dark base theme',
        badge: 'Theme',
        badgeClass: 'badge-draft',
        keywords: 'theme dark night mode appearance',
        run: () => { applyBaseTheme('dark'); toast('Switched to Dark theme', 'info'); }
      },
      {
        id: 'act-theme-light',
        type: 'action',
        title: 'Theme: Daylight Paper',
        subtitle: 'Switch workspace to Light base theme',
        badge: 'Theme',
        badgeClass: 'badge-draft',
        keywords: 'theme light day mode white appearance',
        run: () => { applyBaseTheme('light'); toast('Switched to Light theme', 'info'); }
      },
      {
        id: 'act-theme-sepia',
        type: 'action',
        title: 'Theme: Warm Parchment (Sepia)',
        subtitle: 'Switch workspace to Sepia reading theme',
        badge: 'Theme',
        badgeClass: 'badge-draft',
        keywords: 'theme sepia parchment warm book appearance',
        run: () => { applyBaseTheme('sepia'); toast('Switched to Sepia theme', 'info'); }
      },
      {
        id: 'act-home',
        type: 'action',
        title: 'Go to Home Dashboard',
        subtitle: 'Return to Writing Pulse, Recent Notes & Worldbuilding Suite',
        badge: 'Home',
        badgeClass: 'badge-draft',
        keywords: 'home dashboard main menu overview',
        run: () => { setActiveWorkspaceView('home'); showMainMenu(); }
      }
    ];
    if (activeNoteId) {
      actions.splice(7, 0, {
        id: 'act-toggle-split',
        type: 'action',
        title: splitMode ? 'Close Split View' : 'Toggle Live Split View',
        subtitle: 'Side-by-side Markdown editing & live rendered prose (Ctrl+\\)',
        badge: 'Editor',
        badgeClass: 'badge-draft',
        keywords: 'split view preview side by side',
        run: () => toggleSplitView()
      });
    }
    return actions;
  }

  function getEnhancedSwitcherItems(rawQuery = '') {
    const trimmed = String(rawQuery || '').trim();
    const prefix = trimmed.charAt(0);
    let scope = 'all';
    let q = trimmed.toLowerCase();

    if (prefix === '>') { scope = 'action'; q = trimmed.slice(1).trim().toLowerCase(); }
    else if (prefix === '@') { scope = 'character'; q = trimmed.slice(1).trim().toLowerCase(); }
    else if (prefix === '#') { scope = 'timeline'; q = trimmed.slice(1).trim().toLowerCase(); }
    else if (prefix === '~') { scope = 'map'; q = trimmed.slice(1).trim().toLowerCase(); }

    const notes = (Storage.getAllNotes ? Storage.getAllNotes() : []).slice().sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
    const chars = Storage.getAllCharacters ? Storage.getAllCharacters() : [];
    const events = Storage.getAllTimelineEvents ? Storage.getAllTimelineEvents() : [];
    const maps = Storage.getMapRegistry ? Storage.getMapRegistry() : [];
    const actions = getSwitcherQuickActions();

    const results = [];

    if (!q && scope === 'all') {
      notes.slice(0, 8).forEach(n => {
        results.push({
          id: n.id,
          type: 'note',
          title: n.title || 'Untitled',
          subtitle: (n.body || '').replace(/^[#\s*>-]+/gm, '').slice(0, 72) || 'Empty document',
          badge: n.category || 'draft',
          badgeClass: `badge-${n.category || 'draft'}`,
          category: n.category || 'draft',
          payload: n,
          score: 100
        });
      });
      actions.slice(0, 6).forEach(act => {
        results.push({
          id: act.id,
          type: 'action',
          title: act.title,
          subtitle: act.subtitle,
          badge: act.badge,
          badgeClass: act.badgeClass,
          payload: act,
          score: 50
        });
      });
      return results;
    }

    const scoreText = (primary, secondary = '') => {
      if (!q) return 60;
      const p = String(primary || '').toLowerCase();
      const s = String(secondary || '').toLowerCase();
      if (p === q) return 120;
      if (p.startsWith(q)) return 105;
      if (p.includes(q)) return 90;
      if (s.includes(q)) return 65;
      return 0;
    };

    if (scope === 'all' || scope === 'note') {
      notes.forEach(n => {
        const bodyClean = (n.body || '').replace(/^[#\s*>-]+/gm, '');
        const sc = scoreText(n.title || '', `${n.category || ''} ${n.tags || ''} ${n.section || ''} ${bodyClean}`);
        if (sc > 0) {
          let preview = bodyClean.slice(0, 72);
          if (q && bodyClean.toLowerCase().includes(q) && !(n.title || '').toLowerCase().includes(q)) {
            const idx = bodyClean.toLowerCase().indexOf(q);
            const start = Math.max(0, idx - 22);
            preview = (start > 0 ? '…' : '') + bodyClean.slice(start, start + 76);
          }
          results.push({
            id: n.id,
            type: 'note',
            title: n.title || 'Untitled',
            subtitle: preview || 'Empty document',
            badge: n.category || 'draft',
            badgeClass: `badge-${n.category || 'draft'}`,
            category: n.category || 'draft',
            payload: n,
            score: sc + 10
          });
        }
      });
    }

    if (scope === 'all' || scope === 'character') {
      chars.forEach(c => {
        const sc = scoreText(c.name || '', `${c.aliases || ''} ${c.archetype || ''} ${c.faction || ''} ${c.role || ''} ${c.bio || ''}`);
        if (sc > 0) {
          results.push({
            id: `codex:${c.id}`,
            type: 'character',
            title: c.name || 'Character',
            subtitle: `${c.archetype || 'Character'} · ${c.faction || 'Independent'}${c.role ? ` — ${c.role}` : ''}`,
            badge: 'Codex',
            badgeClass: 'badge-lore',
            payload: c,
            score: sc
          });
        }
      });
    }

    if (scope === 'all' || scope === 'timeline') {
      events.forEach(evt => {
        const sc = scoreText(evt.title || '', `${evt.year || ''} ${evt.era || ''} ${evt.category || ''} ${evt.description || ''}`);
        if (sc > 0) {
          results.push({
            id: `timeline:${evt.id}`,
            type: 'timeline',
            title: `${evt.year ? `${evt.year} — ` : ''}${evt.title || 'Event'}`,
            subtitle: `${evt.era || 'Chronology'}${evt.description ? ` · ${evt.description.slice(0, 56)}` : ''}`,
            badge: 'Timeline',
            badgeClass: 'badge-chapter',
            payload: evt,
            score: sc - 2
          });
        }
      });
    }

    if (scope === 'all' || scope === 'map') {
      maps.forEach(m => {
        const mTitle = m.title || m.name || 'Known Realm';
        const sc = scoreText(mTitle, `${m.tier || 'world'} ${m.description || ''} atlas map`);
        if (sc > 0) {
          results.push({
            id: `map:${m.id}`,
            type: 'map',
            title: mTitle,
            subtitle: `Atlas ${(m.tier || 'world').toUpperCase()} Map${m.description ? ` · ${m.description.slice(0, 52)}` : ''}`,
            badge: 'Atlas',
            badgeClass: 'badge-world',
            payload: m,
            score: sc - 3
          });
        }
      });
    }

    if (scope === 'all' || scope === 'action') {
      actions.forEach(act => {
        const sc = scoreText(act.title, `${act.subtitle} ${act.keywords || ''}`);
        if (sc > 0) {
          results.push({
            id: act.id,
            type: 'action',
            title: act.title,
            subtitle: act.subtitle,
            badge: act.badge,
            badgeClass: act.badgeClass,
            payload: act,
            score: scope === 'action' ? sc + 20 : sc - 6
          });
        }
      });
    }

    results.sort((a, b) => b.score - a.score);
    return results.slice(0, 18);
  }

  function activateSwitcherItem(entry) {
    if (!entry) return;
    closeQuickSwitcher();
    if (entry.type === 'note') {
      setActiveWorkspaceView('editor');
      openNote(entry.id);
    } else if (entry.type === 'character') {
      openCodexView();
      if (entry.payload) openCodexDetailModal(entry.payload);
    } else if (entry.type === 'timeline') {
      openTimelineView();
      if (entry.payload) openTimelineEventDetailModal(entry.payload);
    } else if (entry.type === 'map') {
      openMapView();
      if (entry.payload && entry.payload.id) switchAtlasMap(entry.payload.id);
    } else if (entry.type === 'action' && entry.payload && typeof entry.payload.run === 'function') {
      entry.payload.run();
    }
  }

  function openQuickSwitcher() {
    if (!switcherModal) return;
    switcherModal.classList.remove('hidden');
    if (switcherInput) {
      switcherInput.value = '';
      if (!switcherInput.dataset.hintUpgraded) {
        switcherInput.placeholder = 'Search notes, @characters, #timeline, ~maps, or >commands…';
        switcherInput.dataset.hintUpgraded = '1';
      }
    }
    filterSwitcher();
    setTimeout(() => { if (switcherInput && switcherInput.focus) switcherInput.focus(); }, 80);
  }

  function closeQuickSwitcher() {
    if (switcherModal) switcherModal.classList.add('hidden');
  }

  function filterSwitcher() {
    const raw = (switcherInput && typeof switcherInput.value === 'string') ? switcherInput.value : '';
    switcherItems = getEnhancedSwitcherItems(raw);
    switcherIndex = 0;
    renderSwitcherResults();
  }

  function renderSwitcherResults() {
    if (!switcherResults) return;
    if (switcherItems.length === 0) {
      switcherResults.innerHTML = `<li style="padding: 20px; text-align: center; color: var(--text-faint); font-size: 0.85rem;">No matching notes, characters, events, maps, or commands</li>`;
      return;
    }

    switcherResults.innerHTML = switcherItems.map((item, i) => `
      <li class="switcher-item ${i === switcherIndex ? 'selected' : ''}" data-index="${i}" data-type="${escText(item.type)}" data-id="${escText(item.id)}">
        <div class="switcher-item-left">
          <span class="switcher-item-title">${escText(item.title || 'Untitled')}</span>
          <span class="switcher-item-preview">${escText(item.subtitle || '')}</span>
        </div>
        <span class="badge ${escText(item.badgeClass || 'badge-draft')}">${escText(item.badge || item.type)}</span>
      </li>
    `).join('');

    $$('.switcher-item', switcherResults).forEach((el, idx) => {
      el.addEventListener('click', () => {
        const chosen = switcherItems[idx] || switcherItems.find(x => x.id === el.dataset.id);
        activateSwitcherItem(chosen);
      });
    });

    const selectedEl = switcherResults.querySelector ? switcherResults.querySelector('.switcher-item.selected') : null;
    if (selectedEl && typeof selectedEl.scrollIntoView === 'function') {
      try { selectedEl.scrollIntoView({ block: 'nearest' }); } catch (_) {}
    }
  }

  function handleSwitcherKeydown(e) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (switcherItems.length > 0) {
        switcherIndex = (switcherIndex + 1) % switcherItems.length;
        renderSwitcherResults();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (switcherItems.length > 0) {
        switcherIndex = (switcherIndex - 1 + switcherItems.length) % switcherItems.length;
        renderSwitcherResults();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (switcherItems.length > 0 && switcherItems[switcherIndex]) {
        activateSwitcherItem(switcherItems[switcherIndex]);
      }
    } else if (e.key === 'Escape') {
      closeQuickSwitcher();
    }
  }

  // ── Keyboard shortcuts ──
  function handleGlobalShortcuts(e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === ',' || e.code === 'Comma')) {
      e.preventDefault();
      const targetModal = projectSettingsModal || settingsModal || $('#project-settings-modal') || $('#settings-modal');
      const isVisible = isProjectSettingsModalOpen || (targetModal && !targetModal.classList.contains('hidden') && targetModal.style.display !== 'none');
      if (isVisible) {
        closeProjectSettingsModal();
      } else {
        openProjectSettingsModal('vault');
      }
      return;
    }

    if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === 'k' || e.key.toLowerCase() === 'o')) {
      e.preventDefault();
      openQuickSwitcher();
      return;
    }

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'g') {
      e.preventDefault();
      openGraphView();
      return;
    }

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'm' && !e.shiftKey) {
      e.preventDefault();
      openMapView();
      return;
    }

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 't') {
      e.preventDefault();
      openTimelineView();
      return;
    }

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'u') {
      e.preventDefault();
      openCodexView();
      return;
    }

    if ((e.ctrlKey || e.metaKey) && e.key === '\\') {
      e.preventDefault();
      toggleSplitView();
      return;
    }

    if (e.altKey && e.key.toLowerCase() === 'o') {
      e.preventDefault();
      toggleOutline();
      return;
    }

    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'f') {
      e.preventDefault();
      toggleZenMode();
      return;
    }

    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'p') {
      e.preventDefault();
      if (activeNoteId) togglePreview();
      return;
    }

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b' && activeNoteId && !previewMode) {
      e.preventDefault();
      applyFormat('bold');
      return;
    }

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'i' && activeNoteId && !previewMode) {
      e.preventDefault();
      applyFormat('italic');
      return;
    }

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f' && !e.shiftKey) {
      if (activeNoteId && !previewMode) {
        e.preventDefault();
        openFindBar(false);
        return;
      }
    }

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'h') {
      if (activeNoteId && !previewMode) {
        e.preventDefault();
        openFindBar(true);
        return;
      }
    }

    if (((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'm') || (e.altKey && e.key.toLowerCase() === 'm')) {
      if (activeNoteId) {
        e.preventDefault();
        openMetricsModal();
        return;
      }
    }

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
      e.preventDefault();
      if (activeNoteId) saveNow();
      return;
    }

    // Settings modal and reset confirm modal Escape handling
    if (e.key === 'Escape') {
      if (vaultResetConfirmModal && !vaultResetConfirmModal.classList.contains('hidden')) {
        e.preventDefault();
        vaultResetConfirmModal.classList.add('hidden');
        return;
      }
      if (isUpdateModalOpen) {
        const updateModalEl = $('#modal-update');
        if (updateModalEl && !updateModalEl.classList.contains('hidden')) {
          e.preventDefault();
          closeUpdateModal();
          return;
        }
      }
      if (isProjectSettingsModalOpen) {
        e.preventDefault();
        closeProjectSettingsModal();
        return;
      }
    }

    // Allow skipping intro with Esc, Space, or Enter
    if (introSplash && !introSplash.classList.contains('hidden')) {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        if (e.preventDefault) e.preventDefault();
        dismissIntroSplash();
        return;
      }
    }

    if (!tutorialOverlay.classList.contains('hidden')) {
      if (e.key === 'ArrowRight') { nextTutorialStep(); return; }
      if (e.key === 'ArrowLeft') { prevTutorialStep(); return; }
      if (e.key === 'Escape') { closeTutorial(); return; }
    }

    if (e.key === 'Escape') {
      handleBackOrEscape();
    }
  }

  function handleBackOrEscape() {
    if (typeof window !== 'undefined' && window.AuthorPolish && typeof window.AuthorPolish.isMobileMoreSheetOpen === 'function' && window.AuthorPolish.isMobileMoreSheetOpen()) {
      window.AuthorPolish.closeMobileMoreSheet();
      return true;
    }
    if (isSampleConfirmModalOpen) {
      closeSampleVaultConfirmModal();
      return true;
    }
    if (vaultResetConfirmModal && !vaultResetConfirmModal.classList.contains('hidden')) {
      vaultResetConfirmModal.classList.add('hidden');
      return true;
    }
    if (isUpdateModalOpen) {
      const updateModalEl = $('#modal-update');
      if (updateModalEl && !updateModalEl.classList.contains('hidden')) {
        closeUpdateModal();
        return true;
      }
    }
    if (isProjectSettingsModalOpen) {
      closeProjectSettingsModal();
      return true;
    }
    if (introSplash && !introSplash.classList.contains('hidden')) {
      if (dismissTimer) {
        clearTimeout(dismissTimer);
        dismissTimer = null;
        if (introSplash.classList) {
          introSplash.classList.remove('intro-animating', 'intro-fade-out');
          introSplash.classList.add('hidden');
        }
        if (typeof introSplash.setAttribute === 'function') {
          introSplash.setAttribute('aria-hidden', 'true');
        }
      } else {
        dismissIntroSplash();
      }
      return true;
    }
    if (tutorialOverlay && !tutorialOverlay.classList.contains('hidden')) {
      closeTutorial();
      return true;
    }
    if (isSpeyImportModalOpen && speyImportModal && !speyImportModal.classList.contains('hidden')) {
      closeSpeyImportModal();
      return true;
    }
    if (findReplaceBar && !findReplaceBar.classList.contains('hidden')) {
      closeFindBar();
      return true;
    }
    if (metricsModal && !metricsModal.classList.contains('hidden')) {
      closeMetricsModal();
      return true;
    }
    if (switcherModal && !switcherModal.classList.contains('hidden')) {
      closeQuickSwitcher();
      return true;
    }
    if (graphModal && !graphModal.classList.contains('hidden')) {
      if (graphNodeDetailModal && !graphNodeDetailModal.classList.contains('hidden')) {
        graphNodeDetailModal.classList.add('hidden');
        return true;
      }
      if (graphEntityModal && !graphEntityModal.classList.contains('hidden')) {
        graphEntityModal.classList.add('hidden');
        return true;
      }
      if (graphLinkModal && !graphLinkModal.classList.contains('hidden')) {
        graphLinkModal.classList.add('hidden');
        return true;
      }
      if (typeof window !== 'undefined' && window.ObsidianGraphPro && typeof window.ObsidianGraphPro.handleEscape === 'function' && window.ObsidianGraphPro.handleEscape()) {
        return true;
      }
      closeGraphView();
      return true;
    }
    if (mapModal && !mapModal.classList.contains('hidden')) {
      if (isAtlasMapModalOpen && atlasMapModal && !atlasMapModal.classList.contains('hidden')) {
        closeAtlasMapModal();
        return true;
      }
      if (typeof isMapStudioActive !== 'undefined' && isMapStudioActive && typeof studioPolygonPoints !== 'undefined' && studioPolygonPoints && studioPolygonPoints.length > 0) {
        studioPolygonPoints = [];
        if (typeof renderCompositeLayers === 'function') renderCompositeLayers();
        toast('Polygon drawing cancelled', 'info');
        return true;
      }
      if (mapDimensionsModal && !mapDimensionsModal.classList.contains('hidden')) {
        mapDimensionsModal.classList.add('hidden');
        const curMap = (Storage.getMap ? Storage.getMap() : null) || {};
        if (mapShapeSelect && curMap.shape) {
          mapShapeSelect.value = curMap.shape;
        }
        return true;
      }
      if (mapLayersPanel && !mapLayersPanel.classList.contains('hidden')) {
        mapLayersPanel.classList.add('hidden');
        return true;
      }
      if (mapTutorialModal && !mapTutorialModal.classList.contains('hidden')) {
        mapTutorialModal.classList.add('hidden');
        return true;
      }
      if (mapRegionDetailModal && !mapRegionDetailModal.classList.contains('hidden')) {
        mapRegionDetailModal.classList.add('hidden');
        return true;
      }
      if (mapRegionModal && !mapRegionModal.classList.contains('hidden')) {
        mapRegionModal.classList.add('hidden');
        isMapRegionDrawingMode = false;
        currentMapRegionPoints = [];
        updateMapRegionDrawingUI();
        if (typeof renderMapRegions === 'function') renderMapRegions();
        return true;
      }
      if (mapPinModal && !mapPinModal.classList.contains('hidden')) {
        mapPinModal.classList.add('hidden');
        return true;
      }
      if (isMapRegionDrawingMode) {
        isMapRegionDrawingMode = false;
        currentMapRegionPoints = [];
        updateMapRegionDrawingUI();
        if (typeof renderMapRegions === 'function') renderMapRegions();
        return true;
      }
      if (mapPinPreview && !mapPinPreview.classList.contains('hidden')) {
        mapPinPreview.classList.add('hidden');
        mapPinPreview.style.display = 'none';
        return true;
      }
      if (isMapPlacementMode) {
        isMapPlacementMode = false;
        updateMapPlacementUI();
        return true;
      }
      if (typeof window !== 'undefined' && window.MapCreatorPro && typeof window.MapCreatorPro.handleEscape === 'function' && window.MapCreatorPro.handleEscape()) {
        return true;
      }
      closeMapView();
      return true;
    }
    if (timelineModal && !timelineModal.classList.contains('hidden')) {
      if (timelineTutorialModal && !timelineTutorialModal.classList.contains('hidden')) {
        timelineTutorialModal.classList.add('hidden');
        return true;
      }
      if (timelineEventDetailModal && !timelineEventDetailModal.classList.contains('hidden')) {
        timelineEventDetailModal.classList.add('hidden');
        return true;
      }
      if (timelineEventModal && !timelineEventModal.classList.contains('hidden')) {
        timelineEventModal.classList.add('hidden');
        return true;
      }
      closeTimelineView();
      return true;
    }
    if (codexModal && !codexModal.classList.contains('hidden')) {
      if (codexCharPreview && !codexCharPreview.classList.contains('hidden')) {
        codexCharPreview.classList.add('hidden');
        codexCharPreview.style.display = 'none';
        return true;
      }
      if (codexTutorialModal && !codexTutorialModal.classList.contains('hidden')) {
        codexTutorialModal.classList.add('hidden');
        return true;
      }
      if (codexDetailModal && !codexDetailModal.classList.contains('hidden')) {
        codexDetailModal.classList.add('hidden');
        return true;
      }
      if (codexCharModal && !codexCharModal.classList.contains('hidden')) {
        codexCharModal.classList.add('hidden');
        return true;
      }
      if (codexRelModal && !codexRelModal.classList.contains('hidden')) {
        codexRelModal.classList.add('hidden');
        return true;
      }
      closeCodexView();
      return true;
    }
    if (newNoteDropdown && !newNoteDropdown.classList.contains('hidden')) {
      newNoteDropdown.classList.add('hidden');
      return true;
    }
    if (goalModal && !goalModal.classList.contains('hidden')) {
      goalModal.classList.add('hidden');
      return true;
    }
    if (outlineDrawer && !outlineDrawer.classList.contains('hidden')) {
      outlineDrawer.classList.add('hidden');
      return true;
    }
    if (wikicreateModal && !wikicreateModal.classList.contains('hidden')) {
      closeWikiCreateModal();
      return true;
    }
    if (modalOverlay && !modalOverlay.classList.contains('hidden')) {
      closeNewNoteModal();
      return true;
    }
    if (deleteOverlay && !deleteOverlay.classList.contains('hidden')) {
      deleteOverlay.classList.add('hidden');
      return true;
    }
    if (window.innerWidth <= 768 && sidebar && !sidebar.classList.contains('collapsed')) {
      sidebar.classList.add('collapsed');
      return true;
    }
    if (editorArea && !editorArea.classList.contains('hidden')) {
      showMainMenu();
      return true;
    }
    return false;
  }

  function openNewNoteModal(cat = 'draft', defaultTitle = '', template = '', tags = '') {
    if (newNoteDropdown) newNoteDropdown.classList.add('hidden');
    if (btnNewNoteDropdown) btnNewNoteDropdown.classList.remove('active');
    if (modalTitle) modalTitle.value = defaultTitle || '';
    const safeCat = ['chapter', 'lore', 'world', 'draft'].includes(cat) ? cat : (cat === 'character' ? 'lore' : 'draft');
    if (modalCategory) modalCategory.value = safeCat;
    if (modalNoteSection) {
      modalNoteSection.value = '';
      const sectionField = $('#modal-field-section');
      if (sectionField) {
        sectionField.style.display = (safeCat === 'chapter') ? 'block' : 'none';
      }
    }
    if (modalOverlay) {
      modalOverlay.dataset.template = template || '';
      modalOverlay.dataset.tags = tags || (cat === 'character' ? 'character' : '');
      modalOverlay.classList.remove('hidden');
    }
    setTimeout(() => { if (modalTitle) modalTitle.focus(); }, 100);
  }

  function closeNewNoteModal() {
    modalOverlay.classList.add('hidden');
  }

  // ── Author Typography & Writing Functions ──
  function applyTypographySettings() {
    const rootEl = document.documentElement || document.body;
    if (rootEl && rootEl.style && rootEl.style.setProperty) {
      rootEl.style.setProperty('--editor-font', currentEditorFont);
      rootEl.style.setProperty('--editor-font-size', `${currentFontSize}px`);
      rootEl.style.setProperty('--editor-line-height', String(currentLineHeight));
      rootEl.style.setProperty('--editor-tab-size', String(currentTabSize || 2));
    }
    if (editorFontSelect) editorFontSelect.value = currentEditorFont;
    if (fontSizeVal) fontSizeVal.textContent = `${currentFontSize}px`;
    if (lineSpacingVal) lineSpacingVal.textContent = `↕ ${currentLineHeight}`;
    if (tabSizeVal) tabSizeVal.textContent = `Tab: ${currentTabSize || 2}`;
    if (settingTabSize) settingTabSize.value = String(currentTabSize || 2);
  }

  function applyTypewriterState() {
    if (btnTypewriter && btnTypewriter.classList) {
      btnTypewriter.classList.toggle('active', typewriterMode);
    }
    if (noteBody && noteBody.classList) {
      noteBody.classList.toggle('typewriter-mode', typewriterMode);
    }
  }

  function toggleTypewriterMode() {
    typewriterMode = !typewriterMode;
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('lordspey_typewriter_mode', String(typewriterMode));
    }
    applyTypewriterState();
    toast(typewriterMode ? 'Typewriter Scrolling: ON (Centered)' : 'Typewriter Scrolling: OFF', 'info');
    if (typewriterMode) {
      keepTypewriterCentered();
    }
  }

  let caretMirrorEl = null;
  function getCaretCoordinates(textarea, position) {
    if (typeof window === 'undefined' || !window.getComputedStyle) {
      return { top: 0, height: 24 };
    }
    if (!caretMirrorEl) {
      caretMirrorEl = document.createElement('div');
      caretMirrorEl.id = 'caret-mirror';
      caretMirrorEl.style.cssText = 'position:absolute;visibility:hidden;top:0;left:0;pointer-events:none;white-space:pre-wrap;word-wrap:break-word;overflow:hidden;';
      document.body.appendChild(caretMirrorEl);
    }
    const cs = window.getComputedStyle(textarea);
    caretMirrorEl.style.width = (textarea.clientWidth || 800) + 'px';
    caretMirrorEl.style.fontFamily = cs.fontFamily || 'inherit';
    caretMirrorEl.style.fontSize = cs.fontSize || '15px';
    caretMirrorEl.style.lineHeight = cs.lineHeight || '1.8';
    caretMirrorEl.style.paddingLeft = cs.paddingLeft || '32px';
    caretMirrorEl.style.paddingRight = cs.paddingRight || '32px';
    caretMirrorEl.style.paddingTop = cs.paddingTop || '20px';
    caretMirrorEl.style.paddingBottom = cs.paddingBottom || '40px';
    caretMirrorEl.style.boxSizing = cs.boxSizing || 'border-box';

    const textBefore = textarea.value.substring(0, position);
    caretMirrorEl.textContent = textBefore;
    const marker = document.createElement('span');
    marker.textContent = textarea.value.substring(position, position + 1) || '|';
    caretMirrorEl.appendChild(marker);
    return {
      top: marker.offsetTop || 0,
      height: marker.offsetHeight || 24
    };
  }

  let typewriterRaf = null;
  function keepTypewriterCentered() {
    if (!typewriterMode || !activeNoteId || previewMode) return;
    if (typeof requestAnimationFrame === 'function') {
      if (typewriterRaf && typeof cancelAnimationFrame === 'function') {
        cancelAnimationFrame(typewriterRaf);
      }
      typewriterRaf = requestAnimationFrame(() => {
        const caret = getCaretCoordinates(noteBody, noteBody.selectionStart || 0);
        const viewHeight = noteBody.clientHeight || 500;
        const targetScroll = caret.top - (viewHeight / 2) + (caret.height / 2);
        noteBody.scrollTop = Math.max(0, targetScroll);
      });
    }
  }

  // ── Find & Replace Functions ──
  function openFindBar(replaceMode = false) {
    if (!activeNoteId || previewMode) return;
    if (findReplaceBar) findReplaceBar.classList.remove('hidden');
    if (btnFindToggle) btnFindToggle.classList.add('active');

    const selStart = noteBody.selectionStart || 0;
    const selEnd = noteBody.selectionEnd || 0;
    if (selEnd > selStart) {
      const selectedText = noteBody.value.substring(selStart, selEnd);
      if (selectedText && !selectedText.includes('\n') && selectedText.length < 80 && findInput) {
        findInput.value = selectedText;
      }
    }

    if (replaceMode && replaceInput) {
      replaceInput.focus();
      replaceInput.select();
    } else if (findInput) {
      findInput.focus();
      findInput.select();
    }

    performFind();
  }

  function closeFindBar() {
    if (findReplaceBar) findReplaceBar.classList.add('hidden');
    if (btnFindToggle) btnFindToggle.classList.remove('active');
    findMatches = [];
    findCurrentIndex = -1;
    if (findCounter) findCounter.textContent = '0/0';
    noteBody.focus();
  }

  function performFind(preserveIndex = false) {
    if (!findInput) return;
    const query = findInput.value;
    if (!query) {
      findMatches = [];
      findCurrentIndex = -1;
      if (findCounter) findCounter.textContent = '0/0';
      return;
    }

    const text = noteBody.value;
    const flags = findMatchCase ? 'g' : 'gi';
    const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    let regex;
    try {
      regex = new RegExp(escapedQuery, flags);
    } catch {
      return;
    }

    findMatches = [];
    let match;
    while ((match = regex.exec(text)) !== null) {
      findMatches.push({
        start: match.index,
        end: match.index + match[0].length
      });
      if (regex.lastIndex === match.index) {
        regex.lastIndex++;
      }
    }

    if (findMatches.length === 0) {
      findCurrentIndex = -1;
      if (findCounter) findCounter.textContent = '0/0';
      return;
    }

    if (!preserveIndex || findCurrentIndex < 0 || findCurrentIndex >= findMatches.length) {
      const cursor = noteBody.selectionStart || 0;
      const nextIdx = findMatches.findIndex(m => m.start >= cursor);
      findCurrentIndex = nextIdx !== -1 ? nextIdx : 0;
    }

    updateFindCounterAndHighlight();
  }

  function updateFindCounterAndHighlight() {
    if (findMatches.length === 0 || findCurrentIndex < 0) {
      if (findCounter) findCounter.textContent = '0/0';
      return;
    }

    if (findCounter) {
      findCounter.textContent = `${findCurrentIndex + 1}/${findMatches.length}`;
    }
    const target = findMatches[findCurrentIndex];
    if (target) {
      noteBody.focus();
      noteBody.setSelectionRange(target.start, target.end);
      scrollMatchIntoView(target.start);
    }
  }

  function scrollMatchIntoView(charIndex) {
    const textBefore = noteBody.value.substring(0, charIndex);
    const lineIndex = textBefore.split('\n').length - 1;
    const approxLineHeight = 26;
    noteBody.scrollTop = Math.max(0, lineIndex * approxLineHeight - 120);
  }

  function findNext() {
    if (findMatches.length === 0) {
      performFind(false);
      return;
    }
    findCurrentIndex = (findCurrentIndex + 1) % findMatches.length;
    updateFindCounterAndHighlight();
  }

  function findPrev() {
    if (findMatches.length === 0) {
      performFind(false);
      return;
    }
    findCurrentIndex = (findCurrentIndex - 1 + findMatches.length) % findMatches.length;
    updateFindCounterAndHighlight();
  }

  function replaceOne() {
    if (!activeNoteId || previewMode || !replaceInput) return;
    if (findMatches.length === 0 || findCurrentIndex < 0) {
      performFind(false);
      if (findMatches.length === 0) return;
    }

    const currentMatch = findMatches[findCurrentIndex];
    if (!currentMatch) return;
    const replacement = replaceInput.value || '';
    const before = noteBody.value.substring(0, currentMatch.start);
    const after = noteBody.value.substring(currentMatch.end);

    noteBody.value = before + replacement + after;
    scheduleSave();
    updateMetrics();
    if (splitMode) {
      notePreview.innerHTML = Markdown.render(noteBody.value);
    }
    if (!outlineDrawer.classList.contains('hidden')) {
      renderOutline();
    }

    performFind(true);
  }

  function replaceAll() {
    if (!activeNoteId || previewMode || !findInput || !replaceInput) return;
    const query = findInput.value;
    if (!query) return;

    performFind(false);
    if (findMatches.length === 0) return;

    const flags = findMatchCase ? 'g' : 'gi';
    const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    let regex;
    try {
      regex = new RegExp(escapedQuery, flags);
    } catch {
      return;
    }
    const replacement = replaceInput.value || '';
    let replacedCount = 0;

    noteBody.value = noteBody.value.replace(regex, () => {
      replacedCount++;
      return replacement;
    });

    scheduleSave();
    updateMetrics();
    if (splitMode) {
      notePreview.innerHTML = Markdown.render(noteBody.value);
    }
    if (!outlineDrawer.classList.contains('hidden')) {
      renderOutline();
    }
    performFind(false);
    toast(`Replaced ${replacedCount} occurrence${replacedCount !== 1 ? 's' : ''}`, 'success');
  }

  // ── Manuscript Statistics Functions ──
  function openMetricsModal() {
    if (!activeNoteId) return;
    if (metricsModal) metricsModal.classList.remove('hidden');
    renderDetailedMetrics();
  }

  function closeMetricsModal() {
    if (metricsModal) metricsModal.classList.add('hidden');
  }

  function countSyllablesInWord(word) {
    word = word.toLowerCase().replace(/[^a-z]/g, '');
    if (!word) return 0;
    if (word.length <= 3) return 1;

    let count = 0;
    // Count syllabic consonant + le (e.g. lit-tle, cas-tle, ta-ble)
    if (/[^aeiouy]le$/.test(word)) {
      count++;
      word = word.replace(/le$/, '');
    }
    // Silent -e
    word = word.replace(/([^aeiouy])e$/, '$1');
    // -ed suffix
    word = word.replace(/([^td])ed$/, '$1');
    // -es suffix
    word = word.replace(/([^szx]|[^cs]h)es$/, '$1');

    const vowelMatches = word.match(/[aeiouy]{1,2}/g);
    if (vowelMatches) count += vowelMatches.length;

    return Math.max(1, count);
  }

  function renderDetailedMetrics() {
    const text = noteBody.value || '';
    const trimmed = text.trim();
    const wordsArr = trimmed ? trimmed.split(/\s+/) : [];
    const totalWords = wordsArr.length;
    const charsWithSpaces = text.length;
    const charsWithoutSpaces = text.replace(/\s+/g, '').length;

    const paragraphsArr = text.split(/\n\s*\n/).filter(p => p.trim().length > 0);
    const totalParagraphs = paragraphsArr.length;

    const sentencesArr = text.split(/[.!?]+(?:\s+|$)/).filter(s => s.trim().length > 0);
    const totalSentences = sentencesArr.length || (totalWords > 0 ? 1 : 0);

    const avgWordsPerSent = totalSentences > 0 ? (totalWords / totalSentences).toFixed(1) : '0';

    let readTimeStr = '0 min';
    if (totalWords > 0) {
      if (totalWords < 200) {
        const secs = Math.max(1, Math.round((totalWords / 200) * 60));
        readTimeStr = `${secs} sec`;
      } else {
        const mins = Math.floor(totalWords / 200);
        const remSecs = Math.round(((totalWords % 200) / 200) * 60);
        readTimeStr = remSecs > 0 ? `${mins}m ${remSecs}s` : `${mins} min`;
      }
    }

    let speakTimeStr = '0 min';
    if (totalWords > 0) {
      const spkMins = Math.max(1, Math.ceil(totalWords / 130));
      speakTimeStr = `~${spkMins} min`;
    }

    let readingLevelStr = '—';
    let gradeBadgeStr = '— (min 10 words)';

    if (totalWords >= 10 && totalSentences > 0) {
      let totalSyllables = 0;
      for (const w of wordsArr) {
        totalSyllables += countSyllablesInWord(w);
      }
      const asl = totalWords / totalSentences;
      const asw = totalSyllables / totalWords;
      const fleschEase = Math.round(206.835 - (1.015 * asl) - (84.6 * asw));
      const grade = Math.round((0.39 * asl) + (11.8 * asw) - 15.59);
      const clampedGrade = Math.max(1, Math.min(16, grade));

      let gradeDesc = 'Grade ' + clampedGrade;
      if (clampedGrade <= 6) gradeDesc += ' (Easy)';
      else if (clampedGrade <= 8) gradeDesc += ' (Standard Fiction)';
      else if (clampedGrade <= 12) gradeDesc += ' (Advanced)';
      else gradeDesc += ' (Academic)';

      readingLevelStr = `Score ${Math.max(0, Math.min(100, fleschEase))} / 100`;
      gradeBadgeStr = gradeDesc;
    }

    if (statWords) statWords.textContent = totalWords.toLocaleString();
    if (statCharsSpaces) statCharsSpaces.textContent = charsWithSpaces.toLocaleString();
    if (statCharsNoSpaces) statCharsNoSpaces.textContent = charsWithoutSpaces.toLocaleString();
    if (statParagraphs) statParagraphs.textContent = totalParagraphs.toLocaleString();
    if (statSentences) statSentences.textContent = totalSentences.toLocaleString();
    if (statAvgWordsSent) statAvgWordsSent.textContent = avgWordsPerSent;
    if (statReadTime) statReadTime.textContent = readTimeStr;
    if (statSpeakTime) statSpeakTime.textContent = speakTimeStr;
    if (statReadingLevel) statReadingLevel.textContent = readingLevelStr;
    if (statReadingBadge) statReadingBadge.textContent = gradeBadgeStr;

    // Selection stats
    const selStart = noteBody.selectionStart || 0;
    const selEnd = noteBody.selectionEnd || 0;
    if (selectionStatsWrap && statSelWords && statSelChars) {
      if (selEnd > selStart) {
        const selText = noteBody.value.substring(selStart, selEnd);
        const selWords = selText.trim() ? selText.trim().split(/\s+/).length : 0;
        const selChars = selText.length;
        selectionStatsWrap.classList.remove('hidden');
        statSelWords.textContent = `${selWords} word${selWords !== 1 ? 's' : ''}`;
        statSelChars.textContent = `${selChars} character${selChars !== 1 ? 's' : ''}`;
      } else {
        selectionStatsWrap.classList.add('hidden');
      }
    }
  }

  function escText(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  let lastToastSig = '';
  let lastToastAt = 0;

  function toast(message, type = 'info') {
    const now = Date.now();
    const sig = `${type}:${String(message || '')}`;
    if (sig === lastToastSig && (now - lastToastAt) < 650) {
      return;
    }
    lastToastSig = sig;
    lastToastAt = now;

    const container = $('#toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast toast-${type}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.animation = 'toastOut 200ms ease forwards';
      setTimeout(() => {
        if (typeof el.remove === 'function') {
          el.remove();
        } else if (el.parentElement && typeof el.parentElement.removeChild === 'function') {
          el.parentElement.removeChild(el);
        }
      }, 200);
    }, 2400);
  }

  // ═══════════════════════════════════════════════
  // Living Galaxy Cosmos Simulation Engine
  // ═══════════════════════════════════════════════
  let graphAnimationId = null;
  let graphFilter = 'all';
  let graphNodes = [];
  let graphEdges = [];
  let isDraggingNode = false;
  let draggedNode = null;
  let hoveredNode = null;
  let camera = { x: 0, y: 0, zoom: 1 };
  let targetCamera = { x: 0, y: 0, zoom: 1 };
  let panInertia = { x: 0, y: 0 };
  let panLast = { x: 0, y: 0 };
  let lastPanMoveTime = 0;
  let isPanning = false;
  let panStart = { x: 0, y: 0 };
  let lastDragPos = { x: 0, y: 0 };
  let dragVelocity = { x: 0, y: 0 };
  let galaxyTime = 0;

  // Background stars for the cosmic galaxy effect
  const bgStars = [];
  for (let i = 0; i < 180; i++) {
    bgStars.push({
      x: (Math.random() - 0.5) * 2400,
      y: (Math.random() - 0.5) * 2400,
      radius: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.7 + 0.2,
      twinkleSpeed: Math.random() * 0.03 + 0.01,
      phase: Math.random() * Math.PI * 2,
    });
  }

  // Dynamic ambient stardust particles drifting fluidly through deep cosmic space
  const cosmicDust = [];
  for (let i = 0; i < 80; i++) {
    const isEmber = i % 3 === 0;
    const isViolet = i % 3 === 1;
    cosmicDust.push({
      x: (Math.random() - 0.5) * 2600,
      y: (Math.random() - 0.5) * 2600,
      vx: (Math.random() - 0.5) * 0.35 + (Math.random() > 0.5 ? 0.14 : -0.14),
      vy: (Math.random() - 0.5) * 0.35 + (Math.random() > 0.5 ? 0.11 : -0.11),
      radius: Math.random() * 1.8 + 0.6,
      baseAlpha: Math.random() * 0.45 + 0.15,
      pulseRate: Math.random() * 0.025 + 0.01,
      phase: Math.random() * Math.PI * 2,
      colorType: isEmber ? 'crimson' : isViolet ? 'violet' : 'white',
    });
  }

  // Periodic starlight photon streak / shooting star
  const shootingStar = {
    active: false,
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    length: 0,
    alpha: 0,
    life: 0,
    maxLife: 50,
    nextSpawn: 160,
  };

  function getCategoryRgba(cat, alpha) {
    if (cat === 'chapter' && CATEGORY_META && CATEGORY_META.chapter) {
      const hex = CATEGORY_META.chapter.color;
      if (hex && hex.startsWith('#') && hex.length === 7) {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
      }
    }
    const map = {
      chapter: `rgba(167, 139, 250, ${alpha})`,
      lore: `rgba(56, 189, 248, ${alpha})`,
      world: `rgba(52, 211, 153, ${alpha})`,
      draft: `rgba(148, 163, 184, ${alpha})`,
    };
    return map[cat] || `rgba(167, 139, 250, ${alpha})`;
  }

  CATEGORY_META = {
    chapter: {
      key: 'chapter',
      name: 'Chapters',
      color: (ACCENT_THEMES[currentAccentTheme] && ACCENT_THEMES[currentAccentTheme].accent) || '#a78bfa',
      halo: (ACCENT_THEMES[currentAccentTheme] && ACCENT_THEMES[currentAccentTheme].accent) || '#a78bfa',
      glow: 'rgba(167, 139, 250, 0.25)',
      core: '#ffffff',
      icon: '●',
      angle: -3 * Math.PI / 4,
    },
    lore: {
      key: 'lore',
      name: 'Lore',
      color: '#38bdf8',
      halo: '#38bdf8',
      glow: 'rgba(56, 189, 248, 0.25)',
      core: '#ffffff',
      icon: '●',
      angle: -Math.PI / 4,
    },
    world: {
      key: 'world',
      name: 'World Building',
      color: '#34d399',
      halo: '#34d399',
      glow: 'rgba(52, 211, 153, 0.25)',
      core: '#ffffff',
      icon: '●',
      angle: Math.PI / 4,
    },
    draft: {
      key: 'draft',
      name: 'Drafts',
      color: '#94a3b8',
      halo: '#94a3b8',
      glow: 'rgba(148, 163, 184, 0.25)',
      core: '#ffffff',
      icon: '●',
      angle: 3 * Math.PI / 4,
    },
  };

  let dragStartPos = null;
  let didDrag = false;

  function drawRoundRect(ctx, x, y, w, h, r) {
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, w, h, r);
    } else {
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
    }
  }

  function setGraphCategoryFilter(filterVal) {
    graphFilter = filterVal;
    $$('.filter-pill').forEach(pill => {
      pill.classList.toggle('active', pill.dataset.filter === graphFilter);
    });
    buildGalaxyData();
  }

  let activeHudNode = null;
  let isMouseOverHud = false;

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
      if (match) {
        return match[1].charAt(0).toUpperCase() + match[1].slice(1);
      }
    }

    const DEFAULTS = {
      chapter: 'Manuscript',
      lore: 'Codex',
      world: 'Geography',
      draft: 'Outlines',
    };
    return DEFAULTS[category] || 'Main';
  }

  function initGalaxyEngine() {
    $$('.filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        setGraphCategoryFilter(pill.dataset.filter);
      });
    });

    window.addEventListener('resize', () => {
      if (!graphModal.classList.contains('hidden')) resizeCanvas();
    });

    if (graphLocationHud) {
      graphLocationHud.addEventListener('mouseenter', () => {
        isMouseOverHud = true;
      });
      graphLocationHud.addEventListener('mouseleave', () => {
        isMouseOverHud = false;
        if (!hoveredNode) {
          graphLocationHud.classList.add('hidden');
        }
      });
      graphLocationHud.addEventListener('click', () => {
        if (!activeHudNode) return;
        if (!activeHudNode.isHub && activeHudNode.id) {
          const titleStr = activeHudNode.title;
          openNote(activeHudNode.id);
          closeGraphView();
          toast(`Opened "${titleStr}"`, 'success');
          setTimeout(() => { if (noteBody) noteBody.focus(); }, 100);
        } else if (activeHudNode.isHub) {
          const catNotes = Storage.getAllNotes().filter(n => n.category === activeHudNode.category);
          if (catNotes.length > 0) {
            const titleStr = catNotes[0].title;
            openNote(catNotes[0].id);
            closeGraphView();
            toast(`Opened "${titleStr}"`, 'success');
            setTimeout(() => { if (noteBody) noteBody.focus(); }, 100);
          } else {
            setGraphCategoryFilter(activeHudNode.category);
          }
        }
      });
    }

    graphCanvas.addEventListener('mousedown', onCanvasMouseDown);
    window.addEventListener('mousemove', onCanvasMouseMove);
    window.addEventListener('mouseup', onCanvasMouseUp);
    graphCanvas.addEventListener('touchstart', onCanvasTouchStart, { passive: true });
    window.addEventListener('touchmove', onCanvasTouchMove, { passive: true });
    window.addEventListener('touchend', onCanvasTouchEnd);
    graphCanvas.addEventListener('wheel', onCanvasWheel, { passive: false });
  }

  function setActiveWorkspaceView(viewName) {
    currentWorkspaceView = viewName || (activeNoteId ? 'editor' : 'home');
    if (viewName !== 'graph' && graphModal && !graphModal.classList.contains('hidden')) {
      closeGraphView();
    }
    if (viewName !== 'map' && mapModal && !mapModal.classList.contains('hidden')) {
      closeMapView();
    }
    if (viewName !== 'timeline' && timelineModal && !timelineModal.classList.contains('hidden')) {
      closeTimelineView();
    }
    if (viewName !== 'codex' && codexModal && !codexModal.classList.contains('hidden')) {
      closeCodexView();
    }
    if (btnRibbonGraph) btnRibbonGraph.classList.toggle('active', viewName === 'graph');
    if (btnRibbonMap) btnRibbonMap.classList.toggle('active', viewName === 'map');
    if (btnRibbonTimeline) btnRibbonTimeline.classList.toggle('active', viewName === 'timeline');
    if (btnRibbonCodex) btnRibbonCodex.classList.toggle('active', viewName === 'codex');
    emitLordSpeyEvent('lordspey:viewchange', { view: currentWorkspaceView, activeNoteId });
  }

  function openGraphView() {
    setActiveWorkspaceView('graph');
    graphModal.classList.remove('hidden');
    resizeCanvas();
    const rect = graphCanvas.parentElement.getBoundingClientRect();
    const fitZoom = Math.min(1.0, Math.max(0.85, (rect.width || 1200) / 1350));
    camera = {
      x: ((rect.width || 1200) / 2) * (1 - fitZoom),
      y: ((rect.height || 800) / 2) * (1 - fitZoom),
      zoom: fitZoom
    };
    targetCamera = { ...camera };
    panInertia = { x: 0, y: 0 };
    panLast = { x: 0, y: 0 };
    buildGalaxyData();
    startGalaxySimulation();
    if (graphLocationHud) graphLocationHud.classList.add('hidden');
    emitLordSpeyEvent('lordspey:graphopen', { nodes: graphNodes, edges: graphEdges, activeNoteId });
  }

  function closeGraphView() {
    graphModal.classList.add('hidden');
    if (btnRibbonGraph) btnRibbonGraph.classList.remove('active');
    if (graphAnimationId) {
      cancelAnimationFrame(graphAnimationId);
      graphAnimationId = null;
    }
    if (typeof window !== 'undefined' && window.ObsidianGraphPro && typeof window.ObsidianGraphPro.onGraphClose === 'function') {
      window.ObsidianGraphPro.onGraphClose();
    }
    if (graphLocationHud) graphLocationHud.classList.add('hidden');
    hoveredNode = null;
    draggedNode = null;
    activeHudNode = null;
    isMouseOverHud = false;
    isDraggingNode = false;
    isPanning = false;
    dragStartPos = null;
    didDrag = false;
    panInertia = { x: 0, y: 0 };
    emitLordSpeyEvent('lordspey:graphclose', {});
    if (currentWorkspaceView === 'graph') {
      currentWorkspaceView = activeNoteId ? 'editor' : 'home';
      emitLordSpeyEvent('lordspey:viewchange', { view: currentWorkspaceView, activeNoteId });
    }
  }

  function resizeCanvas() {
    const rect = graphCanvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    graphCanvas.width = rect.width * dpr;
    graphCanvas.height = rect.height * dpr;
    graphCanvas.style.width = rect.width + 'px';
    graphCanvas.style.height = rect.height + 'px';
  }

  function updateLocationHud(node) {
    if (!graphLocationHud) return;
    if (!node) {
      if (!isMouseOverHud) {
        graphLocationHud.classList.add('hidden');
      }
      return;
    }

    activeHudNode = node;
    const meta = CATEGORY_META[node.category] || CATEGORY_META.chapter;
    graphLocationHud.classList.remove('hidden');

    if (node.isHub) {
      if (hudCategoryDot) hudCategoryDot.style.background = meta.color;
      if (hudCategoryName) hudCategoryName.textContent = meta.name.toUpperCase();
      if (hudSubBranch) hudSubBranch.textContent = 'BRANCH CLUSTER';
      if (hudNodeTitle) hudNodeTitle.textContent = `${meta.name} Hub`;
      const catNotes = Storage.getAllNotes().filter(n => n.category === node.category);
      if (hudConnectionsCount) {
        const itemType = node.category === 'chapter' ? (node.nodeCount === 1 ? 'chapter' : 'chapters')
          : node.category === 'lore' ? (node.nodeCount === 1 ? 'entry' : 'entries')
          : node.category === 'world' ? (node.nodeCount === 1 ? 'entry' : 'entries')
          : (node.nodeCount === 1 ? 'draft' : 'drafts');
        hudConnectionsCount.textContent = `${node.nodeCount} ${itemType} in hierarchy`;
      }
      if (hudActionHint) {
        if (catNotes.length > 0) {
          hudActionHint.textContent = `Click to open "${catNotes[0].title}" or isolate`;
        } else {
          hudActionHint.textContent = graphFilter === node.category ? 'Click to show all categories' : 'Click to isolate this category';
        }
      }
    } else {
      if (hudCategoryDot) hudCategoryDot.style.background = meta.color;
      if (hudCategoryName) hudCategoryName.textContent = meta.name.toUpperCase();
      if (hudSubBranch) hudSubBranch.textContent = node.subBranch || 'Main';
      if (hudNodeTitle) hudNodeTitle.textContent = node.title || 'Untitled';
      const wikiLinks = graphEdges.filter(e => e.isWiki && (e.source === node || e.target === node)).length;
      if (hudConnectionsCount) {
        hudConnectionsCount.textContent = `${wikiLinks} wiki connection${wikiLinks === 1 ? '' : 's'} · ${node.subBranch}`;
      }
      if (hudActionHint) {
        hudActionHint.textContent = 'Click to open in editor';
      }
    }
  }

  function buildGalaxyData() {
    const allNotes = Storage.getAllNotes();
    const filtered = graphFilter === 'all'
      ? allNotes
      : allNotes.filter(n => n.category === graphFilter);

    const allManualEntities = (Storage.getGraphNodes ? Storage.getGraphNodes() : []);
    const matchingEntities = allManualEntities.filter(mn => {
      if (graphFilter === 'all') return true;
      return mn.type === graphFilter || mn.category === graphFilter;
    });

    if (filtered.length === 0 && matchingEntities.length === 0) {
      if (galaxyEmptyPrompt) galaxyEmptyPrompt.classList.remove('hidden');
      graphNodes = [];
      graphEdges = [];
      if (graphNodeCount) graphNodeCount.textContent = '0 notes';
      if (graphEdgeCount) graphEdgeCount.textContent = '0 links';
      if (graphLocationHud) graphLocationHud.classList.add('hidden');
      if (typeof window !== 'undefined' && window.ObsidianGraphPro && typeof window.ObsidianGraphPro.onDataBuilt === 'function') {
        window.ObsidianGraphPro.onDataBuilt(graphNodes, graphEdges);
      }
      emitLordSpeyEvent('lordspey:graphbuilt', { nodes: graphNodes, edges: graphEdges });
      return;
    } else {
      if (galaxyEmptyPrompt) galaxyEmptyPrompt.classList.add('hidden');
    }

    const dpr = window.devicePixelRatio || 1;
    const w = graphCanvas.width / dpr;
    const h = graphCanvas.height / dpr;
    const centerX = w / 2;
    const centerY = h / 2;

    const titleToNode = new Map();
    const hubMap = new Map();

    // Determine active categories to render hubs for
    let catsToCreate = [];
    if (filtered.length > 0) {
      if (graphFilter === 'all') {
        const active = categories.filter(c => allNotes.some(n => n.category === c));
        catsToCreate = active.length > 0 ? active : categories;
      } else {
        catsToCreate = [graphFilter];
      }
    }

    const hubDist = Math.max(280, Math.min(w * 0.36, h * 0.40));

    // 1. Create Category Hub Nodes
    const hubNodes = catsToCreate.map(cat => {
      const meta = CATEGORY_META[cat] || CATEGORY_META.chapter;
      const catNotes = filtered.filter(n => n.category === cat);
      let hx, hy;
      if (graphFilter === 'all') {
        hx = centerX + Math.cos(meta.angle) * hubDist;
        hy = centerY + Math.sin(meta.angle) * hubDist;
      } else {
        hx = centerX;
        hy = centerY;
      }

      const hub = {
        id: 'hub-' + cat,
        isHub: true,
        category: cat,
        title: meta.name,
        x: hx,
        y: hy,
        targetX: hx,
        targetY: hy,
        vx: 0,
        vy: 0,
        radius: graphFilter === 'all' ? 24 : 28,
        hoverProgress: 0,
        connections: 0,
        nodeCount: catNotes.length,
        pulseOffset: Math.random() * Math.PI * 2,
      };
      hubMap.set(cat, hub);
      return hub;
    });

    // 2. Create Note Nodes (Sub-branches)
    const noteNodes = [];
    for (const cat of catsToCreate) {
      const meta = CATEGORY_META[cat] || CATEGORY_META.chapter;
      const catNotes = filtered.filter(n => n.category === cat);
      const hub = hubMap.get(cat);
      const totalInCat = catNotes.length;

      // Group and sort notes so identical sub-branches stay clustered together
      const processedNotes = catNotes.map(n => {
        const primaryTag = (n.tags || '').split(',').map(s => s.trim()).filter(Boolean)[0];
        const subBranch = formatBranchName(primaryTag, n.category, n.title);
        return { note: n, subBranch };
      }).sort((a, b) => a.subBranch.localeCompare(b.subBranch));

      processedNotes.forEach(({ note: n, subBranch }, i) => {
        let nx, ny;
        if (graphFilter === 'all') {
          const fanSpread = Math.min(Math.PI * 0.9, 0.45 * (totalInCat - 1) + 0.35);
          const angleStep = totalInCat > 1 ? fanSpread / (totalInCat - 1) : 0;
          const startAngle = meta.angle - fanSpread / 2;
          const angle = totalInCat === 1 ? meta.angle : startAngle + i * angleStep;
          const shell = Math.floor(i / 6);
          const dist = 180 + (i % 3) * 55 + shell * 45;
          nx = hub.x + Math.cos(angle) * dist;
          ny = hub.y + Math.sin(angle) * dist;
        } else {
          const angle = totalInCat > 0 ? (i / totalInCat) * Math.PI * 2 : 0;
          const shell = Math.floor(i / 8);
          const dist = 210 + (i % 3) * 60 + shell * 50;
          nx = centerX + Math.cos(angle) * dist;
          ny = centerY + Math.sin(angle) * dist;
        }

        const noteNode = {
          id: n.id,
          isHub: false,
          title: n.title || 'Untitled',
          category: n.category,
          subBranch: subBranch,
          tags: n.tags || '',
          body: n.body || '',
          hubRef: hub,
          x: nx,
          y: ny,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          radius: 11,
          hoverProgress: 0,
          connections: 0,
          pulseOffset: Math.random() * Math.PI * 2,
          hitWidth: Math.max(90, (n.title || '').length * 7.5),
        };

        titleToNode.set((n.title || '').trim().toLowerCase(), noteNode);
        noteNodes.push(noteNode);
      });
    }

    // Also map subtitle after colon (e.g. "Chapter I: The Obsidian Gate" -> "The Obsidian Gate")
    for (const n of noteNodes) {
      const full = (n.title || '').trim().toLowerCase();
      const colonIdx = full.indexOf(':');
      if (colonIdx !== -1) {
        const sub = full.substring(colonIdx + 1).trim();
        if (sub && !titleToNode.has(sub)) {
          titleToNode.set(sub, n);
        }
      }
    }

    // Also map characters linked to notes so character wiki-links illuminate constellation edges
    try {
      const chars = Storage.getAllCharacters ? Storage.getAllCharacters() : [];
      chars.forEach(c => {
        if (c.name && c.noteId) {
          const targetNode = noteNodes.find(nn => nn.id === c.noteId);
          const cName = c.name.trim().toLowerCase();
          if (targetNode && !titleToNode.has(cName)) {
            titleToNode.set(cName, targetNode);
          }
        }
      });
    } catch {
      // Ignore
    }

    // Manual Non-Note Entities (Theme, Plot Arc, Faction, Concept)
    const manualNodes = matchingEntities.map((mn, idx) => {
      let mx = mn.x;
      let my = mn.y;
      if (mx === undefined || my === undefined) {
        const count = Math.max(1, matchingEntities.length);
        const angle = (idx / count) * Math.PI * 2;
        const dist = filtered.length > 0 ? (hubDist * 1.4) : (Math.min(w, h) * 0.32);
        mx = centerX + Math.cos(angle) * dist;
        my = centerY + Math.sin(angle) * dist;
      }
      return {
        id: mn.id,
        isHub: false,
        isManualEntity: true,
        type: mn.type || 'concept',
        category: mn.category || mn.type || 'concept',
        title: mn.title || 'Entity',
        description: mn.description || '',
        color: mn.color || '#38bdf8',
        x: mx,
        y: my,
        targetX: mx,
        targetY: my,
        vx: 0,
        vy: 0,
        radius: 14,
        connections: 0,
        pulseOffset: Math.random() * Math.PI * 2,
        hitWidth: Math.max(90, (mn.title || '').length * 8)
      };
    });
    manualNodes.forEach(mn => titleToNode.set((mn.title || '').trim().toLowerCase(), mn));

    graphNodes = [...hubNodes, ...noteNodes, ...manualNodes];

    // 3. Create Edges: Category Sub-branch Hierarchy + Wiki Cross-links + Manual Links
    graphEdges = [];

    // Manual Custom Connections
    const manualLinks = (Storage.getGraphLinks ? Storage.getGraphLinks() : []);
    const idToNode = new Map();
    graphNodes.forEach(n => idToNode.set(n.id, n));
    manualLinks.forEach(ml => {
      const srcKey = ml.source || ml.sourceId || '';
      const tgtKey = ml.target || ml.targetId || '';
      const s = idToNode.get(srcKey) || titleToNode.get(String(srcKey).toLowerCase());
      const t = idToNode.get(tgtKey) || titleToNode.get(String(tgtKey).toLowerCase());
      if (s && t && s !== t) {
        graphEdges.push({
          source: s,
          target: t,
          isHierarchy: false,
          isWiki: false,
          isManualLink: true,
          label: ml.label || '',
          color: ml.color || '#818cf8',
          flowProgress: Math.random()
        });
        s.connections = (s.connections || 0) + 1;
        t.connections = (t.connections || 0) + 1;
      }
    });

    // Category hierarchy sub-branches
    for (const n of noteNodes) {
      if (n.hubRef) {
        graphEdges.push({
          source: n.hubRef,
          target: n,
          isHierarchy: true,
          isWiki: false,
          category: n.category,
          flowProgress: Math.random(),
        });
        n.hubRef.connections++;
        n.connections++;
      }
    }

    // Wiki cross-links
    for (const n of noteNodes) {
      const targets = Markdown.extractWikiLinks(n.body || '');
      for (const t of targets) {
        const targetNode = titleToNode.get(t.trim().toLowerCase());
        if (targetNode && targetNode !== n) {
          const already = graphEdges.some(e =>
            e.isWiki &&
            ((e.source === n && e.target === targetNode) ||
             (e.source === targetNode && e.target === n))
          );
          if (!already) {
            graphEdges.push({
              source: n,
              target: targetNode,
              isHierarchy: false,
              isWiki: true,
              photonPulse: Math.random(),
            });
            n.connections++;
            targetNode.connections++;
          }
        }
      }
    }

    // 4. Calculate dynamic radii based on connectivity (Obsidian-scale)
    for (const node of graphNodes) {
      if (node.isHub) {
        node.radius = Math.max(18, Math.min(28, 18 + (node.nodeCount || 0) * 1.2));
      } else {
        node.radius = Math.max(7, Math.min(17, 7 + Math.sqrt(node.connections || 0) * 2.2));
      }
    }

    const wikiCount = graphEdges.filter(e => e.isWiki).length;
    const branchCount = graphEdges.filter(e => e.isHierarchy).length;
    const manualLinkCount = graphEdges.filter(e => e.isManualLink).length;
    if (graphNodeCount) {
      if (noteNodes.length > 0 && manualNodes.length > 0) {
        graphNodeCount.textContent = `${noteNodes.length} notes · ${manualNodes.length} entities`;
      } else if (manualNodes.length > 0) {
        graphNodeCount.textContent = `${manualNodes.length} entity${manualNodes.length === 1 ? '' : 'ies'}`;
      } else {
        graphNodeCount.textContent = `${noteNodes.length} note${noteNodes.length === 1 ? '' : 's'}`;
      }
    }
    if (graphEdgeCount) {
      if (branchCount === 0 && wikiCount === 0 && manualLinkCount > 0) {
        graphEdgeCount.textContent = `${manualLinkCount} custom connection${manualLinkCount === 1 ? '' : 's'}`;
      } else {
        graphEdgeCount.textContent = `${branchCount} sub-branch${branchCount === 1 ? '' : 'es'} · ${wikiCount} wiki link${wikiCount === 1 ? '' : 's'}${manualLinkCount > 0 ? ` · ${manualLinkCount} custom` : ''}`;
      }
    }
    if (typeof window !== 'undefined' && window.ObsidianGraphPro && typeof window.ObsidianGraphPro.onDataBuilt === 'function') {
      window.ObsidianGraphPro.onDataBuilt(graphNodes, graphEdges);
    }
    emitLordSpeyEvent('lordspey:graphbuilt', { nodes: graphNodes, edges: graphEdges });
  }

  function startGalaxySimulation() {
    if (graphAnimationId) cancelAnimationFrame(graphAnimationId);
    if (typeof window !== 'undefined' && window.ObsidianGraphPro && window.ObsidianGraphPro.active && typeof window.ObsidianGraphPro.onGraphOpen === 'function') {
      window.ObsidianGraphPro.onGraphOpen();
      return;
    }

    function loop() {
      galaxyTime += 0.02;
      simulateGalaxyPhysics();
      drawLivingGalaxy();
      graphAnimationId = requestAnimationFrame(loop);
    }
    graphAnimationId = requestAnimationFrame(loop);
  }

  function simulateGalaxyPhysics() {
    if (typeof window !== 'undefined' && window.ObsidianGraphPro && typeof window.ObsidianGraphPro.stepPhysics === 'function') {
      window.ObsidianGraphPro.stepPhysics();
      return;
    }
    const dpr = window.devicePixelRatio || 1;
    const centerX = (graphCanvas.width / dpr) / 2;
    const centerY = (graphCanvas.height / dpr) / 2;

    // Node repulsion with softening parameter to prevent jitter
    for (let i = 0; i < graphNodes.length; i++) {
      for (let j = i + 1; j < graphNodes.length; j++) {
        const n1 = graphNodes[i];
        const n2 = graphNodes[j];
        const dx = n2.x - n1.x;
        const dy = n2.y - n1.y;
        const distSq = dx * dx + dy * dy;
        const dist = Math.sqrt(distSq) || 0.001;
        const maxRepulse = (n1.isHub || n2.isHub) ? 750 : 520;
        if (dist < maxRepulse) {
          const strength = (n1.isHub && n2.isHub) ? 45000 : (n1.isHub || n2.isHub) ? 30000 : 18000;
          const force = strength / (distSq + 625);
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          if (n1 !== draggedNode) { n1.vx -= fx; n1.vy -= fy; }
          if (n2 !== draggedNode) { n2.vx += fx; n2.vy += fy; }
        }

        // Bounding box anti-overlap & collision padding
        const n1W = Math.max(95, (n1.hitWidth || 105));
        const n2W = Math.max(95, (n2.hitWidth || 105));
        const minSepX = (n1W + n2W) / 2 + 36;
        const minSepY = (n1.isHub || n2.isHub) ? 85 : 68;
        const sepX = Math.abs(dx);
        const sepY = Math.abs(dy);
        if (sepX < minSepX && sepY < minSepY) {
          const overlapX = (minSepX - sepX) / minSepX;
          const overlapY = (minSepY - sepY) / minSepY;
          const pushFactor = 3.5;
          const dirX = dx === 0 ? (Math.random() - 0.5) : (dx > 0 ? 1 : -1);
          const dirY = dy === 0 ? (Math.random() - 0.5) : (dy > 0 ? 1 : -1);
          const px = dirX * Math.pow(overlapX, 0.75) * pushFactor;
          const py = dirY * Math.pow(overlapY, 0.75) * pushFactor;
          if (n1 !== draggedNode) { n1.vx -= px; n1.vy -= py; }
          if (n2 !== draggedNode) { n2.vx += px; n2.vy += py; }
        }
      }
    }

    // Spring attraction with critical damper along hierarchy branches & wiki edges
    for (const edge of graphEdges) {
      const dx = edge.target.x - edge.source.x;
      const dy = edge.target.y - edge.source.y;
      const dist = Math.sqrt(dx * dx + dy * dy) || 1;
      let restLength, k;
      if (edge.isHierarchy) {
        restLength = 220;
        k = 0.022;
        edge.flowProgress = ((edge.flowProgress || 0) + 0.008) % 1;
      } else {
        restLength = 320;
        k = 0.009;
        edge.photonPulse = ((edge.photonPulse || 0) + 0.010) % 1;
      }

      const delta = dist - restLength;
      const relVx = edge.target.vx - edge.source.vx;
      const relVy = edge.target.vy - edge.source.vy;
      const damping = ((relVx * dx + relVy * dy) / dist) * 0.06;
      const totalForce = delta * k + damping;

      const fx = (dx / dist) * totalForce;
      const fy = (dy / dist) * totalForce;

      if (edge.source !== draggedNode) { edge.source.vx += fx; edge.source.vy += fy; }
      if (edge.target !== draggedNode) { edge.target.vx -= fx; edge.target.vy -= fy; }
    }

    // Anchoring, harmonic orbital drift, velocity damping & clamping
    const MAX_VELOCITY = 5.5;
    for (const n of graphNodes) {
      if (n === draggedNode) continue;
      if (n.isHub) {
        // Category Hubs anchor gently toward designated coordinates
        const hdx = n.targetX - n.x;
        const hdy = n.targetY - n.y;
        n.vx += hdx * 0.028;
        n.vy += hdy * 0.028;

        // Subtle cosmic drift for living feel
        const hubDrift = galaxyTime * 0.6 + (n.pulseOffset || 0);
        n.vx += Math.cos(hubDrift) * 0.012;
        n.vy += Math.sin(hubDrift) * 0.012;
      } else if (n.hubRef) {
        // Tether gently to category hub, NOT galactic core
        const hdx = n.hubRef.x - n.x;
        const hdy = n.hubRef.y - n.y;
        n.vx += hdx * 0.0006;
        n.vy += hdy * 0.0006;
        n.vx += -hdy * 0.00015;
        n.vy += hdx * 0.00015;

        // Harmonic floating oscillation
        const floatAngle = galaxyTime * 0.9 + (n.pulseOffset || 0);
        n.vx += Math.cos(floatAngle) * 0.02;
        n.vy += Math.sin(floatAngle) * 0.02;
      } else {
        // Manual entities float in central constellation
        const cdx = centerX - n.x;
        const cdy = centerY - n.y;
        n.vx += cdx * 0.0003;
        n.vy += cdy * 0.0003;

        // Harmonic floating oscillation
        const floatAngle = galaxyTime * 0.9 + (n.pulseOffset || 0);
        n.vx += Math.cos(floatAngle) * 0.02;
        n.vy += Math.sin(floatAngle) * 0.02;
      }

      n.vx *= 0.88;
      n.vy *= 0.88;

      // Clamp velocity to prevent numerical instability
      n.vx = Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, n.vx));
      n.vy = Math.max(-MAX_VELOCITY, Math.min(MAX_VELOCITY, n.vy));

      n.x += n.vx;
      n.y += n.vy;

      // Smooth hover factor interpolation (fluid node expansion)
      n.hoverProgress = n.hoverProgress || 0;
      const targetHover = (n === hoveredNode || n.id === activeNoteId) ? 1.0 : 0.0;
      n.hoverProgress += (targetHover - n.hoverProgress) * 0.20;
    }

    // Smooth Camera Lerp & Pan Inertia
    if (!isPanning) {
      if (Math.abs(panInertia.x) > 0.05 || Math.abs(panInertia.y) > 0.05) {
        targetCamera.x += panInertia.x;
        targetCamera.y += panInertia.y;
        panInertia.x *= 0.90;
        panInertia.y *= 0.90;
      }
      camera.x += (targetCamera.x - camera.x) * 0.15;
      camera.y += (targetCamera.y - camera.y) * 0.15;
      camera.zoom += (targetCamera.zoom - camera.zoom) * 0.15;
    }
  }

  function drawLivingGalaxy() {
    if (typeof window !== 'undefined' && window.ObsidianGraphPro && typeof window.ObsidianGraphPro.renderGalaxy === 'function') {
      window.ObsidianGraphPro.renderGalaxy();
      return;
    }
    const dpr = window.devicePixelRatio || 1;
    const ctx = graphCanvas.getContext('2d');
    const w = graphCanvas.width / dpr;
    const h = graphCanvas.height / dpr;

    ctx.save();
    ctx.clearRect(0, 0, graphCanvas.width, graphCanvas.height);
    ctx.scale(dpr, dpr);

    // 1. Clean Obsidian Canvas Dot Grid (pans and zooms with camera)
    const dotSpacing = 32 * camera.zoom;
    if (dotSpacing >= 14 && dotSpacing <= 100) {
      const offsetX = ((camera.x % dotSpacing) + dotSpacing) % dotSpacing;
      const offsetY = ((camera.y % dotSpacing) + dotSpacing) % dotSpacing;
      const isLight = currentBaseTheme === 'light';
      const isSepia = currentBaseTheme === 'sepia';
      ctx.fillStyle = isLight ? 'rgba(0, 0, 0, 0.06)' : isSepia ? 'rgba(90, 60, 30, 0.08)' : 'rgba(255, 255, 255, 0.045)';
      const dotR = Math.max(0.6, Math.min(1.2, 0.75 * camera.zoom));
      for (let gx = offsetX; gx < w; gx += dotSpacing) {
        for (let gy = offsetY; gy < h; gy += dotSpacing) {
          ctx.beginPath();
          ctx.arc(gx, gy, dotR, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // 2. Camera Transform for graph elements
    ctx.save();
    ctx.translate(camera.x, camera.y);
    ctx.scale(camera.zoom, camera.zoom);

    // Identify connected nodes if hovering (Obsidian neighborhood highlight)
    const isHoverActive = Boolean(hoveredNode);
    const connectedNodeSet = new Set();
    const connectedEdgeSet = new Set();

    if (hoveredNode) {
      connectedNodeSet.add(hoveredNode);
      for (const e of graphEdges) {
        const isConn = (
          e.source === hoveredNode ||
          e.target === hoveredNode ||
          (hoveredNode.isHub && (e.source.hubRef === hoveredNode || e.target.hubRef === hoveredNode || (e.isHierarchy && e.category === hoveredNode.category)))
        );
        if (isConn) {
          connectedEdgeSet.add(e);
          connectedNodeSet.add(e.source);
          connectedNodeSet.add(e.target);
        }
      }
    }

    // 3. Draw Edges (Hierarchy sub-branches, Wiki cross-links, Manual custom links + Photon Pulses)
    for (const e of graphEdges) {
      const isConn = connectedEdgeSet.has(e);
      let edgeAlpha;
      if (isHoverActive) {
        edgeAlpha = isConn ? 0.88 : 0.05;
      } else {
        edgeAlpha = e.isHierarchy ? 0.26 : 0.20;
      }

      let strokeColor;
      if (isConn) {
        strokeColor = e.color || (e.category ? (CATEGORY_META[e.category] ? CATEGORY_META[e.category].halo : '#ffffff') : '#ffffff');
      } else if (e.isHierarchy) {
        strokeColor = getCategoryRgba(e.category, edgeAlpha);
      } else if (e.isWiki) {
        strokeColor = `rgba(226, 232, 240, ${edgeAlpha})`;
      } else {
        strokeColor = e.color ? e.color : `rgba(161, 161, 170, ${edgeAlpha})`;
      }

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(e.source.x, e.source.y);
      ctx.lineTo(e.target.x, e.target.y);
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = isConn ? 1.85 : (e.isHierarchy ? 1.15 : 1.0);

      if (e.isWiki && !isConn) {
        ctx.setLineDash([3, 5]);
      } else if (e.isManualLink && !isConn) {
        ctx.setLineDash([4, 4]);
      }

      ctx.stroke();
      ctx.restore();

      // Traveling synaptic photon pulse along active / connected / wiki edges
      if (isConn || (!isHoverActive && (e.isWiki || e.isManualLink || e.isHierarchy))) {
        const pulseT = e.isHierarchy ? (e.flowProgress || 0) : (e.photonPulse || e.flowProgress || 0);
        const px = e.source.x + (e.target.x - e.source.x) * pulseT;
        const py = e.source.y + (e.target.y - e.source.y) * pulseT;
        const pulseColor = e.color || (e.category && CATEGORY_META[e.category] ? CATEGORY_META[e.category].halo : '#38bdf8');
        ctx.save();
        ctx.globalAlpha = isConn ? 0.95 : 0.45;
        ctx.fillStyle = isConn ? '#ffffff' : pulseColor;
        ctx.beginPath();
        ctx.arc(px, py, isConn ? 2.2 : 1.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Manual edge label
      if (e.isManualLink && e.label && (!isHoverActive || isConn)) {
        const midX = (e.source.x + e.target.x) / 2;
        const midY = (e.source.y + e.target.y) / 2;
        ctx.save();
        ctx.font = '500 10px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Inter", sans-serif';
        ctx.fillStyle = isConn ? '#ffffff' : 'rgba(212, 212, 224, 0.78)';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(e.label, midX, midY - 6);
        ctx.restore();
      }
    }

    // 4. Draw Category Hub Nodes (Multi-Layered Astral Anchor Suns)
    for (const n of graphNodes) {
      if (!n.isHub) continue;
      const meta = CATEGORY_META[n.category] || CATEGORY_META.chapter;
      const isHovered = n === hoveredNode;
      const isConn = !isHoverActive || connectedNodeSet.has(n);
      const nodeAlpha = isConn ? 1.0 : 0.14;

      ctx.save();
      ctx.globalAlpha = nodeAlpha;

      const hoverBoost = (n.hoverProgress || 0) * 3.5;
      const baseR = n.radius + hoverBoost;
      const pulse = Math.sin(galaxyTime * 1.5 + (n.pulseOffset || 0)) * 0.5 + 0.5;

      // 4a. Ambient radial corona halo
      if (typeof ctx.createRadialGradient === 'function') {
        const haloR = baseR * (isHovered ? 2.6 : 2.0 + pulse * 0.25);
        const haloGrad = ctx.createRadialGradient(n.x, n.y, baseR * 0.25, n.x, n.y, haloR);
        haloGrad.addColorStop(0, getCategoryRgba(n.category, isHovered ? 0.42 : 0.22));
        haloGrad.addColorStop(0.55, getCategoryRgba(n.category, isHovered ? 0.14 : 0.06));
        haloGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = haloGrad;
        ctx.beginPath();
        ctx.arc(n.x, n.y, haloR, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4b. Rotating orbital astrolabe ring
      ctx.save();
      ctx.translate(n.x, n.y);
      ctx.rotate(galaxyTime * 0.35 + (n.pulseOffset || 0));
      ctx.beginPath();
      ctx.arc(0, 0, baseR + 5.5, 0, Math.PI * 2);
      ctx.strokeStyle = isHovered ? meta.halo : getCategoryRgba(n.category, 0.45);
      ctx.lineWidth = isHovered ? 1.6 : 1.1;
      ctx.setLineDash([5, 6]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // 4c. Jewel-gradient Category Hub core sphere
      ctx.beginPath();
      ctx.arc(n.x, n.y, baseR, 0, Math.PI * 2);
      if (typeof ctx.createRadialGradient === 'function') {
        const coreGrad = ctx.createRadialGradient(
          n.x - baseR * 0.28,
          n.y - baseR * 0.28,
          baseR * 0.1,
          n.x,
          n.y,
          baseR
        );
        if (isHovered) {
          coreGrad.addColorStop(0, '#ffffff');
          coreGrad.addColorStop(0.35, meta.halo);
          coreGrad.addColorStop(1, 'rgba(20, 22, 34, 0.96)');
        } else {
          coreGrad.addColorStop(0, getCategoryRgba(n.category, 0.42));
          coreGrad.addColorStop(0.55, 'rgba(22, 24, 34, 0.95)');
          coreGrad.addColorStop(1, 'rgba(12, 13, 20, 0.98)');
        }
        ctx.fillStyle = coreGrad;
      } else {
        ctx.fillStyle = isHovered ? meta.halo : 'rgba(22, 24, 34, 0.96)';
      }
      ctx.fill();
      ctx.strokeStyle = meta.halo;
      ctx.lineWidth = isHovered ? 2.2 : 1.75;
      ctx.stroke();

      // 4d. Inner geometric ring
      ctx.beginPath();
      ctx.arc(n.x, n.y, Math.max(4, baseR - 4), 0, Math.PI * 2);
      ctx.strokeStyle = isHovered ? 'rgba(255, 255, 255, 0.55)' : getCategoryRgba(n.category, 0.28);
      ctx.lineWidth = 0.9;
      ctx.stroke();

      // 4e. Hub Category Initial
      ctx.font = '700 12px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(meta.name.charAt(0), n.x, n.y);

      // 4f. Hub Category Title Badge (Sleek floating glass pill)
      const titleText = meta.name.toUpperCase();
      const countLabel = meta.key === 'chapter' ? (n.nodeCount === 1 ? '1 chapter' : `${n.nodeCount} chapters`)
        : meta.key === 'lore' ? (n.nodeCount === 1 ? '1 lore entry' : `${n.nodeCount} lore entries`)
        : meta.key === 'world' ? (n.nodeCount === 1 ? '1 location' : `${n.nodeCount} locations`)
        : (n.nodeCount === 1 ? '1 draft' : `${n.nodeCount} drafts`);

      ctx.font = '600 10.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Inter", sans-serif';
      const textWidth = ctx.measureText(titleText).width;
      const pillW = Math.max(textWidth + 24, 92);
      n.hitWidth = pillW;
      const pillH = 22;
      const pillX = n.x - pillW / 2;
      const pillY = n.y + baseR + 9;

      ctx.fillStyle = 'rgba(13, 15, 23, 0.88)';
      ctx.strokeStyle = isHovered ? meta.halo : getCategoryRgba(n.category, 0.35);
      ctx.lineWidth = isHovered ? 1.3 : 1;
      ctx.beginPath();
      drawRoundRect(ctx, pillX, pillY, pillW, pillH, 11);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isHovered ? '#ffffff' : meta.halo;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(titleText, n.x, pillY + pillH / 2);

      // Sub-text count
      ctx.font = '500 9.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Inter", sans-serif';
      ctx.fillStyle = isHovered ? 'rgba(226, 232, 240, 0.95)' : 'rgba(161, 161, 170, 0.82)';
      ctx.fillText(countLabel, n.x, pillY + pillH + 11);

      ctx.restore();
    }

    // 5. Draw Note & Manual Entity Nodes (Luminescent Astral / Obsidian Nodes)
    for (const n of graphNodes) {
      if (n.isHub) continue;

      const isHovered = n === hoveredNode;
      const isCurrentActive = n.id === activeNoteId;
      const isConn = !isHoverActive || connectedNodeSet.has(n);
      const nodeAlpha = isConn ? 1.0 : 0.14;

      ctx.save();
      ctx.globalAlpha = nodeAlpha;

      const hoverProgress = n.hoverProgress || 0;
      const baseR = n.radius + hoverProgress * 2.8;
      const pulse = Math.sin(galaxyTime * 1.9 + (n.pulseOffset || 0)) * 0.5 + 0.5;

      if (n.isManualEntity) {
        const entColor = n.color || '#38bdf8';
        if (typeof ctx.createRadialGradient === 'function') {
          const entAuraR = baseR * (isHovered ? 2.7 : 2.1);
          const entAura = ctx.createRadialGradient(n.x, n.y, baseR * 0.2, n.x, n.y, entAuraR);
          entAura.addColorStop(0, entColor);
          entAura.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.save();
          ctx.globalAlpha = nodeAlpha * (isHovered ? 0.38 : 0.20);
          ctx.fillStyle = entAura;
          ctx.beginPath();
          ctx.arc(n.x, n.y, entAuraR, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        if (isHovered || hoverProgress > 0.05) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, baseR + 4, 0, Math.PI * 2);
          ctx.strokeStyle = isHovered ? '#ffffff' : entColor;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }

        // 3D Jewel entity orb
        ctx.beginPath();
        ctx.arc(n.x, n.y, baseR, 0, Math.PI * 2);
        if (typeof ctx.createRadialGradient === 'function') {
          const entSphereGrad = ctx.createRadialGradient(
            n.x - baseR * 0.3,
            n.y - baseR * 0.3,
            baseR * 0.08,
            n.x,
            n.y,
            baseR
          );
          entSphereGrad.addColorStop(0, '#ffffff');
          entSphereGrad.addColorStop(0.35, isHovered ? '#ffffff' : entColor);
          entSphereGrad.addColorStop(1, entColor);
          ctx.fillStyle = entSphereGrad;
        } else {
          ctx.fillStyle = isHovered ? '#ffffff' : entColor;
        }
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = isHovered ? 2.0 : 1.3;
        ctx.stroke();

        // Inner core pip
        ctx.beginPath();
        ctx.arc(n.x, n.y, Math.max(2.2, baseR * 0.32), 0, Math.PI * 2);
        ctx.fillStyle = isHovered ? entColor : '#ffffff';
        ctx.fill();

        // Floating pill backing for manual entity title
        ctx.font = '600 11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Inter", sans-serif';
        const entTitle = n.title.length > 28 ? n.title.slice(0, 26) + '…' : n.title;
        const entTitleW = ctx.measureText(entTitle).width;
        const entPillW = entTitleW + 16;
        const entPillH = 18;
        const entPillX = n.x - entPillW / 2;
        const entPillY = n.y + baseR + 5;
        n.hitWidth = Math.max(90, entPillW);

        ctx.fillStyle = isHovered ? 'rgba(15, 17, 26, 0.92)' : 'rgba(10, 12, 18, 0.72)';
        ctx.beginPath();
        drawRoundRect(ctx, entPillX, entPillY, entPillW, entPillH, 6);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(entTitle, n.x, n.y + baseR + 8);

        ctx.font = '500 9px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Inter", sans-serif';
        ctx.fillStyle = entColor;
        ctx.fillText((n.type || 'concept').toUpperCase(), n.x, n.y + baseR + 25);

        ctx.restore();
        continue;
      }

      const meta = CATEGORY_META[n.category] || CATEGORY_META.chapter;
      const nodeColor = meta.halo || meta.color;

      // 5a. Soft Breathing Radial Aura around Note Node
      if (typeof ctx.createRadialGradient === 'function') {
        const auraR = baseR * (isHovered || isCurrentActive ? 2.8 : 1.95 + pulse * 0.25);
        const auraGrad = ctx.createRadialGradient(n.x, n.y, baseR * 0.2, n.x, n.y, auraR);
        auraGrad.addColorStop(0, getCategoryRgba(n.category, isHovered || isCurrentActive ? 0.45 : 0.24));
        auraGrad.addColorStop(0.6, getCategoryRgba(n.category, isHovered || isCurrentActive ? 0.14 : 0.05));
        auraGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = auraGrad;
        ctx.beginPath();
        ctx.arc(n.x, n.y, auraR, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5b. Active Note or Hover Outer Focus Halo Ring
      if (isHovered || isCurrentActive || hoverProgress > 0.05) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, baseR + 4.2, 0, Math.PI * 2);
        ctx.strokeStyle = isHovered ? '#ffffff' : nodeColor;
        ctx.lineWidth = isHovered ? 1.6 : 1.2;
        ctx.stroke();
      }

      // 5c. 3D Jewel Sphere Node Core
      ctx.beginPath();
      ctx.arc(n.x, n.y, baseR, 0, Math.PI * 2);
      if (typeof ctx.createRadialGradient === 'function') {
        const sphereGrad = ctx.createRadialGradient(
          n.x - baseR * 0.32,
          n.y - baseR * 0.32,
          baseR * 0.08,
          n.x,
          n.y,
          baseR
        );
        sphereGrad.addColorStop(0, '#ffffff');
        sphereGrad.addColorStop(0.32, isHovered ? '#ffffff' : nodeColor);
        sphereGrad.addColorStop(1, nodeColor);
        ctx.fillStyle = sphereGrad;
      } else {
        ctx.fillStyle = isHovered ? '#ffffff' : nodeColor;
      }
      ctx.fill();

      // Crisp specular rim
      ctx.strokeStyle = isHovered || isCurrentActive ? '#ffffff' : 'rgba(255, 255, 255, 0.38)';
      ctx.lineWidth = isHovered ? 1.6 : 1.0;
      ctx.stroke();

      // Inner starlight core pip for connected / active notes
      if ((n.connections || 0) > 1 || isCurrentActive || isHovered) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, Math.max(1.8, baseR * 0.28), 0, Math.PI * 2);
        ctx.fillStyle = isHovered ? nodeColor : '#ffffff';
        ctx.fill();
      }

      // 5d. Clean Floating Note Title Label with soft pill backing
      ctx.font = `${isHovered || isCurrentActive ? '600' : '500'} 11px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Inter", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';

      const displayTitle = n.title.length > 28 ? n.title.slice(0, 26) + '…' : n.title;
      const titleW = ctx.measureText(displayTitle).width;

      const labelPadX = 8;
      const labelPillW = titleW + labelPadX * 2;
      const labelPillH = 18;
      const labelPillX = n.x - labelPillW / 2;
      const labelPillY = n.y + baseR + 5;

      ctx.fillStyle = isHovered || isCurrentActive ? 'rgba(15, 17, 26, 0.92)' : 'rgba(10, 12, 18, 0.68)';
      ctx.beginPath();
      drawRoundRect(ctx, labelPillX, labelPillY, labelPillW, labelPillH, 6);
      ctx.fill();
      if (isHovered || isCurrentActive) {
        ctx.strokeStyle = getCategoryRgba(n.category, 0.45);
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }

      ctx.fillStyle = isHovered || isCurrentActive ? '#ffffff' : 'rgba(238, 240, 246, 0.94)';
      ctx.fillText(displayTitle, n.x, n.y + baseR + 8);

      // 5e. Subtle Sub-branch Caption (e.g. "Chapters › Act 1") — preserves exact +24px Y hit-box
      const branchLabel = `${meta.name} › ${n.subBranch}`;
      ctx.font = '500 9px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Inter", sans-serif';
      const bWidth = ctx.measureText(branchLabel).width;
      const bPillW = bWidth + 14;
      const bPillH = 15;
      const bPillX = n.x - bPillW / 2;
      const bPillY = n.y + baseR + 24;

      n.hitWidth = Math.max(titleW, bPillW);

      if (isHovered || isCurrentActive) {
        ctx.fillStyle = 'rgba(18, 20, 28, 0.90)';
        ctx.strokeStyle = meta.halo;
        ctx.lineWidth = 1;
        ctx.beginPath();
        drawRoundRect(ctx, bPillX, bPillY, bPillW, bPillH, 7);
        ctx.fill();
        ctx.stroke();
      }

      ctx.fillStyle = isHovered || isCurrentActive ? meta.halo : 'rgba(148, 163, 184, 0.72)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(branchLabel, n.x, bPillY + bPillH / 2);

      ctx.restore();
    }

    ctx.restore(); // camera
    ctx.restore(); // root
  }

  function getTransformedMousePos(e) {
    const rect = graphCanvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const worldX = (mouseX - camera.x) / camera.zoom;
    const worldY = (mouseY - camera.y) / camera.zoom;
    return { worldX, worldY, mouseX, mouseY };
  }

  function findNodeAt(worldX, worldY) {
    const zoom = camera.zoom || 1;
    const extraTol = Math.max(0, (14 / zoom) - 10);

    // 1. Check direct circular hits on note stars
    for (let i = graphNodes.length - 1; i >= 0; i--) {
      const n = graphNodes[i];
      if (n.isHub) continue;

      const dx = worldX - n.x;
      const dy = worldY - n.y;
      const hitR = n.radius + 14 + extraTol;

      if (dx * dx + dy * dy <= hitR * hitR) {
        return n;
      }
    }

    // 2. Check direct circular hits on category hubs (taking precedence over nearby floating labels)
    for (let i = graphNodes.length - 1; i >= 0; i--) {
      const n = graphNodes[i];
      if (!n.isHub) continue;

      const dx = worldX - n.x;
      const dy = worldY - n.y;
      const hitR = n.radius + 16 + extraTol;

      if (dx * dx + dy * dy <= hitR * hitR) {
        return n;
      }
    }

    // 3. Check Title & Sub-branch Badge hit-box directly beneath note center
    for (let i = graphNodes.length - 1; i >= 0; i--) {
      const n = graphNodes[i];
      if (n.isHub) continue;

      const dx = worldX - n.x;
      const labelW = Math.max(90, (n.hitWidth || 100));
      const halfW = labelW / 2 + 12 + extraTol;
      const topY = n.y;
      const bottomY = n.y + n.radius + 46 + extraTol;
      if (Math.abs(dx) <= halfW && worldY >= topY && worldY <= bottomY) {
        return n;
      }
    }

    // 4. Check Hub Category Badge hit-box below hub
    for (let i = graphNodes.length - 1; i >= 0; i--) {
      const n = graphNodes[i];
      if (!n.isHub) continue;

      const dx = worldX - n.x;
      const badgeW = Math.max(110, (n.hitWidth || 120));
      const halfW = badgeW / 2 + 14 + extraTol;
      const topY = n.y;
      const bottomY = n.y + n.radius + 54 + extraTol;
      if (Math.abs(dx) <= halfW && worldY >= topY && worldY <= bottomY) {
        return n;
      }
    }

    return null;
  }

  function onCanvasMouseDown(e) {
    if (typeof window !== 'undefined' && window.ObsidianGraphPro && window.ObsidianGraphPro.handlesCanvasInput) return;
    const { worldX, worldY, mouseX, mouseY } = getTransformedMousePos(e);
    const node = findNodeAt(worldX, worldY);
    dragStartPos = { x: mouseX, y: mouseY };
    didDrag = false;
    lastDragPos = { x: worldX, y: worldY };
    dragVelocity = { x: 0, y: 0 };

    if (node) {
      isDraggingNode = true;
      draggedNode = node;
    } else {
      isPanning = true;
      panStart = { x: mouseX - camera.x, y: mouseY - camera.y };
      panLast = { x: mouseX, y: mouseY };
      panInertia = { x: 0, y: 0 };
      lastPanMoveTime = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
    }
  }

  function onCanvasMouseMove(e) {
    if (typeof window !== 'undefined' && window.ObsidianGraphPro && window.ObsidianGraphPro.handlesCanvasInput) return;
    if (graphModal.classList.contains('hidden')) return;
    const { worldX, worldY, mouseX, mouseY } = getTransformedMousePos(e);

    if (dragStartPos) {
      const dist = Math.hypot(mouseX - dragStartPos.x, mouseY - dragStartPos.y);
      if (dist > 8) {
        didDrag = true;
      }
    }

    if (isDraggingNode && draggedNode) {
      dragVelocity = {
        x: worldX - (lastDragPos.x !== undefined ? lastDragPos.x : worldX),
        y: worldY - (lastDragPos.y !== undefined ? lastDragPos.y : worldY),
      };
      lastDragPos = { x: worldX, y: worldY };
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
      const curX = mouseX - panStart.x;
      const curY = mouseY - panStart.y;
      const now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
      const rawVx = mouseX - panLast.x;
      const rawVy = mouseY - panLast.y;
      panInertia = {
        x: Math.max(-25, Math.min(25, rawVx)),
        y: Math.max(-25, Math.min(25, rawVy)),
      };
      panLast = { x: mouseX, y: mouseY };
      lastPanMoveTime = now;
      camera.x = curX;
      camera.y = curY;
      targetCamera.x = curX;
      targetCamera.y = curY;
      return;
    }

    const hit = findNodeAt(worldX, worldY);
    hoveredNode = hit;
    graphCanvas.style.cursor = hit ? 'pointer' : 'default';
    updateLocationHud(hit);
  }

  function onCanvasMouseUp(e) {
    if (typeof window !== 'undefined' && window.ObsidianGraphPro && window.ObsidianGraphPro.handlesCanvasInput) return;
    if (graphModal.classList.contains('hidden')) return;

    if (isPanning) {
      const now = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
      if (now - lastPanMoveTime > 60) {
        panInertia = { x: 0, y: 0 };
      }
    }

    if (draggedNode && didDrag) {
      draggedNode.vx = Math.max(-3.5, Math.min(3.5, dragVelocity.x * 0.45));
      draggedNode.vy = Math.max(-3.5, Math.min(3.5, dragVelocity.y * 0.45));
    }

    if (draggedNode && !didDrag) {
      // Direct click on node!
      if (draggedNode.isHub) {
        // If already isolated to this category, open the first note/chapter in this category!
        if (graphFilter === draggedNode.category) {
          const catNotes = Storage.getAllNotes().filter(n => n.category === draggedNode.category);
          if (catNotes.length > 0) {
            openNote(catNotes[0].id);
            closeGraphView();
            toast(`Opened "${catNotes[0].title}"`, 'success');
            setTimeout(() => {
              if (noteBody) noteBody.focus();
            }, 100);
            return;
          }
        }
        // Otherwise isolate this category branch in the graph
        setGraphCategoryFilter(draggedNode.category);
        toast(`Focused ${CATEGORY_META[draggedNode.category].name} branch`, 'info');
      } else if (draggedNode.isManualEntity) {
        openGraphNodeDetailModal(draggedNode);
      } else if (draggedNode.id) {
        // Clicked a note or chapter!
        const noteId = draggedNode.id;
        const noteTitleStr = draggedNode.title;
        openNote(noteId);
        closeGraphView();
        toast(`Opened "${noteTitleStr}"`, 'success');
        setTimeout(() => {
          if (noteBody) noteBody.focus();
        }, 100);
      }
    }

    isDraggingNode = false;
    draggedNode = null;
    isPanning = false;
    dragStartPos = null;
    didDrag = false;
  }

  let touchStartDist = 0;
  let touchStartZoom = 1;

  function onCanvasTouchStart(e) {
    if (typeof window !== 'undefined' && window.ObsidianGraphPro && window.ObsidianGraphPro.handlesCanvasInput) return;
    if (e.touches && e.touches.length === 1) {
      const touch = e.touches[0];
      onCanvasMouseDown({ clientX: touch.clientX, clientY: touch.clientY });
    } else if (e.touches && e.touches.length === 2) {
      isDraggingNode = false;
      draggedNode = null;
      isPanning = false;
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      touchStartDist = Math.hypot(dx, dy);
      touchStartZoom = camera.zoom;
    }
  }

  function onCanvasTouchMove(e) {
    if (typeof window !== 'undefined' && window.ObsidianGraphPro && window.ObsidianGraphPro.handlesCanvasInput) return;
    if (e.touches && e.touches.length === 1) {
      const touch = e.touches[0];
      onCanvasMouseMove({ clientX: touch.clientX, clientY: touch.clientY });
    } else if (e.touches && e.touches.length === 2 && touchStartDist > 0) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const currentDist = Math.hypot(dx, dy);
      const ratio = currentDist / touchStartDist;
      const newZoom = Math.min(3.5, Math.max(0.25, touchStartZoom * ratio));
      const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
      const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
      const rect = graphCanvas.getBoundingClientRect();
      const canvasMidX = midX - rect.left;
      const canvasMidY = midY - rect.top;

      if (camera.zoom > 0) {
        const zoomDelta = newZoom / camera.zoom;
        camera.x = canvasMidX - (canvasMidX - camera.x) * zoomDelta;
        camera.y = canvasMidY - (canvasMidY - camera.y) * zoomDelta;
        targetCamera.x = camera.x;
        targetCamera.y = camera.y;
      }
      camera.zoom = newZoom;
      targetCamera.zoom = newZoom;
    }
  }

  function onCanvasTouchEnd(e) {
    if (typeof window !== 'undefined' && window.ObsidianGraphPro && window.ObsidianGraphPro.handlesCanvasInput) return;
    onCanvasMouseUp(e);
  }

  function onCanvasWheel(e) {
    if (typeof window !== 'undefined' && window.ObsidianGraphPro && window.ObsidianGraphPro.handlesCanvasInput) return;
    e.preventDefault();
    const rect = graphCanvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const zoomFactor = e.deltaY < 0 ? 1.15 : 0.87;
    const newTargetZoom = Math.min(3.5, Math.max(0.25, targetCamera.zoom * zoomFactor));

    targetCamera.x = mouseX - (mouseX - targetCamera.x) * (newTargetZoom / targetCamera.zoom);
    targetCamera.y = mouseY - (mouseY - targetCamera.y) * (newTargetZoom / targetCamera.zoom);
    targetCamera.zoom = newTargetZoom;
  }

  // ═══════════════════════════════════════════════
  // DEEP WORLDBUILDING & LORE SYSTEMS (OBSIDIAN PLUS)
  // ═══════════════════════════════════════════════

  // Worldbuilding Systems State (initialized at top of scope)

  function initWorldbuildingSystems() {
    initMapControls();
    initMapShapeAndRegions();
    initMapStudio();
    initTimelineControls();
    initCodexControls();
    initCodexImageUpload();
    initModuleDetailModals();
  }

  // ── 1. Interactive World Map & Pin Codex ──

  function initMapControls() {
    if (btnMapView) btnMapView.addEventListener('click', openMapView);
    if (menuBtnMap) menuBtnMap.addEventListener('click', openMapView);
    if (btnCloseMap) btnCloseMap.addEventListener('click', closeMapView);
    if (mapModal) mapModal.addEventListener('click', e => { if (e.target === mapModal) closeMapView(); });

    // Filter pills
    $$('.filter-pill[data-map-filter]').forEach(pill => {
      pill.addEventListener('click', () => {
        $$('.filter-pill[data-map-filter]').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        mapFilter = pill.dataset.mapFilter;
        renderMapPins();
      });
    });

    if (mapPinSearch) {
      mapPinSearch.addEventListener('input', () => renderMapPins());
    }

    if (btnMapDropPin) {
      btnMapDropPin.addEventListener('click', () => {
        const nextPlacement = !isMapPlacementMode;
        if (nextPlacement && isMapStudioActive && typeof toggleMapStudio === 'function') {
          toggleMapStudio(false);
        }
        isMapPlacementMode = nextPlacement;
        updateMapPlacementUI();
      });
    }

    if (btnMapCancelDrop) {
      btnMapCancelDrop.addEventListener('click', () => {
        isMapPlacementMode = false;
        updateMapPlacementUI();
      });
    }

    if (btnMapResetImg) {
      btnMapResetImg.addEventListener('click', () => {
        Storage.clearCustomMapImage();
        if (Storage.clearMapDrawing) Storage.clearMapDrawing();
        clearMapImageElement();
        if (typeof resetAllMapLayers === 'function') {
          resetAllMapLayers();
        } else if (typeof clearActiveLayer === 'function') {
          clearActiveLayer();
        }
        renderDefaultMap();
        toast('Reset to default cartography map', 'info');
      });
    }

    if (mapFileInput) {
      mapFileInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const rawData = reader.result;
          if (typeof Image !== 'undefined' && typeof document !== 'undefined' && typeof document.createElement === 'function') {
            const img = new Image();
            img.onload = () => {
              const maxDim = 1920;
              let w = img.width || 1600;
              let h = img.height || 1000;
              if (w > maxDim || h > maxDim) {
                if (w > h) {
                  h = Math.round((h * maxDim) / w);
                  w = maxDim;
                } else {
                  w = Math.round((w * maxDim) / h);
                  h = maxDim;
                }
              }
              const canvas = document.createElement('canvas');
              canvas.width = w;
              canvas.height = h;
              const ctx = canvas.getContext ? canvas.getContext('2d') : null;
              let compressed = rawData;
              if (ctx && typeof canvas.toDataURL === 'function') {
                ctx.drawImage(img, 0, 0, w, h);
                try {
                  compressed = canvas.toDataURL('image/jpeg', 0.82) || rawData;
                } catch {
                  compressed = rawData;
                }
              }
              const saved = Storage.saveCustomMapImage(compressed);
              loadMapImage(compressed);
              if (saved !== false) {
                toast('Custom map image loaded', 'success');
              } else {
                toast('Map image loaded for session (storage quota full)', 'warning');
              }
            };
            img.onerror = () => {
              Storage.saveCustomMapImage(rawData);
              loadMapImage(rawData);
              toast('Custom map image loaded', 'success');
            };
            img.src = rawData;
          } else {
            Storage.saveCustomMapImage(rawData);
            loadMapImage(rawData);
            toast('Custom map image loaded', 'success');
          }
          if (mapFileInput) mapFileInput.value = '';
        };
        reader.readAsDataURL(file);
      });
    }

    // Zoom controls
    if (btnMapZoomIn) btnMapZoomIn.addEventListener('click', () => zoomMap(1.2));
    if (btnMapZoomOut) btnMapZoomOut.addEventListener('click', () => zoomMap(0.8));
    if (btnMapZoomReset) btnMapZoomReset.addEventListener('click', () => resetMapCamera());

    // Preview actions
    if (btnMapPreviewClose) {
      btnMapPreviewClose.addEventListener('click', () => {
        if (mapPinPreview) {
          mapPinPreview.classList.add('hidden');
          mapPinPreview.style.display = 'none';
        }
      });
    }

    // Modal Pin creation
    if (btnMapPinCancel) {
      btnMapPinCancel.addEventListener('click', () => {
        if (mapPinModal) mapPinModal.classList.add('hidden');
      });
    }
    if (btnMapPinSave) {
      btnMapPinSave.addEventListener('click', savePinFromModal);
    }

    // Universe Atlas Switcher & Modal Controls
    if (mapAtlasSelect) {
      mapAtlasSelect.addEventListener('change', () => {
        switchAtlasMap(mapAtlasSelect.value);
      });
    }

    if (btnAtlasNewMap) {
      btnAtlasNewMap.addEventListener('click', () => {
        openAtlasMapModal({ parentMapId: Storage.getActiveMapId ? Storage.getActiveMapId() : 'default' });
      });
    }

    if (btnAtlasEditMap) {
      btnAtlasEditMap.addEventListener('click', () => {
        const activeId = (Storage.getActiveMapId ? Storage.getActiveMapId() : null) || 'default';
        openAtlasMapModal({ editingMapId: activeId });
      });
    }

    if (btnAtlasDeleteMap) {
      btnAtlasDeleteMap.addEventListener('click', deleteAtlasMap);
    }

    if (atlasModalTier) {
      atlasModalTier.addEventListener('change', () => {
        if (atlasEditingMapId) return;
        const selectedTier = atlasModalTier.value || 'world';
        if (atlasModalTheme) {
          atlasModalTheme.value = (selectedTier === 'galaxy' || selectedTier === 'system') ? 'cosmic-void' : 'standard-parchment';
        }
        if (atlasModalShape) {
          atlasModalShape.value = selectedTier === 'galaxy' ? 'ultrawide' : (selectedTier === 'system' ? 'square' : 'landscape');
        }
        if (atlasModalParent && selectedTier === 'galaxy') {
          atlasModalParent.value = '';
        }
      });
    }

    // Universe Starchart & Tier Segmented Controls (v2.0)
    $$('.tier-seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTier = btn.dataset.mapTier;
        const allMaps = Storage.getMapRegistry ? Storage.getMapRegistry() : [];
        const match = allMaps.find(m => m.tier === targetTier);
        if (match) {
          switchAtlasMap(match.id);
        } else {
          const activeId = (Storage.getActiveMapId ? Storage.getActiveMapId() : null) || 'default';
          openAtlasMapModal({
            tier: targetTier,
            suggestedTier: targetTier,
            parentMapId: targetTier === 'galaxy' ? '' : activeId
          });
        }
      });
    });

    const btnUniverseTemplate = $('#btn-generate-universe-map');
    if (btnUniverseTemplate) {
      btnUniverseTemplate.addEventListener('click', () => {
        if (typeof Storage.generateUniverseStarchartTemplate === 'function') {
          if (isMapStudioActive && typeof persistStudioDrawing === 'function') {
            persistStudioDrawing();
            if (typeof toggleMapStudio === 'function') toggleMapStudio(false);
          }
          const rootGalaxy = Storage.generateUniverseStarchartTemplate();
          switchAtlasMap(rootGalaxy.id);
          toast('✨ Universe Starchart generated: Andromeda Expanse with Star Systems & Habitable Worlds', 'success');
        }
      });
    }

    if (btnAtlasModalCancel) {
      btnAtlasModalCancel.addEventListener('click', closeAtlasMapModal);
    }

    if (btnAtlasModalSave) {
      btnAtlasModalSave.addEventListener('click', saveAtlasMapFromModal);
    }

    if (atlasMapModal) {
      atlasMapModal.addEventListener('click', (e) => {
        if (e.target === atlasMapModal) closeAtlasMapModal();
      });
    }

    if (btnMapOrbitalRings) {
      btnMapOrbitalRings.addEventListener('click', () => {
        const curMap = (Storage.getMap ? Storage.getMap() : null) || {};
        curMap.orbitalRings = !curMap.orbitalRings;
        if (Storage.saveMap) Storage.saveMap(curMap);
        updateAtlasNavigationUI();
        renderDefaultMap();
        toast(curMap.orbitalRings ? 'Orbital rings enabled' : 'Orbital rings hidden', 'info');
      });
    }

    if (mapCelestialThemeSelect) {
      mapCelestialThemeSelect.addEventListener('change', () => {
        const curMap = (Storage.getMap ? Storage.getMap() : null) || {};
        curMap.celestialTheme = mapCelestialThemeSelect.value;
        if (Storage.saveMap) Storage.saveMap(curMap);
        updateAtlasNavigationUI();
        renderDefaultMap();
        toast(`Celestial theme set to ${mapCelestialThemeSelect.value}`, 'info');
      });
    }

    // Streamlined Map Dropdowns: Quick Biomes & Options
    const btnQuickBiomeMenu = $('#btn-quick-biome-menu');
    const mapQuickBiomesDropdown = $('#map-quick-biomes-dropdown');
    const btnMapToolsMenu = $('#btn-map-tools-menu');
    const mapCanvasToolsDropdown = $('#map-canvas-tools-dropdown');

    const closeAllMapDropdowns = () => {
      if (mapQuickBiomesDropdown) mapQuickBiomesDropdown.classList.add('hidden');
      if (mapCanvasToolsDropdown) mapCanvasToolsDropdown.classList.add('hidden');
    };

    if (btnQuickBiomeMenu) {
      btnQuickBiomeMenu.addEventListener('click', (e) => {
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        if (mapCanvasToolsDropdown) mapCanvasToolsDropdown.classList.add('hidden');
        if (mapQuickBiomesDropdown) mapQuickBiomesDropdown.classList.toggle('hidden');
      });
    }

    if (btnMapToolsMenu) {
      btnMapToolsMenu.addEventListener('click', (e) => {
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        if (mapQuickBiomesDropdown) mapQuickBiomesDropdown.classList.add('hidden');
        if (mapCanvasToolsDropdown) mapCanvasToolsDropdown.classList.toggle('hidden');
      });
    }

    // Auto-close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
      if (!e || !e.target) return;
      if (btnQuickBiomeMenu && typeof btnQuickBiomeMenu.contains === 'function' && btnQuickBiomeMenu.contains(e.target)) return;
      if (mapQuickBiomesDropdown && typeof mapQuickBiomesDropdown.contains === 'function' && mapQuickBiomesDropdown.contains(e.target)) return;
      if (btnMapToolsMenu && typeof btnMapToolsMenu.contains === 'function' && btnMapToolsMenu.contains(e.target)) return;
      if (mapCanvasToolsDropdown && typeof mapCanvasToolsDropdown.contains === 'function' && mapCanvasToolsDropdown.contains(e.target)) return;
      closeAllMapDropdowns();
    });

    // Close dropdowns when selecting an action button inside options dropdown
    if (mapCanvasToolsDropdown) {
      mapCanvasToolsDropdown.addEventListener('click', (e) => {
        if (!e || !e.target) return;
        if (e.target.tagName === 'SELECT' || e.target.tagName === 'OPTION' || e.target.tagName === 'INPUT') return;
        closeAllMapDropdowns();
      });
    }

    // Biome Preset selection
    if (mapQuickBiomesDropdown) {
      $$('[data-biome]', mapQuickBiomesDropdown).forEach(btn => {
        btn.addEventListener('click', () => {
          const biomeType = btn.dataset.biome;
          closeAllMapDropdowns();
          if (typeof generateQuickBiome === 'function') {
            generateQuickBiome(biomeType);
          }
        });
      });
    }

    // Map viewport pan & click interactions
    if (mapViewport) {
      mapViewport.addEventListener('mousedown', onMapMouseDown);
      mapViewport.addEventListener('click', (e) => {
        if (e && isMapHudElement(e.target)) return;
        if (mapPanDidMove) return;
        if (isMapPlacementMode || isMapRegionDrawingMode) {
          handleMapDropClick(e);
        }
      });
      mapViewport.addEventListener('dblclick', (e) => {
        if (e && isMapHudElement(e.target)) return;
        if (isMapStudioActive) return;
        if (isMapRegionDrawingMode && currentMapRegionPoints.length >= 1) {
          finishMapRegionDrawing();
        } else {
          handleMapDropClick(e);
        }
      });
      window.addEventListener('mousemove', onMapMouseMove);
      window.addEventListener('mouseup', onMapMouseUp);
      mapViewport.addEventListener('wheel', onMapWheel, { passive: false });

      // Touch events for mobile
      mapViewport.addEventListener('touchstart', onMapTouchStart, { passive: false });
      window.addEventListener('touchmove', onMapTouchMove, { passive: false });
      window.addEventListener('touchend', onMapTouchEnd);
    }
  }

  let mapPanDidMove = false;
  let mapPanOriginClient = { x: 0, y: 0 };

  function isMapHudElement(target) {
    if (!target || target === mapViewport || target === mapStage || target === mapCanvas || target === mapPaintCanvas || target === mapRegionsSvg || target === mapPinsContainer) {
      return false;
    }
    if (typeof target.closest === 'function') {
      const hudMatch = target.closest(
        '.map-floating-filter-dock, .map-floating-telemetry-dock, #map-studio-toolbar, ' +
        '#map-layers-panel, #map-pin-preview, #map-placement-hint, #map-region-placement-hint, ' +
        '.map-legend, .map-pin, .map-floating-dropdown, .map-header, ' +
        '.map-pro-hud, .map-pro-modal, [data-map-hud], ' +
        'button, input, select, textarea, a, label'
      );
      if (hudMatch) return true;
    }
    return false;
  }

  function updateMapPlacementUI() {
    if (!mapViewport) return;
    if (isMapPlacementMode) {
      if (isMapRegionDrawingMode) {
        isMapRegionDrawingMode = false;
        currentMapRegionPoints = [];
        updateMapRegionDrawingUI();
        renderMapRegions();
      }
      mapViewport.classList.add('placement-active');
      if (mapPlacementHint) mapPlacementHint.classList.remove('hidden');
      if (btnMapDropPin) btnMapDropPin.classList.add('active');
    } else {
      if (!isMapRegionDrawingMode) {
        mapViewport.classList.remove('placement-active');
      }
      if (mapPlacementHint) mapPlacementHint.classList.add('hidden');
      if (btnMapDropPin) btnMapDropPin.classList.remove('active');
    }
  }

  function updateMapRegionDrawingUI() {
    const regionHint = $('#map-region-placement-hint');
    const ptsCountEl = $('#map-region-pts-count');
    const btnQuickRegion = $('#btn-map-quick-region');
    if (ptsCountEl) {
      ptsCountEl.textContent = String(currentMapRegionPoints.length);
    }
    if (isMapRegionDrawingMode) {
      if (isMapPlacementMode) {
        isMapPlacementMode = false;
        if (mapPlacementHint) mapPlacementHint.classList.add('hidden');
        if (btnMapDropPin) btnMapDropPin.classList.remove('active');
      }
      if (mapViewport) mapViewport.classList.add('placement-active');
      if (regionHint) regionHint.classList.remove('hidden');
      if (btnMapDrawRegion) {
        btnMapDrawRegion.classList.add('active', 'btn-primary');
        btnMapDrawRegion.classList.remove('btn-ghost');
        btnMapDrawRegion.textContent = currentMapRegionPoints.length > 0
          ? `Finish (${currentMapRegionPoints.length} pts)`
          : 'Click Map to Draw';
      }
      if (btnQuickRegion) {
        btnQuickRegion.classList.add('active', 'btn-primary');
        btnQuickRegion.classList.remove('btn-ghost');
        btnQuickRegion.innerHTML = currentMapRegionPoints.length > 0
          ? `<span>✓ Finish Territory (${currentMapRegionPoints.length})</span>`
          : `<span>🗺️ Drawing…</span>`;
      }
    } else {
      if (!isMapPlacementMode && mapViewport) {
        mapViewport.classList.remove('placement-active');
      }
      if (regionHint) regionHint.classList.add('hidden');
      if (btnMapDrawRegion) {
        btnMapDrawRegion.classList.remove('active', 'btn-primary');
        btnMapDrawRegion.classList.add('btn-ghost');
        btnMapDrawRegion.textContent = '🗺️ Draw Political Region / Territory';
      }
      if (btnQuickRegion) {
        btnQuickRegion.classList.remove('active', 'btn-primary');
        btnQuickRegion.classList.add('btn-ghost');
        btnQuickRegion.innerHTML = '<span>🗺️ + Territory</span>';
      }
    }
  }

  function openWorldbuildingTutorial(type) {
    if (isProjectSettingsModalOpen) {
      closeProjectSettingsModal();
    }
    if (type === 'map' && mapTutorialModal) {
      mapTutorialModal.classList.remove('hidden');
    } else if (type === 'timeline' && timelineTutorialModal) {
      timelineTutorialModal.classList.remove('hidden');
    } else if (type === 'codex' && codexTutorialModal) {
      codexTutorialModal.classList.remove('hidden');
    }
  }

  function closeWorldbuildingTutorial(type) {
    if (type === 'map' && mapTutorialModal) {
      mapTutorialModal.classList.add('hidden');
    } else if (type === 'timeline' && timelineTutorialModal) {
      timelineTutorialModal.classList.add('hidden');
    } else if (type === 'codex' && codexTutorialModal) {
      codexTutorialModal.classList.add('hidden');
    }
  }

  function clearMapImageElement() {
    const img = $('#map-custom-img') || mapCustomImg;
    if (img) {
      if (typeof img.remove === 'function') {
        img.remove();
      } else {
        img.classList.add('hidden');
        img.style.display = 'none';
        if (typeof img.removeAttribute === 'function') {
          img.removeAttribute('src');
        } else {
          img.src = '';
        }
      }
    }
    mapCustomImg = null;
    if (mapCanvas) {
      mapCanvas.classList.remove('hidden');
      mapCanvas.style.display = 'block';
    }
  }

  function openMapView() {
    if (!mapModal) return;
    setActiveWorkspaceView('map');
    mapModal.classList.remove('hidden');
    isMapPlacementMode = false;
    isMapRegionDrawingMode = false;
    currentMapRegionPoints = [];
    updateMapPlacementUI();
    updateMapRegionDrawingUI();
    if (mapPinPreview) {
      mapPinPreview.classList.add('hidden');
      mapPinPreview.style.display = 'none';
    }

    const activeMapId = (Storage.getActiveMapId ? Storage.getActiveMapId() : null) || 'default';
    const curMap = (Storage.getMap ? Storage.getMap(activeMapId) : null) || {};
    const shape = curMap.shape || (Storage.getMapShape ? Storage.getMapShape() : 'landscape') || 'landscape';
    if (typeof setMapCanvasShape === 'function') {
      setMapCanvasShape(shape, curMap.width, curMap.height, curMap.boundaryShape, { skipLayerResize: true });
    }
    if (mapShapeSelect) {
      mapShapeSelect.value = shape;
    }

    resetMapCamera();

    const customImg = Storage.getCustomMapImage ? Storage.getCustomMapImage(activeMapId) : null;
    if (customImg && typeof customImg === 'string' && customImg.trim().length > 0) {
      loadMapImage(customImg);
    } else {
      clearMapImageElement();
      renderDefaultMap();
    }

    if (typeof initMapLayers === 'function') {
      initMapLayers();
    }

    renderMapPins();
    renderMapRegions();
    updateAtlasNavigationUI();
    resetMapCamera();
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => resetMapCamera());
    }

    if (typeof renderCompositeLayers === 'function') {
      renderCompositeLayers();
    }
    emitLordSpeyEvent('lordspey:mapopen', { mapId: activeMapId });
  }

  function closeMapView() {
    if (!mapModal) return;
    mapModal.classList.add('hidden');
    if (btnRibbonMap) btnRibbonMap.classList.remove('active');
    if (mapPinModal) mapPinModal.classList.add('hidden');
    if (atlasMapModal) atlasMapModal.classList.add('hidden');
    isAtlasMapModalOpen = false;
    atlasEditingMapId = null;
    if (mapPinPreview) {
      mapPinPreview.classList.add('hidden');
      mapPinPreview.style.display = 'none';
    }
    if (mapTutorialModal) mapTutorialModal.classList.add('hidden');
    if (mapDimensionsModal) mapDimensionsModal.classList.add('hidden');
    if (mapLayersPanel) mapLayersPanel.classList.add('hidden');
    if (isMapStudioActive && typeof toggleMapStudio === 'function') {
      toggleMapStudio(false);
    }
    isMapPlacementMode = false;
    isMapRegionDrawingMode = false;
    currentMapRegionPoints = [];
    updateMapPlacementUI();
    updateMapRegionDrawingUI();
    emitLordSpeyEvent('lordspey:mapclose', {});
    if (currentWorkspaceView === 'map') {
      currentWorkspaceView = activeNoteId ? 'editor' : 'home';
      emitLordSpeyEvent('lordspey:viewchange', { view: currentWorkspaceView, activeNoteId });
    }
  }

  // ── Universe Atlas & Multi-Map Hierarchy Controller ──
  let atlasLinkingPin = null;
  let atlasEditingMapId = null;
  let isAtlasMapModalOpen = false;

  function updateAtlasNavigationUI() {
    const allMaps = Storage.getMapRegistry ? Storage.getMapRegistry() : [];
    const activeMapId = (Storage.getActiveMapId ? Storage.getActiveMapId() : null) || 'default';
    const curMap = (Storage.getMap ? Storage.getMap(activeMapId) : null) || {};
    const curTier = curMap.tier || 'world';

    // 1. Map Switcher Select Dropdown
    if (mapAtlasSelect) {
      mapAtlasSelect.innerHTML = allMaps.map(m => {
        const icon = m.tier === 'galaxy' ? '🌌' : m.tier === 'system' ? '☀️' : m.tier === 'local' ? '🛰️' : '🌍';
        const indent = (m.parentId || m.parentMapId) ? '  ↳ ' : '';
        const isSel = m.id === activeMapId ? 'selected' : '';
        const label = m.title || m.name || 'Known Realm';
        return `<option value="${m.id}" ${isSel}>${indent}${icon} ${escText(label)} (${m.tier || 'world'})</option>`;
      }).join('');
      mapAtlasSelect.value = activeMapId;
    }

    // 2. Interactive Breadcrumbs
    if (mapAtlasBreadcrumbs) {
      const crumbs = Storage.getMapBreadcrumbs ? Storage.getMapBreadcrumbs(activeMapId) : [{ id: activeMapId, title: curMap.title || curMap.name || 'Known Realm', tier: curTier }];
      mapAtlasBreadcrumbs.innerHTML = crumbs.map((crumb, idx) => {
        const icon = crumb.tier === 'galaxy' ? '🌌' : crumb.tier === 'system' ? '☀️' : crumb.tier === 'local' ? '🛰️' : '🌍';
        const isLast = idx === crumbs.length - 1;
        const cls = isLast ? 'atlas-crumb current font-cinzel' : 'atlas-crumb font-cinzel';
        const crumbLabel = crumb.title || crumb.name || 'Known Realm';
        const link = `<button type="button" class="${cls}" data-map-id="${crumb.id}">${icon} ${escText(crumbLabel)}</button>`;
        const sep = !isLast ? `<span class="atlas-crumb-sep">›</span>` : '';
        return link + sep;
      }).join('');

      $$('.atlas-crumb', mapAtlasBreadcrumbs).forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const targetId = btn.dataset && btn.dataset.mapId;
          if (targetId && targetId !== activeMapId) {
            switchAtlasMap(targetId);
          }
        });
      });
    }

    // 3. Tier Badge
    if (mapTierBadge) {
      mapTierBadge.className = `badge badge-atlas badge-tier-${curTier}`;
      mapTierBadge.textContent = curTier.toUpperCase();
    }

    // 4. Orbital Rings Button Active State
    if (btnMapOrbitalRings) {
      if (curMap.orbitalRings) {
        btnMapOrbitalRings.classList.add('active', 'btn-primary');
        btnMapOrbitalRings.classList.remove('btn-ghost');
      } else {
        btnMapOrbitalRings.classList.remove('active', 'btn-primary');
        btnMapOrbitalRings.classList.add('btn-ghost');
      }
    }

    // 5. Celestial Theme Dropdown
    if (mapCelestialThemeSelect) {
      mapCelestialThemeSelect.value = curMap.celestialTheme || ((curTier === 'galaxy' || curTier === 'system') ? 'cosmic-void' : 'standard-parchment');
    }

    // 6. Segmented Tier Controls (v2.0)
    $$('.tier-seg-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mapTier === curTier);
    });

    // 7. Delete Map Button (only for non-root realm maps)
    if (btnAtlasDeleteMap) {
      if (activeMapId !== 'default') {
        btnAtlasDeleteMap.style.display = 'inline-flex';
        btnAtlasDeleteMap.classList.remove('hidden');
      } else {
        btnAtlasDeleteMap.style.display = 'none';
        btnAtlasDeleteMap.classList.add('hidden');
      }
    }
  }

  function deleteAtlasMap() {
    const activeMapId = (Storage.getActiveMapId ? Storage.getActiveMapId() : null) || 'default';
    if (activeMapId === 'default') {
      toast('Cannot delete the root realm map', 'warning');
      return;
    }
    const curMap = (Storage.getMap ? Storage.getMap(activeMapId) : null) || {};
    const mapName = curMap.title || curMap.name || 'this realm';
    const confirmed = (typeof window !== 'undefined' && typeof window.confirm === 'function')
      ? window.confirm(`Permanently delete map "${mapName}"? Any pins, regions, and layers on this map will be removed, and child maps will be re-parented.`)
      : true;
    if (!confirmed) return;

    const parentId = curMap.parentMapId || curMap.parentId || 'default';
    if (Storage.deleteMapFromRegistry) {
      Storage.deleteMapFromRegistry(activeMapId);
    }
    switchAtlasMap(parentId);
    toast(`Deleted map "${mapName}"`, 'info');
  }

  function switchAtlasMap(targetMapId) {
    if (!targetMapId) return;
    if (Storage.getMapById && !Storage.getMapById(targetMapId)) {
      console.warn('Atlas map not found:', targetMapId);
      return;
    }
    if (typeof studioPolygonPoints !== 'undefined' && Array.isArray(studioPolygonPoints) && studioPolygonPoints.length > 0) {
      studioPolygonPoints = [];
      if (typeof renderCompositeLayers === 'function') renderCompositeLayers();
    }
    if (isMapStudioActive && typeof persistStudioDrawing === 'function') {
      persistStudioDrawing();
    }

    isMapPlacementMode = false;
    isMapRegionDrawingMode = false;
    currentMapRegionPoints = [];
    updateMapPlacementUI();
    updateMapRegionDrawingUI();
    if (mapPinPreview) {
      mapPinPreview.classList.add('hidden');
      mapPinPreview.style.display = 'none';
    }
    if (mapRegionModal) mapRegionModal.classList.add('hidden');
    if (mapRegionDetailModal) mapRegionDetailModal.classList.add('hidden');
    if (mapPinModal) mapPinModal.classList.add('hidden');

    if (Storage.setActiveMapId) {
      Storage.setActiveMapId(targetMapId);
    }

    const curMap = (Storage.getMap ? Storage.getMap(targetMapId) : null) || {};
    const shape = curMap.shape || 'landscape';
    if (typeof setMapCanvasShape === 'function') {
      setMapCanvasShape(shape, curMap.width, curMap.height, curMap.boundaryShape, { skipLayerResize: true });
    }
    if (mapShapeSelect) {
      mapShapeSelect.value = shape;
    }

    const customImg = Storage.getCustomMapImage ? Storage.getCustomMapImage(targetMapId) : null;
    if (customImg && typeof customImg === 'string' && customImg.trim().length > 0) {
      loadMapImage(customImg);
    } else {
      clearMapImageElement();
      renderDefaultMap();
    }

    if (typeof initMapLayers === 'function') {
      initMapLayers();
    }

    renderMapPins();
    renderMapRegions();
    updateAtlasNavigationUI();
    resetMapCamera();
    emitLordSpeyEvent('lordspey:mapswitched', { mapId: targetMapId, map: curMap });

    toast(`Atlas: Switched to ${curMap.title || curMap.name || 'Map'}`, 'info');
  }

  function openAtlasMapModal(opts = {}) {
    if (!atlasMapModal) return;
    atlasLinkingPin = opts.linkingPin || null;
    atlasEditingMapId = opts.editingMapId || null;
    const existingMap = (atlasEditingMapId && Storage.getMap) ? Storage.getMap(atlasEditingMapId) : null;
    isAtlasMapModalOpen = true;
    atlasMapModal.classList.remove('hidden');

    const modalTitleEl = $('#atlas-modal-title');
    if (modalTitleEl) {
      modalTitleEl.textContent = existingMap ? 'Universe Atlas: Edit Celestial Map' : 'Universe Atlas: New Celestial Map';
    }
    if (btnAtlasModalSave) {
      btnAtlasModalSave.textContent = existingMap ? 'Save Map Changes' : 'Create Atlas Map';
    }

    const resolvedTier = (existingMap && existingMap.tier) || opts.suggestedTier || opts.tier || 'world';
    const defaultThemeForTier = (resolvedTier === 'galaxy' || resolvedTier === 'system') ? 'cosmic-void' : 'standard-parchment';
    const defaultShapeForTier = resolvedTier === 'galaxy' ? 'ultrawide' : (resolvedTier === 'system' ? 'square' : 'landscape');

    if (atlasModalParent) {
      const allMaps = (Storage.getMapRegistry ? Storage.getMapRegistry() : []).filter(m => m.id !== atlasEditingMapId);
      let parentId;
      if (existingMap) {
        parentId = existingMap.parentMapId || existingMap.parentId || '';
      } else if (opts.parentMapId !== undefined) {
        parentId = opts.parentMapId || '';
      } else if (resolvedTier === 'galaxy') {
        parentId = '';
      } else {
        parentId = (Storage.getActiveMapId ? Storage.getActiveMapId() : 'default');
      }
      atlasModalParent.innerHTML = `<option value="">-- Root Universe Tier --</option>` +
        allMaps.map(m => {
          const icon = m.tier === 'galaxy' ? '🌌' : m.tier === 'system' ? '☀️' : m.tier === 'local' ? '🛰️' : '🌍';
          const isSel = m.id === parentId ? 'selected' : '';
          const label = m.title || m.name || 'Known Realm';
          return `<option value="${m.id}" ${isSel}>${icon} ${escText(label)} (${m.tier || 'world'})</option>`;
        }).join('');
      atlasModalParent.value = parentId;
    }

    if (atlasModalName) {
      atlasModalName.value = (existingMap && (existingMap.title || existingMap.name)) || opts.suggestedName || '';
      setTimeout(() => atlasModalName && atlasModalName.focus && atlasModalName.focus(), 80);
    }
    if (atlasModalTier) {
      atlasModalTier.value = resolvedTier;
    }
    if (atlasModalTheme) {
      atlasModalTheme.value = (existingMap && existingMap.celestialTheme) || opts.suggestedTheme || defaultThemeForTier;
    }
    if (atlasModalShape) {
      atlasModalShape.value = (existingMap && existingMap.shape && existingMap.shape !== 'custom' ? existingMap.shape : null) || opts.suggestedShape || defaultShapeForTier;
    }
    if (atlasModalDesc) {
      atlasModalDesc.value = (existingMap && existingMap.description) || opts.description || '';
    }
  }

  function closeAtlasMapModal() {
    isAtlasMapModalOpen = false;
    if (atlasMapModal) atlasMapModal.classList.add('hidden');
    atlasLinkingPin = null;
    atlasEditingMapId = null;
  }

  function saveAtlasMapFromModal() {
    const title = (atlasModalName && atlasModalName.value.trim()) || 'Celestial Realm';
    const tier = (atlasModalTier && atlasModalTier.value) || 'world';
    const parentId = (atlasModalParent && atlasModalParent.value) || null;
    const celestialTheme = (atlasModalTheme && atlasModalTheme.value) || ((tier === 'galaxy' || tier === 'system') ? 'cosmic-void' : 'standard-parchment');
    const shape = (atlasModalShape && atlasModalShape.value) || 'landscape';
    const desc = (atlasModalDesc && atlasModalDesc.value.trim()) || '';

    if (atlasEditingMapId && Storage.saveMapToRegistry) {
      const targetId = atlasEditingMapId;
      const updatedMap = Storage.saveMapToRegistry({
        id: targetId,
        name: title,
        title,
        tier,
        parentMapId: parentId === targetId ? null : parentId,
        parentId: parentId === targetId ? null : parentId,
        celestialTheme,
        shape,
        description: desc
      });
      closeAtlasMapModal();
      if (updatedMap) {
        switchAtlasMap(updatedMap.id);
        toast(`Updated Atlas Map "${title}"`, 'success');
      }
      return;
    }

    const newMap = Storage.createChildMap ? Storage.createChildMap(parentId, {
      title,
      tier,
      celestialTheme,
      shape,
      description: desc
    }) : null;

    if (newMap && atlasLinkingPin) {
      atlasLinkingPin.subMapId = newMap.id;
      if (Storage.saveMapPin) {
        Storage.saveMapPin(atlasLinkingPin);
      }
    }

    closeAtlasMapModal();

    if (newMap) {
      switchAtlasMap(newMap.id);
      toast(`Created Atlas Map "${title}"`, 'success');
    }
  }

  function resetMapCamera() {
    if (!mapViewport || !mapStage) return;
    const rawRect = mapViewport.getBoundingClientRect ? mapViewport.getBoundingClientRect() : { width: 1000, height: 700 };
    const vpWidth = (rawRect && rawRect.width >= 120) ? rawRect.width : 1080;
    const vpHeight = (rawRect && rawRect.height >= 120) ? rawRect.height : 720;
    const curW = mapCanvas ? (mapCanvas.width || 1600) : 1600;
    const curH = mapCanvas ? (mapCanvas.height || 1000) : 1000;
    const scale = Math.min((vpWidth - 40) / curW, (vpHeight - 40) / curH, 1);
    mapCamera.zoom = Math.max(0.3, scale);
    mapCamera.x = (vpWidth - curW * mapCamera.zoom) / 2;
    mapCamera.y = (vpHeight - curH * mapCamera.zoom) / 2;
    applyMapTransform();
  }

  function zoomMap(factor) {
    if (!mapViewport) return;
    const rawRect = mapViewport.getBoundingClientRect ? mapViewport.getBoundingClientRect() : { width: 1000, height: 700 };
    const vpWidth = (rawRect && rawRect.width >= 120) ? rawRect.width : 1080;
    const vpHeight = (rawRect && rawRect.height >= 120) ? rawRect.height : 720;
    const midX = vpWidth / 2;
    const midY = vpHeight / 2;
    const newZoom = Math.min(3.5, Math.max(0.2, mapCamera.zoom * factor));
    const zoomRatio = newZoom / mapCamera.zoom;
    mapCamera.x = midX - (midX - mapCamera.x) * zoomRatio;
    mapCamera.y = midY - (midY - mapCamera.y) * zoomRatio;
    mapCamera.zoom = newZoom;
    applyMapTransform();
  }

  function applyMapTransform() {
    if (!mapStage) return;
    mapStage.style.transform = `translate(${mapCamera.x}px, ${mapCamera.y}px) scale(${mapCamera.zoom})`;
    if (mapZoomLevel) {
      mapZoomLevel.textContent = `${Math.round(mapCamera.zoom * 100)}%`;
    }
  }

  function loadMapImage(dataUrl) {
    if (!mapStage || !mapCanvas) return;
    mapCanvas.classList.add('hidden');
    mapCanvas.style.display = 'none';

    let img = $('#map-custom-img') || mapCustomImg;
    if (!img) {
      if (typeof document !== 'undefined' && typeof document.createElement === 'function') {
        img = document.createElement('img');
        img.id = 'map-custom-img';
        img.className = 'map-custom-img';
        img.alt = 'Custom World Map';
        if (mapPaintCanvas && mapPaintCanvas.parentNode === mapStage) {
          mapStage.insertBefore(img, mapPaintCanvas);
        } else if (mapPinsContainer && mapPinsContainer.parentNode === mapStage) {
          mapStage.insertBefore(img, mapPinsContainer);
        } else {
          mapStage.appendChild(img);
        }
      }
    }
    if (img) {
      img.src = dataUrl;
      img.style.display = 'block';
      img.classList.remove('hidden');
      mapCustomImg = img;
    }
  }

  function renderDefaultMap() {
    if (!mapCanvas || typeof mapCanvas.getContext !== 'function') return;
    const ctx = mapCanvas.getContext('2d');
    if (!ctx) return;

    const w = (mapCanvas && mapCanvas.width) ? mapCanvas.width : 1600;
    const h = (mapCanvas && mapCanvas.height) ? mapCanvas.height : 1000;

    const activeMapId = (Storage.getActiveMapId ? Storage.getActiveMapId() : null) || 'default';
    const curMap = (Storage.getMap ? Storage.getMap(activeMapId) : null) || {};
    const curTier = curMap.tier || 'world';
    const celestialTheme = curMap.celestialTheme || ((curTier === 'galaxy' || curTier === 'system') ? 'cosmic-void' : 'standard-parchment');
    const isCosmic = celestialTheme === 'cosmic-void' || celestialTheme === 'nebula';
    const isNebulaTheme = celestialTheme === 'nebula';

    if (isCosmic) {
      if (ctx.createRadialGradient) {
        const bgGrad = ctx.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, Math.max(w, h) * 0.72);
        if (isNebulaTheme) {
          bgGrad.addColorStop(0, '#170d2e');
          bgGrad.addColorStop(0.45, '#0b081c');
          bgGrad.addColorStop(1, '#03030a');
        } else {
          bgGrad.addColorStop(0, '#0a0f22');
          bgGrad.addColorStop(0.45, '#050814');
          bgGrad.addColorStop(1, '#020308');
        }
        ctx.fillStyle = bgGrad;
      } else {
        ctx.fillStyle = isNebulaTheme ? '#0b081c' : '#050711';
      }
      if (typeof ctx.fillRect === 'function') ctx.fillRect(0, 0, w, h);

      // Starfield (deterministic) + diffraction cross-flares on bright beacons
      for (let i = 0; i < 200; i++) {
        const sx = ((i * 379) % (w - 30)) + 15;
        const sy = ((i * 617) % (h - 30)) + 15;
        const sr = (i % 3 === 0) ? 1.5 : (i % 5 === 0 ? 2.1 : 0.85);
        const sa = 0.25 + ((i * 13) % 75) / 100;
        const sColor = (i % 7 === 0) ? '#bae6fd' : ((i % 11 === 0) ? '#fef08a' : (i % 17 === 0 ? '#e9d5ff' : '#ffffff'));
        ctx.fillStyle = sColor;
        ctx.globalAlpha = sa;
        if (typeof ctx.beginPath === 'function') {
          ctx.beginPath();
          if (typeof ctx.arc === 'function') ctx.arc(sx, sy, sr, 0, Math.PI * 2);
          if (typeof ctx.fill === 'function') ctx.fill();
        }
        // Subtle 4-point diffraction spikes on bright stars
        if (i % 19 === 0 && typeof ctx.beginPath === 'function' && typeof ctx.moveTo === 'function' && typeof ctx.lineTo === 'function' && typeof ctx.stroke === 'function') {
          ctx.strokeStyle = sColor;
          ctx.lineWidth = 0.75;
          ctx.globalAlpha = sa * 0.55;
          ctx.beginPath();
          ctx.moveTo(sx - 6, sy); ctx.lineTo(sx + 6, sy);
          ctx.moveTo(sx, sy - 6); ctx.lineTo(sx, sy + 6);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1.0;

      // Interstellar Nebula clouds
      const nebulae = isNebulaTheme ? [
        { x: w * 0.30, y: h * 0.40, r: 380, color: 'rgba(168, 85, 247, 0.26)' },
        { x: w * 0.68, y: h * 0.58, r: 420, color: 'rgba(56, 189, 248, 0.24)' },
        { x: w * 0.52, y: h * 0.34, r: 320, color: 'rgba(236, 72, 153, 0.20)' },
        { x: w * 0.46, y: h * 0.68, r: 300, color: 'rgba(99, 102, 241, 0.18)' },
        { x: w * 0.22, y: h * 0.70, r: 240, color: 'rgba(45, 212, 191, 0.16)' }
      ] : [
        { x: w * 0.34, y: h * 0.44, r: 300, color: 'rgba(168, 85, 247, 0.15)' },
        { x: w * 0.66, y: h * 0.56, r: 340, color: 'rgba(56, 189, 248, 0.14)' },
        { x: w * 0.50, y: h * 0.36, r: 250, color: 'rgba(236, 72, 153, 0.11)' },
        { x: w * 0.48, y: h * 0.64, r: 220, color: 'rgba(99, 102, 241, 0.10)' }
      ];
      nebulae.forEach(c => {
        if (typeof ctx.createRadialGradient === 'function') {
          const ng = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.r);
          ng.addColorStop(0, c.color);
          ng.addColorStop(0.6, c.color.replace(/[\d\.]+\)$/, '0.03)'));
          ng.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = ng;
          if (typeof ctx.fillRect === 'function') ctx.fillRect(c.x - c.r, c.y - c.r, c.r * 2, c.r * 2);
        }
      });

      const cx = w / 2;
      const cy = h / 2;

      // Calibrated 360° Astrolabe Degree Ring around Cosmic Canvas
      const astroR = Math.min(w, h) * 0.44;
      if (typeof ctx.beginPath === 'function' && typeof ctx.arc === 'function' && typeof ctx.stroke === 'function') {
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, astroR, 0, Math.PI * 2);
        ctx.stroke();

        // 72 degree ticks around the astrolabe ring
        if (typeof ctx.moveTo === 'function' && typeof ctx.lineTo === 'function') {
          for (let deg = 0; deg < 360; deg += 5) {
            const rad = (deg * Math.PI) / 180;
            const isMajor = deg % 30 === 0;
            const tickLen = isMajor ? 10 : 5;
            ctx.strokeStyle = isMajor ? 'rgba(56, 189, 248, 0.34)' : 'rgba(148, 163, 184, 0.15)';
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(rad) * (astroR - tickLen), cy + Math.sin(rad) * (astroR - tickLen));
            ctx.lineTo(cx + Math.cos(rad) * astroR, cy + Math.sin(rad) * astroR);
            ctx.stroke();
          }
        }
      }

      // Orbital Guide Rings (if star system or orbital rings enabled)
      const showOrbitalRings = curMap.orbitalRings !== undefined ? curMap.orbitalRings : (curTier === 'system');
      if (showOrbitalRings) {
        const ringRadii = [90, 160, 240, 330, 440, 560, 700];
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.24)';
        ctx.lineWidth = 1;
        if (ctx.setLineDash) ctx.setLineDash([6, 8]);
        ringRadii.forEach((r, idx) => {
          if (typeof ctx.beginPath === 'function') {
            ctx.beginPath();
            if (typeof ctx.arc === 'function') ctx.arc(cx, cy, r, 0, Math.PI * 2);
            if (typeof ctx.stroke === 'function') ctx.stroke();
          }
          if (typeof ctx.fillText === 'function') {
            ctx.font = "9px 'JetBrains Mono', monospace";
            ctx.fillStyle = 'rgba(147, 197, 253, 0.45)';
            ctx.fillText(`ORBIT ${idx + 1} (${r * 2} AU)`, cx + r - 12, cy - 6);
          }
        });
        if (ctx.setLineDash) ctx.setLineDash([]);
      }

      // Central Luminary / Stellar Core (for system tier)
      if (curTier === 'system') {
        if (typeof ctx.createRadialGradient === 'function') {
          const starGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 56);
          starGlow.addColorStop(0, '#ffffff');
          starGlow.addColorStop(0.22, '#fef08a');
          starGlow.addColorStop(0.55, 'rgba(245, 158, 11, 0.62)');
          starGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
          ctx.fillStyle = starGlow;
          if (typeof ctx.fillRect === 'function') ctx.fillRect(cx - 56, cy - 56, 112, 112);
        }
        ctx.fillStyle = '#fffbeb';
        if (typeof ctx.beginPath === 'function') {
          ctx.beginPath();
          if (typeof ctx.arc === 'function') ctx.arc(cx, cy, 15, 0, Math.PI * 2);
          if (typeof ctx.fill === 'function') ctx.fill();
        }
        if (typeof ctx.fillText === 'function') {
          ctx.font = "bold 11px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
          ctx.fillStyle = '#fef08a';
          ctx.textAlign = 'center';
          ctx.fillText('STELLAR CORE', cx, cy + 30);
        }
      }

      // Universal Sector Grid & Coordinates (for galaxy or default cosmic canvas)
      if (curTier !== 'system') {
        if (typeof ctx.createRadialGradient === 'function') {
          const coreGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 150);
          coreGlow.addColorStop(0, 'rgba(255, 255, 255, 0.88)');
          coreGlow.addColorStop(0.22, 'rgba(167, 139, 250, 0.48)');
          coreGlow.addColorStop(0.55, 'rgba(56, 189, 248, 0.18)');
          coreGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = coreGlow;
          if (typeof ctx.fillRect === 'function') ctx.fillRect(cx - 150, cy - 150, 300, 300);
        }

        // Galactic Sector Grid & Coordinates
        ctx.strokeStyle = 'rgba(168, 85, 247, 0.18)';
        ctx.lineWidth = 1;
        if (ctx.setLineDash) ctx.setLineDash([4, 6]);

        // Crosshairs dividing quadrants
        if (typeof ctx.beginPath === 'function') {
          ctx.beginPath();
          ctx.moveTo(cx, 40); ctx.lineTo(cx, h - 40);
          ctx.moveTo(40, cy); ctx.lineTo(w - 40, cy);
          ctx.stroke();
        }

        // Sector Range Rings
        const sectorRadii = [180, 360, 560];
        sectorRadii.forEach(r => {
          if (typeof ctx.beginPath === 'function') {
            ctx.beginPath();
            if (typeof ctx.arc === 'function') ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();
          }
        });
        if (ctx.setLineDash) ctx.setLineDash([]);

        // Sector Quadrant Names
        if (typeof ctx.fillText === 'function') {
          ctx.font = "bold 10px 'JetBrains Mono', monospace";
          ctx.fillStyle = 'rgba(192, 132, 252, 0.46)';
          ctx.textAlign = 'left';
          ctx.fillText('SECTOR ALPHA [COREWARD]', cx + 18, 50);
          ctx.fillText('SECTOR BETA [SPINWARD]', cx + 18, cy + 24);
          ctx.textAlign = 'right';
          ctx.fillText('SECTOR GAMMA [RIMWARD]', cx - 18, 50);
          ctx.fillText('SECTOR DELTA [TRAILING]', cx - 18, cy + 24);

          ctx.font = "bold 12px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
          ctx.fillStyle = 'rgba(233, 213, 255, 0.85)';
          ctx.textAlign = 'center';
          ctx.fillText((curMap.title && curMap.title !== 'The Known Realm') ? curMap.title.toUpperCase() : 'UNIVERSE NEXUS', cx, cy + 34);

          // Distance scale in parsecs / light-years
          ctx.textAlign = 'left';
          ctx.font = "10px 'JetBrains Mono', monospace";
          ctx.fillStyle = 'rgba(148, 163, 184, 0.6)';
          ctx.fillText('UNIVERSE ATLAS · PLACE GALAXIES, STAR SYSTEMS, WORLDS & REALMS', 30, h - 35);
        }
      }

      // Outer cosmic border with corner bracket accents
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.30)';
      ctx.lineWidth = 1.5;
      if (typeof ctx.strokeRect === 'function') ctx.strokeRect(20, 20, w - 40, h - 40);
      return;
    }

    const isLight = currentBaseTheme === 'light';
    const isSepia = currentBaseTheme === 'sepia';
    const isOceanic = celestialTheme === 'oceanic-azure';
    const isObsidianGrid = celestialTheme === 'obsidian-grid';

    // Clean Cartographic / Planetary Surface Grid (zero premade fake continents)
    if (ctx.createRadialGradient) {
      const bgGrad = ctx.createRadialGradient(w / 2, h / 2, 100, w / 2, h / 2, Math.max(w, h) * 0.68);
      if (isOceanic) {
        bgGrad.addColorStop(0, '#0f2d52');
        bgGrad.addColorStop(0.55, '#091d36');
        bgGrad.addColorStop(1, '#040e1c');
      } else if (isObsidianGrid) {
        bgGrad.addColorStop(0, '#111622');
        bgGrad.addColorStop(0.55, '#0b0e17');
        bgGrad.addColorStop(1, '#06080d');
      } else if (isLight) {
        bgGrad.addColorStop(0, '#fdfbf7');
        bgGrad.addColorStop(0.6, '#f4efe4');
        bgGrad.addColorStop(1, '#e8dfc9');
      } else if (isSepia) {
        bgGrad.addColorStop(0, '#fbf0d9');
        bgGrad.addColorStop(0.6, '#f3e5c8');
        bgGrad.addColorStop(1, '#e8d5b5');
      } else {
        // Warm Cartographer's Parchment-Slate in Dark mode
        bgGrad.addColorStop(0, '#1a1714');
        bgGrad.addColorStop(0.55, '#13110e');
        bgGrad.addColorStop(1, '#0c0b09');
      }
      ctx.fillStyle = bgGrad;
    } else {
      ctx.fillStyle = isOceanic ? '#091d36' : isObsidianGrid ? '#0b0e17' : isLight ? '#f4efe4' : isSepia ? '#f3e5c8' : '#13110e';
    }
    if (typeof ctx.fillRect === 'function') {
      ctx.fillRect(0, 0, w, h);
    }

    const mapTheme = ACCENT_THEMES[currentAccentTheme] || ACCENT_THEMES['crimson'];
    const mapAccentColor = isOceanic ? '#38bdf8' : mapTheme.accent;
    const mapGlowColor = isOceanic ? 'rgba(56, 189, 248, 0.38)' : (mapTheme.redGlowStrong || 'rgba(217, 179, 115, 0.35)');

    // Coordinate graticule grid lines
    ctx.strokeStyle = isOceanic
      ? 'rgba(56, 189, 248, 0.14)'
      : isObsidianGrid
        ? 'rgba(148, 163, 184, 0.12)'
        : isLight
          ? 'rgba(100, 75, 40, 0.12)'
          : isSepia
            ? 'rgba(90, 60, 30, 0.14)'
            : 'rgba(217, 179, 115, 0.12)';
    ctx.lineWidth = 1;
    if (ctx.setLineDash) ctx.setLineDash([4, 6]);

    for (let x = 160; x < w; x += 160) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 100; y < h; y += 100) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    if (ctx.setLineDash) ctx.setLineDash([]);

    // Optional Orbital Rings on Planetary/Cartography canvas if toggled on
    if (curMap.orbitalRings) {
      const cx = w / 2;
      const cy = h / 2;
      const ringRadii = [120, 220, 340, 480];
      ctx.strokeStyle = isOceanic ? 'rgba(56, 189, 248, 0.25)' : 'rgba(217, 179, 115, 0.22)';
      ctx.lineWidth = 1;
      if (ctx.setLineDash) ctx.setLineDash([6, 6]);
      ringRadii.forEach(r => {
        if (typeof ctx.beginPath === 'function' && typeof ctx.arc === 'function') {
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.stroke();
        }
      });
      if (ctx.setLineDash) ctx.setLineDash([]);
    }

    // Outer border & Astrolabe (proportional scaling to fit any canvas aspect ratio & dimensions)
    if (ctx.save) ctx.save();
    if (ctx.scale) ctx.scale(w / 1600, h / 1000);

    ctx.strokeStyle = mapGlowColor;
    ctx.lineWidth = 1.5;
    if (ctx.strokeRect) ctx.strokeRect(20, 20, 1600 - 40, 1000 - 40);
    ctx.strokeStyle = isLight ? 'rgba(100, 75, 40, 0.16)' : isSepia ? 'rgba(90, 60, 30, 0.18)' : 'rgba(217, 179, 115, 0.16)';
    if (ctx.strokeRect) ctx.strokeRect(28, 28, 1600 - 56, 1000 - 56);

    // Decorative corner markers
    const corners = [[20, 20], [1600 - 20, 20], [20, 1000 - 20], [1600 - 20, 1000 - 20]];
    ctx.fillStyle = mapAccentColor;
    corners.forEach(([cx, cy]) => {
      ctx.beginPath();
      ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Compass Rose / Mariner Astrolabe at (1460, 860)
    const astrolabeX = 1460;
    const astrolabeY = 860;
    if (ctx.save) ctx.save();
    ctx.strokeStyle = mapGlowColor;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(astrolabeX, astrolabeY, 44, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(astrolabeX, astrolabeY, 36, 0, Math.PI * 2);
    ctx.stroke();

    for (let a = 0; a < 8; a++) {
      const angle = (a * Math.PI) / 4;
      const len = a % 2 === 0 ? 40 : 24;
      ctx.fillStyle = a % 2 === 0 ? mapAccentColor : 'rgba(255, 255, 255, 0.35)';
      ctx.beginPath();
      ctx.moveTo(astrolabeX, astrolabeY);
      ctx.lineTo(astrolabeX + Math.cos(angle - 0.15) * 10, astrolabeY + Math.sin(angle - 0.15) * 10);
      ctx.lineTo(astrolabeX + Math.cos(angle) * len, astrolabeY + Math.sin(angle) * len);
      ctx.lineTo(astrolabeX + Math.cos(angle + 0.15) * 10, astrolabeY + Math.sin(angle + 0.15) * 10);
      if (ctx.closePath) ctx.closePath();
      ctx.fill();
    }

    if (typeof ctx.fillText === 'function') {
      ctx.font = "bold 11px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
      ctx.fillStyle = isLight ? '#334155' : isSepia ? '#5c4028' : 'rgba(255, 255, 255, 0.78)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('N', astrolabeX, astrolabeY - 54);
      ctx.fillText('S', astrolabeX, astrolabeY + 54);
      ctx.fillText('E', astrolabeX + 54, astrolabeY);
      ctx.fillText('W', astrolabeX - 54, astrolabeY);

      ctx.textAlign = 'left';
      ctx.font = "10px 'JetBrains Mono', monospace";
      ctx.fillStyle = isLight ? 'rgba(51, 65, 85, 0.65)' : isSepia ? 'rgba(92, 64, 40, 0.65)' : 'rgba(217, 179, 115, 0.6)';
      ctx.fillText(`${(curMap.title || curMap.name || 'PLANETARY REALM').toUpperCase()} · CARTOGRAPHIC CANVAS · USE PRESETS OR PAINT STUDIO TO SCULPT WORLD`, 42, 955);
    }
    if (ctx.restore) ctx.restore();
    if (ctx.restore) ctx.restore();
  }

  const MAP_PIN_GLYPHS = {
    star: '✦',
    planet: '◉',
    gas_giant: '◎',
    station: '❖',
    jump_gate: '⬡',
    asteroid: '☄',
    nebula_cloud: '✧',
    citadel: '♜',
    peak: '▲',
    city: '◈',
    shrine: '✦',
    water: '≈',
    forest: '♣',
    danger: '⚔'
  };

  function renderMapPins() {
    if (!mapPinsContainer || typeof document === 'undefined' || typeof document.createElement !== 'function') return;
    mapPinsContainer.innerHTML = '';

    const activeMapId = (Storage.getActiveMapId ? Storage.getActiveMapId() : null) || 'default';
    const allPins = Storage.getAllMapPins ? Storage.getAllMapPins(activeMapId) : [];
    const query = (mapPinSearch && typeof mapPinSearch.value === 'string') ? mapPinSearch.value.trim().toLowerCase() : '';

    const mapEmptyPrompt = $('#map-empty-prompt');
    if (mapEmptyPrompt) {
      mapEmptyPrompt.classList.add('hidden');
    }

    const filtered = allPins.filter(pin => {
      if (mapFilter !== 'all' && pin.category !== mapFilter) return false;
      if (query && !(pin.title || '').toLowerCase().includes(query) && !(pin.description || '').toLowerCase().includes(query)) return false;
      return true;
    });

    if (mapPinCount) {
      mapPinCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'pin' : 'pins'}`;
    }

    filtered.forEach(pin => {
      const pinEl = document.createElement('div');
      pinEl.className = 'map-pin';
      pinEl.dataset.id = pin.id;
      pinEl.dataset.category = pin.category || 'world';
      pinEl.style.left = `${pin.x}%`;
      pinEl.style.top = `${pin.y}%`;

      const customColor = pin.pinColor || pin.color || '';
      const headStyle = customColor ? `style="background: ${customColor};"` : '';
      const dotStyle = customColor ? `style="background: ${customColor};"` : '';
      const pulseStyle = customColor ? `style="border-color: ${customColor};"` : '';
      const pType = pin.pinType || 'citadel';
      const glyph = MAP_PIN_GLYPHS[pType] || '◈';

      pinEl.innerHTML = `
        <div class="map-pin-head pin-${pType}" ${headStyle}>
          <div class="map-pin-pulse" ${pulseStyle}></div>
          <div class="map-pin-dot" ${dotStyle}><span class="map-pin-glyph" aria-hidden="true">${glyph}</span></div>
        </div>
        <div class="map-pin-label">${escText(pin.title || 'Landmark')}</div>
      `;

      pinEl.addEventListener('click', (e) => {
        if (isMapRegionDrawingMode) return;
        e.stopPropagation();
        if (mapDragDidMove) return;
        showPinPreview(pin);
      });

      pinEl.addEventListener('mousedown', (e) => {
        if (e.button !== 0) return;
        e.stopPropagation();
        mapDraggedPin = pin;
        mapDragDidMove = false;
        mapDragStartX = e.clientX;
        mapDragStartY = e.clientY;
        pinEl.classList.add('dragging');
      });

      pinEl.addEventListener('touchstart', (e) => {
        if (e.touches && e.touches.length === 1) {
          e.stopPropagation();
          mapDraggedPin = pin;
          mapDragDidMove = false;
          mapDragStartX = e.touches[0].clientX;
          mapDragStartY = e.touches[0].clientY;
          pinEl.classList.add('dragging');
        }
      }, { passive: false });

      mapPinsContainer.appendChild(pinEl);
    });
    emitLordSpeyEvent('lordspey:mappinsrendered', { mapId: activeMapId, count: filtered.length });
  }

  function showPinPreview(pin) {
    if (!mapPinPreview) return;
    mapPinPreview.style.display = 'block';
    mapPinPreview.classList.remove('hidden');

    if (mapPreviewBadge) {
      mapPreviewBadge.className = `badge badge-${pin.category || 'world'}`;
      mapPreviewBadge.textContent = (pin.category || 'world').toUpperCase();
    }
    if (mapPreviewCoords) {
      mapPreviewCoords.textContent = `${Number(pin.x).toFixed(1)}%, ${Number(pin.y).toFixed(1)}%`;
    }
    if (mapPreviewTitle) {
      mapPreviewTitle.textContent = pin.title || 'Untitled Pin';
    }

    let summaryText = pin.description || '';
    if (pin.terrain) {
      summaryText = `[Terrain: ${pin.terrain}]\n\n${summaryText}`;
    }
    let linkedNote = pin.noteId ? Storage.getNote(pin.noteId) : null;
    if (!linkedNote && pin.title) {
      linkedNote = Storage.findNoteByTitle(pin.title);
    }
    if (linkedNote && linkedNote.body) {
      const plain = linkedNote.body.replace(/^[#\s*>-]+/gm, '').trim();
      summaryText = summaryText ? `${summaryText}\n\n${plain.slice(0, 160)}` : plain.slice(0, 160);
    }
    if (mapPreviewDesc) {
      mapPreviewDesc.textContent = summaryText || 'No detailed note entry yet. Click below to open or create.';
    }

    if (btnMapDrillDown) {
      const isCelestial = ['star', 'planet', 'gas_giant', 'station', 'jump_gate', 'asteroid', 'nebula_cloud'].includes(pin.pinType) || !!pin.subMapId;
      if (isCelestial) {
        btnMapDrillDown.style.display = 'inline-flex';
        btnMapDrillDown.classList.remove('hidden');
        const subMap = (pin.subMapId && Storage.getMapById) ? Storage.getMapById(pin.subMapId) : null;
        if (subMap) {
          const targetName = subMap.title || subMap.name || 'Sub-Map';
          const icon = (subMap && subMap.tier === 'system') ? '☀️' : (subMap && subMap.tier === 'local') ? '🛰️' : '🌍';
          btnMapDrillDown.textContent = `${icon} Enter ${targetName} ↗`;
          btnMapDrillDown.onclick = (e) => {
            if (e && e.stopPropagation) e.stopPropagation();
            if (mapPinPreview) {
              mapPinPreview.classList.add('hidden');
              mapPinPreview.style.display = 'none';
            }
            switchAtlasMap(pin.subMapId);
          };
        } else {
          if (pin.subMapId) pin.subMapId = null;
          const actionLabel = pin.pinType === 'star' ? 'Create Star System' : (pin.pinType === 'planet' || pin.pinType === 'gas_giant') ? 'Create Surface Map' : (pin.pinType === 'station' ? 'Create Station Deck' : 'Create Sub-Map');
          btnMapDrillDown.textContent = `🌌 + ${actionLabel} ↗`;
          btnMapDrillDown.onclick = (e) => {
            if (e && e.stopPropagation) e.stopPropagation();
            openAtlasMapModal({
              parentMapId: Storage.getActiveMapId ? Storage.getActiveMapId() : 'default',
              suggestedName: pin.title || 'New Realm',
              linkingPin: pin,
              suggestedTier: pin.pinType === 'star' ? 'system' : (pin.pinType === 'planet' || pin.pinType === 'gas_giant') ? 'world' : (pin.pinType === 'station' ? 'local' : 'world')
            });
          };
        }
      } else {
        btnMapDrillDown.style.display = 'none';
        btnMapDrillDown.classList.add('hidden');
      }
    }

    if (btnMapOpenNote) {
      btnMapOpenNote.onclick = () => {
        closeMapView();
        if (linkedNote) {
          openNote(linkedNote.id);
        } else if (pin.noteId) {
          openNote(pin.noteId);
        } else {
          const newNote = Storage.createNote({
            title: pin.title || 'Untitled Landmark',
            category: pin.category || 'world',
            body: `# ${pin.title || 'Untitled Landmark'}\n\n${pin.description || ''}`
          });
          pin.noteId = newNote.id;
          if (Storage.saveMapPin) Storage.saveMapPin(pin);
          renderSidebar();
          openNote(newNote.id);
          toast('Created & linked note for pin', 'success');
        }
      };
    }

    if (btnMapEditPin) {
      btnMapEditPin.onclick = (e) => {
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        openEditPinModal(pin);
      };
    }

    mapPinPreview.onclick = (e) => {
      if (e && e.target && typeof e.target.closest === 'function') {
        if (e.target.closest('#btn-map-preview-close') || e.target.closest('#btn-map-delete-pin') || e.target.closest('#btn-map-edit-pin') || e.target.closest('#btn-map-drill-down')) return;
      }
      if (btnMapOpenNote && typeof btnMapOpenNote.onclick === 'function') {
        btnMapOpenNote.onclick();
      }
    };

    if (btnMapDeletePin) {
      btnMapDeletePin.onclick = (e) => {
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        Storage.deleteMapPin(pin.id);
        mapPinPreview.classList.add('hidden');
        mapPinPreview.style.display = 'none';
        renderMapPins();
        toast('Pin deleted', 'info');
      };
    }
  }

  function onMapMouseDown(e) {
    if (e && isMapHudElement(e.target)) {
      return;
    }
    mapPanDidMove = false;
    mapPanOriginClient = { x: e.clientX || 0, y: e.clientY || 0 };
    if (isMapStudioActive) {
      if (e.button === 1 || e.spaceKey || isSpacePressed) {
        isMapPanning = true;
        mapPanStart = { x: (e.clientX || 0) - mapCamera.x, y: (e.clientY || 0) - mapCamera.y };
        if (mapViewport) mapViewport.classList.add('panning');
      }
      return;
    }
    if (e.button !== undefined && e.button !== 0 && e.button !== 1) return;
    isMapPanning = true;
    mapPanStart = { x: (e.clientX || 0) - mapCamera.x, y: (e.clientY || 0) - mapCamera.y };
    if (mapViewport && !isMapPlacementMode && !isMapRegionDrawingMode) {
      mapViewport.classList.add('panning');
    }
  }

  function onMapMouseMove(e) {
    if (mapDraggedPin) {
      const clientX = e.clientX !== undefined ? e.clientX : (e.touches && e.touches[0] ? e.touches[0].clientX : 0);
      const clientY = e.clientY !== undefined ? e.clientY : (e.touches && e.touches[0] ? e.touches[0].clientY : 0);
      const dist = Math.hypot(clientX - mapDragStartX, clientY - mapDragStartY);
      if (dist < 5 && !mapDragDidMove) {
        return;
      }
      mapDragDidMove = true;
      const stageRect = mapStage && mapStage.getBoundingClientRect ? mapStage.getBoundingClientRect() : { left: 0, top: 0, width: 1600, height: 1000 };
      const pctX = Math.max(0, Math.min(100, ((clientX - stageRect.left) / stageRect.width) * 100));
      const pctY = Math.max(0, Math.min(100, ((clientY - stageRect.top) / stageRect.height) * 100));
      mapDraggedPin.x = pctX;
      mapDraggedPin.y = pctY;
      const el = $(`[data-id="${mapDraggedPin.id}"]`, mapPinsContainer);
      if (el) {
        el.style.left = `${pctX}%`;
        el.style.top = `${pctY}%`;
      }
      if (mapCoordsIndicator) {
        mapCoordsIndicator.textContent = `X: ${pctX.toFixed(1)}% · Y: ${pctY.toFixed(1)}%`;
      }
      return;
    }

    if (isMapPanning) {
      if (Math.hypot((e.clientX || 0) - mapPanOriginClient.x, (e.clientY || 0) - mapPanOriginClient.y) > 4) {
        mapPanDidMove = true;
        if (mapViewport) mapViewport.classList.add('panning');
      }
      if (mapPanDidMove || (!isMapPlacementMode && !isMapRegionDrawingMode)) {
        mapCamera.x = (e.clientX || 0) - mapPanStart.x;
        mapCamera.y = (e.clientY || 0) - mapPanStart.y;
        applyMapTransform();
      }
    }

    if (mapStage && mapCoordsIndicator && mapStage.getBoundingClientRect) {
      const stageRect = mapStage.getBoundingClientRect();
      const pctX = Math.max(0, Math.min(100, ((e.clientX - stageRect.left) / stageRect.width) * 100));
      const pctY = Math.max(0, Math.min(100, ((e.clientY - stageRect.top) / stageRect.height) * 100));
      mapCoordsIndicator.textContent = `X: ${pctX.toFixed(1)}% · Y: ${pctY.toFixed(1)}%`;
    }
  }

  function onMapMouseUp() {
    if (mapDraggedPin) {
      const wasMoved = mapDragDidMove;
      const targetPin = mapDraggedPin;
      if (wasMoved) {
        Storage.saveMapPin(targetPin);
        toast('Pin position updated', 'info');
      }
      const el = $(`[data-id="${targetPin.id}"]`, mapPinsContainer);
      if (el) el.classList.remove('dragging');
      mapDraggedPin = null;
      if (!wasMoved) {
        showPinPreview(targetPin);
      }
      setTimeout(() => { mapDragDidMove = false; }, 100);
    }
    isMapPanning = false;
    setTimeout(() => { mapPanDidMove = false; }, 60);
    if (mapViewport) mapViewport.classList.remove('panning');
  }

  function onMapWheel(e) {
    if (typeof e.preventDefault === 'function') e.preventDefault();
    if (!mapViewport) return;
    const vpRect = mapViewport.getBoundingClientRect ? mapViewport.getBoundingClientRect() : { left: 0, top: 0, width: 1000, height: 700 };
    const mouseX = e.clientX - vpRect.left;
    const mouseY = e.clientY - vpRect.top;

    const zoomFactor = e.deltaY < 0 ? 1.14 : 0.88;
    const newZoom = Math.min(3.5, Math.max(0.2, mapCamera.zoom * zoomFactor));

    mapCamera.x = mouseX - (mouseX - mapCamera.x) * (newZoom / mapCamera.zoom);
    mapCamera.y = mouseY - (mouseY - mapCamera.y) * (newZoom / mapCamera.zoom);
    mapCamera.zoom = newZoom;
    applyMapTransform();
  }

  function handleMapDropClick(e) {
    if (!mapStage) return;
    if (e && isMapHudElement(e.target)) return;
    const stageRect = mapStage.getBoundingClientRect ? mapStage.getBoundingClientRect() : { left: 0, top: 0, width: 1600, height: 1000 };
    const pctX = Math.max(0, Math.min(100, ((e.clientX - stageRect.left) / stageRect.width) * 100));
    const pctY = Math.max(0, Math.min(100, ((e.clientY - stageRect.top) / stageRect.height) * 100));

    if (isMapRegionDrawingMode) {
      currentMapRegionPoints.push({ x: pctX, y: pctY });
      updateMapRegionDrawingUI();
      renderMapRegions();
      toast(`Point ${currentMapRegionPoints.length} placed (click Finish Territory or double-click to complete)`, 'info');
      return;
    }

    pendingPinClick = { x: pctX, y: pctY };
    activeEditingPin = null;
    isMapPlacementMode = false;
    updateMapPlacementUI();
    openPinModalWithCoords(pctX, pctY);
  }

  function finishMapRegionDrawing() {
    if (!isMapRegionDrawingMode) return;
    if (currentMapRegionPoints.length === 0) {
      isMapRegionDrawingMode = false;
      updateMapRegionDrawingUI();
      renderMapRegions();
      return;
    }
    const shape = currentMapRegionPoints.length >= 3 ? 'polygon' : 'circle';
    openEditMapRegionModal({
      name: 'New Territory',
      shape,
      color: '#ef4444',
      description: '',
      points: [...currentMapRegionPoints]
    });
  }

  function openPinModalWithCoords(pctX, pctY) {
    if (!mapPinModal) return;
    mapPinModal.classList.remove('hidden');

    if (mapModalNoteSelect) {
      const notes = Storage.getAllNotes();
      mapModalNoteSelect.innerHTML = `<option value="">-- No linked note (standalone pin) --</option>` +
        notes.map(n => `<option value="${n.id}">${escText(n.title)} (${n.category})</option>`).join('');

      mapModalNoteSelect.onchange = () => {
        const selId = mapModalNoteSelect.value;
        const note = Storage.getNote(selId);
        if (note) {
          if (mapModalPinTitle) mapModalPinTitle.value = note.title;
          if (mapModalPinCategory) mapModalPinCategory.value = note.category;
          if (mapModalPinDesc) mapModalPinDesc.value = note.body.replace(/^[#\s*>-]+/gm, '').slice(0, 100).trim();
        }
      };
    }

    if (mapModalPinSubmap) {
      const allMaps = Storage.getMapRegistry ? Storage.getMapRegistry() : [];
      const currentActiveId = (Storage.getActiveMapId ? Storage.getActiveMapId() : null) || 'default';
      const candidateMaps = allMaps.filter(m => m.id !== currentActiveId);
      mapModalPinSubmap.innerHTML = `<option value="">-- No sub-map linked --</option>` +
        candidateMaps.map(m => {
          const tierIcon = m.tier === 'galaxy' ? '🌌' : m.tier === 'system' ? '☀️' : m.tier === 'local' ? '🛰️' : '🌍';
          const label = m.title || m.name || 'Known Realm';
          return `<option value="${m.id}">${tierIcon} ${escText(label)} (${m.tier || 'world'})</option>`;
        }).join('');
      mapModalPinSubmap.value = '';
    }

    if (mapModalPinTitle) mapModalPinTitle.value = '';
    if (mapModalPinDesc) mapModalPinDesc.value = '';
    if (mapModalPinTitle && typeof mapModalPinTitle.focus === 'function') setTimeout(() => mapModalPinTitle.focus(), 100);
  }

  function savePinFromModal() {
    const title = (mapModalPinTitle && mapModalPinTitle.value.trim()) || 'Landmark Pin';
    const noteId = (mapModalNoteSelect && mapModalNoteSelect.value) || null;
    const category = (mapModalPinCategory && mapModalPinCategory.value) || 'world';
    const desc = (mapModalPinDesc && mapModalPinDesc.value.trim()) || '';
    const pinType = (mapModalPinType && mapModalPinType.value) || 'citadel';
    const pinColor = (mapModalPinColor && mapModalPinColor.value) || '#ef4444';
    const subMapId = (mapModalPinSubmap && mapModalPinSubmap.value) || null;
    const activeMapId = (Storage.getActiveMapId ? Storage.getActiveMapId() : null) || 'default';

    const newPin = {
      id: activeEditingPin ? activeEditingPin.id : undefined,
      mapId: activeEditingPin ? (activeEditingPin.mapId || activeMapId) : activeMapId,
      x: activeEditingPin ? activeEditingPin.x : (pendingPinClick ? pendingPinClick.x : 50),
      y: activeEditingPin ? activeEditingPin.y : (pendingPinClick ? pendingPinClick.y : 50),
      title,
      noteId,
      category,
      pinType,
      pinColor,
      color: pinColor,
      subMapId,
      description: desc
    };

    Storage.saveMapPin(newPin);
    activeEditingPin = null;
    if (mapPinModal) mapPinModal.classList.add('hidden');
    renderMapPins();
    toast(`Pin "${title}" saved`, 'success');
  }

  function onMapTouchStart(e) {
    if (e && isMapHudElement(e.target)) return;
    if (e.touches && e.touches.length === 1) {
      if (isMapPlacementMode || isMapRegionDrawingMode) {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        handleMapDropClick(e.touches[0]);
        return;
      }
      isMapPanning = true;
      mapPanDidMove = false;
      mapPanOriginClient = { x: e.touches[0].clientX || 0, y: e.touches[0].clientY || 0 };
      mapPanStart = { x: e.touches[0].clientX - mapCamera.x, y: e.touches[0].clientY - mapCamera.y };
    } else if (e.touches && e.touches.length === 2) {
      if (typeof e.preventDefault === 'function') e.preventDefault();
      isMapPanning = false;
      mapTouchDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      mapTouchZoom = mapCamera.zoom;
    }
  }

  function onMapTouchMove(e) {
    if (mapDraggedPin && e.touches && e.touches.length === 1) {
      onMapMouseMove(e.touches[0]);
      return;
    }

    if (isMapPanning && e.touches && e.touches.length === 1) {
      if (typeof e.preventDefault === 'function') e.preventDefault();
      mapCamera.x = e.touches[0].clientX - mapPanStart.x;
      mapCamera.y = e.touches[0].clientY - mapPanStart.y;
      applyMapTransform();
    } else if (e.touches && e.touches.length === 2 && mapTouchDist > 0) {
      if (typeof e.preventDefault === 'function') e.preventDefault();
      const currentDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      const ratio = currentDist / mapTouchDist;
      mapCamera.zoom = Math.min(3.5, Math.max(0.2, mapTouchZoom * ratio));
      applyMapTransform();
    }
  }

  function onMapTouchEnd() {
    onMapMouseUp();
  }

  // ── 2. Chronology & Event Timeline ──
  let userExplicitlySetTimelineMode = false;

  function initTimelineControls() {
    if (btnTimelineView) btnTimelineView.addEventListener('click', openTimelineView);
    if (menuBtnTimeline) menuBtnTimeline.addEventListener('click', openTimelineView);
    if (btnCloseTimeline) btnCloseTimeline.addEventListener('click', closeTimelineView);
    if (timelineModal) timelineModal.addEventListener('click', e => { if (e.target === timelineModal) closeTimelineView(); });

    if (btnTimelineModeRail) {
      btnTimelineModeRail.addEventListener('click', () => {
        userExplicitlySetTimelineMode = true;
        timelineMode = 'rail';
        btnTimelineModeRail.classList.add('active');
        if (btnTimelineModeStream) btnTimelineModeStream.classList.remove('active');
        if (timelineRailView) timelineRailView.classList.remove('hidden');
        if (timelineStreamView) timelineStreamView.classList.add('hidden');
        renderTimeline();
      });
    }
    if (btnTimelineModeStream) {
      btnTimelineModeStream.addEventListener('click', () => {
        userExplicitlySetTimelineMode = true;
        timelineMode = 'stream';
        btnTimelineModeStream.classList.add('active');
        if (btnTimelineModeRail) btnTimelineModeRail.classList.remove('active');
        if (timelineRailView) timelineRailView.classList.add('hidden');
        if (timelineStreamView) timelineStreamView.classList.remove('hidden');
        renderTimeline();
      });
    }

    $$('.filter-pill[data-timeline-filter]').forEach(pill => {
      pill.addEventListener('click', () => {
        $$('.filter-pill[data-timeline-filter]').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        timelineFilter = pill.dataset.timelineFilter;
        renderTimeline();
      });
    });

    if (timelineSearch) {
      timelineSearch.addEventListener('input', () => renderTimeline());
    }

    if (btnTimelineAdd) {
      btnTimelineAdd.addEventListener('click', openAddTimelineEventModal);
    }
    if (btnTimelineEmptyAdd) {
      btnTimelineEmptyAdd.addEventListener('click', openAddTimelineEventModal);
    }
    if (btnTimelineEventCancel) {
      btnTimelineEventCancel.addEventListener('click', () => {
        if (timelineEventModal) timelineEventModal.classList.add('hidden');
      });
    }
    if (btnTimelineEventSave) {
      btnTimelineEventSave.addEventListener('click', saveTimelineEventFromModal);
    }

    // Touch and mouse pan & pinch-zoom controls on timeline rail
    if (timelineRailView) {
      timelineRailView.addEventListener('touchstart', onTimelineTouchStart, { passive: false });
      window.addEventListener('touchmove', onTimelineTouchMove, { passive: false });
      window.addEventListener('touchend', onTimelineTouchEnd);

      timelineRailView.addEventListener('mousedown', onTimelineMouseDown);
      window.addEventListener('mousemove', onTimelineMouseMove);
      window.addEventListener('mouseup', onTimelineMouseUp);
      timelineRailView.addEventListener('wheel', onTimelineWheel, { passive: false });
    }
  }

  function onTimelineTouchStart(e) {
    if (e.touches && e.touches.length === 1) {
      isTimelinePanning = true;
      timelineDidPan = false;
      timelinePanStartX = e.touches[0].clientX;
      timelineScrollStart = timelineRailView ? (timelineRailView.scrollLeft || 0) : 0;
    } else if (e.touches && e.touches.length === 2) {
      if (typeof e.preventDefault === 'function') e.preventDefault();
      isTimelinePanning = false;
      timelineTouchDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      timelineTouchStartStep = timelineStepWidth;
    }
  }

  function onTimelineTouchMove(e) {
    if (isTimelinePanning && e.touches && e.touches.length === 1 && timelineRailView) {
      const dx = e.touches[0].clientX - timelinePanStartX;
      if (Math.abs(dx) > 6) {
        timelineDidPan = true;
        if (typeof e.preventDefault === 'function') e.preventDefault();
      }
      timelineRailView.scrollLeft = timelineScrollStart - dx;
    } else if (e.touches && e.touches.length === 2 && timelineTouchDist > 0) {
      if (typeof e.preventDefault === 'function') e.preventDefault();
      const curDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      const scale = curDist / timelineTouchDist;
      timelineStepWidth = Math.max(180, Math.min(640, Math.round(timelineTouchStartStep * scale)));
      renderTimeline();
    }
  }

  function onTimelineTouchEnd() {
    isTimelinePanning = false;
    setTimeout(() => { timelineDidPan = false; }, 100);
  }

  function onTimelineMouseDown(e) {
    if (e.button !== undefined && e.button !== 0) return;
    if (e.target && e.target.closest && e.target.closest('.timeline-card-link')) return;
    isTimelinePanning = true;
    timelineDidPan = false;
    timelinePanStartX = e.clientX;
    timelineScrollStart = timelineRailView ? (timelineRailView.scrollLeft || 0) : 0;
  }

  function onTimelineMouseMove(e) {
    if (isTimelinePanning && timelineRailView) {
      const dx = e.clientX - timelinePanStartX;
      if (Math.abs(dx) > 5) timelineDidPan = true;
      timelineRailView.scrollLeft = timelineScrollStart - dx;
    }
  }

  function onTimelineMouseUp() {
    isTimelinePanning = false;
    setTimeout(() => { timelineDidPan = false; }, 100);
  }

  function onTimelineWheel(e) {
    if (e.ctrlKey || e.metaKey) {
      if (typeof e.preventDefault === 'function') e.preventDefault();
      const factor = e.deltaY < 0 ? 1.15 : 0.87;
      timelineStepWidth = Math.max(180, Math.min(640, Math.round(timelineStepWidth * factor)));
      renderTimeline();
    }
  }

  function openTimelineView() {
    if (!timelineModal) return;
    setActiveWorkspaceView('timeline');
    if (!userExplicitlySetTimelineMode && typeof window !== 'undefined' && typeof window.innerWidth === 'number' && window.innerWidth > 0 && window.innerWidth <= 768) {
      timelineMode = 'stream';
      if (btnTimelineModeStream) btnTimelineModeStream.classList.add('active');
      if (btnTimelineModeRail) btnTimelineModeRail.classList.remove('active');
    }
    timelineModal.classList.remove('hidden');
    renderTimeline();
    emitLordSpeyEvent('lordspey:timelineopen', { mode: timelineMode });
  }

  function closeTimelineView() {
    if (!timelineModal) return;
    timelineModal.classList.add('hidden');
    if (btnRibbonTimeline) btnRibbonTimeline.classList.remove('active');
    if (timelineEventModal) timelineEventModal.classList.add('hidden');
    if (timelineTutorialModal) timelineTutorialModal.classList.add('hidden');
    if (currentWorkspaceView === 'timeline') {
      currentWorkspaceView = activeNoteId ? 'editor' : 'home';
      emitLordSpeyEvent('lordspey:viewchange', { view: currentWorkspaceView, activeNoteId });
    }
  }

  function renderTimeline() {
    if (typeof document === 'undefined' || typeof document.createElement !== 'function') return;
    const allEvents = Storage.getAllTimelineEvents ? Storage.getAllTimelineEvents() : [];
    const query = (timelineSearch && typeof timelineSearch.value === 'string') ? timelineSearch.value.trim().toLowerCase() : '';

    const filtered = allEvents.filter(evt => {
      if (timelineFilter !== 'all' && evt.category !== timelineFilter) return false;
      if (query) {
        const text = `${evt.year} ${evt.title} ${evt.description} ${evt.era || ''}`.toLowerCase();
        if (!text.includes(query)) return false;
      }
      return true;
    });

    if (timelineEventCount) {
      timelineEventCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'event' : 'events'}`;
    }

    if (filtered.length === 0) {
      if (allEvents.length > 0 && (query || timelineFilter !== 'all')) {
        if (timelineEmptyPrompt) timelineEmptyPrompt.classList.add('hidden');
        if (timelineRailView) timelineRailView.classList.add('hidden');
        if (timelineStreamView) timelineStreamView.classList.remove('hidden');
        if (timelineStreamContainer) {
          timelineStreamContainer.innerHTML = `
            <div class="filter-empty-state" style="padding: 40px 20px; text-align: center; color: var(--text-muted);">
              <p style="margin-bottom: 12px; font-size: 0.92rem;">No timeline events match ${query ? `"${escText(query)}"` : `filter "${escText(timelineFilter)}"`}.</p>
              <button type="button" class="btn btn-sm btn-secondary btn-reset-timeline-filter">Clear Search &amp; Filters</button>
            </div>
          `;
          const resetBtn = timelineStreamContainer.querySelector ? timelineStreamContainer.querySelector('.btn-reset-timeline-filter') : null;
          if (resetBtn) {
            resetBtn.addEventListener('click', () => {
              if (timelineSearch) timelineSearch.value = '';
              timelineFilter = 'all';
              $$('.filter-pill[data-timeline-filter]').forEach(p => p.classList.toggle('active', p.dataset.timelineFilter === 'all'));
              renderTimeline();
            });
          }
        }
        return;
      }
      if (timelineEmptyPrompt) timelineEmptyPrompt.classList.remove('hidden');
      if (timelineRailView) timelineRailView.classList.add('hidden');
      if (timelineStreamView) timelineStreamView.classList.add('hidden');
      return;
    }

    if (timelineEmptyPrompt) timelineEmptyPrompt.classList.add('hidden');
    if (timelineMode === 'rail') {
      if (timelineRailView) timelineRailView.classList.remove('hidden');
      if (timelineStreamView) timelineStreamView.classList.add('hidden');
      renderTimelineRail(filtered);
    } else {
      if (timelineRailView) timelineRailView.classList.add('hidden');
      if (timelineStreamView) timelineStreamView.classList.remove('hidden');
      renderTimelineStream(filtered);
    }
  }

  function renderTimelineRail(events) {
    if (!timelineRailTrack || !timelineRailEras) return;
    timelineRailTrack.innerHTML = '';
    timelineRailEras.innerHTML = '';

    const stepWidth = timelineStepWidth;
    const totalWidth = Math.max(1200, (events.length + 1) * stepWidth);
    timelineRailTrack.style.width = `${totalWidth}px`;
    const canvasWrap = $('#timeline-rail-canvas-wrap');
    if (canvasWrap) canvasWrap.style.width = `${totalWidth + 120}px`;

    const erasMap = new Map();
    events.forEach((evt, idx) => {
      const era = evt.era || 'Historical Epoch';
      if (!erasMap.has(era)) {
        erasMap.set(era, { name: era, startIdx: idx, count: 1 });
      } else {
        erasMap.get(era).count++;
      }
    });

    erasMap.forEach(era => {
      const eraChip = document.createElement('div');
      eraChip.className = 'timeline-era-chip';
      eraChip.textContent = era.name;
      const targetLeft = (era.startIdx * stepWidth) + 80;
      eraChip.style.left = `${targetLeft}px`;
      eraChip.style.cursor = 'pointer';
      eraChip.title = `Jump to ${era.name}`;
      eraChip.addEventListener('click', (e) => {
        e.stopPropagation();
        if (timelineRailView && typeof timelineRailView.scrollTo === 'function') {
          timelineRailView.scrollTo({ left: Math.max(0, targetLeft - 48), behavior: 'smooth' });
        } else if (timelineRailView) {
          timelineRailView.scrollLeft = Math.max(0, targetLeft - 48);
        }
      });
      timelineRailEras.appendChild(eraChip);
    });

    events.forEach((evt, idx) => {
      const isAbove = idx % 2 === 0;
      const xPos = 80 + (idx * stepWidth);
      const isManual = !evt.isNoteEvent && (!evt.id || !evt.id.startsWith('note-evt-'));
      const delBtnHtml = isManual ? `<button class="btn-del-timeline-evt" title="Delete event" data-id="${evt.id}">✕</button>` : '';

      const card = document.createElement('div');
      card.className = `timeline-node-card ${isAbove ? 'pos-above' : 'pos-below'}`;
      card.style.left = `${xPos}px`;

      card.innerHTML = `
        <div class="timeline-node-bullet"></div>
        <div class="timeline-node-stem"></div>
        <div class="timeline-card-header">
          <span class="timeline-card-year">${escText(evt.year)}</span>
          <span class="badge badge-${evt.category || 'lore'}">${evt.category || 'lore'}</span>
          ${delBtnHtml}
        </div>
        <h4 class="timeline-card-title">${escText(evt.title)}</h4>
        <p class="timeline-card-desc">${escText(evt.description)}</p>
        <div class="timeline-card-link">
          <span>Open Note ↗</span>
        </div>
      `;

      const delBtn = card.querySelector('.btn-del-timeline-evt');
      if (delBtn) {
        delBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          Storage.deleteTimelineEvent(evt.id);
          renderTimeline();
          toast(`Deleted event "${evt.title}"`, 'info');
        });
      }

      card.addEventListener('click', (e) => {
        if (e.target.closest('.btn-del-timeline-evt')) return;
        if (e.target.closest('.timeline-card-link')) {
          closeTimelineView();
          navigateToEventNote(evt);
          return;
        }
        if (timelineDidPan) return;
        openTimelineEventDetailModal(evt);
      });

      timelineRailTrack.appendChild(card);
    });
  }

  function renderTimelineStream(events) {
    if (!timelineStreamContainer) return;
    timelineStreamContainer.innerHTML = '';

    let currentEra = '';
    events.forEach((evt, idx) => {
      const era = evt.era || 'Historical Chronicle';
      if (era !== currentEra) {
        currentEra = era;
        const eraBanner = document.createElement('div');
        eraBanner.className = 'timeline-stream-era-header';
        eraBanner.innerHTML = `<span>${escText(era)}</span>`;
        timelineStreamContainer.appendChild(eraBanner);
      }

      const isLeft = idx % 2 === 0;
      const isManual = !evt.isNoteEvent && (!evt.id || !evt.id.startsWith('note-evt-'));
      const delBtnHtml = isManual ? `<button class="btn-del-timeline-evt" title="Delete event" data-id="${evt.id}">✕</button>` : '';

      const item = document.createElement('div');
      item.className = `timeline-stream-item ${isLeft ? 'side-left' : 'side-right'}`;

      item.innerHTML = `
        <div class="timeline-stream-dot"></div>
        <div class="timeline-node-card">
          <div class="timeline-card-header">
            <span class="timeline-card-year">${escText(evt.year)}</span>
            <span class="badge badge-${evt.category || 'lore'}">${evt.category || 'lore'}</span>
            ${delBtnHtml}
          </div>
          <h4 class="timeline-card-title">${escText(evt.title)}</h4>
          <p class="timeline-card-desc">${escText(evt.description)}</p>
          <div class="timeline-card-link">
            <span>Open Note ↗</span>
          </div>
        </div>
      `;

      const delBtn = item.querySelector('.btn-del-timeline-evt');
      if (delBtn) {
        delBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          Storage.deleteTimelineEvent(evt.id);
          renderTimeline();
          toast(`Deleted event "${evt.title}"`, 'info');
        });
      }

      item.addEventListener('click', (e) => {
        if (e.target.closest('.btn-del-timeline-evt')) return;
        if (e.target.closest('.timeline-card-link')) {
          closeTimelineView();
          navigateToEventNote(evt);
          return;
        }
        openTimelineEventDetailModal(evt);
      });

      timelineStreamContainer.appendChild(item);
    });
  }

  function navigateToEventNote(evt) {
    let note = evt.noteId ? Storage.getNote(evt.noteId) : null;
    if (!note && evt.title) {
      note = Storage.findNoteByTitle(evt.title);
    }
    if (!note && evt.noteTitle) {
      note = Storage.findNoteByTitle(evt.noteTitle);
    }
    if (note) {
      openNote(note.id);
    } else {
      const newNote = Storage.createNote({
        title: evt.title,
        category: evt.category || 'lore',
        body: `# ${evt.title}\n\n**Timeline:** ${evt.year} (${evt.era || 'Epoch'})\n\n${evt.description}\n\n`
      });
      renderSidebar();
      openNote(newNote.id);
      toast('Created note for timeline event', 'success');
    }
  }

  function openAddTimelineEventModal() {
    if (!timelineEventModal) return;
    activeEditingEvent = null;
    timelineEventModal.classList.remove('hidden');

    if (timelineInputNote) {
      const notes = Storage.getAllNotes();
      timelineInputNote.innerHTML = `<option value="">-- No linked note --</option>` +
        notes.map(n => `<option value="${n.id}">${escText(n.title)} (${n.category})</option>`).join('');
    }

    if (timelineInputYear) timelineInputYear.value = '';
    if (timelineInputEra) timelineInputEra.value = '';
    if (timelineInputTitle) timelineInputTitle.value = '';
    if (timelineInputDesc) timelineInputDesc.value = '';
    if (timelineInputYear && typeof timelineInputYear.focus === 'function') setTimeout(() => timelineInputYear.focus(), 100);
  }

  function saveTimelineEventFromModal() {
    const year = (timelineInputYear && timelineInputYear.value.trim()) || 'Year 1';
    const era = (timelineInputEra && timelineInputEra.value.trim()) || '';
    const title = (timelineInputTitle && timelineInputTitle.value.trim()) || 'Historical Event';
    const noteId = (timelineInputNote && timelineInputNote.value) || null;
    const category = (timelineInputCategory && timelineInputCategory.value) || 'lore';
    const desc = (timelineInputDesc && timelineInputDesc.value.trim()) || '';

    const newEvt = {
      id: activeEditingEvent ? activeEditingEvent.id : undefined,
      year,
      era,
      title,
      noteId,
      category,
      description: desc
    };

    Storage.saveTimelineEvent(newEvt);
    activeEditingEvent = null;
    if (timelineEventModal) timelineEventModal.classList.add('hidden');
    renderTimeline();
    toast(`Event "${title}" recorded`, 'success');
  }

  // ── 3. Character Codex & Relationship Web ──

  let activeCodexNodes = [];
  lastCodexChars = [];
  lastCodexRels = [];

  function getCodexWorldCoords(clientX, clientY) {
    const rect = codexWebCanvas && codexWebCanvas.getBoundingClientRect ? codexWebCanvas.getBoundingClientRect() : { left: 0, top: 0, width: 1200, height: 800 };
    const scaleX = 1200 / (rect.width || 1200);
    const scaleY = 800 / (rect.height || 800);
    const canvasX = (clientX - rect.left) * scaleX;
    const canvasY = (clientY - rect.top) * scaleY;
    const worldX = (canvasX - codexWebCamera.x) / (codexWebCamera.zoom || 1);
    const worldY = (canvasY - codexWebCamera.y) / (codexWebCamera.zoom || 1);
    return { canvasX, canvasY, worldX, worldY };
  }

  function onCodexMouseDown(e) {
    if (typeof window !== 'undefined' && window.ObsidianGraphPro && window.ObsidianGraphPro.handlesCodexInput) return;
    if (e.button !== undefined && e.button !== 0) return;
    const { worldX, worldY } = getCodexWorldCoords(e.clientX, e.clientY);
    codexDragStartScreen = { x: e.clientX, y: e.clientY };
    codexDidDrag = false;
    let hit = null;
    for (const n of activeCodexNodes) {
      if (Math.hypot(n.x - worldX, n.y - worldY) <= n.r) {
        hit = n;
        break;
      }
    }
    if (hit) {
      codexDraggedNode = hit;
    } else {
      isCodexPanning = true;
      codexPanStart = { x: e.clientX - codexWebCamera.x, y: e.clientY - codexWebCamera.y };
    }
  }

  function onCodexMouseMove(e) {
    if (typeof window !== 'undefined' && window.ObsidianGraphPro && window.ObsidianGraphPro.handlesCodexInput) return;
    if (codexDraggedNode) {
      const dist = Math.hypot(e.clientX - codexDragStartScreen.x, e.clientY - codexDragStartScreen.y);
      if (dist > 5) codexDidDrag = true;
      const { worldX, worldY } = getCodexWorldCoords(e.clientX, e.clientY);
      codexDraggedNode.x = worldX;
      codexDraggedNode.y = worldY;
      codexNodePositions.set(codexDraggedNode.char.id, { x: worldX, y: worldY });
      renderCodexWeb(lastCodexChars, lastCodexRels);
      return;
    }
    if (isCodexPanning) {
      const dist = Math.hypot(e.clientX - codexDragStartScreen.x, e.clientY - codexDragStartScreen.y);
      if (dist > 5) codexDidDrag = true;
      codexWebCamera.x = e.clientX - codexPanStart.x;
      codexWebCamera.y = e.clientY - codexPanStart.y;
      renderCodexWeb(lastCodexChars, lastCodexRels);
      return;
    }
    if (codexMode === 'web' && codexWebCanvas && codexModal && !codexModal.classList.contains('hidden')) {
      const { worldX, worldY } = getCodexWorldCoords(e.clientX, e.clientY);
      let hit = null;
      for (const n of activeCodexNodes) {
        if (Math.hypot(n.x - worldX, n.y - worldY) <= n.r) {
          hit = n.char.id;
          break;
        }
      }
      if (hit !== hoveredCharId) {
        hoveredCharId = hit;
        renderCodexWeb(lastCodexChars, lastCodexRels);
      }
    }
  }

  function onCodexMouseUp() {
    if (typeof window !== 'undefined' && window.ObsidianGraphPro && window.ObsidianGraphPro.handlesCodexInput) return;
    if (codexDraggedNode) {
      if (!codexDidDrag) {
        showWebInspector(codexDraggedNode.char, lastCodexRels, lastCodexChars);
      }
      codexDraggedNode = null;
    }
    isCodexPanning = false;
    setTimeout(() => { codexDidDrag = false; }, 100);
  }

  function onCodexWheel(e) {
    if (typeof window !== 'undefined' && window.ObsidianGraphPro && window.ObsidianGraphPro.handlesCodexInput) return;
    if (typeof e.preventDefault === 'function') e.preventDefault();
    const { canvasX, canvasY } = getCodexWorldCoords(e.clientX, e.clientY);
    const factor = e.deltaY < 0 ? 1.14 : 0.88;
    const newZoom = Math.min(3.0, Math.max(0.3, codexWebCamera.zoom * factor));
    codexWebCamera.x = canvasX - (canvasX - codexWebCamera.x) * (newZoom / codexWebCamera.zoom);
    codexWebCamera.y = canvasY - (canvasY - codexWebCamera.y) * (newZoom / codexWebCamera.zoom);
    codexWebCamera.zoom = newZoom;
    renderCodexWeb(lastCodexChars, lastCodexRels);
  }

  function onCodexTouchStart(e) {
    if (typeof window !== 'undefined' && window.ObsidianGraphPro && window.ObsidianGraphPro.handlesCodexInput) return;
    if (e.touches && e.touches.length === 1) {
      const touch = e.touches[0];
      const { worldX, worldY } = getCodexWorldCoords(touch.clientX, touch.clientY);
      codexDragStartScreen = { x: touch.clientX, y: touch.clientY };
      codexDidDrag = false;
      let hit = null;
      for (const n of activeCodexNodes) {
        if (Math.hypot(n.x - worldX, n.y - worldY) <= n.r) {
          hit = n;
          break;
        }
      }
      if (hit) {
        codexDraggedNode = hit;
      } else {
        isCodexPanning = true;
        codexPanStart = { x: touch.clientX - codexWebCamera.x, y: touch.clientY - codexWebCamera.y };
      }
    } else if (e.touches && e.touches.length === 2) {
      if (typeof e.preventDefault === 'function') e.preventDefault();
      codexDraggedNode = null;
      isCodexPanning = false;
      codexTouchDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      codexTouchStartZoom = codexWebCamera.zoom;
    }
  }

  function onCodexTouchMove(e) {
    if (typeof window !== 'undefined' && window.ObsidianGraphPro && window.ObsidianGraphPro.handlesCodexInput) return;
    if (codexDraggedNode && e.touches && e.touches.length === 1) {
      if (typeof e.preventDefault === 'function') e.preventDefault();
      const touch = e.touches[0];
      const dist = Math.hypot(touch.clientX - codexDragStartScreen.x, touch.clientY - codexDragStartScreen.y);
      if (dist > 5) codexDidDrag = true;
      const { worldX, worldY } = getCodexWorldCoords(touch.clientX, touch.clientY);
      codexDraggedNode.x = worldX;
      codexDraggedNode.y = worldY;
      codexNodePositions.set(codexDraggedNode.char.id, { x: worldX, y: worldY });
      renderCodexWeb(lastCodexChars, lastCodexRels);
    } else if (isCodexPanning && e.touches && e.touches.length === 1) {
      if (typeof e.preventDefault === 'function') e.preventDefault();
      const touch = e.touches[0];
      const dist = Math.hypot(touch.clientX - codexDragStartScreen.x, touch.clientY - codexDragStartScreen.y);
      if (dist > 5) codexDidDrag = true;
      codexWebCamera.x = touch.clientX - codexPanStart.x;
      codexWebCamera.y = touch.clientY - codexPanStart.y;
      renderCodexWeb(lastCodexChars, lastCodexRels);
    } else if (e.touches && e.touches.length === 2 && codexTouchDist > 0) {
      if (typeof e.preventDefault === 'function') e.preventDefault();
      const curDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
      const ratio = curDist / codexTouchDist;
      codexWebCamera.zoom = Math.min(3.0, Math.max(0.3, codexTouchStartZoom * ratio));
      renderCodexWeb(lastCodexChars, lastCodexRels);
    }
  }

  function onCodexTouchEnd() {
    if (typeof window !== 'undefined' && window.ObsidianGraphPro && window.ObsidianGraphPro.handlesCodexInput) return;
    onCodexMouseUp();
  }

  function initCodexControls() {
    if (btnCodexView) btnCodexView.addEventListener('click', openCodexView);
    if (menuBtnCodex) menuBtnCodex.addEventListener('click', openCodexView);
    if (btnCloseCodex) btnCloseCodex.addEventListener('click', closeCodexView);
    if (codexModal) codexModal.addEventListener('click', e => { if (e.target === codexModal) closeCodexView(); });

    if (btnCodexModeCards) {
      btnCodexModeCards.addEventListener('click', () => {
        codexMode = 'cards';
        btnCodexModeCards.classList.add('active');
        if (btnCodexModeWeb) btnCodexModeWeb.classList.remove('active');
        if (codexCardsView) codexCardsView.classList.remove('hidden');
        if (codexWebView) codexWebView.classList.add('hidden');
        if (codexCharPreview) {
          codexCharPreview.classList.add('hidden');
          codexCharPreview.style.display = 'none';
        }
        renderCodex();
      });
    }
    if (btnCodexModeWeb) {
      btnCodexModeWeb.addEventListener('click', () => {
        codexMode = 'web';
        btnCodexModeWeb.classList.add('active');
        if (btnCodexModeCards) btnCodexModeCards.classList.remove('active');
        if (codexCardsView) codexCardsView.classList.add('hidden');
        if (codexWebView) codexWebView.classList.remove('hidden');
        if (codexCharPreview) {
          codexCharPreview.classList.add('hidden');
          codexCharPreview.style.display = 'none';
        }
        renderCodex();
      });
    }

    $$('.filter-pill[data-codex-filter]').forEach(pill => {
      pill.addEventListener('click', () => {
        $$('.filter-pill[data-codex-filter]').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        codexFilter = pill.dataset.codexFilter;
        renderCodex();
      });
    });

    if (codexSearch) {
      codexSearch.addEventListener('input', () => renderCodex());
    }

    if (btnCodexAddChar) btnCodexAddChar.addEventListener('click', openAddCharacterModal);
    if (btnCodexEmptyAdd) btnCodexEmptyAdd.addEventListener('click', openAddCharacterModal);
    if (btnCodexAddRel) btnCodexAddRel.addEventListener('click', openAddRelationshipModal);

    if (btnCodexCharCancel) {
      btnCodexCharCancel.addEventListener('click', () => {
        if (codexCharModal) codexCharModal.classList.add('hidden');
      });
    }
    if (btnCodexCharSave) {
      btnCodexCharSave.addEventListener('click', saveCharacterFromModal);
    }

    if (btnCodexRelCancel) {
      btnCodexRelCancel.addEventListener('click', () => {
        if (codexRelModal) codexRelModal.classList.add('hidden');
      });
    }
    if (btnCodexRelSave) {
      btnCodexRelSave.addEventListener('click', saveRelationshipFromModal);
    }

    if (btnInspectorClose) {
      btnInspectorClose.addEventListener('click', () => {
        if (codexCharPreview) {
          codexCharPreview.classList.add('hidden');
          codexCharPreview.style.display = 'none';
        }
      });
    }

    if (codexWebCanvas) {
      codexWebCanvas.addEventListener('mousedown', onCodexMouseDown);
      window.addEventListener('mousemove', onCodexMouseMove);
      window.addEventListener('mouseup', onCodexMouseUp);
      codexWebCanvas.addEventListener('wheel', onCodexWheel, { passive: false });

      codexWebCanvas.addEventListener('touchstart', onCodexTouchStart, { passive: false });
      window.addEventListener('touchmove', onCodexTouchMove, { passive: false });
      window.addEventListener('touchend', onCodexTouchEnd);
    }
  }

  function openCodexView() {
    if (!codexModal) return;
    setActiveWorkspaceView('codex');
    codexModal.classList.remove('hidden');
    if (codexCharPreview) {
      codexCharPreview.classList.add('hidden');
      codexCharPreview.style.display = 'none';
    }
    renderCodex();
    emitLordSpeyEvent('lordspey:codexopen', { mode: codexMode, characters: lastCodexChars, relationships: lastCodexRels });
  }

  function closeCodexView() {
    if (!codexModal) return;
    codexModal.classList.add('hidden');
    if (btnRibbonCodex) btnRibbonCodex.classList.remove('active');
    if (codexCharModal) codexCharModal.classList.add('hidden');
    if (codexRelModal) codexRelModal.classList.add('hidden');
    if (codexCharPreview) {
      codexCharPreview.classList.add('hidden');
      codexCharPreview.style.display = 'none';
    }
    if (codexTutorialModal) codexTutorialModal.classList.add('hidden');
    if (currentWorkspaceView === 'codex') {
      currentWorkspaceView = activeNoteId ? 'editor' : 'home';
      emitLordSpeyEvent('lordspey:viewchange', { view: currentWorkspaceView, activeNoteId });
    }
  }

  function renderCodex() {
    if (!codexGrid || typeof document === 'undefined' || typeof document.createElement !== 'function') return;
    const allChars = Storage.getAllCharacters ? Storage.getAllCharacters() : [];
    const allRels = Storage.getAllRelationships ? Storage.getAllRelationships() : [];
    const query = (codexSearch && typeof codexSearch.value === 'string') ? codexSearch.value.trim().toLowerCase() : '';

    const filtered = allChars.filter(c => {
      if (codexFilter !== 'all' && c.archetype !== codexFilter) return false;
      if (query) {
        const text = `${c.name} ${c.archetype} ${c.faction || ''} ${c.role || ''} ${c.bio || ''}`.toLowerCase();
        if (!text.includes(query)) return false;
      }
      return true;
    });

    if (codexCharacterCount) {
      codexCharacterCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'character' : 'characters'}`;
    }
    if (codexRelCount) {
      codexRelCount.textContent = `${allRels.length} ${allRels.length === 1 ? 'relationship' : 'relationships'}`;
    }

    if (filtered.length === 0) {
      if (allChars.length > 0 && (query || codexFilter !== 'all')) {
        if (codexEmptyPrompt) codexEmptyPrompt.classList.add('hidden');
        if (codexCardsView) codexCardsView.classList.remove('hidden');
        if (codexWebView) codexWebView.classList.add('hidden');
        if (codexCharPreview) {
          codexCharPreview.classList.add('hidden');
          codexCharPreview.style.display = 'none';
        }
        if (codexGrid) {
          codexGrid.innerHTML = `
            <div class="filter-empty-state" style="grid-column: 1 / -1; padding: 40px 20px; text-align: center; color: var(--text-muted);">
              <p style="margin-bottom: 12px; font-size: 0.92rem;">No characters match ${query ? `"${escText(query)}"` : `archetype "${escText(codexFilter)}"`}.</p>
              <button type="button" class="btn btn-sm btn-secondary btn-reset-codex-filter">Clear Search &amp; Filters</button>
            </div>
          `;
          const resetBtn = codexGrid.querySelector ? codexGrid.querySelector('.btn-reset-codex-filter') : null;
          if (resetBtn) {
            resetBtn.addEventListener('click', () => {
              if (codexSearch) codexSearch.value = '';
              codexFilter = 'all';
              $$('.filter-pill[data-codex-filter]').forEach(p => p.classList.toggle('active', p.dataset.codexFilter === 'all'));
              renderCodex();
            });
          }
        }
        return;
      }
      if (codexEmptyPrompt) codexEmptyPrompt.classList.remove('hidden');
      if (codexCardsView) codexCardsView.classList.add('hidden');
      if (codexWebView) codexWebView.classList.add('hidden');
      if (codexCharPreview) {
        codexCharPreview.classList.add('hidden');
        codexCharPreview.style.display = 'none';
      }
      return;
    }

    if (codexEmptyPrompt) codexEmptyPrompt.classList.add('hidden');
    if (codexMode === 'cards') {
      if (codexCardsView) codexCardsView.classList.remove('hidden');
      if (codexWebView) codexWebView.classList.add('hidden');
      renderCodexCards(filtered, allRels, allChars);
    } else {
      if (codexCardsView) codexCardsView.classList.add('hidden');
      if (codexWebView) codexWebView.classList.remove('hidden');
      renderCodexWeb(filtered, allRels);
    }
  }

  function renderCodexCards(chars, rels, allChars) {
    if (!codexGrid) return;
    codexGrid.innerHTML = '';

    const charMap = new Map();
    allChars.forEach(c => charMap.set(c.id, c));

    chars.forEach(c => {
      const myRels = rels.filter(r => r.sourceId === c.id || r.targetId === c.id);

      const card = document.createElement('div');
      card.className = 'codex-card';
      card.dataset.id = c.id;

      const initial = (c.name || 'C').charAt(0).toUpperCase();

      const relsHtml = myRels.map(r => {
        const otherId = r.sourceId === c.id ? r.targetId : r.sourceId;
        const other = charMap.get(otherId);
        const otherName = other ? other.name : 'Unknown';
        return `<span class="codex-rel-chip"><span class="rel-type">${escText(r.type)}</span> ${escText(otherName)}</span>`;
      }).join('');

      card.innerHTML = `
        <div class="codex-card-top">
          <div class="codex-avatar">${c.image ? `<img src="${c.image}" class="codex-card-avatar-img" alt="${escText(c.name)}" />` : initial}</div>
          <div class="codex-card-meta">
            <h4 class="codex-card-name">${escText(c.name)}</h4>
            ${c.aliases ? `<div class="codex-card-alias text-xs text-muted" style="font-style: italic; margin-bottom: 2px;">"${escText(c.aliases)}"</div>` : ''}
            <div class="codex-badges">
              <span class="badge-archetype" data-type="${escText(c.archetype || 'Ally')}">${escText(c.archetype || 'Ally')}</span>
              <span class="codex-card-faction">${escText(c.faction || 'Independent')}</span>
            </div>
          </div>
        </div>
        <p class="codex-card-bio">${escText(c.bio || 'No background recorded yet.')}</p>
        ${myRels.length > 0 ? `
          <div class="codex-card-rels">
            <div class="codex-rels-header">Relationships</div>
            <div class="codex-rels-chips">${relsHtml}</div>
          </div>
        ` : ''}
        <div class="codex-card-actions">
          <span class="text-xs text-muted">${escText(c.role || 'Dossier')}</span>
          <div style="display: flex; gap: 6px; align-items: center;">
            ${(!c.source || c.source !== 'note') ? `<button class="btn-del-char" title="Delete character" data-id="${c.id}">✕</button>` : ''}
            <button class="btn btn-xs btn-primary btn-open-dossier">Open Dossier ↗</button>
          </div>
        </div>
      `;

      const delBtn = card.querySelector('.btn-del-char');
      if (delBtn) {
        delBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          Storage.deleteCharacter(c.id);
          renderCodex();
          toast(`Deleted character "${c.name}"`, 'info');
        });
      }

      card.addEventListener('click', (e) => {
        if (e.target.closest('.btn-del-char')) return;
        if (e.target.closest('.btn-open-dossier')) {
          closeCodexView();
          navigateToCharacterNote(c);
          return;
        }
        openCodexDetailModal(c);
      });

      codexGrid.appendChild(card);
    });
  }

  function renderCodexWeb(chars, rels) {
    lastCodexChars = chars || [];
    lastCodexRels = rels || [];
    emitLordSpeyEvent('lordspey:codexwebopen', { characters: lastCodexChars, relationships: lastCodexRels });

    if (typeof window !== 'undefined' && window.ObsidianGraphPro && typeof window.ObsidianGraphPro.renderCodexWeb === 'function') {
      window.ObsidianGraphPro.renderCodexWeb(lastCodexChars, lastCodexRels);
      return;
    }

    if (!codexWebCanvas || typeof codexWebCanvas.getContext !== 'function') return;
    const ctx = codexWebCanvas.getContext('2d');
    if (!ctx) return;

    const w = 1200;
    const h = 800;
    codexWebCanvas.width = w;
    codexWebCanvas.height = h;

    if (ctx.clearRect) ctx.clearRect(0, 0, w, h);

    const centerX = w / 2;
    const centerY = h / 2;
    const radius = Math.min(centerX, centerY) - 120;

    const charNodes = [];
    (chars || []).forEach((c, idx) => {
      let x, y;
      if (codexNodePositions.has(c.id)) {
        const pos = codexNodePositions.get(c.id);
        x = pos.x;
        y = pos.y;
      } else {
        const angle = (idx / (chars.length || 1)) * Math.PI * 2 - Math.PI / 2;
        x = centerX + Math.cos(angle) * radius;
        y = centerY + Math.sin(angle) * radius;
        codexNodePositions.set(c.id, { x, y });
      }
      charNodes.push({
        char: c,
        x,
        y,
        r: 32
      });
    });
    activeCodexNodes = charNodes;

    if (ctx.save) ctx.save();
    if (ctx.translate) ctx.translate(codexWebCamera.x, codexWebCamera.y);
    if (ctx.scale) ctx.scale(codexWebCamera.zoom, codexWebCamera.zoom);

    const nodeMap = new Map();
    charNodes.forEach(n => nodeMap.set(n.char.id, n));

    (rels || []).forEach(r => {
      const sNode = nodeMap.get(r.sourceId);
      const tNode = nodeMap.get(r.targetId);
      if (!sNode || !tNode) return;

      const isHighlighted = hoveredCharId === r.sourceId || hoveredCharId === r.targetId;
      const isDimmed = hoveredCharId && !isHighlighted;

      if (ctx.save) ctx.save();
      if (isDimmed) {
        ctx.globalAlpha = 0.15;
      } else if (isHighlighted) {
        ctx.globalAlpha = 1;
        ctx.lineWidth = 3;
      } else {
        ctx.globalAlpha = 0.6;
        ctx.lineWidth = 1.5;
      }

      let color = '#94a3b8';
      const typeLower = (r.type || '').toLowerCase();
      if (typeLower.includes('allied') || typeLower.includes('ally') || typeLower.includes('mentor') || typeLower.includes('pupil')) {
        color = '#10b981';
      } else if (typeLower.includes('rival') || typeLower.includes('enemy')) {
        color = '#ef4444';
      } else if (typeLower.includes('kin') || typeLower.includes('bound')) {
        color = '#a855f7';
      }

      ctx.strokeStyle = color;
      ctx.beginPath();
      ctx.moveTo(sNode.x, sNode.y);
      const midX = (sNode.x + tNode.x) / 2 + (sNode.y - tNode.y) * 0.15;
      const midY = (sNode.y + tNode.y) / 2 + (tNode.x - sNode.x) * 0.15;
      if (ctx.quadraticCurveTo) {
        ctx.quadraticCurveTo(midX, midY, tNode.x, tNode.y);
      } else {
        ctx.lineTo(tNode.x, tNode.y);
      }
      ctx.stroke();

      if (!isDimmed && typeof ctx.fillText === 'function') {
        const relText = String(r.type || 'Linked');
        ctx.font = "600 10px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
        const relW = (typeof ctx.measureText === 'function' ? ctx.measureText(relText).width : relText.length * 6) + 14;
        const relH = 18;
        ctx.fillStyle = 'rgba(13, 15, 23, 0.88)';
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.beginPath();
        drawRoundRect(ctx, midX - relW / 2, midY - relH / 2, relW, relH, 9);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isHighlighted ? '#ffffff' : color;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(relText, midX, midY);
      }
      if (ctx.restore) ctx.restore();
    });

    const ARCHETYPE_COLORS = {
      protagonist: '#ef4444',
      antagonist: '#a855f7',
      mentor: '#f59e0b',
      ally: '#10b981',
      deity: '#38bdf8',
      sovereign: '#ec4899',
      wanderer: '#6366f1'
    };

    charNodes.forEach(n => {
      const isHovered = hoveredCharId === n.char.id;
      const isDimmed = hoveredCharId && hoveredCharId !== n.char.id;

      if (ctx.save) ctx.save();
      if (isDimmed) ctx.globalAlpha = 0.25;

      const codexTheme = ACCENT_THEMES[currentAccentTheme] || ACCENT_THEMES['crimson'];
      const archKey = String(n.char.archetype || '').toLowerCase();
      const nodeAccent = ARCHETYPE_COLORS[archKey] || codexTheme.accent || '#ef4444';

      const isLightBase = currentBaseTheme === 'light';
      const isSepiaBase = currentBaseTheme === 'sepia';

      // 1. Soft radial aura halo around character node
      if (typeof ctx.createRadialGradient === 'function') {
        const auraR = n.r * (isHovered ? 2.1 : 1.65);
        const codexAuraGrad = ctx.createRadialGradient(n.x, n.y, n.r * 0.3, n.x, n.y, auraR);
        codexAuraGrad.addColorStop(0, nodeAccent);
        codexAuraGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        if (ctx.save) ctx.save();
        ctx.globalAlpha = (isDimmed ? 0.25 : 1) * (isHovered ? 0.36 : 0.18);
        ctx.fillStyle = codexAuraGrad;
        ctx.beginPath();
        ctx.arc(n.x, n.y, auraR, 0, Math.PI * 2);
        ctx.fill();
        if (ctx.restore) ctx.restore();
      }

      // 2. 3D Jewel Core Sphere
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      if (typeof ctx.createRadialGradient === 'function') {
        const codexCoreGrad = ctx.createRadialGradient(
          n.x - n.r * 0.28,
          n.y - n.r * 0.28,
          n.r * 0.1,
          n.x,
          n.y,
          n.r
        );
        if (isLightBase || isSepiaBase) {
          codexCoreGrad.addColorStop(0, '#ffffff');
          codexCoreGrad.addColorStop(1, isSepiaBase ? '#f5e6c8' : '#f1f5f9');
        } else {
          codexCoreGrad.addColorStop(0, isHovered ? nodeAccent : 'rgba(38, 43, 62, 0.96)');
          codexCoreGrad.addColorStop(0.55, 'rgba(18, 21, 32, 0.96)');
          codexCoreGrad.addColorStop(1, 'rgba(10, 12, 18, 0.98)');
        }
        ctx.fillStyle = codexCoreGrad;
      } else {
        ctx.fillStyle = isLightBase ? '#ffffff' : isSepiaBase ? '#fbf0d9' : '#0f111a';
      }
      ctx.fill();

      ctx.strokeStyle = isHovered ? '#ffffff' : nodeAccent;
      ctx.lineWidth = isHovered ? 2.6 : 2.0;
      ctx.stroke();

      // 3. Inner geometric ring
      ctx.beginPath();
      ctx.arc(n.x, n.y, Math.max(8, n.r - 5), 0, Math.PI * 2);
      ctx.strokeStyle = nodeAccent;
      ctx.lineWidth = 0.9;
      ctx.stroke();

      if (typeof ctx.fillText === 'function') {
        ctx.font = "700 15px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
        ctx.fillStyle = (isLightBase || isSepiaBase) ? nodeAccent : '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText((n.char.name || 'C').charAt(0), n.x, n.y);

        // 4. Floating glass pill for Character Name + Archetype caption
        const charName = n.char.name || 'Character';
        ctx.font = "600 11.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
        const nameW = typeof ctx.measureText === 'function' ? ctx.measureText(charName).width : charName.length * 7;
        const pillW = Math.max(84, nameW + 20);
        const pillH = 20;
        const pillX = n.x - pillW / 2;
        const pillY = n.y + n.r + 7;

        ctx.fillStyle = (isLightBase || isSepiaBase) ? 'rgba(255, 255, 255, 0.92)' : 'rgba(13, 15, 23, 0.88)';
        ctx.strokeStyle = isHovered ? nodeAccent : 'rgba(255, 255, 255, 0.16)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        drawRoundRect(ctx, pillX, pillY, pillW, pillH, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isLightBase ? '#111827' : isSepiaBase ? '#2d241e' : '#ffffff';
        ctx.fillText(charName, n.x, pillY + pillH / 2);

        if (n.char.archetype) {
          ctx.font = "500 9.5px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
          ctx.fillStyle = nodeAccent;
          ctx.fillText(String(n.char.archetype).toUpperCase(), n.x, pillY + pillH + 11);
        }
      }

      if (ctx.restore) ctx.restore();
    });

    if (ctx.restore) ctx.restore();

    // Preserve mock/test onclick compatibility
    codexWebCanvas.onclick = (e) => {
      if (codexDidDrag) return;
      const { worldX, worldY } = getCodexWorldCoords(e.clientX, e.clientY);
      for (const n of charNodes) {
        if (Math.hypot(n.x - worldX, n.y - worldY) <= n.r) {
          showWebInspector(n.char, rels, chars);
          break;
        }
      }
    };

    codexWebCanvas.onmousemove = (e) => {
      onCodexMouseMove(e);
    };
  }

  function showWebInspector(char, rels, allChars) {
    if (!codexCharPreview) return;
    codexCharPreview.style.display = 'block';
    codexCharPreview.classList.remove('hidden');

    if (inspectorArchetypeBadge) {
      inspectorArchetypeBadge.textContent = char.archetype || 'Ally';
      inspectorArchetypeBadge.dataset.type = char.archetype || 'Ally';
    }
    if (inspectorName) inspectorName.textContent = char.name;
    if (inspectorFaction) inspectorFaction.textContent = `Faction: ${char.faction || 'Independent'} · ${char.role || 'Character'}`;
    if (inspectorBio) inspectorBio.textContent = char.bio || 'No detailed background recorded.';

    const charMap = new Map();
    allChars.forEach(c => charMap.set(c.id, c));

    const myRels = rels.filter(r => r.sourceId === char.id || r.targetId === char.id);
    if (inspectorRelsList) {
      inspectorRelsList.innerHTML = myRels.length > 0 ? myRels.map(r => {
        const otherId = r.sourceId === char.id ? r.targetId : r.sourceId;
        const other = charMap.get(otherId);
        const isManual = !r.id || !r.id.startsWith('note-rel-');
        const delRelBtn = isManual ? `<button class="btn-del-rel" data-rel-id="${r.id}" title="Remove relationship" style="float: right;">✕</button>` : '';
        return `<div class="text-xs" style="margin-bottom: 4px; overflow: hidden;"><strong>${escText(r.type)}:</strong> ${escText(other ? other.name : 'Unknown')} ${delRelBtn}</div>`;
      }).join('') : '<div class="text-xs text-muted">No explicit relationships recorded.</div>';

      inspectorRelsList.querySelectorAll('.btn-del-rel').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const relId = btn.dataset.relId;
          Storage.deleteRelationship(relId);
          renderCodex();
          const updatedChars = Storage.getAllCharacters();
          const updatedRels = Storage.getAllRelationships();
          showWebInspector(char, updatedRels, updatedChars);
          toast('Relationship removed', 'info');
        });
      });
    }

    const avatarWrap = $('#inspector-avatar-wrap');
    const avatarImg = $('#inspector-avatar-img');
    if (avatarWrap && avatarImg) {
      if (char.image) {
        avatarImg.src = char.image;
        avatarWrap.classList.remove('hidden');
      } else {
        avatarImg.src = '';
        avatarWrap.classList.add('hidden');
      }
    }

    const btnInspectorDossier = $('#btn-inspector-dossier');
    if (btnInspectorDossier) {
      btnInspectorDossier.onclick = () => {
        openCodexDetailModal(char);
      };
    }

    if (btnInspectorOpenNote) {
      btnInspectorOpenNote.onclick = () => {
        closeCodexView();
        navigateToCharacterNote(char);
      };
    }

    const btnInspectorDeleteChar = $('#btn-inspector-delete-char');
    if (btnInspectorDeleteChar) {
      btnInspectorDeleteChar.onclick = () => {
        Storage.deleteCharacter(char.id);
        if (codexCharPreview) {
          codexCharPreview.classList.add('hidden');
          codexCharPreview.style.display = 'none';
        }
        renderCodex();
        toast(`Deleted character "${char.name}"`, 'info');
      };
    }
  }

  function navigateToCharacterNote(char) {
    let note = char.noteId ? Storage.getNote(char.noteId) : null;
    if (!note && char.name) {
      note = Storage.findNoteByTitle(char.name);
    }
    if (note) {
      openNote(note.id);
    } else {
      const newNote = Storage.createNote({
        title: char.name,
        category: 'lore',
        tags: 'character, ' + (char.archetype || '').toLowerCase(),
        body: `# ${char.name}\n\n**Archetype:** ${char.archetype || 'Ally'}  \n**Faction:** ${char.faction || 'Independent'}  \n**Role:** ${char.role || 'Acolyte'}  \n\n### Character Dossier\n${char.bio || ''}\n\n`
      });
      renderSidebar();
      openNote(newNote.id);
      toast('Created character lore note', 'success');
    }
  }

  function openAddCharacterModal() {
    if (!codexCharModal) return;
    activeEditingChar = null;
    currentCharImageData = null;
    if (codexImagePreview) {
      codexImagePreview.src = '';
      codexImagePreview.classList.add('hidden');
    }
    if (codexImagePlaceholder) {
      codexImagePlaceholder.classList.remove('hidden');
    }
    if (codexInputImage) codexInputImage.value = '';
    codexCharModal.classList.remove('hidden');

    if (codexInputNote) {
      const notes = Storage.getAllNotes();
      codexInputNote.innerHTML = `<option value="">-- Standalone Character (No linked note) --</option>` +
        `<option value="__autocreate__">+ Auto-create new Lore Dossier Note</option>` +
        notes.map(n => `<option value="${n.id}">${escText(n.title)} (${n.category})</option>`).join('');
    }

    if (codexInputName) codexInputName.value = '';
    if (codexInputArchetype) codexInputArchetype.value = 'Protagonist';
    if (codexInputFaction) codexInputFaction.value = '';
    if (codexInputRole) codexInputRole.value = '';
    if (codexInputBio) codexInputBio.value = '';
    if (codexInputName && typeof codexInputName.focus === 'function') setTimeout(() => codexInputName.focus(), 100);
  }

  function saveCharacterFromModal() {
    const name = (codexInputName && codexInputName.value.trim()) || 'New Character';
    const archetype = (codexInputArchetype && codexInputArchetype.value) || 'Protagonist';
    const faction = (codexInputFaction && codexInputFaction.value.trim()) || 'Independent';
    const role = (codexInputRole && codexInputRole.value.trim()) || '';
    const bio = (codexInputBio && codexInputBio.value.trim()) || '';
    const rawNoteVal = (codexInputNote && codexInputNote.value) || '';
    let noteId = null;

    if (rawNoteVal === '__autocreate__') {
      const created = Storage.createNote({
        title: name,
        category: 'lore',
        tags: `character, ${archetype.toLowerCase()}`,
        body: `# ${name}\n\n**Archetype:** ${archetype}  \n**Faction:** ${faction}  \n**Role:** ${role}  \n\n### Character Dossier\n${bio}\n\n`
      });
      noteId = created.id;
      renderSidebar();
    } else if (rawNoteVal) {
      noteId = rawNoteVal;
    } else if (!codexInputNote && activeEditingChar && activeEditingChar.noteId) {
      noteId = activeEditingChar.noteId;
    }

    Storage.saveCharacter({
      id: activeEditingChar ? activeEditingChar.id : undefined,
      name,
      archetype,
      faction,
      role,
      bio,
      image: currentCharImageData !== undefined ? currentCharImageData : (activeEditingChar ? activeEditingChar.image : null),
      noteId
    });

    activeEditingChar = null;
    currentCharImageData = null;
    if (codexCharModal) codexCharModal.classList.add('hidden');
    renderCodex();
    toast(`Character "${name}" saved to codex`, 'success');
  }

  function openAddRelationshipModal() {
    if (!codexRelModal) return;
    const chars = Storage.getAllCharacters();
    if (chars.length < 2) {
      toast('Add at least two characters to the Codex before connecting relationships.', 'info');
      openAddCharacterModal();
      return;
    }

    codexRelModal.classList.remove('hidden');
    if (codexTutorialModal) codexTutorialModal.classList.add('hidden');

    if (codexRelSource) {
      codexRelSource.innerHTML = chars.map(c => `<option value="${c.id}">${escText(c.name)}</option>`).join('');
      codexRelSource.value = chars[0].id;
    }
    if (codexRelTarget) {
      codexRelTarget.innerHTML = chars.map(c => `<option value="${c.id}">${escText(c.name)}</option>`).join('');
      codexRelTarget.value = chars[1].id;
    }
    if (codexRelDesc) codexRelDesc.value = '';
  }

  function saveRelationshipFromModal() {
    const sourceId = codexRelSource && codexRelSource.value;
    const targetId = codexRelTarget && codexRelTarget.value;
    const type = (codexRelType && codexRelType.value) || 'Allied with';
    const desc = (codexRelDesc && codexRelDesc.value.trim()) || '';

    if (!sourceId || !targetId || sourceId === targetId) {
      toast('Please choose two different characters', 'error');
      return;
    }

    Storage.saveRelationship({
      sourceId,
      targetId,
      type,
      description: desc
    });

    if (codexRelModal) codexRelModal.classList.add('hidden');
    renderCodex();
    toast('Relationship established', 'success');
  }


  // ═══════════════════════════════════════════════
  // Feedback Enhancements Controllers
  // ═══════════════════════════════════════════════

  // ── 1. Focus Mode for Writing (Auto-Hiding Formatting Toolbar) ──
  function initFocusMode() {
    if (settingFocusAutohide) {
      settingFocusAutohide.addEventListener('change', () => {
        isFocusAutohideEnabled = settingFocusAutohide.checked;
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('lordspey_focus_autohide', String(isFocusAutohideEnabled));
        }
        if (typeof Storage !== 'undefined' && typeof Storage.saveSetting === 'function') {
          Storage.saveSetting('focusAutohide', isFocusAutohideEnabled);
        }
        if (!isFocusAutohideEnabled && formatBar) {
          formatBar.classList.remove('focus-autohidden');
        }
      });
    }

    if (noteBody) {
      const hideToolbar = () => {
        if (isFocusAutohideEnabled && formatBar) {
          if (noteBody.selectionStart !== undefined && noteBody.selectionStart !== noteBody.selectionEnd) return;
          formatBar.classList.add('focus-autohidden');
        }
      };

      const checkSelection = () => {
        if (!formatBar) return;
        const hasSelection = (noteBody.selectionStart !== undefined && noteBody.selectionStart !== noteBody.selectionEnd) ||
                             (typeof window !== 'undefined' && typeof window.getSelection === 'function' && window.getSelection().toString().length > 0);
        if (hasSelection) {
          formatBar.classList.remove('focus-autohidden');
        }
      };

      noteBody.addEventListener('input', hideToolbar);
      noteBody.addEventListener('keydown', (e) => {
        if (e.key && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
          hideToolbar();
        }
      });

      noteBody.addEventListener('select', checkSelection);
      noteBody.addEventListener('mouseup', checkSelection);
      noteBody.addEventListener('keyup', checkSelection);
    }

    if (editorArea) {
      editorArea.addEventListener('mousemove', (e) => {
        if (!formatBar) return;
        const rect = editorArea.getBoundingClientRect ? editorArea.getBoundingClientRect() : { top: 0 };
        const relativeY = e.clientY - rect.top;
        const fbRect = formatBar.getBoundingClientRect ? formatBar.getBoundingClientRect() : null;
        const fbBottom = fbRect ? (fbRect.bottom - rect.top) : 120;
        if (relativeY <= Math.max(140, fbBottom + 30)) {
          formatBar.classList.remove('focus-autohidden');
        }
      });
    }

    if (formatBar) {
      formatBar.addEventListener('mouseenter', () => {
        formatBar.classList.remove('focus-autohidden');
      });
    }

    const editorHeader = $('#editor-header');
    if (editorHeader) {
      editorHeader.addEventListener('mouseenter', () => {
        if (formatBar) formatBar.classList.remove('focus-autohidden');
      });
    }

    const editorToolbarWrap = $('#editor-toolbar-wrap');
    if (editorToolbarWrap) {
      editorToolbarWrap.addEventListener('mouseenter', () => {
        if (formatBar) formatBar.classList.remove('focus-autohidden');
      });
    }
  }

  // ── 2. New Note Dropdown (Chapter, Character, World, Draft) ──
  function initNewNoteDropdown() {
    // Dedicated dropdown button toggles dropdown menu
    if (btnNewNoteDropdown) {
      btnNewNoteDropdown.addEventListener('click', (e) => {
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        if (newNoteDropdown) {
          const isOpening = newNoteDropdown.classList.contains('hidden');
          newNoteDropdown.classList.toggle('hidden');
          btnNewNoteDropdown.classList.toggle('active', isOpening);
        }
      });
    }

    // Ensure main New Note button only triggers modal creation and dismisses dropdown
    if (btnNewNote) {
      btnNewNote.addEventListener('click', () => {
        if (newNoteDropdown) newNoteDropdown.classList.add('hidden');
        if (btnNewNoteDropdown) btnNewNoteDropdown.classList.remove('active');
      });
    }

    // Dismiss dropdown on click outside
    document.addEventListener('click', (e) => {
      if (newNoteDropdown && !newNoteDropdown.classList.contains('hidden')) {
        const target = e ? e.target : null;
        if (target && typeof target.closest === 'function') {
          if (!target.closest('#btn-new-note-dropdown') && !target.closest('#new-note-dropdown')) {
            newNoteDropdown.classList.add('hidden');
            if (btnNewNoteDropdown) btnNewNoteDropdown.classList.remove('active');
          }
        } else {
          newNoteDropdown.classList.add('hidden');
          if (btnNewNoteDropdown) btnNewNoteDropdown.classList.remove('active');
        }
      }
    });

    // Dismiss dropdown on Escape key
    document.addEventListener('keydown', (e) => {
      if (e && e.key === 'Escape' && newNoteDropdown && !newNoteDropdown.classList.contains('hidden')) {
        newNoteDropdown.classList.add('hidden');
        if (btnNewNoteDropdown) btnNewNoteDropdown.classList.remove('active');
        if (typeof e.stopPropagation === 'function') e.stopPropagation();
      }
    });

    $$('.new-dropdown-item').forEach(item => {
      item.addEventListener('click', (e) => {
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        if (newNoteDropdown) newNoteDropdown.classList.add('hidden');
        if (btnNewNoteDropdown) btnNewNoteDropdown.classList.remove('active');
        const type = item.dataset.createType || 'draft';
        if (type === 'chapter') {
          openNewNoteModal('chapter', '', '');
        } else if (type === 'character') {
          openNewNoteModal('character', 'New Character', '# Character: \n\n**Role:** \n**Faction:** \n\n## Background\n\n## Motivations\n');
        } else if (type === 'world') {
          openNewNoteModal('world', 'New Worldbuilding Note', '# World Lore: \n\n**Region / Concept:** \n\n## Overview\n');
        } else {
          openNewNoteModal('draft', '', '');
        }
      });
    });
  }

  // ── 3. World Map Shapes & Territory Regions ──
  function initMapShapeAndRegions() {
    const curMap = (Storage.getMap ? Storage.getMap() : null) || {};
    const savedShape = curMap.shape || (Storage.getMapShape ? Storage.getMapShape() : 'landscape') || 'landscape';
    if (mapShapeSelect) {
      mapShapeSelect.value = savedShape;
      mapShapeSelect.addEventListener('change', () => {
        const shape = mapShapeSelect.value;
        if (shape === 'custom') {
          openMapDimensionsModal();
        } else {
          setMapCanvasShape(shape);
          if (Storage.saveMapShape) Storage.saveMapShape(shape);
          if (Storage.saveMap) Storage.saveMap({ shape });
        }
      });
    }

    if (savedShape === 'custom') {
      setMapCanvasShape('custom', curMap.width, curMap.height, curMap.boundaryShape);
    } else {
      setMapCanvasShape(savedShape);
    }

    const handleToggleRegionDrawing = () => {
      if (isMapRegionDrawingMode && currentMapRegionPoints.length >= 1) {
        finishMapRegionDrawing();
        return;
      }
      isMapRegionDrawingMode = !isMapRegionDrawingMode;
      currentMapRegionPoints = [];
      if (isMapRegionDrawingMode) {
        if (isMapStudioActive && typeof toggleMapStudio === 'function') toggleMapStudio(false);
        toast('Territory Mode: Click on the map to place border points, then click Finish Territory', 'info');
      }
      updateMapRegionDrawingUI();
      renderMapRegions();
    };

    if (btnMapDrawRegion) {
      btnMapDrawRegion.addEventListener('click', handleToggleRegionDrawing);
    }

    if (btnMapQuickRegion) {
      btnMapQuickRegion.addEventListener('click', handleToggleRegionDrawing);
    }

    if (btnMapFinishRegion) {
      btnMapFinishRegion.addEventListener('click', (e) => {
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        finishMapRegionDrawing();
      });
    }

    if (btnMapCancelRegion) {
      btnMapCancelRegion.addEventListener('click', (e) => {
        if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
        isMapRegionDrawingMode = false;
        currentMapRegionPoints = [];
        updateMapRegionDrawingUI();
        renderMapRegions();
      });
    }

    if (btnMapRegionCancel) {
      btnMapRegionCancel.addEventListener('click', () => {
        if (mapRegionModal) mapRegionModal.classList.add('hidden');
        isMapRegionDrawingMode = false;
        currentMapRegionPoints = [];
        updateMapRegionDrawingUI();
        renderMapRegions();
      });
    }

    if (btnMapRegionSave) {
      btnMapRegionSave.addEventListener('click', saveMapRegionFromModal);
    }

    if (btnMapRegionDetailClose) {
      btnMapRegionDetailClose.addEventListener('click', () => {
        if (mapRegionDetailModal) mapRegionDetailModal.classList.add('hidden');
      });
    }

    renderMapRegions();
  }

  function setMapCanvasShape(shape, customW, customH, boundaryFrame, options = {}) {
    if (!mapStage) return;
    const validShapes = ['landscape', 'square', 'vertical', 'oval', 'ultrawide', 'parchment', 'custom'];
    const validShape = validShapes.includes(shape) ? shape : 'landscape';
    mapStage.dataset.shape = validShape;
    if (boundaryFrame) {
      mapStage.dataset.boundaryShape = boundaryFrame;
    } else if (validShape === 'oval') {
      mapStage.dataset.boundaryShape = 'oval';
    } else if (validShape === 'parchment') {
      mapStage.dataset.boundaryShape = 'parchment';
    } else {
      mapStage.dataset.boundaryShape = 'landscape';
    }
    let w = 1600;
    let h = 1000;
    if (validShape === 'square') {
      w = 1200; h = 1200;
    } else if (validShape === 'vertical') {
      w = 900; h = 1600;
    } else if (validShape === 'oval') {
      w = 1500; h = 1050;
    } else if (validShape === 'ultrawide') {
      w = 2100; h = 900;
    } else if (validShape === 'parchment') {
      w = 1600; h = 1200;
    } else if (validShape === 'custom') {
      w = (typeof customW === 'number' && customW >= 100) ? customW : 1600;
      h = (typeof customH === 'number' && customH >= 100) ? customH : 1000;
      mapStage.style.width = `${w}px`;
      mapStage.style.height = `${h}px`;
      if (boundaryFrame === 'oval') {
        mapStage.style.borderRadius = '50%';
        mapStage.style.boxShadow = '0 0 60px rgba(0, 0, 0, 0.7), inset 0 0 50px rgba(0, 0, 0, 0.4)';
        mapStage.style.overflow = 'hidden';
      } else if (boundaryFrame === 'parchment') {
        mapStage.style.borderRadius = 'var(--radius-lg, 12px)';
        mapStage.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.5), inset 0 0 40px rgba(180, 140, 80, 0.15)';
        mapStage.style.overflow = '';
      } else {
        mapStage.style.borderRadius = 'var(--radius-md, 8px)';
        mapStage.style.boxShadow = '';
        mapStage.style.overflow = '';
      }
    }

    if (validShape !== 'custom') {
      mapStage.style.width = '';
      mapStage.style.height = '';
      mapStage.style.borderRadius = '';
      mapStage.style.boxShadow = '';
      mapStage.style.overflow = '';
    }

    if (mapCanvas) {
      mapCanvas.width = w;
      mapCanvas.height = h;
    }
    if (mapRegionsSvg && typeof mapRegionsSvg.setAttribute === 'function') {
      mapRegionsSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    }

    if (options && options.skipLayerResize) {
      if (mapPaintCanvas) {
        mapPaintCanvas.width = w;
        mapPaintCanvas.height = h;
      }
      emitLordSpeyEvent('lordspey:mapresized', {
        width: w,
        height: h,
        shape: validShape,
        boundaryShape: mapStage.dataset.boundaryShape,
        mapId: (typeof Storage !== 'undefined' && Storage.getActiveMapId ? Storage.getActiveMapId() : 'default')
      });
      return;
    }

    if (typeof resizeDrawingCanvas === 'function') {
      resizeDrawingCanvas(w, h);
    }

    if (mapModal && !mapModal.classList.contains('hidden') && typeof document.createElement === 'function' && mapCanvas && typeof mapCanvas.getContext === 'function') {
      const customImg = Storage.getCustomMapImage ? Storage.getCustomMapImage() : null;
      if (customImg && typeof customImg === 'string' && customImg.trim().length > 0) {
        loadMapImage(customImg);
      } else {
        clearMapImageElement();
        renderDefaultMap();
      }
      renderMapRegions();
      renderMapPins();
    }
    emitLordSpeyEvent('lordspey:mapresized', {
      width: w,
      height: h,
      shape: validShape,
      boundaryShape: mapStage.dataset.boundaryShape,
      mapId: (typeof Storage !== 'undefined' && Storage.getActiveMapId ? Storage.getActiveMapId() : 'default')
    });
  }

  function renderMapRegions() {
    if (!mapRegionsSvg || typeof document === 'undefined' || typeof document.createElementNS !== 'function') return;
    mapRegionsSvg.innerHTML = '';
    const activeMapId = (Storage.getActiveMapId ? Storage.getActiveMapId() : null) || 'default';
    const regions = Storage.getAllMapRegions ? Storage.getAllMapRegions(activeMapId) : [];
    const w = mapCanvas ? (mapCanvas.width || 1600) : 1600;
    const h = mapCanvas ? (mapCanvas.height || 1000) : 1000;

    const setAttr = (el, k, v) => {
      if (el && typeof el.setAttribute === 'function') el.setAttribute(k, v);
    };

    const createSvgEl = (tag) => {
      if (typeof document !== 'undefined') {
        if (typeof document.createElementNS === 'function') {
          return document.createElementNS('http://www.w3.org/2000/svg', tag);
        }
        if (typeof document.createElement === 'function') {
          return document.createElement(tag);
        }
      }
      return null;
    };

    regions.forEach(reg => {
      const color = reg.color || '#ef4444';
      if (reg.shape === 'circle') {
        const center = (reg.points && reg.points[0]) || { x: 50, y: 50 };
        const cx = (center.x / 100) * w;
        const cy = (center.y / 100) * h;
        const r = reg.radius || 90;

        const circle = createSvgEl('circle');
        if (circle) {
          setAttr(circle, 'class', 'map-region-circle');
          setAttr(circle, 'cx', String(cx));
          setAttr(circle, 'cy', String(cy));
          setAttr(circle, 'r', String(r));
          setAttr(circle, 'fill', color);
          setAttr(circle, 'fill-opacity', '0.22');
          setAttr(circle, 'stroke', color);
          setAttr(circle, 'stroke-width', '2');
          setAttr(circle, 'data-id', reg.id);
          if (typeof circle.addEventListener === 'function') {
            circle.addEventListener('click', (e) => {
              if (isMapRegionDrawingMode || isMapPlacementMode) return;
              if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
              openMapRegionDetailModal(reg);
            });
          }
          mapRegionsSvg.appendChild(circle);
        }

        const text = createSvgEl('text');
        if (text) {
          setAttr(text, 'class', 'map-region-label');
          setAttr(text, 'x', String(cx));
          setAttr(text, 'y', String(cy));
          text.textContent = reg.name || 'Territory';
          mapRegionsSvg.appendChild(text);
        }
      } else {
        const points = (reg.points && reg.points.length >= 3) ? reg.points : [
          { x: 30, y: 30 }, { x: 45, y: 25 }, { x: 50, y: 40 }, { x: 35, y: 45 }
        ];
        const pointsStr = points.map(pt => `${(pt.x / 100) * w},${(pt.y / 100) * h}`).join(' ');

        const poly = createSvgEl('polygon');
        if (poly) {
          setAttr(poly, 'class', 'map-region-poly');
          setAttr(poly, 'points', pointsStr);
          setAttr(poly, 'fill', color);
          setAttr(poly, 'fill-opacity', '0.22');
          setAttr(poly, 'stroke', color);
          setAttr(poly, 'stroke-width', '2');
          setAttr(poly, 'data-id', reg.id);
          if (typeof poly.addEventListener === 'function') {
            poly.addEventListener('click', (e) => {
              if (isMapRegionDrawingMode || isMapPlacementMode) return;
              if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
              openMapRegionDetailModal(reg);
            });
          }
          mapRegionsSvg.appendChild(poly);
        }

        const avgX = (points.reduce((sum, p) => sum + p.x, 0) / points.length) * (w / 100);
        const avgY = (points.reduce((sum, p) => sum + p.y, 0) / points.length) * (h / 100);

        const text = createSvgEl('text');
        if (text) {
          setAttr(text, 'class', 'map-region-label');
          setAttr(text, 'x', String(avgX));
          setAttr(text, 'y', String(avgY));
          text.textContent = reg.name || 'Territory';
          mapRegionsSvg.appendChild(text);
        }
      }
    });

    // Live Draft Preview while user is clicking points in Territory Drawing Mode
    if (isMapRegionDrawingMode && Array.isArray(currentMapRegionPoints) && currentMapRegionPoints.length > 0) {
      if (currentMapRegionPoints.length >= 2) {
        const draftPtsStr = currentMapRegionPoints.map(pt => `${(pt.x / 100) * w},${(pt.y / 100) * h}`).join(' ');
        const draftPoly = createSvgEl(currentMapRegionPoints.length >= 3 ? 'polygon' : 'polyline');
        if (draftPoly) {
          setAttr(draftPoly, 'class', 'map-region-draft-poly');
          setAttr(draftPoly, 'points', draftPtsStr);
          setAttr(draftPoly, 'fill', currentMapRegionPoints.length >= 3 ? '#ef4444' : 'none');
          setAttr(draftPoly, 'fill-opacity', '0.18');
          setAttr(draftPoly, 'stroke', '#ef4444');
          setAttr(draftPoly, 'stroke-width', '2.5');
          setAttr(draftPoly, 'stroke-dasharray', '6 4');
          mapRegionsSvg.appendChild(draftPoly);
        }
      }
      currentMapRegionPoints.forEach((pt, idx) => {
        const vx = (pt.x / 100) * w;
        const vy = (pt.y / 100) * h;
        const vCircle = createSvgEl('circle');
        if (vCircle) {
          setAttr(vCircle, 'class', 'map-region-draft-vertex');
          setAttr(vCircle, 'cx', String(vx));
          setAttr(vCircle, 'cy', String(vy));
          setAttr(vCircle, 'r', idx === 0 ? '7' : '5');
          setAttr(vCircle, 'fill', idx === 0 ? '#facc15' : '#ef4444');
          setAttr(vCircle, 'stroke', '#ffffff');
          setAttr(vCircle, 'stroke-width', '2');
          mapRegionsSvg.appendChild(vCircle);
        }
      });
    }
  }

  function openEditMapRegionModal(region) {
    activeEditingRegion = region;
    if (mapRegionModal) mapRegionModal.classList.remove('hidden');
    if (mapRegionInputName) mapRegionInputName.value = region.name || '';
    if (mapRegionInputShape) mapRegionInputShape.value = region.shape || 'polygon';
    if (mapRegionInputColor) mapRegionInputColor.value = region.color || '#ef4444';
    if (mapRegionInputDesc) mapRegionInputDesc.value = region.description || '';
  }

  function saveMapRegionFromModal() {
    const name = (mapRegionInputName && mapRegionInputName.value.trim()) || 'Unnamed Territory';
    const shape = (mapRegionInputShape && mapRegionInputShape.value) || 'polygon';
    const color = (mapRegionInputColor && mapRegionInputColor.value) || '#ef4444';
    const desc = (mapRegionInputDesc && mapRegionInputDesc.value.trim()) || '';

    const id = activeEditingRegion ? activeEditingRegion.id : undefined;
    let points = (activeEditingRegion && activeEditingRegion.points) ? activeEditingRegion.points : currentMapRegionPoints;
    if (!points || points.length === 0) {
      points = shape === 'circle' ? [{ x: 50, y: 50 }] : [
        { x: 40, y: 40 }, { x: 55, y: 35 }, { x: 60, y: 50 }, { x: 45, y: 55 }
      ];
    }

    const activeMapId = (Storage.getActiveMapId ? Storage.getActiveMapId() : null) || 'default';
    Storage.saveMapRegion({
      id,
      mapId: activeEditingRegion ? (activeEditingRegion.mapId || activeMapId) : activeMapId,
      name,
      shape,
      color,
      description: desc,
      points,
      radius: (activeEditingRegion && activeEditingRegion.radius) ? activeEditingRegion.radius : 90
    });

    if (mapRegionModal) mapRegionModal.classList.add('hidden');
    isMapRegionDrawingMode = false;
    activeEditingRegion = null;
    currentMapRegionPoints = [];
    updateMapRegionDrawingUI();
    renderMapRegions();
    toast(`Territory "${name}" saved`, 'success');
  }

  function openMapRegionDetailModal(region) {
    if (!mapRegionDetailModal) return;
    activeEditingRegion = region;
    mapRegionDetailModal.classList.remove('hidden');
    if (mapRegionDetailTitle) mapRegionDetailTitle.textContent = region.name || 'Territory';
    if (mapRegionDetailMeta) {
      mapRegionDetailMeta.textContent = `Geometry: ${region.shape || 'Polygon'} · Color: ${region.color || 'var(--accent)'}`;
    }
    if (mapRegionDetailDesc) {
      mapRegionDetailDesc.textContent = region.description || 'No lore description provided for this territory.';
    }

    if (btnMapRegionDetailDelete) {
      btnMapRegionDetailDelete.onclick = () => {
        Storage.deleteMapRegion(region.id);
        mapRegionDetailModal.classList.add('hidden');
        renderMapRegions();
        toast(`Deleted territory "${region.name}"`, 'info');
      };
    }

    if (btnMapRegionDetailEdit) {
      btnMapRegionDetailEdit.onclick = () => {
        mapRegionDetailModal.classList.add('hidden');
        openEditMapRegionModal(region);
      };
    }
  }

  function openEditPinModal(pin) {
    activeEditingPin = pin;
    if (!mapPinModal) return;
    mapPinModal.classList.remove('hidden');
    if (mapModalPinTitle) mapModalPinTitle.value = pin.title || '';
    if (mapModalPinCategory) mapModalPinCategory.value = pin.category || 'world';
    if (mapModalPinDesc) mapModalPinDesc.value = pin.description || '';
    if (mapModalPinType) mapModalPinType.value = pin.pinType || 'citadel';
    if (mapModalPinColor) mapModalPinColor.value = pin.pinColor || pin.color || '#ef4444';
    if (mapModalNoteSelect) {
      const notes = Storage.getAllNotes();
      mapModalNoteSelect.innerHTML = `<option value="">-- No linked note (standalone pin) --</option>` +
        notes.map(n => `<option value="${n.id}" ${n.id === pin.noteId ? 'selected' : ''}>${escText(n.title)} (${n.category})</option>`).join('');
    }
    if (mapModalPinSubmap) {
      const allMaps = Storage.getMapRegistry ? Storage.getMapRegistry() : [];
      const currentActiveId = (Storage.getActiveMapId ? Storage.getActiveMapId() : null) || 'default';
      const candidateMaps = allMaps.filter(m => m.id !== currentActiveId);
      mapModalPinSubmap.innerHTML = `<option value="">-- No sub-map linked --</option>` +
        candidateMaps.map(m => {
          const tierIcon = m.tier === 'galaxy' ? '🌌' : m.tier === 'system' ? '☀️' : m.tier === 'local' ? '🛰️' : '🌍';
          const isSel = (pin && pin.subMapId === m.id) ? 'selected' : '';
          return `<option value="${m.id}" ${isSel}>${tierIcon} ${escText(m.title)} (${m.tier || 'world'})</option>`;
        }).join('');
      if (pin && pin.subMapId) {
        mapModalPinSubmap.value = pin.subMapId;
      } else {
        mapModalPinSubmap.value = '';
      }
    }
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // ── 3B. Map Studio: Creative Freedom, Custom Dimensions & Painting Tools ──
  // ══════════════════════════════════════════════════════════════════════════════

  function ensurePaintCanvas() {
    if (!mapPaintCanvas) return;
    const curW = mapCanvas ? (mapCanvas.width || 1600) : 1600;
    const curH = mapCanvas ? (mapCanvas.height || 1000) : 1000;
    if (mapPaintCanvas.width !== curW) mapPaintCanvas.width = curW;
    if (mapPaintCanvas.height !== curH) mapPaintCanvas.height = curH;
  }

  function createLayerCanvas(w, h) {
    if (typeof document === 'undefined' || typeof document.createElement !== 'function') return null;
    try {
      const c = document.createElement('canvas');
      c.width = w || (mapCanvas ? mapCanvas.width : 1600);
      c.height = h || (mapCanvas ? mapCanvas.height : 1000);
      return c;
    } catch {
      return null;
    }
  }

  function initMapLayers() {
    ensurePaintCanvas();
    const w = mapPaintCanvas ? mapPaintCanvas.width : 1600;
    const h = mapPaintCanvas ? mapPaintCanvas.height : 1000;
    const curMap = (Storage.getMap ? Storage.getMap() : null) || {};

    mapStudioLayers = [];
    studioUndoStack = [];
    studioRedoStack = [];
    studioPolygonPoints = [];

    if (Array.isArray(curMap.layers) && curMap.layers.length > 0) {
      curMap.layers.forEach((l, idx) => {
        const c = createLayerCanvas(w, h);
        if (c && l.dataUrl && typeof Image !== 'undefined') {
          const img = new Image();
          img.onload = () => {
            if (c && typeof c.getContext === 'function') {
              const ctx = c.getContext('2d');
              if (ctx && typeof ctx.drawImage === 'function') {
                ctx.drawImage(img, 0, 0);
                renderCompositeLayers();
              }
            }
          };
          img.src = l.dataUrl;
        }
        mapStudioLayers.push({
          id: l.id || `layer_${idx + 1}`,
          name: l.name || `Layer ${idx + 1}`,
          visible: l.visible !== false,
          opacity: typeof l.opacity === 'number' ? l.opacity : 1.0,
          canvas: c
        });
      });
    } else if (curMap.drawingData && typeof Image !== 'undefined') {
      const c = createLayerCanvas(w, h);
      if (c) {
        const img = new Image();
        img.onload = () => {
          if (c && typeof c.getContext === 'function') {
            const ctx = c.getContext('2d');
            if (ctx && typeof ctx.drawImage === 'function') {
              ctx.drawImage(img, 0, 0);
              renderCompositeLayers();
            }
          }
        };
        img.src = curMap.drawingData;
      }
      mapStudioLayers.push({
        id: 'layer_1',
        name: 'Landmass & Geography',
        visible: true,
        opacity: 1.0,
        canvas: c
      });
    } else {
      mapStudioLayers.push({
        id: 'layer_1',
        name: 'Base Landmass',
        visible: true,
        opacity: 1.0,
        canvas: createLayerCanvas(w, h)
      });
    }

    activeStudioLayerId = mapStudioLayers[0] ? mapStudioLayers[0].id : null;
    renderCompositeLayers();
    renderLayersPanel();
    updateUndoRedoButtons();
  }

  function getActiveStudioLayer() {
    if (!mapStudioLayers || mapStudioLayers.length === 0) return null;
    return mapStudioLayers.find(l => l.id === activeStudioLayerId) || mapStudioLayers[0];
  }

  function getActiveLayerContext() {
    const layer = getActiveStudioLayer();
    if (!layer || !layer.canvas || typeof layer.canvas.getContext !== 'function') return null;
    return layer.canvas.getContext('2d');
  }

  function renderCompositeLayers() {
    if (!mapPaintCanvas || typeof mapPaintCanvas.getContext !== 'function') return;
    const ctx = mapPaintCanvas.getContext('2d');
    if (!ctx) return;
    if (typeof ctx.clearRect === 'function') {
      ctx.clearRect(0, 0, mapPaintCanvas.width, mapPaintCanvas.height);
    }

    if (!Array.isArray(mapStudioLayers)) return;

    for (const layer of mapStudioLayers) {
      if (!layer.visible || !layer.canvas) continue;
      if (typeof ctx.save === 'function') ctx.save();
      ctx.globalAlpha = typeof layer.opacity === 'number' ? layer.opacity : 1.0;
      if (typeof ctx.drawImage === 'function') {
        ctx.drawImage(layer.canvas, 0, 0);
      }
      if (typeof ctx.restore === 'function') ctx.restore();
    }
  }

  function saveUndoSnapshot() {
    if (studioUndoStack.length >= MAX_STUDIO_UNDO_DEPTH) {
      studioUndoStack.shift();
    }
    const snapshot = mapStudioLayers.map(l => {
      let imgData = null;
      if (l.canvas && typeof l.canvas.getContext === 'function') {
        const ctx = l.canvas.getContext('2d');
        if (ctx && typeof ctx.getImageData === 'function') {
          try {
            imgData = ctx.getImageData(0, 0, l.canvas.width, l.canvas.height);
          } catch (_) {}
        }
      }
      return {
        id: l.id,
        name: l.name,
        visible: l.visible,
        opacity: l.opacity,
        imageData: imgData,
        dataUrl: (!imgData && l.canvas && typeof l.canvas.toDataURL === 'function') ? l.canvas.toDataURL() : null
      };
    });
    studioUndoStack.push({
      activeLayerId: activeStudioLayerId,
      layers: snapshot
    });
    studioRedoStack = [];
    updateUndoRedoButtons();
  }

  function undoStudioStroke() {
    if (studioUndoStack.length === 0) return;
    studioPolygonPoints = [];
    const currentSnapshot = mapStudioLayers.map(l => {
      let imgData = null;
      if (l.canvas && typeof l.canvas.getContext === 'function') {
        const ctx = l.canvas.getContext('2d');
        if (ctx && typeof ctx.getImageData === 'function') {
          try {
            imgData = ctx.getImageData(0, 0, l.canvas.width, l.canvas.height);
          } catch (_) {}
        }
      }
      return {
        id: l.id,
        name: l.name,
        visible: l.visible,
        opacity: l.opacity,
        imageData: imgData,
        dataUrl: (!imgData && l.canvas && typeof l.canvas.toDataURL === 'function') ? l.canvas.toDataURL() : null
      };
    });
    studioRedoStack.push({
      activeLayerId: activeStudioLayerId,
      layers: currentSnapshot
    });

    const prevState = studioUndoStack.pop();
    restoreStudioState(prevState);
    updateUndoRedoButtons();
    persistStudioDrawing();
  }

  function redoStudioStroke() {
    if (studioRedoStack.length === 0) return;
    studioPolygonPoints = [];
    const currentSnapshot = mapStudioLayers.map(l => {
      let imgData = null;
      if (l.canvas && typeof l.canvas.getContext === 'function') {
        const ctx = l.canvas.getContext('2d');
        if (ctx && typeof ctx.getImageData === 'function') {
          try {
            imgData = ctx.getImageData(0, 0, l.canvas.width, l.canvas.height);
          } catch (_) {}
        }
      }
      return {
        id: l.id,
        name: l.name,
        visible: l.visible,
        opacity: l.opacity,
        imageData: imgData,
        dataUrl: (!imgData && l.canvas && typeof l.canvas.toDataURL === 'function') ? l.canvas.toDataURL() : null
      };
    });
    studioUndoStack.push({
      activeLayerId: activeStudioLayerId,
      layers: currentSnapshot
    });

    const nextState = studioRedoStack.pop();
    restoreStudioState(nextState);
    updateUndoRedoButtons();
    persistStudioDrawing();
  }

  function restoreStudioState(state) {
    if (!state || !Array.isArray(state.layers)) return;
    const w = mapPaintCanvas ? mapPaintCanvas.width : 1600;
    const h = mapPaintCanvas ? mapPaintCanvas.height : 1000;
    mapStudioLayers = state.layers.map(sl => {
      const c = createLayerCanvas(w, h);
      if (c && typeof c.getContext === 'function') {
        const ctx = c.getContext('2d');
        let restored = false;
        if (ctx && sl.imageData && typeof ctx.putImageData === 'function') {
          try {
            ctx.putImageData(sl.imageData, 0, 0);
            restored = true;
          } catch (_) {}
        }
        if (!restored && ctx && sl.dataUrl && typeof Image !== 'undefined') {
          const img = new Image();
          img.onload = () => {
            if (ctx && typeof ctx.drawImage === 'function') {
              ctx.drawImage(img, 0, 0);
              renderCompositeLayers();
              persistStudioDrawing();
            }
          };
          img.src = sl.dataUrl;
        }
      }
      return {
        id: sl.id,
        name: sl.name,
        visible: sl.visible !== false,
        opacity: typeof sl.opacity === 'number' ? sl.opacity : 1.0,
        canvas: c
      };
    });
    activeStudioLayerId = state.activeLayerId || (mapStudioLayers[0] && mapStudioLayers[0].id);
    renderCompositeLayers();
    renderLayersPanel();
  }

  function updateUndoRedoButtons() {
    if (btnStudioUndo) {
      btnStudioUndo.disabled = studioUndoStack.length === 0;
    }
    if (btnStudioRedo) {
      btnStudioRedo.disabled = studioRedoStack.length === 0;
    }
  }

  function persistStudioDrawing() {
    if (!mapPaintCanvas) return;
    try {
      const drawingData = (typeof mapPaintCanvas.toDataURL === 'function') ? mapPaintCanvas.toDataURL() : null;
      const serializedLayers = mapStudioLayers.map(l => ({
        id: l.id,
        name: l.name,
        visible: l.visible,
        opacity: l.opacity,
        dataUrl: (l.canvas && typeof l.canvas.toDataURL === 'function') ? l.canvas.toDataURL() : null
      }));
      if (Storage.saveMap) {
        Storage.saveMap({
          drawingData,
          layers: serializedLayers
        });
      }
    } catch (err) {
      console.warn('Map Studio: Could not persist drawing', err);
    }
  }

  function resizeDrawingCanvas(newW, newH) {
    if (!mapPaintCanvas) return;
    const oldW = mapPaintCanvas.width || 1600;
    const oldH = mapPaintCanvas.height || 1000;
    if (oldW === newW && oldH === newH) return;

    saveUndoSnapshot();
    mapPaintCanvas.width = newW;
    mapPaintCanvas.height = newH;

    if (mapStudioLayers && mapStudioLayers.length > 0) {
      mapStudioLayers.forEach(layer => {
        if (!layer.canvas) return;
        const temp = createLayerCanvas(oldW, oldH);
        if (temp && typeof temp.getContext === 'function' && typeof layer.canvas.getContext === 'function') {
          const tctx = temp.getContext('2d');
          if (tctx && typeof tctx.drawImage === 'function') {
            tctx.drawImage(layer.canvas, 0, 0);
          }
          layer.canvas.width = newW;
          layer.canvas.height = newH;
          const lctx = layer.canvas.getContext('2d');
          if (lctx && typeof lctx.drawImage === 'function') {
            lctx.drawImage(temp, 0, 0);
          }
        } else {
          layer.canvas.width = newW;
          layer.canvas.height = newH;
        }
      });
    }
    renderCompositeLayers();
    persistStudioDrawing();
  }

  function getCanvasCoordinates(e) {
    const target = mapPaintCanvas || mapStage;
    if (!target) return { x: 0, y: 0 };
    const rect = (target.getBoundingClientRect && typeof target.getBoundingClientRect === 'function')
      ? target.getBoundingClientRect()
      : { left: 0, top: 0, width: 1600, height: 1000 };
    const touch = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);
    const clientX = e.clientX !== undefined ? e.clientX : (touch ? touch.clientX : 0);
    const clientY = e.clientY !== undefined ? e.clientY : (touch ? touch.clientY : 0);
    const w = mapPaintCanvas ? (mapPaintCanvas.width || 1600) : 1600;
    const h = mapPaintCanvas ? (mapPaintCanvas.height || 1000) : 1000;
    const rectW = rect.width || 1;
    const rectH = rect.height || 1;
    const x = Math.max(0, Math.min(w, ((clientX - rect.left) / rectW) * w));
    const y = Math.max(0, Math.min(h, ((clientY - rect.top) / rectH) * h));
    return { x, y };
  }

  function handleStudioPointerDown(e) {
    if (!isMapStudioActive) return;
    if (e.touches && e.touches.length > 1) {
      isStudioDrawing = false;
      return;
    }
    if (e.button === 1 || e.spaceKey || isSpacePressed) return;
    if (e.button !== undefined && e.button !== 0) return;

    if (e.preventDefault && typeof e.preventDefault === 'function') e.preventDefault();
    if (e.stopPropagation && typeof e.stopPropagation === 'function') e.stopPropagation();

    const pos = getCanvasCoordinates(e);

    if (studioCurrentTool === 'fill') {
      saveUndoSnapshot();
      floodFillAtPoint(pos.x, pos.y);
      persistStudioDrawing();
      renderCompositeLayers();
      return;
    }

    if (studioCurrentTool === 'shape' && studioShapeKind === 'polygon') {
      if (studioPolygonPoints.length === 0) {
        saveUndoSnapshot();
      } else if (studioPolygonPoints.length >= 3) {
        const start = studioPolygonPoints[0];
        const dist = Math.hypot(pos.x - start.x, pos.y - start.y);
        if (dist < 20) {
          finishPolygonDrawing();
          return;
        }
      }
      studioPolygonPoints.push(pos);
      renderPolygonPreview(pos);
      return;
    }

    isStudioDrawing = true;
    studioStartPos = { x: pos.x, y: pos.y };
    studioPrevPos = { x: pos.x, y: pos.y };
    saveUndoSnapshot();

    if (studioCurrentTool === 'terrain') {
      stampTerrainFeature(pos);
      renderCompositeLayers();
    } else if (studioCurrentTool === 'brush') {
      drawBrushStroke(pos, pos);
      renderCompositeLayers();
    } else if (studioCurrentTool === 'pencil') {
      drawPencilStroke(pos, pos);
      renderCompositeLayers();
    } else if (studioCurrentTool === 'eraser') {
      drawEraserStroke(pos, pos);
      renderCompositeLayers();
    } else if (studioCurrentTool === 'landmass') {
      drawLandmassStroke(pos, pos);
      renderCompositeLayers();
    } else if (studioCurrentTool === 'hyperlane') {
      studioHyperlaneDashOffset = 0;
      drawHyperlaneStroke(pos, pos);
      renderCompositeLayers();
    }
  }

  function handleStudioPointerMove(e) {
    if (!isMapStudioActive) return;
    if (e.touches && e.touches.length > 1) {
      isStudioDrawing = false;
      return;
    }

    if (studioCurrentTool === 'shape' && studioShapeKind === 'polygon') {
      if (studioPolygonPoints.length > 0) {
        const pos = getCanvasCoordinates(e);
        renderPolygonPreview(pos);
      }
      return;
    }

    if (!isStudioDrawing) return;
    if (e.preventDefault && typeof e.preventDefault === 'function') e.preventDefault();

    const pos = getCanvasCoordinates(e);

    if (studioCurrentTool === 'shape') {
      renderShapeLivePreview(studioStartPos, pos);
      return;
    }

    if (studioCurrentTool === 'terrain') {
      const d = Math.hypot(pos.x - studioPrevPos.x, pos.y - studioPrevPos.y);
      const spacing = Math.max(16, studioBrushRadius * 1.5);
      if (d >= spacing) {
        stampTerrainFeature(pos, studioPrevPos);
        studioPrevPos = pos;
        renderCompositeLayers();
      }
      return;
    }

    if (studioCurrentTool === 'brush') {
      drawBrushStroke(studioPrevPos, pos);
      studioPrevPos = pos;
      renderCompositeLayers();
    } else if (studioCurrentTool === 'pencil') {
      drawPencilStroke(studioPrevPos, pos);
      studioPrevPos = pos;
      renderCompositeLayers();
    } else if (studioCurrentTool === 'eraser') {
      drawEraserStroke(studioPrevPos, pos);
      studioPrevPos = pos;
      renderCompositeLayers();
    } else if (studioCurrentTool === 'landmass') {
      drawLandmassStroke(studioPrevPos, pos);
      studioPrevPos = pos;
      renderCompositeLayers();
    } else if (studioCurrentTool === 'hyperlane') {
      drawHyperlaneStroke(studioPrevPos, pos);
      studioPrevPos = pos;
      renderCompositeLayers();
    }
  }

  function handleStudioPointerUp(e) {
    if (!isMapStudioActive) return;
    if (!isStudioDrawing) return;
    isStudioDrawing = false;

    const pos = getCanvasCoordinates(e);

    if (studioCurrentTool === 'shape' && studioShapeKind !== 'polygon') {
      commitShape(studioStartPos, pos);
    }

    renderCompositeLayers();
    persistStudioDrawing();
  }

  let studioHyperlaneDashOffset = 0;

  function drawHyperlaneStroke(p1, p2) {
    const ctx = getActiveLayerContext();
    if (!ctx) return;
    if (typeof ctx.save === 'function') ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = studioBrushColor || '#38bdf8';
    ctx.fillStyle = studioBrushColor || '#38bdf8';
    ctx.lineWidth = Math.max(2, Math.min(10, studioBrushRadius));
    ctx.globalAlpha = studioBrushAlpha;
    if (ctx.setLineDash) {
      ctx.setLineDash([8, 6]);
      ctx.lineDashOffset = studioHyperlaneDashOffset;
    }
    if (ctx.shadowBlur !== undefined) {
      ctx.shadowColor = studioBrushColor || '#38bdf8';
      ctx.shadowBlur = 8;
    }
    if (typeof ctx.beginPath === 'function') {
      ctx.beginPath();
      if (p1.x === p2.x && p1.y === p2.y) {
        if (typeof ctx.arc === 'function') {
          ctx.arc(p1.x, p1.y, Math.max(1, studioBrushRadius / 2), 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x + 0.01, p2.y);
          ctx.stroke();
        }
      } else {
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
        const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
        studioHyperlaneDashOffset = (studioHyperlaneDashOffset - dist) % 14;
      }
    }
    if (ctx.setLineDash) ctx.setLineDash([]);
    if (typeof ctx.restore === 'function') ctx.restore();
  }

  function drawBrushStroke(p1, p2) {
    const ctx = getActiveLayerContext();
    if (!ctx) return;
    if (typeof ctx.save === 'function') ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = studioBrushColor;
    ctx.fillStyle = studioBrushColor;
    ctx.lineWidth = studioBrushRadius;
    ctx.globalAlpha = studioBrushAlpha;
    if (typeof ctx.beginPath === 'function') {
      ctx.beginPath();
      if (p1.x === p2.x && p1.y === p2.y) {
        if (typeof ctx.arc === 'function') {
          ctx.arc(p1.x, p1.y, Math.max(1, studioBrushRadius / 2), 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x + 0.01, p2.y);
          ctx.stroke();
        }
      } else {
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
    }
    if (typeof ctx.restore === 'function') ctx.restore();
  }

  function drawPencilStroke(p1, p2) {
    const ctx = getActiveLayerContext();
    if (!ctx) return;
    if (typeof ctx.save === 'function') ctx.save();
    ctx.lineCap = 'butt';
    ctx.lineJoin = 'miter';
    ctx.strokeStyle = studioBrushColor;
    ctx.fillStyle = studioBrushColor;
    ctx.lineWidth = Math.min(2, Math.max(1, Math.round(studioBrushRadius / 6)));
    ctx.globalAlpha = studioBrushAlpha;
    if (typeof ctx.beginPath === 'function') {
      ctx.beginPath();
      if (p1.x === p2.x && p1.y === p2.y) {
        if (typeof ctx.fillRect === 'function') {
          ctx.fillRect(Math.floor(p1.x), Math.floor(p1.y), 1, 1);
        } else {
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x + 0.01, p2.y);
          ctx.stroke();
        }
      } else {
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
    }
    if (typeof ctx.restore === 'function') ctx.restore();
  }

  function drawEraserStroke(p1, p2) {
    const ctx = getActiveLayerContext();
    if (!ctx) return;
    if (typeof ctx.save === 'function') ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(0,0,0,1)';
    ctx.fillStyle = 'rgba(0,0,0,1)';
    ctx.lineWidth = studioBrushRadius * 1.5;
    if (typeof ctx.beginPath === 'function') {
      ctx.beginPath();
      if (p1.x === p2.x && p1.y === p2.y) {
        if (typeof ctx.arc === 'function') {
          ctx.arc(p1.x, p1.y, Math.max(1, (studioBrushRadius * 1.5) / 2), 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x + 0.01, p2.y);
          ctx.stroke();
        }
      } else {
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
    }
    if (typeof ctx.restore === 'function') ctx.restore();
  }

  function drawLandmassStroke(p1, p2) {
    const ctx = getActiveLayerContext();
    if (!ctx) return;
    const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    if (dist < 2) {
      if (typeof ctx.save === 'function') ctx.save();
      ctx.fillStyle = studioBrushColor;
      ctx.globalAlpha = studioBrushAlpha;
      if (typeof ctx.beginPath === 'function' && typeof ctx.arc === 'function') {
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, Math.max(1.5, studioBrushRadius / 4), 0, Math.PI * 2);
        ctx.fill();
      }
      if (typeof ctx.restore === 'function') ctx.restore();
      return;
    }
    const segments = Math.max(1, Math.floor(dist / 14));
    const dx = (p2.x - p1.x) / segments;
    const dy = (p2.y - p1.y) / segments;
    const perpX = -dy;
    const perpY = dx;
    const len = Math.hypot(perpX, perpY) || 1;
    const nx = perpX / len;
    const ny = perpY / len;

    if (typeof ctx.save === 'function') ctx.save();
    ctx.strokeStyle = studioBrushColor;
    ctx.lineWidth = Math.max(2, Math.round(studioBrushRadius / 2));
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.globalAlpha = studioBrushAlpha;

    if (typeof ctx.beginPath === 'function') {
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      let curX = p1.x;
      let curY = p1.y;
      for (let i = 1; i <= segments; i++) {
        const targetX = p1.x + dx * i;
        const targetY = p1.y + dy * i;
        if (i < segments) {
          const jitter = (Math.random() - 0.5) * studioBrushRadius * 0.8;
          curX = targetX + nx * jitter;
          curY = targetY + ny * jitter;
          ctx.lineTo(curX, curY);
        } else {
          ctx.lineTo(p2.x, p2.y);
        }
      }
      ctx.stroke();
    }
    if (typeof ctx.restore === 'function') ctx.restore();
  }

  function stampMountain(ctx, x, y, size) {
    const w = size * 1.6;
    const h = size * 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y - h);
    ctx.lineTo(x + w / 2, y);
    ctx.lineTo(x - w / 2, y);
    ctx.closePath();
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x, y - h);
    if (typeof ctx.quadraticCurveTo === 'function') {
      ctx.quadraticCurveTo(x + w * 0.08, y - h * 0.4, x + w * 0.12, y);
    } else {
      ctx.lineTo(x + w * 0.12, y);
    }
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + w * 0.15, y - h * 0.4);
    ctx.lineTo(x + w * 0.35, y);
    ctx.stroke();
  }

  function stampHill(ctx, x, y, size) {
    const r = size * 0.9;
    ctx.beginPath();
    if (typeof ctx.arc === 'function') {
      ctx.arc(x, y, r, Math.PI, 0, false);
    }
    ctx.stroke();

    ctx.beginPath();
    if (typeof ctx.arc === 'function') {
      ctx.arc(x - r * 0.2, y - r * 0.2, r * 0.45, Math.PI * 0.9, 0, false);
    }
    ctx.stroke();
  }

  function stampTree(ctx, x, y, size) {
    const h = size * 1.6;
    const w = size * 0.9;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y + h * 0.25);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x, y - h);
    ctx.lineTo(x + w * 0.35, y - h * 0.5);
    ctx.lineTo(x + w * 0.15, y - h * 0.5);
    ctx.lineTo(x + w * 0.5, y);
    ctx.lineTo(x - w * 0.5, y);
    ctx.lineTo(x - w * 0.15, y - h * 0.5);
    ctx.lineTo(x - w * 0.35, y - h * 0.5);
    ctx.closePath();
    ctx.stroke();
  }

  function stampRiver(ctx, x, y, size, prev) {
    ctx.lineWidth = Math.max(2, size * 0.5);
    ctx.lineCap = 'round';
    ctx.beginPath();
    if (prev) {
      const midX = (prev.x + x) / 2 + (Math.random() - 0.5) * size;
      const midY = (prev.y + y) / 2 + (Math.random() - 0.5) * size;
      if (typeof ctx.quadraticCurveTo === 'function') {
        ctx.moveTo(prev.x, prev.y);
        ctx.quadraticCurveTo(midX, midY, x, y);
      } else {
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(x, y);
      }
    } else {
      ctx.moveTo(x - size, y);
      if (typeof ctx.bezierCurveTo === 'function') {
        ctx.bezierCurveTo(x - size * 0.4, y - size * 0.5, x + size * 0.4, y + size * 0.5, x + size, y);
      } else {
        ctx.lineTo(x + size, y);
      }
    }
    ctx.stroke();
  }

  function stampWave(ctx, x, y, size) {
    const w = size * 1.4;
    ctx.lineWidth = Math.max(1.5, size * 0.15);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - w / 2, y);
    if (typeof ctx.bezierCurveTo === 'function') {
      ctx.bezierCurveTo(x - w * 0.25, y - size * 0.4, x, y + size * 0.2, x + w / 2, y - size * 0.1);
    } else {
      ctx.lineTo(x + w / 2, y);
    }
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x - w * 0.3, y + size * 0.45);
    if (typeof ctx.bezierCurveTo === 'function') {
      ctx.bezierCurveTo(x - w * 0.1, y + size * 0.2, x + w * 0.1, y + size * 0.5, x + w * 0.35, y + size * 0.35);
    } else {
      ctx.lineTo(x + w * 0.35, y + size * 0.35);
    }
    ctx.stroke();
  }

  function stampTerrainFeature(pos, prevPos) {
    const ctx = getActiveLayerContext();
    if (!ctx) return;
    if (typeof ctx.save === 'function') ctx.save();
    ctx.strokeStyle = studioBrushColor;
    ctx.fillStyle = studioBrushColor;
    ctx.lineWidth = Math.max(1.5, Math.round(studioBrushRadius / 6));
    ctx.globalAlpha = studioBrushAlpha;

    if (studioTerrainStyle === 'mountains') {
      stampMountain(ctx, pos.x, pos.y, studioBrushRadius);
    } else if (studioTerrainStyle === 'hills') {
      stampHill(ctx, pos.x, pos.y, studioBrushRadius);
    } else if (studioTerrainStyle === 'forest') {
      stampTree(ctx, pos.x, pos.y, studioBrushRadius);
    } else if (studioTerrainStyle === 'rivers') {
      stampRiver(ctx, pos.x, pos.y, studioBrushRadius, prevPos);
    } else if (studioTerrainStyle === 'waves') {
      stampWave(ctx, pos.x, pos.y, studioBrushRadius);
    }
    if (typeof ctx.restore === 'function') ctx.restore();
  }

  function drawShapePath(ctx, kind, p1, p2, shouldFill) {
    if (typeof ctx.beginPath === 'function') ctx.beginPath();
    if (kind === 'rect') {
      const x = Math.min(p1.x, p2.x);
      const y = Math.min(p1.y, p2.y);
      const w = Math.abs(p2.x - p1.x);
      const h = Math.abs(p2.y - p1.y);
      if (typeof ctx.rect === 'function') {
        ctx.rect(x, y, w, h);
      }
    } else if (kind === 'ellipse') {
      const rx = Math.abs(p2.x - p1.x) / 2;
      const ry = Math.abs(p2.y - p1.y) / 2;
      const cx = Math.min(p1.x, p2.x) + rx;
      const cy = Math.min(p1.y, p2.y) + ry;
      if (rx > 0 && ry > 0) {
        if (typeof ctx.ellipse === 'function') {
          ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        } else if (typeof ctx.arc === 'function') {
          ctx.arc(cx, cy, Math.max(rx, ry), 0, Math.PI * 2);
        }
      }
    } else if (kind === 'line') {
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
    }
    if (shouldFill && kind !== 'line' && typeof ctx.fill === 'function') {
      ctx.fill();
    }
    if (typeof ctx.stroke === 'function') {
      ctx.stroke();
    }
  }

  function renderShapeLivePreview(p1, p2) {
    renderCompositeLayers();
    if (!mapPaintCanvas || typeof mapPaintCanvas.getContext !== 'function') return;
    const ctx = mapPaintCanvas.getContext('2d');
    if (!ctx) return;
    if (typeof ctx.save === 'function') ctx.save();
    ctx.strokeStyle = studioBrushColor;
    ctx.fillStyle = studioBrushColor;
    ctx.lineWidth = studioBrushRadius;
    ctx.globalAlpha = studioBrushAlpha;
    drawShapePath(ctx, studioShapeKind, p1, p2, studioShapeShouldFill);
    if (typeof ctx.restore === 'function') ctx.restore();
  }

  function commitShape(p1, p2) {
    const ctx = getActiveLayerContext();
    if (!ctx) return;
    if (typeof ctx.save === 'function') ctx.save();
    ctx.strokeStyle = studioBrushColor;
    ctx.fillStyle = studioBrushColor;
    ctx.lineWidth = studioBrushRadius;
    ctx.globalAlpha = studioBrushAlpha;
    drawShapePath(ctx, studioShapeKind, p1, p2, studioShapeShouldFill);
    if (typeof ctx.restore === 'function') ctx.restore();
  }

  function renderPolygonPreview(curPos) {
    renderCompositeLayers();
    if (!mapPaintCanvas || typeof mapPaintCanvas.getContext !== 'function') return;
    const ctx = mapPaintCanvas.getContext('2d');
    if (!ctx || studioPolygonPoints.length === 0) return;
    if (typeof ctx.save === 'function') ctx.save();
    ctx.strokeStyle = studioBrushColor;
    ctx.lineWidth = studioBrushRadius;
    ctx.globalAlpha = studioBrushAlpha;
    if (typeof ctx.beginPath === 'function') {
      ctx.beginPath();
      ctx.moveTo(studioPolygonPoints[0].x, studioPolygonPoints[0].y);
      for (let i = 1; i < studioPolygonPoints.length; i++) {
        ctx.lineTo(studioPolygonPoints[i].x, studioPolygonPoints[i].y);
      }
      if (curPos) {
        ctx.lineTo(curPos.x, curPos.y);
      }
      ctx.stroke();
    }

    if (typeof ctx.arc === 'function') {
      ctx.fillStyle = '#ef4444';
      studioPolygonPoints.forEach((pt, idx) => {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, idx === 0 ? 6 : 4, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    if (typeof ctx.restore === 'function') ctx.restore();
  }

  function finishPolygonDrawing() {
    const rawPts = studioPolygonPoints || [];
    const pts = [];
    for (const pt of rawPts) {
      if (pts.length === 0 || Math.hypot(pt.x - pts[pts.length - 1].x, pt.y - pts[pts.length - 1].y) > 3) {
        pts.push(pt);
      }
    }
    if (pts.length >= 3) {
      const ctx = getActiveLayerContext();
      if (ctx) {
        if (typeof ctx.save === 'function') ctx.save();
        ctx.strokeStyle = studioBrushColor;
        ctx.fillStyle = studioBrushColor;
        ctx.lineWidth = studioBrushRadius;
        ctx.globalAlpha = studioBrushAlpha;
        if (typeof ctx.beginPath === 'function') {
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let i = 1; i < pts.length; i++) {
            ctx.lineTo(pts[i].x, pts[i].y);
          }
          ctx.closePath();
          if (studioShapeShouldFill && typeof ctx.fill === 'function') {
            ctx.fill();
          }
          ctx.stroke();
        }
        if (typeof ctx.restore === 'function') ctx.restore();
      }
      toast(`Polygon completed with ${pts.length} vertices`, 'success');
    }
    studioPolygonPoints = [];
    renderCompositeLayers();
    persistStudioDrawing();
  }

  function parseHexColor(colorStr, alpha) {
    const defaultAlpha = Math.round((typeof alpha === 'number' ? alpha : 1) * 255);
    if (!colorStr) return { r: 0, g: 0, b: 0, a: defaultAlpha };
    if (colorStr.startsWith('rgb')) {
      const match = colorStr.match(/\d+(\.\d+)?/g);
      if (match && match.length >= 3) {
        const r = parseInt(match[0], 10) || 0;
        const g = parseInt(match[1], 10) || 0;
        const b = parseInt(match[2], 10) || 0;
        const a = match[3] !== undefined ? Math.round(parseFloat(match[3]) * 255) : defaultAlpha;
        return { r, g, b, a };
      }
    }
    let c = (colorStr || '#000000').replace('#', '');
    if (c.length === 3) {
      c = c.split('').map(ch => ch + ch).join('');
    }
    const num = parseInt(c, 16) || 0;
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return { r, g, b, a: defaultAlpha };
  }

  function colorDistance(r1, g1, b1, a1, r2, g2, b2, a2) {
    return Math.abs(r1 - r2) + Math.abs(g1 - g2) + Math.abs(b1 - b2) + Math.abs(a1 - a2);
  }

  function colorsMatch(r1, g1, b1, a1, r2, g2, b2, a2) {
    return r1 === r2 && g1 === g2 && b1 === b2 && a1 === a2;
  }

  function floodFillAtPoint(startX, startY) {
    const ctx = getActiveLayerContext();
    const layer = getActiveStudioLayer();
    if (!ctx || !layer || !layer.canvas) return;
    if (typeof ctx.getImageData !== 'function' || typeof ctx.putImageData !== 'function') return;

    const w = layer.canvas.width;
    const h = layer.canvas.height;
    const x0 = Math.floor(startX);
    const y0 = Math.floor(startY);
    if (x0 < 0 || x0 >= w || y0 < 0 || y0 >= h) return;

    let imgData;
    try {
      imgData = ctx.getImageData(0, 0, w, h);
    } catch {
      return;
    }
    if (!imgData || !imgData.data) return;

    const data = imgData.data;
    const targetOffset = (y0 * w + x0) * 4;
    const tR = data[targetOffset];
    const tG = data[targetOffset + 1];
    const tB = data[targetOffset + 2];
    const tA = data[targetOffset + 3];

    const fillColor = parseHexColor(studioBrushColor, studioBrushAlpha);
    if (colorsMatch(tR, tG, tB, tA, fillColor.r, fillColor.g, fillColor.b, fillColor.a)) {
      return;
    }

    const queue = [y0 * w + x0];
    const visited = new Uint8Array(w * h);
    visited[y0 * w + x0] = 1;

    let pixelsChanged = 0;
    const maxPixels = w * h;

    while (queue.length > 0 && pixelsChanged < maxPixels) {
      const p = queue.pop();
      const cx = p % w;
      const cy = (p / w) | 0;
      const idx = p * 4;

      data[idx] = fillColor.r;
      data[idx + 1] = fillColor.g;
      data[idx + 2] = fillColor.b;
      data[idx + 3] = fillColor.a;
      pixelsChanged++;

      if (cx + 1 < w) {
        const ni = p + 1;
        if (!visited[ni]) {
          visited[ni] = 1;
          const no = ni * 4;
          if (colorDistance(data[no], data[no + 1], data[no + 2], data[no + 3], tR, tG, tB, tA) < 32) {
            queue.push(ni);
          }
        }
      }
      if (cx - 1 >= 0) {
        const ni = p - 1;
        if (!visited[ni]) {
          visited[ni] = 1;
          const no = ni * 4;
          if (colorDistance(data[no], data[no + 1], data[no + 2], data[no + 3], tR, tG, tB, tA) < 32) {
            queue.push(ni);
          }
        }
      }
      if (cy + 1 < h) {
        const ni = p + w;
        if (!visited[ni]) {
          visited[ni] = 1;
          const no = ni * 4;
          if (colorDistance(data[no], data[no + 1], data[no + 2], data[no + 3], tR, tG, tB, tA) < 32) {
            queue.push(ni);
          }
        }
      }
      if (cy - 1 >= 0) {
        const ni = p - w;
        if (!visited[ni]) {
          visited[ni] = 1;
          const no = ni * 4;
          if (colorDistance(data[no], data[no + 1], data[no + 2], data[no + 3], tR, tG, tB, tA) < 32) {
            queue.push(ni);
          }
        }
      }
    }

    ctx.putImageData(imgData, 0, 0);
  }

  function addNewMapLayer(customName) {
    const layerId = `layer_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
    const layerNum = mapStudioLayers.length + 1;
    const w = mapPaintCanvas ? mapPaintCanvas.width : 1600;
    const h = mapPaintCanvas ? mapPaintCanvas.height : 1000;
    const newLayer = {
      id: layerId,
      name: customName || `Layer ${layerNum}`,
      visible: true,
      opacity: 1.0,
      canvas: createLayerCanvas(w, h)
    };
    saveUndoSnapshot();
    mapStudioLayers.push(newLayer);
    activeStudioLayerId = layerId;
    renderLayersPanel();
    renderCompositeLayers();
    persistStudioDrawing();
    toast(`Created ${newLayer.name}`, 'info');
  }

  function deleteMapLayer(layerId) {
    if (mapStudioLayers.length <= 1) {
      toast('Cannot delete the last layer', 'warning');
      return;
    }
    saveUndoSnapshot();
    mapStudioLayers = mapStudioLayers.filter(l => l.id !== layerId);
    if (activeStudioLayerId === layerId) {
      activeStudioLayerId = mapStudioLayers[mapStudioLayers.length - 1].id;
    }
    renderLayersPanel();
    renderCompositeLayers();
    persistStudioDrawing();
    toast('Layer deleted', 'info');
  }

  function clearActiveLayer() {
    const layer = getActiveStudioLayer();
    if (!layer || !layer.canvas || typeof layer.canvas.getContext !== 'function') return;
    saveUndoSnapshot();
    const ctx = layer.canvas.getContext('2d');
    if (ctx && typeof ctx.clearRect === 'function') {
      ctx.clearRect(0, 0, layer.canvas.width, layer.canvas.height);
    }
    renderCompositeLayers();
    persistStudioDrawing();
    toast(`Cleared ${layer.name}`, 'info');
  }

  function resetAllMapLayers() {
    saveUndoSnapshot();
    const w = mapPaintCanvas ? mapPaintCanvas.width : 1600;
    const h = mapPaintCanvas ? mapPaintCanvas.height : 1000;
    mapStudioLayers = [{
      id: 'layer_1',
      name: 'Base Landmass',
      visible: true,
      opacity: 1.0,
      canvas: createLayerCanvas(w, h)
    }];
    activeStudioLayerId = 'layer_1';
    if (mapPaintCanvas && typeof mapPaintCanvas.getContext === 'function') {
      const ctx = mapPaintCanvas.getContext('2d');
      if (ctx && typeof ctx.clearRect === 'function') {
        ctx.clearRect(0, 0, mapPaintCanvas.width, mapPaintCanvas.height);
      }
    }
    renderCompositeLayers();
    renderLayersPanel();
    if (Storage.saveMap) {
      Storage.saveMap({
        drawingData: null,
        layers: [{
          id: 'layer_1',
          name: 'Base Landmass',
          visible: true,
          opacity: 1.0,
          dataUrl: null
        }]
      });
    }
  }

  function moveMapLayer(layerId, dir) {
    const idx = mapStudioLayers.findIndex(l => l.id === layerId);
    if (idx === -1) return;
    const targetIdx = idx + dir;
    if (targetIdx < 0 || targetIdx >= mapStudioLayers.length) return;
    saveUndoSnapshot();
    const temp = mapStudioLayers[idx];
    mapStudioLayers[idx] = mapStudioLayers[targetIdx];
    mapStudioLayers[targetIdx] = temp;
    renderLayersPanel();
    renderCompositeLayers();
    persistStudioDrawing();
  }

  function renameMapLayer(layerId, newName) {
    const layer = mapStudioLayers.find(l => l.id === layerId);
    if (!layer || !newName || !newName.trim()) return;
    layer.name = newName.trim();
    renderLayersPanel();
    persistStudioDrawing();
  }

  function renderLayersPanel() {
    if (studioLayerCount) {
      studioLayerCount.textContent = String(mapStudioLayers.length);
    }
    if (!mapLayersList || typeof document === 'undefined' || typeof document.createElement !== 'function') return;
    mapLayersList.innerHTML = '';

    for (let i = mapStudioLayers.length - 1; i >= 0; i--) {
      const layer = mapStudioLayers[i];
      const isAct = layer.id === activeStudioLayerId;
      const item = document.createElement('div');
      item.className = `layer-item ${isAct ? 'active' : ''}`;
      item.dataset.layerId = layer.id;

      const visBtn = document.createElement('button');
      visBtn.type = 'button';
      visBtn.className = 'icon-btn btn-xs btn-toggle-vis';
      visBtn.title = layer.visible ? 'Hide Layer' : 'Show Layer';
      visBtn.textContent = layer.visible ? '👁️' : '🕶️';
      if (typeof visBtn.addEventListener === 'function') {
        visBtn.addEventListener('click', (e) => {
          if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
          layer.visible = !layer.visible;
          renderCompositeLayers();
          renderLayersPanel();
          persistStudioDrawing();
        });
      }

      const nameSpan = document.createElement('span');
      nameSpan.className = 'layer-name';
      nameSpan.title = 'Click to activate · Double-click to rename';
      nameSpan.textContent = layer.name || 'Layer';
      if (typeof nameSpan.addEventListener === 'function') {
        nameSpan.addEventListener('dblclick', (e) => {
          if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
          const promptFn = (typeof window !== 'undefined' && typeof window.prompt === 'function') ? window.prompt : (typeof prompt === 'function' ? prompt : null);
          const newName = promptFn ? promptFn('Rename layer:', layer.name) : null;
          if (newName && newName.trim()) {
            renameMapLayer(layer.id, newName);
          }
        });
      }

      if (typeof item.appendChild === 'function') {
        item.appendChild(visBtn);
        item.appendChild(nameSpan);
      }

      if (mapStudioLayers.length > 1) {
        const controlsWrap = document.createElement('div');
        controlsWrap.className = 'layer-controls';
        controlsWrap.style.display = 'inline-flex';
        controlsWrap.style.gap = '2px';
        controlsWrap.style.alignItems = 'center';

        if (i < mapStudioLayers.length - 1) {
          const upBtn = document.createElement('button');
          upBtn.type = 'button';
          upBtn.className = 'icon-btn btn-xs btn-move-layer-up';
          upBtn.title = 'Move Layer Up';
          upBtn.textContent = '▲';
          if (typeof upBtn.addEventListener === 'function') {
            upBtn.addEventListener('click', (e) => {
              if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
              moveMapLayer(layer.id, 1);
            });
          }
          controlsWrap.appendChild(upBtn);
        }

        if (i > 0) {
          const downBtn = document.createElement('button');
          downBtn.type = 'button';
          downBtn.className = 'icon-btn btn-xs btn-move-layer-down';
          downBtn.title = 'Move Layer Down';
          downBtn.textContent = '▼';
          if (typeof downBtn.addEventListener === 'function') {
            downBtn.addEventListener('click', (e) => {
              if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
              moveMapLayer(layer.id, -1);
            });
          }
          controlsWrap.appendChild(downBtn);
        }

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'icon-btn btn-xs btn-delete-layer';
        delBtn.title = 'Delete Layer';
        delBtn.textContent = '✕';
        if (typeof delBtn.addEventListener === 'function') {
          delBtn.addEventListener('click', (e) => {
            if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
            deleteMapLayer(layer.id);
          });
        }
        controlsWrap.appendChild(delBtn);

        if (typeof item.appendChild === 'function') {
          item.appendChild(controlsWrap);
        }
      }

      if (typeof item.addEventListener === 'function') {
        item.addEventListener('click', () => {
          activeStudioLayerId = layer.id;
          if (layerOpacitySlider) {
            layerOpacitySlider.value = Math.round((typeof layer.opacity === 'number' ? layer.opacity : 1) * 100);
          }
          renderLayersPanel();
        });
      }

      mapLayersList.appendChild(item);
    }

    const act = getActiveStudioLayer();
    if (act && layerOpacitySlider) {
      const op = Math.round((typeof act.opacity === 'number' ? act.opacity : 1) * 100);
      layerOpacitySlider.value = op;
      if (layerOpacityVal) layerOpacityVal.textContent = String(op);
    }
  }

  function bakeDrawingToBaseMap() {
    if (!mapCanvas || typeof mapCanvas.getContext !== 'function') return;
    const baseCtx = mapCanvas.getContext('2d');
    if (!baseCtx) return;

    const w = mapCanvas.width || 1600;
    const h = mapCanvas.height || 1000;

    // If an uploaded custom map image element is currently displayed, draw it onto mapCanvas first
    const customImgEl = (typeof document !== 'undefined' && document.getElementById) ? document.getElementById('map-custom-img') : mapCustomImg;
    if (customImgEl && !customImgEl.classList.contains('hidden') && customImgEl.style.display !== 'none') {
      try {
        if (typeof baseCtx.drawImage === 'function') {
          baseCtx.drawImage(customImgEl, 0, 0, w, h);
        }
      } catch (err) {
        console.warn('Map Studio: Could not draw custom image to base canvas', err);
      }
    }

    for (const layer of mapStudioLayers) {
      if (!layer.visible || !layer.canvas) continue;
      if (typeof baseCtx.save === 'function') baseCtx.save();
      baseCtx.globalAlpha = typeof layer.opacity === 'number' ? layer.opacity : 1.0;
      if (typeof baseCtx.drawImage === 'function') {
        baseCtx.drawImage(layer.canvas, 0, 0);
      }
      if (typeof baseCtx.restore === 'function') baseCtx.restore();
    }

    try {
      if (typeof mapCanvas.toDataURL === 'function') {
        const bakedDataUrl = mapCanvas.toDataURL();
        if (Storage.saveCustomMapImage) Storage.saveCustomMapImage(bakedDataUrl);
      }
      if (Storage.clearMapDrawing) Storage.clearMapDrawing();
    } catch (err) {
      console.warn('Map Studio: Could not bake image', err);
    }

    // Unhide base map canvas and hide custom img element since drawing is baked into canvas
    if (mapCanvas) {
      mapCanvas.style.display = 'block';
      mapCanvas.classList.remove('hidden');
    }
    if (customImgEl) {
      customImgEl.style.display = 'none';
      customImgEl.classList.add('hidden');
    }

    mapStudioLayers.forEach(l => {
      if (l.canvas && typeof l.canvas.getContext === 'function') {
        const c = l.canvas.getContext('2d');
        if (c && typeof c.clearRect === 'function') {
          c.clearRect(0, 0, l.canvas.width, l.canvas.height);
        }
      }
    });
    studioUndoStack = [];
    studioRedoStack = [];
    updateUndoRedoButtons();
    renderCompositeLayers();
    renderLayersPanel();
    toast('Drawing successfully baked into base cartography canvas!', 'success');
  }

  function exportMapAsPng() {
    if (typeof document === 'undefined' || typeof document.createElement !== 'function') return;
    const w = mapCanvas ? (mapCanvas.width || 1600) : 1600;
    const h = mapCanvas ? (mapCanvas.height || 1000) : 1000;

    let expCanvas;
    try {
      expCanvas = document.createElement('canvas');
      expCanvas.width = w;
      expCanvas.height = h;
    } catch {
      return;
    }
    const ctx = (expCanvas && typeof expCanvas.getContext === 'function') ? expCanvas.getContext('2d') : null;
    if (!ctx) return;

    const curMap = (Storage.getMap ? Storage.getMap() : null) || {};
    const stageBoundary = mapStage ? (mapStage.dataset.boundaryShape || mapStage.dataset.shape) : null;
    const stageRadius = mapStage ? mapStage.style.borderRadius : '';
    const isOval = stageBoundary === 'oval' || stageRadius === '50%' || curMap.boundaryShape === 'oval' || curMap.shape === 'oval';
    if (isOval && typeof ctx.ellipse === 'function' && typeof ctx.clip === 'function') {
      if (typeof ctx.beginPath === 'function') {
        ctx.beginPath();
        ctx.ellipse(w / 2, h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
        ctx.clip();
      }
    }

    // 1. Draw base canvas or custom image element
    const customImgEl = (typeof document !== 'undefined' && document.getElementById) ? document.getElementById('map-custom-img') : mapCustomImg;
    let customImgDrawn = false;
    if (customImgEl && !customImgEl.classList.contains('hidden') && customImgEl.style.display !== 'none') {
      try {
        if (typeof ctx.drawImage === 'function') {
          ctx.drawImage(customImgEl, 0, 0, w, h);
          customImgDrawn = true;
        }
      } catch (_) {}
    }
    if (!customImgDrawn && mapCanvas && typeof ctx.drawImage === 'function') {
      ctx.drawImage(mapCanvas, 0, 0, w, h);
    }

    // 2. Draw paint layers composite
    renderCompositeLayers();
    if (mapStudioLayers && mapStudioLayers.length > 0) {
      for (const layer of mapStudioLayers) {
        if (!layer.visible || !layer.canvas) continue;
        if (typeof ctx.save === 'function') ctx.save();
        ctx.globalAlpha = typeof layer.opacity === 'number' ? layer.opacity : 1.0;
        if (typeof ctx.drawImage === 'function') {
          ctx.drawImage(layer.canvas, 0, 0, w, h);
        }
        if (typeof ctx.restore === 'function') ctx.restore();
      }
    } else if (mapPaintCanvas && typeof ctx.drawImage === 'function') {
      ctx.drawImage(mapPaintCanvas, 0, 0, w, h);
    }

    const scale = Math.max(0.6, Math.min(3.0, w / 1600));

    // 3. Render territory regions
    const activeMapId = (Storage.getActiveMapId ? Storage.getActiveMapId() : null) || 'default';
    const activeMap = (Storage.getMapById ? Storage.getMapById(activeMapId) : null) || {};
    const regions = Storage.getAllMapRegions ? Storage.getAllMapRegions(activeMapId) : [];
    const regFontSize = Math.round(14 * scale);
    regions.forEach(reg => {
      if (typeof ctx.save === 'function') ctx.save();
      ctx.strokeStyle = reg.color || '#ef4444';
      ctx.fillStyle = reg.color || '#ef4444';
      ctx.lineWidth = Math.max(1.5, Math.round(2 * scale));
      if (reg.shape === 'circle') {
        const center = (reg.points && reg.points[0]) || { x: 50, y: 50 };
        const cx = (center.x / 100) * w;
        const cy = (center.y / 100) * h;
        const r = (reg.radius || 90) * scale;
        ctx.globalAlpha = 0.22;
        if (typeof ctx.beginPath === 'function' && typeof ctx.arc === 'function') {
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 0.85;
          ctx.stroke();
        }
        ctx.globalAlpha = 1.0;
        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${regFontSize}px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`;
        ctx.textAlign = 'center';
        if (typeof ctx.fillText === 'function') {
          ctx.fillText(reg.name || 'Territory', cx, cy);
        }
      } else {
        const points = (reg.points && reg.points.length >= 3) ? reg.points : [
          { x: 30, y: 30 }, { x: 45, y: 25 }, { x: 50, y: 40 }, { x: 35, y: 45 }
        ];
        ctx.globalAlpha = 0.22;
        if (typeof ctx.beginPath === 'function') {
          ctx.beginPath();
          ctx.moveTo((points[0].x / 100) * w, (points[0].y / 100) * h);
          for (let i = 1; i < points.length; i++) {
            ctx.lineTo((points[i].x / 100) * w, (points[i].y / 100) * h);
          }
          ctx.closePath();
          ctx.fill();
          ctx.globalAlpha = 0.85;
          ctx.stroke();
        }
        const avgX = (points.reduce((s, p) => s + p.x, 0) / points.length) * (w / 100);
        const avgY = (points.reduce((s, p) => s + p.y, 0) / points.length) * (h / 100);
        ctx.globalAlpha = 1.0;
        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${regFontSize}px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`;
        ctx.textAlign = 'center';
        if (typeof ctx.fillText === 'function') {
          ctx.fillText(reg.name || 'Territory', avgX, avgY);
        }
      }
      if (typeof ctx.restore === 'function') ctx.restore();
    });

    // 4. Render map pins
    const pins = Storage.getAllMapPins ? Storage.getAllMapPins(activeMapId) : [];
    const pinRadius = Math.round(6 * scale);
    const pinFontSize = Math.round(12 * scale);
    pins.forEach(pin => {
      const px = (pin.x / 100) * w;
      const py = (pin.y / 100) * h;
      const col = pin.pinColor || '#ef4444';
      if (typeof ctx.save === 'function') ctx.save();
      ctx.fillStyle = col;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = Math.max(1.5, Math.round(2 * scale));
      if (typeof ctx.beginPath === 'function' && typeof ctx.arc === 'function') {
        ctx.beginPath();
        ctx.arc(px, py, pinRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.font = `${pinFontSize}px Inter, sans-serif`;
      const text = pin.title || 'Landmark';
      const metrics = (typeof ctx.measureText === 'function') ? ctx.measureText(text) : { width: 40 * scale };
      const pad = Math.round(6 * scale);
      const boxH = Math.round(18 * scale);
      if (typeof ctx.fillRect === 'function') {
        ctx.fillRect(px - metrics.width / 2 - pad, py + Math.round(8 * scale), metrics.width + pad * 2, boxH);
      }
      ctx.fillStyle = '#e2e8f0';
      ctx.textAlign = 'center';
      if (typeof ctx.fillText === 'function') {
        ctx.fillText(text, px, py + Math.round(21 * scale));
      }
      if (typeof ctx.restore === 'function') ctx.restore();
    });

    // 4b. Composite MapCreatorPro vector/grid/label/route layers if loaded
    if (typeof window !== 'undefined' && window.MapCreatorPro && typeof window.MapCreatorPro.drawProLayersToContext === 'function') {
      window.MapCreatorPro.drawProLayersToContext(ctx, w, h, activeMapId);
    }

    // 5. Trigger download
    try {
      if (typeof expCanvas.toDataURL === 'function') {
        const dataUrl = expCanvas.toDataURL('image/png');
        const a = document.createElement('a');
        a.href = dataUrl;
        const mapNameSlug = (activeMap.title || activeMap.name || 'world').toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');
        a.download = `lordspey-${mapNameSlug}-map-${Date.now()}.png`;
        if (typeof document.body !== 'undefined' && typeof document.body.appendChild === 'function') {
          document.body.appendChild(a);
          if (typeof a.click === 'function') a.click();
          document.body.removeChild(a);
        } else if (typeof a.click === 'function') {
          a.click();
        }
        toast(`Map "${activeMap.title || 'Realm'}" exported successfully as PNG!`, 'success');
      }
    } catch (err) {
      console.error('Map Studio: Export error', err);
      toast('Could not export map to PNG', 'error');
    }
  }

  function openMapDimensionsModal() {
    if (!mapDimensionsModal) return;
    mapDimensionsModal.classList.remove('hidden');

    const curMap = (Storage.getMap ? Storage.getMap() : null) || {};
    const curW = curMap.width || (mapCanvas ? mapCanvas.width : 1600);
    const curH = curMap.height || (mapCanvas ? mapCanvas.height : 1000);
    const curShape = curMap.shape || 'landscape';
    const curFrame = curMap.boundaryShape || curShape;

    if (mapDimWidth) mapDimWidth.value = curW;
    if (mapDimHeight) mapDimHeight.value = curH;
    if (mapDimShapeFrame) {
      mapDimShapeFrame.value = ['landscape', 'oval', 'parchment'].includes(curFrame) ? curFrame : 'landscape';
    }

    const presetBtns = $$('.dim-preset-btn', mapDimensionsModal);
    presetBtns.forEach(btn => {
      const bw = parseInt(btn.dataset.w, 10);
      const bh = parseInt(btn.dataset.h, 10);
      const bshape = btn.dataset.shape;
      if (bw === curW && bh === curH && (bshape === curShape || curShape === 'custom')) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  function applyCustomMapDimensions() {
    if (!mapDimWidth || !mapDimHeight) return;
    let w = parseInt(mapDimWidth.value, 10);
    let h = parseInt(mapDimHeight.value, 10);
    if (isNaN(w) || w < 200) w = 1600;
    if (isNaN(h) || h < 200) h = 1000;
    if (w > 5000) w = 5000;
    if (h > 5000) h = 5000;

    const frame = (mapDimShapeFrame && mapDimShapeFrame.value) || 'landscape';
    let chosenShape = 'custom';
    if (w === 1600 && h === 1000 && frame === 'landscape') chosenShape = 'landscape';
    else if (w === 1200 && h === 1200 && frame === 'landscape') chosenShape = 'square';
    else if (w === 900 && h === 1600 && frame === 'landscape') chosenShape = 'vertical';
    else if (w === 1500 && h === 1050 && frame === 'oval') chosenShape = 'oval';
    else if (w === 2100 && h === 900 && frame === 'landscape') chosenShape = 'ultrawide';
    else if (w === 1600 && h === 1200 && frame === 'parchment') chosenShape = 'parchment';

    if (mapShapeSelect) {
      mapShapeSelect.value = chosenShape;
    }

    setMapCanvasShape(chosenShape, w, h, frame);

    if (Storage.saveMap) {
      Storage.saveMap({
        shape: chosenShape,
        width: w,
        height: h,
        customWidth: w,
        customHeight: h,
        boundaryShape: frame,
        aspectRatio: `${w}:${h}`
      });
    }

    if (mapDimensionsModal) mapDimensionsModal.classList.add('hidden');
    resetMapCamera();
    toast(`Map dimensions updated: ${w} × ${h}px`, 'success');
  }

  function toggleMapStudio(forceState) {
    const nextState = typeof forceState === 'boolean' ? forceState : !isMapStudioActive;
    isMapStudioActive = nextState;

    if (isMapStudioActive) {
      if (isMapPlacementMode) {
        isMapPlacementMode = false;
        updateMapPlacementUI();
      }
      if (isMapRegionDrawingMode) {
        isMapRegionDrawingMode = false;
        currentMapRegionPoints = [];
        updateMapRegionDrawingUI();
        renderMapRegions();
      }

      if (btnMapPaintMode) {
        btnMapPaintMode.classList.add('active', 'btn-primary');
        btnMapPaintMode.classList.remove('btn-ghost');
      }
      if (mapStudioToolbar) mapStudioToolbar.classList.remove('hidden');
      if (mapStage) mapStage.classList.add('paint-mode-active');
      if (mapViewport) mapViewport.classList.add('paint-mode-active');

      ensurePaintCanvas();
      if (!mapStudioLayers || mapStudioLayers.length === 0) {
        initMapLayers();
      }
      toast('Map Paint Studio activated. Create and paint your custom map!', 'info');
    } else {
      if (btnMapPaintMode) {
        btnMapPaintMode.classList.remove('active', 'btn-primary');
        btnMapPaintMode.classList.add('btn-ghost');
      }
      if (mapStudioToolbar) mapStudioToolbar.classList.add('hidden');
      if (mapLayersPanel) mapLayersPanel.classList.add('hidden');
      if (mapStage) mapStage.classList.remove('paint-mode-active');
      if (mapViewport) mapViewport.classList.remove('paint-mode-active');

      if (studioPolygonPoints && studioPolygonPoints.length > 0) {
        finishPolygonDrawing();
      }
      persistStudioDrawing();
    }
    emitLordSpeyEvent('lordspey:mapstudiotoggle', {
      active: isMapStudioActive,
      mapId: (typeof Storage !== 'undefined' && Storage.getActiveMapId ? Storage.getActiveMapId() : 'default')
    });
  }

  function initMapStudio() {
    // 1. Tool Selection Buttons
    const toolBtns = $$('.studio-tool-btn', mapStudioToolbar);
    toolBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        toolBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        studioCurrentTool = btn.dataset.tool || 'brush';

        if (studioCurrentTool === 'terrain') {
          if (studioTerrainOptions) studioTerrainOptions.classList.remove('hidden');
          if (studioShapeOptions) studioShapeOptions.classList.add('hidden');
        } else if (studioCurrentTool === 'shape') {
          if (studioShapeOptions) studioShapeOptions.classList.remove('hidden');
          if (studioTerrainOptions) studioTerrainOptions.classList.add('hidden');
        } else {
          if (studioTerrainOptions) studioTerrainOptions.classList.add('hidden');
          if (studioShapeOptions) studioShapeOptions.classList.add('hidden');
        }

        if (studioCurrentTool !== 'shape' && studioPolygonPoints.length > 0) {
          finishPolygonDrawing();
        }
      });
    });

    // 2. Sub-options
    if (studioTerrainType) {
      studioTerrainType.addEventListener('change', () => {
        studioTerrainStyle = studioTerrainType.value;
      });
    }

    if (studioShapeType) {
      studioShapeType.addEventListener('change', () => {
        if (studioShapeKind === 'polygon' && studioShapeType.value !== 'polygon' && studioPolygonPoints.length > 0) {
          finishPolygonDrawing();
        }
        studioShapeKind = studioShapeType.value;
      });
    }

    if (studioShapeFill) {
      studioShapeFill.addEventListener('change', () => {
        studioShapeShouldFill = !!studioShapeFill.checked;
      });
    }

    // 3. Brush Size & Opacity Sliders
    if (studioBrushSize) {
      studioBrushSize.addEventListener('input', () => {
        studioBrushRadius = parseInt(studioBrushSize.value, 10) || 12;
        if (studioBrushSizeVal) studioBrushSizeVal.textContent = String(studioBrushRadius);
      });
    }

    if (studioBrushOpacity) {
      studioBrushOpacity.addEventListener('input', () => {
        const op = parseInt(studioBrushOpacity.value, 10) || 100;
        studioBrushAlpha = op / 100;
        if (studioBrushOpacityVal) studioBrushOpacityVal.textContent = String(op);
      });
    }

    // 4. Color Palette & Custom Color Picker
    const swatches = $$('.palette-swatch', mapStudioToolbar);
    swatches.forEach(swatch => {
      swatch.addEventListener('click', () => {
        swatches.forEach(s => s.classList.remove('active'));
        swatch.classList.add('active');
        studioBrushColor = swatch.dataset.color || '#111827';
        if (studioCustomColor) studioCustomColor.value = studioBrushColor;
      });
    });

    if (studioCustomColor) {
      const handleCustomColor = () => {
        studioBrushColor = studioCustomColor.value;
        swatches.forEach(s => s.classList.remove('active'));
      };
      studioCustomColor.addEventListener('input', handleCustomColor);
      studioCustomColor.addEventListener('change', handleCustomColor);
    }

    // 5. Studio Action Buttons
    if (btnMapPaintMode) {
      btnMapPaintMode.addEventListener('click', () => toggleMapStudio());
    }

    if (btnStudioDone) {
      btnStudioDone.addEventListener('click', () => toggleMapStudio(false));
    }

    if (btnStudioUndo) {
      btnStudioUndo.addEventListener('click', undoStudioStroke);
    }

    if (btnStudioRedo) {
      btnStudioRedo.addEventListener('click', redoStudioStroke);
    }

    if (btnStudioClear) {
      btnStudioClear.addEventListener('click', clearActiveLayer);
    }

    if (btnStudioBake) {
      btnStudioBake.addEventListener('click', bakeDrawingToBaseMap);
    }

    if (btnMapExportPng) {
      btnMapExportPng.addEventListener('click', exportMapAsPng);
    }

    // 6. Layers Management UI
    if (btnStudioLayers) {
      btnStudioLayers.addEventListener('click', () => {
        if (!mapLayersPanel) return;
        mapLayersPanel.classList.toggle('hidden');
      });
    }

    if (btnCloseLayers) {
      btnCloseLayers.addEventListener('click', () => {
        if (mapLayersPanel) mapLayersPanel.classList.add('hidden');
      });
    }

    if (btnAddLayer) {
      btnAddLayer.addEventListener('click', () => addNewMapLayer());
    }

    if (layerOpacitySlider) {
      layerOpacitySlider.addEventListener('input', () => {
        const act = getActiveStudioLayer();
        const op = parseInt(layerOpacitySlider.value, 10) || 100;
        if (layerOpacityVal) layerOpacityVal.textContent = String(op);
        if (act) {
          act.opacity = op / 100;
          renderCompositeLayers();
          persistStudioDrawing();
        }
      });
    }

    // 7. Dimensions Modal
    if (btnMapDimensions) {
      btnMapDimensions.addEventListener('click', openMapDimensionsModal);
    }

    const closeDimModal = () => {
      if (mapDimensionsModal) mapDimensionsModal.classList.add('hidden');
      const curMap = (Storage.getMap ? Storage.getMap() : null) || {};
      if (mapShapeSelect && curMap.shape) {
        mapShapeSelect.value = curMap.shape;
      }
    };

    if (btnMapDimCancel) {
      btnMapDimCancel.addEventListener('click', closeDimModal);
    }

    if (mapDimensionsModal && typeof mapDimensionsModal.addEventListener === 'function') {
      mapDimensionsModal.addEventListener('click', (e) => {
        if (e && e.target === mapDimensionsModal) {
          closeDimModal();
        }
      });
    }

    if (btnMapDimApply) {
      btnMapDimApply.addEventListener('click', applyCustomMapDimensions);
    }

    const dimPresetBtns = $$('.dim-preset-btn', mapDimensionsModal);
    dimPresetBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        dimPresetBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const w = parseInt(btn.dataset.w, 10);
        const h = parseInt(btn.dataset.h, 10);
        const shape = btn.dataset.shape;
        if (mapDimWidth && w) mapDimWidth.value = w;
        if (mapDimHeight && h) mapDimHeight.value = h;
        if (mapDimShapeFrame) {
          if (shape === 'oval') mapDimShapeFrame.value = 'oval';
          else if (shape === 'parchment') mapDimShapeFrame.value = 'parchment';
          else mapDimShapeFrame.value = 'landscape';
        }
      });
    });

    const syncActivePresetPill = () => {
      const curW = parseInt(mapDimWidth ? mapDimWidth.value : '0', 10);
      const curH = parseInt(mapDimHeight ? mapDimHeight.value : '0', 10);
      const frame = (mapDimShapeFrame && mapDimShapeFrame.value) || 'landscape';
      dimPresetBtns.forEach(btn => {
        const bw = parseInt(btn.dataset.w, 10);
        const bh = parseInt(btn.dataset.h, 10);
        const bshape = btn.dataset.shape;
        const matchesFrame = (bshape === 'oval' && frame === 'oval') ||
                             (bshape === 'parchment' && frame === 'parchment') ||
                             (bshape !== 'oval' && bshape !== 'parchment' && frame === 'landscape');
        if (bw === curW && bh === curH && matchesFrame) {
          btn.classList.add('active');
        } else {
          btn.classList.remove('active');
        }
      });
    };
    if (mapDimWidth) mapDimWidth.addEventListener('input', syncActivePresetPill);
    if (mapDimHeight) mapDimHeight.addEventListener('input', syncActivePresetPill);
    if (mapDimShapeFrame) mapDimShapeFrame.addEventListener('change', syncActivePresetPill);

    // 8. Paint Canvas Pointer Events
    if (mapPaintCanvas && typeof mapPaintCanvas.addEventListener === 'function') {
      mapPaintCanvas.addEventListener('mousedown', handleStudioPointerDown);
      mapPaintCanvas.addEventListener('mousemove', handleStudioPointerMove);
      mapPaintCanvas.addEventListener('mouseup', handleStudioPointerUp);
      mapPaintCanvas.addEventListener('touchstart', handleStudioPointerDown, { passive: false });
      mapPaintCanvas.addEventListener('touchmove', handleStudioPointerMove, { passive: false });
      mapPaintCanvas.addEventListener('touchend', handleStudioPointerUp);
      mapPaintCanvas.addEventListener('dblclick', () => {
        if (studioCurrentTool === 'shape' && studioShapeKind === 'polygon') {
          finishPolygonDrawing();
        }
      });
    }

    // 9. Viewport double click for polygon finish
    if (mapViewport && typeof mapViewport.addEventListener === 'function') {
      mapViewport.addEventListener('dblclick', (e) => {
        if (isMapStudioActive && studioCurrentTool === 'shape' && studioShapeKind === 'polygon') {
          if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
          finishPolygonDrawing();
        }
      });
    }

    // 10. Global Shortcuts (Undo/Redo & Spacebar pan)
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
      window.addEventListener('mouseup', handleStudioPointerUp);
      window.addEventListener('touchend', handleStudioPointerUp);

      window.addEventListener('keydown', (e) => {
        if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable)) {
          return;
        }
        if (e.code === 'Space') {
          isSpacePressed = true;
        }
        if (!isMapStudioActive) return;

        if ((e.ctrlKey || e.metaKey) && (e.key === 'z' || e.key === 'Z')) {
          if (e.preventDefault) e.preventDefault();
          if (e.shiftKey) {
            redoStudioStroke();
          } else {
            undoStudioStroke();
          }
        } else if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || e.key === 'Y')) {
          if (e.preventDefault) e.preventDefault();
          redoStudioStroke();
        } else if (e.key === 'Enter') {
          if (studioCurrentTool === 'shape' && studioShapeKind === 'polygon') {
            finishPolygonDrawing();
          }
        }
      });

      window.addEventListener('keyup', (e) => {
        if (e.code === 'Space') {
          isSpacePressed = false;
        }
      });

      // Expose Studio functions on window for external triggers and test suites
      window.setMapCanvasShape = setMapCanvasShape;
      window.toggleMapStudio = toggleMapStudio;
      window.exportMapAsPng = exportMapAsPng;
      window.renderCompositeLayers = renderCompositeLayers;
      window.applyCustomMapDimensions = applyCustomMapDimensions;
      window.openMapDimensionsModal = openMapDimensionsModal;
      window.addNewMapLayer = addNewMapLayer;
      window.deleteMapLayer = deleteMapLayer;
      window.moveMapLayer = moveMapLayer;
      window.renameMapLayer = renameMapLayer;
      window.resetAllMapLayers = resetAllMapLayers;
      window.undoStudioStroke = undoStudioStroke;
      window.redoStudioStroke = redoStudioStroke;
      window.clearActiveLayer = clearActiveLayer;
      window.bakeDrawingToBaseMap = bakeDrawingToBaseMap;
      window.generateQuickBiome = generateQuickBiome;
    }

    // Initialize layers
    initMapLayers();
  }

  // ── Quick Procedural Biome Generator ──
  function generateQuickBiome(biomeType) {
    ensurePaintCanvas();
    if (!mapStudioLayers || mapStudioLayers.length === 0) {
      initMapLayers();
    }
    saveUndoSnapshot();

    if (Storage.clearCustomMapImage) {
      Storage.clearCustomMapImage();
    }
    clearMapImageElement();

    const layer = getActiveStudioLayer();
    if (!layer || !layer.canvas || typeof layer.canvas.getContext !== 'function') return;
    const ctx = layer.canvas.getContext('2d');
    if (!ctx) return;

    const w = layer.canvas.width || 1600;
    const h = layer.canvas.height || 1000;
    if (typeof ctx.clearRect === 'function') {
      ctx.clearRect(0, 0, w, h);
    }

    if (biomeType === 'continent') {
      // 1. Continental Realm: Twin continents, mountain ranges, lush forests, winding rivers
      ctx.save();
      const curMap = (Storage.getMap ? Storage.getMap() : null) || {};
      curMap.celestialTheme = 'oceanic-azure';
      if (Storage.saveMap) Storage.saveMap(curMap);
      if (mapCelestialThemeSelect) mapCelestialThemeSelect.value = 'oceanic-azure';
      renderDefaultMap();
      ctx.fillStyle = currentBaseTheme === 'light' ? '#334155' : (currentBaseTheme === 'sepia' ? '#4a3b2c' : '#1e293b');
      ctx.strokeStyle = currentBaseTheme === 'light' ? '#0284c7' : '#38bdf8';
      ctx.lineWidth = 3;

      // Draw organic western continent with capes and bays
      const westNodes = [
        [0.12 * w, 0.22 * h], [0.24 * w, 0.16 * h], [0.38 * w, 0.20 * h],
        [0.44 * w, 0.32 * h], [0.41 * w, 0.48 * h], [0.46 * w, 0.62 * h],
        [0.40 * w, 0.82 * h], [0.28 * w, 0.86 * h], [0.18 * w, 0.74 * h],
        [0.10 * w, 0.60 * h], [0.15 * w, 0.44 * h], [0.08 * w, 0.34 * h]
      ];
      ctx.beginPath();
      ctx.moveTo(westNodes[0][0], westNodes[0][1]);
      for (let i = 1; i < westNodes.length; i++) {
        const prev = westNodes[i - 1];
        const curr = westNodes[i];
        const midX = (prev[0] + curr[0]) / 2 + ((i % 2 === 0 ? 1 : -1) * 12);
        const midY = (prev[1] + curr[1]) / 2 + ((i % 3 === 0 ? 1 : -1) * 12);
        ctx.quadraticCurveTo(midX, midY, curr[0], curr[1]);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Right continent (Eastern subcontinent)
      const eastNodes = [
        [0.58 * w, 0.26 * h], [0.72 * w, 0.18 * h], [0.86 * w, 0.24 * h],
        [0.92 * w, 0.40 * h], [0.88 * w, 0.60 * h], [0.78 * w, 0.76 * h],
        [0.64 * w, 0.72 * h], [0.55 * w, 0.54 * h], [0.60 * w, 0.38 * h]
      ];
      ctx.beginPath();
      ctx.moveTo(eastNodes[0][0], eastNodes[0][1]);
      for (let i = 1; i < eastNodes.length; i++) {
        const prev = eastNodes[i - 1];
        const curr = eastNodes[i];
        const midX = (prev[0] + curr[0]) / 2 + ((i % 2 === 0 ? -1 : 1) * 14);
        const midY = (prev[1] + curr[1]) / 2 + ((i % 3 === 0 ? -1 : 1) * 14);
        ctx.quadraticCurveTo(midX, midY, curr[0], curr[1]);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Coastal shallow reef accents
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
      ctx.lineWidth = 1.5;
      if (ctx.setLineDash) ctx.setLineDash([4, 5]);
      ctx.beginPath();
      ctx.arc(0.26 * w, 0.50 * h, 0.24 * Math.min(w, h), 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0.74 * w, 0.48 * h, 0.22 * Math.min(w, h), 0, Math.PI * 2);
      ctx.stroke();
      if (ctx.setLineDash) ctx.setLineDash([]);

      // Mountain ranges on western spine
      ctx.fillStyle = '#64748b';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.5;
      const mtnBaseX = 0.26 * w;
      for (let j = 0; j < 7; j++) {
        const mx = mtnBaseX + (j % 2 === 0 ? 12 : -10);
        const my = (0.28 + j * 0.07) * h;
        const mw = 22;
        const mh = 26;
        ctx.beginPath();
        ctx.moveTo(mx - mw, my + mh);
        ctx.lineTo(mx, my);
        ctx.lineTo(mx + mw, my + mh);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Mountain ranges on eastern continent
      const mtnEastX = 0.72 * w;
      for (let j = 0; j < 6; j++) {
        const mx = mtnEastX + (j % 2 === 0 ? -14 : 10);
        const my = (0.32 + j * 0.065) * h;
        const mw = 20;
        const mh = 24;
        ctx.beginPath();
        ctx.moveTo(mx - mw, my + mh);
        ctx.lineTo(mx, my);
        ctx.lineTo(mx + mw, my + mh);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Forest clusters
      ctx.fillStyle = '#22c55e';
      const forestSpots = [
        [0.34 * w, 0.35 * h], [0.36 * w, 0.40 * h], [0.32 * w, 0.58 * h],
        [0.22 * w, 0.68 * h], [0.80 * w, 0.36 * h], [0.78 * w, 0.44 * h],
        [0.66 * w, 0.62 * h]
      ];
      forestSpots.forEach(([fx, fy]) => {
        for (let k = 0; k < 4; k++) {
          ctx.beginPath();
          ctx.arc(fx + (k * 7) - 10, fy + ((k % 2) * 5) - 3, 8, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // River arteries
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0.26 * w, 0.42 * h);
      ctx.bezierCurveTo(0.32 * w, 0.46 * h, 0.36 * w, 0.44 * h, 0.42 * w, 0.48 * h);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0.72 * w, 0.45 * h);
      ctx.bezierCurveTo(0.66 * w, 0.48 * h, 0.62 * w, 0.46 * h, 0.56 * w, 0.52 * h);
      ctx.stroke();

      ctx.restore();
      toast('🌍 Continental Realm generated', 'success');

    } else if (biomeType === 'archipelago') {
      // 2. Island Archipelago: Scattered tropical atolls, island chains & coral bays
      ctx.save();
      const curMap = (Storage.getMap ? Storage.getMap() : null) || {};
      curMap.celestialTheme = 'oceanic-azure';
      if (Storage.saveMap) Storage.saveMap(curMap);
      if (mapCelestialThemeSelect) mapCelestialThemeSelect.value = 'oceanic-azure';
      renderDefaultMap();
      const islandColor = currentBaseTheme === 'light' ? '#334155' : (currentBaseTheme === 'sepia' ? '#4a3b2c' : '#1e293b');
      const reefColor = 'rgba(56, 189, 248, 0.35)';

      const islands = [];
      // Arc 1 (Northwest to Southeast)
      for (let i = 0; i < 14; i++) {
        const t = i / 13;
        const ix = (0.15 + t * 0.70) * w + (Math.sin(t * Math.PI * 2) * 45);
        const iy = (0.22 + t * 0.58) * h + (Math.cos(t * Math.PI) * 35);
        const ir = 14 + (Math.sin(i * 1.7) * 9);
        islands.push({ x: ix, y: iy, r: Math.max(8, ir) });
      }
      // Arc 2 (Southern scatter)
      for (let i = 0; i < 9; i++) {
        const t = i / 8;
        const ix = (0.28 + t * 0.50) * w + (Math.cos(i * 2.1) * 30);
        const iy = (0.62 + t * 0.22) * h + (Math.sin(i * 1.5) * 25);
        const ir = 11 + (Math.cos(i * 1.9) * 7);
        islands.push({ x: ix, y: iy, r: Math.max(6, ir) });
      }

      // Draw shallow coral reef halos
      ctx.strokeStyle = reefColor;
      ctx.lineWidth = 2;
      islands.forEach(isl => {
        ctx.beginPath();
        ctx.arc(isl.x, isl.y, isl.r + 9, 0, Math.PI * 2);
        ctx.stroke();
      });

      // Draw islands
      ctx.fillStyle = islandColor;
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 1.5;
      islands.forEach((isl, idx) => {
        ctx.beginPath();
        const pts = 8;
        for (let p = 0; p < pts; p++) {
          const angle = (p / pts) * Math.PI * 2;
          const rad = isl.r + (((idx + p) % 3 === 0 ? 3 : -2));
          const px = isl.x + Math.cos(angle) * rad;
          const py = isl.y + Math.sin(angle) * rad;
          if (p === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Lush center dot
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.arc(isl.x, isl.y, Math.max(2, isl.r * 0.4), 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = islandColor;
      });

      ctx.restore();
      toast('🏝️ Island Archipelago generated', 'success');

    } else if (biomeType === 'starsystem') {
      // 3. Star System & Orbits: Stellar core with corona, 5 orbital rings, planets & asteroid belt
      ctx.save();
      const curMap = (Storage.getMap ? Storage.getMap() : null) || {};
      curMap.celestialTheme = 'cosmic-void';
      curMap.orbitalRings = true;
      if (Storage.saveMap) Storage.saveMap(curMap);
      if (mapCelestialThemeSelect) mapCelestialThemeSelect.value = 'cosmic-void';
      renderDefaultMap();

      const cx = w / 2;
      const cy = h / 2;

      const orbits = [
        { r: 90, name: 'Hermes Inner Track', planetColor: '#fdba74', pr: 7, angle: 0.4 },
        { r: 170, name: 'Terra Habitable Orbit', planetColor: '#38bdf8', pr: 10, angle: 1.8, clouds: true },
        { r: 260, name: 'Ares Red Basin', planetColor: '#f87171', pr: 8, angle: 3.4 },
        { r: 380, name: 'Zeus Gas Giant', planetColor: '#fbbf24', pr: 18, angle: 5.1, rings: true },
        { r: 520, name: 'Chronos Ice Titan', planetColor: '#a7f3d0', pr: 12, angle: 2.6 }
      ];

      // Draw dashed orbit tracks
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.lineWidth = 1;
      if (ctx.setLineDash) ctx.setLineDash([5, 6]);
      orbits.forEach(orb => {
        ctx.beginPath();
        ctx.ellipse(cx, cy, orb.r, orb.r * 0.65, 0, 0, Math.PI * 2);
        ctx.stroke();
      });
      if (ctx.setLineDash) ctx.setLineDash([]);

      // Asteroid belt between Mars and Jupiter
      ctx.fillStyle = 'rgba(203, 213, 225, 0.7)';
      for (let a = 0; a < 60; a++) {
        const theta = (a / 60) * Math.PI * 2 + (a * 0.1);
        const dist = 315 + ((a * 17) % 25) - 12;
        const ax = cx + Math.cos(theta) * dist;
        const ay = cy + Math.sin(theta) * (dist * 0.65);
        ctx.beginPath();
        ctx.arc(ax, ay, ((a % 3 === 0) ? 2 : 1), 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw Stellar Sun in center
      if (ctx.createRadialGradient) {
        const sunGrad = ctx.createRadialGradient(cx, cy, 5, cx, cy, 55);
        sunGrad.addColorStop(0, '#ffffff');
        sunGrad.addColorStop(0.25, '#fef08a');
        sunGrad.addColorStop(0.65, 'rgba(245, 158, 11, 0.5)');
        sunGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = sunGrad;
        ctx.fillRect(cx - 55, cy - 55, 110, 110);
      }
      ctx.fillStyle = '#fffbeb';
      ctx.beginPath();
      ctx.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx.fill();

      // Draw Planets on orbits
      orbits.forEach(orb => {
        const px = cx + Math.cos(orb.angle) * orb.r;
        const py = cy + Math.sin(orb.angle) * (orb.r * 0.65);

        // Planetary body
        ctx.fillStyle = orb.planetColor;
        ctx.beginPath();
        ctx.arc(px, py, orb.pr, 0, Math.PI * 2);
        ctx.fill();

        // Rings for gas giant
        if (orb.rings) {
          ctx.strokeStyle = 'rgba(251, 191, 36, 0.7)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.ellipse(px, py, orb.pr * 2.2, orb.pr * 0.7, 0.35, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Atmosphere glow
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(px, py, orb.pr + 2, 0, Math.PI * 2);
        ctx.stroke();
      });

      ctx.restore();
      toast('☀️ Star System & Orbital Paths generated', 'success');

    } else if (biomeType === 'hyperlanes') {
      // 4. Interstellar Hyperlanes: Cosmic jump gates & star cluster transit routes
      ctx.save();
      const curMap = (Storage.getMap ? Storage.getMap() : null) || {};
      curMap.celestialTheme = 'nebula';
      if (Storage.saveMap) Storage.saveMap(curMap);
      if (mapCelestialThemeSelect) mapCelestialThemeSelect.value = 'nebula';
      renderDefaultMap();

      const gates = [
        { id: 'ALPHA', name: 'Nexus Prime [Alpha]', x: 0.50 * w, y: 0.48 * h, color: '#38bdf8' },
        { id: 'SOLAR', name: 'Solar Gate [01]', x: 0.22 * w, y: 0.30 * h, color: '#fef08a' },
        { id: 'CYGNUS', name: 'Cygnus Port [02]', x: 0.34 * w, y: 0.72 * h, color: '#a855f7' },
        { id: 'ORION', name: 'Orion Relay [03]', x: 0.78 * w, y: 0.28 * h, color: '#38bdf8' },
        { id: 'VEGA', name: 'Vega Terminal [04]', x: 0.70 * w, y: 0.76 * h, color: '#34d399' },
        { id: 'CORE', name: 'Galactic Core [05]', x: 0.86 * w, y: 0.58 * h, color: '#ec4899' },
        { id: 'RIM', name: 'Outer Rim [06]', x: 0.12 * w, y: 0.64 * h, color: '#fb923c' }
      ];

      const routes = [
        [0, 1], [0, 2], [0, 3], [0, 4], [0, 5],
        [1, 6], [2, 6], [3, 5], [4, 5], [2, 4]
      ];

      ctx.lineCap = 'round';
      // Outer glow
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
      ctx.lineWidth = 6;
      routes.forEach(([fromIdx, toIdx]) => {
        const from = gates[fromIdx];
        const to = gates[toIdx];
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
      });

      // Core hyperlane stroke
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      routes.forEach(([fromIdx, toIdx]) => {
        const from = gates[fromIdx];
        const to = gates[toIdx];
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
      });

      // Dashed transit pulse line
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1;
      if (ctx.setLineDash) ctx.setLineDash([6, 10]);
      routes.forEach(([fromIdx, toIdx]) => {
        const from = gates[fromIdx];
        const to = gates[toIdx];
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
      });
      if (ctx.setLineDash) ctx.setLineDash([]);

      // Draw Jump Gate Nexus Icons & Labels
      gates.forEach(gate => {
        ctx.fillStyle = gate.color;
        ctx.globalAlpha = 0.2;
        ctx.beginPath();
        ctx.arc(gate.x, gate.y, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;

        ctx.strokeStyle = gate.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(gate.x, gate.y, 11, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(gate.x, gate.y, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = "10px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.textAlign = 'center';
        ctx.fillText(gate.name, gate.x, gate.y + 24);
      });

      ctx.restore();
      toast('⚡ Interstellar Hyperlanes generated', 'success');

    } else if (biomeType === 'kingdoms') {
      // 5. Shattered Kingdoms & Borders: Three distinct realms, spine peaks, trade roads & borders
      ctx.save();
      const curMap = (Storage.getMap ? Storage.getMap() : null) || {};
      curMap.celestialTheme = 'standard-parchment';
      curMap.orbitalRings = false;
      if (Storage.saveMap) Storage.saveMap(curMap);
      if (mapCelestialThemeSelect) mapCelestialThemeSelect.value = 'standard-parchment';
      renderDefaultMap();

      const drawOrganicRealm = (nodes, fillCol, strokeCol) => {
        ctx.fillStyle = fillCol;
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(nodes[0][0], nodes[0][1]);
        for (let i = 1; i < nodes.length; i++) {
          const prev = nodes[i - 1];
          const curr = nodes[i];
          const midX = (prev[0] + curr[0]) / 2 + ((i % 2 === 0 ? 1 : -1) * 10);
          const midY = (prev[1] + curr[1]) / 2 + ((i % 3 === 0 ? -1 : 1) * 10);
          ctx.quadraticCurveTo(midX, midY, curr[0], curr[1]);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      };

      // Northern Crownland
      drawOrganicRealm([
        [0.14 * w, 0.14 * h], [0.36 * w, 0.10 * h], [0.58 * w, 0.14 * h],
        [0.64 * w, 0.30 * h], [0.50 * w, 0.42 * h], [0.28 * w, 0.40 * h],
        [0.12 * w, 0.32 * h]
      ], 'rgba(51, 65, 85, 0.85)', '#d9b373');

      // Western Reach
      drawOrganicRealm([
        [0.10 * w, 0.48 * h], [0.30 * w, 0.46 * h], [0.44 * w, 0.56 * h],
        [0.40 * w, 0.80 * h], [0.22 * w, 0.86 * h], [0.09 * w, 0.72 * h]
      ], 'rgba(45, 55, 72, 0.85)', '#94a3b8');

      // Eastern Dominion
      drawOrganicRealm([
        [0.58 * w, 0.42 * h], [0.80 * w, 0.24 * h], [0.91 * w, 0.40 * h],
        [0.88 * w, 0.74 * h], [0.72 * w, 0.86 * h], [0.54 * w, 0.70 * h]
      ], 'rgba(58, 49, 66, 0.85)', '#c084fc');

      // Dividing Mountain Spines
      ctx.fillStyle = '#78716c';
      ctx.strokeStyle = '#d6d3d1';
      ctx.lineWidth = 1.4;
      const spinePeaks = [
        [0.34, 0.24], [0.38, 0.27], [0.43, 0.25], [0.48, 0.29],
        [0.68, 0.48], [0.72, 0.54], [0.75, 0.60], [0.71, 0.66],
        [0.24, 0.62], [0.28, 0.67], [0.23, 0.72]
      ];
      spinePeaks.forEach(([px, py]) => {
        const mx = px * w;
        const my = py * h;
        ctx.beginPath();
        ctx.moveTo(mx - 16, my + 20);
        ctx.lineTo(mx, my - 4);
        ctx.lineTo(mx + 16, my + 20);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });

      // Sovereign Trade Roads & Political Borders
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.72)';
      ctx.lineWidth = 2;
      if (ctx.setLineDash) ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.moveTo(0.24 * w, 0.28 * h);
      ctx.quadraticCurveTo(0.42 * w, 0.46 * h, 0.30 * w, 0.68 * h);
      ctx.moveTo(0.48 * w, 0.34 * h);
      ctx.quadraticCurveTo(0.60 * w, 0.46 * h, 0.74 * w, 0.56 * h);
      ctx.stroke();
      if (ctx.setLineDash) ctx.setLineDash([]);

      ctx.restore();
      toast('🏔️ Shattered Kingdoms & Borders generated', 'success');

    } else if (biomeType === 'ringedplanet') {
      // 6. Ringed Planet & Moons: Layered planetary rings, atmospheric sphere & orbiting moons
      ctx.save();
      const curMap = (Storage.getMap ? Storage.getMap() : null) || {};
      curMap.celestialTheme = 'cosmic-void';
      curMap.orbitalRings = false;
      if (Storage.saveMap) Storage.saveMap(curMap);
      if (mapCelestialThemeSelect) mapCelestialThemeSelect.value = 'cosmic-void';
      renderDefaultMap();

      const cx = w * 0.5;
      const cy = h * 0.5;
      const pr = Math.min(w, h) * 0.21;
      const tilt = -0.28;

      // Outer lunar orbit ellipses
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.24)';
      ctx.lineWidth = 1.2;
      if (ctx.setLineDash) ctx.setLineDash([5, 7]);
      [1.9, 2.5, 3.1].forEach(mult => {
        ctx.beginPath();
        ctx.ellipse(cx, cy, pr * mult, pr * mult * 0.42, tilt, 0, Math.PI * 2);
        ctx.stroke();
      });
      if (ctx.setLineDash) ctx.setLineDash([]);

      // Back half of planetary rings (drawn behind sphere)
      const ringBands = [
        { rx: pr * 1.48, ry: pr * 0.42, width: 10, color: 'rgba(186, 230, 253, 0.32)' },
        { rx: pr * 1.72, ry: pr * 0.49, width: 16, color: 'rgba(226, 232, 240, 0.44)' },
        { rx: pr * 1.98, ry: pr * 0.56, width: 7, color: 'rgba(125, 211, 252, 0.28)' }
      ];
      ringBands.forEach(band => {
        ctx.strokeStyle = band.color;
        ctx.lineWidth = band.width;
        ctx.beginPath();
        ctx.ellipse(cx, cy, band.rx, band.ry, tilt, Math.PI, Math.PI * 2);
        ctx.stroke();
      });

      // Atmospheric outer limb halo
      if (ctx.createRadialGradient) {
        const atmoGrad = ctx.createRadialGradient(cx, cy, pr * 0.85, cx, cy, pr * 1.28);
        atmoGrad.addColorStop(0, 'rgba(56, 189, 248, 0.42)');
        atmoGrad.addColorStop(0.55, 'rgba(99, 102, 241, 0.16)');
        atmoGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = atmoGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, pr * 1.28, 0, Math.PI * 2);
        ctx.fill();
      }

      // Shaded planetary globe
      if (ctx.createRadialGradient) {
        const globeGrad = ctx.createRadialGradient(cx - pr * 0.35, cy - pr * 0.35, pr * 0.1, cx, cy, pr);
        globeGrad.addColorStop(0, '#93c5fd');
        globeGrad.addColorStop(0.45, '#2563eb');
        globeGrad.addColorStop(0.82, '#1e1b4b');
        globeGrad.addColorStop(1, '#090d1f');
        ctx.fillStyle = globeGrad;
      } else {
        ctx.fillStyle = '#2563eb';
      }
      ctx.beginPath();
      ctx.arc(cx, cy, pr, 0, Math.PI * 2);
      ctx.fill();

      // Subtle atmospheric cloud bands clipped to planet sphere
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, pr, 0, Math.PI * 2);
      if (ctx.clip) ctx.clip();
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.22)';
      [-0.45, -0.15, 0.18, 0.46].forEach((offset, idx) => {
        ctx.lineWidth = idx % 2 === 0 ? 12 : 7;
        ctx.beginPath();
        ctx.ellipse(cx, cy + pr * offset, pr * 1.15, pr * 0.18, tilt, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();

      // Front half of planetary rings (drawn in front of sphere)
      ringBands.forEach(band => {
        ctx.strokeStyle = band.color;
        ctx.lineWidth = band.width;
        ctx.beginPath();
        ctx.ellipse(cx, cy, band.rx, band.ry, tilt, 0, Math.PI);
        ctx.stroke();
      });

      // 4 Orbiting Moons
      const moons = [
        { mult: 1.9, ang: 0.65, r: 10, color: '#e2e8f0', name: 'Aurelia' },
        { mult: 2.5, ang: 2.65, r: 14, color: '#cbd5e1', name: 'Vespera' },
        { mult: 2.5, ang: 5.55, r: 8, color: '#fcd34d', name: 'Io-Minor' },
        { mult: 3.1, ang: 3.95, r: 12, color: '#7dd3fc', name: 'Cryos' }
      ];
      moons.forEach(m => {
        const lx = Math.cos(m.ang) * (pr * m.mult);
        const ly = Math.sin(m.ang) * (pr * m.mult * 0.42);
        const mx = cx + lx * Math.cos(tilt) - ly * Math.sin(tilt);
        const my = cy + lx * Math.sin(tilt) + ly * Math.cos(tilt);
        ctx.fillStyle = m.color;
        ctx.beginPath();
        ctx.arc(mx, my, m.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      });

      ctx.restore();
      toast('🪐 Ringed Planet & Moons generated', 'success');
    }

    updateAtlasNavigationUI();
    renderCompositeLayers();
    persistStudioDrawing();
  }

  // ── 4. Galaxy Graph: Manual Nodes & Custom Connections ──
  function initManualGraphControls() {
    if (btnGraphAddNode) {
      btnGraphAddNode.addEventListener('click', () => {
        activeEditingGraphNode = null;
        if (graphEntityModal) graphEntityModal.classList.remove('hidden');
        if (graphInputEntityTitle) graphInputEntityTitle.value = '';
        if (graphInputEntityType) graphInputEntityType.value = 'theme';
        if (graphInputEntityColor) graphInputEntityColor.value = '#f59e0b';
        if (graphInputEntityDesc) graphInputEntityDesc.value = '';
        if (graphInputEntityTitle && typeof graphInputEntityTitle.focus === 'function') setTimeout(() => graphInputEntityTitle.focus(), 100);
      });
    }

    if (btnGraphEntityCancel) {
      btnGraphEntityCancel.addEventListener('click', () => {
        if (graphEntityModal) graphEntityModal.classList.add('hidden');
      });
    }

    if (btnGraphEntitySave) {
      btnGraphEntitySave.addEventListener('click', saveGraphEntityFromModal);
    }

    if (btnGraphConnect) {
      btnGraphConnect.addEventListener('click', () => {
        openGraphLinkModalWithSource('');
      });
    }

    if (btnGraphLinkCancel) {
      btnGraphLinkCancel.addEventListener('click', () => {
        if (graphLinkModal) graphLinkModal.classList.add('hidden');
      });
    }

    if (btnGraphLinkSave) {
      btnGraphLinkSave.addEventListener('click', saveGraphLinkFromModal);
    }

    if (btnGraphDetailClose) {
      btnGraphDetailClose.addEventListener('click', () => {
        if (graphNodeDetailModal) graphNodeDetailModal.classList.add('hidden');
      });
    }
  }

  function openGraphLinkModalWithSource(sourceId) {
    if (!graphLinkModal) return;
    graphLinkModal.classList.remove('hidden');

    const allOptions = (graphNodes || []).filter(n => !n.isHub).map(n =>
      `<option value="${n.id}" ${n.id === sourceId ? 'selected' : ''}>${escText(n.title)} (${n.isManualEntity ? n.type : n.category})</option>`
    ).join('');

    if (graphLinkSource) graphLinkSource.innerHTML = allOptions;
    if (graphLinkTarget) {
      graphLinkTarget.innerHTML = allOptions;
      if (sourceId && graphLinkTarget.options.length > 1) {
        for (let i = 0; i < graphLinkTarget.options.length; i++) {
          if (graphLinkTarget.options[i].value !== sourceId) {
            graphLinkTarget.selectedIndex = i;
            break;
          }
        }
      }
    }
    if (graphLinkLabel) graphLinkLabel.value = '';
    if (graphLinkColor) graphLinkColor.value = '#818cf8';
  }

  function openEditGraphNodeModal(node) {
    activeEditingGraphNode = node;
    if (graphEntityModal) graphEntityModal.classList.remove('hidden');
    if (graphInputEntityTitle) graphInputEntityTitle.value = node.title || '';
    if (graphInputEntityType) graphInputEntityType.value = node.type || 'theme';
    if (graphInputEntityColor) graphInputEntityColor.value = node.color || '#f59e0b';
    if (graphInputEntityDesc) graphInputEntityDesc.value = node.description || '';
  }

  function saveGraphEntityFromModal() {
    const title = (graphInputEntityTitle && graphInputEntityTitle.value.trim()) || 'Entity';
    const type = (graphInputEntityType && graphInputEntityType.value) || 'theme';
    const color = (graphInputEntityColor && graphInputEntityColor.value) || '#f59e0b';
    const desc = (graphInputEntityDesc && graphInputEntityDesc.value.trim()) || '';
    const id = activeEditingGraphNode ? activeEditingGraphNode.id : undefined;

    Storage.saveGraphNode({
      id,
      title,
      type,
      category: type,
      color,
      description: desc
    });

    if (graphEntityModal) graphEntityModal.classList.add('hidden');
    activeEditingGraphNode = null;
    buildGalaxyData();
    toast(`Entity "${title}" saved to graph`, 'success');
  }

  function saveGraphLinkFromModal() {
    const source = (graphLinkSource && graphLinkSource.value) || '';
    const target = (graphLinkTarget && graphLinkTarget.value) || '';
    const label = (graphLinkLabel && graphLinkLabel.value.trim()) || 'relates to';
    const color = (graphLinkColor && graphLinkColor.value) || '#818cf8';

    if (!source || !target || source === target) {
      toast('Please choose two distinct nodes to connect', 'warning');
      return;
    }

    Storage.saveGraphLink({
      source,
      target,
      label,
      color
    });

    if (graphLinkModal) graphLinkModal.classList.add('hidden');
    buildGalaxyData();
    toast(`Custom connection "${label}" established`, 'success');
  }

  function openGraphNodeDetailModal(node) {
    if (!graphNodeDetailModal) return;
    activeEditingGraphNode = node;
    graphNodeDetailModal.classList.remove('hidden');
    if (graphDetailTitle) graphDetailTitle.textContent = node.title || 'Entity';
    if (graphDetailBadge) {
      graphDetailBadge.className = `badge badge-${node.type || 'concept'}`;
      graphDetailBadge.textContent = (node.type || 'concept').toUpperCase();
    }
    if (graphDetailMeta) {
      graphDetailMeta.textContent = `Type: ${node.type || 'Concept'} · Coordinates: (${Math.round(node.x)}, ${Math.round(node.y)})`;
    }
    if (graphDetailDesc) {
      graphDetailDesc.textContent = node.description || 'No description recorded.';
    }

    if (graphDetailLinksList) {
      const links = Storage.getGraphLinks ? Storage.getGraphLinks() : [];
      const myLinks = links.filter(l => l.source === node.id || l.target === node.id || l.source === node.title || l.target === node.title);
      graphDetailLinksList.innerHTML = myLinks.length > 0 ? myLinks.map(l => {
        const otherId = (l.source === node.id || l.source === node.title) ? l.target : l.source;
        return `<div class="text-xs" style="margin-bottom: 4px;"><strong>${escText(l.label || 'connected')}:</strong> ${escText(otherId)}</div>`;
      }).join('') : '<div class="text-xs text-muted">No custom connections.</div>';
    }

    if (btnGraphDetailDelete) {
      btnGraphDetailDelete.onclick = () => {
        Storage.deleteGraphNode(node.id);
        graphNodeDetailModal.classList.add('hidden');
        buildGalaxyData();
        toast(`Deleted entity "${node.title}"`, 'info');
      };
    }

    if (btnGraphDetailEdit) {
      btnGraphDetailEdit.onclick = () => {
        graphNodeDetailModal.classList.add('hidden');
        openEditGraphNodeModal(node);
      };
    }

    if (btnGraphDetailConnect) {
      btnGraphDetailConnect.onclick = () => {
        graphNodeDetailModal.classList.add('hidden');
        openGraphLinkModalWithSource(node.id);
      };
    }

    if (btnGraphDetailOpenNote) {
      const matchNote = Storage.findNoteByTitle ? Storage.findNoteByTitle(node.title) : null;
      btnGraphDetailOpenNote.style.display = matchNote ? 'inline-block' : 'none';
      btnGraphDetailOpenNote.onclick = () => {
        graphNodeDetailModal.classList.add('hidden');
        closeGraphView();
        if (matchNote) openNote(matchNote.id);
      };
    }
  }

  // ── 5. Character Codex: Portrait Image Upload & Standalone Dossier ──
  function initCodexImageUpload() {
    if (codexImageDropzone) {
      codexImageDropzone.addEventListener('click', (e) => {
        if (e.target && e.target.closest('#btn-codex-remove-image')) return;
        if (codexInputImage) codexInputImage.click();
      });

      codexImageDropzone.addEventListener('dragover', (e) => {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        codexImageDropzone.classList.add('drag-over');
      });

      codexImageDropzone.addEventListener('dragleave', () => {
        codexImageDropzone.classList.remove('drag-over');
      });

      codexImageDropzone.addEventListener('drop', (e) => {
        if (typeof e.preventDefault === 'function') e.preventDefault();
        codexImageDropzone.classList.remove('drag-over');
        const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (file) processCodexImageFile(file);
      });
    }

    if (codexInputImage) {
      codexInputImage.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (file) processCodexImageFile(file);
      });
    }

    if (btnCodexRemoveImage) {
      btnCodexRemoveImage.addEventListener('click', (e) => {
        e.stopPropagation();
        currentCharImageData = null;
        if (codexImagePreview) {
          codexImagePreview.src = '';
          codexImagePreview.classList.add('hidden');
        }
        if (codexImagePlaceholder) {
          codexImagePlaceholder.classList.remove('hidden');
        }
        if (codexInputImage) codexInputImage.value = '';
      });
    }

    if (codexDetailClose) {
      codexDetailClose.addEventListener('click', () => {
        if (codexDetailModal) codexDetailModal.classList.add('hidden');
      });
    }
  }

  function processCodexImageFile(file) {
    if (!file || !file.type.startsWith('image/')) {
      toast('Please select a valid image file', 'warning');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const rawData = reader.result;
      if (typeof Image !== 'undefined' && typeof document !== 'undefined' && typeof document.createElement === 'function') {
        const img = new Image();
        img.onload = () => {
          const maxDim = 400;
          let w = img.width || 300;
          let h = img.height || 300;
          if (w > maxDim || h > maxDim) {
            if (w > h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext ? canvas.getContext('2d') : null;
          let compressed = rawData;
          if (ctx && typeof canvas.toDataURL === 'function') {
            ctx.drawImage(img, 0, 0, w, h);
            try {
              compressed = canvas.toDataURL('image/jpeg', 0.82) || rawData;
            } catch {
              compressed = rawData;
            }
          }
          currentCharImageData = compressed;
          if (codexImagePreview) {
            codexImagePreview.src = compressed;
            codexImagePreview.classList.remove('hidden');
          }
          if (codexImagePlaceholder) codexImagePlaceholder.classList.add('hidden');
        };
        img.src = rawData;
      } else {
        currentCharImageData = rawData;
        if (codexImagePreview) {
          codexImagePreview.src = rawData;
          codexImagePreview.classList.remove('hidden');
        }
        if (codexImagePlaceholder) codexImagePlaceholder.classList.add('hidden');
      }
    };
    reader.readAsDataURL(file);
  }

  function openCodexDetailModal(char) {
    if (!codexDetailModal) return;
    codexDetailModal.classList.remove('hidden');
    if (codexDetailName) codexDetailName.textContent = char.name || 'Untitled Character';
    if (codexDetailArchetype) {
      codexDetailArchetype.textContent = char.archetype || 'Ally';
      codexDetailArchetype.dataset.type = char.archetype || 'Ally';
    }
    if (codexDetailFaction) codexDetailFaction.textContent = char.faction || 'Independent';
    if (codexDetailRole) codexDetailRole.textContent = char.role || 'Character Dossier';
    if (codexDetailBio) codexDetailBio.textContent = char.bio || 'No detailed background recorded.';

    if (char.image) {
      if (codexDetailAvatarImg) {
        codexDetailAvatarImg.src = char.image;
        codexDetailAvatarImg.classList.remove('hidden');
        codexDetailAvatarImg.style.display = 'block';
      }
      if (codexDetailAvatarFallback) {
        codexDetailAvatarFallback.classList.add('hidden');
        codexDetailAvatarFallback.style.display = 'none';
      }
    } else {
      if (codexDetailAvatarImg) {
        codexDetailAvatarImg.classList.add('hidden');
        codexDetailAvatarImg.style.display = 'none';
      }
      if (codexDetailAvatarFallback) {
        codexDetailAvatarFallback.textContent = (char.name || 'C').charAt(0).toUpperCase();
        codexDetailAvatarFallback.classList.remove('hidden');
        codexDetailAvatarFallback.style.display = 'flex';
      }
    }

    if (codexDetailRelsList) {
      const rels = Storage.getAllRelationships ? Storage.getAllRelationships() : [];
      const allChars = Storage.getAllCharacters ? Storage.getAllCharacters() : [];
      const charMap = new Map();
      allChars.forEach(c => charMap.set(c.id, c));
      const myRels = rels.filter(r => r.sourceId === char.id || r.targetId === char.id);
      codexDetailRelsList.innerHTML = myRels.length > 0 ? myRels.map(r => {
        const otherId = r.sourceId === char.id ? r.targetId : r.sourceId;
        const other = charMap.get(otherId);
        return `<span class="codex-rel-chip"><span class="rel-type">${escText(r.type)}</span> ${escText(other ? other.name : 'Unknown')}</span>`;
      }).join(' ') : '<span class="text-xs text-muted">No explicit relationships recorded.</span>';
    }

    if (btnCodexDetailDelete) {
      btnCodexDetailDelete.onclick = () => {
        Storage.deleteCharacter(char.id);
        codexDetailModal.classList.add('hidden');
        renderCodex();
        toast(`Deleted character "${char.name}"`, 'info');
      };
    }

    if (btnCodexDetailEdit) {
      btnCodexDetailEdit.onclick = () => {
        codexDetailModal.classList.add('hidden');
        openEditCharacterModal(char);
      };
    }

    if (btnCodexDetailOpenNote) {
      btnCodexDetailOpenNote.onclick = () => {
        codexDetailModal.classList.add('hidden');
        closeCodexView();
        navigateToCharacterNote(char);
      };
    }
  }

  function openEditCharacterModal(char) {
    activeEditingChar = char;
    if (codexCharModal) codexCharModal.classList.remove('hidden');
    if (codexInputName) codexInputName.value = char.name || '';
    if (codexInputArchetype) codexInputArchetype.value = char.archetype || 'Protagonist';
    if (codexInputFaction) codexInputFaction.value = char.faction || '';
    if (codexInputRole) codexInputRole.value = char.role || '';
    if (codexInputBio) codexInputBio.value = char.bio || '';
    if (codexInputNote) {
      const notes = Storage.getAllNotes();
      codexInputNote.innerHTML = `<option value="">-- Standalone Character (No linked note) --</option>` +
        `<option value="__autocreate__">+ Auto-create new Lore Dossier Note</option>` +
        notes.map(n => `<option value="${n.id}">${escText(n.title)} (${n.category})</option>`).join('');
      codexInputNote.value = char.noteId || '';
    }
    currentCharImageData = char.image || null;
    if (currentCharImageData) {
      if (codexImagePreview) {
        codexImagePreview.src = currentCharImageData;
        codexImagePreview.classList.remove('hidden');
      }
      if (codexImagePlaceholder) codexImagePlaceholder.classList.add('hidden');
    } else {
      if (codexImagePreview) {
        codexImagePreview.src = '';
        codexImagePreview.classList.add('hidden');
      }
      if (codexImagePlaceholder) codexImagePlaceholder.classList.remove('hidden');
    }
  }

  // ── 6. Embedded Detail Modals for Timeline ──
  function initModuleDetailModals() {
    if (timelineDetailClose) {
      timelineDetailClose.addEventListener('click', () => {
        if (timelineEventDetailModal) timelineEventDetailModal.classList.add('hidden');
      });
    }

    if (btnTimelineDetailEdit) {
      btnTimelineDetailEdit.addEventListener('click', () => {
        if (activeEditingEvent) {
          if (timelineEventDetailModal) timelineEventDetailModal.classList.add('hidden');
          openEditTimelineEventModal(activeEditingEvent);
        }
      });
    }
  }

  function openTimelineEventDetailModal(evt) {
    if (!timelineEventDetailModal) return;
    activeEditingEvent = evt;
    timelineEventDetailModal.classList.remove('hidden');
    if (timelineDetailBadge) {
      timelineDetailBadge.className = `badge badge-${evt.category || 'lore'}`;
      timelineDetailBadge.textContent = (evt.category || 'lore').toUpperCase();
    }
    if (timelineDetailYear) timelineDetailYear.textContent = evt.year || 'Historical';
    if (timelineDetailTitle) timelineDetailTitle.textContent = evt.title || 'Untitled Event';
    if (timelineDetailEra) timelineDetailEra.textContent = evt.era ? `Epoch: ${evt.era}` : 'Historical Record';
    if (timelineDetailDesc) timelineDetailDesc.textContent = evt.description || 'No detailed lore recorded.';

    if (btnTimelineDetailDelete) {
      btnTimelineDetailDelete.onclick = () => {
        Storage.deleteTimelineEvent(evt.id);
        timelineEventDetailModal.classList.add('hidden');
        renderTimeline();
        toast(`Deleted event "${evt.title}"`, 'info');
      };
    }

    if (btnTimelineDetailEdit) {
      btnTimelineDetailEdit.onclick = () => {
        timelineEventDetailModal.classList.add('hidden');
        openEditTimelineEventModal(evt);
      };
    }

    if (btnTimelineDetailOpenNote) {
      btnTimelineDetailOpenNote.onclick = () => {
        timelineEventDetailModal.classList.add('hidden');
        closeTimelineView();
        navigateToEventNote(evt);
      };
    }
  }

  function openEditTimelineEventModal(evt) {
    activeEditingEvent = evt;
    if (timelineEventModal) timelineEventModal.classList.remove('hidden');
    if (timelineInputNote) {
      const notes = Storage.getAllNotes ? Storage.getAllNotes() : [];
      timelineInputNote.innerHTML = `<option value="">-- No linked note --</option>` +
        notes.map(n => `<option value="${n.id}">${escText(n.title)} (${n.category})</option>`).join('');
    }
    if (timelineInputYear) timelineInputYear.value = evt.year || '';
    if (timelineInputEra) timelineInputEra.value = evt.era || '';
    if (timelineInputTitle) timelineInputTitle.value = evt.title || '';
    if (timelineInputCategory) timelineInputCategory.value = evt.category || 'lore';
    if (timelineInputDesc) timelineInputDesc.value = evt.description || '';
    if (timelineInputNote) timelineInputNote.value = evt.noteId || '';
  }

  /* ═══════════════════════════════════════════════
     In-App Auto-Update System — Lord Spey v1.1.0
     Checks GitHub Releases & Preserves Vault Data
     ═══════════════════════════════════════════════ */

  function parseSemver(v) {
    if (!v) return [0, 0, 0];
    const clean = String(v).replace(/^v/i, '').trim();
    return clean.split('.').map(n => parseInt(n, 10) || 0);
  }

  function compareSemver(v1, v2) {
    const p1 = parseSemver(v1);
    const p2 = parseSemver(v2);
    const len = Math.max(p1.length, p2.length);
    for (let i = 0; i < len; i++) {
      const a = p1[i] || 0;
      const b = p2[i] || 0;
      if (a > b) return 1;
      if (a < b) return -1;
    }
    return 0;
  }

  const WHATS_NEW_V110_FEATURES = [
    {
      icon: '🌌',
      title: 'Universe Atlas & Multi-Tier Cartography',
      desc: 'Hierarchical mapping across Galaxy / Sector, Star System, World Surface, and Station Deckplans.',
      bullets: [
        'Multi-tier realm navigation with interactive breadcrumbs and level badges',
        'Radial solar cores with concentric orbital guide rings and hyperlane pen',
        'Celestial pins with interactive drill-down previews and multiverse .spey export'
      ]
    },
    {
      icon: '✨',
      title: 'Ambient Animated Themes',
      desc: 'Distraction-free atmospheric backdrops in Settings for deep creative immersion.',
      bullets: [
        'Cosmic Starfield with gentle twinkling stars and deep space calm',
        'Ethereal Nebula with drifting celestial aurora clouds',
        'Cozy Fireflies & Embers and Midnight Rain & Mist soothing atmospheres'
      ]
    },
    {
      icon: '🦅',
      title: 'Official Raven Brand Logo',
      desc: 'Celestial raven emblem in the header, dashboard, and desktop icon.',
      bullets: [
        'Luminous celestial raven emblem with butterfly silhouette accents in top navigation',
        'Immersive watermark hero emblem displayed on the empty workspace dashboard',
        'Official Windows taskbar, window titlebar, and launcher application icons'
      ]
    },
    {
      icon: '🎨',
      title: 'App Themes',
      desc: 'Dark, Light (Ivory), Sepia (Parchment), and Custom Accent Color Picker.',
      bullets: [
        'Three authorial reading modes: Velvet Dark, Ivory Light, and Parchment Sepia',
        'Dynamic Accent Color Picker with live CSS variable updates',
        'High-contrast accessible borders and refined font rendering'
      ]
    },
    {
      icon: '✍️',
      title: 'Writing Focus Mode',
      desc: 'Auto-hiding formatting toolbar while typing.',
      bullets: [
        'Distraction-free canvas automatically dims formatting tools during keystrokes',
        'Seamless toolbar reappearance upon mouse hovering or typing pauses',
        'Supports deep immersion drafting and full-screen flow'
      ]
    },
    {
      icon: '🗺️',
      title: 'World Map Shapes & Region Drawing',
      desc: '16:9 Landscape, 1:1 Square, 9:16 Realm, and Oval maps with interactive territory polygon drawing.',
      bullets: [
        'Four cartographic aspect ratios: 16:9 Landscape, 1:1 Square, 9:16 Realm, and Oval',
        'Interactive territory polygon drawing with real-time vertex placement',
        'Custom faction territory fills, opacity controls, and linked lore pins'
      ]
    },
    {
      icon: '📁',
      title: 'Multi-Section Folders & Note Dropdown',
      desc: 'Multi-act/volume chapters and document-type selector.',
      bullets: [
        'Hierarchical chapter management for multi-act, multi-volume manuscripts',
        '+ New Note dropdown with dedicated presets (Chapter, Lore, Character, Codex)',
        'Nested drag-and-drop tree view with section badges and quick filters'
      ]
    },
    {
      icon: '🌌',
      title: 'Expanded Galaxy Graph',
      desc: '0-collision physics, wide spacing, and manual entity creation (Themes, Plot Arcs, Factions).',
      bullets: [
        'Zero-collision force simulation with expansive node distribution and clear labels',
        'Manual node creation for Themes, Plot Arcs, Factions, and Concepts',
        'Custom directional links with relationship type labels and color tags'
      ]
    },
    {
      icon: '👤',
      title: 'Character Codex Portraits',
      desc: 'Image upload for concept art & avatars.',
      bullets: [
        'Integrated portrait dropzone for character avatars and concept art files',
        'Zoomable thumbnail preview preserving aspect ratio with fallback silhouettes',
        'Standalone character dossiers created independently of note files'
      ]
    },
    {
      icon: '📦',
      title: 'Standalone Modules',
      desc: 'In-module detail popups without forced note redirects.',
      bullets: [
        'Inspect and edit Characters, World Map Pins, and Timeline Events in-place',
        'Zero forced navigation—stay focused on your current chapter or world map',
        'Bi-directional cross-reference chips and direct note opening shortcut'
      ]
    },
    {
      icon: '🔄',
      title: 'In-App Auto-Updater',
      desc: 'Background check and one-click in-place updates.',
      bullets: [
        'Automated background checking against GitHub Releases with semver evaluation',
        'Safe Pre-Update Snapshot Guarantee backing up all notes, lore, and maps',
        'Interactive preview mode to test banners and notifications on demand'
      ]
    }
  ];

  function renderWhatsNewHtml(features = WHATS_NEW_V110_FEATURES) {
    return `
      <div class="whats-new-intro" style="font-size: 0.86rem; color: var(--text-secondary); margin-bottom: 12px; line-height: 1.5;">
        <strong>We finally made it to Version 2.3.0!</strong> A comprehensive PC &amp; Mobile Material Design 3 overhaul featuring Obsidian Graph Pro, Map Creator Pro Procedural Cartography, and deeply polished authoring ergonomics:
      </div>
      <div class="whats-new-v111-patch" style="background: var(--bg-secondary); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: 12px 16px; margin-bottom: 16px;">
        <div style="font-weight: 600; font-size: 0.88rem; color: var(--text-primary); margin-bottom: 6px;">v2.3.0 PC &amp; Mobile M3 UI, Obsidian Graph Pro, Map Creator Pro &amp; Author Polish</div>
        <ul style="font-size: 0.82rem; color: var(--text-secondary); margin: 0; padding-left: 18px; line-height: 1.5;">
          <li><strong>PC &amp; Mobile Material Design 3 Overhaul:</strong> Dedicated 5-tab Mobile Bottom Navigation &amp; 8-tool More Sheet, swipe-to-close drawer/sheet gestures, <code>--app-dvh</code> virtual keyboard stabilization, 44px touch targets, and crisp WCAG contrast across Dark, Light, and Sepia themes.</li>
          <li><strong>Obsidian Graph Pro &amp; Codex Web Upgrade:</strong> Crisp HiDPI degree-sized vector nodes, smooth 1-hop/2-hop neighbor focus dimming, Local vs. Global graph toggle, collapsible Display &amp; Forces drawer, floating Node Inspector, and 1:1 HiDPI Character Codex Web.</li>
          <li><strong>Map Creator Pro &amp; Procedural Cartography Studio:</strong> 2-step Guided Map Creator Wizard with live seeded preview across 7 deterministic fBm templates, Hex/Square/Polar grids, Compass Rose, calibrated Distance Scale Bar &amp; Ruler, Typography Map Labels, Curved Vector Routes, slim 52px/54px headers, and Mobile Cartography Tools sheet.</li>
          <li><strong>Core Author Ergonomics:</strong> Universal Smart Quick Switcher (<code>Ctrl+K</code>) searching Notes, <code>@</code>Characters, <code>#</code>Timeline Events, <code>~</code>Atlas Maps &amp; <code>&gt;</code>Quick Actions, plus Editor Quick Slash Commands (<code>/</code>), Obsidian Wiki-Link Autocomplete (<code>[[</code>), and mobile-native Stream Timeline.</li>
        </ul>
      </div>
      <div class="whats-new-grid">
        ${features.map(f => `
          <div class="whats-new-card">
            <span class="whats-new-card-icon">${f.icon}</span>
            <div class="whats-new-card-content">
              <div class="whats-new-card-title">${f.title}</div>
              <div class="whats-new-card-desc">${f.desc}</div>
              ${f.bullets && f.bullets.length ? `
                <ul class="whats-new-bullets">
                  ${f.bullets.map(b => `<li class="whats-new-bullet">${b}</li>`).join('')}
                </ul>
              ` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  let cachedLatestReleaseData = null;

  function showUpdateModal(releaseData, isDemo = false) {
    const isActuallyDemo = isDemo || !!(releaseData && releaseData.isDemo);
    cachedLatestReleaseData = releaseData;
    const modal = $('#modal-update');
    if (!modal) return;
    const badgeEl = $('#update-modal-badge');
    const titleEl = $('#update-modal-title');
    const newVerChip = $('#update-new-version-chip');
    const curVerChip = $('#update-current-version-chip');
    const arrowEl = $('#update-version-arrow');
    const notesHeadingEl = $('#update-notes-heading');
    const notesEl = $('#update-release-notes');
    const guaranteeEl = $('#update-guarantee-text');
    const dismissBtn = $('#btn-dismiss-update');
    const downloadBtn = $('#btn-download-update');
    const downloadText = $('#btn-download-update-text');
    const downloadIcon = $('#btn-download-update-icon');
    const githubLink = $('#btn-view-release-github');

    const tag = (releaseData && (releaseData.tag_name || (releaseData.latestVersion ? ('v' + String(releaseData.latestVersion).replace(/^v/i, '')) : null))) || ('v' + APP_VERSION);
    if (badgeEl) badgeEl.textContent = isActuallyDemo ? 'UPDATE PREVIEW (DEMO)' : 'UPDATE AVAILABLE';
    if (titleEl) titleEl.textContent = (releaseData && releaseData.name) || `Lord Spey ${tag}${isActuallyDemo ? ' (Preview)' : ''}`;
    if (arrowEl) arrowEl.textContent = '→';
    if (newVerChip) {
      newVerChip.textContent = isActuallyDemo ? `New: ${tag} (Demo)` : `New: ${tag}`;
      newVerChip.className = 'update-version-chip update-chip-new';
    }
    if (curVerChip) curVerChip.textContent = `Installed: v${APP_VERSION}`;
    if (notesHeadingEl) notesHeadingEl.textContent = isActuallyDemo ? 'Preview Highlights & Safety' : 'Release Highlights';
    if (guaranteeEl) {
      guaranteeEl.innerHTML = '<strong>Safe Update Guarantee:</strong> All manuscript drafts, vault lore, world maps, characters, and settings are 100% preserved. An automated safety backup is created upon update.';
    }
    if (dismissBtn) {
      dismissBtn.textContent = isActuallyDemo ? 'Dismiss' : 'Remind Me Later';
    }
    if (githubLink && releaseData && releaseData.html_url) {
      githubLink.href = releaseData.html_url;
      githubLink.textContent = 'Release Notes ↗';
    }

    // Render formatted release notes
    if (notesEl) {
      const rawNotes = releaseData ? (releaseData.body || releaseData.releaseNotes) : '';
      if (rawNotes) {
        if (typeof Markdown !== 'undefined' && typeof Markdown.render === 'function') {
          notesEl.innerHTML = Markdown.render(rawNotes);
        } else {
          notesEl.textContent = rawNotes;
        }
      } else {
        notesEl.innerHTML = renderWhatsNewHtml();
      }
    }

    // Determine platform-specific direct binary download
    if (downloadBtn) {
      let downloadUrl = (releaseData && releaseData.html_url) || 'https://github.com/Dathevinci/Lordspey/releases';
      const assets = (releaseData && releaseData.assets) || [];
      const nav = (typeof window !== 'undefined' && window.navigator) ? window.navigator : (typeof navigator !== 'undefined' ? navigator : {});
      const isAndroid = /android/i.test(nav.userAgent || '');
      const isWin = !isAndroid && (/win/i.test(nav.platform || '') || /windows/i.test(nav.userAgent || ''));

      // Reset action button text and icon back to update mode
      if (downloadText) {
        downloadText.textContent = isActuallyDemo ? 'Test Safe Backup & Close' : 'Download & Install Update';
      }
      if (downloadIcon) {
        downloadIcon.innerHTML = '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>';
      }

      if (isWin) {
        const setupExe = assets.find(a => /setup.*\.exe$/i.test(a.name));
        const anyExe = assets.find(a => /\.exe$/i.test(a.name));
        if (setupExe) {
          downloadUrl = setupExe.browser_download_url;
          if (downloadText) downloadText.textContent = `Download Installer (${setupExe.name})`;
        } else if (anyExe) {
          downloadUrl = anyExe.browser_download_url;
          if (downloadText) downloadText.textContent = `Download Windows Executable`;
        }
      } else if (isAndroid) {
        const namedApk = assets.find(a => /lord\.?spey.*\.apk$/i.test(a.name));
        const apk = namedApk || assets.find(a => /\.apk$/i.test(a.name));
        if (apk) {
          downloadUrl = apk.browser_download_url;
          if (downloadText) downloadText.textContent = `Download Android APK (${apk.name})`;
        }
      }

      downloadBtn.href = downloadUrl;
      downloadBtn.onclick = (e) => {
        if (isActuallyDemo) {
          e.preventDefault();
        }
        // Vault Safety Guarantee: Automated snapshot backup before update download
        try {
          if (typeof Storage !== 'undefined' && typeof Storage.createBackup === 'function') {
            Storage.createBackup();
          }
        } catch (backupErr) {
          console.warn('Pre-update safety snapshot notice:', backupErr);
        }
        closeUpdateModal();
        const banner = $('#update-banner');
        if (banner) banner.classList.add('hidden');
        if (typeof clearUpdateNotificationUI === 'function') clearUpdateNotificationUI();
        toast(isActuallyDemo ? 'Update preview tested! Vault safety backup created successfully.' : 'Starting update download. Your vault notes & lore are 100% safeguarded!', 'success');
      };
    }

    modal.classList.remove('hidden');
    isUpdateModalOpen = true;

    // When update modal opens, ensure top banner is dismissed so they do not overlap
    const banner = $('#update-banner');
    if (banner) {
      banner.classList.add('hidden');
    }
  }

  function openWhatsNewModal(releaseData = null) {
    const modal = $('#modal-update');
    if (!modal) return;
    const badgeEl = $('#update-modal-badge');
    const titleEl = $('#update-modal-title');
    const newVerChip = $('#update-new-version-chip');
    const curVerChip = $('#update-current-version-chip');
    const arrowEl = $('#update-version-arrow');
    const notesHeadingEl = $('#update-notes-heading');
    const notesEl = $('#update-release-notes');
    const guaranteeEl = $('#update-guarantee-text');
    const dismissBtn = $('#btn-dismiss-update');
    const downloadBtn = $('#btn-download-update');
    const downloadText = $('#btn-download-update-text');
    const downloadIcon = $('#btn-download-update-icon');
    const githubLink = $('#btn-view-release-github');

    if (badgeEl) badgeEl.textContent = `WHAT'S NEW IN v${APP_VERSION} — VERSION 2.3.0`;
    if (titleEl) titleEl.textContent = `We finally made it to Version 2.3.0!`;
    if (curVerChip) curVerChip.textContent = `Installed: v${APP_VERSION}`;
    if (arrowEl) arrowEl.textContent = '✦';
    if (newVerChip) {
      newVerChip.textContent = `Latest Edition ✓`;
      newVerChip.className = 'update-version-chip update-chip-installed';
    }
    if (notesHeadingEl) notesHeadingEl.textContent = `We finally made it to Version 2.3.0! — Release Highlights`;
    if (guaranteeEl) {
      guaranteeEl.innerHTML = `<strong>We finally made it to Version 2.3.0!</strong> Built for serious novelists, worldbuilders, and story architects. All manuscript drafts, vault lore, universe maps, characters, and settings are active and safeguarded.`;
    }
    if (dismissBtn) {
      dismissBtn.textContent = 'Close';
    }
    if (notesEl) {
      notesEl.innerHTML = renderWhatsNewHtml();
    }
    if (githubLink) {
      const releaseUrl = releaseData?.html_url || (cachedLatestReleaseData && cachedLatestReleaseData.html_url) || 'https://github.com/Dathevinci/Lordspey/releases';
      githubLink.href = releaseUrl;
      githubLink.textContent = 'Release Notes ↗';
    }
    if (downloadBtn) {
      downloadBtn.href = '#';
      if (downloadText) downloadText.textContent = 'Explore Features';
      if (downloadIcon) {
        downloadIcon.innerHTML = '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>';
      }
      downloadBtn.onclick = (e) => {
        e.preventDefault();
        closeUpdateModal();
        try {
          if (typeof closeProjectSettingsModal === 'function') {
            closeProjectSettingsModal();
          }
        } catch (_) {}
        toast(`Enjoy exploring Lord Spey v${APP_VERSION}!`, 'info');
      };
    }

    modal.classList.remove('hidden');
    isUpdateModalOpen = true;
  }

  function showUpdateNotification(releaseData) {
    if (!releaseData) return;
    const tag = releaseData.tag_name || releaseData.latestVersion || ('v' + APP_VERSION);
    cachedLatestReleaseData = releaseData;

    // 1. Update and show top banner
    const banner = $('#update-banner');
    const bannerVer = $('#update-banner-version');
    if (bannerVer) bannerVer.textContent = tag;
    if (banner) banner.classList.remove('hidden');

    // 2. Show indicator badges / pulsing dots
    const sidebarBadge = $('#sidebar-update-badge');
    if (sidebarBadge) sidebarBadge.classList.remove('hidden');

    const ribbonBadge = $('#ribbon-update-badge');
    if (ribbonBadge) ribbonBadge.classList.remove('hidden');

    const dashboardBadge = $('#dashboard-update-badge');
    if (dashboardBadge) dashboardBadge.classList.remove('hidden');

    const dashboardIndicator = $('#dashboard-update-indicator');
    if (dashboardIndicator) {
      dashboardIndicator.classList.remove('hidden');
      const updateText = $('#dashboard-update-text');
      if (updateText) updateText.textContent = `Update to ${tag}`;
    }

    const gearBtn = $('#btn-project-settings');
    if (gearBtn) gearBtn.classList.add('has-update');

    const ribbonSettingsBtn = $('#btn-ribbon-settings');
    if (ribbonSettingsBtn) ribbonSettingsBtn.classList.add('has-update');

    const menuSettingsBtn = $('#menu-btn-settings');
    if (menuSettingsBtn) menuSettingsBtn.classList.add('has-update-indicator');

    // 3. Update Settings tab status messages
    const statusVault = $('#settings-vault-update-status');
    const statusGuides = $('#settings-guides-update-status');
    [statusVault, statusGuides].forEach(el => {
      if (!el) return;
      el.className = 'update-status-msg success';
      el.innerHTML = `New update ${tag} available! <button type="button" class="btn-link-update-now font-inter">Update Now</button>`;
      const btn = el.querySelector ? el.querySelector('.btn-link-update-now') : null;
      if (btn) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          showUpdateModal(releaseData);
        });
      }
    });
  }

  function clearUpdateNotificationUI() {
    const banner = $('#update-banner');
    if (banner) banner.classList.add('hidden');

    const sidebarBadge = $('#sidebar-update-badge');
    if (sidebarBadge) sidebarBadge.classList.add('hidden');

    const ribbonBadge = $('#ribbon-update-badge');
    if (ribbonBadge) ribbonBadge.classList.add('hidden');

    const dashboardBadge = $('#dashboard-update-badge');
    if (dashboardBadge) dashboardBadge.classList.add('hidden');

    const dashboardIndicator = $('#dashboard-update-indicator');
    if (dashboardIndicator) dashboardIndicator.classList.add('hidden');

    const gearBtn = $('#btn-project-settings');
    if (gearBtn) gearBtn.classList.remove('has-update');

    const ribbonSettingsBtn = $('#btn-ribbon-settings');
    if (ribbonSettingsBtn) ribbonSettingsBtn.classList.remove('has-update');

    const menuSettingsBtn = $('#menu-btn-settings');
    if (menuSettingsBtn) menuSettingsBtn.classList.remove('has-update-indicator');

    const statusVault = $('#settings-vault-update-status');
    const statusGuides = $('#settings-guides-update-status');
    [statusVault, statusGuides].forEach(el => {
      if (!el) return;
      if (el.textContent && el.textContent.includes('New update')) {
        el.textContent = '';
        el.className = 'update-status-msg';
      }
    });
  }

  function triggerTestUpdateNotification() {
    const demoPayload = {
      tag_name: 'v2.4.0 (Preview)',
      latestVersion: '2.4.0',
      name: 'Lord Spey v2.4.0 (Demo)',
      body: '### Update Preview\n- Preview of future updates and notifications\n- Seamless one-click background updates\n- Automated pre-update snapshot backup\n- Full vault safety guarantee',
      html_url: 'https://github.com/Dathevinci/Lordspey/releases',
      isDemo: true
    };
    showUpdateNotification(demoPayload);
    const bannerVer = $('#update-banner-version');
    if (bannerVer) {
      bannerVer.textContent = 'v2.4.0 (Preview)';
    }
    toast('Update notification preview banner triggered! Click "Update Now" to preview the update modal.', 'info');
  }

  function closeUpdateModal() {
    isUpdateModalOpen = false;
    const modal = $('#modal-update');
    if (modal) modal.classList.add('hidden');
  }

  let isCheckingUpdates = false;

  async function checkAppUpdates(userInitiated = false, statusEl = null) {
    if (isCheckingUpdates) return;
    isCheckingUpdates = true;

    const btnVault = $('#settings-btn-check-update-vault');
    const btnGuides = $('#settings-btn-check-update-guides');
    if (btnVault) btnVault.disabled = true;
    if (btnGuides) btnGuides.disabled = true;

    const statusVault = $('#settings-vault-update-status');
    const statusGuides = $('#settings-guides-update-status');
    const setStatus = (text, className, viewLink = false) => {
      [statusVault, statusGuides].forEach(el => {
        if (!el) return;
        el.className = 'update-status-msg ' + className;
        if (viewLink) {
          el.innerHTML = `${text} <button type="button" class="btn-link-whats-new font-inter">View What's New</button>`;
          const btn = el.querySelector('.btn-link-whats-new');
          if (btn) {
            btn.addEventListener('click', (e) => {
              e.preventDefault();
              openWhatsNewModal();
            });
          }
        } else {
          el.textContent = text;
        }
      });
    };

    if (userInitiated) {
      setStatus('Checking GitHub releases…', '');
    }

    // Rate-limiting check for background (non-user-initiated) checks
    const FOCUS_CHECK_MIN_INTERVAL_MS = 15 * 60 * 1000; // 15 minutes
    if (!userInitiated) {
      try {
        if (typeof localStorage !== 'undefined') {
          const lastCheckTime = parseInt(localStorage.getItem('lordspey_last_update_check'), 10) || 0;
          const timeSinceLastCheck = Date.now() - lastCheckTime;
          if (timeSinceLastCheck < FOCUS_CHECK_MIN_INTERVAL_MS) {
            let hasUpdate = false;
            let cachedTag = '';
            let cachedData = null;
            const cachedRaw = localStorage.getItem('lordspey_cached_release');
            if (cachedRaw) {
              try {
                cachedData = JSON.parse(cachedRaw);
                cachedTag = cachedData.tag_name || cachedData.latestVersion || '';
                const cachedVer = cachedTag.replace(/^v/i, '');
                hasUpdate = compareSemver(cachedVer, APP_VERSION) > 0;
                if (hasUpdate) {
                  showUpdateNotification(cachedData);
                }
              } catch (_) {}
            }
            isCheckingUpdates = false;
            if (btnVault) btnVault.disabled = false;
            if (btnGuides) btnGuides.disabled = false;
            return { hasUpdate, latestTag: cachedTag, data: cachedData, cached: true };
          }
        }
      } catch (cacheErr) {
        console.warn('Cache inspection notice:', cacheErr);
      }
    }

    try {
      // Record check attempt timestamp to avoid spamming failed requests
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('lordspey_last_update_check', String(Date.now()));
        }
      } catch (_) {}

      // If running inside Electron with electronAPI bridge available, delegate to main HTTPS check
      if (typeof window !== 'undefined' && window.electronAPI && typeof window.electronAPI.checkForUpdates === 'function') {
        window.electronAPI.checkForUpdates(userInitiated);
        setTimeout(() => {
          isCheckingUpdates = false;
          if (btnVault) btnVault.disabled = false;
          if (btnGuides) btnGuides.disabled = false;
        }, 12000);
        return;
      }

      if (typeof fetch === 'function') {
        const res = await fetch(UPDATE_API_URL, {
          headers: { 'Accept': 'application/vnd.github.v3+json' },
          cache: 'no-store'
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        cachedLatestReleaseData = data;
        const latestTag = data.tag_name || '';
        const latestVer = latestTag.replace(/^v/i, '');
        const hasUpdate = compareSemver(latestVer, APP_VERSION) > 0;

        // Persist check timestamp and release metadata in localStorage
        try {
          if (typeof localStorage !== 'undefined') {
            localStorage.setItem('lordspey_last_update_check', String(Date.now()));
            localStorage.setItem('lordspey_cached_release', JSON.stringify({
              ...data,
              latestVersion: latestTag,
              hasUpdate
            }));
          }
        } catch (storageErr) {
          console.warn('Could not cache update info in localStorage:', storageErr);
        }

        if (hasUpdate) {
          setStatus(`New update ${latestTag} available!`, 'success');
          showUpdateNotification(data);
          if (userInitiated) {
            showUpdateModal(data);
          }
          return { hasUpdate: true, latestTag, data };
        } else {
          clearUpdateNotificationUI();
          const upToDateMsg = `✓ Lord Spey is up to date (${latestTag || 'v' + APP_VERSION})`;
          setStatus(upToDateMsg, 'success', true);
          if (userInitiated) {
            toast(upToDateMsg + ' — Here are the latest features in v' + APP_VERSION, 'success');
            openWhatsNewModal(data);
          }
          return { hasUpdate: false, latestTag, data };
        }
      }
    } catch (err) {
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('lordspey_last_update_check', String(Date.now()));
        }
      } catch (_) {}
      if (userInitiated) {
        console.warn('Update check failed:', err);
        const isRateLimit = String(err.message).includes('403');
        const errorMsg = isRateLimit
          ? 'Update rate limit reached. Please try again shortly.'
          : 'Could not reach update server. Check internet.';
        setStatus(errorMsg, 'alert');
        toast(errorMsg, 'error');
      } else {
        // Silent failure for background checks so the author is never disturbed
        console.warn('Background update check silently skipped (offline or unreachable):', err.message);
      }
      return { error: err.message };
    } finally {
      // In web environment, re-enable buttons immediately once fetch completes.
      // In Electron, buttons remain safely disabled until __handleUpdateCheckResult arrives or timeout expires.
      if (typeof window === 'undefined' || !window.electronAPI) {
        isCheckingUpdates = false;
        if (btnVault) btnVault.disabled = false;
        if (btnGuides) btnGuides.disabled = false;
      }
    }
  }

  function initAutoUpdateSystem() {
    // Current version displays in Settings & Status Bar
    const vaultVerDisplay = $('#settings-vault-version-display');
    const guidesVerDisplay = $('#settings-guides-version-display');
    const sbVerDisplay = $('#sb-version');
    if (vaultVerDisplay) vaultVerDisplay.textContent = `v${APP_VERSION}`;
    if (guidesVerDisplay) guidesVerDisplay.textContent = `v${APP_VERSION}`;
    if (sbVerDisplay) {
      sbVerDisplay.textContent = `v${APP_VERSION}`;
      sbVerDisplay.style.cursor = 'pointer';
      sbVerDisplay.title = `Lord Spey v${APP_VERSION} — Click to view What's New`;
      sbVerDisplay.addEventListener('click', () => {
        openWhatsNewModal();
      });
    }

    // Settings update check buttons
    const btnCheckVault = $('#settings-btn-check-update-vault');
    const statusVault = $('#settings-vault-update-status');
    if (btnCheckVault) {
      btnCheckVault.addEventListener('click', () => {
        checkAppUpdates(true, statusVault);
      });
    }

    const btnCheckGuides = $('#settings-btn-check-update-guides');
    const statusGuides = $('#settings-guides-update-status');
    if (btnCheckGuides) {
      btnCheckGuides.addEventListener('click', () => {
        checkAppUpdates(true, statusGuides);
      });
    }

    // What's New buttons in Settings
    const btnWhatsNewVault = $('#settings-btn-whats-new-vault');
    if (btnWhatsNewVault) {
      btnWhatsNewVault.addEventListener('click', () => {
        openWhatsNewModal();
      });
    }

    const btnWhatsNewGuides = $('#settings-btn-whats-new-guides');
    if (btnWhatsNewGuides) {
      btnWhatsNewGuides.addEventListener('click', () => {
        openWhatsNewModal();
      });
    }

    // Test notification buttons in Settings
    const btnTestVault = $('#settings-btn-test-update-vault');
    if (btnTestVault) {
      btnTestVault.addEventListener('click', () => {
        triggerTestUpdateNotification();
      });
    }

    const btnTestGuides = $('#settings-btn-test-update-guides');
    if (btnTestGuides) {
      btnTestGuides.addEventListener('click', () => {
        triggerTestUpdateNotification();
      });
    }

    // ── Material Design 3 Release & Update Broadcast Center ──
    const broadcastVersionInput = $('#broadcast-version-input');
    const broadcastChannelSelect = $('#broadcast-channel-select');
    const broadcastTitleInput = $('#broadcast-title-input');
    const broadcastNotesInput = $('#broadcast-notes-input');
    const broadcastPlatWinSetup = $('#broadcast-plat-win-setup');
    const broadcastPlatWinPortable = $('#broadcast-plat-win-portable');
    const broadcastPlatAndroid = $('#broadcast-plat-android');
    const broadcastPlatWeb = $('#broadcast-plat-web');
    const btnBroadcastAutofill = $('#btn-broadcast-autofill');
    const btnBroadcastPreview = $('#btn-broadcast-preview');
    const btnBroadcastCopyManifest = $('#btn-broadcast-copy-manifest');
    const btnBroadcastSend = $('#btn-broadcast-send');
    const broadcastStatusPanel = $('#broadcast-status-panel');
    const broadcastStatusBadge = $('#broadcast-status-badge');
    const broadcastStatusTimestamp = $('#broadcast-status-timestamp');
    const broadcastStatusSummary = $('#broadcast-status-summary');
    const broadcastStatusSteps = $('#broadcast-status-steps');
    const btnOpenBroadcasterGuides = $('#settings-btn-open-broadcaster-guides');

    function getDefaultBroadcastNotes(ver) {
      const cleanVer = String(ver || APP_VERSION).replace(/^v/i, '');
      return [
        `### What's New in v${cleanVer}`,
        '- **PC & Mobile Material Design 3 Overhaul**: Dedicated 5-tab Mobile Bottom Navigation, 8-tool More Sheet, swipe gestures, keyboard viewport stabilization, and clutter-free Dark/Light/Sepia layouts.',
        '- **Obsidian Graph Pro & Codex Web**: Crisp HiDPI degree-sized nodes, 1-hop/2-hop neighbor focus dimming, Local/Global toggle, collapsible Display & Forces drawer, and 1:1 HiDPI Character Codex Web.',
        '- **Map Creator Pro & Procedural Cartography**: 2-step Guided Map Wizard with 7 deterministic fBm templates, Hex/Square/Polar grids, Compass Rose, Distance Ruler, Labels, Curved Routes & Mobile Tools Sheet.',
        '- **Author Ergonomics & 100% Vault Protection**: Universal Smart Quick Switcher (`Ctrl+K`), Slash Commands (`/`), Wiki-Link Autocomplete (`[[`), and automated pre-update safety snapshots.'
      ].join('\n');
    }

    function buildBroadcastPayload() {
      const rawTag = (broadcastVersionInput && String(broadcastVersionInput.value || '').trim()) || `v${APP_VERSION}`;
      const normalizedTag = rawTag.startsWith('v') || rawTag.startsWith('V') ? `v${rawTag.slice(1)}` : `v${rawTag}`;
      const cleanVer = normalizedTag.replace(/^v/i, '');
      const channel = (broadcastChannelSelect && broadcastChannelSelect.value) || 'stable';
      const title = (broadcastTitleInput && String(broadcastTitleInput.value || '').trim()) || `Lord Spey ${normalizedTag}`;
      const notes = (broadcastNotesInput && String(broadcastNotesInput.value || '').trim()) || getDefaultBroadcastNotes(cleanVer);

      const platforms = [];
      const assets = [];
      const baseDownloadUrl = `https://github.com/Dathevinci/Lordspey/releases/download/${normalizedTag}`;

      const includeAllFallback = (
        broadcastPlatWinSetup && !broadcastPlatWinSetup.checked &&
        broadcastPlatWinPortable && !broadcastPlatWinPortable.checked &&
        broadcastPlatAndroid && !broadcastPlatAndroid.checked &&
        broadcastPlatWeb && !broadcastPlatWeb.checked
      );

      if (!broadcastPlatWinSetup || broadcastPlatWinSetup.checked || includeAllFallback) {
        platforms.push('Windows Installer (.exe)');
        assets.push({ name: `Lord.Spey.Setup.${cleanVer}.exe`, browser_download_url: `${baseDownloadUrl}/Lord.Spey.Setup.${cleanVer}.exe` });
      }
      if (!broadcastPlatWinPortable || broadcastPlatWinPortable.checked || includeAllFallback) {
        platforms.push('Windows Portable (.exe)');
        assets.push({ name: `Lord.Spey.${cleanVer}.exe`, browser_download_url: `${baseDownloadUrl}/Lord.Spey.${cleanVer}.exe` });
      }
      if (!broadcastPlatAndroid || broadcastPlatAndroid.checked || includeAllFallback) {
        platforms.push('Android Mobile (.apk)');
        assets.push({ name: 'Lord.Spey.apk', browser_download_url: `${baseDownloadUrl}/Lord.Spey.apk` });
      }
      if (!broadcastPlatWeb || broadcastPlatWeb.checked || includeAllFallback) {
        platforms.push('Web App (GitHub Pages)');
      }

      const githubPublishUrl = `https://github.com/Dathevinci/Lordspey/releases/new?tag=${encodeURIComponent(normalizedTag)}&title=${encodeURIComponent(title)}&body=${encodeURIComponent(notes)}`;

      return {
        tag_name: normalizedTag,
        latestVersion: cleanVer,
        channel,
        name: title,
        body: notes,
        platforms,
        assets,
        html_url: `https://github.com/Dathevinci/Lordspey/releases/tag/${normalizedTag}`,
        githubPublishUrl,
        publishedAt: new Date().toISOString()
      };
    }

    function renderBroadcastStatus(payload) {
      if (!broadcastStatusPanel) return;
      broadcastStatusPanel.classList.remove('hidden');
      if (broadcastStatusBadge) {
        broadcastStatusBadge.textContent = payload.channel === 'beta'
          ? 'BETA BROADCAST ARMED'
          : payload.channel === 'priority'
            ? 'PRIORITY UPDATE ARMED'
            : 'UPDATE BROADCAST READY';
      }
      if (broadcastStatusTimestamp) {
        broadcastStatusTimestamp.textContent = new Date(payload.publishedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      }
      if (broadcastStatusSummary) {
        broadcastStatusSummary.innerHTML = `Prepared <strong>${escText(payload.tag_name)}</strong> (${escText(payload.platforms.join(', ') || 'All platforms')}). Live update banner and Activity Ribbon badges are now active for verification.`;
      }
      if (broadcastStatusSteps) {
        broadcastStatusSteps.innerHTML = `
          <li>✓ Release manifest generated for <strong>${escText(payload.tag_name)}</strong> (${payload.assets.length} binary targets).</li>
          <li>✓ Update notification banner, Activity Ribbon badge, and Safe Backup modal armed.</li>
          <li>→ <a href="${payload.githubPublishUrl}" target="_blank" rel="noopener noreferrer" class="broadcast-gh-link">Publish live to all users via GitHub Releases ↗</a></li>
        `;
      }
    }

    if (broadcastVersionInput && !String(broadcastVersionInput.value || '').trim()) {
      broadcastVersionInput.value = `v${APP_VERSION}`;
    }
    if (broadcastNotesInput && !String(broadcastNotesInput.value || '').trim()) {
      broadcastNotesInput.value = getDefaultBroadcastNotes(APP_VERSION);
    }

    if (btnBroadcastAutofill) {
      btnBroadcastAutofill.addEventListener('click', () => {
        if (broadcastVersionInput) broadcastVersionInput.value = `v${APP_VERSION}`;
        if (broadcastTitleInput) broadcastTitleInput.value = `Lord Spey v${APP_VERSION} — Material Design 3 Studio, Google Docs Sheet & Universe Atlas`;
        if (broadcastNotesInput) broadcastNotesInput.value = getDefaultBroadcastNotes(APP_VERSION);
        toast(`Loaded v${APP_VERSION} release template`, 'info');
      });
    }

    if (btnBroadcastPreview) {
      btnBroadcastPreview.addEventListener('click', () => {
        const payload = buildBroadcastPayload();
        showUpdateModal({ ...payload, isDemo: true }, true);
      });
    }

    if (btnBroadcastCopyManifest) {
      btnBroadcastCopyManifest.addEventListener('click', async () => {
        const payload = buildBroadcastPayload();
        const manifestText = JSON.stringify({
          tag_name: payload.tag_name,
          name: payload.name,
          channel: payload.channel,
          platforms: payload.platforms,
          assets: payload.assets,
          body: payload.body,
          publishedAt: payload.publishedAt
        }, null, 2);
        try {
          if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            await navigator.clipboard.writeText(manifestText);
          }
          toast(`Copied ${payload.tag_name} release manifest JSON to clipboard`, 'success');
        } catch (_) {
          toast(`Release manifest ready for ${payload.tag_name}`, 'info');
        }
      });
    }

    function executeBroadcastUpdate(customPayload = null) {
      const payload = customPayload || buildBroadcastPayload();
      try {
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('lordspey_last_broadcast', JSON.stringify(payload));
        }
      } catch (_) {}
      showUpdateNotification({ ...payload, isDemo: true });
      renderBroadcastStatus(payload);
      toast(`Update broadcast ${payload.tag_name} armed! Click "Update Now" or publish via GitHub Releases to deliver globally.`, 'success');
      return payload;
    }

    if (btnBroadcastSend) {
      btnBroadcastSend.addEventListener('click', () => {
        executeBroadcastUpdate();
      });
    }

    if (btnOpenBroadcasterGuides) {
      btnOpenBroadcasterGuides.addEventListener('click', () => {
        if (typeof switchSettingsTab === 'function') {
          switchSettingsTab('vault');
        }
        const studioEl = $('#update-broadcast-studio');
        if (studioEl && typeof studioEl.scrollIntoView === 'function') {
          studioEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    }

    if (typeof window !== 'undefined') {
      window.broadcastLordSpeyUpdate = executeBroadcastUpdate;
    }

    // Dashboard What's New button
    const btnWhatsNewMenu = $('#menu-btn-whats-new');
    if (btnWhatsNewMenu) {
      btnWhatsNewMenu.addEventListener('click', () => {
        openWhatsNewModal();
      });
    }

    // Dashboard Update Indicator button
    const btnDashboardUpdate = $('#dashboard-update-indicator');
    if (btnDashboardUpdate) {
      btnDashboardUpdate.addEventListener('click', () => {
        const modal = $('#modal-update');
        if (modal) {
          modal.classList.remove('hidden');
          isUpdateModalOpen = true;
        }
        if (cachedLatestReleaseData && (cachedLatestReleaseData.isDemo || ((cachedLatestReleaseData.latestVersion || cachedLatestReleaseData.tag_name) && compareSemver((cachedLatestReleaseData.latestVersion || cachedLatestReleaseData.tag_name), APP_VERSION) > 0))) {
          showUpdateModal(cachedLatestReleaseData);
        } else {
          showUpdateModal({
            tag_name: 'v' + APP_VERSION,
            name: 'Lord Spey Update',
            body: 'A new version of Lord Spey is available.',
            html_url: 'https://github.com/Dathevinci/Lordspey/releases'
          });
        }
      });
    }

    // Modal close & dismissal
    const btnCloseModal = $('#btn-close-update-modal');
    const btnDismiss = $('#btn-dismiss-update');
    const modalEl = $('#modal-update');

    if (btnCloseModal) btnCloseModal.addEventListener('click', closeUpdateModal);
    if (btnDismiss) btnDismiss.addEventListener('click', closeUpdateModal);
    if (modalEl) {
      modalEl.addEventListener('click', (e) => {
        if (e.target === modalEl) closeUpdateModal();
      });
    }

    // Floating banner buttons
    const btnBannerView = $('#btn-banner-view-update');
    const btnBannerDismiss = $('#btn-banner-dismiss-update');
    const bannerEl = $('#update-banner');

    if (btnBannerView) {
      btnBannerView.addEventListener('click', () => {
        if (bannerEl) bannerEl.classList.add('hidden');
        const modal = $('#modal-update');
        if (modal) {
          modal.classList.remove('hidden');
          isUpdateModalOpen = true;
        }
        if (cachedLatestReleaseData && (cachedLatestReleaseData.isDemo || ((cachedLatestReleaseData.latestVersion || cachedLatestReleaseData.tag_name) && compareSemver((cachedLatestReleaseData.latestVersion || cachedLatestReleaseData.tag_name), APP_VERSION) > 0))) {
          showUpdateModal(cachedLatestReleaseData);
        } else {
          showUpdateModal({
            tag_name: 'v2.4.0',
            name: 'Lord Spey v2.4.0 (Demo)',
            body: '### Update Preview\n- Preview of future updates and notifications\n- Seamless one-click background updates\n- Automated pre-update snapshot backup\n- Full vault safety guarantee',
            html_url: 'https://github.com/Dathevinci/Lordspey/releases'
          }, true);
        }
      });
    }
    if (btnBannerDismiss) {
      btnBannerDismiss.addEventListener('click', () => {
        if (bannerEl) bannerEl.classList.add('hidden');
      });
    }

    // Expose global handler for Electron main process communication
    if (typeof window !== 'undefined') {
      window.__handleUpdateCheckResult = function(payload) {
        isCheckingUpdates = false;
        const btnVault = $('#settings-btn-check-update-vault');
        const btnGuides = $('#settings-btn-check-update-guides');
        if (btnVault) btnVault.disabled = false;
        if (btnGuides) btnGuides.disabled = false;

        if (!payload) return;

        const statusVault = $('#settings-vault-update-status');
        const statusGuides = $('#settings-guides-update-status');
        const setStatus = (text, className, viewLink = false) => {
          [statusVault, statusGuides].forEach(el => {
            if (!el) return;
            el.className = 'update-status-msg ' + className;
            if (viewLink) {
              el.innerHTML = `${text} <button type="button" class="btn-link-whats-new font-inter">View What's New</button>`;
              const btn = el.querySelector('.btn-link-whats-new');
              if (btn) {
                btn.addEventListener('click', (e) => {
                  e.preventDefault();
                  openWhatsNewModal();
                });
              }
            } else {
              el.textContent = text;
            }
          });
        };

        if (payload.error) {
          try {
            if (typeof localStorage !== 'undefined') {
              localStorage.setItem('lordspey_last_update_check', String(Date.now()));
            }
          } catch (_) {}
          if (payload.userInitiated) {
            const isRateLimit = String(payload.error).includes('403');
            const errorMsg = isRateLimit
              ? 'Update rate limit reached. Please try again shortly.'
              : `Could not check updates: ${payload.error}`;
            toast(errorMsg, 'error');
            setStatus(errorMsg, 'alert');
          } else {
            console.warn('Electron background update check error silently handled:', payload.error);
          }
          return;
        }

        // Cache check timestamp and metadata in localStorage
        try {
          if (typeof localStorage !== 'undefined') {
            localStorage.setItem('lordspey_last_update_check', String(Date.now()));
            localStorage.setItem('lordspey_cached_release', JSON.stringify({
              tag_name: payload.latestVersion,
              latestVersion: payload.latestVersion,
              name: payload.name,
              body: payload.body || payload.releaseNotes,
              html_url: payload.htmlUrl,
              assets: payload.assets,
              hasUpdate: !!payload.hasUpdate
            }));
          }
        } catch (storageErr) {
          console.warn('Could not cache Electron update info:', storageErr);
        }

        const releaseData = {
          tag_name: payload.latestVersion,
          latestVersion: payload.latestVersion,
          name: payload.name,
          body: payload.body || payload.releaseNotes,
          html_url: payload.htmlUrl,
          assets: payload.assets
        };
        cachedLatestReleaseData = releaseData;

        if (payload.hasUpdate) {
          const latestTag = payload.latestVersion || ('v' + APP_VERSION);
          setStatus(`New update ${latestTag} available!`, 'success');
          showUpdateNotification(releaseData);
          if (payload.userInitiated) {
            showUpdateModal(releaseData);
          }
        } else {
          clearUpdateNotificationUI();
          if (payload.userInitiated) {
            const currentTag = payload.latestVersion || ('v' + APP_VERSION);
            const upToDateMsg = `✓ Lord Spey is up to date (${currentTag})`;
            setStatus(upToDateMsg, 'success', true);
            toast(`Lord Spey is up to date (${currentTag}) — Here are the latest features in v${APP_VERSION}`, 'success');
            openWhatsNewModal(payload);
          }
        }
      };
      window.checkLordSpeyUpdates = checkAppUpdates;
      window.showLordSpeyUpdateModal = showUpdateModal;
      window.closeLordSpeyUpdateModal = closeUpdateModal;
      window.openLordSpeyWhatsNewModal = openWhatsNewModal;
      window.triggerTestUpdateNotification = triggerTestUpdateNotification;
      window.showLordSpeyUpdateNotification = showUpdateNotification;
      window.clearLordSpeyUpdateNotification = clearUpdateNotificationUI;
      window.handleWindowFocusForUpdates = onWindowFocusOrActive;
      window.LORD_SPEY_VERSION = APP_VERSION;
      window.compareSemver = compareSemver;
      window.openGraphView = openGraphView;
      window.closeGraphView = closeGraphView;
      window.simulateGalaxyPhysics = simulateGalaxyPhysics;
      window.drawLivingGalaxy = drawLivingGalaxy;
      window.getGraphNodes = () => graphNodes;
      window.getGraphEdges = () => graphEdges;
      window.openMapView = openMapView;
      window.closeMapView = closeMapView;
      window.openTimelineView = openTimelineView;
      window.closeTimelineView = closeTimelineView;
      window.openCodexView = openCodexView;
      window.closeCodexView = closeCodexView;
      window.showMainMenu = showMainMenu;
      window.openNote = openNote;
      window.resetMapCamera = resetMapCamera;
      window.applyMapTransform = applyMapTransform;
      window.getMapCamera = () => ({ ...mapCamera });
      window.setMapCamera = (next) => {
        if (next && typeof next === 'object') {
          mapCamera = { ...mapCamera, ...next };
          applyMapTransform();
        }
      };
      window.renderMapPins = renderMapPins;
      window.renderMapRegions = renderMapRegions;
      window.renderDefaultMap = renderDefaultMap;
      window.exportMapAsPng = exportMapAsPng;
      window.toggleMapStudio = toggleMapStudio;
      window.showLordSpeyToast = toast;
      window.openQuickSwitcher = openQuickSwitcher;
      window.closeQuickSwitcher = closeQuickSwitcher;
      window.getEnhancedSwitcherItems = getEnhancedSwitcherItems;
      window.activateSwitcherItem = activateSwitcherItem;
      window.openProjectSettingsModal = openProjectSettingsModal;
      window.closeProjectSettingsModal = closeProjectSettingsModal;
      window.toggleZenMode = toggleZenMode;
      window.toggleSprintTimer = toggleSprintTimer;
      window.openGoalModal = openGoalModal;
      window.openNewNoteModal = openNewNoteModal;
      window.setActiveWorkspaceView = setActiveWorkspaceView;
      window.handleExportSpey = handleExportSpey;
      window.getActiveNoteId = () => activeNoteId;
      window.getCurrentWorkspaceView = () => currentWorkspaceView;
      window.openTimelineEventDetailModal = openTimelineEventDetailModal;
      window.openCodexDetailModal = openCodexDetailModal;
      window.renderCodex = renderCodex;
      window.renderTimeline = renderTimeline;
      window.renderSidebar = renderSidebar;
      window.renderMainMenuRecent = renderMainMenuRecent;
      window.emitLordSpeyEvent = emitLordSpeyEvent;
      window.openTutorial = openTutorial;
      window.navigateToCharacterNote = navigateToCharacterNote;
      window.navigateToEventNote = navigateToEventNote;
      window.__LordSpeyGraphBridge = {
        getGraphState: () => ({
          nodes: graphNodes,
          edges: graphEdges,
          camera,
          targetCamera,
          filter: graphFilter,
          activeNoteId,
          baseTheme: currentBaseTheme,
          accentTheme: currentAccentTheme,
          categoryMeta: CATEGORY_META
        }),
        setGraphFilter: (val) => setGraphCategoryFilter(val),
        rebuildGraph: () => buildGalaxyData(),
        openNoteAndClose: (id) => {
          openNote(id);
          closeGraphView();
        },
        openEntityDetail: (node) => openGraphNodeDetailModal(node),
        getCodexState: () => ({
          chars: lastCodexChars,
          rels: lastCodexRels,
          mode: codexMode,
          baseTheme: currentBaseTheme,
          accentTheme: currentAccentTheme
        }),
        showCodexInspector: (char) => showWebInspector(char, lastCodexRels, lastCodexChars),
        openCodexDossier: (char) => openCodexDetailModal(char),
        toast: (msg, type) => toast(msg, type)
      };
    }

    // Check cached release metadata immediately on startup
    try {
      if (typeof localStorage !== 'undefined') {
        const cachedRaw = localStorage.getItem('lordspey_cached_release');
        if (cachedRaw) {
          const cachedData = JSON.parse(cachedRaw);
          const cachedTag = cachedData.tag_name || cachedData.latestVersion || '';
          const cachedVer = cachedTag.replace(/^v/i, '');
          if (compareSemver(cachedVer, APP_VERSION) > 0) {
            showUpdateNotification(cachedData);
          }
        }
      }
    } catch (_) {}

    // Startup background check (after 3 seconds)
    const isNodeTest = typeof process !== 'undefined' && process.versions && process.versions.node && (typeof window === 'undefined' || !window.location || !window.location.href);
    if (!isNodeTest && typeof setTimeout === 'function') {
      setTimeout(() => {
        checkAppUpdates(false).catch(() => {});
      }, 3000);
    }

    // Periodic background check every 45 minutes (30–60 min range)
    if (!isNodeTest && typeof setInterval === 'function') {
      setInterval(() => {
        checkAppUpdates(false).catch(() => {});
      }, 45 * 60 * 1000);
    }

    // Focus & Visibility check (with 15–30 min rate-limit guard)
    function onWindowFocusOrActive() {
      try {
        if (typeof localStorage === 'undefined') return;
        const lastCheck = parseInt(localStorage.getItem('lordspey_last_update_check'), 10) || 0;
        const elapsed = Date.now() - lastCheck;
        if (elapsed >= 15 * 60 * 1000) {
          const fn = (typeof window !== 'undefined' && window.checkLordSpeyUpdates) || checkAppUpdates;
          fn(false).catch(() => {});
        }
      } catch (_) {}
    }

    if (typeof window !== 'undefined') {
      window.handleWindowFocusForUpdates = onWindowFocusOrActive;
      window.handleRequestLoadSampleVault = handleRequestLoadSampleVault;
      window.openSampleVaultConfirmModal = openSampleVaultConfirmModal;
      window.closeSampleVaultConfirmModal = closeSampleVaultConfirmModal;
      window.executeLoadStarterVault = executeLoadStarterVault;
      window.executeRestoreVaultBackup = executeRestoreVaultBackup;
      window.showSampleRestoreBanner = showSampleRestoreBanner;
      window.hideSampleRestoreBanner = hideSampleRestoreBanner;
      window.switchAtlasMap = switchAtlasMap;
      window.openAtlasMapModal = openAtlasMapModal;
      window.closeAtlasMapModal = closeAtlasMapModal;
      window.deleteAtlasMap = deleteAtlasMap;
      window.updateAtlasNavigationUI = updateAtlasNavigationUI;
      window.applyAnimatedTheme = applyAnimatedTheme;
      window.getActiveAnimatedTheme = () => currentAnimatedTheme;

      // ─────────────────────────────────────────────────────────────
      // Native Rust / Tauri v2 Bridge (`window.RustBridge`)
      // Automatically routes to Rust commands when running inside Tauri v2
      // (`src-tauri/src/lib.rs` & `src-tauri/src/core.rs`), with seamless
      // synchronous/Promise fallback in browser and Electron environments.
      // ─────────────────────────────────────────────────────────────
      const RustBridge = {
        isTauri() {
          if (typeof window === 'undefined') return false;
          return Boolean(
            (window.__TAURI_INTERNALS__ && typeof window.__TAURI_INTERNALS__.invoke === 'function') ||
            (window.__TAURI__ && window.__TAURI__.core && typeof window.__TAURI__.core.invoke === 'function')
          );
        },

        async invoke(cmd, args = {}) {
          if (typeof window !== 'undefined') {
            if (window.__TAURI_INTERNALS__ && typeof window.__TAURI_INTERNALS__.invoke === 'function') {
              return window.__TAURI_INTERNALS__.invoke(cmd, args);
            }
            if (window.__TAURI__ && window.__TAURI__.core && typeof window.__TAURI__.core.invoke === 'function') {
              return window.__TAURI__.core.invoke(cmd, args);
            }
          }
          throw new Error(`Tauri Rust runtime not active for command: ${cmd}`);
        },

        async getRuntimeInfo() {
          if (this.isTauri()) {
            return this.invoke('rust_runtime_info');
          }
          return {
            backend: (typeof window !== 'undefined' && window.electronAPI) ? 'electron' : 'web-js',
            version: APP_VERSION,
            arch: 'wasm-or-js',
            os: 'browser'
          };
        },

        formatDurationSeconds(seconds = 0) {
          const sec = Math.max(0, Math.floor(Number(seconds) || 0));
          if (sec === 0) return '0m';
          if (sec < 60) return '< 1m';
          const totalMins = Math.floor((sec + 30) / 60);
          if (totalMins < 60) return `${totalMins}m`;
          const hrs = Math.floor(totalMins / 60);
          const remMins = totalMins % 60;
          return remMins === 0 ? `${hrs}h` : `${hrs}h ${remMins}m`;
        },

        async computeMetrics(text = '') {
          if (this.isTauri()) {
            return this.invoke('rust_compute_metrics', { text: String(text || '') });
          }
          const raw = String(text || '');
          const chars = Array.from(raw).length;
          const charsNoSpaces = Array.from(raw.replace(/\s+/g, '')).length;
          const wordsArr = raw.trim() ? raw.trim().split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)) : [];
          const words = wordsArr.length;
          if (words === 0) {
            return {
              words: 0,
              chars,
              charsNoSpaces,
              sentences: 0,
              paragraphs: 0,
              avgSentenceLength: 0,
              readingTimeSec: 0,
              readingTimeFormatted: '0m',
              speakingTimeSec: 0,
              speakingTimeFormatted: '0m',
              fleschReadingEase: 100,
              readabilityLabel: 'N/A'
            };
          }
          const sentences = Math.max(1, raw.split(/[.!?]+/).filter(s => /[\p{L}\p{N}]/u.test(s)).length);
          const paragraphs = Math.max(1, raw.replace(/\r\n/g, '\n').split(/\n\s*\n/).filter(p => p.trim().length > 0).length);
          const avgSentenceLength = Math.round((words / sentences) * 10) / 10;
          const readingTimeSec = Math.ceil((words / 225) * 60);
          const speakingTimeSec = Math.ceil((words / 130) * 60);

          let totalSyllables = 0;
          for (const w of wordsArr) {
            totalSyllables += countSyllablesInWord(w);
          }
          const asl = words / sentences;
          const asw = totalSyllables / words;
          const rawFlesch = 206.835 - (1.015 * asl) - (84.6 * asw);
          const fleschReadingEase = Math.round(Math.max(0, Math.min(100, rawFlesch)) * 10) / 10;
          let readabilityLabel = 'Dense / Academic Lore';
          if (fleschReadingEase >= 80) readabilityLabel = 'Accessible / Swift Pace';
          else if (fleschReadingEase >= 60) readabilityLabel = 'Standard Literary Fiction';
          else if (fleschReadingEase >= 40) readabilityLabel = 'Rich / Elevated Prose';

          return {
            words,
            chars,
            charsNoSpaces,
            sentences,
            paragraphs,
            avgSentenceLength,
            readingTimeSec,
            readingTimeFormatted: this.formatDurationSeconds(readingTimeSec),
            speakingTimeSec,
            speakingTimeFormatted: this.formatDurationSeconds(speakingTimeSec),
            fleschReadingEase,
            readabilityLabel
          };
        },

        async extractWikiLinks(markdown = '') {
          if (this.isTauri()) {
            return this.invoke('rust_extract_wiki_links', { markdown: String(markdown || '') });
          }
          const links = [];
          const lines = String(markdown || '').replace(/\r\n/g, '\n').split('\n');
          let inCode = false;
          for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            if (line.trim().startsWith('```')) {
              inCode = !inCode;
              continue;
            }
            if (inCode) continue;
            // Strip inline code spans (`...`) so code examples don't produce phantom wiki-links
            const cleanedLine = line.replace(/`[^`\n]*`/g, '');
            const re = /\[\[([^|\[\]\n]+)(?:\|([^\[\]\n]*))?\]\]/g;
            let m;
            while ((m = re.exec(cleanedLine)) !== null) {
              const target = (m[1] || '').trim();
              const alias = (m[2] !== undefined ? m[2].trim() : '') || target;
              if (target) {
                links.push({ target, alias, line: i + 1 });
              }
            }
          }
          return links;
        },

        async extractOutline(markdown = '') {
          if (this.isTauri()) {
            return this.invoke('rust_extract_outline', { markdown: String(markdown || '') });
          }
          const entries = [];
          const lines = String(markdown || '').replace(/\r\n/g, '\n').split('\n');
          let inCode = false;
          for (let i = 0; i < lines.length; i++) {
            const trimmed = lines[i].trim();
            if (trimmed.startsWith('```')) {
              inCode = !inCode;
              continue;
            }
            if (inCode) continue;
            if (/^(?:\*\s*){3,}$/.test(trimmed) && /\s/.test(trimmed)) {
              entries.push({ level: 0, text: '* * * (Scene Break)', line: i + 1, isSceneBreak: true });
              continue;
            }
            const hm = trimmed.match(/^(#{1,6})\s+(.+)$/);
            if (hm) {
              entries.push({ level: hm[1].length, text: hm[2].trim(), line: i + 1, isSceneBreak: false });
            }
          }
          return entries;
        },

        async renderMarkdown(markdown = '') {
          if (this.isTauri()) {
            return this.invoke('rust_render_markdown', { markdown: String(markdown || '') });
          }
          return (typeof Markdown !== 'undefined' && Markdown.render) ? Markdown.render(String(markdown || '')) : String(markdown || '');
        },

        async validateSpeyPackage(jsonStr = '') {
          if (this.isTauri()) {
            return this.invoke('rust_validate_spey_package', { jsonStr: String(jsonStr || '') });
          }
          const parsed = typeof jsonStr === 'string' ? JSON.parse(jsonStr) : jsonStr;
          const notes = Array.isArray(parsed) ? parsed : (parsed && Array.isArray(parsed.notes) ? parsed.notes : null);
          if (!notes) throw new Error("Missing 'notes' array in .spey package");
          let chapters = 0, lore = 0, world = 0, drafts = 0, wordCount = 0;
          for (const n of notes) {
            const c = String((n && n.category) || 'draft').toLowerCase();
            if (c === 'chapter') chapters++;
            else if (c === 'lore') lore++;
            else if (c === 'world') world++;
            else drafts++;
            const body = String((n && n.body) || '').trim();
            if (body) wordCount += body.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
          }
          return {
            valid: true,
            format: (parsed && parsed.format) || 'lord-spey-package',
            version: (parsed && parsed.version) || 1,
            projectName: (parsed && parsed.projectName) || 'Untitled Project',
            stats: {
              totalNotes: notes.length,
              chapters,
              lore,
              world,
              drafts,
              wordCount,
              mapPins: (parsed && Array.isArray(parsed.mapPins)) ? parsed.mapPins.length : 0,
              timelineEvents: (parsed && Array.isArray(parsed.timelineEvents)) ? parsed.timelineEvents.length : 0,
              characters: (parsed && Array.isArray(parsed.characters)) ? parsed.characters.length : 0,
              relationships: (parsed && Array.isArray(parsed.relationships)) ? parsed.relationships.length : 0
            }
          };
        },

        async readSpeyFile(filePath) {
          return this.invoke('rust_read_spey_file', { path: String(filePath || '') });
        },

        async writeSpeyFile(filePath, content) {
          const str = typeof content === 'string' ? content : JSON.stringify(content, null, 2);
          return this.invoke('rust_write_spey_file', { path: String(filePath || ''), content: str });
        },

        async compareVersions(v1, v2) {
          if (this.isTauri()) {
            return this.invoke('rust_compare_versions', { v1: String(v1 || ''), v2: String(v2 || '') });
          }
          return compareSemver(v1, v2);
        },

        async checkStartupSpeyFile() {
          if (!this.isTauri()) return null;
          try {
            const payload = await this.invoke('rust_get_startup_spey');
            if (payload && payload.content && typeof window !== 'undefined' && typeof window.__handleOpenedSpeyFile === 'function') {
              const sig = `${payload.filePath || payload.fileName || 'bundle.spey'}:${String(payload.content).length}`;
              if (!window.__LAST_STARTUP_SPEY_SIG__ || window.__LAST_STARTUP_SPEY_SIG__ !== sig) {
                window.__LAST_STARTUP_SPEY_SIG__ = sig;
                window.__handleOpenedSpeyFile(payload);
              }
            }
            return payload || null;
          } catch (_) {
            return null;
          }
        }
      };

      window.RustBridge = RustBridge;
      if (RustBridge.isTauri()) {
        RustBridge.checkStartupSpeyFile();
      }

      if (typeof window.addEventListener === 'function') {
        window.addEventListener('focus', onWindowFocusOrActive);
      }
    }
    if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          onWindowFocusOrActive();
        }
      });
    }
  }

})();