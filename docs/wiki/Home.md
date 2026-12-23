# Welcome to Shajara (شجرة الأنبياء) · Interactive Prophets Family Tree Wiki

Welcome to the official documentation for **Shajara** (`@Bosaj/prophets-family-tree`), an open-source, interactive genealogical, geographic, and natural history visualization of the 25 Prophets named in the Holy Qur'an, their sacred lineages, migrations, and cosmic environments.

**Live Deployment (GitHub Pages):** [https://bosaj.github.io/prophets-family-tree/](https://bosaj.github.io/prophets-family-tree/)  
**Mirror (Vercel):** [https://shajara-prophets.vercel.app](https://shajara-prophets.vercel.app)  
**Current version:** v2.27.0 · [Releases](https://github.com/Bosaj/prophets-family-tree/releases) · [Changelog](https://github.com/Bosaj/prophets-family-tree/blob/main/CHANGELOG.md)

---

## 🌟 Key Features

1. **Complete Quranic Lineage & Kinship (`/tree`):**
   - 25 Prophets named in the Qur'an from Adam (peace be upon him) to Muhammad ﷺ.
   - Extended family graph: Spouses (Ummahat al-Mu'minin, Sarah, Hajar, Safura, Hawwa), children (Qabil, Habil, Shith, Sam, Ham, Yafith, Yam, Ismail, Ishaq, Yaqub, Yusuf, Binyamin, Fatimah, etc.), siblings, and ancestors.
   - Interactive family filters allowing viewers to isolate Prophets, reveal Spouses, display all Children, or explore the entire extended family network.
   - Interactive Relational Legend & Highlighting: Bidirectional highlighting between canvas edges and the interactive legend (parent, descendant, marriage, sibling, cousin, guardian).

2. **Pre-Adamic Realm & Iblis:**
   - Autonomous floating celestial realm positioned above Adam documenting earlier earthly creations (Jinn, Iblis / Satan, Hinn, Binn, Nasnas) cited in classical Islamic scholarship (Ibn Kathir, Al-Hasan al-Basri) and the Qur'an (18:50, 38:76, 2:34).
   - Strictly decoupled from Adam's lineage, reflecting orthodox Islamic theology that Adam was created directly from clay without ancestors.

3. **Topography Map & Prophetic Routes (`/map`):**
   - Interactive 3D Leaflet historical topography maps tracing migration routes, sanctuaries, and waypoints across the Hijaz, Levant, Egypt, and Mesopotamia with elevation layers.

4. **Prophetic Nature, Flora & Fauna (`/nature`):**
   - Showcase of 29 animals, plants, and foods cited in the Qur'an and Sunnah (hoopoe, whale, camel, bee, ant, olive, fig, date palm, pomegranate, black seed, talbinah, etc.) with detailed nutritional/healing benefits, zoological classifications, and scriptural occurrences.
   - Celestial Sun, Moon, Dunes & Cloud Theater: Real-time dynamic solar altitude calculations, astronomical moon tracking with craters, drifting atmospheric clouds, and wind-carved desert dunes.

5. **Dual Synchronized Timeline (`/timeline`):**
   - **Hijri (BH / AH):** Calculated prophetic chronology anchored in classical Islamic historiography.
   - **Historical (BCE / CE):** Historians' comparative chronological estimates.
   - **Qur'anic Anchors:** Strict scriptural anchor verses (e.g., 7:69, 7:74, 40:34, 2:246, 5:46, 33:40) that fix sequence and contemporaries.

6. **Authenticity & Source-Level Integrity:**
   - Strict 4-tier evidentiary classification:
     - 🟢 **Qur'an:** Explicit scriptural text with live Uthmani script loading from the Al Quran Cloud API and Mishary Alafasy audio recitation.
     - 🔵 **Hadith:** Verified authentic narrations linked to Sunnah.com.
     - 🟡 **Tradition (Sira / Qisas):** Classical scholarly historiography (Ibn Kathir, Al-Tabari).
     - 🟣 **Disputed / Historians:** Comparative chronology and external estimates clearly noted.
   - Zero human depictions of any prophet: Respecting Islamic theology, representations strictly use celestial geometry, calligraphy, and atmospheric landscape scenes.

7. **Sahaba, Khulafa' & living lineages (`/sahaba`):** succession tree and timeline from the Prophet ﷺ and Ahl al-Bayt through the Rightly Guided Caliphs and the historic caliphates to today's Sharifi dynasties, plus biographies of the hadith masters and companions of the sira (Ka‘b ibn Malik, ‘Abdullah ibn Rawaha, Anas ibn al-Nadr, Haram ibn Milhan), 45 figures in all.
   - **The Prophet’s ﷺ life, event by event:** 23 dated events on his page (`/p/muhammad`), from his birth to his death, each with its Qur’an or hadith source.

8. **The Qur'an, the Sunnah and modern science (`/science`):** verses and hadith placed next to peer-reviewed research, each paper with a checked DOI. Presented as interpretation, not proof.

9. **Stature, stories, scriptures and sources (`/stature`, `/stories`, `/scriptures`, `/sources`):** heights the texts give (illustrative ones marked and drawn as pillars), the stories of the Qur'an and the righteous, the revealed books, and every reference with the photo credits.

10. **Peoples and nations (`/peoples`, `/map?people=all`):** the 20 peoples the Qur’an and the authentic hadith speak of, with their place, worship, deeds and end, each statement with its level and source. Data: `src/data/nations.ts`.
    - **Peoples of today and Islam (`/peoples/today`, `/map?spread=all`):** 21 peoples, what they believed before, how Islam reached them, who kept another faith and what remains, with their origin, language and culture, each statement with a link to its source. The Christians and the ‘Ajam have cards of their own, as names that cover many peoples. Data: `src/data/peoplesToday.ts`, `src/data/peoplesRoots.ts`.
    - **Where the prophets came from (`/peoples/prophets`):** the people, lineage and land of the twenty-five prophets, also shown on their own pages and linked from the tree. Data: `src/data/prophetOrigins.ts`.
    - **Civilisations of the world (`/peoples/world`, `/map?world=all`):** twenty civilisations in six regions, with their roots, history, culture and meeting with Muslims, each statement with a link to its source, and the verses that say how a Muslim looks at other peoples. Data: `src/data/worldCore.ts` (names and map points), `src/data/worldCivs.ts` (texts and sources).

11. **Worship and the calendar (`/salat`, `/times`, `/duas`, `/hijri`, `/islam`, `/hour`):**
   - **The prayer:** what it is, its conditions, the ablution, how to pray step by step with posture figures, the rak‘ahs of the five prayers, the Sunnah prayers and the remembrance after it. Maliki notes where the schools differ.
   - **Prayer times** for your place (Morocco follows the Ministry of Habous method) and the parts of the day with their guidance.
   - **Supplications (`/duas`):** how to make du‘a and when it is answered; what to say at each moment of the day, by occasion; 24 du‘as from the Qur’an loaded from the Mushaf; forgiveness, comprehensive du‘as, refuge, steadfastness, well-being. The Prophet’s du‘as through his life are on `/islam#life`.
   - **The Hijri calendar:** today’s date by country (Morocco from the Ministry’s announcements, Saudi Arabia by Umm al-Qura, Turkey by Diyanet), the twelve months with their good deeds and their events, the Hijri years (`/hijri/years`), the two Eids, al-Kahf 300/309, and **fasting reminders** with a calendar file (alarm the evening before).
   - **Free apps (`/apps`):** 3ibada and Tarawih Display, two other free works of the author.
   - **Fasting (`/fasting`):** its wisdom, the white days, the moon and the human body, and the days of fasting.
   - **What is Islam?**, **how the Qur’an was written and preserved** (`/quran`: a verse in the four stages of the script, who added the dots and the vowels, the road from the first revelation to the printed Mushaf, the chains of Hafs and Warsh, the oldest manuscripts), **how the hadith were preserved** (`/hadith`: the chain, one hadith followed as a tree from the Prophet ﷺ to today, the history of the collection up to the printed books and today, the five tests, why forgery was hard, common objections) and **the beginning and the end** (creation, the signs of the Hour with a checklist, the end).
   - Every Arabic hadith is copied from its source and checked in CI (284 texts, with the sentences quoted from classical books). Qur’an and hadith quotes inside texts use the Amiri Quran and Amiri fonts.
   See [[Worship pages|6-Worship-Pages]].

12. **Four languages, offline, always up to date:**
   - Arabic, English, French and Spanish across the interface and the data (about 2,300 long Spanish texts load only for Spanish readers).
   - **Arabic fonts (`/fonts`):** 56 open typefaces with their origin and designer, and the reader’s own font files. Data: `src/data/arabicFonts.ts`.
   - Works offline after the first visit; a new version replaces the old one by itself.
   - Every pull request opens all 88 pages on a phone in the four languages and fails on overlap, text off screen or cut, and text left untranslated.
   See [[Languages, offline and updates|7-Languages-Offline-Updates]].

---

## 📚 Documentation Navigation

* **[Architecture & System Design](1-Architecture)** — Component structure, layout graph algorithm, API integration, and rendering pipeline.
* **[Roadmap & Milestones](2-Roadmap)** — Evolution from initial dataset to full interactive genealogical engine and future phases.
* **[Kinship & Household Model](3-Kinship-and-Lineage)** — Deep dive into the family graph, spouses, children, siblings, and theological rules.
* **[Dual Timeline & Chronology](4-Dual-Timeline)** — Mathematical alignment of Hijri and BCE/CE timelines and Qur'anic chronological anchors.
* **[Accuracy & Sources](5-Accuracy-and-Sources)** — Source levels, the rules, and the automated audits that run in CI.
* **[Worship pages](6-Worship-Pages)** — Prayer, times, supplications, the Hijri calendar, Islam and the hadith, the Hour.
* **[Languages, offline & updates](7-Languages-Offline-Updates)** — Four languages, fonts, the phone check, offline use and updates.
* **[Worship pages](6-Worship-Pages)** — The prayer, prayer times, the Hijri calendar, fasting reminders and the monthly Moroccan upkeep.
* **[Languages, offline & updates](7-Languages-Offline-Updates)** — Four languages, the Spanish long texts, the service worker and how readers get new versions.
* **[Developer Setup & Contribution](Developer-Setup)** — Local environment setup, test execution, automated source verifications, and CI/CD pipelines.

---

## 🛡️ Governance & Principles

- **Deterministic Verification:** Every Qur'an and Hadith reference, typed verse and research DOI is checked in CI (`scripts/verify-sources.mjs`, `scripts/audit-content.mjs`).
- **Semantic Versioning:** fixes are PATCH, new pages or datasets MINOR, breaking changes MAJOR; tags, milestones and releases share the `vX.Y.Z` name.
- **Scholarship First:** Content changes must cite authoritative sources. No unverified folkloric claims are merged into canonical profiles.
- **Open Collaboration:** Maintained with excellence by [Oussama EL HADJI](https://www.linkedin.com/in/oussama-elhadji/) ([@Bosaj](https://github.com/Bosaj)).
