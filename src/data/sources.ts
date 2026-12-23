import type { L3, Level, Ref } from './types'

export const BOOKS: Record<string, L3> = {
  muslimintro: {
    en: "Sahih Muslim, Introduction (al-Muqaddimah)",
    fr: "Sahih Muslim, Introduction (al-Muqaddima)",
    ar: "صحيح مسلم، المقدمة",
    es: "Sahih Muslim, Introducción (al-Muqaddima)",
  },
  bukhariilm: {
    en: "Sahih al-Bukhari, Book of Knowledge (chapter headings)",
    fr: "Sahih al-Bukhari, Livre de la science (titres de chapitres)",
    ar: "صحيح البخاري، كتاب العلم (تراجم الأبواب)",
    es: "Sahih al-Bujari, Libro del conocimiento (títulos de capítulos)",
  },
  hammam: {
    en: "Sahifat Hammam ibn Munabbih, ed. Muhammad Hamidullah (1953)",
    fr: "Sahifat Hammam ibn Munabbih, éd. Muhammad Hamidullah (1953)",
    ar: "صحيفة همام بن منبه، تحقيق محمد حميد الله (1953)",
    es: "Sahifat Hammam ibn Munabbih, ed. Muhammad Hamidullah (1953)",
  },
  azami: {
    en: "M. M. al-A‘zami, Studies in Early Hadith Literature (1968)",
    fr: "M. M. al-A‘zami, Studies in Early Hadith Literature (1968)",
    ar: "محمد مصطفى الأعظمي، دراسات في الحديث النبوي وتاريخ تدوينه",
    es: "M. M. al-A‘zami, Studies in Early Hadith Literature (1968)",
  },
  hadysari: {
    en: "Ibn Hajar, Hady al-Sari (introduction to Fath al-Bari)",
    fr: "Ibn Hajar, Hady as-Sari (introduction de Fath al-Bari)",
    ar: "ابن حجر، هدي الساري مقدمة فتح الباري",
    es: "Ibn Hayar, Hady as-Sari (introducción de Fath al-Bari)",
  },
  rijal: {
    en: "The books of narrators: Ibn Sa‘d, al-Bukhari’s al-Tarikh al-Kabir, Ibn Abi Hatim, al-Mizzi, al-Dhahabi, Ibn Hajar",
    fr: "Les livres des transmetteurs : Ibn Sa‘d, al-Tarikh al-Kabir d’al-Bukhari, Ibn Abi Hatim, al-Mizzi, adh-Dhahabi, Ibn Hajar",
    ar: "كتب الرجال: طبقات ابن سعد، التاريخ الكبير للبخاري، الجرح والتعديل، تهذيب الكمال، ميزان الاعتدال، تهذيب التهذيب",
    es: "Los libros de transmisores: Ibn Sa‘d, al-Tarij al-Kabir de al-Bujari, Ibn Abi Hatim, al-Mizzi, adh-Dhahabi, Ibn Hayar",
  },
  mawduat: {
    en: "Ibn al-Jawzi, al-Mawdu‘at; al-Suyuti, al-La’ali’ al-Masnu‘a; al-Shawkani, al-Fawa’id al-Majmu‘a",
    fr: "Ibn al-Jawzi, al-Mawdu‘at ; as-Suyuti, al-La’ali’ al-Masnu‘a ; ash-Shawkani, al-Fawa’id al-Majmu‘a",
    ar: "ابن الجوزي، الموضوعات؛ السيوطي، اللآلئ المصنوعة؛ الشوكاني، الفوائد المجموعة",
    es: "Ibn al-Yawzi, al-Mawdu‘at; as-Suyuti, al-La’ali’ al-Masnu‘a; ash-Shawkani, al-Fawa’id al-Maymu‘a",
  },
  ibnsalah: {
    en: "Ibn al-Salah, Muqaddimah (‘Ulum al-Hadith)",
    fr: "Ibn as-Salah, Muqaddima (‘Ulum al-Hadith)",
    ar: "ابن الصلاح، معرفة أنواع علوم الحديث (المقدمة)",
    es: "Ibn as-Salah, Muqaddima (‘Ulum al-Hadiz)",
  },
  khatib: {
    en: "Al-Khatib al-Baghdadi, al-Kifayah fi ‘Ilm al-Riwayah and Tarikh Baghdad",
    fr: "Al-Khatib al-Baghdadi, al-Kifaya fi ‘Ilm ar-Riwaya et Tarikh Baghdad",
    ar: "الخطيب البغدادي، الكفاية في علم الرواية وتاريخ بغداد",
    es: "Al-Jatib al-Baghdadi, al-Kifaya fi ‘Ilm ar-Riwaya y Tarij Bagdad",
  },
  bidaya: {
    en: 'Ibn Kathir, al-Bidaya wa al-Nihaya (The Beginning and the End)',
    fr: 'Ibn Kathir, al-Bidaya wa an-Nihaya (Le début et la fin)',
    ar: 'ابن كثير، البداية والنهاية',
    es: 'Ibn Kazir, al-Bidaya wa an-Nihaya (El principio y el fin)',
  },
  istiqsa: {
    en: 'An-Nasiri, al-Istiqsa (history of Morocco)',
    fr: 'An-Nasiri, al-Istiqsa (histoire du Maroc)',
    ar: 'الناصري، الاستقصا لأخبار دول المغرب الأقصى',
    es: 'An-Nasiri, al-Istiqsa (historia de Marruecos)',
  },
  dawlaaliyya: {
    en: 'Muhammad Farid, Tarikh ad-Dawla al-‘Aliyya (Ottoman history)',
    fr: 'Muhammad Farid, Tarikh ad-Dawla al-‘Aliyya (histoire ottomane)',
    ar: 'محمد فريد، تاريخ الدولة العلية العثمانية',
    es: 'Muhammad Farid, Tarij ad-Dawla al-‘Aliyya (historia otomana)',
  },
  khaldun: {
    en: "Ibn Khaldun, al-Muqaddimah (third preface, on climate and colour)",
    fr: "Ibn Khaldun, al-Muqaddima (troisième préambule, sur le climat et la couleur)",
    ar: "ابن خلدون، المقدمة (المقدمة الثالثة في المعتدل من الأقاليم وتأثير الهواء في ألوان البشر)",
    es: "Ibn Jaldún, al-Muqaddima (tercer preámbulo, sobre el clima y el color)",
  },
  fathbari: {
    en: "Ibn Hajar al-‘Asqalani, Fath al-Bari, commentary on Sahih al-Bukhari, hadith 1",
    fr: "Ibn Hajar al-‘Asqalani, Fath al-Bari, commentaire du Sahih d’al-Bukhari, hadith 1",
    ar: "ابن حجر العسقلاني، فتح الباري شرح صحيح البخاري، الحديث الأول",
    es: "Ibn Hayar al-‘Asqalani, Fath al-Bari, comentario del Sahih de al-Bujari, hadiz 1",
  },
  fath: {
    en: 'Ibn Hajar, Fath al-Bari (commentary on Sahih al-Bukhari)',
    fr: 'Ibn Hajar, Fath al-Bari (commentaire du Sahih d’al-Bukhari)',
    ar: 'ابن حجر، فتح الباري شرح صحيح البخاري',
    es: 'Ibn Hayar, Fath al-Bari (comentario del Sahih de al-Bujari)',
  },
  zadmaad: {
    en: 'Ibn al-Qayyim, Zad al-Ma‘ad (the guidance of the Prophet ﷺ)',
    fr: 'Ibn al-Qayyim, Zad al-Ma‘ad (la voie du Prophète ﷺ)',
    ar: 'ابن القيم، زاد المعاد في هدي خير العباد',
    es: 'Ibn al-Qayyim, Zad al-Ma‘ad (la guía del Profeta ﷺ)',
  },
  kashshaf: {
    en: 'Al-Buhuti, Kashshaf al-Qina‘ (Hanbali law)',
    fr: 'Al-Buhuti, Kashshaf al-Qina‘ (droit hanbalite)',
    ar: 'البهوتي، كشاف القناع عن متن الإقناع',
    es: 'Al-Buhuti, Kashshaf al-Qina‘ (derecho hanbalí)',
  },
  qanun: {
    en: 'Ibn Sina (Avicenna), al-Qanun (the Canon of Medicine)',
    fr: 'Ibn Sina (Avicenne), al-Qanun (le Canon de la médecine)',
    ar: 'ابن سينا، القانون في الطب',
    es: 'Ibn Sina (Avicena), al-Qanun (el Canon de medicina)',
  },
  iraqi: {
    en: 'Al-‘Iraqi, on the hadiths of the Ihya’ (with az-Zabidi)',
    fr: 'Al-‘Iraqi, sur les hadiths de l’Ihya’ (avec az-Zabidi)',
    ar: 'العراقي، تخريج أحاديث إحياء علوم الدين (مع الزبيدي)',
    es: 'Al-‘Iraqi, sobre los hadices del Ihya’ (con az-Zabidi)',
  },
  sultaniyya: {
    en: "Sahih al-Bukhari, the Sultaniyya edition (Bulaq, Cairo, 1311–1313 AH), printed from the copy of al-Yunini",
    fr: "Sahih al-Bukhari, l’édition Sultaniyya (Bulaq, Le Caire, 1311–1313 H), imprimée d’après la copie d’al-Yunini",
    ar: "صحيح البخاري، الطبعة السلطانية (بولاق، القاهرة، 1311–1313هـ) عن النسخة اليونينية",
    es: "Sahih al-Bujari, la edición Sultaniyya (Bulaq, El Cairo, 1311–1313 H), impresa a partir de la copia de al-Yunini",
  },
  hadeethenc: {
    en: "HadeethEnc.com, the Encyclopedia of Translated Prophetic Hadiths (IslamHouse)",
    fr: "HadeethEnc.com, l’Encyclopédie des hadiths prophétiques traduits (IslamHouse)",
    ar: "موسوعة الأحاديث النبوية المترجمة، من القائمين على موقع دار الإسلام",
    es: "HadeethEnc.com, la Enciclopedia de hadices proféticos traducidos (IslamHouse)",
  },
  quranenc: {
    en: "QuranEnc.com, the Encyclopedia of the Translated Meanings of the Qur’an (versioned translations)",
    fr: "QuranEnc.com, l’Encyclopédie des traductions du sens du Coran (traductions versionnées)",
    ar: "موسوعة القرآن الكريم: ترجمات معاني القرآن، مع رقم إصدار كل ترجمة",
    es: "QuranEnc.com, la Enciclopedia de las traducciones del significado del Corán (traducciones con versión)",
  },
  motzki: {
    en: "Harald Motzki, The Origins of Islamic Jurisprudence (Brill, 2002)",
    fr: "Harald Motzki, The Origins of Islamic Jurisprudence (Brill, 2002)",
    ar: "هارالد موتسكي، بدايات الفقه الإسلامي (بريل، 2002)",
    es: "Harald Motzki, The Origins of Islamic Jurisprudence (Brill, 2002)",
  },
  mukhtalif: {
    en: "Al-Shafi‘i, Ikhtilaf al-Hadith; Ibn Qutaybah, Ta’wil Mukhtalif al-Hadith",
    fr: "Ash-Shafi‘i, Ikhtilaf al-Hadith ; Ibn Qutayba, Ta’wil Mukhtalif al-Hadith",
    ar: "الشافعي، اختلاف الحديث؛ ابن قتيبة، تأويل مختلف الحديث",
    es: "Ash-Shafi‘i, Ijtilaf al-Hadiz; Ibn Qutayba, Ta’wil Mujtalif al-Hadiz",
  },
  muhkam: {
    en: 'Abu ‘Amr al-Dani (d. 444 AH), al-Muhkam fi Naqt al-Masahif (on dotting the Mushaf)',
    fr: 'Abu ‘Amr ad-Dani (m. 444 H), al-Muhkam fi Naqt al-Masahif (sur la ponctuation du Mushaf)',
    ar: 'أبو عمرو الداني (ت 444هـ)، المحكم في نقط المصاحف',
    es: 'Abu ‘Amr ad-Dani (m. 444 H), al-Muhkam fi Naqt al-Masahif (sobre la puntuación del Mushaf)',
  },
  masahif: {
    en: 'Ibn Abi Dawud (d. 316 AH), Kitab al-Masahif',
    fr: 'Ibn Abi Dawud (m. 316 H), Kitab al-Masahif',
    ar: 'ابن أبي داود (ت 316هـ)، كتاب المصاحف',
    es: 'Ibn Abi Dawud (m. 316 H), Kitab al-Masahif',
  },
  nahhas: {
    en: 'Abu Ja‘far al-Nahhas (d. 338 AH), ‘Umdat al-Kuttab',
    fr: 'Abu Ja‘far an-Nahhas (m. 338 H), ‘Umdat al-Kuttab',
    ar: 'أبو جعفر النحاس (ت 338هـ)، عمدة الكتّاب',
    es: 'Abu Ya‘far an-Nahhas (m. 338 H), ‘Umdat al-Kuttab',
  },
  fihrist: {
    en: 'Ibn al-Nadim, al-Fihrist',
    fr: 'Ibn an-Nadim, al-Fihrist',
    ar: 'ابن النديم، الفهرست',
    es: 'Ibn an-Nadim, al-Fihrist',
  },
  wafayat: {
    en: 'Ibn Khallikan (d. 681 AH), Wafayat al-A‘yan, quoting Abu Ahmad al-‘Askari',
    fr: 'Ibn Khallikan (m. 681 H), Wafayat al-A‘yan, citant Abu Ahmad al-‘Askari',
    ar: 'ابن خلكان (ت 681هـ)، وفيات الأعيان، نقلًا عن أبي أحمد العسكري',
    es: 'Ibn Jallikan (m. 681 H), Wafayat al-A‘yan, que cita a Abu Ahmad al-‘Askari',
  },
  tibyan: {
    en: 'Al-Nawawi (d. 676 AH), al-Tibyan fi Adab Hamalat al-Qur’an',
    fr: 'An-Nawawi (m. 676 H), at-Tibyan fi Adab Hamalat al-Qur’an',
    ar: 'النووي (ت 676هـ)، التبيان في آداب حملة القرآن',
    es: 'An-Nawawi (m. 676 H), at-Tibyan fi Adab Hamalat al-Qur’an',
  },
  burhan: {
    en: 'Al-Zarkashi (d. 794 AH), al-Burhan fi ‘Ulum al-Qur’an',
    fr: 'Az-Zarkashi (m. 794 H), al-Burhan fi ‘Ulum al-Qur’an',
    ar: 'الزركشي (ت 794هـ)، البرهان في علوم القرآن',
    es: 'Az-Zarkashi (m. 794 H), al-Burhan fi ‘Ulum al-Qur’an',
  },
  nashr: {
    en: 'Ibn al-Jazari (d. 833 AH), al-Nashr fi al-Qira’at al-‘Ashr',
    fr: 'Ibn al-Jazari (m. 833 H), an-Nashr fi al-Qira’at al-‘Achr',
    ar: 'ابن الجزري (ت 833هـ)، النشر في القراءات العشر',
    es: 'Ibn al-Yazari (m. 833 H), an-Nashr fi al-Qira’at al-‘Ashr',
  },
  taqrib: {
    en: 'Ibn Hajar al-‘Asqalani (d. 852 AH), Taqrib al-Tahdhib, no. 1405',
    fr: 'Ibn Hajar al-‘Asqalani (m. 852 H), Taqrib at-Tahdhib, n° 1405',
    ar: 'ابن حجر العسقلاني (ت 852هـ)، تقريب التهذيب، رقم 1405',
    es: 'Ibn Hayar al-‘Asqalani (m. 852 H), Taqrib at-Tahdhib, n.º 1405',
  },
  itqan: {
    en: 'Al-Suyuti (d. 911 AH), al-Itqan fi ‘Ulum al-Qur’an',
    fr: 'As-Suyuti (m. 911 H), al-Itqan fi ‘Ulum al-Qur’an',
    ar: 'السيوطي (ت 911هـ)، الإتقان في علوم القرآن',
    es: 'As-Suyuti (m. 911 H), al-Itqan fi ‘Ulum al-Qur’an',
  },
  marifa: {
    en: 'Al-Dhahabi (d. 748 AH), Ma‘rifat al-Qurra’ al-Kibar (lives of the great reciters)',
    fr: 'Adh-Dhahabi (m. 748 H), Ma‘rifat al-Qurra’ al-Kibar (vies des grands récitateurs)',
    ar: 'الذهبي (ت 748هـ)، معرفة القراء الكبار',
    es: 'Adh-Dhahabi (m. 748 H), Ma‘rifat al-Qurra’ al-Kibar (vidas de los grandes recitadores)',
  },
  jazairi: {
    en: 'Tahir al-Jaza’iri (d. 1338 AH), Tawjih al-Nazar, on the signs for pauses',
    fr: 'Tahir al-Jaza’iri (m. 1338 H), Tawjih an-Nazar, sur les signes de pause',
    ar: 'طاهر الجزائري (ت 1338هـ)، توجيه النظر، في علامات الوقف',
    es: 'Tahir al-Yaza’iri (m. 1338 H), Tawyih an-Nazar, sobre los signos de pausa',
  },
  muharrar: {
    en: 'The statement printed at the end of the Mushaf of Madinah, in Musa‘id al-Tayyar, al-Muharrar fi ‘Ulum al-Qur’an',
    fr: 'La notice imprimée à la fin du Mushaf de Médine, dans Musa‘id at-Tayyar, al-Muharrar fi ‘Ulum al-Qur’an',
    ar: 'التعريف المطبوع في آخر مصحف المدينة، في كتاب المحرر في علوم القرآن لمساعد الطيار',
    es: 'La nota impresa al final del Mushaf de Medina, en Musa‘id at-Tayyar, al-Muharrar fi ‘Ulum al-Qur’an',
  },
  perf: {
    en: 'The papyrus PERF 558 (Austrian National Library), Wikipedia',
    fr: 'Le papyrus PERF 558 (Bibliothèque nationale d’Autriche), Wikipédia',
    ar: 'البردية رقم 558 في المكتبة الوطنية النمساوية، ويكيبيديا',
    es: 'El papiro PERF 558 (Biblioteca Nacional de Austria), Wikipedia',
  },
  maghribi: {
    en: 'Maghribi script, Wikipedia',
    fr: 'L’écriture maghribi, Wikipédia',
    ar: 'الخط المغربي، ويكيبيديا',
    es: 'La escritura magrebí, Wikipedia',
  },
  qiraat: {
    en: 'The readings (qira’at), Wikipedia',
    fr: 'Les lectures (qira’at), Wikipédia',
    ar: 'القراءات، ويكيبيديا',
    es: 'Las lecturas (qira’at), Wikipedia',
  },
  hafs: {
    en: 'Hafs, Wikipedia',
    fr: 'Hafs, Wikipédia',
    ar: 'حفص بن سليمان، ويكيبيديا',
    es: 'Hafs, Wikipedia',
  },
  warsh: {
    en: 'Warsh, Wikipedia',
    fr: 'Warsh, Wikipédia',
    ar: 'ورش، ويكيبيديا',
    es: 'Warsh, Wikipedia',
  },
  birmingham: {
    en: 'The Birmingham Qur’an manuscript, University of Birmingham',
    fr: 'Le manuscrit coranique de Birmingham, Université de Birmingham',
    ar: 'مخطوط برمنغهام، جامعة برمنغهام',
    es: 'El manuscrito coránico de Birmingham, Universidad de Birmingham',
  },
  birminghamwiki: {
    en: 'Birmingham Quran manuscript, with the debate on its date, Wikipedia',
    fr: 'Le manuscrit de Birmingham et le débat sur sa date, Wikipédia',
    ar: 'مخطوط برمنغهام والخلاف في تاريخه، ويكيبيديا',
    es: 'El manuscrito de Birmingham y el debate sobre su fecha, Wikipedia',
  },
  parisino: {
    en: 'Codex Parisino-petropolitanus, Wikipedia',
    fr: 'Codex Parisino-petropolitanus, Wikipédia',
    ar: 'مخطوط باريس وسانت بطرسبرغ، ويكيبيديا',
    es: 'Códice Parisino-petropolitano, Wikipedia',
  },
  corpus: {
    en: 'Corpus Coranicum, catalogue of early manuscripts (Berlin-Brandenburg Academy)',
    fr: 'Corpus Coranicum, catalogue des manuscrits anciens (Académie de Berlin-Brandebourg)',
    ar: 'مشروع كوربوس كورانيكوم، فهرس المخطوطات القديمة (أكاديمية برلين)',
    es: 'Corpus Coranicum, catálogo de manuscritos antiguos (Academia de Berlín-Brandeburgo)',
  },
  sanaa: {
    en: 'The Sanaa manuscript, Wikipedia',
    fr: 'Le manuscrit de Sanaa, Wikipédia',
    ar: 'مخطوط صنعاء، ويكيبيديا',
    es: 'El manuscrito de Saná, Wikipedia',
  },
  earlymss: {
    en: 'Early Quranic manuscripts, Wikipedia',
    fr: 'Les premiers manuscrits du Coran, Wikipédia',
    ar: 'مخطوطات القرآن الأولى، ويكيبيديا',
    es: 'Los primeros manuscritos del Corán, Wikipedia',
  },
  cairo: {
    en: 'The Cairo edition of 1924, Wikipedia',
    fr: 'L’édition du Caire de 1924, Wikipédia',
    ar: 'مصحف القاهرة 1924، ويكيبيديا',
    es: 'La edición de El Cairo de 1924, Wikipedia',
  },
  husary: {
    en: 'Mahmoud Khalil al-Husary, Wikipedia',
    fr: 'Mahmoud Khalil al-Husary, Wikipédia',
    ar: 'محمود خليل الحصري، ويكيبيديا',
    es: 'Mahmoud Jalil al-Husari, Wikipedia',
  },
  kfgqpc: {
    en: 'King Fahd Glorious Qur’an Printing Complex, Wikipedia',
    fr: 'Complexe du roi Fahd pour l’impression du Coran, Wikipédia',
    ar: 'مجمع الملك فهد لطباعة المصحف الشريف، ويكيبيديا',
    es: 'Complejo del Rey Fahd para la impresión del Corán, Wikipedia',
  },
  qisas: {
    en: 'Ibn Kathir, Qisas al-Anbiya (Stories of the Prophets), and the classical commentaries',
    fr: 'Ibn Kathir, Qisas al-Anbiya (Histoires des prophètes), et les commentaires classiques',
    ar: 'ابن كثير، قصص الأنبياء، وكتب التفسير',
    es: 'Ibn Kazir, Qisas al-Anbiya (Historias de los profetas), y los comentarios clásicos',
  },
  tabari: {
    en: 'Al-Tabari, Tarikh al-Rusul wa al-Muluk (History of Prophets and Kings)',
    fr: 'Al-Tabari, Tarikh al-Rusul wa al-Muluk (Histoire des prophètes et des rois)',
    ar: 'الطبري، تاريخ الرسل والملوك',
    es: 'At-Tabari, Tarij ar-Rusul wa al-Muluk (Historia de los profetas y los reyes)',
  },
  sira: {
    en: 'Ibn Hisham, al-Sira al-Nabawiyya, and the hadith collections',
    fr: 'Ibn Hicham, al-Sira al-Nabawiyya, et les recueils de hadiths',
    ar: 'ابن هشام، السيرة النبوية، وكتب الحديث',
    es: 'Ibn Hisham, as-Sira an-Nabawiyya, y las colecciones de hadices',
  },
  bible: {
    en: 'The Biblical account, as reported by historians — not an Islamic source',
    fr: 'Le récit biblique, rapporté par les historiens — pas une source islamique',
    ar: 'الرواية التوراتية كما ينقلها المؤرخون — ليست مصدرًا إسلاميًّا',
    es: 'El relato bíblico, tal como lo transmiten los historiadores; no es una fuente islámica',
  },
  ibnkathir: {
    en: 'Ibn Kathir, Tafsir al-Qur’an al-‘Azim',
    fr: 'Ibn Kathir, Tafsir al-Qur’an al-‘Azim',
    ar: 'ابن كثير، تفسير القرآن العظيم',
    es: 'Ibn Kazir, Tafsir al-Qur’an al-‘Azim',
  },
  qurtubi: {
    en: 'Al-Qurtubi, al-Jami‘ li-Ahkam al-Qur’an',
    fr: 'Al-Qurtubi, al-Jami‘ li-Ahkam al-Qur’an',
    ar: 'القرطبي، الجامع لأحكام القرآن',
    es: 'Al-Qurtubi, al-Yami‘ li-Ahkam al-Qur’an',
  },
  saadi: {
    en: 'As-Sa‘di, Taysir al-Karim ar-Rahman (Tafsir)',
    fr: 'As-Sa‘di, Taysir al-Karim ar-Rahman (Tafsir)',
    ar: 'السعدي، تيسير الكريم الرحمن',
    es: 'As-Sa‘di, Taysir al-Karim ar-Rahman (Tafsir)',
  },
  nasafi: {
    en: 'An-Nasafi, Madarik at-Tanzil (Tafsir)',
    fr: 'An-Nasafi, Madarik at-Tanzil (Tafsir)',
    ar: 'النسفي، مدارك التنزيل وحقائق التأويل',
    es: 'An-Nasafi, Madarik at-Tanzil (Tafsir)',
  },
  historians: {
    en: 'Estimates of modern historians — not from Islamic sources',
    fr: 'Estimations des historiens modernes — pas des sources islamiques',
    ar: 'تقديرات المؤرخين المعاصرين — لا من المصادر الإسلامية',
    es: 'Estimaciones de historiadores modernos; no proceden de fuentes islámicas',
  },
}

/** Where a book or an article can be read: the page that says what is cited. shamela.ws keeps one page per page of the book. */
export const BOOK_URL: Partial<Record<string, string>> = {
  bidaya: 'https://shamela.ws/book/4445/1',
  fath: 'https://shamela.ws/book/1673/2516',
  zadmaad: 'https://shamela.ws/book/21713/502',
  kashshaf: 'https://shamela.ws/book/622/2258',
  qanun: 'https://shamela.ws/book/10706/290',
  iraqi: 'https://shamela.ws/book/38171/1581',
  istiqsa: 'https://shamela.ws/book/6627/1',
  dawlaaliyya: 'https://shamela.ws/book/6638/1',
  muhkam: 'https://shamela.ws/book/5552/2',
  masahif: 'https://shamela.ws/book/13067/597',
  nahhas: 'https://shamela.ws/book/26803/171',
  fihrist: 'https://shamela.ws/book/1493/65',
  wafayat: 'https://shamela.ws/book/1000/504',
  tibyan: 'https://shamela.ws/book/1969/184',
  burhan: 'https://shamela.ws/book/11436/257',
  nashr: 'https://shamela.ws/book/22642/14',
  taqrib: 'https://shamela.ws/book/8609/98',
  itqan: 'https://shamela.ws/book/11728/203',
  marifa: 'https://shamela.ws/book/8349/86',
  jazairi: 'https://shamela.ws/book/5981/789',
  muharrar: 'https://shamela.ws/book/13896/256',
  perf: 'https://en.wikipedia.org/wiki/PERF_558',
  maghribi: 'https://en.wikipedia.org/wiki/Maghrebi_script',
  qiraat: 'https://en.wikipedia.org/wiki/Qira%27at',
  hafs: 'https://en.wikipedia.org/wiki/Hafs',
  warsh: 'https://en.wikipedia.org/wiki/Warsh',
  birmingham: 'https://www.birmingham.ac.uk/facilities/cadbury/birmingham-quran-mingana-collection/birmingham-quran',
  birminghamwiki: 'https://en.wikipedia.org/wiki/Birmingham_Quran_manuscript',
  parisino: 'https://en.wikipedia.org/wiki/Codex_Parisino-petropolitanus',
  corpus: 'https://corpuscoranicum.org/en/manuscripts',
  sanaa: 'https://en.wikipedia.org/wiki/Sanaa_manuscript',
  earlymss: 'https://en.wikipedia.org/wiki/Early_Quranic_manuscripts',
  cairo: 'https://en.wikipedia.org/wiki/Cairo_edition',
  husary: 'https://en.wikipedia.org/wiki/Mahmoud_Khalil_Al-Hussary',
  kfgqpc: 'https://en.wikipedia.org/wiki/King_Fahd_Glorious_Quran_Printing_Complex',
}

const HADITH_BOOK: Record<string, L3> = {
  bukhari: { en: 'Sahih al-Bukhari', fr: 'Sahih al-Bukhari', ar: 'صحيح البخاري', es: 'Sahih al-Bujari' },
  muslim: { en: 'Sahih Muslim', fr: 'Sahih Muslim', ar: 'صحيح مسلم', es: 'Sahih Muslim' },
  tirmidhi: { en: 'Jami‘ al-Tirmidhi', fr: 'Jami‘ at-Tirmidhi', ar: 'جامع الترمذي', es: 'Yami‘ at-Tirmidhi' },
  abudawud: { en: 'Sunan Abi Dawud', fr: 'Sunan Abi Dawud', ar: 'سنن أبي داود', es: 'Sunan Abi Dawud' },
  nasai: { en: 'Sunan al-Nasa’i', fr: 'Sunan an-Nasa’i', ar: 'سنن النسائي', es: 'Sunan an-Nasa’i' },
  ibnmajah: { en: 'Sunan Ibn Majah', fr: 'Sunan Ibn Majah', ar: 'سنن ابن ماجه', es: 'Sunan Ibn Mayah' },
}

export type ParsedRef =
  | { kind: 'quran'; s: number; a: number; to: number; raw: Ref }
  | { kind: 'hadith'; book: string; n: number; raw: Ref }
  | { kind: 'book'; key: string; raw: Ref }

export function parseRef(raw: Ref): ParsedRef {
  const q = /^(\d{1,3}):(\d{1,3})(?:-(\d{1,3}))?$/.exec(raw)
  if (q) {
    const a = Number(q[2])
    return { kind: 'quran', s: Number(q[1]), a, to: q[3] ? Number(q[3]) : a, raw }
  }
  const h = /^(bukhari|muslim|tirmidhi|abudawud|nasai|ibnmajah):(\d+)$/.exec(raw)
  if (h) return { kind: 'hadith', book: h[1]!, n: Number(h[2]), raw }
  const b = /^book:([a-z]+)$/.exec(raw)
  if (b && BOOKS[b[1]!]) return { kind: 'book', key: b[1]!, raw }
  throw new Error(`Bad source reference: ${raw}`)
}

export function refLabel(raw: Ref, lang: keyof L3): string {
  const p = parseRef(raw)
  if (p.kind === 'quran') {
    // Isolate the numbers left-to-right so "20:9–98" never flips inside Arabic text.
    const span = `⁦${p.to > p.a ? `${p.s}:${p.a}–${p.to}` : `${p.s}:${p.a}`}⁩`
    return lang === 'ar' ? `القرآن ${span}` : lang === 'fr' ? `Coran ${span}` : lang === 'es' ? `Corán ${span}` : `Qur’an ${span}`
  }
  if (p.kind === 'hadith') return `${HADITH_BOOK[p.book]![lang] ?? HADITH_BOOK[p.book]!.en} ⁦${p.n}⁩`
  return BOOKS[p.key]![lang] ?? BOOKS[p.key]!.en
}

export function refUrl(raw: Ref): string | null {
  const p = parseRef(raw)
  if (p.kind === 'quran') return `https://quran.com/${p.s}/${p.a}${p.to > p.a ? `-${p.to}` : ''}`
  if (p.kind === 'hadith') return `https://sunnah.com/${p.book}:${p.n}`
  return BOOK_URL[p.key] ?? null
}

export const LEVELS: Level[] = ['quran', 'hadith', 'tradition', 'disputed']
