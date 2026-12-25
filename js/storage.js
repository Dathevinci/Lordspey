/* ═══════════════════════════════════════════════
   Storage Module — Lord Spey Author's Workspace
   localStorage persistence & clean vault management
   ═══════════════════════════════════════════════ */

const Storage = (() => {
  const NOTES_KEY = 'lordspey_notes';
  const SETTINGS_KEY = 'lordspey_settings';

  // Clear legacy inkwell keys if present so user has a clean slate
  try {
    if (localStorage.getItem('inkwell_notes')) {
      localStorage.removeItem('inkwell_notes');
      localStorage.removeItem('inkwell_settings');
      localStorage.removeItem('inkwell_seeded_v1');
    }
  } catch {
    // Ignore storage access errors
  }

  // Optional starter data for inspiration (only loaded if user explicitly requests it)
  const STARTER_NOTES = [
    {
      id: 'demo-chap-prologue',
      title: 'Prologue: The Veil of Embers',
      category: 'chapter',
      tags: 'act-1, prologue, manuscript, convergence',
      body: `# Prologue: The Veil of Embers

The obsidian bell in the celestial spire tolled midnight, shivering across the frozen crags of [[The Ashen Vale]] like a dying pulse.

Vespera pulled her wool mantle tight against the piercing alpine wind. Far below, in the shadows of [[The Obsidian Gate]], torches flickered as the sentinels prepared for the convergence.

— Keep your gaze upon the third star, Vespera, — muttered [[Lord Commander Corvus]], his hand resting lightly upon the pommel of his veilblade. — The sky does not forgive hesitation.

— The seals have held for five centuries, Commander, — she replied softly, her fingers tracing the brass casing of [[The Star Astrolabe]]. — Why would tonight be any different?

— Because tonight, ==the third star bleeds crimson across the snow==.

* * *

> [!NOTE]
> The convergence occurs once every half-millennium, when the twin celestial moons align directly over the zenith of [[The Obsidian Spire & Gate]].

Corvus unrolled a weathered parchment upon the stone balustrade, pointing with a gloved finger toward the planetary alignments[^1]:

| Celestial Sphere | Orbital Alignment | Ascendant Influence |
| :--- | :---: | ---: |
| The Obsidian Moon | 45° Zenith | Wards of [[The Obsidian Gate]] |
| The Blood Comet | 12° Nadir | Seismo-arcana in [[The Ashen Vale]] |
| The Primordial Star | Absolute Apex | Catalyst of the Veil Seal |

— We thought ~~the ancient treaties will protect us~~ from external greed, — Corvus spat into the howling wind. — But [[High Inquisitor Malakor]] does not honor treaties written by scholars. His vanguard left [[The Sunken Bastion]] before dusk.

Vespera turned the central dial of the astrolabe. A sharp click resonated through the metal—the first ward had begun to dissolve.

* * *

> [!QUOTE]
> *"When the veil thins to silk, those who hunger for fire shall feast upon the ashes of our citadel."*
> — Chrono-Archive Codex, Year 120

Tonight's vigil demanded three non-negotiable objectives:
- [x] Ascend to the High Observatory of [[The Obsidian Spire & Gate]]
- [x] Calibrate [[The Star Astrolabe]] against the midnight alignment
- [ ] Safeguard the archive ciphers before the Iron Tribunal arrives

[^1]: Recorded in the astronomical scrolls deciphered by [[Scholar Lyra]] during the Year 340 celestial survey.`,
      createdAt: Date.now() - 86400000 * 4,
      updatedAt: Date.now() - 86400000 * 4,
    },
    {
      id: 'demo-chap-1',
      title: 'Chapter I: The Obsidian Gate',
      category: 'chapter',
      tags: 'act-1, chapter-1, manuscript, infiltration',
      body: `# Chapter I: The Obsidian Gate

The iron-reinforced portcullis shivered as a concussive shockwave rippled through the subterranean tunnels of [[The Ashen Vale]].

— Bar the secondary gates! — shouted [[Lord Commander Corvus]], his voice cutting through the panic echoing down the arched stone corridors. — [[The Order of Lore]] will not yield this sanctuary while breath remains in our lungs!

Vespera sprinted past the scriptorium, clutching [[The Star Astrolabe]] close against her ribs. The brass rings were burning hot, humming with harmonic resonance as the celestial seal began its unraveling.

> [!WARNING]
> High Inquisitor Malakor's siege engines have breached the outer perimeter wall of [[The Obsidian Spire & Gate]]. Inquisitorial skirmishers are within the lower ramparts.

She reached the threshold of the Grand Vault. [[Scholar Lyra]] was frantically gathering illuminated parchment folios into leather travel cases.

— Lyra! Have you decoded the final quadrant? — Vespera gasped, leaning against the cold stone lintel.

— Almost, — Lyra answered without looking up, her quill scratching fiercely across the vellum[^1]. — The cipher requires three separate harmonics. Corvus holds the iron key, but the astrological vector points straight toward [[The Sunken Bastion]]!

— We can ~~surrender the celestial archives~~ to spare the initiates, — whispered a frightened novice, cowering beneath the stone shelves.

— We surrender nothing, — Lyra snapped fiercely. — ==Our sacred oath to the stars is non-negotiable==!

* * *

| Garrison Defense Sector | Commander | Defensive Status |
| :--- | :--- | :--- |
| Upper Celestial Apex | [[Scholar Lyra]] | Intact (Archive evacuation underway) |
| Obsidian Gate Arch | [[Lord Commander Corvus]] | Engaged with [[High Inquisitor Malakor]] |
| Lower Subterranean Sluice | Sentinel Cohort IV | Compromised (Hostiles advancing) |

* * *

From the parapet above, the horn of the Iron Tribunal blared—a low, mournful drone that rattled the stained glass windows.

— Go, Vespera! — Lyra pleaded, shoving the cipher scroll into Vespera's satchel. — If [[High Inquisitor Malakor]] claims the astrolabe, the entire valley will burn in celestial fire. You must take the mountain trail toward [[The Ashen Vale]]!

Vespera hesitated for a fraction of a heartbeat, then gripped her cloak and turned toward the shadowed escape tunnel.

[^1]: The decipherment uses the dual-alphabet transcription established in [[Story Beats & Master Arc]].`,
      createdAt: Date.now() - 86400000 * 3,
      updatedAt: Date.now() - 86400000 * 3,
    },
    {
      id: 'demo-lore-order',
      title: 'The Order of Lore',
      category: 'lore',
      tags: 'faction, monastics, archives, veil-keepers',
      body: `# The Order of Lore

An ancient monastic fellowship established in Year 120, dedicated to safeguarding forbidden celestial knowledge, astro-arcana, and cosmic chronicles.

> [!NOTE]
> Headquartered at [[The Obsidian Spire & Gate]] high above [[The Ashen Vale]], the Order operates as neutral custodians of cosmic history.

---

### Sacred Hierarchy & Offices

| Title / Rank | Bearer | Primary Responsibility |
| :--- | :--- | :--- |
| Lord Commander | [[Lord Commander Corvus]] | Guardian of the Citadel & Master of Veilblades |
| Chief Astromancer | [[Scholar Lyra]] | Stellar cartography, ciphers & seal prognostication |
| Acolyte of the Veil | [[Vespera]] | Field recovery & custodian of [[The Star Astrolabe]] |

### Core Tenets

1. **The Inviolable Word** — Truth must be transcribed and preserved, regardless of the empire it threatens or unseats.
2. **The Vigil of the Veil** — Monitor celestial anomalies from the heights; intervene only when the cosmic seals weaken.
3. **The Silent Custody** — No celestial relic, specifically [[The Star Astrolabe]], may ever be wielded as an offensive weapon of conquest.

### Historical Conflicts
- **The Iron Schism (Year 312)** — Former brother [[High Inquisitor Malakor]] fractured the fellowship, departing to establish the militaristic Iron Tribunal at [[The Sunken Bastion]].
- **The Midnight Convergence (Year 342)** — Chronicled in [[Prologue: The Veil of Embers]] and [[Chapter I: The Obsidian Gate]].`,
      createdAt: Date.now() - 86400000 * 2,
      updatedAt: Date.now() - 86400000 * 2,
    },
    {
      id: 'demo-lore-astrolabe',
      title: 'The Star Astrolabe',
      category: 'lore',
      tags: 'artifact, relic, celestial, magic',
      body: `# The Star Astrolabe

A masterwork brass and obsidian instrument forged during the First Age of Foundations, capable of reading and manipulating the celestial wards that bind the Veil.

> [!QUOTE]
> *"To hold the astrolabe is to feel the heartbeat of stars long dead."*
> — [[Scholar Lyra]], *Treatise on Astro-Resonance*

---

### Mechanical & Arcane Properties

- **Nested Concentric Rings**: Seven rings of blackened bronze, engraved with astronomical runes that align with stellar coordinates.
- **Resonance Core**: Contains a sliver of meteorite harvested from the impact crater in [[The Ashen Vale]].
- **Cipher Decryption**: Automatically aligns with [[The Obsidian Spire & Gate]] to project real-time celestial coordinates.

### Current Custody & Conflict

| Attribute | Detail |
| :--- | :--- |
| **Current Bearer** | [[Vespera]] (Acolyte of [[The Order of Lore]]) |
| **Primary Threat** | [[High Inquisitor Malakor]], seeking to weaponize its celestial harmonics |
| **Key Narrative Role** | Featured prominently in [[Prologue: The Veil of Embers]] and [[Chapter I: The Obsidian Gate]] |

* * *

> [!WARNING]
> If all seven rings align without the counterbalance key held by [[Lord Commander Corvus]], the resulting harmonic wave could shatter the geological foundations of the entire valley.`,
      createdAt: Date.now() - 86400000 * 2,
      updatedAt: Date.now() - 86400000 * 2,
    },
    {
      id: 'demo-world-vale',
      title: 'The Ashen Vale',
      category: 'world',
      tags: 'geography, region, highlands, basin',
      body: `# The Ashen Vale

A rugged highland basin situated at the convergence of three mountain ranges, shrouded in perpetual twilight and geothermal mist.

---

### Regional Geography & Topography

The Vale sits at an altitude of 3,200 paces, surrounded by jagged basalt cliffs. Volcanic vents release mineral-rich vapors that produce a constant silvery haze across the tundra.

\`\`\`
       [The Obsidian Spire & Gate] (North Peak)
                     |
            (The Alpine Switchbacks)
                     |
              [The Ashen Vale Basin]
             /                      \\
            /                        \\
[The Sunken Bastion] (West)    [The Bleeding Chasm] (East)
\`\`\`

### Key Landmarks & Outposts

| Landmark | Coordinates / Sector | Primary Occupants |
| :--- | :--- | :--- |
| [[The Obsidian Spire & Gate]] | Northern Crags | [[The Order of Lore]], [[Lord Commander Corvus]] |
| [[The Sunken Bastion]] | Western Gorge | Iron Tribunal, [[High Inquisitor Malakor]] |
| **The Bleeding Chasm** | Eastern Fissures | Wild geomantic spirits & mineral prospectors |

### Narrative Significance
The Vale serves as the central theater of operations across [[Prologue: The Veil of Embers]], [[Chapter I: The Obsidian Gate]], and future journeys planned in [[Story Beats & Master Arc]].`,
      createdAt: Date.now() - 86400000 * 1,
      updatedAt: Date.now() - 86400000 * 1,
    },
    {
      id: 'demo-world-spire',
      title: 'The Obsidian Spire & Gate',
      category: 'world',
      tags: 'fortress, architecture, observatory, landmark',
      body: `# The Obsidian Spire & Gate

A towering mountain fortress carved directly from a single monolith of volcanic glass, serving as the high seat of [[The Order of Lore]].

---

### Bastion Architecture

The structure spans nine tiers divided across three vertical defensive zones:

| Level | Sector | Function & Personnel |
| :--- | :--- | :--- |
| **Apex (Tier 7–9)** | High Celestial Observatory | Astrolabe chamber, stellar telescopes, [[Scholar Lyra]] |
| **Mid-Barrows (Tier 4–6)** | The Grand Scriptorium & Scriptorium Vaults | Ancient manuscripts, archive monks, [[Vespera]] |
| **Ramparts (Tier 1–3)** | [[The Obsidian Gate]] & Outer Barbican | Defensive portcullis, curtain walls, [[Lord Commander Corvus]] |

* * *

> [!NOTE]
> The outer gate is reinforced with anti-arcane iron bands that can withstand direct seismic shocks from the geothermal fissures of [[The Ashen Vale]].

### Recent Events
Under active siege by [[High Inquisitor Malakor]] during the events of [[Chapter I: The Obsidian Gate]].`,
      createdAt: Date.now() - 86400000 * 1,
      updatedAt: Date.now() - 86400000 * 1,
    },
    {
      id: 'demo-world-bastion',
      title: 'The Sunken Bastion',
      category: 'world',
      tags: 'ruins, subterranean, inquisition, outpost',
      body: `# The Sunken Bastion

An ancient subterranean stronghold carved into the western gorge of [[The Ashen Vale]], currently occupied by the Iron Inquisition.

---

### Strategic Importance

Constructed centuries before the founding of [[The Order of Lore]], this sunken fortress is buried beneath three strata of solid granite, making it invulnerable to aerial bombardment and astronomical divinations.

> [!DANGER]
> The Bastion houses Malakor's siege engines, alchemical laboratories, and interrogation cells.

### Key Figures & Operations

- **Commanding Officer**: [[High Inquisitor Malakor]]
- **Mission Directive**: Locate and seize [[The Star Astrolabe]] from [[Vespera]]
- **Vanguard Status**: Deployed troops toward [[The Obsidian Spire & Gate]] as depicted in [[Prologue: The Veil of Embers]]

* * *

### Secret Passages
Historical notes in [[World Secrets & Codex Notes]] suggest a forgotten aqueduct connects the lower dungeons directly to the subterranean sluice of [[The Obsidian Gate]].`,
      createdAt: Date.now() - 86400000 * 1,
      updatedAt: Date.now() - 86400000 * 1,
    },
    {
      id: 'demo-draft-master',
      title: 'Story Beats & Master Arc',
      category: 'draft',
      tags: 'outline, story-structure, pacing, checklist',
      body: `# Story Beats & Master Arc

Working outline and structural roadmap for the manuscript.

---

### Act I: The Convergence Broken
- [x] **Scene 1 (Prologue)**: Introduce [[Vespera]] and [[Lord Commander Corvus]] atop the spire. Establish the midnight omen in [[Prologue: The Veil of Embers]].
- [x] **Scene 2 (Chapter 1)**: Siege begins. Inquisitorial breach at [[The Obsidian Gate]]. Vespera flees with [[The Star Astrolabe]] in [[Chapter I: The Obsidian Gate]].
- [ ] **Scene 3 (Chapter 2)**: The perilous descent into the misty tundra of [[The Ashen Vale]].
- [ ] **Scene 4 (Chapter 3)**: Ambush at the mountain switchbacks by Inquisitor skirmishers.

### Act II: The Shattered Citadel
- [ ] **Midpoint Turn**: Vespera discovers that [[High Inquisitor Malakor]] and Corvus share a blood covenant.
- [ ] Infiltration of [[The Sunken Bastion]] to rescue captured scholars from [[The Order of Lore]].
- [ ] Astrological breakthrough deciphered by [[Scholar Lyra]].

* * *

> [!TIP]
> **Pacing Goal:** Maintain tense, claustrophobic atmosphere during subterranean chapters before opening out onto the sweeping frozen vistas of the Vale.`,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    },
    {
      id: 'demo-draft-secrets',
      title: 'World Secrets & Codex Notes',
      category: 'draft',
      tags: 'brainstorm, secrets, spoilers, lore-notes',
      body: `# World Secrets & Codex Notes

Confidential author reference sheet for character backstories, plot twists, psychological profiles, and hidden lore connections.

---

### The Malakor–Corvus Schism
- [[High Inquisitor Malakor]] (Alias: *The Cleansing Flame*) and [[Lord Commander Corvus]] (Alias: *The Iron Shield of Lore*) were inducted into [[The Order of Lore]] on the exact same winter solstice in Year 290.
- Malakor did not abandon the Order out of malice; he believed that passive monastic observation would allow the celestial seals to burn away the mortal realm.
- Corvus continues to wear an iron ring that mirrors Malakor's insignia.

### The Astrolabe's True Nature
- [[The Star Astrolabe]] is not merely a tracking compass; it is the physical ignition key for the celestial wards sealing the primordial chasm beneath [[The Ashen Vale]].
- If [[Vespera]] (Alias: *The Starbound Acolyte*) aligns the final ring, the veil does not close—it releases the stored celestial energy into whoever holds the brass cylinder.
- [[Scholar Lyra]] (Alias: *The Star Weaver*) knows this secret, but conceals it from Vespera to prevent panic during the convergence.

---

### Cast Dossiers & Psychological Profiles

| Character | Alias | Archetype & Faction | Core Psychological Drive |
| :--- | :--- | :--- | :--- |
| [[Vespera]] | The Starbound Acolyte | Protagonist · [[The Order of Lore]] | Hyper-vigilant, intellectually driven; burdened by monastic duty yet determined to prevent apocalypse. |
| [[Lord Commander Corvus]] | The Iron Shield of Lore | Mentor · [[The Order of Lore]] | Stoic defender haunted by the Iron Schism; bound by a blood vow to protect Vespera and the citadel. |
| [[High Inquisitor Malakor]] | The Cleansing Flame | Antagonist · The Iron Inquisition | Fanatically pragmatic utilitarian; believes unbinding primordial wards will cleanse mortal corruption. |
| [[Scholar Lyra]] | The Star Weaver | Ally · [[The Order of Lore]] | Inquisitive, remarkably serene under siege; decodes astronomical ciphers with meticulous precision. |

* * *

> [!NOTE]
> Review [[Story Beats & Master Arc]] to ensure these reveals are seeded with subtle foreshadowing in early dialogues.`,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }
  ];

  // Deep Worldbuilding Storage Keys
  const MAP_PINS_KEY = 'lordspey_map_pins';
  const MAP_IMAGE_KEY = 'lordspey_map_image';
  const TIMELINE_KEY = 'lordspey_timeline_events';
  const CHARACTERS_KEY = 'lordspey_characters';
  const RELATIONSHIPS_KEY = 'lordspey_relationships';
  const MAP_SHAPE_KEY = 'lordspey_map_shape';
  const MAP_REGIONS_KEY = 'lordspey_map_regions';
  const GRAPH_NODES_KEY = 'lordspey_graph_nodes';
  const GRAPH_LINKS_KEY = 'lordspey_graph_links';
  const SECTIONS_KEY = 'lordspey_sections';
  const BASE_THEME_KEY = 'lordspey_base_theme';
  const MAP_DATA_KEY = 'lordspey_map_data';
  const MAPS_REGISTRY_KEY = 'lordspey_maps_registry';
  const ACTIVE_MAP_ID_KEY = 'lordspey_active_map_id';
  const ANIMATED_THEME_KEY = 'lordspey_animated_theme';

  const STARTER_REGIONS = [
    {
      id: 'reg-highlands',
      name: 'The Ashen Highlands',
      shape: 'polygon',
      points: [
        { x: 15, y: 25 },
        { x: 38, y: 20 },
        { x: 42, y: 55 },
        { x: 28, y: 65 },
        { x: 12, y: 50 }
      ],
      fillColor: 'rgba(239, 68, 68, 0.12)',
      strokeColor: '#ef4444',
      description: 'Rugged volcanic plateaus surrounding the Obsidian Gate.'
    },
    {
      id: 'reg-twilight',
      name: 'The Twilight Sea & Archipelago',
      shape: 'polygon',
      points: [
        { x: 55, y: 30 },
        { x: 85, y: 35 },
        { x: 88, y: 75 },
        { x: 60, y: 70 }
      ],
      fillColor: 'rgba(168, 85, 247, 0.12)',
      strokeColor: '#a855f7',
      description: 'Luminous misty expanse dotted with celestial ruins.'
    }
  ];

  const STARTER_GRAPH_NODES = [
    {
      id: 'gnode-convergence',
      title: 'The Celestial Convergence',
      entityType: 'Theme',
      category: 'world',
      description: 'The recurring cosmic alignment that weakens planetary seals every 500 years.',
      color: '#f59e0b',
      createdAt: Date.now() - 86400000 * 3
    },
    {
      id: 'gnode-tribunal',
      title: 'The Iron Tribunal',
      entityType: 'Faction',
      category: 'lore',
      description: 'Pragmatic military order dedicated to forcibly claiming cosmic relics.',
      color: '#e11d48',
      createdAt: Date.now() - 86400000 * 2
    },
    {
      id: 'gnode-siege-arc',
      title: 'Siege of the Spire Arc',
      entityType: 'Plot Arc',
      category: 'chapter',
      description: 'Narrative spine tracing the fall of the outer sanctum to the Inquisitor vanguard.',
      color: '#ef4444',
      createdAt: Date.now() - 86400000 * 2
    }
  ];

  const STARTER_GRAPH_LINKS = [
    {
      id: 'glink-1',
      sourceId: 'gnode-tribunal',
      targetId: 'gnode-siege-arc',
      label: 'Instigates',
      relationshipType: 'Causes',
      color: '#e11d48',
      createdAt: Date.now() - 86400000 * 1
    },
    {
      id: 'glink-2',
      sourceId: 'gnode-convergence',
      targetId: 'gnode-siege-arc',
      label: 'Catalyst for',
      relationshipType: 'Influences',
      color: '#f59e0b',
      createdAt: Date.now() - 86400000 * 1
    }
  ];

  const STARTER_SECTIONS = [
    { id: 'sec-act-1', name: 'Act I: The Convergence Broken', order: 1 },
    { id: 'sec-act-2', name: 'Act II: The Shattered Citadel', order: 2 }
  ];

  const STARTER_PINS = [
    {
      id: 'pin-gate',
      x: 50.5,
      y: 32.2,
      noteId: 'demo-chap-1',
      title: 'The Obsidian Gate',
      category: 'chapter',
      terrain: 'Alpine Mountain Pass',
      description: 'Mountain pass fortress where the Convergence occurs under the midnight vigil.',
      createdAt: Date.now() - 86400000 * 3
    },
    {
      id: 'pin-spire',
      x: 52.0,
      y: 24.8,
      noteId: 'demo-world-spire',
      title: 'The Obsidian Spire & Observatory',
      category: 'world',
      terrain: 'Volcanic Monolith & Spire',
      description: 'Nine-tiered volcanic monolith housing the celestial astrolabe chambers.',
      createdAt: Date.now() - 86400000 * 3
    },
    {
      id: 'pin-order',
      x: 64.2,
      y: 53.6,
      noteId: 'demo-lore-order',
      title: 'The Order of Lore Citadel',
      category: 'lore',
      terrain: 'Monastic Basalt Crags',
      description: 'Ancient monastic citadel safeguarding forbidden manuscripts and cosmic history.',
      createdAt: Date.now() - 86400000 * 2
    },
    {
      id: 'pin-vale',
      x: 37.8,
      y: 67.4,
      noteId: 'demo-world-vale',
      title: 'The Ashen Vale Basin',
      category: 'world',
      terrain: 'Geothermal Highland Basin',
      description: 'Twilight highland territory shrouded in perpetual geothermal mist.',
      createdAt: Date.now() - 86400000 * 1
    },
    {
      id: 'pin-bastion',
      x: 24.5,
      y: 41.0,
      noteId: 'demo-world-bastion',
      title: 'The Sunken Bastion',
      category: 'world',
      terrain: 'Subterranean Gorge',
      description: 'Subterranean fortress occupied by High Inquisitor Malakor and the Iron Tribunal.',
      createdAt: Date.now() - 86400000 * 1
    },
    {
      id: 'pin-chasm',
      x: 78.2,
      y: 72.5,
      noteId: 'demo-world-vale',
      title: 'The Bleeding Chasm',
      category: 'world',
      terrain: 'Volcanic Radiant Fissure',
      description: 'Geothermal fissure glowing with ruby celestial radiance at midnight.',
      createdAt: Date.now() - 86400000 * 1
    }
  ];

  const STARTER_TIMELINE = [
    {
      id: 'evt-1',
      year: 'Year 120',
      era: 'Age of Foundations',
      title: 'The Sealing of the Veil',
      description: 'Monastic scholars establish celestial wards across the mountain peaks.',
      noteId: 'demo-lore-order',
      category: 'lore',
      createdAt: Date.now() - 86400000 * 4
    },
    {
      id: 'evt-2',
      year: 'Year 240',
      era: 'Era of the Moons',
      title: 'Construction of the High Spire',
      description: 'The Order completes the celestial observatory overlooking The Ashen Vale.',
      noteId: 'demo-world-spire',
      category: 'world',
      createdAt: Date.now() - 86400000 * 3
    },
    {
      id: 'evt-3',
      year: 'Year 312',
      era: 'The Iron Schism',
      title: 'Fracture of the Iron Tribunal',
      description: 'High Inquisitor Malakor breaks from the Order and fortifies The Sunken Bastion.',
      noteId: 'demo-world-bastion',
      category: 'world',
      createdAt: Date.now() - 86400000 * 2
    },
    {
      id: 'evt-4',
      year: 'Year 342',
      era: 'The Convergence',
      title: 'The Bleeding Sky Omen',
      description: 'The third star bleeds into the veil; the midnight vigil begins atop the spire.',
      noteId: 'demo-chap-prologue',
      category: 'chapter',
      createdAt: Date.now() - 86400000 * 1
    },
    {
      id: 'evt-5',
      year: 'Year 342 (Winter)',
      era: 'The Convergence',
      title: 'Breach of the Obsidian Gate',
      description: 'Inquisitorial vanguard attacks the lower ramparts; Vespera escapes with the astrolabe.',
      noteId: 'demo-chap-1',
      category: 'chapter',
      createdAt: Date.now()
    }
  ];

  const STARTER_CHARACTERS = [
    {
      id: 'char-vespera',
      name: 'Vespera',
      aliases: 'The Starbound Acolyte',
      archetype: 'Protagonist',
      faction: 'The Order of Lore',
      role: 'Acolyte of the Veil',
      status: 'Active',
      noteId: 'demo-chap-prologue',
      psychProfile: 'Hyper-vigilant, intellectually driven, burdened by inherited monastic duty yet resilient.',
      bio: 'Alias: "The Starbound Acolyte". Bearer of the nocturnal astrolabe. Psychological Profile: Hyper-vigilant, intellectually driven; burdened by sacred monastic duty yet determined to prevent celestial catastrophe.',
      createdAt: Date.now() - 86400000 * 4
    },
    {
      id: 'char-corvus',
      name: 'Lord Commander Corvus',
      aliases: 'The Iron Shield of Lore',
      archetype: 'Mentor',
      faction: 'The Order of Lore',
      role: 'Master of the Veilblades',
      status: 'Active',
      noteId: 'demo-lore-order',
      psychProfile: 'Stoic, fiercely protective, haunted by the Iron Schism and defection of his former comrade.',
      bio: 'Alias: "The Iron Shield of Lore". Master of Veilblades. Psychological Profile: Stoic defender haunted by the Iron Schism; bound by a blood vow to protect Vespera and the archives.',
      createdAt: Date.now() - 86400000 * 3
    },
    {
      id: 'char-malakor',
      name: 'High Inquisitor Malakor',
      aliases: 'The Cleansing Flame',
      archetype: 'Antagonist',
      faction: 'The Iron Inquisition',
      role: 'Grand Inquisitor of the Sunken Bastion',
      status: 'Hostile',
      noteId: 'demo-world-bastion',
      psychProfile: 'Fanatically utilitarian extremist; convinced that cosmic destruction is necessary purification.',
      bio: 'Alias: "The Cleansing Flame". Grand Inquisitor. Psychological Profile: Fanatical utilitarian who broke from the Order; believes celestial unbinding is necessary to purge mortal corruption.',
      createdAt: Date.now() - 86400000 * 2
    },
    {
      id: 'char-lyra',
      name: 'Scholar Lyra',
      aliases: 'The Star Weaver',
      archetype: 'Ally',
      faction: 'The Order of Lore',
      role: 'Chief Astromancer',
      status: 'Active',
      noteId: 'demo-lore-astrolabe',
      psychProfile: 'Methodical, deeply curious, composed under extreme pressure and siege conditions.',
      bio: 'Alias: "The Star Weaver". Chief Astromancer. Psychological Profile: Methodical, curious, and remarkably calm under siege; decodes ancient glyphs and astrolabe harmonics under extreme pressure.',
      createdAt: Date.now() - 86400000 * 1
    }
  ];

  const STARTER_RELATIONSHIPS = [
    {
      id: 'rel-1',
      sourceId: 'char-vespera',
      targetId: 'char-corvus',
      type: 'Mentor to',
      description: 'Corvus trained Vespera in defensive arts and safeguarding the astrolabe.',
      createdAt: Date.now() - 86400000 * 3
    },
    {
      id: 'rel-2',
      sourceId: 'char-corvus',
      targetId: 'char-malakor',
      type: 'Nemesis of',
      description: 'Former comrades separated during the Iron Schism over custody of cosmic relics.',
      createdAt: Date.now() - 86400000 * 2
    },
    {
      id: 'rel-3',
      sourceId: 'char-lyra',
      targetId: 'char-vespera',
      type: 'Allied with',
      description: 'Lyra decodes stellar glyphs and provides navigational ciphers for Vespera.',
      createdAt: Date.now() - 86400000 * 1
    },
    {
      id: 'rel-4',
      sourceId: 'char-malakor',
      targetId: 'char-vespera',
      type: 'Pursues',
      description: 'Commands inquisitorial vanguard to capture Vespera and seize the astrolabe.',
      createdAt: Date.now()
    },
    {
      id: 'rel-5',
      sourceId: 'char-corvus',
      targetId: 'char-lyra',
      type: 'Advises',
      description: 'Coordinates citadel garrison defenses in concert with stellar astrological forecasts.',
      createdAt: Date.now() - 86400000 * 2
    }
  ];

  // ── Note CRUD ──

  function getAllNotes() {
    try {
      const raw = localStorage.getItem(NOTES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function _saveAll(notes) {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  }

  function getNote(id) {
    return getAllNotes().find(n => n.id === id) || null;
  }

  function findNoteByTitle(title) {
    if (!title) return null;
    const clean = title.trim().toLowerCase();
    const notes = getAllNotes();

    // 1. Exact title match
    const exact = notes.find(n => (n.title || '').trim().toLowerCase() === clean);
    if (exact) return exact;

    // 2. Subtitle / prefix match after colon (e.g. "Chapter I: The Obsidian Gate" matches "The Obsidian Gate")
    const afterColon = notes.find(n => {
      const parts = (n.title || '').split(':').map(p => p.trim().toLowerCase());
      return parts.length > 1 && parts.some(p => p === clean);
    });
    if (afterColon) return afterColon;

    // 3. Match character in Codex linked to an existing note
    try {
      const chars = getAllCharacters();
      const char = chars.find(c => (c.name || '').trim().toLowerCase() === clean);
      if (char && char.noteId) {
        const charNote = notes.find(n => n.id === char.noteId);
        if (charNote) return charNote;
      }
    } catch {
      // Ignore
    }

    return null;
  }

  function createNote({ title, category, body = '', tags = '', section = '' }) {
    const notes = getAllNotes();
    const note = {
      id: _uid(),
      title: title || 'Untitled',
      category: category || 'draft',
      section: section || '',
      body,
      tags,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    notes.unshift(note);
    _saveAll(notes);
    return note;
  }

  function updateNote(id, updates) {
    const notes = getAllNotes();
    const idx = notes.findIndex(n => n.id === id);
    if (idx === -1) return null;
    Object.assign(notes[idx], updates, { updatedAt: Date.now() });
    _saveAll(notes);
    return notes[idx];
  }

  function deleteNote(id) {
    const notes = getAllNotes().filter(n => n.id !== id);
    _saveAll(notes);
  }

  function saveNote(note) {
    if (!note || !note.title) return null;
    if (note.id) {
      const existing = getNote(note.id);
      if (existing) {
        return updateNote(note.id, note);
      }
      const notes = getAllNotes();
      notes.unshift(note);
      _saveAll(notes);
      return note;
    }
    return createNote(note);
  }

  function clearAllNotes() {
    _saveAll([]);
    saveSetting('lastOpenNote', null);
    try {
      localStorage.removeItem(MAP_PINS_KEY);
      localStorage.removeItem(MAP_IMAGE_KEY);
      localStorage.removeItem(MAP_SHAPE_KEY);
      localStorage.removeItem(MAP_REGIONS_KEY);
      localStorage.removeItem(MAP_DATA_KEY);
      localStorage.removeItem(MAPS_REGISTRY_KEY);
      localStorage.removeItem(ACTIVE_MAP_ID_KEY);
      localStorage.removeItem(TIMELINE_KEY);
      localStorage.removeItem(CHARACTERS_KEY);
      localStorage.removeItem(RELATIONSHIPS_KEY);
      localStorage.removeItem(GRAPH_NODES_KEY);
      localStorage.removeItem(GRAPH_LINKS_KEY);
      localStorage.removeItem(SECTIONS_KEY);
    } catch {
      // Ignore
    }
  }

  function loadStarterVault(mode = 'replace', performBackup = true) {
    if (performBackup && hasUserContent()) {
      createBackup();
    }
    const pkg = getStarterVaultPackage();
    importSpeyPackage(pkg, mode, false);
    return getAllNotes();
  }

  function searchNotes(query) {
    if (!query) return getAllNotes();
    const q = query.toLowerCase();
    return getAllNotes().filter(n =>
      (n.title || '').toLowerCase().includes(q) ||
      (n.body || '').toLowerCase().includes(q) ||
      (n.tags || '').toLowerCase().includes(q)
    );
  }

  function getNotesByCategory(category) {
    return getAllNotes().filter(n => n.category === category);
  }

  // ── Backlinks / Mentions ──

  function getBacklinks(targetTitle) {
    if (!targetTitle) return [];
    const cleanTarget = targetTitle.trim().toLowerCase();
    const colonIdx = cleanTarget.indexOf(':');
    const cleanSubtitle = colonIdx !== -1 ? cleanTarget.substring(colonIdx + 1).trim() : null;

    // Also match characters associated with this note
    const associatedCharNames = [];
    try {
      const currentNote = findNoteByTitle(targetTitle);
      if (currentNote) {
        const chars = getAllCharacters();
        chars.forEach(c => {
          if (c.noteId === currentNote.id && c.name) {
            associatedCharNames.push(c.name.trim().toLowerCase());
          }
        });
      }
    } catch {
      // Ignore
    }

    const notes = getAllNotes();
    const backlinks = [];
    const wikiRegex = /\[\[([^|\]\n]+)(?:\|[^\]\n]+)?\]\]/g;

    for (const note of notes) {
      if ((note.title || '').trim().toLowerCase() === cleanTarget) continue;
      const body = note.body || '';
      let match;
      let matched = false;
      wikiRegex.lastIndex = 0;
      while ((match = wikiRegex.exec(body)) !== null) {
        const link = match[1].trim().toLowerCase();
        if (link === cleanTarget || (cleanSubtitle && link === cleanSubtitle) || associatedCharNames.includes(link)) {
          matched = true;
          break;
        }
      }
      if (matched) {
        backlinks.push(note);
      }
    }
    return backlinks;
  }

  // ── Settings ──

  function getSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveSetting(key, value) {
    const s = getSettings();
    s[key] = value;
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
  }

  // ── Deep Worldbuilding: Map Pins ──

  function getAllMapPins(filterMapId) {
    try {
      const raw = localStorage.getItem(MAP_PINS_KEY);
      const pins = raw ? JSON.parse(raw) : [];
      if (filterMapId && filterMapId !== 'all' && filterMapId !== '*') {
        return pins.filter(p => (p.mapId || 'default') === filterMapId);
      }
      return pins;
    } catch {
      return [];
    }
  }

  function _saveMapPins(pins) {
    localStorage.setItem(MAP_PINS_KEY, JSON.stringify(pins));
  }

  function getMapPin(id) {
    return getAllMapPins().find(p => p.id === id) || null;
  }

  function saveMapPin(pin) {
    const pins = getAllMapPins('all');
    if (!pin.mapId) {
      pin.mapId = getActiveMapId() || 'default';
    }
    if (pin.pinColor && !pin.color) pin.color = pin.pinColor;
    if (pin.color && !pin.pinColor) pin.pinColor = pin.color;
    if (!pin.id) {
      pin.id = 'pin-' + _uid();
      pin.createdAt = Date.now();
      pins.push(pin);
    } else {
      const idx = pins.findIndex(p => p.id === pin.id);
      if (idx !== -1) {
        pins[idx] = Object.assign({}, pins[idx], pin, { updatedAt: Date.now() });
      } else {
        pin.createdAt = pin.createdAt || Date.now();
        pins.push(pin);
      }
    }
    _saveMapPins(pins);
    return pin;
  }

  function deleteMapPin(id) {
    const pins = getAllMapPins('all').filter(p => p.id !== id);
    _saveMapPins(pins);
  }

  function _getMapImageKey(targetMapId) {
    const activeId = targetMapId || (typeof getActiveMapId === 'function' ? getActiveMapId() : 'default') || 'default';
    return (activeId === 'default') ? MAP_IMAGE_KEY : `lordspey_map_image_${activeId}`;
  }

  function getCustomMapImage(targetMapId) {
    try {
      const activeId = targetMapId || (typeof getActiveMapId === 'function' ? getActiveMapId() : 'default') || 'default';
      const key = _getMapImageKey(activeId);
      const img = localStorage.getItem(key);
      if (!img && activeId === 'default') {
        return localStorage.getItem('lordspey_map_image_default') || null;
      }
      return img || null;
    } catch {
      return null;
    }
  }

  function saveCustomMapImage(dataUrl, targetMapId) {
    try {
      const activeId = targetMapId || (typeof getActiveMapId === 'function' ? getActiveMapId() : 'default') || 'default';
      const key = _getMapImageKey(activeId);
      if (dataUrl) {
        localStorage.setItem(key, dataUrl);
        if (activeId === 'default') {
          try { localStorage.setItem('lordspey_map_image_default', dataUrl); } catch {}
        }
      } else {
        localStorage.removeItem(key);
        if (activeId === 'default') {
          try { localStorage.removeItem('lordspey_map_image_default'); } catch {}
        }
      }
      return true;
    } catch {
      return false;
    }
  }

  function clearCustomMapImage(targetMapId) {
    return saveCustomMapImage(null, targetMapId);
  }

  // ── Deep Worldbuilding: Map Canvas Shapes & Territory Regions ──

  function getMapShape() {
    try {
      return localStorage.getItem(MAP_SHAPE_KEY) || 'landscape';
    } catch {
      return 'landscape';
    }
  }

  function saveMapShape(shape) {
    try {
      localStorage.setItem(MAP_SHAPE_KEY, shape || 'landscape');
      return true;
    } catch {
      return false;
    }
  }

  // ── Map Studio: Custom Sizing, Dimensions, Drawing & Persistence ──

  function getDimensionsForShape(shape, explicitW, explicitH) {
    if (shape === 'custom') {
      const w = (typeof explicitW === 'number' && explicitW >= 100) ? explicitW : 1600;
      const h = (typeof explicitH === 'number' && explicitH >= 100) ? explicitH : 1000;
      return { width: w, height: h };
    }
    switch (shape) {
      case 'square':
        return { width: 1200, height: 1200 };
      case 'vertical':
        return { width: 900, height: 1600 };
      case 'oval':
        return { width: 1500, height: 1050 };
      case 'ultrawide':
        return { width: 2100, height: 900 };
      case 'parchment':
        return { width: 1600, height: 1200 };
      case 'landscape':
      default:
        return { width: 1600, height: 1000 };
    }
  }

  function getAspectRatioForShape(shape, customW, customH) {
    switch (shape) {
      case 'square': return '1:1';
      case 'vertical': return '9:16';
      case 'oval': return '10:7';
      case 'ultrawide': return '21:9';
      case 'parchment': return '4:3';
      case 'custom':
        if (typeof customW === 'number' && typeof customH === 'number' && customW > 0 && customH > 0) {
          return `${customW}:${customH}`;
        }
        return '16:9';
      case 'landscape':
      default:
        return '16:9';
    }
  }

  // ── Lord Spey Universe Atlas: Multi-Tier Celestial Cartography & Registry ──

  function getMapRegistry() {
    try {
      const raw = localStorage.getItem(MAPS_REGISTRY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map(m => {
            const resolvedTitle = (m && (m.title || m.name)) || 'Known Realm';
            const resolvedParent = (m && (m.parentMapId !== undefined ? m.parentMapId : m.parentId)) || null;
            return Object.assign({}, m, {
              name: resolvedTitle,
              title: resolvedTitle,
              parentMapId: resolvedParent,
              parentId: resolvedParent
            });
          });
        }
      }
    } catch {
      // Fall through to auto-migrate
    }

    let rawData = null;
    try {
      const raw = localStorage.getItem(MAP_DATA_KEY);
      if (raw) rawData = JSON.parse(raw);
    } catch {}

    const shape = (rawData && rawData.shape) || getMapShape() || 'landscape';
    const dims = getDimensionsForShape(shape, rawData && rawData.width, rawData && rawData.height);
    const defaultTitle = (rawData && (rawData.title || rawData.name)) || 'Known Realm';
    const defaultRootMap = {
      id: 'default',
      name: defaultTitle,
      title: defaultTitle,
      tier: (rawData && rawData.tier) || 'world',
      parentMapId: null,
      parentId: null,
      description: 'Primary world cartography and celestial atlas tier.',
      shape,
      width: dims.width,
      height: dims.height,
      customWidth: (rawData && typeof rawData.customWidth === 'number') ? rawData.customWidth : dims.width,
      customHeight: (rawData && typeof rawData.customHeight === 'number') ? rawData.customHeight : dims.height,
      aspectRatio: (rawData && rawData.aspectRatio) || getAspectRatioForShape(shape, dims.width, dims.height),
      boundaryShape: (rawData && rawData.boundaryShape) || shape,
      celestialTheme: (rawData && rawData.celestialTheme) || 'standard-parchment',
      orbitalRings: (rawData && typeof rawData.orbitalRings === 'boolean') ? rawData.orbitalRings : false,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    _saveMapRegistry([defaultRootMap]);
    return [defaultRootMap];
  }

  function _saveMapRegistry(registry) {
    try {
      localStorage.setItem(MAPS_REGISTRY_KEY, JSON.stringify(registry));
    } catch (e) {
      console.warn('Unable to persist maps registry:', e);
    }
  }

  function getActiveMapId() {
    try {
      const id = localStorage.getItem(ACTIVE_MAP_ID_KEY);
      if (id) {
        const reg = getMapRegistry();
        if (reg.some(m => m.id === id)) {
          return id;
        }
      }
    } catch {
      // Ignore
    }
    return 'default';
  }

  function setActiveMapId(newMapId) {
    const reg = getMapRegistry();
    const targetMap = reg.find(m => m.id === newMapId);
    if (!targetMap) return false;
    const prevActiveId = getActiveMapId();
    if (prevActiveId === newMapId) return newMapId;

    // Cache current active map's raw JSON to its own dedicated key
    try {
      const curData = localStorage.getItem(MAP_DATA_KEY);
      if (curData) {
        localStorage.setItem(`lordspey_map_data_${prevActiveId}`, curData);
      }
    } catch {}

    // Load new map data into MAP_DATA_KEY
    try {
      const nextData = localStorage.getItem(`lordspey_map_data_${newMapId}`);
      if (nextData) {
        localStorage.setItem(MAP_DATA_KEY, nextData);
      } else {
        const dims = getDimensionsForShape(targetMap.shape, targetMap.customWidth, targetMap.customHeight);
        const freshMapData = {
          shape: targetMap.shape || 'landscape',
          width: targetMap.width || dims.width,
          height: targetMap.height || dims.height,
          customWidth: targetMap.customWidth || dims.width,
          customHeight: targetMap.customHeight || dims.height,
          aspectRatio: targetMap.aspectRatio || '16:9',
          boundaryShape: targetMap.boundaryShape || targetMap.shape || 'landscape',
          celestialTheme: targetMap.celestialTheme || ((targetMap.tier === 'galaxy' || targetMap.tier === 'system') ? 'cosmic-void' : 'standard-parchment'),
          orbitalRings: targetMap.orbitalRings !== undefined ? targetMap.orbitalRings : (targetMap.tier === 'system'),
          drawingData: null,
          layers: [],
          updatedAt: Date.now()
        };
        localStorage.setItem(MAP_DATA_KEY, JSON.stringify(freshMapData));
      }
    } catch {}

    try {
      localStorage.setItem(ACTIVE_MAP_ID_KEY, newMapId);
    } catch {}
    return newMapId;
  }

  function getMapById(id) {
    const reg = getMapRegistry();
    return reg.find(m => m.id === id) || null;
  }

  function saveMapToRegistry(mapMeta) {
    if (!mapMeta || typeof mapMeta !== 'object') return false;
    const reg = getMapRegistry();
    const id = mapMeta.id || ('map-' + _uid());
    const existingIdx = reg.findIndex(m => m.id === id);

    const validTiers = ['galaxy', 'system', 'world', 'local'];
    const tier = validTiers.includes(mapMeta.tier) ? mapMeta.tier : 'world';

    const validCelestialThemes = ['standard-parchment', 'cosmic-void', 'nebula', 'oceanic-azure', 'obsidian-grid'];
    const celestialTheme = validCelestialThemes.includes(mapMeta.celestialTheme)
      ? mapMeta.celestialTheme
      : ((tier === 'galaxy' || tier === 'system') ? 'cosmic-void' : 'standard-parchment');

    const orbitalRings = typeof mapMeta.orbitalRings === 'boolean'
      ? mapMeta.orbitalRings
      : (tier === 'system');

    const dims = getDimensionsForShape(mapMeta.shape || 'landscape', mapMeta.width, mapMeta.height);

    const mapTitle = typeof mapMeta.title === 'string' && mapMeta.title.trim() ? mapMeta.title.trim() : (typeof mapMeta.name === 'string' && mapMeta.name.trim() ? mapMeta.name.trim() : 'Unnamed Map');
    const resolvedParent = mapMeta.parentMapId !== undefined ? (mapMeta.parentMapId || null) : (mapMeta.parentId || null);
    const updated = {
      id,
      name: mapTitle,
      title: mapTitle,
      tier,
      parentMapId: resolvedParent,
      parentId: resolvedParent,
      description: typeof mapMeta.description === 'string' ? mapMeta.description : '',
      shape: mapMeta.shape || 'landscape',
      width: typeof mapMeta.width === 'number' ? mapMeta.width : dims.width,
      height: typeof mapMeta.height === 'number' ? mapMeta.height : dims.height,
      customWidth: typeof mapMeta.customWidth === 'number' ? mapMeta.customWidth : dims.width,
      customHeight: typeof mapMeta.customHeight === 'number' ? mapMeta.customHeight : dims.height,
      aspectRatio: mapMeta.aspectRatio || getAspectRatioForShape(mapMeta.shape || 'landscape', dims.width, dims.height),
      boundaryShape: mapMeta.boundaryShape || mapMeta.shape || 'landscape',
      celestialTheme,
      orbitalRings,
      createdAt: mapMeta.createdAt || Date.now(),
      updatedAt: Date.now()
    };

    if (existingIdx !== -1) {
      reg[existingIdx] = Object.assign({}, reg[existingIdx], updated);
    } else {
      reg.push(updated);
    }
    _saveMapRegistry(reg);

    // Ensure isolated map data key is initialized or updated with registry metadata
    try {
      const dedicatedKey = `lordspey_map_data_${id}`;
      const existingDedicatedRaw = localStorage.getItem(dedicatedKey);
      const existingDedicated = existingDedicatedRaw ? JSON.parse(existingDedicatedRaw) : null;
      const syncedDedicated = Object.assign(
        {
          id,
          drawingData: null,
          layers: []
        },
        existingDedicated || {},
        {
          id,
          name: updated.name,
          title: updated.title,
          tier: updated.tier,
          parentMapId: updated.parentMapId,
          parentId: updated.parentId,
          description: updated.description,
          shape: updated.shape,
          width: updated.width,
          height: updated.height,
          customWidth: updated.customWidth,
          customHeight: updated.customHeight,
          aspectRatio: updated.aspectRatio,
          boundaryShape: updated.boundaryShape,
          celestialTheme: updated.celestialTheme,
          orbitalRings: updated.orbitalRings,
          updatedAt: Date.now()
        }
      );
      localStorage.setItem(dedicatedKey, JSON.stringify(syncedDedicated));
    } catch {}

    // If saving active map, update current map data metadata as well
    if (getActiveMapId() === id) {
      try {
        const cur = getMap();
        saveMap({
          ...cur,
          name: updated.name,
          title: updated.title,
          tier: updated.tier,
          parentMapId: updated.parentMapId,
          shape: updated.shape,
          width: updated.width,
          height: updated.height,
          customWidth: updated.customWidth,
          customHeight: updated.customHeight,
          aspectRatio: updated.aspectRatio,
          boundaryShape: updated.boundaryShape,
          celestialTheme: updated.celestialTheme,
          orbitalRings: updated.orbitalRings
        });
      } catch {}
    }
    return updated;
  }

  function deleteMapFromRegistry(id) {
    if (id === 'default') return false; // Guard root default map
    let reg = getMapRegistry();
    const targetMap = reg.find(m => m.id === id);
    if (!targetMap) return false;

    const newParentId = targetMap.parentMapId || targetMap.parentId || null;

    // Re-parent any child maps under this map to the parent of this map
    reg = reg.filter(m => m.id !== id).map(m => {
      if (m.parentMapId === id || m.parentId === id) {
        return {
          ...m,
          parentMapId: newParentId,
          parentId: newParentId,
          updatedAt: Date.now()
        };
      }
      return m;
    });
    _saveMapRegistry(reg);

    // Clean up pins assigned to this map, and unlink subMapId from other pins
    const pins = getAllMapPins('all')
      .filter(p => (p.mapId || 'default') !== id)
      .map(p => {
        if (p.subMapId === id) {
          return { ...p, subMapId: null, updatedAt: Date.now() };
        }
        return p;
      });
    _saveMapPins(pins);

    // Clean up regions assigned to this map
    const regions = getAllMapRegions('all').filter(r => (r.mapId || 'default') !== id);
    _saveMapRegions(regions);

    try {
      localStorage.removeItem(`lordspey_map_data_${id}`);
      localStorage.removeItem(`lordspey_map_image_${id}`);
    } catch {}

    if (getActiveMapId() === id) {
      setActiveMapId(newParentId || 'default');
    }
    return true;
  }

  function getMapBreadcrumbs(mapId) {
    const targetId = mapId || getActiveMapId();
    const reg = getMapRegistry();
    const mapDict = new Map(reg.map(m => [m.id, m]));
    const chain = [];
    let cur = mapDict.get(targetId);
    const visited = new Set();
    while (cur && !visited.has(cur.id)) {
      visited.add(cur.id);
      chain.unshift(cur);
      const parentId = cur.parentMapId || cur.parentId;
      if (parentId) {
        cur = mapDict.get(parentId);
      } else {
        break;
      }
    }
    return chain;
  }

  function createChildMap(parentMapId, opts = {}) {
    const parent = parentMapId ? (getMapById(parentMapId) || null) : null;
    const pTier = parent ? parent.tier : 'galaxy';
    let childTier = 'world';
    if (pTier === 'galaxy') childTier = 'system';
    else if (pTier === 'system') childTier = 'world';
    else if (pTier === 'world') childTier = 'local';

    const childName = opts.name || opts.title || (
      childTier === 'system' ? `${(parent && (parent.title || parent.name)) || 'Star'} System` :
      childTier === 'world' ? `${(parent && (parent.title || parent.name)) || 'Planet'} Surface` :
      `${(parent && (parent.title || parent.name)) || 'Station'} Sector`
    );

    const childCelestialTheme = (childTier === 'galaxy' || childTier === 'system')
      ? 'cosmic-void'
      : (opts.celestialTheme || 'standard-parchment');

    return saveMapToRegistry({
      name: childName,
      title: childName,
      tier: opts.tier || childTier,
      parentMapId: parent ? parent.id : null,
      parentId: parent ? parent.id : null,
      description: opts.description || '',
      shape: opts.shape || (childTier === 'system' ? 'square' : 'landscape'),
      celestialTheme: childCelestialTheme,
      orbitalRings: (opts.orbitalRings !== undefined) ? opts.orbitalRings : (childTier === 'system')
    });
  }

  function generateUniverseStarchartTemplate() {
    const galaxy = saveMapToRegistry({
      id: 'universe-root',
      name: 'The Known Universe — Andromeda Expanse',
      title: 'The Known Universe — Andromeda Expanse',
      tier: 'galaxy',
      parentMapId: null,
      shape: 'ultrawide',
      celestialTheme: 'cosmic-void',
      description: 'The galactic core, outer rim sectors, and interstellar hyperlanes.'
    });

    const solSys = saveMapToRegistry({
      id: 'sys-solitude',
      name: 'Solitude Binary System',
      title: 'Solitude Binary System',
      tier: 'system',
      parentMapId: galaxy.id,
      shape: 'square',
      celestialTheme: 'cosmic-void',
      orbitalRings: true,
      description: 'A thriving binary star system with 5 planetary orbits.'
    });

    const vesperSys = saveMapToRegistry({
      id: 'sys-vespera',
      name: 'Vespera Red Dwarf System',
      title: 'Vespera Red Dwarf System',
      tier: 'system',
      parentMapId: galaxy.id,
      shape: 'square',
      celestialTheme: 'cosmic-void',
      orbitalRings: true,
      description: 'A resource-rich frontier system orbiting a crimson flare star.'
    });

    const aethelgard = saveMapToRegistry({
      id: 'world-aethelgard',
      name: 'Aethelgard Prime (Habitable World)',
      title: 'Aethelgard Prime (Habitable World)',
      tier: 'world',
      parentMapId: solSys.id,
      shape: 'landscape',
      celestialTheme: 'standard-parchment',
      description: 'The jewel of the Solitude system, with continents and ocean basins.'
    });

    saveMapPin({
      id: 'pin-star-solitude',
      mapId: galaxy.id,
      x: 36,
      y: 45,
      title: 'Solitude Binary System',
      category: 'world',
      pinType: 'star',
      pinColor: '#facc15',
      subMapId: solSys.id,
      description: 'Major hub star system. Connects to the Core Hyperlane.'
    });

    saveMapPin({
      id: 'pin-star-vespera',
      mapId: galaxy.id,
      x: 64,
      y: 52,
      title: 'Vespera Red Dwarf System',
      category: 'world',
      pinType: 'star',
      pinColor: '#ef4444',
      subMapId: vesperSys.id,
      description: 'Frontier mining system on the edge of the Outer Rim.'
    });

    saveMapPin({
      id: 'pin-jumpgate-nexus',
      mapId: galaxy.id,
      x: 50,
      y: 35,
      title: 'Apex Interstellar Jump Gate',
      category: 'world',
      pinType: 'jump_gate',
      pinColor: '#38bdf8',
      description: 'Relic warp conduit permitting instantaneous transit across quadrants.'
    });

    saveMapPin({
      id: 'pin-planet-aethelgard',
      mapId: solSys.id,
      x: 58,
      y: 50,
      title: 'Aethelgard Prime',
      category: 'world',
      pinType: 'planet',
      pinColor: '#38bdf8',
      subMapId: aethelgard.id,
      description: 'Orbit 2: Habitable continental world with biosphere and ocean basins.'
    });

    saveMapPin({
      id: 'pin-planet-gasgiant',
      mapId: solSys.id,
      x: 72,
      y: 48,
      title: 'Onyx Gas Giant & Moons',
      category: 'world',
      pinType: 'gas_giant',
      pinColor: '#c084fc',
      description: 'Orbit 4: Massive storm giant with 14 icy moons and plasma harvesters.'
    });

    saveMapPin({
      id: 'pin-station-citadel',
      mapId: solSys.id,
      x: 44,
      y: 54,
      title: 'Orbital Citadel Aegis',
      category: 'world',
      pinType: 'station',
      pinColor: '#f59e0b',
      description: 'Deep space defense hub at Lagrange point L2.'
    });

    saveMapPin({
      id: 'pin-aethelgard-capital',
      mapId: aethelgard.id,
      x: 35,
      y: 40,
      title: 'Solaris Spire Capital',
      category: 'world',
      pinType: 'citadel',
      pinColor: '#ef4444',
      description: 'The metropolis seat of the Planetary Council.'
    });

    setActiveMapId(galaxy.id);
    return galaxy;
  }

  function getAllMapsData() {
    const reg = getMapRegistry();
    const store = {};
    const activeId = getActiveMapId();
    reg.forEach(m => {
      if (m.id === activeId) {
        store[m.id] = getMap();
      } else {
        try {
          const raw = localStorage.getItem(`lordspey_map_data_${m.id}`);
          store[m.id] = raw ? JSON.parse(raw) : null;
        } catch {
          store[m.id] = null;
        }
      }
    });
    return store;
  }

  function getMap(targetMapId) {
    const activeId = getActiveMapId();
    const mapId = targetMapId || activeId;
    try {
      const storageKey = (mapId === activeId) ? MAP_DATA_KEY : `lordspey_map_data_${mapId}`;
      let raw = localStorage.getItem(storageKey);
      if (!raw && mapId === activeId) {
        raw = localStorage.getItem(`lordspey_map_data_${mapId}`);
      } else if (!raw && mapId === 'default' && activeId === 'default') {
        raw = localStorage.getItem(MAP_DATA_KEY);
      }
      const parsed = raw ? JSON.parse(raw) : {};
      let regMap = null;
      try {
        const regRaw = localStorage.getItem(MAPS_REGISTRY_KEY);
        if (regRaw) {
          const regArr = JSON.parse(regRaw);
          if (Array.isArray(regArr)) regMap = regArr.find(m => m.id === mapId) || null;
        }
      } catch {}

      const shape = parsed.shape || (regMap && regMap.shape) || getMapShape() || 'landscape';
      const dims = getDimensionsForShape(shape, parsed.width || (regMap && regMap.width), parsed.height || (regMap && regMap.height));
      const tier = parsed.tier || (regMap && regMap.tier) || 'world';
      const celestialTheme = parsed.celestialTheme || (regMap && regMap.celestialTheme) || ((tier === 'galaxy' || tier === 'system') ? 'cosmic-void' : 'standard-parchment');
      const orbitalRings = parsed.orbitalRings !== undefined ? parsed.orbitalRings : (regMap && regMap.orbitalRings !== undefined ? regMap.orbitalRings : (tier === 'system'));

      const mapName = parsed.title || parsed.name || (regMap && (regMap.title || regMap.name)) || 'Known Realm';
      const mapParent = parsed.parentMapId !== undefined ? parsed.parentMapId : (regMap ? (regMap.parentMapId || regMap.parentId) : null);
      const mapDesc = parsed.description !== undefined ? parsed.description : (regMap && regMap.description ? regMap.description : '');
      return {
        id: mapId,
        name: mapName,
        title: mapName,
        tier,
        parentMapId: mapParent,
        parentId: mapParent,
        description: mapDesc,
        celestialTheme,
        orbitalRings,
        shape,
        width: dims.width,
        height: dims.height,
        customWidth: typeof parsed.customWidth === 'number' ? parsed.customWidth : dims.width,
        customHeight: typeof parsed.customHeight === 'number' ? parsed.customHeight : dims.height,
        aspectRatio: parsed.aspectRatio || getAspectRatioForShape(shape, dims.width, dims.height),
        boundaryShape: parsed.boundaryShape || shape,
        drawingData: parsed.drawingData || null,
        layers: Array.isArray(parsed.layers) ? parsed.layers : [],
        customImage: getCustomMapImage(mapId),
        pins: getAllMapPins(mapId),
        regions: getAllMapRegions(mapId)
      };
    } catch {
      let regMap = null;
      try {
        const regRaw = localStorage.getItem(MAPS_REGISTRY_KEY);
        if (regRaw) {
          const regArr = JSON.parse(regRaw);
          if (Array.isArray(regArr)) regMap = regArr.find(m => m.id === mapId) || null;
        }
      } catch {}
      const shape = (regMap && regMap.shape) || getMapShape() || 'landscape';
      const dims = getDimensionsForShape(shape);
      const tier = (regMap && regMap.tier) || 'world';
      const mapName = (regMap && (regMap.name || regMap.title)) || 'Known Realm';
      const mapParent = regMap ? (regMap.parentMapId || regMap.parentId) : null;
      return {
        id: mapId,
        name: mapName,
        title: mapName,
        tier,
        parentMapId: mapParent,
        parentId: mapParent,
        celestialTheme: (regMap && regMap.celestialTheme) || ((tier === 'galaxy' || tier === 'system') ? 'cosmic-void' : 'standard-parchment'),
        orbitalRings: (regMap && regMap.orbitalRings !== undefined) ? regMap.orbitalRings : (tier === 'system'),
        shape,
        width: dims.width,
        height: dims.height,
        customWidth: dims.width,
        customHeight: dims.height,
        aspectRatio: '16:9',
        boundaryShape: shape,
        drawingData: null,
        layers: [],
        customImage: getCustomMapImage(mapId),
        pins: getAllMapPins(mapId),
        regions: getAllMapRegions(mapId)
      };
    }
  }

  function saveMap(mapData, targetMapId) {
    try {
      if (!mapData || typeof mapData !== 'object') return false;
      const activeId = getActiveMapId();
      const mapId = targetMapId || activeId;
      const current = getMap(mapId);
      const shape = mapData.shape || current.shape || 'landscape';
      if (mapData.shape && mapId === activeId) {
        saveMapShape(mapData.shape);
      }
      if (mapData.customImage !== undefined) {
        saveCustomMapImage(mapData.customImage, mapId);
      }
      if (Array.isArray(mapData.pins)) {
        const otherPins = getAllMapPins('all').filter(p => (p.mapId || 'default') !== mapId);
        const incomingPins = mapData.pins
          .filter(p => !p.mapId || p.mapId === mapId)
          .map(p => ({
            ...p,
            mapId: mapId,
            pinColor: p.pinColor || p.color || '',
            color: p.color || p.pinColor || ''
          }));
        _saveMapPins([...otherPins, ...incomingPins]);
      }
      if (Array.isArray(mapData.regions)) {
        const otherRegions = getAllMapRegions('all').filter(r => (r.mapId || 'default') !== mapId);
        const incomingRegions = mapData.regions
          .filter(r => !r.mapId || r.mapId === mapId)
          .map(r => ({ ...r, mapId: mapId }));
        _saveMapRegions([...otherRegions, ...incomingRegions]);
      }

      const presetDims = getDimensionsForShape(shape, mapData.width || current.width, mapData.height || current.height);
      const isPreset = shape !== 'custom';

      let width = typeof mapData.width === 'number' ? mapData.width : (typeof mapData.customWidth === 'number' ? mapData.customWidth : (isPreset && mapData.shape ? presetDims.width : current.width));
      let height = typeof mapData.height === 'number' ? mapData.height : (typeof mapData.customHeight === 'number' ? mapData.customHeight : (isPreset && mapData.shape ? presetDims.height : current.height));
      if (isPreset && mapData.shape && typeof mapData.width !== 'number') {
        width = presetDims.width;
        height = presetDims.height;
      }
      const customWidth = typeof mapData.customWidth === 'number' ? mapData.customWidth : (typeof mapData.width === 'number' ? mapData.width : current.customWidth);
      const customHeight = typeof mapData.customHeight === 'number' ? mapData.customHeight : (typeof mapData.height === 'number' ? mapData.height : current.customHeight);

      let aspectRatio = mapData.aspectRatio;
      if (!aspectRatio) {
        if (shape === 'custom') {
          if (shape !== current.shape || width !== current.width || height !== current.height || !current.aspectRatio) {
            aspectRatio = getAspectRatioForShape('custom', width, height);
          } else {
            aspectRatio = current.aspectRatio;
          }
        } else if (isPreset && mapData.shape) {
          aspectRatio = getAspectRatioForShape(shape);
        } else {
          aspectRatio = current.aspectRatio || getAspectRatioForShape(shape, width, height);
        }
      }

      let boundaryShape = mapData.boundaryShape;
      if (!boundaryShape) {
        if (current.boundaryShape && current.boundaryShape !== 'custom') {
          boundaryShape = current.boundaryShape;
        } else if (shape !== 'custom') {
          boundaryShape = shape;
        } else {
          boundaryShape = 'landscape';
        }
      }

      const drawingData = mapData.drawingData !== undefined ? mapData.drawingData : current.drawingData;
      const layers = Array.isArray(mapData.layers) ? mapData.layers : current.layers;
      const tier = mapData.tier || current.tier || 'world';
      const celestialTheme = mapData.celestialTheme || current.celestialTheme || ((tier === 'galaxy' || tier === 'system') ? 'cosmic-void' : 'standard-parchment');
      const orbitalRings = mapData.orbitalRings !== undefined ? mapData.orbitalRings : (current.orbitalRings || false);
      const mapTitle = mapData.title || mapData.name || current.title || current.name || 'Known Realm';

      const toStore = {
        id: mapId,
        name: mapTitle,
        title: mapTitle,
        tier,
        parentMapId: mapData.parentMapId !== undefined ? mapData.parentMapId : current.parentMapId,
        celestialTheme,
        orbitalRings,
        shape,
        width,
        height,
        customWidth,
        customHeight,
        aspectRatio,
        boundaryShape,
        drawingData,
        layers,
        updatedAt: Date.now()
      };

      const storageKey = (mapId === activeId) ? MAP_DATA_KEY : `lordspey_map_data_${mapId}`;
      try {
        localStorage.setItem(storageKey, JSON.stringify(toStore));
        if (mapId === activeId) {
          try { localStorage.setItem(`lordspey_map_data_${activeId}`, JSON.stringify(toStore)); } catch {}
        }
      } catch (quotaErr) {
        console.warn('Map data quota exceeded. Attempting compressed save...', quotaErr);
        try {
          const lightLayers = layers.map(l => ({ id: l.id, name: l.name, visible: l.visible, opacity: l.opacity }));
          const lightStore = { ...toStore, layers: lightLayers };
          localStorage.setItem(storageKey, JSON.stringify(lightStore));
        } catch (_) {
          const minimalStore = { ...toStore, drawingData: null, layers: [] };
          localStorage.setItem(storageKey, JSON.stringify(minimalStore));
        }
      }

      // Update registry entry
      try {
        const reg = getMapRegistry();
        const existingIdx = reg.findIndex(m => m.id === mapId);
        if (existingIdx !== -1) {
          reg[existingIdx] = {
            ...reg[existingIdx],
            name: toStore.name,
            title: toStore.title,
            shape: toStore.shape,
            width: toStore.width,
            height: toStore.height,
            customWidth: toStore.customWidth,
            customHeight: toStore.customHeight,
            aspectRatio: toStore.aspectRatio,
            boundaryShape: toStore.boundaryShape,
            celestialTheme: toStore.celestialTheme,
            orbitalRings: toStore.orbitalRings,
            updatedAt: Date.now()
          };
          if (mapData.tier) reg[existingIdx].tier = mapData.tier;
          _saveMapRegistry(reg);
        }
      } catch {}

      return getMap(mapId);
    } catch (e) {
      console.warn('Unable to persist map data:', e);
      return false;
    }
  }

  function clearMapDrawing(targetMapId) {
    try {
      const activeId = getActiveMapId();
      const mapId = targetMapId || activeId;
      const current = getMap(mapId);
      saveMap({ ...current, drawingData: null, layers: [] }, mapId);
      return true;
    } catch {
      return false;
    }
  }

  function getAllMapRegions(filterMapId) {
    try {
      const raw = localStorage.getItem(MAP_REGIONS_KEY);
      const regions = raw ? JSON.parse(raw) : [];
      if (filterMapId && filterMapId !== 'all' && filterMapId !== '*') {
        return regions.filter(r => (r.mapId || 'default') === filterMapId);
      }
      return regions;
    } catch {
      return [];
    }
  }

  function _saveMapRegions(regions) {
    localStorage.setItem(MAP_REGIONS_KEY, JSON.stringify(regions));
  }

  function saveMapRegion(region) {
    const regions = getAllMapRegions('all');
    if (!region.mapId) {
      region.mapId = getActiveMapId() || 'default';
    }
    if (!region.id) {
      region.id = 'reg-' + _uid();
      region.createdAt = Date.now();
      regions.push(region);
    } else {
      const idx = regions.findIndex(r => r.id === region.id);
      if (idx !== -1) {
        regions[idx] = Object.assign({}, regions[idx], region, { updatedAt: Date.now() });
      } else {
        region.createdAt = region.createdAt || Date.now();
        regions.push(region);
      }
    }
    _saveMapRegions(regions);
    return region;
  }

  function deleteMapRegion(id) {
    const regions = getAllMapRegions('all').filter(r => r.id !== id);
    _saveMapRegions(regions);
  }

  // ── Deep Worldbuilding: Chronology & Event Timeline ──

  function getTimelineEvents() {
    try {
      const raw = localStorage.getItem(TIMELINE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function _saveTimelineEvents(events) {
    localStorage.setItem(TIMELINE_KEY, JSON.stringify(events));
  }

  function saveTimelineEvent(evt) {
    const events = getTimelineEvents();
    if (!evt.id) {
      evt.id = 'evt-' + _uid();
      evt.createdAt = Date.now();
      events.push(evt);
    } else {
      const idx = events.findIndex(e => e.id === evt.id);
      if (idx !== -1) {
        events[idx] = Object.assign({}, events[idx], evt, { updatedAt: Date.now() });
      } else {
        evt.createdAt = evt.createdAt || Date.now();
        events.push(evt);
      }
    }
    _saveTimelineEvents(events);
    return evt;
  }

  function deleteTimelineEvent(id) {
    const events = getTimelineEvents().filter(e => e.id !== id);
    _saveTimelineEvents(events);
  }

  function _parseFrontmatter(body) {
    if (!body || !body.startsWith('---')) return { frontmatter: {}, bodyWithoutFm: body || '' };
    const match = body.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
    if (!match) return { frontmatter: {}, bodyWithoutFm: body || '' };
    const raw = match[1];
    const fm = {};
    raw.split('\n').forEach(line => {
      const colonIdx = line.indexOf(':');
      if (colonIdx !== -1) {
        const key = line.slice(0, colonIdx).trim().toLowerCase();
        const val = line.slice(colonIdx + 1).trim();
        fm[key] = val;
      }
    });
    const bodyWithoutFm = body.slice(match[0].length);
    return { frontmatter: fm, bodyWithoutFm };
  }

  function _parseYearNumber(str) {
    if (typeof str === 'number') return str;
    if (!str) return 0;
    const clean = String(str).trim();
    const numMatch = clean.match(/-?\d+/);
    if (numMatch) {
      let val = parseInt(numMatch[0], 10);
      if (/bce|bc|before/i.test(clean) && val > 0) val = -val;
      return val;
    }
    return 0;
  }

  function _inferEra(yearStr) {
    if (!yearStr) return 'General Era';
    const num = _parseYearNumber(yearStr);
    if (num < 0) return 'Ancient Era (BCE)';
    if (num < 200) return 'Age of Foundations';
    if (num < 300) return 'Era of the Moons';
    if (num < 400) return 'The Convergence';
    return 'Modern Era';
  }

  function scanNotesForEvents(providedNotes) {
    const notes = providedNotes || getAllNotes();
    const parsed = [];
    const timelineRegex = /(?:@timeline|@event):\s*([^\n]+)/gi;
    const inlineTagRegex = /#(?:timeline|event)\/([^\s#,]+)/gi;

    for (const note of notes) {
      const fullBody = note.body || '';
      const { frontmatter: fm, bodyWithoutFm } = _parseFrontmatter(fullBody);
      let matchIdx = 0;

      // 1. YAML Frontmatter timeline extraction
      const fmTimeline = fm['timeline'] || fm['event'] || fm['timeline_event'];
      const fmYear = fm['year'] || fm['date'];
      const fmEra = fm['era'] || fm['epoch'];
      if (fmTimeline || fmYear) {
        matchIdx++;
        let rawYear = fmYear || 'Unknown Date';
        let rawEra = fmEra || '';
        let rawTitle = note.title;
        let rawDesc = `Recorded in [[${note.title}]]`;

        if (fmTimeline) {
          const parts = fmTimeline.split('|').map(s => s.trim());
          if (parts.length === 1) {
            rawYear = parts[0];
          } else if (parts.length === 2) {
            rawYear = parts[0];
            rawTitle = parts[1];
          } else if (parts.length === 3) {
            if (/age|era|epoch|period|century|convergence|dynasty|bce/i.test(parts[1])) {
              rawYear = parts[0];
              rawEra = parts[1];
              rawTitle = parts[2];
            } else {
              rawYear = parts[0];
              rawTitle = parts[1];
              rawDesc = parts[2];
            }
          } else if (parts.length >= 4) {
            rawYear = parts[0];
            rawEra = parts[1];
            rawTitle = parts[2];
            rawDesc = parts.slice(3).join(' | ');
          }
        }
        if (fm['title']) rawTitle = fm['title'];
        if (fm['description']) rawDesc = fm['description'];
        if (!rawEra) rawEra = _inferEra(rawYear);

        parsed.push({
          id: `note-evt-fm-${note.id}-${matchIdx}`,
          year: rawYear,
          era: rawEra,
          title: rawTitle,
          description: rawDesc,
          noteId: note.id,
          noteTitle: note.title,
          category: note.category,
          source: 'note',
          isNoteEvent: true,
          createdAt: note.createdAt
        });
      }

      // 2. @timeline: and @event: syntax
      timelineRegex.lastIndex = 0;
      let match;
      while ((match = timelineRegex.exec(bodyWithoutFm)) !== null) {
        matchIdx++;
        const content = match[1].trim();
        const parts = content.split('|').map(s => s.trim());
        let rawYear = 'Unknown Date';
        let rawEra = '';
        let rawTitle = note.title;
        let rawDesc = `Recorded in [[${note.title}]]`;

        if (parts.length === 1) {
          rawYear = parts[0];
        } else if (parts.length === 2) {
          rawYear = parts[0];
          rawTitle = parts[1];
        } else if (parts.length === 3) {
          if (/age|era|epoch|period|century|convergence|dynasty|bce/i.test(parts[1])) {
            rawYear = parts[0];
            rawEra = parts[1];
            rawTitle = parts[2];
          } else {
            rawYear = parts[0];
            rawTitle = parts[1];
            rawDesc = parts[2];
          }
        } else if (parts.length >= 4) {
          rawYear = parts[0];
          rawEra = parts[1];
          rawTitle = parts[2];
          rawDesc = parts.slice(3).join(' | ');
        }

        if (!rawEra) rawEra = _inferEra(rawYear);

        parsed.push({
          id: `note-evt-${note.id}-${matchIdx}`,
          year: rawYear || 'Unknown Date',
          era: rawEra || _inferEra(rawYear),
          title: rawTitle || note.title,
          description: rawDesc || `Recorded in [[${note.title}]]`,
          noteId: note.id,
          noteTitle: note.title,
          category: note.category,
          source: 'note',
          isNoteEvent: true,
          createdAt: note.createdAt
        });
      }

      // 3. Inline timeline hashtag #timeline/Year-X
      inlineTagRegex.lastIndex = 0;
      let tagMatch;
      while ((tagMatch = inlineTagRegex.exec(bodyWithoutFm)) !== null) {
        matchIdx++;
        const tagValue = tagMatch[1].replace(/[-_]/g, ' ').trim();
        parsed.push({
          id: `note-evt-tag-${note.id}-${matchIdx}`,
          year: tagValue,
          era: _inferEra(tagValue),
          title: note.title,
          description: `Timeline marker #${tagMatch[0]} in [[${note.title}]]`,
          noteId: note.id,
          noteTitle: note.title,
          category: note.category,
          source: 'note',
          isNoteEvent: true,
          createdAt: note.createdAt
        });
      }
    }
    return parsed;
  }

  function getAllTimelineEvents() {
    const manual = getTimelineEvents().map(e => Object.assign({}, e, { source: 'manual' }));
    const fromNotes = scanNotesForEvents();
    const all = [...manual, ...fromNotes];

    all.sort((a, b) => {
      const numA = _parseYearNumber(a.year);
      const numB = _parseYearNumber(b.year);
      if (numA !== numB) return numA - numB;
      return (a.createdAt || 0) - (b.createdAt || 0);
    });

    return all;
  }

  // ── Deep Worldbuilding: Character Relationship Matrix & Codex ──

  function getCharacters() {
    try {
      const raw = localStorage.getItem(CHARACTERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function _saveCharacters(chars) {
    localStorage.setItem(CHARACTERS_KEY, JSON.stringify(chars));
  }

  function saveCharacter(char) {
    const chars = getCharacters();
    if (!char.id) {
      char.id = 'char-' + _uid();
      char.createdAt = Date.now();
      chars.push(char);
    } else {
      const idx = chars.findIndex(c => c.id === char.id);
      if (idx !== -1) {
        chars[idx] = Object.assign({}, chars[idx], char, { updatedAt: Date.now() });
      } else {
        char.createdAt = char.createdAt || Date.now();
        chars.push(char);
      }
    }
    _saveCharacters(chars);
    return char;
  }

  function deleteCharacter(id) {
    const chars = getCharacters().filter(c => c.id !== id);
    _saveCharacters(chars);
    const rels = getRelationships().filter(r => r.sourceId !== id && r.targetId !== id);
    _saveRelationships(rels);
  }

  function getRelationships() {
    try {
      const raw = localStorage.getItem(RELATIONSHIPS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function _saveRelationships(rels) {
    localStorage.setItem(RELATIONSHIPS_KEY, JSON.stringify(rels));
  }

  function saveRelationship(rel) {
    const rels = getRelationships();
    if (!rel.id) {
      rel.id = 'rel-' + _uid();
      rel.createdAt = Date.now();
      rels.push(rel);
    } else {
      const idx = rels.findIndex(r => r.id === rel.id);
      if (idx !== -1) {
        rels[idx] = Object.assign({}, rels[idx], rel, { updatedAt: Date.now() });
      } else {
        rel.createdAt = rel.createdAt || Date.now();
        rels.push(rel);
      }
    }
    _saveRelationships(rels);
    return rel;
  }

  function deleteRelationship(id) {
    const rels = getRelationships().filter(r => r.id !== id);
    _saveRelationships(rels);
  }

  // ── Galaxy Graph: Manual Entity Nodes & Custom Connections ──

  function getGraphNodes() {
    try {
      const raw = localStorage.getItem(GRAPH_NODES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function _saveGraphNodes(nodes) {
    localStorage.setItem(GRAPH_NODES_KEY, JSON.stringify(nodes));
  }

  function saveGraphNode(node) {
    const nodes = getGraphNodes();
    if (!node.id) {
      node.id = 'gnode-' + _uid();
      node.createdAt = Date.now();
      nodes.push(node);
    } else {
      const idx = nodes.findIndex(n => n.id === node.id);
      if (idx !== -1) {
        nodes[idx] = Object.assign({}, nodes[idx], node, { updatedAt: Date.now() });
      } else {
        node.createdAt = node.createdAt || Date.now();
        nodes.push(node);
      }
    }
    _saveGraphNodes(nodes);
    return node;
  }

  function deleteGraphNode(id) {
    const nodes = getGraphNodes().filter(n => n.id !== id);
    _saveGraphNodes(nodes);
    // Remove links connected to this node
    const links = getGraphLinks().filter(l =>
      l.sourceId !== id && l.targetId !== id &&
      l.source !== id && l.target !== id
    );
    _saveGraphLinks(links);
  }

  function getGraphLinks() {
    try {
      const raw = localStorage.getItem(GRAPH_LINKS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function _saveGraphLinks(links) {
    localStorage.setItem(GRAPH_LINKS_KEY, JSON.stringify(links));
  }

  function saveGraphLink(link) {
    const links = getGraphLinks();
    const sourceVal = link.source || link.sourceId || '';
    const targetVal = link.target || link.targetId || '';
    const normalizedLink = {
      ...link,
      source: sourceVal,
      target: targetVal,
      sourceId: sourceVal,
      targetId: targetVal
    };
    if (!normalizedLink.id) {
      normalizedLink.id = 'glink-' + _uid();
      normalizedLink.createdAt = Date.now();
      links.push(normalizedLink);
    } else {
      const idx = links.findIndex(l => l.id === normalizedLink.id);
      if (idx !== -1) {
        links[idx] = Object.assign({}, links[idx], normalizedLink, { updatedAt: Date.now() });
      } else {
        normalizedLink.createdAt = normalizedLink.createdAt || Date.now();
        links.push(normalizedLink);
      }
    }
    _saveGraphLinks(links);
    return normalizedLink;
  }

  function deleteGraphLink(id) {
    const links = getGraphLinks().filter(l => l.id !== id);
    _saveGraphLinks(links);
  }

  // ── Multi-Section & Flexible Folder Structure ──

  function getAllSections() {
    try {
      const raw = localStorage.getItem(SECTIONS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function _saveSections(sections) {
    localStorage.setItem(SECTIONS_KEY, JSON.stringify(sections));
  }

  function saveSection(sec) {
    const sections = getAllSections();
    if (!sec.id) {
      sec.id = 'sec-' + _uid();
      sec.createdAt = Date.now();
      sections.push(sec);
    } else {
      const idx = sections.findIndex(s => s.id === sec.id);
      if (idx !== -1) {
        sections[idx] = Object.assign({}, sections[idx], sec, { updatedAt: Date.now() });
      } else {
        sec.createdAt = sec.createdAt || Date.now();
        sections.push(sec);
      }
    }
    _saveSections(sections);
    return sec;
  }

  function deleteSection(id) {
    const sections = getAllSections().filter(s => s.id !== id);
    _saveSections(sections);
  }

  // ── Customizable App Themes & Visual Customization ──

  function getBaseTheme() {
    const s = getSettings();
    if (s && s.baseTheme) return s.baseTheme;
    try {
      return localStorage.getItem(BASE_THEME_KEY) || 'dark';
    } catch {
      return 'dark';
    }
  }

  function setBaseTheme(theme) {
    const valid = (theme === 'light' || theme === 'sepia' || theme === 'dark') ? theme : 'dark';
    saveSetting('baseTheme', valid);
    try {
      localStorage.setItem(BASE_THEME_KEY, valid);
    } catch {
      // Ignore
    }
    return valid;
  }

  function getCustomAccentColor() {
    const s = getSettings();
    if (s && s.customAccentColor) return s.customAccentColor;
    try {
      return localStorage.getItem('lordspey_custom_accent') || '#ef4444';
    } catch {
      return '#ef4444';
    }
  }

  function setCustomAccentColor(hex) {
    saveSetting('customAccentColor', hex);
    try {
      localStorage.setItem('lordspey_custom_accent', hex);
    } catch {
      // Ignore
    }
    return hex;
  }

  function getAnimatedTheme() {
    const s = getSettings();
    if (s && s.animatedTheme) return s.animatedTheme;
    try {
      return localStorage.getItem(ANIMATED_THEME_KEY) || 'none';
    } catch {
      return 'none';
    }
  }

  function setAnimatedTheme(theme) {
    const validThemes = ['none', 'cosmic-void', 'ethereal-nebula', 'warm-embers', 'midnight-rain'];
    const valid = validThemes.includes(theme) ? theme : 'none';
    saveSetting('animatedTheme', valid);
    try {
      localStorage.setItem(ANIMATED_THEME_KEY, valid);
    } catch {
      // Ignore
    }
    return valid;
  }

  function _slugify(text) {
    return String(text || '').toLowerCase().replace(/[^a-z0-9_-]/g, '-').replace(/-+/g, '-');
  }

  function scanNotesForCharacters(providedNotes) {
    const notes = providedNotes || getAllNotes();
    const charsFromNotes = [];
    const relsFromNotes = [];

    const charRegex = /@character:\s*([^\n]+)/gi;
    const relRegex = /(?:@relationship|@rel):\s*([^\n]+)/gi;

    for (const note of notes) {
      const tags = (note.tags || '').toLowerCase();
      const fullBody = note.body || '';
      const { frontmatter: fm, bodyWithoutFm } = _parseFrontmatter(fullBody);

      let explicitCharsInNote = [];

      charRegex.lastIndex = 0;
      let match;
      while ((match = charRegex.exec(bodyWithoutFm)) !== null) {
        const parts = match[1].split('|').map(s => s.trim());
        const name = parts[0] || note.title;
        const archetype = parts[1] || 'Ally';
        const faction = parts[2] || 'Independent';
        const bio = parts.slice(3).join(' | ') || '';
        const charObj = {
          id: 'note-char-' + _slugify(name),
          name,
          archetype,
          faction,
          bio,
          noteId: note.id,
          source: 'note',
          createdAt: note.createdAt
        };
        charsFromNotes.push(charObj);
        explicitCharsInNote.push(charObj);
      }

      // Frontmatter or tag character detection
      const isFmChar = fm['type'] === 'character' || fm['character'] === 'true' || !!fm['archetype'] || !!fm['role'];
      const hasCharTag = tags.includes('character') || tags.includes('#character') || fullBody.includes('#character');
      const hasArchetypeTag = tags.includes('protagonist') || tags.includes('antagonist') || tags.includes('mentor') || tags.includes('rival') || tags.includes('ally');

      // Note represents a character only if explicitly tagged or specified in frontmatter
      if (explicitCharsInNote.length === 0 && (isFmChar || hasCharTag || hasArchetypeTag)) {
        let archetype = fm['archetype'] || 'Ally';
        if (!fm['archetype']) {
          if (tags.includes('protagonist') || /protagonist/i.test(bodyWithoutFm)) archetype = 'Protagonist';
          else if (tags.includes('antagonist') || /antagonist/i.test(bodyWithoutFm)) archetype = 'Antagonist';
          else if (tags.includes('mentor') || /mentor/i.test(bodyWithoutFm)) archetype = 'Mentor';
          else if (tags.includes('rival') || /rival/i.test(bodyWithoutFm)) archetype = 'Rival';
        }

        let faction = fm['faction'] || fm['allegiance'] || 'Independent';
        if (!fm['faction'] && !fm['allegiance']) {
          const factionMatch = bodyWithoutFm.match(/(?:faction|allegiance|order|fellowship):\s*([^\n]+)/i);
          if (factionMatch) faction = factionMatch[1].trim();
        }

        const charObj = {
          id: 'note-char-' + _slugify(note.title),
          name: note.title,
          archetype,
          faction,
          role: fm['role'] || '',
          bio: fm['bio'] || bodyWithoutFm.replace(/^[#\s*>-]+/gm, '').slice(0, 140).trim(),
          noteId: note.id,
          source: 'note',
          createdAt: note.createdAt
        };
        charsFromNotes.push(charObj);
        explicitCharsInNote.push(charObj);
      }

      // Parse relationships
      relRegex.lastIndex = 0;
      let rMatch;
      let relIdx = 0;
      while ((rMatch = relRegex.exec(bodyWithoutFm)) !== null) {
        relIdx++;
        const line = rMatch[1].trim();
        const parts = line.split('|').map(s => s.trim());
        let sourceName = explicitCharsInNote.length > 0 ? explicitCharsInNote[0].name : note.title;
        let targetName = '';
        let relType = 'Allied with';
        let relDesc = '';

        // Check if syntax has -> e.g. "Vespera -> Corvus" or "[[Vespera]] -> [[Corvus]]"
        const arrowMatch = parts[0].match(/(?:\[\[([^\]]+)\]\]|([^->]+))\s*->\s*(?:\[\[([^\]]+)\]\]|(.+))/);
        if (arrowMatch) {
          sourceName = (arrowMatch[1] || arrowMatch[2] || '').trim();
          targetName = (arrowMatch[3] || arrowMatch[4] || '').trim();
          relType = parts[1] || 'Allied with';
          relDesc = parts.slice(2).join(' | ');
        } else {
          // Syntax: "[[Target]] | Type | Description" or "Target | Type | Description"
          const cleanTarget = parts[0].replace(/^\[\[/, '').replace(/\]\]$/, '').trim();
          targetName = cleanTarget;
          relType = parts[1] || 'Allied with';
          relDesc = parts.slice(2).join(' | ');
        }

        if (targetName) {
          relsFromNotes.push({
            id: `note-rel-${note.id}-${relIdx}-${_slugify(targetName)}`,
            sourceName,
            targetName,
            type: relType,
            description: relDesc,
            noteId: note.id,
            source: 'note'
          });
        }
      }
    }

    const result = charsFromNotes;
    result.characters = charsFromNotes;
    result.relationships = relsFromNotes;
    return result;
  }

  function getAllCharacters() {
    const manual = getCharacters();
    const { characters: fromNotes } = scanNotesForCharacters();
    const map = new Map();

    for (const c of fromNotes) {
      map.set(c.name.trim().toLowerCase(), c);
    }
    for (const c of manual) {
      map.set(c.name.trim().toLowerCase(), c);
    }

    return Array.from(map.values());
  }

  function getAllRelationships() {
    const manual = getRelationships();
    const { relationships: fromNotes } = scanNotesForCharacters();
    const chars = getAllCharacters();
    const charNameMap = new Map();
    chars.forEach(c => {
      charNameMap.set(c.name.trim().toLowerCase(), c.id);
      charNameMap.set(_slugify(c.name), c.id);
    });

    const parsedNoteRels = [];
    for (const r of fromNotes) {
      const sId = charNameMap.get((r.sourceName || '').trim().toLowerCase()) || charNameMap.get(_slugify(r.sourceName));
      const tId = charNameMap.get((r.targetName || '').trim().toLowerCase()) || charNameMap.get(_slugify(r.targetName));
      if (sId && tId && sId !== tId) {
        parsedNoteRels.push({
          id: r.id,
          sourceId: sId,
          targetId: tId,
          type: r.type,
          description: r.description,
          source: 'note'
        });
      }
    }

    const map = new Map();
    for (const r of parsedNoteRels) {
      map.set(`${r.sourceId}->${r.targetId}`, r);
    }
    for (const r of manual) {
      map.set(`${r.sourceId}->${r.targetId}`, r);
    }

    return Array.from(map.values());
  }

  // ── Project Metadata & Statistics ──

  function getProjectTitle() {
    const s = getSettings();
    if (s && s.projectTitle && s.projectTitle.trim()) {
      return s.projectTitle.trim();
    }
    const notes = getAllNotes();
    const chapter = notes.find(n => n.category === 'chapter');
    if (chapter && chapter.title && chapter.title.trim()) {
      return chapter.title.trim();
    }
    if (notes.length > 0 && notes[0].title && notes[0].title.trim()) {
      return notes[0].title.trim();
    }
    return 'Lord Spey Manuscript';
  }

  function getWorkspaceStats() {
    const rawNotes = getAllNotes();
    const notes = rawNotes.filter(n => n && typeof n === 'object');
    const mapPins = getAllMapPins().filter(p => p && typeof p === 'object');
    const timelineEvents = getTimelineEvents().filter(e => e && typeof e === 'object');
    const characters = getCharacters().filter(c => c && typeof c === 'object');
    const relationships = getRelationships().filter(r => r && typeof r === 'object');
    const mapRegions = getAllMapRegions().filter(r => r && typeof r === 'object');
    const graphNodes = getGraphNodes().filter(g => g && typeof g === 'object');
    const graphLinks = getGraphLinks().filter(l => l && typeof l === 'object');
    const sections = getAllSections().filter(s => s && typeof s === 'object');
    const noteCounts = { chapter: 0, lore: 0, world: 0, draft: 0, total: notes.length };
    let wordCount = 0;
    for (const n of notes) {
      if (n.category && noteCounts[n.category] !== undefined) {
        noteCounts[n.category]++;
      }
      if (typeof n.body === 'string' && n.body.trim()) {
        wordCount += n.body.trim().split(/\s+/).length;
      }
    }
    return {
      totalNotes: notes.length,
      chapters: noteCounts.chapter,
      lore: noteCounts.lore,
      world: noteCounts.world,
      drafts: noteCounts.draft,
      wordCount,
      noteCounts,
      mapPins: mapPins.length,
      timelineEvents: timelineEvents.length,
      characters: characters.length,
      relationships: relationships.length,
      mapRegions: mapRegions.length,
      graphNodes: graphNodes.length,
      graphLinks: graphLinks.length,
      sections: sections.length,
      hasCustomMap: !!getCustomMapImage()
    };
  }

  // ── Backup Protection ──
  const BACKUP_KEY = 'lordspey_vault_backup';
  let _lastBackupSnapshot = null;

  function isVaultEmpty() {
    try {
      const notes = getAllNotes();
      const rawPins = getAllMapPins();
      const rawEvents = getTimelineEvents();
      const rawChars = getCharacters();
      const customMap = getCustomMapImage();
      const rawRegions = getAllMapRegions();
      const rawNodes = getGraphNodes();
      const rawSections = getAllSections();
      const rawRels = getRelationships();
      let hasDrawing = false;
      try {
        const rawMap = localStorage.getItem(MAP_DATA_KEY);
        if (rawMap) {
          const parsed = JSON.parse(rawMap);
          hasDrawing = !!(parsed && (parsed.drawingData || (Array.isArray(parsed.layers) && parsed.layers.some(l => l && l.dataUrl))));
        }
      } catch (_) {}

      return (!notes || notes.length === 0) &&
             (!rawPins || rawPins.length === 0) &&
             (!rawEvents || rawEvents.length === 0) &&
             (!rawChars || rawChars.length === 0) &&
             (!rawRegions || rawRegions.length === 0) &&
             (!rawNodes || rawNodes.length === 0) &&
             (!rawSections || rawSections.length === 0) &&
             (!rawRels || rawRels.length === 0) &&
             !customMap &&
             !hasDrawing;
    } catch {
      return false;
    }
  }

  function isPristineStarterVault() {
    try {
      if (getCustomMapImage()) return false;
      try {
        const rawMap = localStorage.getItem(MAP_DATA_KEY);
        if (rawMap) {
          const parsed = JSON.parse(rawMap);
          if (parsed && (parsed.drawingData || (Array.isArray(parsed.layers) && parsed.layers.some(l => l && l.dataUrl)))) return false;
        }
      } catch (_) {}

      // 1. Starter Notes
      const notes = (getAllNotes() || []).filter(n => n && typeof n === 'object');
      if (notes.length !== STARTER_NOTES.length) return false;
      const starterNoteMap = new Map(STARTER_NOTES.map(n => [n.id, n]));
      for (const n of notes) {
        const s = starterNoteMap.get(n.id);
        if (!s) return false;
        if (n.title !== s.title || n.body !== s.body || n.category !== s.category || (n.tags || '') !== (s.tags || '') || (n.section || '') !== (s.section || '')) {
          return false;
        }
      }

      // 2. Starter Map Pins
      const rawPins = (getAllMapPins() || []).filter(p => p && typeof p === 'object');
      if (rawPins.length !== STARTER_PINS.length) return false;
      const starterPinMap = new Map(STARTER_PINS.map(p => [p.id, p]));
      for (const p of rawPins) {
        const s = starterPinMap.get(p.id);
        if (!s) return false;
        const pPinType = p.pinType || 'citadel';
        const sPinType = s.pinType || 'citadel';
        if (p.title !== s.title || p.x !== s.x || p.y !== s.y || (p.description || '') !== (s.description || '') || pPinType !== sPinType) {
          return false;
        }
      }

      // 3. Starter Timeline Events
      const rawEvents = (getTimelineEvents() || []).filter(e => e && typeof e === 'object');
      if (rawEvents.length !== STARTER_TIMELINE.length) return false;
      const starterEventMap = new Map(STARTER_TIMELINE.map(e => [e.id, e]));
      for (const e of rawEvents) {
        const s = starterEventMap.get(e.id);
        if (!s) return false;
        if (e.title !== s.title || (e.year || '') !== (s.year || '') || (e.description || '') !== (s.description || '')) {
          return false;
        }
      }

      // 4. Starter Characters
      const rawChars = (getCharacters() || []).filter(c => c && typeof c === 'object');
      if (rawChars.length !== STARTER_CHARACTERS.length) return false;
      const starterCharMap = new Map(STARTER_CHARACTERS.map(c => [c.id, c]));
      for (const c of rawChars) {
        const s = starterCharMap.get(c.id);
        if (!s) return false;
        if (c.name !== s.name || (c.role || '') !== (s.role || '') || (c.bio || '') !== (s.bio || '') || (c.archetype || '') !== (s.archetype || '')) {
          return false;
        }
      }

      // 5. Starter Regions & Nodes
      const rawRegions = (getAllMapRegions() || []).filter(r => r && typeof r === 'object');
      if (rawRegions.length !== STARTER_REGIONS.length) return false;

      const rawNodes = (getGraphNodes() || []).filter(g => g && typeof g === 'object');
      if (rawNodes.length !== STARTER_GRAPH_NODES.length) return false;

      return true;
    } catch {
      return false;
    }
  }

  function hasUserContent() {
    if (isVaultEmpty()) return false;
    if (isPristineStarterVault()) return false;
    return true;
  }

  function getStarterVaultPackage() {
    return {
      format: 'lord-spey-package',
      version: 1,
      appName: 'Lord Spey',
      projectName: 'Lord Spey Sample Universe',
      title: 'Lord Spey Sample Universe',
      notes: JSON.parse(JSON.stringify(STARTER_NOTES)),
      mapPins: JSON.parse(JSON.stringify(STARTER_PINS)),
      timelineEvents: JSON.parse(JSON.stringify(STARTER_TIMELINE)),
      characters: JSON.parse(JSON.stringify(STARTER_CHARACTERS)),
      relationships: JSON.parse(JSON.stringify(STARTER_RELATIONSHIPS)),
      mapRegions: JSON.parse(JSON.stringify(STARTER_REGIONS)),
      graphNodes: JSON.parse(JSON.stringify(STARTER_GRAPH_NODES)),
      graphLinks: JSON.parse(JSON.stringify(STARTER_GRAPH_LINKS)),
      sections: JSON.parse(JSON.stringify(STARTER_SECTIONS)),
      mapShape: 'landscape',
      customMapImage: null
    };
  }

  function createBackup() {
    const rawNotes = getAllNotes();
    const notes = Array.isArray(rawNotes) ? rawNotes : [];
    const projTitle = (typeof getProjectTitle === 'function' && getProjectTitle()) || 'Lord Spey Manuscript';
    const snapshot = {
      format: 'lord-spey-package',
      version: 1,
      appName: 'Lord Spey',
      projectName: projTitle,
      title: projTitle,
      timestamp: new Date().toISOString(),
      notes,
      mapsRegistry: getMapRegistry(),
      activeMapId: getActiveMapId(),
      mapsData: getAllMapsData(),
      mapPins: getAllMapPins('all'),
      customMapImage: getCustomMapImage(),
      customImages: (function() {
        const out = {};
        const reg = getMapRegistry();
        reg.forEach(m => {
          const img = getCustomMapImage(m.id);
          if (img) out[m.id] = img;
        });
        return out;
      })(),
      timelineEvents: getTimelineEvents(),
      characters: getCharacters(),
      relationships: getRelationships(),
      mapShape: getMapShape(),
      mapRegions: getAllMapRegions('all'),
      mapData: getMap(),
      animatedTheme: getAnimatedTheme(),
      graphNodes: getGraphNodes(),
      graphLinks: getGraphLinks(),
      sections: getAllSections(),
      settings: getSettings()
    };
    _lastBackupSnapshot = snapshot;

    let persisted = false;
    try {
      localStorage.setItem(BACKUP_KEY, JSON.stringify(snapshot));
      persisted = true;
    } catch (e) {
      console.warn('Unable to persist full backup snapshot to localStorage (quota may be exceeded). Trying light snapshot without custom map image...', e);
      try {
        const lightSnapshot = {
          ...snapshot,
          customMapImage: null,
          mapData: snapshot.mapData ? { ...snapshot.mapData, drawingData: null, layers: [] } : null
        };
        localStorage.setItem(BACKUP_KEY, JSON.stringify(lightSnapshot));
        persisted = true;
      } catch (e2) {
        console.warn('Unable to persist light backup snapshot to localStorage:', e2);
        try {
          localStorage.removeItem(BACKUP_KEY);
        } catch (_) {}
      }
    }

    try {
      if (typeof sessionStorage !== 'undefined') {
        sessionStorage.setItem(BACKUP_KEY, JSON.stringify(snapshot));
      }
    } catch {
      // Ignore
    }

    return snapshot;
  }

  function getVaultBackup() {
    try {
      const raw = localStorage.getItem(BACKUP_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // continue to fallbacks
    }
    try {
      if (typeof sessionStorage !== 'undefined') {
        const sess = sessionStorage.getItem(BACKUP_KEY);
        if (sess) return JSON.parse(sess);
      }
    } catch {
      // continue to fallbacks
    }
    return _lastBackupSnapshot || null;
  }

  function restoreVaultBackup() {
    const b = getVaultBackup();
    if (!b) return false;
    return importSpeyPackage(b, 'replace', false);
  }

  // ── Export / Import ──

  function exportSpeyPackage(options = {}) {
    const stats = getWorkspaceStats();
    const rawTitle = (options.projectTitle && typeof options.projectTitle === 'string' && options.projectTitle.trim()) || getProjectTitle();
    const projectTitle = typeof rawTitle === 'string' ? rawTitle.trim() : 'Lord Spey Manuscript';
    const safeBase = projectTitle
      .replace(/[<>:"/\\|?*]/g, '')
      .replace(/\s+/g, '_')
      .trim();
    const fileName = (safeBase || 'lord-spey-manuscript') + '.spey';

    const pkg = {
      format: 'lord-spey-package',
      version: 1,
      appName: 'Lord Spey',
      exportedAt: new Date().toISOString(),
      projectName: projectTitle,
      title: projectTitle,
      stats: {
        totalNotes: stats.totalNotes,
        chapters: stats.chapters,
        lore: stats.lore,
        world: stats.world,
        drafts: stats.drafts,
        wordCount: stats.wordCount,
        mapPins: stats.mapPins,
        timelineEvents: stats.timelineEvents,
        characters: stats.characters,
        relationships: stats.relationships,
        mapRegions: stats.mapRegions,
        graphNodes: stats.graphNodes,
        graphLinks: stats.graphLinks,
        sections: stats.sections
      },
      noteCounts: stats.noteCounts,
      wordCount: stats.wordCount,
      notes: getAllNotes(),
      mapsRegistry: getMapRegistry(),
      activeMapId: getActiveMapId(),
      mapsData: getAllMapsData(),
      mapPins: getAllMapPins('all'),
      mapShape: getMapShape(),
      mapRegions: getAllMapRegions('all'),
      customMapImage: getCustomMapImage(),
      customImages: (function() {
        const out = {};
        const reg = getMapRegistry();
        reg.forEach(m => {
          const img = getCustomMapImage(m.id);
          if (img) out[m.id] = img;
        });
        return out;
      })(),
      mapData: getMap(),
      animatedTheme: getAnimatedTheme(),
      timelineEvents: getTimelineEvents(),
      characters: getCharacters(),
      relationships: getRelationships(),
      graphNodes: getGraphNodes(),
      graphLinks: getGraphLinks(),
      sections: getAllSections(),
      settings: getSettings()
    };

    const jsonStr = JSON.stringify(pkg, null, 2);

    if (typeof document !== 'undefined' && typeof Blob !== 'undefined' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      const mimeType = options.mimeType || 'application/x-lord-spey';
      const blob = new Blob([jsonStr], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    }

    return pkg;
  }

  function validateSpeyPackage(data) {
    if (!data || typeof data !== 'object') {
      return { valid: false, error: 'Data is not an object' };
    }
    if (data.format === 'lord-spey-package') {
      if (!data.version || typeof data.version !== 'number') {
        return { valid: false, error: 'Invalid or missing package version' };
      }
      if (!Array.isArray(data.notes)) {
        return { valid: false, error: 'Package notes must be an array' };
      }
      return { valid: true, isSpey: true, data };
    }
    // Backward compatibility with generic vault JSON
    if (Array.isArray(data.notes)) {
      return { valid: true, isSpey: false, data };
    }
    if (Array.isArray(data)) {
      return { valid: true, isSpey: false, data: { notes: data } };
    }
    return { valid: false, error: 'Unrecognized format: Expected Lord Spey package (.spey) or vault JSON' };
  }

  function parseSpeyPackage(raw) {
    let data;
    if (typeof raw === 'string') {
      try {
        data = JSON.parse(raw);
      } catch (e) {
        throw new Error('Invalid JSON format: unable to parse project package');
      }
    } else if (raw && typeof raw === 'object') {
      data = raw;
    } else {
      throw new Error('Invalid input: expected JSON string or project package object');
    }

    const val = validateSpeyPackage(data);
    if (!val.valid) {
      throw new Error(val.error);
    }
    const d = val.data;
    const rawNotes = Array.isArray(d.notes) ? d.notes : [];
    const notes = rawNotes.filter(n => n && typeof n === 'object');
    const mapPins = Array.isArray(d.mapPins) ? d.mapPins.filter(p => p && typeof p === 'object') : [];
    const timelineEvents = Array.isArray(d.timelineEvents) ? d.timelineEvents.filter(e => e && typeof e === 'object') : [];
    const characters = Array.isArray(d.characters) ? d.characters.filter(c => c && typeof c === 'object') : [];
    const relationships = Array.isArray(d.relationships) ? d.relationships.filter(r => r && typeof r === 'object') : [];
    const mapRegions = Array.isArray(d.mapRegions) ? d.mapRegions.filter(r => r && typeof r === 'object') : [];
    const graphNodes = Array.isArray(d.graphNodes) ? d.graphNodes.filter(g => g && typeof g === 'object') : [];
    const graphLinks = Array.isArray(d.graphLinks) ? d.graphLinks.filter(l => l && typeof l === 'object') : [];
    const sections = Array.isArray(d.sections) ? d.sections.filter(s => s && typeof s === 'object') : [];

    let wordCount = 0;
    if (typeof d.wordCount === 'number') {
      wordCount = d.wordCount;
    } else if (d.stats && typeof d.stats.wordCount === 'number') {
      wordCount = d.stats.wordCount;
    } else {
      for (const n of notes) {
        if (typeof n.body === 'string' && n.body.trim()) {
          wordCount += n.body.trim().split(/\s+/).length;
        }
      }
    }

    let chapters = 0;
    let lore = 0;
    let world = 0;
    let drafts = 0;
    for (const n of notes) {
      if (n.category === 'chapter') chapters++;
      else if (n.category === 'lore') lore++;
      else if (n.category === 'world') world++;
      else if (n.category === 'draft') drafts++;
    }

    const firstChap = notes.find(n => n.category === 'chapter');
    const firstNote = notes[0];
    const title = (typeof d.projectName === 'string' && d.projectName.trim()) ||
      (typeof d.title === 'string' && d.title.trim()) ||
      (firstChap && typeof firstChap.title === 'string' && firstChap.title.trim()) ||
      (firstNote && typeof firstNote.title === 'string' && firstNote.title.trim()) ||
      'Lord Spey Project';

    return {
      projectName: title,
      title,
      totalNotes: notes.length,
      chapters,
      lore,
      world,
      drafts,
      wordCount,
      mapPinsCount: mapPins.length,
      timelineEventsCount: timelineEvents.length,
      charactersCount: characters.length,
      relationshipsCount: relationships.length,
      mapRegionsCount: mapRegions.length,
      graphNodesCount: graphNodes.length,
      graphLinksCount: graphLinks.length,
      sectionsCount: sections.length,
      mapShape: typeof d.mapShape === 'string' ? d.mapShape : 'landscape',
      hasCustomMap: typeof d.customMapImage === 'string' && !!d.customMapImage,
      hasDrawing: !!((d.mapData && d.mapData.drawingData) || (typeof d.drawingData === 'string' && d.drawingData)),
      mapData: (d.mapData && typeof d.mapData === 'object') ? d.mapData : null,
      isSpey: !!val.isSpey,
      raw: d
    };
  }

  function importSpeyPackage(packageInput, mode = 'replace', performBackup = true) {
    const parsed = parseSpeyPackage(packageInput);
    const d = parsed.raw;

    if (mode === 'replace') {
      if (performBackup) {
        createBackup();
      }
      clearAllNotes();
      _saveMapPins([]);
      clearCustomMapImage();
      clearMapDrawing();
      _saveMapRegions([]);
      _saveTimelineEvents([]);
      _saveCharacters([]);
      _saveRelationships([]);
      _saveGraphNodes([]);
      _saveGraphLinks([]);
      _saveSections([]);

      // Clean up previous map registry and specific map keys
      try {
        const prevReg = getMapRegistry();
        if (Array.isArray(prevReg)) {
          prevReg.forEach(m => {
            if (m && m.id) localStorage.removeItem(`lordspey_map_data_${m.id}`);
          });
        }
        localStorage.removeItem(MAPS_REGISTRY_KEY);
        localStorage.removeItem(ACTIVE_MAP_ID_KEY);
      } catch {}

      if (Array.isArray(d.mapsRegistry) && d.mapsRegistry.length > 0) {
        _saveMapRegistry(d.mapsRegistry);
        if (d.activeMapId) {
          try { localStorage.setItem(ACTIVE_MAP_ID_KEY, d.activeMapId); } catch {}
        }
      }
      if (d.mapsData && typeof d.mapsData === 'object') {
        Object.keys(d.mapsData).forEach(mid => {
          if (d.mapsData[mid]) {
            try {
              localStorage.setItem(`lordspey_map_data_${mid}`, JSON.stringify(d.mapsData[mid]));
            } catch {}
          }
        });
      }
      if (d.customImages && typeof d.customImages === 'object') {
        Object.keys(d.customImages).forEach(mid => {
          if (d.customImages[mid]) {
            saveCustomMapImage(d.customImages[mid], mid);
          }
        });
      }
      if (typeof d.animatedTheme === 'string') {
        setAnimatedTheme(d.animatedTheme);
      }

      const rawNotes = Array.isArray(d.notes) ? d.notes : [];
      const sanitizedNotes = rawNotes
        .filter(n => n && typeof n === 'object')
        .map(n => ({
          id: n.id || _uid(),
          title: typeof n.title === 'string' ? n.title : 'Untitled',
          category: typeof n.category === 'string' ? n.category : 'draft',
          section: typeof n.section === 'string' ? n.section : '',
          tags: typeof n.tags === 'string' ? n.tags : '',
          body: typeof n.body === 'string' ? n.body : '',
          createdAt: n.createdAt || Date.now(),
          updatedAt: n.updatedAt || Date.now()
        }));
      _saveAll(sanitizedNotes);

      if (Array.isArray(d.mapPins)) {
        _saveMapPins(d.mapPins.filter(p => p && typeof p === 'object').map(p => ({
          id: p.id || _uid(),
          title: typeof p.title === 'string' ? p.title : 'Pin',
          category: typeof p.category === 'string' ? p.category : 'world',
          x: typeof p.x === 'number' ? p.x : 50,
          y: typeof p.y === 'number' ? p.y : 50,
          description: typeof p.description === 'string' ? p.description : '',
          terrain: typeof p.terrain === 'string' ? p.terrain : '',
          pinType: typeof p.pinType === 'string' ? p.pinType : 'citadel',
          icon: typeof p.icon === 'string' ? p.icon : '✦',
          color: typeof p.color === 'string' ? p.color : (typeof p.pinColor === 'string' ? p.pinColor : ''),
          pinColor: typeof p.pinColor === 'string' ? p.pinColor : (typeof p.color === 'string' ? p.color : ''),
          mapId: p.mapId || 'default',
          subMapId: p.subMapId || null,
          attributes: p.attributes || {},
          noteId: p.noteId || null
        })));
      }
      if (typeof d.mapShape === 'string' && d.mapShape) {
        saveMapShape(d.mapShape);
      }
      if (Array.isArray(d.mapRegions)) {
        _saveMapRegions(d.mapRegions.filter(r => r && typeof r === 'object').map(r => ({
          id: r.id || _uid(),
          name: typeof r.name === 'string' ? r.name : 'Territory',
          shape: r.shape || 'polygon',
          points: Array.isArray(r.points) ? r.points : [],
          center: r.center || null,
          radius: typeof r.radius === 'number' ? r.radius : 15,
          fillColor: r.fillColor || 'rgba(239, 68, 68, 0.12)',
          strokeColor: r.strokeColor || '#ef4444',
          description: typeof r.description === 'string' ? r.description : '',
          mapId: r.mapId || 'default',
          attributes: r.attributes || {}
        })));
      }
      if (Array.isArray(d.graphNodes)) {
        _saveGraphNodes(d.graphNodes.filter(g => g && typeof g === 'object').map(g => ({
          id: g.id || _uid(),
          title: typeof g.title === 'string' ? g.title : 'Entity',
          entityType: g.entityType || 'Theme',
          category: g.category || 'world',
          description: typeof g.description === 'string' ? g.description : '',
          color: g.color || '#a855f7',
          attributes: g.attributes || {},
          x: typeof g.x === 'number' ? g.x : undefined,
          y: typeof g.y === 'number' ? g.y : undefined,
          createdAt: g.createdAt || Date.now()
        })));
      }
      if (Array.isArray(d.graphLinks)) {
        _saveGraphLinks(d.graphLinks.filter(l => l && typeof l === 'object').map(l => {
          const sVal = l.source || l.sourceId || '';
          const tVal = l.target || l.targetId || '';
          return {
            id: l.id || _uid(),
            source: sVal,
            target: tVal,
            sourceId: sVal,
            targetId: tVal,
            label: typeof l.label === 'string' ? l.label : '',
            relationshipType: l.relationshipType || '',
            color: l.color || '#ef4444',
            createdAt: l.createdAt || Date.now()
          };
        }));
      }
      if (Array.isArray(d.sections)) {
        _saveSections(d.sections.filter(s => s && typeof s === 'object').map(s => ({
          id: s.id || _uid(),
          name: typeof s.name === 'string' ? s.name : 'Section',
          description: typeof s.description === 'string' ? s.description : '',
          order: typeof s.order === 'number' ? s.order : 0
        })));
      }
      if (typeof d.customMapImage === 'string' && d.customMapImage) {
        saveCustomMapImage(d.customMapImage);
      }
      if (d.mapData && typeof d.mapData === 'object') {
        saveMap(d.mapData);
      } else if (typeof d.drawingData === 'string') {
        saveMap({ drawingData: d.drawingData, shape: d.mapShape || 'landscape' });
      } else if (typeof d.mapShape === 'string') {
        saveMap({ shape: d.mapShape });
      }
      if (Array.isArray(d.timelineEvents)) {
        _saveTimelineEvents(d.timelineEvents.filter(e => e && typeof e === 'object').map(e => ({
          id: e.id || _uid(),
          title: typeof e.title === 'string' ? e.title : 'Milestone',
          year: typeof e.year === 'string' ? e.year : '',
          era: typeof e.era === 'string' ? e.era : '',
          category: typeof e.category === 'string' ? e.category : 'lore',
          description: typeof e.description === 'string' ? e.description : '',
          noteId: e.noteId || null
        })));
      }
      if (Array.isArray(d.characters)) {
        _saveCharacters(d.characters.filter(c => c && typeof c === 'object').map(c => ({
          id: c.id || _uid(),
          name: typeof c.name === 'string' ? c.name : 'Unknown',
          aliases: typeof c.aliases === 'string' ? c.aliases : '',
          psychProfile: typeof c.psychProfile === 'string' ? c.psychProfile : '',
          status: typeof c.status === 'string' ? c.status : 'Active',
          archetype: typeof c.archetype === 'string' ? c.archetype : 'Protagonist',
          faction: typeof c.faction === 'string' ? c.faction : '',
          role: typeof c.role === 'string' ? c.role : '',
          bio: typeof c.bio === 'string' ? c.bio : '',
          image: typeof c.image === 'string' ? c.image : (typeof c.avatar === 'string' ? c.avatar : ''),
          attributes: c.attributes || {},
          noteId: c.noteId || null
        })));
      }
      if (Array.isArray(d.relationships)) {
        _saveRelationships(d.relationships.filter(r => r && typeof r === 'object').map(r => ({
          id: r.id || _uid(),
          sourceId: r.sourceId || null,
          sourceName: r.sourceName || '',
          targetId: r.targetId || null,
          targetName: r.targetName || '',
          type: r.type || 'Allied with',
          description: typeof r.description === 'string' ? r.description : ''
        })));
      }
      if (d.settings && typeof d.settings === 'object') {
        const currentSettings = getSettings();
        localStorage.setItem(SETTINGS_KEY, JSON.stringify({ ...currentSettings, ...d.settings }));
      }
      return {
        success: true,
        mode: 'replace',
        notesCount: sanitizedNotes.length,
        summary: parsed
      };
    } else {
      // mode === 'merge'
      const existingNotes = getAllNotes().filter(n => n && typeof n === 'object');
      const existingIds = new Set(existingNotes.map(n => n.id));
      const noteIdMap = {};
      let addedNotes = 0;
      const rawNotes = Array.isArray(d.notes) ? d.notes : [];
      const incomingNotes = rawNotes.filter(n => n && typeof n === 'object');

      for (const note of incomingNotes) {
        const safeNote = {
          id: note.id || _uid(),
          title: typeof note.title === 'string' ? note.title : 'Untitled',
          category: typeof note.category === 'string' ? note.category : 'draft',
          tags: typeof note.tags === 'string' ? note.tags : '',
          body: typeof note.body === 'string' ? note.body : '',
          createdAt: note.createdAt || Date.now(),
          updatedAt: note.updatedAt || Date.now()
        };

        if (!existingIds.has(safeNote.id)) {
          existingNotes.push(safeNote);
          existingIds.add(safeNote.id);
          addedNotes++;
        } else {
          // Collision: generate new ID and track mapping
          const newId = _uid();
          if (note.id) noteIdMap[note.id] = newId;
          const clone = { ...safeNote, id: newId };
          existingNotes.push(clone);
          existingIds.add(clone.id);
          addedNotes++;
        }
      }
      _saveAll(existingNotes);

      // Merge map registry
      if (Array.isArray(d.mapsRegistry) && d.mapsRegistry.length > 0) {
        const curReg = getMapRegistry();
        const regIds = new Set(curReg.map(m => m.id));
        d.mapsRegistry.forEach(m => {
          if (m && m.id && !regIds.has(m.id)) {
            curReg.push(m);
            regIds.add(m.id);
            if (d.mapsData && d.mapsData[m.id]) {
              try {
                localStorage.setItem(`lordspey_map_data_${m.id}`, JSON.stringify(d.mapsData[m.id]));
              } catch {}
            }
          }
        });
        _saveMapRegistry(curReg);
      }

      // Merge map pins with collision remapping & noteId link repair
      const existingPins = getAllMapPins('all').filter(p => p && typeof p === 'object');
      const pinIds = new Set(existingPins.map(p => p.id));
      if (Array.isArray(d.mapPins)) {
        for (const p of d.mapPins) {
          if (!p || typeof p !== 'object') continue;
          let pinClone = {
            id: p.id || _uid(),
            title: typeof p.title === 'string' ? p.title : 'Pin',
            category: typeof p.category === 'string' ? p.category : 'world',
            x: typeof p.x === 'number' ? p.x : 50,
            y: typeof p.y === 'number' ? p.y : 50,
            description: typeof p.description === 'string' ? p.description : '',
            terrain: typeof p.terrain === 'string' ? p.terrain : '',
            pinType: typeof p.pinType === 'string' ? p.pinType : 'citadel',
            icon: typeof p.icon === 'string' ? p.icon : '✦',
            color: typeof p.color === 'string' ? p.color : (typeof p.pinColor === 'string' ? p.pinColor : ''),
            pinColor: typeof p.pinColor === 'string' ? p.pinColor : (typeof p.color === 'string' ? p.color : ''),
            mapId: p.mapId || 'default',
            subMapId: p.subMapId || null,
            noteId: p.noteId || null
          };
          if (pinIds.has(pinClone.id)) {
            pinClone.id = _uid();
          }
          pinIds.add(pinClone.id);
          if (pinClone.noteId && noteIdMap[pinClone.noteId]) {
            pinClone.noteId = noteIdMap[pinClone.noteId];
          }
          existingPins.push(pinClone);
        }
        _saveMapPins(existingPins);
      }

      // Merge custom map images if current map doesn't have one
      if (d.customImages && typeof d.customImages === 'object') {
        Object.keys(d.customImages).forEach(mid => {
          if (d.customImages[mid] && !getCustomMapImage(mid)) {
            saveCustomMapImage(d.customImages[mid], mid);
          }
        });
      }
      if (!getCustomMapImage('default') && typeof d.customMapImage === 'string' && d.customMapImage) {
        saveCustomMapImage(d.customMapImage, 'default');
      }

      // Merge custom map drawing & dimensions if current doesn't have one
      if (d.mapData && typeof d.mapData === 'object') {
        const curMap = getMap();
        const incomingHasCustom = d.mapData.drawingData || d.mapData.shape !== 'landscape' || (typeof d.mapData.width === 'number' && d.mapData.width !== 1600);
        if (!curMap.drawingData && incomingHasCustom) {
          saveMap({
            ...d.mapData,
            customImage: getCustomMapImage()
          });
        }
      } else if (typeof d.drawingData === 'string') {
        const curMap = getMap();
        if (!curMap.drawingData) {
          saveMap({ drawingData: d.drawingData });
        }
      }

      // Merge timeline events with collision remapping & noteId link repair
      const existingEvents = getTimelineEvents().filter(e => e && typeof e === 'object');
      const eventIds = new Set(existingEvents.map(e => e.id));
      if (Array.isArray(d.timelineEvents)) {
        for (const ev of d.timelineEvents) {
          if (!ev || typeof ev !== 'object') continue;
          let evClone = {
            id: ev.id || _uid(),
            title: typeof ev.title === 'string' ? ev.title : 'Milestone',
            year: typeof ev.year === 'string' ? ev.year : '',
            era: typeof ev.era === 'string' ? ev.era : '',
            category: typeof ev.category === 'string' ? ev.category : 'lore',
            description: typeof ev.description === 'string' ? ev.description : '',
            noteId: ev.noteId || null
          };
          if (eventIds.has(evClone.id)) {
            evClone.id = _uid();
          }
          eventIds.add(evClone.id);
          if (evClone.noteId && noteIdMap[evClone.noteId]) {
            evClone.noteId = noteIdMap[evClone.noteId];
          }
          existingEvents.push(evClone);
        }
        _saveTimelineEvents(existingEvents);
      }

      // Merge characters with collision remapping & noteId link repair
      const existingChars = getCharacters().filter(c => c && typeof c === 'object');
      const charIds = new Set(existingChars.map(c => c.id));
      const charIdMap = {};
      if (Array.isArray(d.characters)) {
        for (const ch of d.characters) {
          if (!ch || typeof ch !== 'object') continue;
          let chClone = {
            id: ch.id || _uid(),
            name: typeof ch.name === 'string' ? ch.name : 'Unknown',
            aliases: typeof ch.aliases === 'string' ? ch.aliases : '',
            psychProfile: typeof ch.psychProfile === 'string' ? ch.psychProfile : '',
            status: typeof ch.status === 'string' ? ch.status : 'Active',
            archetype: typeof ch.archetype === 'string' ? ch.archetype : 'Protagonist',
            faction: typeof ch.faction === 'string' ? ch.faction : '',
            role: typeof ch.role === 'string' ? ch.role : '',
            bio: typeof ch.bio === 'string' ? ch.bio : '',
            image: typeof ch.image === 'string' ? ch.image : (typeof ch.avatar === 'string' ? ch.avatar : ''),
            attributes: ch.attributes || {},
            noteId: ch.noteId || null
          };
          const trimmedName = chClone.name.trim().toLowerCase();
          const existingCharMatch = existingChars.find(c => (c.name || '').trim().toLowerCase() === trimmedName);
          if (existingCharMatch) {
            if (ch.id) charIdMap[ch.id] = existingCharMatch.id;
          } else {
            if (charIds.has(chClone.id)) {
              const newId = _uid();
              if (ch.id) charIdMap[ch.id] = newId;
              chClone.id = newId;
            }
            charIds.add(chClone.id);
            if (chClone.noteId && noteIdMap[chClone.noteId]) {
              chClone.noteId = noteIdMap[chClone.noteId];
            }
            existingChars.push(chClone);
          }
        }
        _saveCharacters(existingChars);
      }

      // Merge relationships with remapped character IDs
      const existingRels = getRelationships().filter(r => r && typeof r === 'object');
      const relKeys = new Set(existingRels.map(r => `${r.sourceId || r.sourceName}->${r.targetId || r.targetName}`));
      const relIds = new Set(existingRels.map(r => r.id));
      if (Array.isArray(d.relationships)) {
        for (const r of d.relationships) {
          if (!r || typeof r !== 'object') continue;
          let relClone = {
            id: r.id || _uid(),
            sourceId: r.sourceId || null,
            sourceName: r.sourceName || '',
            targetId: r.targetId || null,
            targetName: r.targetName || '',
            type: r.type || 'Allied with',
            description: typeof r.description === 'string' ? r.description : ''
          };
          if (relClone.sourceId && charIdMap[relClone.sourceId]) {
            relClone.sourceId = charIdMap[relClone.sourceId];
          }
          if (relClone.targetId && charIdMap[relClone.targetId]) {
            relClone.targetId = charIdMap[relClone.targetId];
          }
          const k = `${relClone.sourceId || relClone.sourceName}->${relClone.targetId || relClone.targetName}`;
          if (!relKeys.has(k)) {
            if (relIds.has(relClone.id)) {
              relClone.id = _uid();
            }
            relIds.add(relClone.id);
            relKeys.add(k);
            existingRels.push(relClone);
          }
        }
        _saveRelationships(existingRels);
      }

      // Merge map regions
      const existingRegions = getAllMapRegions('all').filter(r => r && typeof r === 'object');
      const regionIds = new Set(existingRegions.map(r => r.id));
      if (Array.isArray(d.mapRegions)) {
        for (const reg of d.mapRegions) {
          if (!reg || typeof reg !== 'object') continue;
          let regClone = {
            ...reg,
            mapId: reg.mapId || 'default'
          };
          if (!regClone.id || regionIds.has(regClone.id)) {
            regClone.id = 'reg-' + _uid();
          }
          regionIds.add(regClone.id);
          existingRegions.push(regClone);
        }
        _saveMapRegions(existingRegions);
      }

      // Merge graph nodes & links
      const existingGNodes = getGraphNodes().filter(g => g && typeof g === 'object');
      const gnodeIds = new Set(existingGNodes.map(g => g.id));
      const gnodeMap = {};
      if (Array.isArray(d.graphNodes)) {
        for (const gn of d.graphNodes) {
          if (!gn || typeof gn !== 'object') continue;
          let gnClone = { ...gn };
          if (gnClone.id && gnodeIds.has(gnClone.id)) {
            const newGId = 'gnode-' + _uid();
            gnodeMap[gnClone.id] = newGId;
            gnClone.id = newGId;
          }
          if (!gnClone.id) gnClone.id = 'gnode-' + _uid();
          gnodeIds.add(gnClone.id);
          existingGNodes.push(gnClone);
        }
        _saveGraphNodes(existingGNodes);
      }

      const existingGLinks = getGraphLinks().filter(l => l && typeof l === 'object');
      const glinkIds = new Set(existingGLinks.map(l => l.id));
      if (Array.isArray(d.graphLinks)) {
        for (const gl of d.graphLinks) {
          if (!gl || typeof gl !== 'object') continue;
          let glClone = { ...gl };
          const s = glClone.source || glClone.sourceId || '';
          const t = glClone.target || glClone.targetId || '';
          const newS = (s && gnodeMap[s]) ? gnodeMap[s] : s;
          const newT = (t && gnodeMap[t]) ? gnodeMap[t] : t;
          glClone.source = newS;
          glClone.target = newT;
          glClone.sourceId = newS;
          glClone.targetId = newT;
          if (!glClone.id || glinkIds.has(glClone.id)) glClone.id = 'glink-' + _uid();
          glinkIds.add(glClone.id);
          existingGLinks.push(glClone);
        }
        _saveGraphLinks(existingGLinks);
      }

      // Merge custom sections
      const existingSections = getAllSections().filter(s => s && typeof s === 'object');
      const secNames = new Set(existingSections.map(s => (s.name || '').trim().toLowerCase()));
      if (Array.isArray(d.sections)) {
        for (const sec of d.sections) {
          if (!sec || typeof sec !== 'object') continue;
          const sName = (sec.name || '').trim().toLowerCase();
          if (!secNames.has(sName)) {
            existingSections.push({
              id: sec.id || ('sec-' + _uid()),
              name: sec.name || 'Section',
              description: sec.description || '',
              order: sec.order || 0
            });
            secNames.add(sName);
          }
        }
        _saveSections(existingSections);
      }

      return {
        success: true,
        mode: 'merge',
        addedNotes,
        summary: parsed
      };
    }
  }

  function exportJSON() {
    const data = {
      version: 2,
      appName: 'Lord Spey',
      exportedAt: new Date().toISOString(),
      notes: getAllNotes(),
      mapPins: getAllMapPins(),
      timelineEvents: getTimelineEvents(),
      characters: getCharacters(),
      relationships: getRelationships()
    };
    const jsonStr = JSON.stringify(data, null, 2);
    if (typeof document !== 'undefined' && typeof Blob !== 'undefined' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `lordspey-vault-${_datestamp()}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    }
    return jsonStr;
  }

  function exportMarkdown(noteId) {
    const note = getNote(noteId);
    if (!note) return;
    const content = `---
title: ${note.title || 'Untitled'}
category: ${note.category}
tags: [${note.tags || ''}]
created: ${new Date(note.createdAt).toISOString()}
updated: ${new Date(note.updatedAt).toISOString()}
---

${note.body || ''}`;

    if (typeof document !== 'undefined' && typeof Blob !== 'undefined' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const safeTitle = (note.title || 'note').replace(/[^a-zA-Z0-9_-]/g, '_').toLowerCase();
      a.href = url;
      a.download = `${safeTitle}.md`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    }
    return content;
  }

  function importJSON(file) {
    if (typeof file === 'string' || (file && typeof file === 'object' && typeof file.slice !== 'function' && !file.name)) {
      try {
        const parsed = parseSpeyPackage(file);
        const res = importSpeyPackage(parsed.raw, 'merge', false);
        const p = Promise.resolve({ success: true, added: res.addedNotes !== undefined ? res.addedNotes : res.notesCount });
        p.success = true;
        p.added = res.addedNotes !== undefined ? res.addedNotes : res.notesCount;
        return p;
      } catch (err) {
        const p = Promise.reject(err);
        p.success = false;
        return p;
      }
    }
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = parseSpeyPackage(reader.result);
          const res = importSpeyPackage(parsed.raw, 'merge', false);
          resolve(res.addedNotes !== undefined ? res.addedNotes : res.notesCount);
        } catch (err) {
          reject(err);
        }
      };
      reader.onerror = () => reject(reader.error);
      reader.readAsText(file);
    });
  }

  // ── Helpers ──

  function _uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function _datestamp() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  }

  return {
    getAllNotes,
    getNote,
    findNoteByTitle,
    createNote,
    saveNote,
    updateNote,
    deleteNote,
    clearAllNotes,
    clearVault: clearAllNotes,
    loadStarterVault,
    searchNotes,
    getNotesByCategory,
    getBacklinks,
    getSettings,
    saveSetting,
    getProjectTitle,
    getWorkspaceStats,
    exportJSON,
    exportMarkdown,
    importJSON,
    // .spey Package Architecture & Backup
    exportSpeyPackage,
    exportSpey: exportSpeyPackage,
    validateSpeyPackage,
    parseSpeyPackage,
    importSpeyPackage,
    importSpey: importSpeyPackage,
    createBackup,
    createVaultBackup: createBackup,
    getVaultBackup,
    restoreVaultBackup,
    hasUserContent,
    hasExistingWork: hasUserContent,
    isVaultEmpty: () => !hasUserContent(),
    isPristineStarterVault,
    getStarterVaultPackage,
    // Map Pins
    getAllMapPins,
    getMapPins: getAllMapPins,
    getMapPin,
    saveMapPin,
    deleteMapPin,
    getCustomMapImage,
    saveCustomMapImage,
    clearCustomMapImage,
    // Timeline
    getTimelineEvents,
    saveTimelineEvent,
    deleteTimelineEvent,
    getAllTimelineEvents,
    scanNotesForEvents,
    // Character Codex & Relationships
    getCharacters,
    saveCharacter,
    deleteCharacter,
    getRelationships,
    saveRelationship,
    deleteRelationship,
    getAllCharacters,
    getAllRelationships,
    scanNotesForCharacters,
    scanNotesForRelationships: (notes) => scanNotesForCharacters(notes).relationships,
    // Map Canvas Shapes & Territory Regions
    getMapShape,
    saveMapShape,
    getAllMapRegions,
    getMapRegions: getAllMapRegions,
    saveMapRegion,
    deleteMapRegion,
    // Map Studio: Custom Dimensions, Sizing, Drawing & Persistence
    getDimensionsForShape,
    getAspectRatioForShape,
    getMap,
    saveMap,
    clearMapDrawing,
    // Lord Spey Universe Atlas: Multi-Tier Celestial Cartography & Registry
    getMapRegistry,
    getAllMaps: getMapRegistry,
    getActiveMapId,
    setActiveMapId,
    getMapById,
    saveMapToRegistry,
    deleteMapFromRegistry,
    getMapBreadcrumbs,
    createChildMap,
    generateUniverseStarchartTemplate,
    getAllMapsData,
    // Galaxy Graph: Manual Nodes & Custom Connections
    getGraphNodes,
    saveGraphNode,
    deleteGraphNode,
    getGraphLinks,
    saveGraphLink,
    deleteGraphLink,
    // Multi-Section Folders
    getAllSections,
    getSections: getAllSections,
    saveSection,
    deleteSection,
    // Themes & Visual Customization
    getBaseTheme,
    setBaseTheme,
    getCustomAccentColor,
    setCustomAccentColor,
    getAnimatedTheme,
    setAnimatedTheme,
  };
})();
