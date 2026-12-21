// Twenty civilisations of the world: their roots, history and culture, and how they met Muslims (issue #73).
// Loaded only with the page `/peoples/world`. Names, lines and map points are in `worldCore.ts`.
//
// Rules of this file:
// - Every text names the pages that say it (`s`, keys of WORLD_SOURCES); each page was read before the text was written.
//   No date and no number is given without a page that has it. What scholars debate is called debated.
// - No people is a block: the texts speak of languages, places and beliefs, never of "blood" or "race", and never rank.
// - History (`origin`, `history`, `culture`, `met`) is kept apart from what the Qur'an and the hadith say (`fact`).
//   It is never used to prove revelation.
// - No prophet is named for a people unless the Qur'an or an authentic hadith names him.
import type { Fact, L4, Level, Ref } from './types'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })
const f = (l: Level, text: L4, ...r: Ref[]): Fact & { t: L4 } => ({ l, t: text, r })
/** A source written in English only: the label says so in the other languages, and Arabic readers get its title in Arabic. */
const src = (name: string, ar: string, url: string) => ({ label: t(name, `${name} (en anglais)`, `${ar} (بالإنجليزية)`, `${name} (en inglés)`), url })
const wiki = (title: string, ar: string, path: string) => src(`Wikipedia: ${title}`, `ويكيبيديا، ${ar}`, `https://en.wikipedia.org/wiki/${path}`)

export const WORLD_SOURCES = {
  aboriginal: wiki('Aboriginal Australians', 'سكان أستراليا الأصليون', 'Aboriginal_Australians'),
  achaemenid: wiki('Achaemenid Empire', 'الدولة الأخمينية', 'Achaemenid_Empire'),
  afghanCameleers: wiki('Afghan cameleers in Australia', 'الجمّالون الأفغان في أستراليا', 'Afghan_cameleers_in_Australia'),
  ainu: wiki('Ainu people', 'شعب الآينو', 'Ainu_people'),
  aztecEmpire: wiki('Aztec Empire', 'إمبراطورية الأزتك', 'Aztec_Empire'),
  aztecs: wiki('Aztecs', 'الأزتك', 'Aztecs'),
  babylonia: wiki('Babylonia', 'بابل', 'Babylonia'),
  bantu: wiki('Bantu expansion', 'توسع البانتو', 'Bantu_expansion'),
  baqt: wiki('Baqt', 'معاهدة البقط', 'Baqt'),
  birka: wiki('Birka', 'بيركا', 'Birka'),
  biruni: wiki('Al-Biruni', 'البيروني', 'Al-Biruni'),
  caral: wiki('Caral–Supe civilization', 'حضارة كارال', 'Caral%E2%80%93Supe_civilization'),
  carthage: wiki('Ancient Carthage', 'قرطاج القديمة', 'Ancient_Carthage'),
  celts: wiki('Celts', 'الكلت', 'Celts'),
  cuneiform: wiki('Cuneiform', 'الكتابة المسمارية', 'Cuneiform'),
  earlySlavs: wiki('Early Slavs', 'السلاف الأوائل', 'Early_Slavs'),
  egypt: wiki('Ancient Egypt', 'مصر القديمة', 'Ancient_Egypt'),
  esteban: wiki('Esteban de Dorantes', 'إستيبان الأزموري', 'Esteban_de_Dorantes'),
  gondishapur: wiki('Academy of Gondishapur', 'أكاديمية جنديسابور', 'Academy_of_Gondishapur'),
  greece: wiki('Ancient Greece', 'اليونان القديمة', 'Ancient_Greece'),
  han: wiki('Han Chinese', 'شعب الهان', 'Han_Chinese'),
  hangul: wiki('Hangul', 'الهانغل', 'Hangul'),
  hieroglyphs: wiki('Decipherment of ancient Egyptian scripts', 'فك رموز الكتابات المصرية القديمة', 'Decipherment_of_ancient_Egyptian_scripts'),
  historyChina: wiki('History of China', 'تاريخ الصين', 'History_of_China'),
  historyIndia: wiki('History of India', 'تاريخ الهند', 'History_of_India'),
  historyJapan: wiki('History of Japan', 'تاريخ اليابان', 'History_of_Japan'),
  hunayn: wiki('Hunayn ibn Ishaq', 'حنين بن إسحاق', 'Hunayn_ibn_Ishaq'),
  ibnFadlan: wiki('Ahmad ibn Fadlan', 'أحمد بن فضلان', 'Ahmad_ibn_Fadlan'),
  ibnJawzi: {
    label: t('Ibn al-Jawzi, al-Mawdu‘at, 1/215–216', 'Ibn al-Jawzi, al-Mawdu‘at, 1/215–216', 'ابن الجوزي، الموضوعات، 1/215–216', 'Ibn al-Yawzi, al-Mawdu‘at, 1/215–216'),
    url: 'https://shamela.ws/book/882/212',
  },
  incas: wiki('Inca Empire', 'إمبراطورية الإنكا', 'Inca_Empire'),
  indigenousAmericas: wiki('Indigenous peoples of the Americas', 'الشعوب الأصلية في الأمريكتين', 'Indigenous_peoples_of_the_Americas'),
  indoAryan: wiki('Indo-Aryan migrations', 'هجرات الهنود الآريين', 'Indo-Aryan_migrations'),
  indus: wiki('Indus Valley Civilisation', 'حضارة وادي السند', 'Indus_Valley_Civilisation'),
  islamChina: wiki('Islam in China', 'الإسلام في الصين', 'Islam_in_China'),
  islamIndia: wiki('Islam in India', 'الإسلام في الهند', 'Islam_in_India'),
  islamIreland: wiki('Islam in the Republic of Ireland', 'الإسلام في جمهورية أيرلندا', 'Islam_in_the_Republic_of_Ireland'),
  islamJapan: wiki('Islam in Japan', 'الإسلام في اليابان', 'Islam_in_Japan'),
  islamKorea: wiki('Islam in Korea', 'الإسلام في كوريا', 'Islam_in_Korea'),
  islamMexico: wiki('Islam in Mexico', 'الإسلام في المكسيك', 'Islam_in_Mexico'),
  islamNewZealand: wiki('Islam in New Zealand', 'الإسلام في نيوزيلندا', 'Islam_in_New_Zealand'),
  islamPeru: wiki('Islam in Peru', 'الإسلام في بيرو', 'Islam_in_Peru'),
  islamScotland: wiki('Islam in Scotland', 'الإسلام في اسكتلندا', 'Islam_in_Scotland'),
  italic: wiki('Italic peoples', 'الشعوب الإيطالية القديمة', 'Italic_peoples'),
  japanese: wiki('Japanese people', 'الشعب الياباني', 'Japanese_people'),
  jomon: wiki('Jōmon people', 'شعب الجومون', 'J%C5%8Dmon_people'),
  kievChristian: wiki('Christianization of Kievan Rus’', 'دخول النصرانية إلى روس كييف', 'Christianization_of_Kievan_Rus%27'),
  koreans: wiki('Koreans', 'الكوريون', 'Koreans'),
  kush: wiki('Kingdom of Kush', 'مملكة كوش', 'Kingdom_of_Kush'),
  lapita: wiki('Lapita culture', 'ثقافة لابيتا', 'Lapita_culture'),
  lixus: wiki('Lixus (ancient city)', 'ليكسوس، المدينة القديمة', 'Lixus_(ancient_city)'),
  makassan: wiki('Makassan contact with Australia', 'صلة أهل ماكاسار بأستراليا', 'Makassan_contact_with_Australia'),
  maya: wiki('Maya civilization', 'حضارة المايا', 'Maya_civilization'),
  mayaPeoples: wiki('Maya peoples', 'شعوب المايا', 'Maya_peoples'),
  mesopotamia: wiki('Mesopotamia', 'بلاد الرافدين', 'Mesopotamia'),
  mycenae: wiki('Mycenaean Greece', 'اليونان الموكيانية', 'Mycenaean_Greece'),
  nahuas: wiki('Nahuas', 'شعوب الناهوا', 'Nahuas'),
  norseReligion: wiki('Old Norse religion', 'ديانة أهل الشمال القديمة', 'Old_Norse_religion'),
  numerals: wiki('Hindu–Arabic numeral system', 'نظام الأرقام الهندية العربية', 'Hindu%E2%80%93Arabic_numeral_system'),
  pasargadae: wiki('Pasargadae', 'باسارغاد', 'Pasargadae'),
  peoplingIndia: wiki('Peopling of India', 'إعمار الهند بالسكان', 'Peopling_of_India'),
  phoenicia: wiki('Phoenicia', 'فينيقيا', 'Phoenicia'),
  phoenicianAlphabet: wiki('Phoenician alphabet', 'الأبجدية الفينيقية', 'Phoenician_alphabet'),
  polynesians: wiki('Polynesians', 'البولينيزيون', 'Polynesians'),
  polynesianSea: wiki('Polynesian navigation', 'الملاحة البولينيزية', 'Polynesian_navigation'),
  quechua: wiki('Quechua people', 'شعوب الكيتشوا', 'Quechua_people'),
  quipu: wiki('Quipu', 'الكيبو، الحبال المعقودة', 'Quipu'),
  romanEmpire: wiki('Roman Empire', 'الإمبراطورية الرومانية', 'Roman_Empire'),
  rome: wiki('Ancient Rome', 'روما القديمة', 'Ancient_Rome'),
  rus: wiki('Rus’ people', 'شعب الروس القديم', 'Rus%27_people'),
  saqaliba: wiki('Saqaliba', 'الصقالبة', 'Saqaliba'),
  sasanian: wiki('Sasanian Empire', 'الدولة الساسانية', 'Sasanian_Empire'),
  shinto: wiki('Shinto', 'الشنتو', 'Shinto'),
  silla: wiki('Silla', 'مملكة سيلا', 'Silla'),
  slavs: wiki('Slavs', 'السلاف', 'Slavs'),
  sofala: wiki('Sofala', 'سفالة', 'Sofala'),
  sumer: wiki('Sumer', 'سومر', 'Sumer'),
  tikal: wiki('Tikal', 'تيكال', 'Tikal'),
  translation: wiki('Graeco-Arabic translation movement', 'حركة النقل من اليونانية إلى العربية', 'Graeco-Arabic_translation_movement'),
  vikingExpansion: wiki('Viking expansion', 'توسع الفايكنغ', 'Viking_expansion'),
  vikings: wiki('Vikings', 'الفايكنغ', 'Vikings'),
  volubilis: wiki('Volubilis', 'وليلي', 'Volubilis'),
  yayoi: wiki('Yayoi people', 'شعب اليايوي', 'Yayoi_people'),
  zimbabwe: wiki('Great Zimbabwe', 'زيمبابوي العظمى', 'Great_Zimbabwe'),
  zoroastrianism: wiki('Zoroastrianism', 'الزرادشتية', 'Zoroastrianism'),
} satisfies Record<string, { label: L4; url: string }>

export type WorldSource = keyof typeof WORLD_SOURCES

/** A statement of history and the pages that say it. */
export interface WorldTold {
  t: L4
  s: WorldSource[]
}
const h = (text: L4, ...s: WorldSource[]): WorldTold => ({ t: text, s })

export interface WorldText {
  origin: WorldTold
  history: WorldTold
  culture: WorldTold
  met: WorldTold
  /** What the Qur'an or an authentic hadith says that touches this people. */
  fact?: Fact & { t: L4 }
}

/** Keyed by the id of the civilisation in `WORLD_CORE`. */
export const WORLD_TEXTS: Record<string, WorldText> = {
  mesopotamia: {
    origin: h(
      t(
        'Sumer was settled between about 5500 and 3300 BCE. Most historians think its first people came from West Asia, and its language has no known relative. The Akkadians, then the Babylonians and the Assyrians, spoke Semitic languages, the family of Arabic and Hebrew.',
        'Sumer fut peuplé entre 5500 et 3300 av. J.-C. environ. La plupart des historiens pensent que ses premiers habitants venaient d’Asie de l’Ouest, et sa langue n’a pas de parente connue. Les Akkadiens, puis les Babyloniens et les Assyriens, parlaient des langues sémitiques, la famille de l’arabe et de l’hébreu.',
        'سُكنت سومر بين نحو 5500 و3300 قبل الميلاد. ويرى أكثر المؤرخين أن أهلها الأوائل من غرب آسيا، ولا تُعرف للغتهم قرابة بلغة أخرى. أما الأكديون ثم البابليون والآشوريون فتكلموا لغات سامية، من أسرة العربية والعبرية.',
        'Sumer se pobló entre 5500 y 3300 a. C., aproximadamente. La mayoría de los historiadores cree que sus primeros habitantes venían de Asia Occidental, y su lengua no tiene parientes conocidos. Los acadios, y después los babilonios y los asirios, hablaban lenguas semíticas, la familia del árabe y del hebreo.',
      ),
      'sumer',
      'mesopotamia',
    ),
    history: h(
      t(
        'The oldest written texts come from Uruk and Jemdet Nasr, about 3350 BCE. Sargon of Akkad built a large empire about 2350 BCE. Hammurabi of Babylon left a famous code of laws. Babylon fell to the Persians in 539 BCE.',
        'Les plus anciens textes écrits viennent d’Uruk et de Jemdet Nasr, vers 3350 av. J.-C. Sargon d’Akkad bâtit un vaste empire vers 2350 av. J.-C. Hammurabi de Babylone laissa un célèbre code de lois. Babylone tomba aux mains des Perses en 539 av. J.-C.',
        'أقدم النصوص المكتوبة من أوروك وجمدة نصر، نحو 3350 قبل الميلاد. وأقام سرجون الأكدي دولة واسعة نحو 2350 قبل الميلاد. وترك حمورابي ملك بابل شريعة مشهورة. ثم سقطت بابل في يد الفرس سنة 539 قبل الميلاد.',
        'Los textos escritos más antiguos vienen de Uruk y de Yemdet Nasr, hacia 3350 a. C. Sargón de Acad levantó un gran imperio hacia 2350 a. C. Hammurabi de Babilonia dejó un célebre código de leyes. Babilonia cayó en manos de los persas en 539 a. C.',
      ),
      'mesopotamia',
      'sumer',
      'babylonia',
    ),
    culture: h(
      t(
        'They wrote on clay tablets with wedge-shaped signs, the cuneiform script. They counted in sixties, which gave us the hour of sixty minutes, and Babylonian astronomers could foretell eclipses. They worshipped many gods; Marduk was the chief god of Babylon.',
        'Ils écrivaient sur des tablettes d’argile avec des signes en forme de coins, l’écriture cunéiforme. Ils comptaient par soixante, d’où notre heure de soixante minutes, et les astronomes babyloniens savaient prédire les éclipses. Ils adoraient de nombreux dieux ; Marduk était le dieu suprême de Babylone.',
        'كتبوا على ألواح الطين بعلامات كالمسامير، وهي الكتابة المسمارية. وكان عدّهم بالستين، ومنه جاءت الساعة ذات الستين دقيقة، وعرف فلكيو بابل كيف يتوقعون الكسوف والخسوف. وعبدوا آلهة كثيرة، وكان مردوخ كبير آلهة بابل.',
        'Escribían en tablillas de arcilla con signos en forma de cuña, la escritura cuneiforme. Contaban de sesenta en sesenta, de ahí nuestra hora de sesenta minutos, y los astrónomos babilonios sabían predecir los eclipses. Adoraban a muchos dioses; Marduk era el dios supremo de Babilonia.',
      ),
      'cuneiform',
      'mesopotamia',
      'babylonia',
    ),
    met: h(
      t(
        'After the Muslim conquest of the 7th century the land was known as Iraq. Baghdad later became the centre of a great movement of translation into Arabic.',
        'Après la conquête musulmane du VIIe siècle, le pays fut connu sous le nom d’Irak. Bagdad devint plus tard le centre d’un grand mouvement de traduction vers l’arabe.',
        'عُرفت البلاد باسم العراق بعد الفتح الإسلامي في القرن السابع الميلادي، ثم صارت بغداد مركز حركة كبيرة للنقل إلى العربية.',
        'Tras la conquista musulmana del siglo VII, la tierra se conoció como Irak. Bagdad fue después el centro de un gran movimiento de traducción al árabe.',
      ),
      'mesopotamia',
      'translation',
    ),
    fact: f(
      'quran',
      t(
        'The Qur’an names Babylon once, in the verse about Harut and Marut.',
        'Le Coran nomme Babylone une seule fois, dans le verset sur Harut et Marut.',
        'ذُكرت بابل في القرآن مرة واحدة، في آية هاروت وماروت.',
        'El Corán nombra Babilonia una sola vez, en la aleya sobre Harut y Marut.',
      ),
      '2:102',
    ),
  },

  phoenicians: {
    origin: h(
      t(
        'They were Canaanites of the coast of present-day Lebanon, and spoke a Semitic language. “Phoenicians” is the name the Greeks gave them. According to a study of ancient DNA, the Lebanese of today draw most of their ancestry from a population related to the Canaanites.',
        'C’étaient des Cananéens de la côte de l’actuel Liban, et ils parlaient une langue sémitique. « Phéniciens » est le nom que leur donnèrent les Grecs. Selon une étude d’ADN ancien, les Libanais d’aujourd’hui tirent la plus grande part de leur ascendance d’une population apparentée aux Cananéens.',
        'هم كنعانيون من ساحل لبنان اليوم، ولغتهم سامية، و«الفينيقيون» اسم سماهم به اليونانيون. وتفيد دراسة للحمض النووي القديم أن معظم أصول اللبنانيين اليوم من سكان قريبي الصلة بالكنعانيين.',
        'Eran cananeos de la costa del actual Líbano y hablaban una lengua semítica. «Fenicios» es el nombre que les dieron los griegos. Según un estudio de ADN antiguo, los libaneses de hoy tienen la mayor parte de su ascendencia en una población emparentada con los cananeos.',
      ),
      'phoenicia',
    ),
    history: h(
      t(
        'Their cities were Tyre, Sidon and Byblos. Merchants of Tyre founded Carthage, in Tunisia, about 814 BCE; Rome destroyed it in 146 BCE. In Morocco they settled at Lixus, near Larache, in the 8th or 7th century BCE.',
        'Leurs cités étaient Tyr, Sidon et Byblos. Des marchands de Tyr fondèrent Carthage, en Tunisie, vers 814 av. J.-C. ; Rome la détruisit en 146 av. J.-C. Au Maroc, ils s’établirent à Lixus, près de Larache, au VIIIe ou au VIIe siècle av. J.-C.',
        'مدنهم صور وصيدا وجبيل. وأسس تجار من صور قرطاج في تونس نحو 814 قبل الميلاد، ثم دمرتها روما سنة 146 قبل الميلاد. ونزلوا في المغرب بليكسوس قرب العرائش في القرن الثامن أو السابع قبل الميلاد.',
        'Sus ciudades eran Tiro, Sidón y Biblos. Mercaderes de Tiro fundaron Cartago, en Túnez, hacia 814 a. C.; Roma la destruyó en 146 a. C. En Marruecos se establecieron en Lixus, cerca de Larache, en el siglo VIII o VII a. C.',
      ),
      'phoenicia',
      'carthage',
      'lixus',
    ),
    culture: h(
      t(
        'Their alphabet of 22 consonants is the ancestor of the Greek letters and, through Aramaic, of the Hebrew and Arabic ones. They were famous for their purple cloth. Carthage worshipped Baal Hammon and Tanit.',
        'Leur alphabet de 22 consonnes est l’ancêtre des lettres grecques et, par l’araméen, des lettres hébraïques et arabes. Ils étaient célèbres pour leurs étoffes de pourpre. Carthage adorait Baal Hammon et Tanit.',
        'أبجديتهم من 22 حرفًا صامتًا، وهي أصل الحروف اليونانية، ومنها عن طريق الآرامية الحروف العبرية والعربية. واشتهروا بالقماش الأرجواني. وعبد أهل قرطاج بعل حمون وتانيت.',
        'Su alfabeto de 22 consonantes es el antepasado de las letras griegas y, a través del arameo, de las hebreas y las árabes. Eran famosos por sus telas de púrpura. Cartago adoraba a Baal Hammon y a Tanit.',
      ),
      'phoenicianAlphabet',
      'phoenicia',
      'carthage',
    ),
    met: h(
      t(
        'Lixus was still inhabited after the Islamic conquest. The ruins of a mosque built in Almohad or Marinid times can be seen there.',
        'Lixus était encore habitée après la conquête islamique. On y voit les ruines d’une mosquée bâtie à l’époque almohade ou mérinide.',
        'ظلت ليكسوس مسكونة بعد الفتح الإسلامي، وفيها آثار مسجد بُني في عهد الموحدين أو المرينيين.',
        'Lixus seguía habitada después de la conquista islámica. Allí se ven las ruinas de una mezquita construida en época almohade o meriní.',
      ),
      'lixus',
    ),
    fact: f(
      'quran',
      t(
        'The Prophet Ilyas, peace be upon him, blamed his people for calling upon Ba‘l and leaving the best of creators. The Qur’an does not say that they were Phoenicians.',
        'Le Prophète Ilyas, paix sur lui, reprocha à son peuple d’invoquer Ba‘l et de délaisser le meilleur des créateurs. Le Coran ne dit pas qu’il s’agissait des Phéniciens.',
        'أنكر النبي إلياس عليه السلام على قومه دعاءهم بعلًا وتركهم أحسن الخالقين. ولم يذكر القرآن أنهم الفينيقيون.',
        'El Profeta Ilyas, la paz sea con él, reprochó a su pueblo que invocara a Ba‘l y dejara al mejor de los creadores. El Corán no dice que fueran los fenicios.',
      ),
      '37:123-126',
    ),
  },

  persia: {
    origin: h(
      t(
        'The Persians were settled in Persis, in the south-west of Iran, by the 7th century BCE. Iranian and Indo-Aryan peoples are closely related, and their origin is placed on the steppe north of the Caspian Sea.',
        'Les Perses étaient établis en Perside, dans le sud-ouest de l’Iran, au VIIe siècle av. J.-C. Les peuples iraniens et indo-aryens sont proches parents, et l’on place leur origine dans la steppe au nord de la mer Caspienne.',
        'كان الفرس مستقرين في إقليم فارس، جنوب غرب إيران، بحلول القرن السابع قبل الميلاد. والشعوب الإيرانية والهندية الآرية متقاربة، ويُجعل أصلها في السهوب الواقعة شمال بحر قزوين.',
        'Los persas estaban establecidos en Persis, en el suroeste de Irán, en el siglo VII a. C. Los pueblos iranios e indoarios son parientes cercanos, y su origen se sitúa en la estepa al norte del mar Caspio.',
      ),
      'achaemenid',
      'indoAryan',
    ),
    history: h(
      t(
        'In 550 BCE Cyrus founded the largest empire of its time, with its capital at Pasargadae, and freed the Jews held in Babylon. Alexander overthrew it in 330 BCE. The Sasanians ruled from 224 to 651.',
        'En 550 av. J.-C., Cyrus fonda le plus grand empire de son temps, avec Pasargades pour capitale, et libéra les Juifs retenus à Babylone. Alexandre le renversa en 330 av. J.-C. Les Sassanides régnèrent de 224 à 651.',
        'أسس كورش سنة 550 قبل الميلاد أكبر دولة في زمانها، وعاصمتها باسارغاد، وأطلق اليهود المحتجزين في بابل. وأسقطها الإسكندر سنة 330 قبل الميلاد. ثم حكم الساسانيون من سنة 224م إلى سنة 651م.',
        'En 550 a. C., Ciro fundó el mayor imperio de su tiempo, con capital en Pasargada, y liberó a los judíos retenidos en Babilonia. Alejandro lo derribó en 330 a. C. Los sasánidas reinaron de 224 a 651.',
      ),
      'achaemenid',
      'pasargadae',
      'sasanian',
    ),
    culture: h(
      t(
        'Zoroastrianism honours Ahura Mazda; scholars do not agree on whether to call it monotheism. The Royal Road and its couriers held the empire together. Gondishapur was known for its hospital and its learning.',
        'Le zoroastrisme honore Ahura Mazda ; les spécialistes ne s’accordent pas sur le nom de monothéisme. La Voie royale et ses courriers reliaient l’empire. Gondichapour était connue pour son hôpital et son savoir.',
        'تعظّم الزرادشتية أهورامزدا، ويختلف الباحثون في عدّها توحيدًا. وربط الطريق الملكي وبريده أطراف الدولة. واشتهرت جنديسابور بمستشفاها وعلومها.',
        'El zoroastrismo honra a Ahura Mazda; los estudiosos no están de acuerdo en llamarlo monoteísmo. El Camino Real y sus correos unían el imperio. Gondishapur era conocida por su hospital y su saber.',
      ),
      'zoroastrianism',
      'achaemenid',
      'gondishapur',
    ),
    met: h(
      t(
        'The battle of al-Qadisiyya, in 636 or 637, opened the way to Iran for the Muslims. Sasanian art, architecture, music and literature then passed gradually into Islamic culture.',
        'La bataille d’al-Qadisiyya, en 636 ou 637, ouvrit aux musulmans la route de l’Iran. L’art, l’architecture, la musique et la littérature sassanides passèrent ensuite peu à peu dans la culture islamique.',
        'فتحت معركة القادسية، سنة 636م أو 637م، للمسلمين الطريق إلى إيران. ثم انتقلت فنون الساسانيين وعمارتهم وموسيقاهم وآدابهم شيئًا فشيئًا إلى الثقافة الإسلامية.',
        'La batalla de al-Qadisiyya, en 636 o 637, abrió a los musulmanes el camino de Irán. El arte, la arquitectura, la música y la literatura sasánidas pasaron después poco a poco a la cultura islámica.',
      ),
      'sasanian',
    ),
    fact: f(
      'hadith',
      t(
        'The Prophet ﷺ placed his hand on Salman the Persian and said that if faith were at the Pleiades, men from these people would reach it.',
        'Le Prophète ﷺ posa la main sur Salman le Persan et dit que si la foi était aux Pléiades, des hommes de ce peuple l’atteindraient.',
        'وضع النبي ﷺ يده على سلمان الفارسي وأخبر أن الإيمان لو كان عند الثريا لناله رجال من هؤلاء.',
        'El Profeta ﷺ puso la mano sobre Salman el persa y dijo que, si la fe estuviera en las Pléyades, hombres de este pueblo la alcanzarían.',
      ),
      'bukhari:4897',
    ),
  },

  egypt: {
    origin: h(
      t(
        'Farmers of the Nile valley, united in one kingdom about 3150 BCE. Studies of ancient DNA give conflicting results, and scholars have no consensus on the distant ancestry of the ancient Egyptians.',
        'Des paysans de la vallée du Nil, unis en un royaume vers 3150 av. J.-C. Les études d’ADN ancien donnent des résultats contradictoires, et les spécialistes n’ont pas de consensus sur l’ascendance lointaine des anciens Égyptiens.',
        'هم مزارعو وادي النيل، توحدوا في مملكة واحدة نحو 3150 قبل الميلاد. ونتائج دراسات الحمض النووي القديم متعارضة، ولا إجماع بين الباحثين على الأصول البعيدة للمصريين القدماء.',
        'Campesinos del valle del Nilo, unidos en un reino hacia 3150 a. C. Los estudios de ADN antiguo dan resultados contradictorios, y los estudiosos no tienen consenso sobre la ascendencia lejana de los antiguos egipcios.',
      ),
      'egypt',
    ),
    history: h(
      t(
        'The pyramids of Giza date from the Old Kingdom (2686–2181 BCE). Egypt was at the height of its power under the New Kingdom. Later it was ruled by the Persians, by the Greeks and, from 30 BCE, by Rome.',
        'Les pyramides de Gizeh datent de l’Ancien Empire (2686–2181 av. J.-C.). L’Égypte fut au sommet de sa puissance sous le Nouvel Empire. Elle fut ensuite gouvernée par les Perses, par les Grecs, puis par Rome à partir de 30 av. J.-C.',
        'أهرام الجيزة من عهد الدولة القديمة (2686–2181 قبل الميلاد). وبلغت مصر أوج قوتها في الدولة الحديثة. ثم حكمها الفرس فاليونانيون، ثم روما منذ سنة 30 قبل الميلاد.',
        'Las pirámides de Guiza son del Imperio Antiguo (2686–2181 a. C.). Egipto alcanzó la cumbre de su poder con el Imperio Nuevo. Después la gobernaron los persas, los griegos y, desde 30 a. C., Roma.',
      ),
      'egypt',
    ),
    culture: h(
      t(
        'Hieroglyphs, papyrus, medicine, and great care for the life after death, with many gods. The ancient language lives on as Coptic, in the prayers of the Coptic Church.',
        'Les hiéroglyphes, le papyrus, la médecine, et un grand soin de la vie après la mort, avec de nombreux dieux. L’ancienne langue survit dans le copte, langue de prière de l’Église copte.',
        'الكتابة الهيروغليفية وورق البردي والطب، والعناية الشديدة بالحياة بعد الموت، مع آلهة كثيرة. ولغتهم القديمة باقية في القبطية، لغة الصلاة في الكنيسة القبطية.',
        'Los jeroglíficos, el papiro, la medicina y un gran cuidado de la vida tras la muerte, con muchos dioses. La lengua antigua sobrevive en el copto, lengua de oración de la Iglesia copta.',
      ),
      'egypt',
    ),
    met: h(
      t(
        'The Arab conquest was completed in 642. In the 9th and 10th centuries Dhul-Nun al-Misri and Ibn Wahshiyya wrote about hieroglyphs. Ibn Wahshiyya recognised that some signs stand for sounds; how much he understood is debated.',
        'La conquête arabe s’acheva en 642. Aux IXe et Xe siècles, Dhou an-Noun al-Misri et Ibn Wahshiyya écrivirent sur les hiéroglyphes. Ibn Wahshiyya reconnut que certains signes notent des sons ; ce qu’il en comprit est débattu.',
        'تم الفتح العربي سنة 642م. وفي القرنين التاسع والعاشر الميلاديين كتب ذو النون المصري وابن وحشية عن الهيروغليفية. وأدرك ابن وحشية أن بعض علاماتها تدل على أصوات، وفي مقدار ما فهمه منها خلاف.',
        'La conquista árabe se completó en 642. En los siglos IX y X, Dhu n-Nun al-Misri e Ibn Wahshiyya escribieron sobre los jeroglíficos. Ibn Wahshiyya reconoció que algunos signos representan sonidos; se discute cuánto entendió.',
      ),
      'egypt',
      'hieroglyphs',
    ),
    fact: f(
      'quran',
      t(
        'Yusuf, peace be upon him, was put in charge of the storehouses of the land, and Musa, peace be upon him, was sent to Pharaoh.',
        'Yusuf, paix sur lui, fut chargé des greniers du pays, et Moussa, paix sur lui, fut envoyé à Pharaon.',
        'جُعل يوسف عليه السلام على خزائن الأرض، وأُرسل موسى عليه السلام إلى فرعون.',
        'Yusuf, la paz sea con él, fue puesto al frente de los almacenes del país, y Musa, la paz sea con él, fue enviado a Faraón.',
      ),
      '12:55-56',
      '79:17',
    ),
  },

  kush: {
    origin: h(
      t(
        'A kingdom of Nubia, on the Nile south of Egypt. The city of Kerma was the great power there between 2450 and 1450 BCE. Its people shared customs with Egypt but had their own language and culture.',
        'Un royaume de Nubie, sur le Nil au sud de l’Égypte. La cité de Kerma y fut la grande puissance entre 2450 et 1450 av. J.-C. Son peuple partageait des usages avec l’Égypte, mais avait sa langue et sa culture.',
        'مملكة في النوبة، على النيل جنوب مصر. وكانت مدينة كرمة صاحبة القوة فيها بين 2450 و1450 قبل الميلاد. وشارك أهلها المصريين في عادات، وكانت لهم لغتهم وثقافتهم.',
        'Un reino de Nubia, en el Nilo al sur de Egipto. La ciudad de Kerma fue allí la gran potencia entre 2450 y 1450 a. C. Su gente compartía costumbres con Egipto, pero tenía su propia lengua y su cultura.',
      ),
      'kush',
    ),
    history: h(
      t(
        'In the 8th and 7th centuries BCE its kings ruled Egypt as the 25th dynasty, until the Assyrians drove them out. Meroe became the capital, possibly about 591 BCE. The kingdom broke up in the 4th century, amid drought, revolts and invasions.',
        'Aux VIIIe et VIIe siècles av. J.-C., ses rois gouvernèrent l’Égypte : c’est la 25e dynastie, chassée par les Assyriens. Méroé devint la capitale, peut-être vers 591 av. J.-C. Le royaume se défit au IVe siècle, entre sécheresse, révoltes et invasions.',
        'حكم ملوكها مصر في القرنين الثامن والسابع قبل الميلاد، وهم الأسرة الخامسة والعشرون، حتى أخرجهم الآشوريون. وصارت مروي العاصمة، وربما كان ذلك نحو 591 قبل الميلاد. ثم تفككت المملكة في القرن الرابع الميلادي مع الجفاف والثورات والغزوات.',
        'En los siglos VIII y VII a. C., sus reyes gobernaron Egipto como dinastía XXV, hasta que los asirios los expulsaron. Meroe pasó a ser la capital, quizá hacia 591 a. C. El reino se deshizo en el siglo IV, entre sequía, revueltas e invasiones.',
      ),
      'kush',
    ),
    culture: h(
      t(
        'They had their own script, the Meroitic alphabet, worked iron, and built many of the pyramids seen in Sudan today. They worshipped Amun, as in Egypt. Queen Amanirenas led the war against Roman Egypt.',
        'Ils avaient leur propre écriture, l’alphabet méroïtique, travaillaient le fer et bâtirent beaucoup des pyramides que l’on voit au Soudan. Ils adoraient Amon, comme en Égypte. La reine Amanirenas mena la guerre contre l’Égypte romaine.',
        'كانت لهم كتابتهم الخاصة، وهي الأبجدية المروية، وصنعوا الحديد، وبنوا كثيرًا من الأهرام الباقية في السودان. وعبدوا آمون كما في مصر. وقادت الملكة أماني ريناس الحرب على مصر الرومانية.',
        'Tenían su propia escritura, el alfabeto meroítico, trabajaban el hierro y construyeron muchas de las pirámides que hoy se ven en Sudán. Adoraban a Amón, como en Egipto. La reina Amanirenas dirigió la guerra contra el Egipto romano.',
      ),
      'kush',
    ),
    met: h(
      t(
        'Kush had ended before Islam. The Nubian kingdom that followed made a treaty with the Muslims of Egypt in 651–652, the baqt, which lasted nearly seven centuries.',
        'Koush avait disparu avant l’islam. Le royaume nubien qui lui succéda conclut un traité avec les musulmans d’Égypte en 651–652, le baqt, qui dura près de sept siècles.',
        'زالت كوش قبل الإسلام. وعقدت مملكة النوبة التي جاءت بعدها معاهدة مع مسلمي مصر سنة 651–652م، هي معاهدة البقط، فدامت قرابة سبعة قرون.',
        'Kush había terminado antes del islam. El reino nubio que la siguió firmó un tratado con los musulmanes de Egipto en 651–652, el baqt, que duró casi siete siglos.',
      ),
      'kush',
      'baqt',
    ),
  },

  zimbabwe: {
    origin: h(
      t(
        'The city was built by the ancestors of the Shona, who speak a Bantu language. Bantu languages spread from the highlands between Cameroon and Nigeria, and their speakers reached this area from about 150 BCE. The San had lived there long before.',
        'La cité fut bâtie par les ancêtres des Shona, qui parlent une langue bantoue. Les langues bantoues se sont répandues depuis les hautes terres entre Cameroun et Nigeria, et leurs locuteurs arrivèrent dans la région à partir de 150 av. J.-C. environ. Les San y vivaient bien avant.',
        'بنى المدينة أجداد الشونا، ولغتهم من لغات البانتو. وانتشرت لغات البانتو من المرتفعات بين الكاميرون ونيجيريا، ووصل المتكلمون بها إلى هذه المنطقة منذ نحو 150 قبل الميلاد. وكان شعب السان يسكنها قبلهم بزمن طويل.',
        'La ciudad la construyeron los antepasados de los shona, que hablan una lengua bantú. Las lenguas bantúes se extendieron desde las tierras altas entre Camerún y Nigeria, y sus hablantes llegaron a esta zona desde 150 a. C., aproximadamente. Los san vivían allí desde mucho antes.',
      ),
      'zimbabwe',
      'bantu',
    ),
    history: h(
      t(
        'Building began in the 11th century, and the city was the capital of a kingdom from the 13th. It was abandoned in the 16th or 17th century. The white government of Rhodesia pressed archaeologists to deny that Africans had built it; scholars have agreed since the 1950s that they did.',
        'La construction commença au XIe siècle, et la cité fut la capitale d’un royaume à partir du XIIIe. Elle fut abandonnée au XVIe ou au XVIIe siècle. Le gouvernement blanc de Rhodésie pressa les archéologues de nier que des Africains l’avaient bâtie ; les chercheurs s’accordent depuis les années 1950 à dire que ce sont bien eux.',
        'بدأ البناء في القرن الحادي عشر، وصارت المدينة عاصمة مملكة منذ القرن الثالث عشر، ثم هُجرت في القرن السادس عشر أو السابع عشر. وضغطت حكومة البيض في روديسيا على علماء الآثار لينكروا أن الأفارقة بناتها، واتفق الباحثون منذ خمسينيات القرن العشرين على أنهم بناتها.',
        'La construcción empezó en el siglo XI, y la ciudad fue la capital de un reino desde el XIII. Fue abandonada en el siglo XVI o XVII. El gobierno blanco de Rodesia presionó a los arqueólogos para que negaran que la hubieran construido africanos; los estudiosos coinciden desde la década de 1950 en que fueron ellos.',
      ),
      'zimbabwe',
    ),
    culture: h(
      t(
        'Its walls, up to 11 metres high, were raised without mortar. Eight birds carved in soapstone stood on tall pillars. Farming, cattle and gold made its wealth, and the king’s authority was tied to the ancestors and to Mwari, the Shona name for God.',
        'Ses murs, hauts de 11 mètres au plus, furent élevés sans mortier. Huit oiseaux sculptés dans la stéatite se dressaient sur de hauts piliers. L’agriculture, le bétail et l’or firent sa richesse, et l’autorité du roi était liée aux ancêtres et à Mwari, le nom de Dieu chez les Shona.',
        'جدرانها، ويبلغ ارتفاعها 11 مترًا، رُفعت بلا ملاط. وفيها ثمانية طيور منحوتة من الحجر الصابوني على أعمدة عالية. وقامت ثروتها على الزراعة والبقر والذهب، وارتبط سلطان الملك بالأسلاف وبـ«مواري»، وهو اسم الإله عند الشونا.',
        'Sus muros, de hasta 11 metros, se levantaron sin mortero. Ocho aves talladas en esteatita se alzaban sobre altos pilares. La agricultura, el ganado y el oro hicieron su riqueza, y la autoridad del rey estaba unida a los antepasados y a Mwari, el nombre de Dios entre los shona.',
      ),
      'zimbabwe',
    ),
    met: h(
      t(
        'Its gold reached the Indian Ocean through Sofala, a port that the sultan of Kilwa took in the 1180s and joined to the Swahili world. Coins from Arabia have been found in the ruins.',
        'Son or gagnait l’océan Indien par Sofala, un port que le sultan de Kilwa prit dans les années 1180 et rattacha au monde swahili. Des monnaies d’Arabie ont été trouvées dans les ruines.',
        'كان ذهبها يصل إلى المحيط الهندي من ميناء سفالة، الذي أخذه سلطان كلوة في ثمانينيات القرن الثاني عشر وضمه إلى العالم السواحيلي. وعُثر في الآثار على نقود من جزيرة العرب.',
        'Su oro llegaba al océano Índico por Sofala, un puerto que el sultán de Kilwa tomó en la década de 1180 y unió al mundo suajili. En las ruinas se han hallado monedas de Arabia.',
      ),
      'sofala',
      'zimbabwe',
    ),
  },

  india: {
    origin: h(
      t(
        'People have lived in India for about 65,000 years. Groups related to the ancient hunter-gatherers of Iran came later, then speakers of Indo-Aryan languages from Central Asia, after about 2000 BCE. Others, from the east, brought the Munda and Sino-Tibetan languages. The peoples of India mix these roots in different measures.',
        'Des humains vivent en Inde depuis environ 65 000 ans. Vinrent ensuite des groupes apparentés aux anciens chasseurs-cueilleurs d’Iran, puis des locuteurs de langues indo-aryennes venus d’Asie centrale, après 2000 av. J.-C. environ. D’autres, de l’est, apportèrent les langues munda et sino-tibétaines. Les peuples de l’Inde mêlent ces racines à des degrés divers.',
        'يسكن الناس الهند منذ نحو 65 ألف سنة. ثم جاءت جماعات لها صلة بأهل الصيد وجمع الثمار القدماء في إيران، ثم متكلمون باللغات الهندية الآرية من آسيا الوسطى بعد نحو 2000 قبل الميلاد. وجاء آخرون من الشرق بلغات الموندا واللغات الصينية التبتية. وفي شعوب الهند مزيج من هذه الأصول بنسب متفاوتة.',
        'En la India viven seres humanos desde hace unos 65 000 años. Más tarde llegaron grupos emparentados con los antiguos cazadores-recolectores de Irán, y después hablantes de lenguas indoarias de Asia Central, desde 2000 a. C., aproximadamente. Otros, del este, trajeron las lenguas munda y sinotibetanas. Los pueblos de la India mezclan estas raíces en distinta medida.',
      ),
      'peoplingIndia',
      'indoAryan',
    ),
    history: h(
      t(
        'The cities of the Indus flourished from 2600 to 1900 BCE. The Maurya empire (322–185 BCE), with Ashoka, and the Gupta (4th to 6th centuries) united large parts of India. The Delhi Sultanate began in 1206, and the Mughals ruled from the 16th century. British rule ended with the partition of August 1947.',
        'Les cités de l’Indus fleurirent de 2600 à 1900 av. J.-C. L’empire maurya (322–185 av. J.-C.), avec Ashoka, puis les Gupta (IVe–VIe siècle) unirent de grandes parties de l’Inde. Le sultanat de Delhi naquit en 1206, et les Moghols régnèrent à partir du XVIe siècle. La domination britannique prit fin avec la partition d’août 1947.',
        'ازدهرت مدن السند من 2600 إلى 1900 قبل الميلاد. ووحدت دولة ماوريا (322–185 قبل الميلاد)، ومن ملوكها أشوكا، ثم دولة غوبتا (من القرن الرابع إلى السادس الميلادي) أجزاء واسعة من الهند. وقامت سلطنة دلهي سنة 1206م، وحكم المغول منذ القرن السادس عشر. وانتهى الحكم البريطاني بالتقسيم في أغسطس 1947م.',
        'Las ciudades del Indo florecieron de 2600 a 1900 a. C. El imperio maurya (322–185 a. C.), con Ashoka, y los gupta (siglos IV a VI) unieron grandes partes de la India. El sultanato de Delhi nació en 1206, y los mogoles reinaron desde el siglo XVI. El dominio británico terminó con la partición de agosto de 1947.',
      ),
      'indus',
      'historyIndia',
    ),
    culture: h(
      t(
        'The Indus script is still unread. The Vedas, the oldest Hindu texts, date from about 1500 to 500 BCE. Then came Mahavira, teacher of the Jains, and the Buddha. The numerals we use were born in India: al-Khwarizmi wrote about them about 825, al-Kindi about 830, and Europe learned them from the Arabs.',
        'L’écriture de l’Indus n’est toujours pas déchiffrée. Les Védas, les plus anciens textes hindous, datent de 1500 à 500 av. J.-C. environ. Vinrent ensuite Mahavira, maître des jaïns, et le Bouddha. Nos chiffres sont nés en Inde : al-Khwarizmi en parla vers 825, al-Kindi vers 830, et l’Europe les apprit des Arabes.',
        'ما زالت كتابة السند غير مقروءة. والفيدا، أقدم نصوص الهندوس، من نحو 1500 إلى 500 قبل الميلاد. ثم جاء ماهافيرا معلم الجاينية، وبوذا. وفي الهند وُلدت الأرقام التي نستعملها: كتب عنها الخوارزمي نحو 825م والكندي نحو 830م، وأخذتها أوروبا عن العرب.',
        'La escritura del Indo sigue sin descifrarse. Los Vedas, los textos hindúes más antiguos, son de 1500 a 500 a. C., aproximadamente. Después vinieron Mahavira, maestro de los jainistas, y el Buda. Nuestras cifras nacieron en la India: al-Juarizmi escribió sobre ellas hacia 825, al-Kindi hacia 830, y Europa las aprendió de los árabes.',
      ),
      'indus',
      'historyIndia',
      'numerals',
    ),
    met: h(
      t(
        'Arab merchants built mosques on the coast; tradition dates the Cheraman mosque, in Kerala, to 629. Islam reached Sindh in the 8th century. Al-Biruni learned Sanskrit and described India about 1030, with a fairness still praised today. In 2011 India had 172.2 million Muslims, 14.2% of its people.',
        'Des marchands arabes bâtirent des mosquées sur la côte ; la tradition date celle de Cheraman, au Kerala, de 629. L’islam atteignit le Sind au VIIIe siècle. Al-Biruni apprit le sanskrit et décrivit l’Inde vers 1030, avec une impartialité encore louée. En 2011, l’Inde comptait 172,2 millions de musulmans, 14,2 % de sa population.',
        'بنى تجار العرب مساجد على الساحل، ويؤرَّخ مسجد شيرامان في كيرالا، في الرواية المتوارثة، بسنة 629م. ووصل الإسلام إلى السند في القرن الثامن الميلادي. وتعلم البيروني السنسكريتية ووصف الهند نحو سنة 1030م بإنصاف ما زال يُثنى عليه. وفي سنة 2011م كان في الهند 172.2 مليون مسلم، أي 14.2% من سكانها.',
        'Mercaderes árabes construyeron mezquitas en la costa; la tradición fecha la de Cheraman, en Kerala, en 629. El islam llegó a Sind en el siglo VIII. Al-Biruni aprendió sánscrito y describió la India hacia 1030, con una imparcialidad aún elogiada. En 2011 la India tenía 172,2 millones de musulmanes, el 14,2 % de su población.',
      ),
      'islamIndia',
      'biruni',
    ),
  },

  china: {
    origin: h(
      t(
        'The Han, the largest people in the world, trace themselves to the Huaxia, farming tribes of the Yellow River. They spread south in great waves of migration.',
        'Les Han, le peuple le plus nombreux du monde, se rattachent aux Huaxia, tribus paysannes du fleuve Jaune. Ils s’étendirent vers le sud par de grandes vagues de migration.',
        'ينتسب الهان، وهم أكثر شعوب العالم عددًا، إلى الهواشيا، وهي قبائل زراعية على النهر الأصفر. ثم انتشروا جنوبًا في موجات كبيرة من الهجرة.',
        'Los han, el pueblo más numeroso del mundo, se remontan a los huaxia, tribus campesinas del río Amarillo. Se extendieron hacia el sur en grandes oleadas de migración.',
      ),
      'han',
    ),
    history: h(
      t(
        'The oldest known Chinese writing, on oracle bones, dates from about 1250 BCE. Qin Shi Huang united the country in 221 BCE. The Han (202 BCE–220), the Tang (618–907) and the Song (960–1279) were among the great dynasties; the last, the Qing, ended in 1912.',
        'La plus ancienne écriture chinoise connue, sur des os divinatoires, date de 1250 av. J.-C. environ. Qin Shi Huang unifia le pays en 221 av. J.-C. Les Han (202 av. J.-C.–220), les Tang (618–907) et les Song (960–1279) furent parmi les grandes dynasties ; la dernière, les Qing, prit fin en 1912.',
        'أقدم كتابة صينية معروفة منقوشة على عظام العرافة، من نحو 1250 قبل الميلاد. ووحد تشين شي هوانغ البلاد سنة 221 قبل الميلاد. ومن الأسر الكبرى هان (202 قبل الميلاد–220م)، وتانغ (618–907م)، وسونغ (960–1279م)، وانتهت آخرها، وهي تشينغ، سنة 1912م.',
        'La escritura china más antigua conocida, sobre huesos oraculares, es de 1250 a. C., aproximadamente. Qin Shi Huang unió el país en 221 a. C. Los Han (202 a. C.–220), los Tang (618–907) y los Song (960–1279) fueron algunas de las grandes dinastías; la última, la Qing, terminó en 1912.',
      ),
      'historyChina',
    ),
    culture: h(
      t(
        'The teaching of Confucius, Taoism, and Buddhism, which came by the Silk Road. Paper is credited to Cai Lun, of the Han court. Printing with wooden blocks and ships guided by the compass were at their height under the Song.',
        'L’enseignement de Confucius, le taoïsme, et le bouddhisme venu par la route de la soie. Le papier est attribué à Cai Lun, de la cour des Han. L’imprimerie sur planches de bois et les navires guidés par la boussole brillèrent sous les Song.',
        'تعاليم كونفوشيوس، والطاوية، والبوذية التي جاءت من طريق الحرير. ويُنسب الورق إلى تساي لون من بلاط أسرة هان. وازدهرت في عهد سونغ الطباعة بألواح الخشب والسفن التي تهتدي بالبوصلة.',
        'La enseñanza de Confucio, el taoísmo y el budismo, llegado por la Ruta de la Seda. El papel se atribuye a Cai Lun, de la corte Han. La imprenta con planchas de madera y los barcos guiados por la brújula brillaron bajo los Song.',
      ),
      'historyChina',
    ),
    met: h(
      t(
        'Chinese Muslims relate that an envoy of the caliph ‘Uthman came about 651. In the 2020 census China had 25.9 million Muslims, less than 2% of its people. The saying “Seek knowledge, even in China” is famous, but Ibn al-Jawzi judged that it is not authentic from the Prophet ﷺ.',
        'Les musulmans de Chine rapportent la venue d’un envoyé du calife ‘Uthman vers 651. Au recensement de 2020, la Chine comptait 25,9 millions de musulmans, moins de 2 % de sa population. La parole « Cherchez la science, même en Chine » est célèbre, mais Ibn al-Jawzi a jugé qu’elle n’est pas authentique du Prophète ﷺ.',
        'يروي مسلمو الصين قدوم مبعوث من الخليفة عثمان نحو سنة 651م. وأحصى تعداد سنة 2020م في الصين 25.9 مليون مسلم، أي أقل من 2% من سكانها. أما القول المشهور: اطلبوا العلم ولو بالصين، فقال فيه ابن الجوزي: «هذا حديث لا يصح عن رسول الله ﷺ».',
        'Los musulmanes de China cuentan que un enviado del califa ‘Uzman llegó hacia 651. En el censo de 2020 China tenía 25,9 millones de musulmanes, menos del 2 % de su población. El dicho «Buscad el saber, aunque sea en China» es famoso, pero Ibn al-Yawzi juzgó que no es auténtico del Profeta ﷺ.',
      ),
      'islamChina',
      'ibnJawzi',
    ),
  },

  japan: {
    origin: h(
      t(
        'The Japanese have two main roots: the Jōmon, hunter-gatherers of the islands from about 14,000 to 300 BCE, and the Yayoi, rice farmers who came from the mainland. Some studies add a third. Most of the ancestry of the Ainu, in the north, goes back to the Jōmon. The Ryukyuans live in the southern islands.',
        'Les Japonais ont deux racines principales : les Jōmon, chasseurs-cueilleurs des îles de 14 000 à 300 av. J.-C. environ, et les Yayoi, riziculteurs venus du continent. Certaines études en ajoutent une troisième. L’ascendance des Aïnous, au nord, remonte surtout aux Jōmon. Les Ryukyuans vivent dans les îles du sud.',
        'لليابانيين أصلان رئيسان: الجومون، وهم أهل صيد وجمع ثمار سكنوا الجزر من نحو 14000 إلى 300 قبل الميلاد، واليايوي، وهم زراع أرز قدموا من البر الآسيوي. وتضيف بعض الدراسات أصلًا ثالثًا. ومعظم أصول الآينو في الشمال من الجومون. ويسكن الريوكيو جزر الجنوب.',
        'Los japoneses tienen dos raíces principales: los jōmon, cazadores-recolectores de las islas de 14 000 a 300 a. C., aproximadamente, y los yayoi, cultivadores de arroz llegados del continente. Algunos estudios añaden una tercera. La ascendencia de los ainus, en el norte, viene sobre todo de los jōmon. Los ryukyuenses viven en las islas del sur.',
      ),
      'japanese',
      'jomon',
      'yayoi',
      'ainu',
    ),
    history: h(
      t(
        'Nara became the capital in 710, then Kyoto in 794. For centuries the shoguns and the samurai held power. Under the Tokugawa (1600–1868) Japan cut off most contact with the outside world. The emperor Meiji’s restoration, in 1868, began its modern age.',
        'Nara devint la capitale en 710, puis Kyoto en 794. Pendant des siècles, les shoguns et les samouraïs détinrent le pouvoir. Sous les Tokugawa (1600–1868), le Japon coupa presque tout contact avec l’extérieur. La restauration de l’empereur Meiji, en 1868, ouvrit l’époque moderne.',
        'صارت نارا العاصمة سنة 710م، ثم كيوتو سنة 794م. وكان الحكم قرونًا بيد الشوغون والساموراي. وفي عهد توكوغاوا (1600–1868م) قطعت اليابان أكثر صلاتها بالخارج. وبدأ عصرها الحديث بعودة الحكم إلى الإمبراطور ميجي سنة 1868م.',
        'Nara fue la capital en 710 y Kioto desde 794. Durante siglos el poder estuvo en manos de los shogunes y los samuráis. Con los Tokugawa (1600–1868), Japón cortó casi todo contacto con el exterior. La restauración del emperador Meiji, en 1868, abrió su época moderna.',
      ),
      'historyJapan',
    ),
    culture: h(
      t(
        'Shinto honours many spirits, the kami; Buddhism came from the mainland, and most Japanese take part in both. They write with Chinese characters and two scripts of their own, hiragana and katakana. The temple of Hōryū-ji, founded in 607, has the oldest wooden building in the world.',
        'Le shinto honore de nombreux esprits, les kami ; le bouddhisme est venu du continent, et la plupart des Japonais prennent part aux deux. Ils écrivent avec des caractères chinois et deux écritures à eux, les hiragana et les katakana. Le temple de Hōryū-ji, fondé en 607, a le plus ancien bâtiment de bois du monde.',
        'تعظّم الشنتو أرواحًا كثيرة تسمى الكامي، وجاءت البوذية من البر الآسيوي، ويشارك أكثر اليابانيين في الديانتين معًا. ويكتبون بالحروف الصينية وبكتابتين من وضعهم، هما الهيراغانا والكاتاكانا. وفي معبد هوريو، الذي أُسس سنة 607م، أقدم بناء خشبي في العالم.',
        'El sintoísmo honra a muchos espíritus, los kami; el budismo llegó del continente, y la mayoría de los japoneses participa en ambos. Escriben con caracteres chinos y dos escrituras propias, hiragana y katakana. El templo de Hōryū-ji, fundado en 607, tiene el edificio de madera más antiguo del mundo.',
      ),
      'shinto',
      'historyJapan',
    ),
    met: h(
      t(
        'In 1890 the Ottoman ship Ertuğrul was wrecked off Japan, and the Japanese navy took the survivors home. Kotaro Yamaoka embraced Islam in 1909, took the name Omar, and was the first Japanese to make the Hajj. The Tokyo mosque opened on 12 May 1938. In 2025 Japan had about 420,000 Muslims, 0.3% of its people.',
        'En 1890, le navire ottoman Ertuğrul fit naufrage près du Japon, et la marine japonaise ramena les survivants chez eux. Kotaro Yamaoka embrassa l’islam en 1909, prit le nom d’Omar et fut le premier Japonais à faire le hajj. La mosquée de Tokyo ouvrit le 12 mai 1938. En 2025, le Japon comptait environ 420 000 musulmans, 0,3 % de sa population.',
        'غرقت السفينة العثمانية أرطغرل قرب اليابان سنة 1890م، فأعادت البحرية اليابانية الناجين إلى بلادهم. وأسلم كوتارو ياماوكا سنة 1909م وتسمى عمر، وكان أول ياباني يحج. وافتُتح مسجد طوكيو في 12 مايو 1938م. وفي سنة 2025م كان في اليابان نحو 420 ألف مسلم، أي 0.3% من سكانها.',
        'En 1890 el barco otomano Ertuğrul naufragó cerca de Japón, y la marina japonesa llevó a los supervivientes a su país. Kotaro Yamaoka abrazó el islam en 1909, tomó el nombre de Omar y fue el primer japonés que hizo el hayy. La mezquita de Tokio se abrió el 12 de mayo de 1938. En 2025 Japón tenía unos 420 000 musulmanes, el 0,3 % de su población.',
      ),
      'islamJapan',
    ),
  },

  korea: {
    origin: h(
      t(
        'The origin of the Koreans is not well established. Studies look to Northeast Asia, and several of them to the farmers of the West Liao River. Korean is usually counted as a family of its own, and its links with other languages are debated.',
        'L’origine des Coréens n’est pas bien établie. Les études regardent vers l’Asie du Nord-Est, et plusieurs vers les paysans de la rivière Liao occidentale. Le coréen est le plus souvent classé comme une famille à part, et ses liens avec d’autres langues sont débattus.',
        'أصل الكوريين غير محسوم. وتتجه الدراسات إلى شمال شرق آسيا، ويربطه عدد منها بمزارعي نهر لياو الغربي. وتُعد الكورية في الغالب أسرة لغوية مستقلة، وفي صلتها باللغات الأخرى خلاف.',
        'El origen de los coreanos no está bien establecido. Los estudios miran al noreste de Asia, y varios de ellos a los campesinos del río Liao occidental. El coreano suele contarse como una familia aparte, y sus lazos con otras lenguas se discuten.',
      ),
      'koreans',
    ),
    history: h(
      t(
        'Silla (57 BCE–935) allied itself with Tang China and conquered its two rivals, Baekje in 660 and Goguryeo in 668. Goryeo came after it, then the kingdom of Joseon.',
        'Silla (57 av. J.-C.–935) s’allia à la Chine des Tang et conquit ses deux rivaux, Baekje en 660 et Goguryeo en 668. Vinrent ensuite Goryeo, puis le royaume de Joseon.',
        'تحالفت مملكة سيلا (57 قبل الميلاد–935م) مع الصين في عهد تانغ، وأخضعت منافستيها: بايكتشي سنة 660م وغوغوريو سنة 668م. ثم قامت بعدها غوريو، ثم مملكة جوسون.',
        'Silla (57 a. C.–935) se alió con la China de los Tang y conquistó a sus dos rivales, Baekje en 660 y Goguryeo en 668. Después vinieron Goryeo y el reino de Joseon.',
      ),
      'silla',
      'koreans',
    ),
    culture: h(
      t(
        'Buddhism was the state religion of Silla. Chinese characters were hard to learn and fitted Korean badly, so King Sejong had an alphabet made: Hangul, announced in 1443–1444 and published in 1446.',
        'Le bouddhisme était la religion d’État de Silla. Les caractères chinois étaient difficiles à apprendre et convenaient mal au coréen ; le roi Sejong fit donc créer un alphabet, le hangul, annoncé en 1443–1444 et publié en 1446.',
        'كانت البوذية دين الدولة في سيلا. وكانت الحروف الصينية صعبة التعلم قليلة الملاءمة للكورية، فأمر الملك سيجونغ بوضع أبجدية هي الهانغل، أُعلنت في 1443–1444م ونُشرت سنة 1446م.',
        'El budismo era la religión de Estado de Silla. Los caracteres chinos eran difíciles de aprender y se adaptaban mal al coreano, así que el rey Sejong mandó crear un alfabeto, el hangul, anunciado en 1443–1444 y publicado en 1446.',
      ),
      'silla',
      'hangul',
    ),
    met: h(
      t(
        'Geographers of the Muslim world, such as Ibn Khordadbeh and al-Mas‘udi, wrote about Silla. About a hundred Muslims came to Goryeo in 1024. The calendar reform of Joseon drew on the Islamic calendar. South Korea has about 200,000 Muslims, 70 to 80% of them from abroad.',
        'Des géographes du monde musulman, comme Ibn Khordadbeh et al-Mas‘udi, écrivirent sur Silla. Une centaine de musulmans vinrent à Goryeo en 1024. La réforme du calendrier de Joseon s’appuya sur le calendrier islamique. La Corée du Sud compte environ 200 000 musulmans, dont 70 à 80 % d’étrangers.',
        'كتب عن سيلا جغرافيون من العالم الإسلامي، كابن خرداذبه والمسعودي. ووفد نحو مائة مسلم على غوريو سنة 1024م. واستفاد إصلاح التقويم في جوسون من التقويم الإسلامي. وفي كوريا الجنوبية نحو 200 ألف مسلم، 70 إلى 80% منهم من خارجها.',
        'Geógrafos del mundo musulmán, como Ibn Jurdadbih y al-Mas‘udi, escribieron sobre Silla. Un centenar de musulmanes llegó a Goryeo en 1024. La reforma del calendario de Joseon se apoyó en el calendario islámico. Corea del Sur tiene unos 200 000 musulmanes, entre el 70 y el 80 % extranjeros.',
      ),
      'islamKorea',
    ),
  },

  greece: {
    origin: h(
      t(
        'The Mycenaeans, from about 1750 BCE, wrote the oldest Greek we have. A DNA study of 2017 found them close to the Minoans of Crete, with a further share linked to the hunter-gatherers of eastern Europe and Siberia. The Greeks of today resemble them.',
        'Les Mycéniens, à partir de 1750 av. J.-C. environ, écrivirent le plus ancien grec que nous ayons. Une étude d’ADN de 2017 les trouve proches des Minoens de Crète, avec une part liée aux chasseurs-cueilleurs d’Europe orientale et de Sibérie. Les Grecs d’aujourd’hui leur ressemblent.',
        'كتب الموكيانيون، منذ نحو 1750 قبل الميلاد، أقدم ما وصلنا من اليونانية. ووجدت دراسة للحمض النووي سنة 2017م أنهم قريبون من المينويين في كريت، مع نصيب يتصل بأهل الصيد وجمع الثمار في شرق أوروبا وسيبيريا. ويشبههم يونانيو اليوم.',
        'Los micénicos, desde 1750 a. C., aproximadamente, escribieron el griego más antiguo que tenemos. Un estudio de ADN de 2017 los halló cercanos a los minoicos de Creta, con una parte ligada a los cazadores-recolectores de Europa oriental y Siberia. Los griegos de hoy se les parecen.',
      ),
      'mycenae',
    ),
    history: h(
      t(
        'Cities such as Athens and Sparta ruled themselves. Alexander the Great carried Greek power into Asia and died in 323 BCE. Rome became master of Greece in 146 BCE.',
        'Des cités comme Athènes et Sparte se gouvernaient elles-mêmes. Alexandre le Grand porta la puissance grecque en Asie et mourut en 323 av. J.-C. Rome devint maîtresse de la Grèce en 146 av. J.-C.',
        'كانت مدن مثل أثينا وإسبرطة تحكم نفسها. وحمل الإسكندر الأكبر سلطان اليونان إلى آسيا، ومات سنة 323 قبل الميلاد. وصارت اليونان في يد روما سنة 146 قبل الميلاد.',
        'Ciudades como Atenas y Esparta se gobernaban a sí mismas. Alejandro Magno llevó el poder griego a Asia y murió en 323 a. C. Roma se hizo dueña de Grecia en 146 a. C.',
      ),
      'greece',
    ),
    culture: h(
      t(
        'The poems of Homer, philosophy, theatre, mathematics and medicine. They worshipped many gods, with the twelve Olympians at their head from the 6th century BCE.',
        'Les poèmes d’Homère, la philosophie, le théâtre, les mathématiques et la médecine. Ils adoraient de nombreux dieux, avec à leur tête les douze Olympiens à partir du VIe siècle av. J.-C.',
        'أشعار هوميروس، والفلسفة، والمسرح، والرياضيات، والطب. وعبدوا آلهة كثيرة، على رأسها آلهة الأولمب الاثنا عشر منذ القرن السادس قبل الميلاد.',
        'Los poemas de Homero, la filosofía, el teatro, las matemáticas y la medicina. Adoraban a muchos dioses, con los doce olímpicos a la cabeza desde el siglo VI a. C.',
      ),
      'greece',
    ),
    met: h(
      t(
        'From the middle of the 8th century to the end of the 10th, scholars in Baghdad translated Greek science and philosophy into Arabic. Hunayn ibn Ishaq, a Christian Arab of al-Hira, translated more than a hundred books, among them those of the physician Galen.',
        'Du milieu du VIIIe siècle à la fin du Xe, des savants de Bagdad traduisirent en arabe la science et la philosophie grecques. Hunayn ibn Ishaq, Arabe chrétien d’al-Hira, traduisit plus de cent livres, dont ceux du médecin Galien.',
        'من منتصف القرن الثامن إلى أواخر القرن العاشر الميلادي، نقل علماء في بغداد علوم اليونان وفلسفتهم إلى العربية. ونقل حنين بن إسحاق، وهو عربي نصراني من الحيرة، أكثر من مائة كتاب، منها كتب الطبيب جالينوس.',
        'Desde mediados del siglo VIII hasta finales del X, sabios de Bagdad tradujeron al árabe la ciencia y la filosofía griegas. Hunayn ibn Ishaq, árabe cristiano de al-Hira, tradujo más de cien libros, entre ellos los del médico Galeno.',
      ),
      'translation',
      'hunayn',
    ),
  },

  rome: {
    origin: h(
      t(
        'The Latins were one of the Italic peoples, whose languages belong to the Indo-European family. Tradition dates the founding of the town to 753 BCE. Rome also took in the culture of the Etruscans and of the Greeks of southern Italy.',
        'Les Latins étaient l’un des peuples italiques, dont les langues sont de la famille indo-européenne. La tradition date la fondation de la ville de 753 av. J.-C. Rome assimila aussi la culture des Étrusques et des Grecs du sud de l’Italie.',
        'كان اللاتين من الشعوب الإيطالية القديمة، ولغاتها من الأسرة الهندية الأوروبية. ويؤرَّخ تأسيس المدينة، في الرواية المتوارثة، بسنة 753 قبل الميلاد. وأخذت روما أيضًا من ثقافة الإتروسكيين ويونانيي جنوب إيطاليا.',
        'Los latinos eran uno de los pueblos itálicos, cuyas lenguas son de la familia indoeuropea. La tradición fecha la fundación de la ciudad en 753 a. C. Roma asimiló también la cultura de los etruscos y de los griegos del sur de Italia.',
      ),
      'italic',
      'rome',
    ),
    history: h(
      t(
        'Rome was a republic from 509 to 27 BCE, then an empire. The western half fell in 476; the eastern half, ruled from Constantinople, lasted until 1453. Theodosius made Christianity the religion of the state.',
        'Rome fut une république de 509 à 27 av. J.-C., puis un empire. La moitié occidentale tomba en 476 ; la moitié orientale, gouvernée depuis Constantinople, dura jusqu’en 1453. Théodose fit du christianisme la religion de l’État.',
        'كانت روما جمهورية من سنة 509 إلى سنة 27 قبل الميلاد، ثم صارت إمبراطورية. وسقط شطرها الغربي سنة 476م، وبقي شطرها الشرقي، وعاصمته القسطنطينية، إلى سنة 1453م. وجعل ثيودوسيوس النصرانية دين الدولة.',
        'Roma fue una república de 509 a 27 a. C., y luego un imperio. La mitad occidental cayó en 476; la oriental, gobernada desde Constantinopla, duró hasta 1453. Teodosio hizo del cristianismo la religión del Estado.',
      ),
      'rome',
      'romanEmpire',
    ),
    culture: h(
      t(
        'Latin, from which French, Spanish and Italian come. Written law, from the Twelve Tables of 449 BCE to the code of Justinian. Roads and aqueducts, many of which still stand.',
        'Le latin, d’où viennent le français, l’espagnol et l’italien. Le droit écrit, des Douze Tables de 449 av. J.-C. au code de Justinien. Des routes et des aqueducs, dont beaucoup tiennent encore.',
        'اللاتينية، ومنها الفرنسية والإسبانية والإيطالية. والقانون المكتوب، من الألواح الاثني عشر سنة 449 قبل الميلاد إلى مدونة جستنيان. والطرق وقنوات الماء، وكثير منها باقٍ.',
        'El latín, del que vienen el francés, el español y el italiano. El derecho escrito, de las Doce Tablas de 449 a. C. al código de Justiniano. Calzadas y acueductos, muchos de ellos aún en pie.',
      ),
      'rome',
      'romanEmpire',
    ),
    met: h(
      t(
        'Walili (Volubilis), near Meknes, was a town of Amazigh and Romans, lost to Rome about 285. Idris ibn ‘Abdallah settled there in the late 8th century and founded the Idrisid dynasty of Morocco.',
        'Walili (Volubilis), près de Meknès, fut une ville d’Amazighs et de Romains, perdue par Rome vers 285. Idris ibn ‘Abdallah s’y établit à la fin du VIIIe siècle et fonda la dynastie idrisside du Maroc.',
        'كانت وليلي، قرب مكناس، مدينة للأمازيغ والرومان، وخرجت من يد روما نحو سنة 285م. ونزلها إدريس بن عبد الله في أواخر القرن الثامن الميلادي، وأسس دولة الأدارسة في المغرب.',
        'Walili (Volubilis), cerca de Mequinez, fue una ciudad de amaziges y romanos, perdida por Roma hacia 285. Idris ibn ‘Abdallah se estableció allí a finales del siglo VIII y fundó la dinastía idrisí de Marruecos.',
      ),
      'volubilis',
    ),
    fact: f(
      'quran',
      t(
        'The Qur’an speaks of the Rum, the Romans of the East: they had been defeated, and would win again within a few years.',
        'Le Coran parle des Rum, les Romains d’Orient : ils avaient été vaincus, et seraient vainqueurs dans quelques années.',
        'ذكر القرآن الروم، وهم أهل الدولة الرومانية الشرقية: غُلبوا، ثم أخبر أنهم سيَغلبون في بضع سنين.',
        'El Corán habla de los Rum, los romanos de Oriente: habían sido vencidos, y vencerían en unos pocos años.',
      ),
      '30:2-4',
    ),
  },

  celts: {
    origin: h(
      t(
        'Not one people but many, joined by related languages. The usual view places their origin in central Europe in the Bronze Age, with the Hallstatt culture (about 800–500 BCE) and then La Tène; others look to the Atlantic coast or to Gaul. What they shared was language and culture more than ancestry.',
        'Non pas un peuple mais plusieurs, liés par des langues parentes. L’opinion courante place leur origine en Europe centrale à l’âge du bronze, avec la culture de Hallstatt (vers 800–500 av. J.-C.), puis celle de La Tène ; d’autres regardent vers la côte atlantique ou la Gaule. Ils partageaient une langue et une culture plus qu’une ascendance.',
        'ليسوا شعبًا واحدًا بل شعوب تجمعها لغات متقاربة. والرأي الشائع أن أصلهم في وسط أوروبا في العصر البرونزي، مع ثقافة هالشتات (نحو 800–500 قبل الميلاد) ثم لاتين، ويتجه آخرون إلى ساحل الأطلسي أو بلاد الغال. وكان الجامع بينهم اللغة والثقافة أكثر من النسب.',
        'No un pueblo, sino muchos, unidos por lenguas emparentadas. La opinión habitual sitúa su origen en Europa central en la Edad del Bronce, con la cultura de Hallstatt (hacia 800–500 a. C.) y después la de La Tène; otros miran a la costa atlántica o a la Galia. Compartían lengua y cultura más que ascendencia.',
      ),
      'celts',
    ),
    history: h(
      t(
        'The Greek writer Hecataeus was the first to record their name, in 517 BCE. Rome later conquered Gaul and much of Britain. Celtic languages and cultures lived on in Ireland, Scotland, Wales and Brittany.',
        'L’écrivain grec Hécatée fut le premier à noter leur nom, en 517 av. J.-C. Rome conquit ensuite la Gaule et une grande partie de la Bretagne insulaire. Les langues et cultures celtiques se maintinrent en Irlande, en Écosse, au pays de Galles et en Bretagne.',
        'أول من دوّن اسمهم الكاتب اليوناني هيكاتيوس سنة 517 قبل الميلاد. ثم فتحت روما بلاد الغال ومعظم بريطانيا. وبقيت لغاتهم وثقافاتهم في أيرلندا واسكتلندا وويلز وبريتاني.',
        'El escritor griego Hecateo fue el primero en anotar su nombre, en 517 a. C. Roma conquistó después la Galia y gran parte de Britania. Las lenguas y culturas celtas siguieron vivas en Irlanda, Escocia, Gales y Bretaña.',
      ),
      'celts',
    ),
    culture: h(
      t(
        'They worshipped many gods and believed in an afterlife; the druids watched over religion. Scribes of Ireland and Wales wrote down their stories in the Middle Ages. Irish, Scottish Gaelic, Welsh and Breton are still spoken.',
        'Ils adoraient de nombreux dieux et croyaient à une vie après la mort ; les druides veillaient sur la religion. Des scribes d’Irlande et du pays de Galles mirent leurs récits par écrit au Moyen Âge. L’irlandais, le gaélique d’Écosse, le gallois et le breton se parlent encore.',
        'عبدوا آلهة كثيرة وآمنوا بحياة بعد الموت، وقام الدرويد على أمر الدين. ودوّن كتّاب في أيرلندا وويلز حكاياتهم في العصور الوسطى. وما زالت الأيرلندية والغيلية الاسكتلندية والويلزية والبريتانية لغات حية.',
        'Adoraban a muchos dioses y creían en otra vida; los druidas velaban por la religión. Escribas de Irlanda y de Gales pusieron por escrito sus relatos en la Edad Media. El irlandés, el gaélico escocés, el galés y el bretón se hablan todavía.',
      ),
      'celts',
    ),
    met: h(
      t(
        'The geographer al-Idrisi mentions Ireland in his work. The first Muslim known by name in Scotland is Wazir Beg, of Bombay, a student of medicine in Edinburgh in 1858 and 1859. The censuses of 2022 counted 119,872 Muslims in Scotland and 81,930 in the Republic of Ireland.',
        'Le géographe al-Idrisi mentionne l’Irlande dans son œuvre. Le premier musulman connu par son nom en Écosse est Wazir Beg, de Bombay, étudiant en médecine à Édimbourg en 1858 et 1859. Les recensements de 2022 comptent 119 872 musulmans en Écosse et 81 930 en république d’Irlande.',
        'ذكر الجغرافي الإدريسي أيرلندا في كتابه. وأول مسلم معروف باسمه في اسكتلندا هو وزير بيك، من بومباي، وكان طالب طب في إدنبرة سنتي 1858م و1859م. وأحصى تعداد سنة 2022م 119872 مسلمًا في اسكتلندا و81930 في جمهورية أيرلندا.',
        'El geógrafo al-Idrisi menciona Irlanda en su obra. El primer musulmán conocido por su nombre en Escocia es Wazir Beg, de Bombay, estudiante de medicina en Edimburgo en 1858 y 1859. Los censos de 2022 contaron 119 872 musulmanes en Escocia y 81 930 en la República de Irlanda.',
      ),
      'islamIreland',
      'islamScotland',
    ),
  },

  vikings: {
    origin: h(
      t(
        'Vikings were Norse people from what are now Denmark, Norway and Sweden, and spoke Old Norse. A comparison of ancient DNA and archaeology suggests that, for some bands at least, “Viking” was a trade and not a descent.',
        'Les Vikings étaient des gens du Nord, des pays devenus le Danemark, la Norvège et la Suède, et parlaient le vieux norrois. Une comparaison de l’ADN ancien et de l’archéologie suggère que, pour certaines bandes au moins, « viking » était un métier et non une ascendance.',
        'الفايكنغ من أهل الشمال، من البلاد التي صارت الدنمارك والنرويج والسويد، ولغتهم النوردية القديمة. وتشير مقارنة بين الحمض النووي القديم والآثار إلى أن «الفايكنغ» كان عند بعض جماعاتهم على الأقل حرفة لا نسبًا.',
        'Los vikingos eran nórdicos de las tierras que hoy son Dinamarca, Noruega y Suecia, y hablaban nórdico antiguo. Una comparación del ADN antiguo con la arqueología sugiere que, al menos en algunas bandas, «vikingo» era un oficio y no una ascendencia.',
      ),
      'vikings',
    ),
    history: h(
      t(
        'Birka, their trading town in Sweden, was founded about 750. The Viking Age is usually counted from 793, when they destroyed the abbey of Lindisfarne in England, to 1066. They settled Iceland, Greenland and Normandy, and were the first Europeans to reach North America. In the east, as the Rus’, they settled on the rivers between the Baltic and the Black Sea.',
        'Birka, leur ville marchande de Suède, fut fondée vers 750. On compte d’ordinaire l’âge des Vikings de 793, date de la destruction de l’abbaye de Lindisfarne en Angleterre, à 1066. Ils s’établirent en Islande, au Groenland et en Normandie, et furent les premiers Européens à atteindre l’Amérique du Nord. À l’est, sous le nom de Rus’, ils s’établirent sur les fleuves entre la Baltique et la mer Noire.',
        'أُسست بيركا، مدينتهم التجارية في السويد، نحو سنة 750م. ويؤرَّخ عصر الفايكنغ عادة من سنة 793م، حين دمروا دير لينديسفارن في إنجلترا، إلى سنة 1066م. واستقروا في آيسلندا وغرينلاند ونورماندي، وكانوا أول من بلغ أمريكا الشمالية من الأوروبيين. ونزلوا في الشرق، وعُرفوا هناك بالروس، على الأنهار بين بحر البلطيق والبحر الأسود.',
        'Birka, su ciudad mercantil en Suecia, se fundó hacia 750. La época vikinga suele contarse desde 793, cuando destruyeron la abadía de Lindisfarne en Inglaterra, hasta 1066. Se establecieron en Islandia, Groenlandia y Normandía, y fueron los primeros europeos en llegar a América del Norte. En el este, con el nombre de Rus’, se asentaron en los ríos entre el Báltico y el mar Negro.',
      ),
      'birka',
      'vikings',
      'rus',
    ),
    culture: h(
      t(
        'Most of them were farmers, fishermen, craftsmen and traders. They wrote in runes, built fast longships, and worshipped gods such as Odin and Thor, until they became Christians between the 8th and 12th centuries. There is no evidence that they wore horned helmets: that costume appeared in the 19th century.',
        'La plupart étaient paysans, pêcheurs, artisans et marchands. Ils écrivaient en runes, construisaient de rapides navires longs et adoraient des dieux comme Odin et Thor, avant de devenir chrétiens entre le VIIIe et le XIIe siècle. Rien ne prouve qu’ils portaient des casques à cornes : ce costume est apparu au XIXe siècle.',
        'كان أكثرهم فلاحين وصيادين وصناعًا وتجارًا. وكتبوا بالحروف الرونية، وبنوا سفنًا طويلة سريعة، وعبدوا آلهة مثل أودين وثور، ثم تنصروا بين القرنين الثامن والثاني عشر. ولا دليل على أنهم لبسوا خوذات ذات قرون، فهذا الزي ظهر في القرن التاسع عشر.',
        'La mayoría eran campesinos, pescadores, artesanos y mercaderes. Escribían en runas, construían rápidos barcos largos y adoraban a dioses como Odín y Thor, hasta que se hicieron cristianos entre los siglos VIII y XII. No hay pruebas de que llevaran cascos con cuernos: ese traje apareció en el siglo XIX.',
      ),
      'vikings',
      'norseReligion',
    ),
    met: h(
      t(
        'In a great raid in 844 they attacked Lisbon and Seville. On the Volga they sold furs and slaves to Muslim merchants for silver dirhams, which have been found in Birka and Dublin. Ahmad ibn Fadlan, who left Baghdad in 921, met the Rus’ on the Volga and described the burial of one of their chiefs in a ship.',
        'Lors d’un grand raid, en 844, ils attaquèrent Lisbonne et Séville. Sur la Volga, ils vendaient des fourrures et des esclaves aux marchands musulmans contre des dirhams d’argent, retrouvés à Birka et à Dublin. Ahmad ibn Fadlan, parti de Bagdad en 921, rencontra les Rus’ sur la Volga et décrivit les funérailles d’un de leurs chefs dans un navire.',
        'هاجموا في غارة كبيرة سنة 844م لشبونة وإشبيلية. وباعوا على نهر الفولغا الفراء والعبيد لتجار مسلمين بدراهم الفضة، وعُثر على دراهم منها في بيركا ودبلن. ولقي أحمد بن فضلان، الذي خرج من بغداد سنة 921م، الروس على الفولغا، ووصف دفن أحد رؤسائهم في سفينة.',
        'En una gran incursión, en 844, atacaron Lisboa y Sevilla. En el Volga vendían pieles y esclavos a mercaderes musulmanes por dírhams de plata, hallados en Birka y en Dublín. Ahmad ibn Fadlan, que salió de Bagdad en 921, encontró a los Rus’ en el Volga y describió el funeral de uno de sus jefes en un barco.',
      ),
      'vikingExpansion',
      'ibnFadlan',
    ),
  },

  slavs: {
    origin: h(
      t(
        'Peoples joined by related languages, a branch of the Indo-European family. Their first home is debated; most scholars place it in eastern Europe, often in Polesia. A study of 2025 on the DNA of 555 ancient people shows large movements out of eastern Europe from the 6th to the 8th century.',
        'Des peuples liés par des langues parentes, une branche de la famille indo-européenne. Leur premier foyer est débattu ; la plupart des chercheurs le placent en Europe orientale, souvent en Polésie. Une étude de 2025 sur l’ADN de 555 personnes anciennes montre de grands mouvements depuis l’Europe orientale du VIe au VIIIe siècle.',
        'شعوب تجمعها لغات متقاربة، هي فرع من الأسرة الهندية الأوروبية. وموطنهم الأول محل خلاف، ويجعله أكثر الباحثين في شرق أوروبا، وكثير منهم في بوليسيا. وأظهرت دراسة سنة 2025م للحمض النووي لـ555 من القدماء هجرات كبيرة من شرق أوروبا بين القرنين السادس والثامن.',
        'Pueblos unidos por lenguas emparentadas, una rama de la familia indoeuropea. Su primer hogar se discute; la mayoría de los estudiosos lo sitúa en Europa oriental, a menudo en Polesia. Un estudio de 2025 sobre el ADN de 555 personas antiguas muestra grandes movimientos desde Europa oriental entre los siglos VI y VIII.',
      ),
      'slavs',
      'earlySlavs',
    ),
    history: h(
      t(
        'Their name is first written in the 6th century. Today they are counted as East Slavs (Russians, Ukrainians, Belarusians), West Slavs (Poles, Czechs, Slovaks) and South Slavs (Serbs, Croats, Bosniaks, Bulgarians). Vladimir, prince of Kyiv, was baptised about 988 with his people.',
        'Leur nom est écrit pour la première fois au VIe siècle. On distingue aujourd’hui les Slaves de l’Est (Russes, Ukrainiens, Biélorusses), de l’Ouest (Polonais, Tchèques, Slovaques) et du Sud (Serbes, Croates, Bosniaques, Bulgares). Vladimir, prince de Kiev, fut baptisé vers 988 avec son peuple.',
        'أول ما كُتب اسمهم في القرن السادس الميلادي. وهم اليوم سلاف الشرق (الروس والأوكرانيون والبيلاروس)، وسلاف الغرب (البولنديون والتشيك والسلوفاك)، وسلاف الجنوب (الصرب والكروات والبوشناق والبلغار). وتعمّد فلاديمير أمير كييف مع قومه نحو سنة 988م.',
        'Su nombre se escribe por primera vez en el siglo VI. Hoy se distinguen los eslavos orientales (rusos, ucranianos, bielorrusos), los occidentales (polacos, checos, eslovacos) y los meridionales (serbios, croatas, bosníacos, búlgaros). Vladimiro, príncipe de Kiev, se bautizó hacia 988 con su pueblo.',
      ),
      'slavs',
      'earlySlavs',
      'kievChristian',
    ),
    culture: h(
      t(
        'The oldest texts in Old Church Slavonic date from the 9th century. The Orthodox write in Cyrillic, the Catholics in Latin letters. Little is known of their old religion, since many records were destroyed after they became Christians; Perun was the god of thunder.',
        'Les plus anciens textes en vieux slave datent du IXe siècle. Les orthodoxes écrivent en cyrillique, les catholiques en lettres latines. On sait peu de chose de leur ancienne religion, car beaucoup de témoignages furent détruits après leur conversion au christianisme ; Peroun était le dieu du tonnerre.',
        'أقدم النصوص بالسلافية الكنسية القديمة من القرن التاسع الميلادي. ويكتب الأرثوذكس بالحروف الكيريلية، والكاثوليك بالحروف اللاتينية. ولا يُعرف عن دينهم القديم إلا القليل، لأن كثيرًا من آثاره أُتلف بعد تنصرهم، وكان بيرون إله الرعد عندهم.',
        'Los textos más antiguos en antiguo eslavo eclesiástico son del siglo IX. Los ortodoxos escriben en cirílico, los católicos en letras latinas. Se sabe poco de su antigua religión, porque muchos testimonios se destruyeron tras su conversión al cristianismo; Perún era el dios del trueno.',
      ),
      'slavs',
      'earlySlavs',
    ),
    met: h(
      t(
        'Arab writers called them Saqaliba, a word also used for other peoples of Europe. Many were captured and sold as slaves; in Muslim lands they were servants, craftsmen, soldiers and guards of caliphs, and in al-Andalus some became rulers of small states. Today most Bosniaks are Muslims.',
        'Les auteurs arabes les appelaient Saqaliba, un mot employé aussi pour d’autres peuples d’Europe. Beaucoup furent capturés et vendus comme esclaves ; en terre musulmane, ils furent serviteurs, artisans, soldats et gardes des califes, et en al-Andalus certains devinrent princes de petits États. Aujourd’hui, la plupart des Bosniaques sont musulmans.',
        'سماهم كتّاب العرب الصقالبة، وأُطلق اللفظ أيضًا على غيرهم من أهل أوروبا. وأُسر كثير منهم وبيعوا عبيدًا، فكانوا في بلاد المسلمين خدمًا وصناعًا وجندًا وحرسًا للخلفاء، وصار بعضهم في الأندلس من ملوك الطوائف. وأكثر البوشناق اليوم مسلمون.',
        'Los autores árabes los llamaban saqaliba, palabra usada también para otros pueblos de Europa. Muchos fueron capturados y vendidos como esclavos; en tierras musulmanas fueron sirvientes, artesanos, soldados y guardias de los califas, y en al-Ándalus algunos llegaron a ser reyes de taifas. Hoy la mayoría de los bosníacos son musulmanes.',
      ),
      'saqaliba',
      'slavs',
    ),
  },

  maya: {
    origin: h(
      t(
        'They descend from the first peoples of the Americas, whose ancestors came from Asia by way of the Bering Strait, according to most anthropologists. “Maya” is a modern name for many peoples who had no single state and no common name.',
        'Ils descendent des premiers peuples des Amériques, dont les ancêtres vinrent d’Asie par le détroit de Béring, selon la plupart des anthropologues. « Mayas » est un nom moderne pour de nombreux peuples sans État unique ni nom commun.',
        'ينحدرون من أوائل شعوب الأمريكتين، الذين قدم أجدادهم من آسيا عن طريق مضيق بيرنغ، كما يرى أكثر علماء الإنسان. و«المايا» اسم حديث لشعوب كثيرة لم تكن لها دولة واحدة ولا اسم جامع.',
        'Descienden de los primeros pueblos de América, cuyos antepasados llegaron de Asia por el estrecho de Bering, según la mayoría de los antropólogos. «Mayas» es un nombre moderno para muchos pueblos que no tenían un solo Estado ni un nombre común.',
      ),
      'indigenousAmericas',
      'mayaPeoples',
    ),
    history: h(
      t(
        'The first Maya cities grew up about 750 BCE. The Classic period, from about 250 to 900, was the age of great cities such as Tikal; then many cities of the centre were abandoned. The last free city, Nojpetén, fell to the Spanish in 1697. At the start of this century about seven million Maya lived in the region.',
        'Les premières cités mayas naquirent vers 750 av. J.-C. L’époque classique, de 250 à 900 environ, fut celle de grandes cités comme Tikal ; puis beaucoup de cités du centre furent abandonnées. La dernière cité libre, Nojpetén, tomba aux mains des Espagnols en 1697. Au début de ce siècle, environ sept millions de Mayas vivaient dans la région.',
        'نشأت أولى مدن المايا نحو 750 قبل الميلاد. وكان العصر الكلاسيكي، من نحو 250 إلى 900م، زمن مدن كبرى مثل تيكال، ثم هُجرت مدن كثيرة في الوسط. وسقطت آخر مدنهم الحرة، نوخبيتين، في يد الإسبان سنة 1697م. وفي مطلع هذا القرن كان في المنطقة نحو سبعة ملايين من المايا.',
        'Las primeras ciudades mayas nacieron hacia 750 a. C. La época clásica, de 250 a 900, aproximadamente, fue la de grandes ciudades como Tikal; después muchas ciudades del centro fueron abandonadas. La última ciudad libre, Nojpetén, cayó en manos de los españoles en 1697. A comienzos de este siglo vivían en la región unos siete millones de mayas.',
      ),
      'maya',
      'tikal',
      'mayaPeoples',
    ),
    culture: h(
      t(
        'The most developed script of the ancient Americas, linked calendars, astronomy, and one of the oldest known signs for zero. Temples stood on pyramids; there were many gods, and human sacrifice was practised. Maize was at the heart of their food and their stories.',
        'L’écriture la plus élaborée de l’Amérique ancienne, des calendriers liés entre eux, l’astronomie, et l’un des plus anciens signes connus pour le zéro. Les temples se dressaient sur des pyramides ; les dieux étaient nombreux et le sacrifice humain pratiqué. Le maïs était au cœur de leur nourriture et de leurs récits.',
        'أتم كتابة في الأمريكتين القديمتين، وتقاويم مترابطة، وعلم بالفلك، ورمز للصفر من أقدم ما عُرف. وأقاموا المعابد على أهرام، وكانت لهم آلهة كثيرة، ومارسوا التضحية بالبشر. وكانت الذرة عماد طعامهم وحكاياتهم.',
        'La escritura más desarrollada de la América antigua, calendarios enlazados, astronomía y uno de los signos para el cero más antiguos que se conocen. Los templos se alzaban sobre pirámides; había muchos dioses y se practicaba el sacrificio humano. El maíz estaba en el centro de su comida y de sus relatos.',
      ),
      'maya',
    ),
    met: h(
      t(
        'In Chiapas, in Mexico, many Maya had embraced Islam by 1994, more than 700 of them Tzotzil. A mosque named al-Kawthar was built in San Cristóbal de las Casas. In the census of 2020 Mexico had 7,982 Muslims.',
        'Au Chiapas, au Mexique, beaucoup de Mayas avaient embrassé l’islam en 1994, dont plus de 700 Tzotziles. Une mosquée nommée al-Kawthar fut bâtie à San Cristóbal de las Casas. Au recensement de 2020, le Mexique comptait 7 982 musulmans.',
        'أسلم كثير من المايا في ولاية تشياباس بالمكسيك بحلول سنة 1994م، منهم أكثر من 700 من التزوتزيل. وبُني في سان كريستوبال دي لاس كاساس مسجد اسمه الكوثر. وأحصى تعداد سنة 2020م في المكسيك 7982 مسلمًا.',
        'En Chiapas, México, muchos mayas habían abrazado el islam en 1994, entre ellos más de 700 tzotziles. En San Cristóbal de las Casas se construyó una mezquita llamada al-Kawthar. En el censo de 2020 México tenía 7982 musulmanes.',
      ),
      'islamMexico',
    ),
  },

  aztecs: {
    origin: h(
      t(
        'The Aztecs, or Mexica, were one of the Nahua peoples. They told of a first home called Aztlan. Scholars generally agree that the Nahua came to central Mexico from the north-west. Their language is Nahuatl.',
        'Les Aztèques, ou Mexicas, étaient l’un des peuples nahuas. Ils parlaient d’une première patrie nommée Aztlan. Les chercheurs s’accordent en général à dire que les Nahuas vinrent du nord-ouest vers le centre du Mexique. Leur langue est le nahuatl.',
        'الأزتك، أو المكسيكا، من شعوب الناهوا. وكانوا يذكرون موطنًا أول اسمه أزتلان. ويتفق الباحثون عمومًا على أن الناهوا جاؤوا إلى وسط المكسيك من الشمال الغربي. ولغتهم الناواتل.',
        'Los aztecas, o mexicas, eran uno de los pueblos nahuas. Hablaban de una primera patria llamada Aztlán. Los estudiosos coinciden en general en que los nahuas llegaron al centro de México desde el noroeste. Su lengua es el náhuatl.',
      ),
      'aztecs',
      'nahuas',
    ),
    history: h(
      t(
        'In 1325 they founded Tenochtitlan on an island in Lake Texcoco. From 1428 it ruled a large part of the region with two allied cities. Hernán Cortés and his native allies took and destroyed it in 1521.',
        'En 1325, ils fondèrent Tenochtitlan sur une île du lac Texcoco. À partir de 1428, elle domina une grande partie de la région avec deux cités alliées. Hernán Cortés et ses alliés indigènes la prirent et la détruisirent en 1521.',
        'أسسوا سنة 1325م تينوتشتيتلان على جزيرة في بحيرة تيسكوكو. ومنذ سنة 1428م سادت مع مدينتين حليفتين جزءًا كبيرًا من المنطقة. ثم أخذها إرنان كورتيس وحلفاؤه من أهل البلاد ودمروها سنة 1521م.',
        'En 1325 fundaron Tenochtitlan en una isla del lago Texcoco. Desde 1428 dominó gran parte de la región con dos ciudades aliadas. Hernán Cortés y sus aliados indígenas la tomaron y la destruyeron en 1521.',
      ),
      'aztecEmpire',
    ),
    culture: h(
      t(
        'City-states, fields of maize, calendars, and many gods, to whom prisoners of war were sacrificed. Huitzilopochtli was the protector god of the Mexica. About 1.5 million Nahuas still speak Nahuatl.',
        'Des cités-États, des champs de maïs, des calendriers, et de nombreux dieux à qui l’on sacrifiait des prisonniers de guerre. Huitzilopochtli était le dieu protecteur des Mexicas. Environ 1,5 million de Nahuas parlent encore le nahuatl.',
        'مدن مستقلة، وحقول ذرة، وتقاويم، وآلهة كثيرة كانت تُقدَّم لها أسرى الحرب قرابين. وكان ويتزيلوبوتشتلي الإله الحامي للمكسيكا. وما زال نحو 1.5 مليون من الناهوا يتكلمون الناواتل.',
        'Ciudades-Estado, campos de maíz, calendarios y muchos dioses, a los que se sacrificaban prisioneros de guerra. Huitzilopochtli era el dios protector de los mexicas. Cerca de 1,5 millones de nahuas hablan todavía náhuatl.',
      ),
      'aztecs',
      'aztecEmpire',
      'nahuas',
    ),
    met: h(
      t(
        'Esteban, known as Estevanico, was a man of Azemmour, in Morocco. Raised as a Muslim, he was sold as a slave in 1522 and baptised in Spain. One of four survivors of an expedition to Florida in 1528, he crossed the continent, reached Mexico in 1536, and was killed in 1539 while guiding another expedition.',
        'Esteban, dit Estevanico, était un homme d’Azemmour, au Maroc. Élevé en musulman, il fut vendu comme esclave en 1522 et baptisé en Espagne. L’un des quatre survivants d’une expédition en Floride en 1528, il traversa le continent, atteignit le Mexique en 1536, et fut tué en 1539 en guidant une autre expédition.',
        'كان إستيبان، المعروف بإستيبانيكو، من أهل أزمور في المغرب. نشأ مسلمًا، وبيع عبدًا سنة 1522م، وعُمِّد في إسبانيا. وكان أحد أربعة نجوا من حملة إلى فلوريدا سنة 1528م، فعبر القارة وبلغ المكسيك سنة 1536م، وقُتل سنة 1539م وهو دليل لحملة أخرى.',
        'Esteban, llamado Estebanico, era un hombre de Azemmur, en Marruecos. Criado como musulmán, fue vendido como esclavo en 1522 y bautizado en España. Uno de los cuatro supervivientes de una expedición a Florida en 1528, cruzó el continente, llegó a México en 1536 y fue asesinado en 1539, cuando guiaba otra expedición.',
      ),
      'esteban',
    ),
  },

  incas: {
    origin: h(
      t(
        'A people of herders of the Cusco region in the 12th century. Their own stories tell of Manco Cápac and of the Ayar brothers. Peru had known cities long before them: the first, of the Caral–Supe civilisation, is generally dated to about 3500 BCE.',
        'Un peuple de pasteurs de la région de Cuzco au XIIe siècle. Leurs propres récits parlent de Manco Cápac et des frères Ayar. Le Pérou avait connu des cités bien avant eux : la première, de la civilisation de Caral-Supe, est généralement datée de 3500 av. J.-C. environ.',
        'كانوا رعاة في نواحي كوسكو في القرن الثاني عشر. وتذكر حكاياتهم مانكو كاباك والإخوة آيار. وعرفت بيرو المدن قبلهم بزمن طويل، ويؤرَّخ أولها، من حضارة كارال، عادة بنحو 3500 قبل الميلاد.',
        'Un pueblo de pastores de la región del Cuzco en el siglo XII. Sus propios relatos hablan de Manco Cápac y de los hermanos Ayar. El Perú había conocido ciudades mucho antes: la primera, de la civilización de Caral-Supe, suele fecharse hacia 3500 a. C.',
      ),
      'incas',
      'caral',
    ),
    history: h(
      t(
        'From 1438 they brought a large part of western South America under their rule. The Spanish conquest began in 1532, and the last Inca state fell in 1572.',
        'À partir de 1438, ils soumirent une grande partie de l’ouest de l’Amérique du Sud. La conquête espagnole commença en 1532, et le dernier État inca tomba en 1572.',
        'منذ سنة 1438م أدخلوا تحت حكمهم جزءًا كبيرًا من غرب أمريكا الجنوبية. وبدأ الغزو الإسباني سنة 1532م، وسقطت آخر دولة لهم سنة 1572م.',
        'Desde 1438 pusieron bajo su dominio gran parte del oeste de América del Sur. La conquista española empezó en 1532, y el último Estado inca cayó en 1572.',
      ),
      'incas',
    ),
    culture: h(
      t(
        'They had neither the wheel nor a system of writing: accounts were kept on knotted cords, the quipu. They built roads, terraces and fine stonework. The rulers encouraged the worship of Inti, the sun. Quechua, their language, has millions of speakers today, about 5.1 million in Peru.',
        'Ils n’avaient ni la roue ni système d’écriture : les comptes se tenaient sur des cordelettes à nœuds, les quipus. Ils bâtirent des routes, des terrasses et de beaux ouvrages de pierre. Les souverains encourageaient le culte d’Inti, le soleil. Le quechua, leur langue, a aujourd’hui des millions de locuteurs, environ 5,1 millions au Pérou.',
        'لم تكن عندهم عجلة ولا نظام كتابة، بل ضبطوا الحساب بحبال معقودة تسمى الكيبو. وبنوا الطرق والمدرجات الزراعية وأحسنوا البناء بالحجر. وشجع حكامهم عبادة إنتي، وهو الشمس. ولغتهم الكيتشوا يتكلم بها اليوم الملايين، نحو 5.1 مليون في بيرو.',
        'No tenían ni la rueda ni un sistema de escritura: las cuentas se llevaban en cuerdas anudadas, los quipus. Construyeron caminos, terrazas y finas obras de piedra. Los soberanos fomentaban el culto a Inti, el sol. El quechua, su lengua, tiene hoy millones de hablantes, unos 5,1 millones en el Perú.',
      ),
      'incas',
      'quipu',
      'quechua',
    ),
    met: h(
      t(
        'In 1560 the Spanish rulers condemned Lope de la Peña, called a “Moor from Guadalajara”, to prison for life for having practised and spread Islam in Cusco. Palestinian and Lebanese Muslims brought Islam back in the 1940s. Peru has about 2,600 Muslims.',
        'En 1560, les autorités espagnoles condamnèrent Lope de la Peña, dit « Maure de Guadalajara », à la prison à vie pour avoir pratiqué et répandu l’islam à Cuzco. Des musulmans palestiniens et libanais ramenèrent l’islam dans les années 1940. Le Pérou compte environ 2 600 musulmans.',
        'حكم الإسبان سنة 1560م على لوبي دي لا بينيا، ووصفوه بأنه «مورو» من غوادالاخارا، بالسجن المؤبد لأنه عمل بالإسلام ونشره في كوسكو. ثم عاد الإسلام مع مسلمين فلسطينيين ولبنانيين في أربعينيات القرن العشرين. وفي بيرو نحو 2600 مسلم.',
        'En 1560 las autoridades españolas condenaron a Lope de la Peña, llamado «moro de Guadalajara», a prisión perpetua por haber practicado y difundido el islam en el Cuzco. Musulmanes palestinos y libaneses trajeron de nuevo el islam en la década de 1940. El Perú tiene unos 2600 musulmanes.',
      ),
      'islamPeru',
    ),
  },

  polynesians: {
    origin: h(
      t(
        'They belong to the Austronesian peoples, whose languages are traced to Taiwan. Their direct ancestors are thought to be the Lapita people, potters and sailors who appeared in Melanesia about 1500 BCE and mixed with Papuan peoples.',
        'Ils appartiennent aux peuples austronésiens, dont on fait remonter les langues à Taïwan. Leurs ancêtres directs seraient les gens de Lapita, potiers et marins apparus en Mélanésie vers 1500 av. J.-C., qui se mêlèrent à des peuples papous.',
        'هم من الشعوب الأسترونيزية، ويُرجع أصل لغاتها إلى تايوان. ويُظن أن أجدادهم المباشرين أهل ثقافة لابيتا، وهم صناع فخار وملاحون ظهروا في ميلانيزيا نحو 1500 قبل الميلاد واختلطوا بشعوب البابوا.',
        'Pertenecen a los pueblos austronesios, cuyas lenguas se remontan a Taiwán. Se cree que sus antepasados directos fueron las gentes de Lapita, alfareros y marinos que aparecieron en Melanesia hacia 1500 a. C. y se mezclaron con pueblos papúes.',
      ),
      'polynesians',
      'lapita',
    ),
    history: h(
      t(
        'About 700 they set out eastwards again. They reached Hawaii about 900, Easter Island about 1000 and New Zealand about 1200. About 1200 they also met peoples of South America, centuries before the Europeans did.',
        'Vers 700, ils repartirent vers l’est. Ils atteignirent Hawaï vers 900, l’île de Pâques vers 1000 et la Nouvelle-Zélande vers 1200. Vers 1200, ils rencontrèrent aussi des peuples d’Amérique du Sud, des siècles avant les Européens.',
        'رحلوا نحو الشرق من جديد نحو سنة 700م، فبلغوا هاواي نحو 900م، وجزيرة القيامة نحو 1000م، ونيوزيلندا نحو 1200م. ولقوا نحو 1200م أيضًا شعوبًا من أمريكا الجنوبية، قبل الأوروبيين بقرون.',
        'Hacia 700 partieron de nuevo hacia el este. Llegaron a Hawái hacia 900, a la isla de Pascua hacia 1000 y a Nueva Zelanda hacia 1200. Hacia 1200 encontraron también a pueblos de América del Sur, siglos antes que los europeos.',
      ),
      'polynesians',
    ),
    culture: h(
      t(
        'They crossed the ocean in double canoes, guided by the stars, the swells, the winds and the birds, a knowledge handed down by word of mouth. The Māori are the largest of the Polynesian peoples, then the Samoans and the native Hawaiians.',
        'Ils traversaient l’océan sur des pirogues doubles, guidés par les étoiles, la houle, les vents et les oiseaux, un savoir transmis de bouche à oreille. Les Maoris sont le plus nombreux des peuples polynésiens, puis les Samoans et les Hawaïens autochtones.',
        'عبروا المحيط في قوارب مزدوجة، يهتدون بالنجوم والموج والرياح والطيور، وهو علم تناقلوه مشافهة. والماوري أكثر الشعوب البولينيزية عددًا، ثم الساموانيون وأهل هاواي الأصليون.',
        'Cruzaban el océano en canoas dobles, guiados por las estrellas, el oleaje, los vientos y las aves, un saber transmitido de boca en boca. Los maoríes son el más numeroso de los pueblos polinesios, seguidos de los samoanos y los hawaianos nativos.',
      ),
      'polynesianSea',
      'polynesians',
    ),
    met: h(
      t(
        'Islam came late to these islands. In New Zealand the first Muslims were an Indian family who settled in Christchurch in the 1850s. The census of 2018 counted 57,276 Muslims there, 1,116 of them Māori.',
        'L’islam arriva tard dans ces îles. En Nouvelle-Zélande, les premiers musulmans furent une famille indienne établie à Christchurch dans les années 1850. Le recensement de 2018 y compte 57 276 musulmans, dont 1 116 Maoris.',
        'وصل الإسلام متأخرًا إلى هذه الجزر. وكان أول المسلمين في نيوزيلندا أسرة هندية نزلت بكرايستشرش في خمسينيات القرن التاسع عشر. وأحصى تعداد سنة 2018م فيها 57276 مسلمًا، منهم 1116 من الماوري.',
        'El islam llegó tarde a estas islas. En Nueva Zelanda los primeros musulmanes fueron una familia india establecida en Christchurch en la década de 1850. El censo de 2018 contó allí 57 276 musulmanes, 1116 de ellos maoríes.',
      ),
      'islamNewZealand',
    ),
  },

  australians: {
    origin: h(
      t(
        'Their ancestors reached Australia 50,000 to 65,000 years ago. One model has them land in the Kimberley, in the north-west, about 60,000 years ago. They shared one continent with the Papuans, when Australia and New Guinea were a single land.',
        'Leurs ancêtres atteignirent l’Australie il y a 50 000 à 65 000 ans. Un modèle les fait débarquer au Kimberley, dans le nord-ouest, il y a environ 60 000 ans. Ils partageaient un même continent avec les Papous, quand l’Australie et la Nouvelle-Guinée ne faisaient qu’une terre.',
        'بلغ أجدادهم أستراليا قبل 50 ألفًا إلى 65 ألف سنة. ويجعل أحد النماذج نزولهم في كيمبرلي، في الشمال الغربي، قبل نحو 60 ألف سنة. وجمعتهم بالبابوا قارة واحدة حين كانت أستراليا وغينيا الجديدة أرضًا متصلة.',
        'Sus antepasados llegaron a Australia hace entre 50 000 y 65 000 años. Un modelo los hace desembarcar en Kimberley, en el noroeste, hace unos 60 000 años. Compartían un mismo continente con los papúes, cuando Australia y Nueva Guinea eran una sola tierra.',
      ),
      'aboriginal',
    ),
    history: h(
      t(
        'They formed as many as 500 groups, each with its land and its language: more than 250 languages were spoken when the Europeans came. In the census of 2021 there were 944,171 Aboriginal people, 3.7% of the population of Australia.',
        'Ils formèrent jusqu’à 500 groupes, chacun avec sa terre et sa langue : plus de 250 langues étaient parlées à l’arrivée des Européens. Au recensement de 2021, on comptait 944 171 Aborigènes, 3,7 % de la population de l’Australie.',
        'تكونت منهم جماعات بلغت 500 جماعة، لكل منها أرضها ولغتها، وكان عدد لغاتهم أكثر من 250 لغة عند قدوم الأوروبيين. وأحصى تعداد سنة 2021م منهم 944171 نسمة، أي 3.7% من سكان أستراليا.',
        'Formaron hasta 500 grupos, cada uno con su tierra y su lengua: se hablaban más de 250 lenguas cuando llegaron los europeos. En el censo de 2021 había 944 171 aborígenes, el 3,7 % de la población de Australia.',
      ),
      'aboriginal',
    ),
    culture: h(
      t(
        'Dance, stories, song and painting carry the Dreaming, their account of creation, of the land and of its laws. Their cultures are among the oldest continuous ones in the world.',
        'La danse, les récits, le chant et la peinture portent le « Temps du rêve », leur récit de la création, de la terre et de ses lois. Leurs cultures sont parmi les plus anciennes du monde à s’être transmises sans interruption.',
        'ينقلون بالرقص والحكاية والغناء والرسم ما يسمونه «زمن الحلم»، وهو روايتهم لخلق العالم والأرض وشرائعها. وثقافاتهم من أقدم ثقافات العالم المتصلة.',
        'La danza, los relatos, el canto y la pintura llevan el «Tiempo del Sueño», su relato de la creación, de la tierra y de sus leyes. Sus culturas están entre las más antiguas del mundo transmitidas sin interrupción.',
      ),
      'aboriginal',
    ),
    met: h(
      t(
        'From about 1720 fishermen of Makassar, in Indonesia, came to the northern coast for sea cucumbers. Researchers find traces of Islam in songs and ceremonies of the Yolngu people. From the 1860s Muslim camel drivers, called “Afghans”, served the inland and built the country’s first mosques.',
        'À partir de 1720 environ, des pêcheurs de Makassar, en Indonésie, vinrent sur la côte nord pour les concombres de mer. Des chercheurs trouvent des traces d’islam dans des chants et des cérémonies du peuple yolngu. À partir des années 1860, des chameliers musulmans, dits « Afghans », desservirent l’intérieur et bâtirent les premières mosquées du pays.',
        'منذ نحو سنة 1720م كان صيادون من ماكاسار في إندونيسيا يقصدون الساحل الشمالي طلبًا لخيار البحر. ويجد باحثون آثارًا من الإسلام في أغاني شعب يولنغو ومراسمه. ومنذ ستينيات القرن التاسع عشر خدم جمّالون مسلمون، عُرفوا بالأفغان، المناطق الداخلية، وبنوا أول مساجد البلاد.',
        'Desde 1720, aproximadamente, pescadores de Macasar, en Indonesia, llegaban a la costa norte en busca de pepinos de mar. Los investigadores encuentran huellas del islam en cantos y ceremonias del pueblo yolngu. Desde la década de 1860, camelleros musulmanes, llamados «afganos», sirvieron al interior y construyeron las primeras mezquitas del país.',
      ),
      'makassan',
      'afghanCameleers',
    ),
  },
}

/** How a Muslim looks at the other peoples: what the Qur'an says, before any history. */
export const WORLD_PRINCIPLES: { id: string; title: L4; fact: Fact & { t: L4 } }[] = [
  {
    id: 'one_origin',
    title: t('One origin', 'Une seule origine', 'أصل واحد', 'Un solo origen'),
    fact: f(
      'quran',
      t(
        'All people come from one male and one female. Allah made them peoples and tribes so that they may know one another, and the noblest before Him is the most God-fearing.',
        'Tous les humains viennent d’un homme et d’une femme. Allah en a fait des peuples et des tribus pour qu’ils se connaissent, et le plus noble auprès de Lui est le plus pieux.',
        'الناس كلهم من ذكر وأنثى، جعلهم الله شعوبًا وقبائل ليتعارفوا، وأكرمهم عنده أتقاهم.',
        'Todos los seres humanos vienen de un hombre y una mujer. Allah los hizo pueblos y tribus para que se conocieran, y el más noble ante Él es el más piadoso.',
      ),
      '49:13',
      '4:1',
    ),
  },
  {
    id: 'signs',
    title: t('Languages and colours are signs', 'Les langues et les couleurs sont des signes', 'اختلاف الألسنة والألوان آية', 'Las lenguas y los colores son signos'),
    fact: f(
      'quran',
      t(
        'The diversity of languages and colours is among the signs of Allah, with the creation of the heavens and the earth.',
        'La diversité des langues et des couleurs est l’un des signes d’Allah, avec la création des cieux et de la terre.',
        'اختلاف الألسنة والألوان من آيات الله، مع خلق السماوات والأرض.',
        'La diversidad de las lenguas y de los colores es uno de los signos de Allah, junto con la creación de los cielos y de la tierra.',
      ),
      '30:22',
    ),
  },
  {
    id: 'messengers',
    title: t('Every community had a messenger', 'Chaque communauté a eu un messager', 'لكل أمة رسول', 'Cada comunidad tuvo un mensajero'),
    fact: f(
      'quran',
      t(
        'Allah sent a messenger to every community, and did not tell the story of all of them. So this page names no prophet for the Vikings, the Indians or the Japanese: we do not know who was sent to them.',
        'Allah a envoyé un messager à chaque communauté, et n’a pas raconté l’histoire de tous. Cette page ne nomme donc aucun prophète pour les Vikings, les Indiens ou les Japonais : nous ne savons pas qui leur fut envoyé.',
        'بعث الله في كل أمة رسولًا، ولم يقص علينا أخبارهم جميعًا. ولهذا لا تسمي هذه الصفحة نبيًّا للفايكنغ ولا للهنود ولا لليابانيين، فلا نعلم من أُرسل إليهم.',
        'Allah envió un mensajero a cada comunidad y no contó la historia de todos. Por eso esta página no nombra ningún profeta para los vikingos, los indios o los japoneses: no sabemos quién les fue enviado.',
      ),
      '16:36',
      '40:78',
    ),
  },
  {
    id: 'travel',
    title: t('Look, and learn', 'Regarder et apprendre', 'النظر والاعتبار', 'Mirar y aprender'),
    fact: f(
      'quran',
      t(
        'The Qur’an invites people to travel and see what became of those before them, who were stronger and built more. Each community has what it earned, and we are not asked about what they did.',
        'Le Coran invite à parcourir la terre et à voir ce que devinrent ceux d’avant, plus forts et plus grands bâtisseurs. À chaque communauté ce qu’elle a acquis, et nous ne serons pas interrogés sur ce qu’ils faisaient.',
        'يدعو القرآن إلى السير في الأرض والنظر في عاقبة من كانوا قبلنا، وكانوا أشد قوة وأكثر عمارة. ولكل أمة ما كسبت، ولا نُسأل عما كانوا يعملون.',
        'El Corán invita a recorrer la tierra y ver en qué acabaron los de antes, que eran más fuertes y construyeron más. Cada comunidad tiene lo que ganó, y no se nos preguntará por lo que hacían.',
      ),
      '30:9',
      '2:134',
    ),
  },
]

/** Every Qur'an and hadith reference of this file, for `npm run verify:duas` and `npm run audit:content`. */
export const WORLD_REFS: { where: string; r: Ref[] }[] = [
  ...Object.entries(WORLD_TEXTS).flatMap(([id, x]) => (x.fact ? [{ where: `world/${id}/fact`, r: x.fact.r ?? [] }] : [])),
  ...WORLD_PRINCIPLES.map((p) => ({ where: `world/principle/${p.id}`, r: p.fact.r ?? [] })),
]

/** Sentences of a classical book quoted above, with the page that has them ([book, page] on shamela.ws and turath.io). */
export const WORLD_BOOKS: { where: string; ar: string; at: [number, number] }[] = [
  { where: 'world/china/met', ar: 'اطلبوا العلم ولو بالصين', at: [882, 212] },
  { where: 'world/china/met', ar: 'هذا حديث لا يصح عن رسول الله', at: [882, 213] },
]
