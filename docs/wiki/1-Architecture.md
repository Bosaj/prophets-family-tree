# Architecture & System Design

This document details the system design, components, and communication topology of **Shajara** (`@Bosaj/prophets-family-tree`).

```mermaid
flowchart TD
    subgraph UI ["User Interface Layer (React 19 + Tailwind CSS 4)"]
        Tree["Interactive Tree Canvas, Pre-Adam Island & Drawer"]
        Timeline["Dual Timeline (Hijri & BCE/CE)"]
        Map["Topography 3D Map & Prophetic Routes (Leaflet)"]
        Nature["Prophetic Nature Catalog & Celestial Sun/Moon Stage"]
        Person["Prophet & Kinship Profile View"]
        Reader["Live Qur'an Modal Reader & Audio"]
    end

    subgraph Core ["Graph Engine & Layout Engine (src/lib/)"]
        Layout["buildLayout() & Zero-Collision Node Placement"]
        Kinship["relativesOf() & lineage() Resolution"]
        Router["Base-Path Aware Router (GitHub Pages / Subdomain)"]
        Solar["calculateSolarPosition() & Atmospheric Sun/Moon"]
    end

    subgraph Data ["Data Models & Sources (src/data/)"]
        People["25 Prophets & Extended Kinship (39+ Nodes)"]
        PreAdam["Pre-Adamic Realm & Iblis (Jinn, Hinn, Binn, Nasnas)"]
        NatureData["29 Quranic & Sunnah Organisms with Healing Benefits"]
        Links["Parent, Child, Sibling, Spouse Graph Edges"]
        Sources["Quranic & Hadith Citations"]
    end

    subgraph External ["External Services"]
        QuranAPI["Al Quran Cloud API (Uthmani + Audio)"]
        SunnahCom["Sunnah.com Hadith Repository"]
        OSM["OpenStreetMap & CartoDB Dark Matter Tiles"]
    end

    Tree --> Layout
    Timeline --> People
    Map --> OSM
    Nature --> NatureData
    Nature --> Solar
    Person --> Kinship
    Reader --> QuranAPI
    Sources --> SunnahCom
    Layout --> Links
    Kinship --> Links
    Links --> People
```

---

## 🧩 Architectural Components

### 1. Interactive Family Tree Canvas (`src/components/Tree.tsx`)
- High-performance SVG-based genealogical tree renderer with custom drag/zoom viewport handling.
- **Dynamic Node Glowing & Kinship Aura:** Nodes are color-coded and animated based on their kind:
  - Gold celestial glow (`orb-gold`) for the 25 Prophets.
  - Rose aurora (`orb-spouse`) for holy wives and mothers of believers.
  - Emerald glow (`orb-child`) for children and direct descendants.
  - Amber glow (`orb-family`) for patriarchs, ancestors, and siblings.
- **Autonomous Pre-Adamic Realm Island:** Detached celestial realm floating above Adam representing earlier creations (Jinn, Iblis, Hinn, Binn, Nasnas) with a cosmic divide and smokeless fire aura, without any genealogical connection to Adam.
- **Collapsible Interactive Legend:** Floating pill toggle positioned safely above the bottom epoch ruler, offering bidirectional edge glowing for direct lineage, marriage, and lateral relationships.
- **Bottom Time-Space Epoch Ruler:** Centered, scrollable timeline bar mapping to the 8 historical epochs with precise multi-lingual dates and zero collision.

### 2. Genealogical Layout Algorithm (`src/lib/layout.ts`)
- Deterministic 2D coordinate placement algorithm ensuring:
  - Zero overlapping nodes across 16 filter permutations (Prophets, Spouses, Children, Extended family).
  - Wives positioned along vertical marriage generation lines.
  - Bidirectional RTL/LTR wide-screen orientation and vertical mobile layout.

### 3. Prophetic Nature & Celestial Theater (`src/components/NatureView.tsx`)
- Comprehensive dataset of 29 animals, plants, and foods cited in the Qur'an and Sunnah.
- Dual-layer framing ensuring full uncropped visual display on hover (blurred backdrop + object-contain foreground).
- Celestial atmospheric simulator tracking real solar altitude and lunar phases, rendered over sculpted desert dunes and drifting clouds.

### 4. Historical Topography & Prophetic Routes (`src/components/TopographyMap.tsx`)
- Leaflet-based interactive mapping of historical prophetic routes with station waypoints, archaeological references, and elevation visualization.

### 5. Client Routing & GitHub Pages Support (`src/lib/router.ts`)
- Lightweight sync external store router equipped with `withBase()` and `stripBase()` to support seamless subpath deployments (`https://bosaj.github.io/prophets-family-tree/`) and root domains alike, backed by automated `404.html` SPA routing.

### 6. Data, checks and delivery
| Path | Role |
|---|---|
| `src/data/people.ts`, `links.ts` | Prophets, family and relationship edges, every fact with a source level |
| `src/data/preAdam.ts`, `nature.ts`, `stature.ts`, `sahaba.ts`, `salihin.ts`, `scriptures.ts`, `science.ts` | Topic datasets, each fact with a source level |
| `src/data/photoCredits.json` | Commons author and licence for every nature photo |
| `scripts/verify-sources.mjs`, `scripts/audit-content.mjs`, `scripts/verify-duas.mjs` | Source checks that run in CI (see [[Accuracy & sources|5-Accuracy-and-Sources]]) |
| `scripts/layout-audit.mjs` | Phone layout and translation check of every page in the four languages (Playwright), CI job `layout` |
| `scripts/trace-photo-credits.mjs` | Matches each photo to its Commons file and writes the credits |

| `src/data/people/*.ts`, `people/loader.ts`, `peopleCore.ts` | People split by era: a light core for the tree and lists, full records loaded per page |
| `src/data/salat.ts`, `salatMore.ts`, `fasting.ts`, `hijri.ts`, `arabicMonths.ts`, `monthDeeds.ts`, `hijriYears.ts`, `fastingWisdom.ts`, `appsIndex.ts`, `apps.ts`, `awqat.ts`, `duas.ts`, `hisn.ts`, `duaAdab.ts`, `hour.ts`, `islam.ts`, `hadithScience.ts`, `quranWriting.ts` | Worship and calendar pages; their Arabic quotes are checked by `verify:duas` |
| `src/lib/hijri.ts`, `fastDays.ts`, `place.tsx`, `prayerTimes.ts` | Hijri engine (Umm al-Qura, Morocco from `MOROCCO_STARTS`, Diyanet), fasting days and `.ics`, the reader’s place and time, prayer times (adhan) |
| `src/data/es/*.es.ts`, `src/data/es/long/*.json` | Spanish names per page, and the long Spanish texts keyed by `textKey(english)`, loaded only for Spanish readers |
| `src/components/UpdatePrompt.tsx` | Registers the service worker, checks for new versions, reloads into them, offline notice |

**Performance.** Every page is a lazy-loaded chunk; a static splash in `index.html` paints at once and is removed after the first page renders, and the footer waits inside the same `Suspense`, so nothing shifts (CLS 0). The service worker (vite-plugin-pwa, `autoUpdate` with `skipWaiting` and `clientsClaim`) precaches the app, so it works offline; images are cached at runtime. See [[Languages, offline and updates|7-Languages-Offline-Updates]].

**Fonts.** Reem Kufi, Amiri and Sora for the interface. Readers can choose another typeface for Arabic: `src/lib/arabicFont.ts` keeps the choice and sets `--font-arabic`, `--font-arabic-read` and `--font-arabic-mushaf` on `<html>` (the script in `index.html` sets the same before the first paint), and `src/arabic-fonts.css`, written by `scripts/fetch-fonts.mjs`, holds the `@font-face` rules. Every typeface is named `ar-<id>`, the reader's own files included (`src/lib/myFonts.ts`). Never name an Arabic typeface in a component: use `--font-naskh` and the like, or `arabicStack()` for a canvas. The 55 files of `public/fonts/ar/` are all under the SIL Open Font License (`LICENSES.txt`). Nasta‘liq needs taller lines: `html[data-ar-tall]` raises the line heights of Tailwind. The author's Arabic name in the footer uses Bouazzi Maghribi (Mohamed Gallah), subset to the letters of the name, unless the reader chose another typeface for it on `/fonts` (`src/lib/nameFont.ts`).

