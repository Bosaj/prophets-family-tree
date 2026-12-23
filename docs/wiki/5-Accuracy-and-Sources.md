# Accuracy & sources

Accuracy is the product. Every fact, relationship and quotation carries a **source level**, and two automated checks run in CI on every push.

## Source levels
| Level | Meaning |
|---|---|
| 🟢 **Qur'an** | Stated in the Qur'an; the reference cites surah:verse |
| 🔵 **Hadith** | An authentic narration, cited by collection and number |
| 🟡 **Tradition** | Classical historians and exegetes (Ibn Kathir, al-Tabari…) |
| 🟣 **Disputed** | Scholarly disagreement, weak chains or uncertain chronology |

## Rules
1. A source level is never upgraded. Weak reports are shown with their real grade (for example "city of knowledge", carrying the Khaybar gate).
2. The Qur'an brackets ﴿ ﴾ are reserved for text of the Mushaf. Hadith wording uses « ».
3. Verses in the Qur'an sheet stream live from the Al Quran Cloud API; any verse typed in the data must match the Mushaf letter for letter. The English, French and Spanish translations come from QuranEnc.com and are shown unchanged, with the translator, the version number (read live) and the translator's footnotes, as QuranEnc's terms ask; Al Quran Cloud's translations are used only when QuranEnc cannot be reached. For offline reading each verse is cached at its version, and cached verses of older versions are deleted when QuranEnc releases a new one (the conditions IslamHouse confirmed on 11 December 2026).
4. No images or figures of the Prophets. Heights the texts do not give are marked *illustrative* and drawn as pillars.
5. Linking a verse to a scientific discovery is presented as an interpretation, with the paper's DOI, never as proof.
6. Every photo is credited: Wikimedia Commons author and licence, or "generated for Shajara".
7. Arabic hadith texts are never typed: they are copied from the hadith API with an anchor-based extractor and checked word by word in CI. Collections other than al-Bukhari and Muslim show their grade (for example “Hasan sahih (al-Albani)”).
8. A weak report is never called sahih. Example: the long hadith of Abu Dharr in Ibn Hibban (#361) about the 104 books and the scrolls of Ibrahim, Idris and Shith is marked very weak, with the reason (Ibrahim ibn Hisham al-Ghassani in its chain).
9. Names and details that come only from later reports are attributed to them (the name Ridwan, Musa’s father-in-law as Shu‘ayb, the cave spider, Nuh’s son Yam).
10. Health claims say what the hadith says and what studies show, never “proven” or “cures”; scientific links are “a reading of modern authors” and may be disputed.
11. Where the four schools differ on how to pray or fast, the page gives the Maliki practice followed in Morocco and says the others are valid.
12. A hadith chip carries a **HadeethEnc.com** link (IslamHouse's translated and explained hadith) only when HadeethEnc lists that book and number in its reference **and** the Arabic wording of the cited hadith holds at least half of HadeethEnc's wording (word pairs). `npm run map:hadeethenc` rebuilds `src/data/hadeethenc.ts`; pairs left out are listed for review. The link opens in the reader's language, else in English (marked EN); entries HadeethEnc has only in Arabic are linked for Arabic readers only.

13. Chains of narrators shown on the hadith page were read in the Arabic text of each book (for example the ten students of Yahya ibn Sa‘id in al-Bukhari, Muslim 1907 and the Sunan). Numbers the scholars themselves doubted are shown with that doubt (Ibn Hajar on the 250, 300 or 700 narrators).

14. The peoples page speaks of peoples and nations, never of races, and ranks none. A people whose place is unknown or disputed is not drawn on the map, and areas that are drawn are called approximate. A place known only from the commentators is marked tradition, even when the Qur’an names the people. What historians and archaeologists say is shown in its own block with a link, never as proof of a verse.

15. The page on the peoples of today is history, not revelation: every statement links to the page that says it, no number stands without its source, and what the Qur’an or the hadith says is shown apart with its level. No people is praised or blamed as a whole. Conquest, taxes, captivity and forced conversion are named when historians name them, whoever did them, and so are those who kept their religion. Each people has one dated point on the map, never an area. English-only sources are marked as such.

**Outside books and PDFs** (sira books, du‘a booklets) are used as checklists only: every text shown comes from the Qur’an or the hadith collection it cites, author-composed du‘as are not shown as the Prophet’s, and a book’s own prose is not copied.
16. On the Qur’an page, the first three stages of the script are an illustration: `src/lib/quranScript.ts` takes the verse of the Mushaf as it is loaded, removes or redraws its marks, and the page says so. They never carry the brackets ﴿ ﴾. The reports differ on who dotted the letters, so that card is marked disputed. The date of a parchment is not given as the date of the text, and manuscripts are never offered as a proof of faith.
17. The page on the origins of the prophets separates what the Qur’an and the hadith say from what genealogists report. Long chains of names are not given as certain: Ibn Kathir notes that some come from the People of the Book. A disputed lineage is marked disputed, an unknown land is called unknown, and the sentence of Ibn Kathir under a card is checked against its page. “Christians” and “‘Ajam” are names for many peoples, so they are not counted among the peoples and have no point on the map.
18. The page on the civilisations of the world is history: each text names the pages that say it, and no date or number stands without one. Ancestry is told by language, place and published DNA studies, and called debated when it is. The order is by region, never by rank. No prophet is named for a people without a text of the Qur’an or an authentic hadith that names him, and Ilyas’s people are not said to be the Phoenicians. What was hard is said too: sacrifice, slavery, conquest and persecution, whoever did it. A famous saying that is not authentic, such as “Seek knowledge, even in China”, is shown only with the scholar’s judgement.

## Automated checks
| Command | What it checks |
|---|---|
| `npm run verify:sources` | The people and links datasets against Qur'an and Hadith sources |
| `npm run audit:content` | Every dataset (nature, science, angels, stature, sahaba, scriptures, peoples): 845 Qur'an references, 43 typed verses and 161 ﴿ ﴾ quotations against the Mushaf (`quran-simple-clean`), 233 hadith numbers in their collections (fawazahmed0/hadith-api; Sahih Muslim by Abd al-Baqi numbering), 23 DOIs via `doi.org` |
| `npm run verify:duas` | Every Arabic supplication and quote (duas and their etiquette, the day guide, the Hour, the Hijri calendar, its months and years, the prayer and the other prayers, fasting and the white days, the hadith page, the Qur’an page, the four pages about peoples): 423 texts found word for word in the hadith they cite, or on the page of the classical book they cite (text of al-Maktaba al-Shamela, read through turath.io); every reference exists; Abu Dawud, al-Tirmidhi, al-Nasa’i and Ibn Majah entries carry a grade |
| `npm run audit:layout` | Every page (99 per language, with the opened tabs, cards and dialogs) on a 375-pixel phone in the four languages: no overlap, no text off screen or cut, no unnamed button, nothing left in English. Runs as the `layout` job (about 14 minutes) |
| `npm run credits:photos` | Traces each nature photo to its Commons file, author and licence by matching the image bytes |

`audit:content` fails the build on a missing reference, a mistyped verse, a ﴿ ﴾ quotation that is not in the Mushaf, or a DOI that does not resolve. Paraphrased hadith wording only produces "review" lines. Requests are retried, and a server that stays unreachable is a warning, not a failure. About 33 references (Musnad Ahmad, al-Tabarani, tafsir works, biographical dictionaries) cannot be checked automatically and are reviewed by hand. The “review” lines (28 on 2026-11-15) were read one by one: most are summaries that join several hadith or paraphrase them; the ones that were wrong were corrected in v2.10.2.

## Report a mistake
[Open an accuracy issue](https://github.com/Bosaj/prophets-family-tree/issues/new?labels=accuracy) with a primary source citation.
