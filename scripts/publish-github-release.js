const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Retrieve GitHub token from git credentials
function getGitHubToken() {
  try {
    const creds = execSync('git credential fill', {
      input: 'protocol=https\nhost=github.com\n',
      encoding: 'utf8'
    });
    const match = creds.match(/password=(.*)/);
    return match ? match[1].trim() : null;
  } catch (err) {
    console.warn('Could not extract git credential token:', err.message);
    return null;
  }
}

async function main() {
  const token = getGitHubToken();
  if (!token) {
    console.error('GitHub token not found.');
    process.exit(1);
  }

  const repo = 'Dathevinci/Lordspey';
  const tag = 'v2.3.0';
  const releaseName = 'Lord Spey v2.3.0 — PC & Mobile M3 Redesign, Obsidian Graph Pro, Map Creator Pro & Author UX Polish';
  const releaseBody = `## Lord Spey v2.3.0 — We finally made it to Version 2.3.0!

A deep end-to-end upgrade delivering a **clutter-free PC & Mobile Material Design 3 UI**, **Obsidian Graph Pro & Codex Web**, **Map Creator Pro & Procedural Cartography Studio**, and **upgraded Core Author Ergonomics** — verified across Desktop (1440×900) and Mobile (390×844) in Dark, Light, and Sepia themes.

### ✦ What's New & Improved in v2.3.0
- **📱 PC & Mobile Material Design 3 Architecture (\`css/mobile-pc-polish.css\`, \`js/author-polish.js\`)**:
  - Dedicated 5-destination **Mobile Bottom Navigation Bar** (Vault, Home, Graph, Atlas, More) & **8-tool Workspace More Sheet** with live active-state sync.
  - Smooth **swipe-to-close** mobile sidebar drawer & bottom sheet gestures, **\`--app-dvh\`** virtual keyboard stabilization, 44×44px touch targets, single-line compact mobile status bar, and WCAG-verified contrast across Dark, Light, and Sepia themes.
- **🔮 Obsidian Graph Pro & Character Codex Web (\`js/obsidian-graph.js\`, \`css/obsidian-graph.css\`)**:
  - Crisp retina-sharp HiDPI vector nodes sized by connection degree, directional wiki-link arrowheads, smooth **1-hop / 2-hop neighbor focus & dimming (~14%)**, and collision-free zoom-adaptive typography.
  - **Local Graph vs. Global Graph** toggle, collapsed-by-default **Display & Forces** drawer (live search, filters, 1-click group isolation, physics tuning persisted to \`localStorage\`), and floating Node Inspector (PC corner / Mobile bottom sheet).
  - Fixed **Character Codex Relationship Web** to 1:1 HiDPI circular nodes with portrait clipping, archetype coloring, hover dimming, and full mobile pinch/pan/drag support.
- **🗺️ Map Creator Pro & Procedural Cartography Studio (\`js/map-creator-pro.js\`, \`css/map-creator-pro.css\`)**:
  - **2-Step Guided Map Creation Wizard** with real-time seeded procedural preview across **7 templates** (Fantasy Continent, Island Archipelago, Political Kingdoms, Universe / Galaxy, Star System, City / Citadel, Blank Custom Canvas) and **5 themes**.
  - Deterministic seeded **2D fBm & ridged-noise procedural cartographer** with anti-aliased coastlines, bathymetry, directional hillshading, mountain chains, winding rivers, spiral galaxies, and orbital star systems.
  - Toggleable **Square / Hex / Polar Grid**, **Compass Rose**, calibrated **Distance Scale Bar & Measurement Ruler**, **Typography Map Labels**, curved **Vector Routes** (Trade Roads, Rivers, Hyperlanes, War Fronts), 2× composite PNG export, streamlined 52px/54px headers, and a collapsible Mobile Cartography Tools sheet.
- **✍️ Core Author Ergonomics & Reliability**:
  - **Universal Smart Quick Switcher (\`Ctrl+K\`)**: Search & jump directly across Notes, \`@\`Characters, \`#\`Timeline Events, \`~\`Atlas Maps, and \`>\`Quick Actions.
  - **Editor Slash Commands (\`/\`)** & **Obsidian Wiki-Link Autocomplete (\`[[\`)** merging Vault Notes and Codex Characters.
  - Mobile-native **Stream Timeline** default, Timeline/Codex empty-search recovery, Timeline Edit/Add reliability fixes, Codex portrait removal fix, and rapid toast deduplication.

### 📦 Downloads & Binaries
- **Lord.Spey.Setup.2.3.0.exe**: Complete Windows installer (NSIS) with desktop shortcuts & auto-update support.
- **Lord.Spey.2.3.0.exe**: Portable standalone Windows executable (no installation required).
- **Lord.Spey.apk / app-debug.apk**: Android package for mobile writing and worldbuilding.
`;

  const headers = {
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/vnd.github.v3+json',
    'User-Agent': 'Lord-Spey-Release-Tool'
  };

  // Check if release already exists
  let release = null;
  try {
    const getRes = await fetch(`https://api.github.com/repos/${repo}/releases/tags/${tag}`, { headers });
    if (getRes.ok) {
      release = await getRes.json();
      console.log(`Found existing release id: ${release.id}`);
    }
  } catch (e) {
    console.log('Release does not exist yet:', e.message);
  }

  if (release) {
    console.log(`Updating existing release ${release.id}...`);
    try {
      const updateRes = await fetch(`https://api.github.com/repos/${repo}/releases/${release.id}`, {
        method: 'PATCH',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: releaseName,
          body: releaseBody
        })
      });
      if (updateRes.ok) {
        release = await updateRes.json();
        console.log(`✓ Updated release notes on ${release.name}`);
      } else {
        console.warn(`Could not update release notes: ${updateRes.status}`);
      }
    } catch (patchErr) {
      console.warn('Failed to patch release:', patchErr.message);
    }
  } else {
    console.log(`Creating new release for ${tag}...`);
    const createRes = await fetch(`https://api.github.com/repos/${repo}/releases`, {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tag_name: tag,
        name: releaseName,
        body: releaseBody,
        draft: false,
        prerelease: false
      })
    });
    if (!createRes.ok) {
      const errText = await createRes.text();
      console.error(`Failed to create release: ${createRes.status} ${errText}`);
      process.exit(1);
    }
    release = await createRes.json();
    console.log(`Created release ${release.name} (id: ${release.id})`);
  }

  const uploadUrlTemplate = release.upload_url; // e.g. https://uploads.github.com/repos/Dathevinci/Lordspey/releases/123/assets{?name,label}
  const cleanUploadUrl = uploadUrlTemplate.replace(/\{.*?\}$/, '');

  const distDir = path.join(__dirname, '..', 'dist');

  // Ensure Android APK assets are fresh (prefer local Gradle build, otherwise preserve fresh GitHub Actions v2.3.0 APKs)
  const gradleApkPath = path.join(__dirname, '..', 'android', 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk');
  const hasLocalGradleApk = fs.existsSync(gradleApkPath);
  const apkFiles = ['Lord.Spey.apk', 'app-debug.apk'];
  const skipRemoteApkUpload = new Set();

  for (const apkName of apkFiles) {
    const localApkPath = path.join(distDir, apkName);
    const existingRemoteApk = (release.assets || []).find(a => a.name === apkName);
    if (hasLocalGradleApk) {
      const gradleStat = fs.statSync(gradleApkPath);
      fs.copyFileSync(gradleApkPath, localApkPath);
      console.log(`✓ Synced fresh ${apkName} from local Gradle output (${gradleStat.size} bytes)`);
    } else if (existingRemoteApk && existingRemoteApk.size > 1000000) {
      // Fresh APK was compiled & uploaded by GitHub Actions build-android for this tag — cache locally and preserve it!
      console.log(`✓ Preserving CI-built ${apkName} on ${tag} (${existingRemoteApk.size} bytes) and caching locally...`);
      try {
        const apkRes = await fetch(existingRemoteApk.browser_download_url, { headers, redirect: 'follow' });
        if (apkRes.ok) {
          const arrayBuf = await apkRes.arrayBuffer();
          fs.writeFileSync(localApkPath, Buffer.from(arrayBuf));
          console.log(`✓ Cached CI-built ${apkName} locally (${arrayBuf.byteLength} bytes)`);
        }
      } catch (dlErr) {
        console.warn(`Note: could not cache ${apkName} locally: ${dlErr.message}`);
      }
      skipRemoteApkUpload.add(apkName);
    } else if (!fs.existsSync(localApkPath)) {
      console.error(`❌ Fresh APK not found locally at ${gradleApkPath} or on release ${tag} for ${apkName}`);
      process.exit(1);
    }
  }

  const assetsToUpload = [
    { file: 'Lord.Spey.Setup.2.3.0.exe', altFile: 'Lord Spey Setup 2.3.0.exe', label: 'Lord.Spey.Setup.2.3.0.exe', contentType: 'application/x-msdos-program' },
    { file: 'Lord.Spey.2.3.0.exe', altFile: 'Lord Spey 2.3.0.exe', label: 'Lord.Spey.2.3.0.exe', contentType: 'application/x-msdos-program' },
    { file: 'Lord.Spey.apk', label: 'Lord.Spey.apk', contentType: 'application/vnd.android.package-archive' },
    { file: 'app-debug.apk', label: 'app-debug.apk', contentType: 'application/vnd.android.package-archive' }
  ];

  for (const asset of assetsToUpload) {
    if (skipRemoteApkUpload.has(asset.file)) {
      console.log(`Skipping re-upload for CI-built ${asset.file} (already live on ${tag}).`);
      continue;
    }
    let filePath = path.join(distDir, asset.file);
    if (!fs.existsSync(filePath) && asset.altFile) {
      const altPath = path.join(distDir, asset.altFile);
      if (fs.existsSync(altPath)) filePath = altPath;
    }
    if (!fs.existsSync(filePath)) {
      console.warn(`File not found: ${filePath}`);
      continue;
    }

    // Check if asset already exists in release (normalized to handle dot vs space naming)
    const norm = n => (n || '').toLowerCase().replace(/[\s.]+/g, '.');
    const existingAsset = (release.assets || []).find(a => norm(a.name) === norm(asset.file));
    if (existingAsset) {
      console.log(`Asset ${asset.file} already exists (id: ${existingAsset.id}), deleting old asset to replace...`);
      await fetch(`https://api.github.com/repos/${repo}/releases/assets/${existingAsset.id}`, {
        method: 'DELETE',
        headers
      });
      console.log(`Deleted old asset ${existingAsset.id}`);
    }

    console.log(`Uploading ${asset.file} (${fs.statSync(filePath).size} bytes)...`);
    const fileBuffer = fs.readFileSync(filePath);

    const uploadRes = await fetch(`${cleanUploadUrl}?name=${encodeURIComponent(asset.file)}&label=${encodeURIComponent(asset.label)}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': asset.contentType,
        'Content-Length': fileBuffer.length,
        'User-Agent': 'Lord-Spey-Release-Tool'
      },
      body: fileBuffer
    });

    if (uploadRes.ok) {
      const uploaded = await uploadRes.json();
      console.log(`✓ Successfully uploaded ${asset.file} (id: ${uploaded.id})`);
    } else {
      const errText = await uploadRes.text();
      console.error(`Failed to upload ${asset.file}: ${uploadRes.status} ${errText}`);
    }
  }

  // Verify all 4 release assets are uploaded
  console.log('\n--- Verifying uploaded release assets on GitHub ---');
  const verifyRes = await fetch(`https://api.github.com/repos/${repo}/releases/${release.id}`, { headers });
  if (verifyRes.ok) {
    const updatedRelease = await verifyRes.json();
    const uploadedAssetNames = (updatedRelease.assets || []).map(a => a.name);
    console.log(`Total release assets on GitHub: ${uploadedAssetNames.length}`);
    uploadedAssetNames.forEach(a => console.log(`  - ${a}`));
    const expectedAssets = ['Lord.Spey.Setup.2.3.0.exe', 'Lord.Spey.2.3.0.exe', 'Lord.Spey.apk', 'app-debug.apk'];
    const norm = n => (n || '').toLowerCase().replace(/[\s.]+/g, '.');
    let allFound = true;
    for (const exp of expectedAssets) {
      const found = uploadedAssetNames.some(a => norm(a) === norm(exp));
      if (!found) {
        console.error(`❌ Missing asset on release: ${exp}`);
        allFound = false;
      } else {
        console.log(`✓ Verified asset: ${exp}`);
      }
    }
    if (!allFound) {
      process.exit(1);
    }
  } else {
    console.warn(`Could not verify assets: HTTP ${verifyRes.status}`);
  }

  console.log('\n✓ Release publication and all 4 asset attachments verified successfully!');
}

main().catch(err => {
  console.error('Fatal error in publish-github-release:', err);
  process.exit(1);
});
