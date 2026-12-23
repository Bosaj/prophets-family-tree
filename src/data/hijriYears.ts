// The Hijri years: how the count began, and what happened in many of the years, by period (issue #77).
// Loaded with `/hijri/years`; `/hijri` lists the same events under the month in which they happened.
//
// Rules of this file:
// - A date comes from the page of the book it names (`b`): the sentence is copied from the page, never typed, and
//   `npm run verify:duas` looks for it there. After the books end, a page is linked (`url`).
// - The dates of historians are never called hadith. Where they differ much, the level is `disputed` and the text says so.
// - The Companions are named with respect, and what passed between them is told in one sentence.
// - `m` is given only when the source names the month.
import type { L4, Level, Ref } from './types'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })

export interface BookPage {
  /** Key of BOOKS in sources.ts. */
  book: 'bidaya' | 'istiqsa' | 'dawlaaliyya'
  /** Book and page on shamela.ws. */
  at: [book: number, page: number]
  /** Volume/page of the printed edition. */
  p: string
  ar: string
}
/** Ibn Kathir, al-Bidaya wa al-Nihaya, ed. al-Turki. */
const b = (page: number, p: string, ar: string): BookPage => ({ book: 'bidaya', at: [4445, page], p, ar })
/** An-Nasiri, al-Istiqsa, on Morocco. */
const i = (page: number, p: string, ar: string): BookPage => ({ book: 'istiqsa', at: [6627, page], p, ar })
/** Muhammad Farid, Tarikh ad-Dawla al-‘Aliyya, on the Ottomans. */
const d = (page: number, p: string, ar: string): BookPage => ({ book: 'dawlaaliyya', at: [6638, page], p, ar })
const wiki = (title: string, ar: string, path: string) => ({
  label: t(`Wikipedia: ${title}`, `Wikipedia : ${title} (en anglais)`, `ويكيبيديا، ${ar} (بالإنجليزية)`, `Wikipedia: ${title} (en inglés)`),
  url: `https://en.wikipedia.org/wiki/${path}`,
})

export type EraId = 'makkah' | 'madinah' | 'rashidun' | 'umayyad' | 'abbasid' | 'west' | 'after' | 'near'

export interface YearEvent {
  id: string
  era: EraId
  /** Hijri year; before the Hijra it is negative (-1 is the year before it). */
  y: number
  /** The year is an estimate. */
  about?: true
  m?: number
  title: L4
  text: L4
  l: Level
  r: Ref[]
  b?: BookPage
  url?: { label: L4; url: string }
  more?: { href: string; label: L4 }
}

/* ------------------------------------------------------------------ how the count began */

export const COUNT_STEPS: { id: string; title: L4; text: L4; l: Level; r: Ref[]; b?: BookPage }[] = [
  {
    id: 'from-hijra',
    title: t('Counted from his arrival', 'Comptées depuis son arrivée', 'من مقدمه المدينة', 'Contados desde su llegada'),
    text: t(
      'Sahl ibn Sa‘d said that the Companions did not count from the start of his mission, nor from his death, but from his arrival in Madinah.',
      'Sahl ibn Sa‘d dit que les Compagnons ne comptèrent ni depuis le début de sa mission, ni depuis sa mort, mais depuis son arrivée à Médine.',
      'قال سهل بن سعد: لم يعدّ الصحابة من مبعث النبي ﷺ ولا من وفاته، بل من مقدمه المدينة.',
      'Sahl ibn Sa‘d dijo que los Compañeros no contaron desde el inicio de su misión, ni desde su muerte, sino desde su llegada a Medina.',
    ),
    l: 'hadith',
    r: ['bukhari:3934'],
  },
  {
    id: 'umar',
    title: t('Agreed upon under ‘Umar, in 16 AH', 'Décidé sous ‘Umar, en 16 H', 'اتفقوا عليه في خلافة عمر سنة 16', 'Acordado bajo ‘Umar, en el 16 H'),
    text: t(
      'The Companions agreed on it in the caliphate of ‘Umar, in the year 16; some say 17 or 18.',
      'Les Compagnons s’accordèrent là-dessus sous le califat de ‘Umar, en l’an 16 ; certains disent 17 ou 18.',
      'اتفق عليه الصحابة في خلافة عمر سنة ست عشرة، وقيل: سبع عشرة أو ثماني عشرة.',
      'Los Compañeros lo acordaron en el califato de ‘Umar, en el año 16; algunos dicen 17 o 18.',
    ),
    l: 'tradition',
    r: [],
    b: b(2228, '4/510', 'اتَّفَقَ الصَّحَابَةُ رَضِيَ اللَّهُ عَنْهُمْ فِي سَنَةِ سِتَّ عَشْرَةَ - وَقِيلَ: سَنَةَ سَبْعَ عَشْرَةَ أَوْ ثَمَانِيَ عَشْرَةَ - فِي الدَّوْلَةِ الْعُمَرِيَّةِ عَلَى جَعْلِ ابْتِدَاءِ التَّارِيخِ الْإِسْلَامِيِّ مِنْ سَنَةِ الْهِجْرَةِ'),
  },
  {
    id: 'muharram',
    title: t('Why the year opens with Muharram', 'Pourquoi l’année s’ouvre par Mouharram', 'لماذا تبدأ السنة بالمحرم', 'Por qué el año empieza en Muharram'),
    text: t(
      'He arrived in Rabi‘ al-Awwal, yet the year starts in Muharram: people are then coming home from the Hajj, and it is a sacred month.',
      'Il arriva en Rabi‘ al-Awwal, mais l’année commence en Mouharram : les gens rentrent alors du Hajj, et c’est un mois sacré.',
      'قدم ﷺ في ربيع الأول، لكن السنة تبدأ بالمحرم: فيه ينصرف الناس من حجهم، وهو شهر حرام.',
      'Llegó en Rabi‘ al-Awwal, pero el año empieza en Muharram: la gente vuelve entonces del Hayy, y es un mes sagrado.',
    ),
    l: 'tradition',
    r: [],
    b: b(2229, '4/511', 'الْمُحَرَّمَ فَهُوَ مُنْصَرَفُ النَّاسِ مِنْ حَجِّهِمْ وَهُوَ شَهْرٌ حَرَامٌ. فَاجْتَمَعُوا عَلَى الْمُحَرَّمِ'),
  },
]

/* ------------------------------------------------------------------ the periods */

export const ERAS: { id: EraId; title: L4; years: L4; lead: L4 }[] = [
  {
    id: 'makkah',
    title: t('Before the Hijra: Makkah', 'Avant l’Hégire : La Mecque', 'قبل الهجرة: مكة', 'Antes de la Hégira: La Meca'),
    years: t('53 to 1 before the Hijra', '53 à 1 avant l’Hégire', 'من 53 إلى 1 قبل الهجرة', '53 a 1 antes de la Hégira'),
    lead: t(
      'His birth, the revelation, and thirteen years of calling in Makkah. These years are counted backwards and are estimates.',
      'Sa naissance, la révélation, et treize ans d’appel à La Mecque. Ces années se comptent à rebours et sont des estimations.',
      'مولده ﷺ، ثم الوحي، ثم ثلاث عشرة سنة من الدعوة بمكة. وهذه السنوات محسوبة إلى الوراء على التقريب.',
      'Su nacimiento, la revelación y trece años de llamada en La Meca. Estos años se cuentan hacia atrás y son estimaciones.',
    ),
  },
  {
    id: 'madinah',
    title: t('The Prophet ﷺ in Madinah', 'Le Prophète ﷺ à Médine', 'النبي ﷺ في المدينة', 'El Profeta ﷺ en Medina'),
    years: t('1 to 11 AH, year by year', '1 à 11 H, année par année', 'من 1 إلى 11 هـ، سنة سنة', '1 a 11 H, año por año'),
    lead: t(
      'Ten years in which the community, the prayer in the mosque, the fast and the Hajj took their shape.',
      'Dix ans où la communauté, la prière à la mosquée, le jeûne et le Hajj prirent leur forme.',
      'عشر سنين قامت فيها الجماعة، وصلاة المسجد، والصيام، والحج.',
      'Diez años en que tomaron forma la comunidad, la oración en la mezquita, el ayuno y el Hayy.',
    ),
  },
  {
    id: 'rashidun',
    title: t('The rightly guided caliphs', 'Les califes bien guidés', 'الخلفاء الراشدون', 'Los califas bien guiados'),
    years: t('11 to 41 AH', '11 à 41 H', 'من 11 إلى 41 هـ', '11 a 41 H'),
    lead: t(
      'Abu Bakr, ‘Umar, ‘Uthman and ‘Ali: the Qur’an gathered, the calendar set, and Islam carried from Egypt to Persia.',
      'Abu Bakr, ‘Umar, ‘Uthman et ‘Ali : le Coran rassemblé, le calendrier fixé, et l’islam porté de l’Égypte à la Perse.',
      'أبو بكر وعمر وعثمان وعلي: جُمع القرآن، ووُضع التاريخ، وبلغ الإسلام مصر وفارس.',
      'Abu Bakr, ‘Umar, ‘Uzman y ‘Ali: el Corán reunido, el calendario fijado y el islam llevado de Egipto a Persia.',
    ),
  },
  {
    id: 'umayyad',
    title: t('The Umayyads, from Damascus', 'Les Omeyyades, depuis Damas', 'الدولة الأموية في دمشق', 'Los omeyas, desde Damasco'),
    years: t('41 to 132 AH', '41 à 132 H', 'من 41 إلى 132 هـ', '41 a 132 H'),
    lead: t('Great mosques, the first Muslim coins, and the crossing to al-Andalus.', 'De grandes mosquées, les premières monnaies musulmanes, et le passage en al-Andalus.', 'مساجد جامعة، وأول نقود إسلامية، وعبور إلى الأندلس.', 'Grandes mezquitas, las primeras monedas musulmanas y el paso a al-Ándalus.'),
  },
  {
    id: 'abbasid',
    title: t('The Abbasids and the great imams', 'Les Abbassides et les grands imams', 'الدولة العباسية وكبار الأئمة', 'Los abasíes y los grandes imames'),
    years: t('132 to 339 AH', '132 à 339 H', 'من 132 إلى 339 هـ', '132 a 339 H'),
    lead: t(
      'Baghdad and Fez are built, the four imams teach, and al-Bukhari gathers his Sahih.',
      'Bagdad et Fès sont bâties, les quatre imams enseignent, et al-Boukhari rassemble son Sahih.',
      'بُنيت بغداد وفاس، ودرّس الأئمة الأربعة، وجمع البخاري صحيحه.',
      'Se construyen Bagdad y Fez, enseñan los cuatro imames, y al-Bujari reúne su Sahih.',
    ),
  },
  {
    id: 'west',
    title: t('Cairo, Marrakesh, Jerusalem', 'Le Caire, Marrakech, Jérusalem', 'القاهرة ومراكش والقدس', 'El Cairo, Marrakech, Jerusalén'),
    years: t('358 to 583 AH', '358 à 583 H', 'من 358 إلى 583 هـ', '358 a 583 H'),
    lead: t('Several powers at once; Jerusalem is lost, then regained.', 'Plusieurs pouvoirs à la fois ; Jérusalem est perdue, puis reprise.', 'دول متعددة في وقت واحد، وضاع بيت المقدس ثم عاد.', 'Varios poderes a la vez; Jerusalén se pierde y luego se recupera.'),
  },
  {
    id: 'after',
    title: t('From the Mongols to Wadi al-Makhazin', 'Des Mongols à Oued al-Makhazine', 'من التتار إلى وادي المخازن', 'De los mongoles a Wadi al-Majazin'),
    years: t('654 to 986 AH', '654 à 986 H', 'من 654 إلى 986 هـ', '654 a 986 H'),
    lead: t('Baghdad falls, Constantinople is taken, Granada is lost.', 'Bagdad tombe, Constantinople est prise, Grenade est perdue.', 'سقطت بغداد، وفُتحت القسطنطينية، وضاعت غرناطة.', 'Cae Bagdad, se toma Constantinopla, se pierde Granada.'),
  },
  {
    id: 'near',
    title: t('Close to us', 'Près de nous', 'قريبًا من زماننا', 'Cerca de nosotros'),
    years: t('From 1342 AH to today', 'De 1342 H à aujourd’hui', 'من 1342 هـ إلى اليوم', 'De 1342 H a hoy'),
    lead: t('Two dates of the last century, and the year we are in.', 'Deux dates du siècle dernier, et l’année où nous sommes.', 'تاريخان من القرن الماضي، والسنة التي نحن فيها.', 'Dos fechas del último siglo, y el año en que estamos.'),
  },
]

/* ------------------------------------------------------------------ the events */

export const YEAR_EVENTS: YearEvent[] = [
  // ---- before the Hijra
  {
    id: 'birth', era: 'makkah', y: -53, about: true, m: 3,
    title: t('The birth of the Prophet ﷺ', 'La naissance du Prophète ﷺ', 'مولد النبي ﷺ', 'El nacimiento del Profeta ﷺ'),
    text: t(
      'Most scholars place it in the Year of the Elephant, when Abraha’s army failed to reach the Ka‘bah. It was a Monday; the day of the month is reported in several ways.',
      'La plupart des savants la placent l’année de l’Éléphant, quand l’armée d’Abraha ne put atteindre la Ka‘ba. C’était un lundi ; le jour du mois est rapporté de plusieurs façons.',
      'المشهور عند الجمهور أنه عام الفيل، حين رُدّ جيش أبرهة عن الكعبة. وكان يوم الاثنين، واختُلف في يومه من الشهر.',
      'La mayoría de los sabios lo sitúa en el Año del Elefante, cuando el ejército de Abraha no pudo llegar a la Ka‘ba. Era lunes; el día del mes se transmite de varias maneras.',
    ),
    l: 'tradition', r: ['105:1-5', 'muslim:1162'],
    b: b(1478, '3/377', 'وَكَانَ مَوْلِدُهُ عَلَيْهِ الصَّلَاةُ وَالسَّلَامُ عَامَ الْفِيلِ. وَهَذَا هُوَ الْمَشْهُورُ عَنِ الْجُمْهُورِ'),
  },
  {
    id: 'revelation', era: 'makkah', y: -13, about: true, m: 9,
    title: t('The first revelation', 'La première révélation', 'بدء الوحي', 'La primera revelación'),
    text: t(
      'Jibril came to him in the cave of Hira’ with “Read”. He was forty, and stayed thirteen more years in Makkah. The Qur’an says that it was sent down in Ramadan.',
      'Jibril vint à lui dans la grotte de Hira’ avec « Lis ». Il avait quarante ans, et resta encore treize ans à La Mecque. Le Coran dit qu’il fut descendu en Ramadan.',
      'جاءه جبريل في غار حراء بالأمر بالقراءة، وهو ابن أربعين سنة، ثم مكث بمكة ثلاث عشرة سنة. وأخبر القرآن أنه أُنزل في رمضان.',
      'Yibril vino a él en la cueva de Hira’ con «Lee». Tenía cuarenta años, y permaneció trece más en La Meca. El Corán dice que fue revelado en Ramadán.',
    ),
    l: 'hadith', r: ['bukhari:3', 'bukhari:3902', '96:1-5', '2:185'],
  },
  {
    id: 'abyssinia', era: 'makkah', y: -8, about: true, m: 7,
    title: t('The first emigration, to Abyssinia', 'La première émigration, en Abyssinie', 'الهجرة الأولى إلى الحبشة', 'La primera emigración, a Abisinia'),
    text: t(
      'In the fifth year of the mission, eleven men and four women crossed the sea to a just king, the Negus, to keep their faith.',
      'La cinquième année de la mission, onze hommes et quatre femmes passèrent la mer vers un roi juste, le Négus, pour garder leur foi.',
      'في السنة الخامسة من البعثة عبر أحد عشر رجلًا وأربع نسوة البحر إلى ملك عادل، النجاشي، فرارًا بدينهم.',
      'El quinto año de la misión, once hombres y cuatro mujeres cruzaron el mar hacia un rey justo, el Negus, para guardar su fe.',
    ),
    l: 'tradition', r: [],
    b: b(1883, '4/165', 'أَنَّ خُرُوجَهُمْ إِلَيْهَا فِي رَجَبٍ سَنَةَ خَمْسٍ مِنَ الْبِعْثَةِ، وَأَنَّ أَوَّلَ مَنْ هَاجَرَ مِنْهُمْ أَحَدَ عَشَرَ رَجُلًا وَأَرْبَعُ نِسْوَةٍ'),
  },
  {
    id: 'sorrow', era: 'makkah', y: -3, about: true,
    title: t('Khadijah and Abu Talib die', 'Mort de Khadija et d’Abu Talib', 'وفاة خديجة وأبي طالب', 'Mueren Jadiya y Abu Talib'),
    text: t(
      'His wife, the first to believe, and the uncle who protected him died in the same year, about three years before the Hijra.',
      'Son épouse, la première à croire, et l’oncle qui le protégeait moururent la même année, environ trois ans avant l’Hégire.',
      'ماتت زوجه، أول من آمن به، ومات عمه الذي كان يحميه، في عام واحد، قبل الهجرة بنحو ثلاث سنين.',
      'Su esposa, la primera en creer, y el tío que lo protegía murieron el mismo año, unos tres años antes de la Hégira.',
    ),
    l: 'tradition', r: [],
    b: b(2022, '4/304', 'إِنَّ خَدِيجَةَ وَأَبَا طَالِبٍ هَلَكَا فِي عَامٍ وَاحِدٍ'),
  },
  {
    id: 'isra', era: 'makkah', y: -1, about: true,
    title: t('The Night Journey and the five prayers', 'Le Voyage nocturne et les cinq prières', 'الإسراء والمعراج وفرض الصلوات الخمس', 'El Viaje Nocturno y las cinco oraciones'),
    text: t(
      'The event is certain; its date is not. Az-Zuhri says one year before the Hijra, others sixteen months. Ibn Kathir says that the report naming the 27th of Rajab has no sound chain.',
      'L’événement est certain ; sa date ne l’est pas. Az-Zuhri dit un an avant l’Hégire, d’autres seize mois. Ibn Kathir dit que le récit qui nomme le 27 Rajab n’a pas de chaîne authentique.',
      'الحدث ثابت، أما تاريخه فمختلف فيه: قال الزهري: قبل الهجرة بسنة، وقيل: بستة عشر شهرًا. وذكر ابن كثير أن الحديث الذي يعيّن ليلة السابع والعشرين من رجب لا يصح سنده.',
      'El hecho es cierto; su fecha no. Az-Zuhri dice un año antes de la Hégira, otros dieciséis meses. Ibn Kazir dice que el relato que nombra el 27 de Rayab no tiene cadena auténtica.',
    ),
    l: 'disputed', r: ['17:1', 'bukhari:349'],
    b: b(1987, '4/269', 'أُسَرِي بِرَسُولِ اللَّهِ ﷺ قَبْلَ خُرُوجِهِ إِلَى الْمَدِينَةِ بِسَنَةٍ'),
  },

  // ---- 1 to 11
  {
    id: 'hijra', era: 'madinah', y: 1, m: 3,
    title: t('The Hijra: he reaches Madinah', 'L’Hégire : il arrive à Médine', 'الهجرة: وصوله إلى المدينة', 'La Hégira: llega a Medina'),
    text: t(
      'He left Makkah with Abu Bakr and reached Quba’ on a Monday of Rabi‘ al-Awwal. From this year Muslims count their years.',
      'Il quitta La Mecque avec Abu Bakr et atteignit Quba’ un lundi de Rabi‘ al-Awwal. C’est de cette année que les musulmans comptent leurs années.',
      'خرج من مكة ومعه أبو بكر، ونزل قباء يوم الاثنين من ربيع الأول. ومن هذه السنة يعدّ المسلمون سنيهم.',
      'Salió de La Meca con Abu Bakr y llegó a Quba’ un lunes de Rabi‘ al-Awwal. Desde este año cuentan los musulmanes sus años.',
    ),
    l: 'tradition', r: ['9:40'],
    b: b(2232, '4/514', 'فَقَدِمَ رَسُولُ اللَّهِ ﷺ يَوْمَ الِاثْنَيْنِ قَرِيبًا مِنَ الزَّوَالِ وَقَدِ اشْتَدَّ الضَّحَاءُ. قَالَ الْوَاقِدِيُّ وَغَيْرُهُ: وَذَلِكَ لِلَيْلَتَيْنِ خَلَتَا مِنْ شَهْرِ رَبِيعٍ الْأَوَّلِ'),
  },
  {
    id: 'brothers', era: 'madinah', y: 1,
    title: t('The mosque, and brothers in faith', 'La mosquée, et des frères dans la foi', 'المسجد والمؤاخاة', 'La mezquita, y hermanos en la fe'),
    text: t(
      'His mosque was built, and he made each emigrant the brother of a man of Madinah, who shared his home with him.',
      'Sa mosquée fut bâtie, et il fit de chaque émigré le frère d’un homme de Médine, qui partagea son foyer avec lui.',
      'بُني مسجده ﷺ، وآخى بين المهاجرين والأنصار، فقاسم الأنصار إخوانهم ديارهم.',
      'Se construyó su mezquita, e hizo de cada emigrado el hermano de un hombre de Medina, que compartió con él su hogar.',
    ),
    l: 'tradition', r: ['59:9'],
    b: b(2278, '4/560', 'وَآخَى رَسُولُ اللَّهِ ﷺ بَيْنَ أَصْحَابِهِ مِنَ الْمُهَاجِرِينَ وَالْأَنْصَارِ'),
  },
  {
    id: 'adhan', era: 'madinah', y: 1,
    title: t('The call to prayer', 'L’appel à la prière', 'الأذان', 'La llamada a la oración'),
    text: t(
      '‘Abdullah ibn Zayd heard its words in a dream, and the Prophet ﷺ had Bilal call them out.',
      '‘Abdullah ibn Zayd en entendit les mots en rêve, et le Prophète ﷺ les fit lancer par Bilal.',
      'رأى عبد الله بن زيد ألفاظه في المنام، فأمر النبي ﷺ بلالًا أن ينادي بها.',
      '‘Abdullah ibn Zayd oyó sus palabras en un sueño, y el Profeta ﷺ mandó a Bilal que las proclamara.',
    ),
    l: 'tradition', r: ['abudawud:499'],
    b: b(2291, '4/573', 'فَصْلٌ فِي الْأَذَانِ وَمَشْرُوعِيَّتِهِ عِنْدَ مَقْدَمِ النَّبِيِّ ﷺ الْمَدِينَةَ النَّبَوِيَّةَ'),
  },
  {
    id: 'abwa', era: 'madinah', y: 2, m: 2,
    title: t('Al-Abwa’, the first expedition', 'Al-Abwa’, la première expédition', 'غزوة الأبواء، أول غزوة', 'Al-Abwa’, la primera expedición'),
    text: t('Twelve months after his arrival he went out himself for the first time, and came back without a fight.', 'Douze mois après son arrivée, il sortit lui-même pour la première fois, et revint sans combat.', 'خرج بنفسه أول مرة بعد اثني عشر شهرًا من مقدمه، ورجع ولم يلق كيدًا.', 'Doce meses después de su llegada salió él mismo por primera vez, y volvió sin combate.'),
    l: 'tradition', r: [],
    b: b(2317, '5/22', 'ثُمَّ خَرَجَ رَسُولُ اللَّهِ ﷺ غَازِيًا فِي صَفَرٍ عَلَى رَأْسِ اثْنَيْ عَشَرَ شَهْرًا مِنْ مَقْدَمِهِ الْمَدِينَةَ'),
  },
  {
    id: 'nakhla', era: 'madinah', y: 2, m: 7,
    title: t('Nakhla, and a question about the sacred month', 'Nakhla, et une question sur le mois sacré', 'سرية نخلة والسؤال عن الشهر الحرام', 'Najla, y una pregunta sobre el mes sagrado'),
    text: t(
      'A small troop sent in Rajab killed a man at the edge of the sacred month. A verse answered: fighting in it is grave, and driving people from the Sacred Mosque is graver.',
      'Une petite troupe envoyée en Rajab tua un homme à la limite du mois sacré. Un verset répondit : y combattre est grave, et chasser les gens de la Mosquée sacrée l’est davantage.',
      'بُعثت سرية في رجب فقتلت رجلًا على حدّ الشهر الحرام، فنزلت الآية: القتال فيه كبير، وإخراج أهل المسجد الحرام منه أكبر.',
      'Una pequeña tropa enviada en Rayab mató a un hombre al borde del mes sagrado. Una aleya respondió: combatir en él es grave, y expulsar a la gente de la Mezquita Sagrada lo es más.',
    ),
    l: 'tradition', r: ['2:217'],
    b: b(2331, '5/36', 'وَبَعَثَ رَسُولُ اللَّهِ ﷺ عَبْدَ اللَّهِ بْنَ جَحْشِ بْنِ رِئَابٍ الْأَسَدِيَّ فِي رَجَبٍ'),
    more: { href: '/hijri#sacred', label: t('The four sacred months', 'Les quatre mois sacrés', 'الأشهر الحُرُم', 'Los cuatro meses sagrados') },
  },
  {
    id: 'qibla', era: 'madinah', y: 2, m: 8,
    title: t('The direction of prayer turns to the Ka‘bah', 'La direction de la prière passe à la Ka‘ba', 'تحويل القبلة إلى الكعبة', 'La dirección de la oración pasa a la Ka‘ba'),
    text: t(
      'Until then they prayed towards Jerusalem. Most say it changed in the middle of Sha‘ban; others name Rajab.',
      'Jusque-là on priait vers Jérusalem. La plupart disent que cela changea au milieu de Cha‘ban ; d’autres nomment Rajab.',
      'كانوا يصلون قبلها إلى بيت المقدس. والأكثرون على أنها حُوّلت في نصف شعبان، وقيل: في رجب.',
      'Hasta entonces rezaban hacia Jerusalén. La mayoría dice que cambió a mediados de Sha‘ban; otros nombran Rayab.',
    ),
    l: 'tradition', r: ['2:144', 'bukhari:399'],
    b: b(2340, '5/45', 'وَبِهِ قَالَ الْجُمْهُورُ الْأَعْظَمُ، أَنَّهَا صُرِفَتْ فِي النِّصْفِ مِنْ شَعْبَانَ عَلَى رَأْسِ ثَمَانِيَةَ عَشَرَ شَهْرًا مِنَ الْهِجْرَةِ'),
  },
  {
    id: 'fast', era: 'madinah', y: 2, m: 9,
    title: t('The fast of Ramadan is prescribed', 'Le jeûne de Ramadan est prescrit', 'فرض صيام رمضان', 'Se prescribe el ayuno de Ramadán'),
    text: t('Prescribed in this year, before Badr; it is also said that the order came in Sha‘ban.', 'Prescrit cette année-là, avant Badr ; on dit aussi que l’ordre vint en Cha‘ban.', 'فُرض في هذه السنة قبل بدر، وقيل: فُرض في شعبان منها.', 'Prescrito ese año, antes de Badr; también se dice que la orden llegó en Sha‘ban.'),
    l: 'tradition', r: ['2:183', '2:185'],
    b: b(2347, '5/52', 'وَفِي هَذِهِ السَّنَةِ فُرِضَ صِيَامُ شَهْرِ رَمَضَانَ. وَقَدْ قِيلَ: إِنَّهُ فُرِضَ فِي شَعْبَانَ مِنْهَا'),
  },
  {
    id: 'badr', era: 'madinah', y: 2, m: 9,
    title: t('Badr', 'Badr', 'غزوة بدر', 'Badr'),
    text: t('On 17 Ramadan a small Muslim force beat an army of Makkah about three times its size. The Qur’an calls it the Day of Criterion.', 'Le 17 Ramadan, une petite troupe musulmane battit une armée de La Mecque environ trois fois plus grande. Le Coran l’appelle le Jour du Discernement.', 'في السابع عشر من رمضان نصر الله فئة قليلة على جيش من مكة نحو ثلاثة أضعافها، وسمّاه القرآن يوم الفرقان.', 'El 17 de Ramadán, una pequeña fuerza musulmana venció a un ejército de La Meca unas tres veces mayor. El Corán lo llama el Día del Criterio.'),
    l: 'tradition', r: ['3:123', '8:41', 'muslim:1763'],
    b: b(2828, '5/533', 'فَذَكَرَ غَزْوَةَ بَدْرٍ فِي سَابِعَ عَشَرَ رَمَضَانَ سَنَةَ اثْنَتَيْنِ'),
  },
  {
    id: 'eid', era: 'madinah', y: 2, m: 10,
    title: t('The first prayer of Eid', 'La première prière de l’Aïd', 'أول صلاة عيد', 'La primera oración del Eid'),
    text: t('After the first Ramadan he led the people out to the open prayer ground. The alms of the end of the fast were ordered in the same year.', 'Après le premier Ramadan, il mena les gens prier dehors, au terrain de prière. L’aumône de la fin du jeûne fut ordonnée la même année.', 'بعد أول رمضان خرج بالناس إلى المصلى، وفي هذه السنة أُمر الناس بزكاة الفطر.', 'Tras el primer Ramadán llevó a la gente a rezar al aire libre. La limosna del fin del ayuno se ordenó el mismo año.'),
    l: 'tradition', r: [],
    b: b(2349, '5/54', 'وَفِيهَا صَلَّى النَّبِيُّ ﷺ صَلَاةَ الْعِيدِ، وَخَرَجَ بِالنَّاسِ إِلَى الْمُصَلَّى، فَكَانَ أَوَّلَ صَلَاةِ عِيدٍ صَلَّاهَا'),
  },
  {
    id: 'uhud', era: 'madinah', y: 3, m: 10,
    title: t('Uhud', 'Uhud', 'غزوة أحد', 'Uhud'),
    text: t('Archers left their post, and victory turned into loss. Hamzah, the uncle of the Prophet ﷺ, was among the seventy killed.', 'Des archers quittèrent leur poste, et la victoire tourna en perte. Hamza, l’oncle du Prophète ﷺ, fut parmi les soixante-dix tués.', 'ترك الرماة موضعهم فانقلب النصر إلى مصيبة، واستُشهد سبعون، منهم حمزة عم النبي ﷺ.', 'Unos arqueros dejaron su puesto, y la victoria se volvió pérdida. Hamza, tío del Profeta ﷺ, estuvo entre los setenta muertos.'),
    l: 'tradition', r: ['3:152', 'bukhari:4043', 'bukhari:4072'],
    b: b(2633, '5/338', 'وَكَانَتْ هَذِهِ الْغَزْوَةُ فِي شَوَّالٍ سَنَةَ ثَلَاثٍ'),
  },
  {
    id: 'maunah', era: 'madinah', y: 4, m: 2,
    title: t('Bi’r Ma‘unah: the seventy reciters', 'Bi’r Ma‘ouna : les soixante-dix récitateurs', 'بئر معونة: القراء السبعون', 'Bi’r Ma‘una: los setenta recitadores'),
    text: t('Seventy Companions known as “the reciters” were sent to teach, and were betrayed and killed. He supplicated against the killers for a month in the prayer.', 'Soixante-dix Compagnons appelés « les récitateurs », envoyés pour enseigner, furent trahis et tués. Il invoqua contre les meurtriers pendant un mois dans la prière.', 'بُعث سبعون من الصحابة يُقال لهم القراء، فغُدر بهم وقُتلوا، فدعا النبي ﷺ على قاتليهم شهرًا في الصلاة.', 'Setenta Compañeros llamados «los recitadores», enviados a enseñar, fueron traicionados y muertos. Él invocó contra los asesinos durante un mes en la oración.'),
    l: 'tradition', r: ['bukhari:4088'],
    b: b(2819, '5/524', 'سَرِيَّةُ بِئْرِ مَعُونَةَ وَقَدْ كَانَتْ فِي صَفَرٍ مِنْهَا'),
  },
  {
    id: 'khandaq', era: 'madinah', y: 5, m: 10,
    title: t('The Trench', 'Le Fossé', 'غزوة الخندق', 'El Foso'),
    text: t('Allied tribes besieged Madinah. The Muslims dug a trench, the Prophet ﷺ with them, and a wind sent the besiegers home.', 'Des tribus alliées assiégèrent Médine. Les musulmans creusèrent un fossé, le Prophète ﷺ avec eux, et un vent renvoya les assiégeants.', 'حاصرت الأحزاب المدينة، فحفر المسلمون خندقًا والنبي ﷺ معهم، ثم ردّتهم الريح.', 'Tribus aliadas sitiaron Medina. Los musulmanes cavaron un foso, el Profeta ﷺ con ellos, y un viento hizo marchar a los sitiadores.'),
    l: 'tradition', r: ['33:9', 'bukhari:4101'],
    b: b(2885, '6/9', 'وَقَدْ كَانَتْ غَزْوَةُ الْخَنْدَقِ فِي شَوَّالٍ سَنَةَ خَمْسٍ مِنَ الْهِجْرَةِ'),
  },
  {
    id: 'hudaybiyah', era: 'madinah', y: 6, m: 11,
    title: t('The peace of al-Hudaybiyah', 'La paix d’al-Hudaybiya', 'صلح الحديبية', 'La paz de al-Hudaybiya'),
    text: t('Stopped on the way to ‘Umrah, he signed a truce that seemed hard. The Qur’an called it a clear victory.', 'Arrêté sur le chemin de la ‘Omra, il signa une trêve qui semblait dure. Le Coran l’appela une victoire éclatante.', 'صُدّ عن العمرة فصالح على شروط بدت شديدة، فسمّاه القرآن فتحًا مبينًا.', 'Detenido camino de la ‘Umra, firmó una tregua que parecía dura. El Corán la llamó una victoria manifiesta.'),
    l: 'tradition', r: ['48:1', '48:18', 'bukhari:4172'],
    b: b(3082, '6/206', 'غَزْوَةُ الْحُدَيْبِيَةِ وَقَدْ كَانَتْ فِي ذِي الْقَعْدَةِ سَنَةَ سِتٍّ بِلَا خِلَافٍ'),
  },
  {
    id: 'khaybar', era: 'madinah', y: 7, m: 1,
    title: t('Khaybar', 'Khaybar', 'غزوة خيبر', 'Jaybar'),
    text: t('He set out at the end of Muharram. ‘Ali was given the banner, and the forts were opened.', 'Il partit à la fin de Mouharram. ‘Ali reçut l’étendard, et les forts furent ouverts.', 'خرج إليها في بقية المحرم، وأعطى الراية عليًّا، ففُتحت الحصون.', 'Partió a finales de Muharram. ‘Ali recibió el estandarte, y se abrieron los fuertes.'),
    l: 'tradition', r: ['bukhari:4210'],
    b: b(3125, '6/249', 'ثُمَّ خَرَجَ فِي بَقِيَّةِ الْمُحَرَّمِ إِلَى خَيْبَرَ'),
  },
  {
    id: 'qada', era: 'madinah', y: 7, m: 11,
    title: t('The ‘Umrah made up', 'La ‘Omra rattrapée', 'عمرة القضاء', 'La ‘Umra recuperada'),
    text: t('He entered Makkah in the very month in which he had been stopped the year before.', 'Il entra à La Mecque dans le mois même où on l’avait arrêté l’année d’avant.', 'دخل مكة في الشهر نفسه الذي صُدّ فيه في السنة الماضية.', 'Entró en La Meca en el mismo mes en que lo habían detenido el año anterior.'),
    l: 'tradition', r: ['2:194', '48:27'],
    b: b(3250, '6/374', 'فَدَخَلَ مَكَّةَ فِي ذِي الْقِعْدَةِ، فِي الشَّهْرِ الْحَرَامِ الَّذِي صَدُّوهُ فِيهِ مِنْ سَنَةِ سَبْعٍ'),
  },
  {
    id: 'khalid', era: 'madinah', y: 8, m: 2,
    title: t('Khalid and ‘Amr embrace Islam', 'Khalid et ‘Amr embrassent l’islam', 'إسلام خالد بن الوليد وعمرو بن العاص', 'Jalid y ‘Amr abrazan el islam'),
    text: t('Khalid ibn al-Walid, ‘Amr ibn al-‘As and ‘Uthman ibn Talhah came to Madinah together.', 'Khalid ibn al-Walid, ‘Amr ibn al-‘As et ‘Uthman ibn Talha vinrent ensemble à Médine.', 'قدم خالد بن الوليد وعمرو بن العاص وعثمان بن طلحة المدينة معًا.', 'Jalid ibn al-Walid, ‘Amr ibn al-‘As y ‘Uzman ibn Talha llegaron juntos a Medina.'),
    l: 'tradition', r: [],
    b: b(3284, '6/408', 'وَكَانَ قُدُومُنَا فِي صَفَرٍ سَنَةَ ثَمَانٍ'),
  },
  {
    id: 'mutah', era: 'madinah', y: 8, m: 5,
    title: t('Mu’tah', 'Mu’ta', 'غزوة مؤتة', 'Mu’ta'),
    text: t('Zayd, Ja‘far and Ibn Rawahah fell one after the other. The Prophet ﷺ told Madinah of it, in tears, before the news arrived.', 'Zayd, Ja‘far et Ibn Rawaha tombèrent l’un après l’autre. Le Prophète ﷺ l’annonça à Médine, en larmes, avant que la nouvelle n’arrive.', 'استُشهد زيد ثم جعفر ثم ابن رواحة، ونعاهم النبي ﷺ لأهل المدينة وعيناه تذرفان قبل أن يأتي الخبر.', 'Zayd, Ya‘far e Ibn Rawaha cayeron uno tras otro. El Profeta ﷺ lo anunció en Medina, con lágrimas, antes de que llegara la noticia.'),
    l: 'tradition', r: ['bukhari:4262'],
    b: b(3288, '6/412', 'بَعَثَ رَسُولُ اللَّهِ ﷺ بَعْثَهُ إِلَى مُؤْتَةَ فِي جُمَادَى الْأُولَى مِنْ سَنَةِ ثَمَانٍ'),
  },
  {
    id: 'fath', era: 'madinah', y: 8, m: 9,
    title: t('Makkah opens', 'La Mecque s’ouvre', 'فتح مكة', 'La Meca se abre'),
    text: t('He entered with ten thousand, and struck the idols around the Ka‘bah while reciting that truth has come and falsehood has vanished.', 'Il entra avec dix mille hommes, et frappa les idoles autour de la Ka‘ba en récitant que la vérité est venue et que le faux a disparu.', 'دخلها ومعه عشرة آلاف، وجعل يطعن الأصنام حول الكعبة وهو يتلو أن الحق جاء وأن الباطل زهق.', 'Entró con diez mil hombres, y golpeó los ídolos en torno a la Ka‘ba recitando que ha venido la verdad y se ha disipado la falsedad.'),
    l: 'hadith', r: ['bukhari:4276', 'bukhari:4287', '17:81'],
    b: b(3384, '6/508', 'غَزْوَةُ الْفَتْحِ الْأَعْظَمِ وَكَانَتْ فِي رَمَضَانَ سَنَةَ ثَمَانٍ'),
  },
  {
    id: 'hunayn', era: 'madinah', y: 8, m: 10,
    title: t('Hunayn', 'Hunayn', 'غزوة حنين', 'Hunayn'),
    text: t('The army was proud of its number and gave way at first; then calm came down on them.', 'L’armée était fière de son nombre et céda d’abord ; puis la quiétude descendit sur elle.', 'أعجبتهم كثرتهم فولّوا أول الأمر، ثم أنزل الله سكينته عليهم.', 'El ejército se ufanaba de su número y cedió al principio; luego descendió sobre él la serenidad.'),
    l: 'tradition', r: ['9:25-26'],
    b: b(3503, '7/5', 'أَنَّ خُرُوجَ رَسُولِ اللَّهِ ﷺ إِلَى هَوَازِنَ بَعْدَ الْفَتْحِ فِي خَامِسِ شَوَّالٍ سَنَةَ ثَمَانٍ'),
  },
  {
    id: 'tabuk', era: 'madinah', y: 9, m: 7,
    title: t('Tabuk, his last expedition', 'Tabouk, sa dernière expédition', 'غزوة تبوك، آخر غزواته', 'Tabuk, su última expedición'),
    text: t('A long march in the heat towards the Romans. Ka‘b ibn Malik stayed behind without excuse, told the truth, and was forgiven.', 'Une longue marche dans la chaleur vers les Romains. Ka‘b ibn Malik resta sans excuse, dit la vérité, et fut pardonné.', 'مسير طويل في الحر نحو الروم. وتخلّف كعب بن مالك بلا عذر، فصدق، فتاب الله عليه.', 'Una larga marcha en el calor hacia los romanos. Ka‘b ibn Malik se quedó sin excusa, dijo la verdad y fue perdonado.'),
    l: 'tradition', r: ['9:117-118', 'bukhari:4418'],
    b: b(3643, '7/144', 'سَنَةُ تِسْعٍ مِنَ الْهِجْرَةِ ذِكْرُ غَزْوَةِ تَبُوكَ فِي رَجَبٍ مِنْهَا'),
  },
  {
    id: 'negus', era: 'madinah', y: 9, m: 7,
    title: t('The death of the Negus', 'La mort du Négus', 'وفاة النجاشي', 'La muerte del Negus'),
    text: t('The king who had sheltered the emigrants died in Rajab. The Prophet ﷺ announced it the same day and prayed for him.', 'Le roi qui avait abrité les émigrés mourut en Rajab. Le Prophète ﷺ l’annonça le jour même et pria pour lui.', 'مات في رجب الملك الذي آوى المهاجرين، فنعاه النبي ﷺ يوم موته وصلّى عليه.', 'El rey que había acogido a los emigrados murió en Rayab. El Profeta ﷺ lo anunció el mismo día y rezó por él.'),
    l: 'tradition', r: ['bukhari:1245'],
    b: b(3729, '7/230', 'وَفِي رَجَبٍ مِنْهَا مَاتَ النَّجَاشِيُّ صَاحِبُ الْحَبَشَةِ وَنَعَاهُ رَسُولُ اللَّهِ ﷺ إِلَى النَّاسِ'),
  },
  {
    id: 'delegations', era: 'madinah', y: 9,
    title: t('The Year of Delegations', 'L’Année des délégations', 'سنة الوفود', 'El Año de las Delegaciones'),
    text: t('The tribes of Arabia came to Madinah one after the other, and entered Islam in crowds.', 'Les tribus d’Arabie vinrent à Médine l’une après l’autre, et entrèrent en foule dans l’islam.', 'جاءت وفود العرب إلى المدينة تباعًا، ودخل الناس في الإسلام أفواجًا.', 'Las tribus de Arabia llegaron a Medina una tras otra, y entraron en el islam en multitudes.'),
    l: 'tradition', r: ['110:1-3'],
    b: b(3730, '7/231', 'وَفِيهَا كَانَ قَدُومُ عَامَّةِ وُفُودِ أَحْيَاءِ الْعَرَبِ، وَلِذَلِكَ تُسَمَّى سَنَةُ تِسْعٍ سَنَةَ الْوُفُودِ'),
  },
  {
    id: 'hajj9', era: 'madinah', y: 9, m: 12,
    title: t('Abu Bakr leads the Hajj', 'Abu Bakr conduit le Hajj', 'حج أبي بكر بالناس', 'Abu Bakr dirige el Hayy'),
    text: t('It was announced that after this year no idolater would make the Hajj, and no one would circle the House naked.', 'On annonça qu’après cette année aucun idolâtre ne ferait le Hajj, et que nul ne tournerait nu autour de la Maison.', 'أُذّن في الناس: لا يحج بعد هذا العام مشرك، ولا يطوف بالبيت عريان.', 'Se anunció que después de ese año ningún idólatra haría el Hayy, y nadie daría vueltas desnudo a la Casa.'),
    l: 'tradition', r: ['9:3', 'bukhari:369'],
    b: b(3722, '7/223', 'ثُمَّ بَعَثَ أَبَا بَكْرٍ أَمِيرًا عَلَى الْحَجِّ مِنْ سَنَةِ تِسْعٍ'),
  },
  {
    id: 'farewell', era: 'madinah', y: 10, m: 12,
    title: t('The Farewell Pilgrimage', 'Le Pèlerinage d’adieu', 'حجة الوداع', 'La Peregrinación de Despedida'),
    text: t('His only Hajj after the Hijra. He showed the rites, declared lives and property sacred, and the verse of the completion of the religion came down on the day of ‘Arafah.', 'Son seul Hajj après l’Hégire. Il montra les rites, déclara sacrés les vies et les biens, et le verset de l’achèvement de la religion descendit le jour de ‘Arafa.', 'حجته الوحيدة بعد الهجرة: علّم المناسك، وأعلن حرمة الدماء والأموال، ونزلت آية إكمال الدين يوم عرفة.', 'Su único Hayy tras la Hégira. Enseñó los ritos, declaró sagrados las vidas y los bienes, y la aleya de la perfección de la religión descendió el día de ‘Arafa.'),
    l: 'hadith', r: ['muslim:1218', '5:3', 'bukhari:45'],
    b: b(3903, '7/404', 'وَحَجَّةُ الْوَدَاعِ; لِأَنَّهُ، عَلَيْهِ الصَّلَاةُ وَالسَّلَامُ، وَدَّعَ النَّاسَ فِيهَا، وَلَمْ يَحُجَّ بَعْدَهَا'),
  },
  {
    id: 'death', era: 'madinah', y: 11, m: 3,
    title: t('The Prophet ﷺ dies', 'Mort du Prophète ﷺ', 'وفاة النبي ﷺ', 'Muere el Profeta ﷺ'),
    text: t('On a Monday, in the room of ‘A’ishah. Some say the 2nd of the month, others the 12th. Abu Bakr told the people: Muhammad has died, and Allah is alive and does not die.', 'Un lundi, dans la chambre de ‘A’icha. Certains disent le 2 du mois, d’autres le 12. Abu Bakr dit aux gens : Muhammad est mort, et Allah est vivant et ne meurt pas.', 'يوم الاثنين في حجرة عائشة، قيل: لليلتين خلتا من الشهر، وقيل: لثنتي عشرة. وقال أبو بكر للناس: إن محمدًا قد مات، والله حي لا يموت.', 'Un lunes, en la habitación de ‘A’isha. Unos dicen el día 2 del mes, otros el 12. Abu Bakr dijo a la gente: Muhammad ha muerto, y Allah está vivo y no muere.'),
    l: 'tradition', r: ['3:144', 'bukhari:1242'],
    b: b(4283, '8/106', 'وَتُوُفِّيَ يَوْمَ الِاثْنَيْنِ لِلَيْلَتَيْنِ خَلَتَا مِنْ رَبِيعٍ الْأَوَّلِ سَنَةَ إِحْدَى عَشْرَةَ'),
  },

  // ---- 11 to 41
  {
    id: 'abubakr-caliph', era: 'rashidun', y: 11, m: 3,
    title: t('Abu Bakr becomes caliph', 'Abu Bakr devient calife', 'خلافة أبي بكر الصديق', 'Abu Bakr es califa'),
    text: t('The pledge was given to him in the hall of Banu Sa‘idah, then in the mosque.', 'On lui prêta serment dans la salle des Banu Sa‘ida, puis à la mosquée.', 'بويع في سقيفة بني ساعدة، ثم البيعة العامة في المسجد.', 'Se le juró lealtad en la sala de los Banu Sa‘ida, y luego en la mezquita.'),
    l: 'tradition', r: ['bukhari:3668'],
    b: b(5287, '9/414', 'فَاشْتَغَلَ النَّاسُ بِأَمْرِ بَيْعَةِ أَبِي بَكْرٍ الصِّدِّيقِ فِي سَقِيفَةِ بَنِي سَاعِدَةَ'),
  },
  {
    id: 'quran-gathered', era: 'rashidun', y: 12,
    title: t('The Qur’an is gathered in one place', 'Le Coran est rassemblé en un seul lieu', 'جمع القرآن', 'El Corán se reúne en un solo lugar'),
    text: t('After many reciters fell at al-Yamamah, ‘Umar urged it, and Abu Bakr gave the task to Zayd ibn Thabit.', 'Après la mort de nombreux récitateurs à al-Yamama, ‘Umar y poussa, et Abu Bakr confia la tâche à Zayd ibn Thabit.', 'لما كثر القتل في القراء يوم اليمامة أشار عمر بجمعه، فكلّف أبو بكر زيد بن ثابت.', 'Tras caer muchos recitadores en al-Yamama, ‘Umar lo pidió, y Abu Bakr encargó la tarea a Zayd ibn Zabit.'),
    l: 'tradition', r: ['bukhari:4986'],
    b: b(5409, '9/536', 'فِيهَا أَمَرَ الصِّدِّيقُ زَيْدَ بْنَ ثَابِتٍ أَنْ يَجْمَعَ الْقُرْآنَ مَنِ اللِّخَافِ وَالْعُسُبِ وَصُدُورِ الرِّجَالِ'),
    more: { href: '/quran', label: t('How the Qur’an was preserved', 'Comment le Coran fut préservé', 'كيف حُفظ القرآن', 'Cómo se preservó el Corán') },
  },
  {
    id: 'umar-caliph', era: 'rashidun', y: 13, m: 6,
    title: t('Abu Bakr dies, ‘Umar follows him', 'Abu Bakr meurt, ‘Umar lui succède', 'وفاة أبي بكر وخلافة عمر', 'Muere Abu Bakr, le sucede ‘Umar'),
    text: t('Abu Bakr died after two years as caliph and was buried beside the Prophet ﷺ.', 'Abu Bakr mourut après deux ans de califat et fut enterré près du Prophète ﷺ.', 'توفي أبو بكر بعد سنتين من الخلافة، ودُفن إلى جنب النبي ﷺ.', 'Abu Bakr murió tras dos años de califato y fue enterrado junto al Profeta ﷺ.'),
    l: 'tradition', r: [],
    b: b(5447, '9/574', 'وَذَلِكَ لِثَمَانٍ بَقِينَ مِنْ جُمَادَى الْآخِرَةِ سَنَةَ ثَلَاثَ عَشْرَةَ'),
  },
  {
    id: 'damascus', era: 'rashidun', y: 14, m: 7,
    title: t('Damascus opens', 'Damas s’ouvre', 'فتح دمشق', 'Damasco se abre'),
    text: t('Most place it in the middle of Rajab, after a siege.', 'La plupart le placent au milieu de Rajab, après un siège.', 'والجمهور على أنه في نصف رجب، بعد حصار.', 'La mayoría lo sitúa a mediados de Rayab, tras un asedio.'),
    l: 'tradition', r: [],
    b: b(5456, '9/583', 'مِنْ أَنَّهَا فُتِحَتْ فِي نِصْفِ رَجَبٍ سَنَةَ أَرْبَعَ عَشْرَةَ'),
  },
  {
    id: 'tarawih', era: 'rashidun', y: 14, m: 9,
    title: t('Tarawih behind one imam', 'Les Tarawih derrière un seul imam', 'جمع الناس في التراويح على إمام واحد', 'El Tarawih detrás de un solo imán'),
    text: t('People prayed the nights of Ramadan in small groups; ‘Umar gathered them behind Ubayy ibn Ka‘b.', 'Les gens priaient les nuits de Ramadan par petits groupes ; ‘Umar les réunit derrière Ubayy ibn Ka‘b.', 'كان الناس يصلون في ليالي رمضان متفرقين، فجمعهم عمر على أبي بن كعب.', 'La gente rezaba las noches de Ramadán en pequeños grupos; ‘Umar los reunió detrás de Ubayy ibn Ka‘b.'),
    l: 'tradition', r: ['bukhari:2010'],
    b: b(5511, '9/638', 'وَفِي سَنَةِ أَرْبَعَ عَشْرَةَ جَمَعَ عُمَرُ بْنُ الْخَطَّابِ النَّاسَ عَلَى أُبَيِّ بْنِ كَعْبٍ فِي التَّرَاوِيحِ'),
  },
  {
    id: 'yarmuk', era: 'rashidun', y: 15,
    title: t('Al-Yarmuk', 'Al-Yarmouk', 'وقعة اليرموك', 'Al-Yarmuk'),
    text: t('The great battle with the Romans for Syria. Historians differ: year 13 or year 15.', 'La grande bataille contre les Romains pour la Syrie. Les historiens divergent : an 13 ou an 15.', 'الوقعة الكبرى مع الروم في الشام. واختلف المؤرخون: سنة ثلاث عشرة أو خمس عشرة.', 'La gran batalla contra los romanos por Siria. Los historiadores difieren: año 13 o año 15.'),
    l: 'disputed', r: [],
    b: b(5457, '9/584', 'وَكَانَتِ الْيَرْمُوكُ سَنَةَ خَمْسَ عَشْرَةَ'),
  },
  {
    id: 'jerusalem', era: 'rashidun', y: 16,
    title: t('‘Umar comes to Jerusalem', '‘Umar vient à Jérusalem', 'فتح بيت المقدس وقدوم عمر', '‘Umar llega a Jerusalén'),
    text: t('The city surrendered by treaty, and ‘Umar came himself. Many say the year 16; Sayf says 15.', 'La ville se rendit par traité, et ‘Umar vint lui-même. Beaucoup disent l’an 16 ; Sayf dit 15.', 'فُتحت صلحًا وقدم إليها عمر بنفسه. وكثير منهم على أنه سنة ست عشرة، وقال سيف: خمس عشرة.', 'La ciudad se rindió por tratado, y ‘Umar vino en persona. Muchos dicen el año 16; Sayf dice el 15.'),
    l: 'tradition', r: [],
    b: b(5532, '9/659', 'فُتِحَتْ بَيْتُ الْمَقْدِسِ سَنَةَ سِتَّ عَشْرَةَ'),
  },
  {
    id: 'calendar', era: 'rashidun', y: 16, m: 3,
    title: t('The Hijri calendar is written', 'Le calendrier hégirien est écrit', 'كتابة التاريخ الهجري', 'Se escribe el calendario de la Hégira'),
    text: t('‘Umar was the first to date the letters and records of the state.', '‘Umar fut le premier à dater les lettres et les registres de l’État.', 'كان عمر أول من أرّخ الكتب والدواوين.', '‘Umar fue el primero en fechar las cartas y registros del Estado.'),
    l: 'tradition', r: [],
    b: b(5572, '10/31', 'كَتَبَ عُمَرُ بْنُ الْخَطَّابِ التَّأْرِيخَ، وَهُوَ أَوَّلُ مَنْ كَتَبَهُ'),
  },
  {
    id: 'kufa', era: 'rashidun', y: 17, m: 1,
    title: t('Kufa is founded', 'Fondation de Koufa', 'اختطاط الكوفة', 'Fundación de Kufa'),
    text: t('The air of al-Mada’in made the Companions ill, so Sa‘d ibn Abi Waqqas moved them to a new city.', 'L’air d’al-Mada’in rendait les Compagnons malades ; Sa‘d ibn Abi Waqqas les installa dans une ville nouvelle.', 'استوخم الصحابة هواء المدائن، فانتقل بهم سعد بن أبي وقاص إلى مدينة جديدة.', 'El aire de al-Mada’in enfermaba a los Compañeros, y Sa‘d ibn Abi Waqqas los trasladó a una ciudad nueva.'),
    l: 'tradition', r: [],
    b: b(5575, '10/34', 'انْتَقَلَ سَعْدُ بْنُ أَبِي وَقَّاصٍ مِنَ الْمَدَائِنِ إِلَى الْكُوفَةِ'),
  },
  {
    id: 'ramada', era: 'rashidun', y: 18,
    title: t('The year of ashes, and a plague', 'L’année des cendres, et une peste', 'عام الرمادة وطاعون عمواس', 'El año de las cenizas, y una peste'),
    text: t('A drought starved the Hijaz until ‘Umar asked for rain with al-‘Abbas. The plague of ‘Amwas struck Syria in the same year.', 'Une sécheresse affama le Hijaz jusqu’à ce que ‘Umar demande la pluie avec al-‘Abbas. La peste de ‘Amwas frappa la Syrie la même année.', 'أصاب الحجاز جدب شديد حتى استسقى عمر بالعباس، وفي السنة نفسها كان طاعون عمواس بالشام.', 'Una sequía hizo pasar hambre al Hiyaz hasta que ‘Umar pidió la lluvia con al-‘Abbas. La peste de ‘Amwas golpeó Siria el mismo año.'),
    l: 'tradition', r: ['bukhari:1010'],
    b: b(5609, '10/68', 'كَانَ فِي عَامِ الرَّمَادَةِ جَدْبٌ عَمَّ أَرْضَ الْحِجَازِ، وَجَاعَ النَّاسُ جُوعًا شَدِيدًا'),
  },
  {
    id: 'egypt', era: 'rashidun', y: 20,
    title: t('Egypt opens', 'L’Égypte s’ouvre', 'فتح مصر', 'Egipto se abre'),
    text: t('‘Amr ibn al-‘As led the army. Historians also give other years.', '‘Amr ibn al-‘As mena l’armée. Les historiens donnent aussi d’autres années.', 'قاد الجيش عمرو بن العاص. وذكر المؤرخون سنوات أخرى أيضًا.', '‘Amr ibn al-‘As dirigió el ejército. Los historiadores dan también otros años.'),
    l: 'tradition', r: [],
    b: b(5630, '10/89', 'سَنَةُ عِشْرِينَ مِنَ الْهِجْرَةِ قَالَ مُحَمَّدُ بْنُ إِسْحَاقَ: وَفِيهَا كَانَ فَتْحُ مِصْرَ'),
  },
  {
    id: 'nahawand', era: 'rashidun', y: 21,
    title: t('Nahawand, “the victory of victories”', 'Nahavand, « la victoire des victoires »', 'نهاوند، فتح الفتوح', 'Nahavand, «la victoria de las victorias»'),
    text: t('A battle of great weight in Persia. Ibn Ishaq and al-Waqidi give the year 21; Sayf says 17.', 'Une bataille de grand poids, en Perse. Ibn Ishaq et al-Waqidi donnent l’an 21 ; Sayf dit 17.', 'وقعة عظيمة ببلاد فارس. قال ابن إسحاق والواقدي: سنة إحدى وعشرين، وقال سيف: سبع عشرة.', 'Una batalla de gran peso, en Persia. Ibn Ishaq y al-Waqidi dan el año 21; Sayf dice el 17.'),
    l: 'tradition', r: [],
    b: b(5652, '10/111', 'وَكَانَ الْمُسْلِمُونَ يُسَمُّونَهَا فَتْحَ الْفُتُوحِ'),
  },
  {
    id: 'umar-killed', era: 'rashidun', y: 23, m: 12,
    title: t('‘Umar is killed', '‘Umar est tué', 'مقتل عمر بن الخطاب', '‘Umar es asesinado'),
    text: t('Abu Lu’lu’ah stabbed him as he led the dawn prayer. He left the choice of a caliph to six Companions, and ‘Uthman was chosen.', 'Abu Lu’lu’a le poignarda alors qu’il dirigeait la prière de l’aube. Il laissa le choix du calife à six Compagnons, et ‘Uthman fut choisi.', 'طعنه أبو لؤلؤة وهو يؤم الناس في الفجر، فجعل الأمر شورى في ستة من الصحابة، فاختير عثمان.', 'Abu Lu’lu’a lo apuñaló mientras dirigía la oración del alba. Dejó la elección del califa a seis Compañeros, y fue elegido ‘Uzman.'),
    l: 'tradition', r: ['bukhari:3700'],
    b: b(5731, '10/190', 'طُعِنَ عُمَرُ يَوْمَ الْأَرْبِعَاءِ لِأَرْبَعِ لَيَالٍ بَقِينَ مِنْ ذِي الْحِجَّةِ سَنَةَ ثَلَاثٍ وَعِشْرِينَ'),
  },
  {
    id: 'haram26', era: 'rashidun', y: 26,
    title: t('The Sacred Mosque is enlarged', 'La Mosquée sacrée est agrandie', 'توسعة المسجد الحرام', 'Se amplía la Mezquita Sagrada'),
    text: t('‘Uthman widened it in Makkah.', '‘Uthman l’élargit, à La Mecque.', 'وسّعه عثمان بمكة.', '‘Uzman la amplió, en La Meca.'),
    l: 'tradition', r: [],
    b: b(5765, '10/224', 'وَفِيهَا وَسَّعَ الْمَسْجِدَ الْحَرَامَ'),
  },
  {
    id: 'cyprus', era: 'rashidun', y: 28,
    title: t('The first army by sea', 'La première armée par la mer', 'أول غزو في البحر', 'El primer ejército por mar'),
    text: t('Mu‘awiyah sailed to Cyprus. Umm Haram went with them, as the Prophet ﷺ had foretold, and died there.', 'Mu‘awiya prit la mer pour Chypre. Umm Haram partit avec eux, comme le Prophète ﷺ l’avait annoncé, et y mourut.', 'ركب معاوية البحر إلى قبرص، وخرجت معهم أم حرام كما أخبرها النبي ﷺ، فماتت في تلك الغزوة.', 'Mu‘awiya navegó a Chipre. Umm Haram fue con ellos, como había anunciado el Profeta ﷺ, y murió allí.'),
    l: 'tradition', r: ['bukhari:2788'],
    b: b(5769, '10/228', 'رَكِبَ الْبَحْرَ فِي مَرَاكِبَ فَقَصَدَ الْجَزِيرَةَ الْمَعْرُوفَةَ بِقُبْرُسَ'),
  },
  {
    id: 'nabawi29', era: 'rashidun', y: 29,
    title: t('The Prophet’s Mosque is rebuilt in stone', 'La Mosquée du Prophète est rebâtie en pierre', 'توسعة المسجد النبوي', 'La Mezquita del Profeta se reconstruye en piedra'),
    text: t('‘Uthman enlarged it, with carved stone and plaster.', '‘Uthman l’agrandit, en pierre taillée et en plâtre.', 'زاد فيه عثمان، وبناه بالحجارة المنقوشة والجص.', '‘Uzman la amplió, con piedra tallada y yeso.'),
    l: 'tradition', r: ['bukhari:446'],
    b: b(5771, '10/230', 'وَفِيهَا وَسَّعَ عُثْمَانُ بْنُ عَفَّانَ مَسْجِدَ النَّبِيِّ'),
  },
  {
    id: 'ring', era: 'rashidun', y: 30,
    title: t('The ring falls into the well', 'L’anneau tombe dans le puits', 'سقوط الخاتم في بئر أريس', 'El anillo cae en el pozo'),
    text: t('The seal ring of the Prophet ﷺ slipped from ‘Uthman’s hand and was never found.', 'L’anneau-sceau du Prophète ﷺ échappa de la main de ‘Uthman et ne fut jamais retrouvé.', 'وقع خاتم النبي ﷺ من يد عثمان فلم يُعثر عليه.', 'El anillo sello del Profeta ﷺ se deslizó de la mano de ‘Uzman y nunca se halló.'),
    l: 'tradition', r: ['bukhari:5879'],
    b: b(5774, '10/233', 'وَفِي هَذِهِ السَّنَةِ سَقَطَ خَاتَمُ النَّبِيِّ، ﷺ، مِنْ يَدِ عُثْمَانَ فِي بِئْرِ أَرِيسٍ'),
  },
  {
    id: 'uthman-killed', era: 'rashidun', y: 35, m: 12,
    title: t('‘Uthman is killed', '‘Uthman est tué', 'مقتل عثمان بن عفان', '‘Uzman es asesinado'),
    text: t('Rebels besieged him in his house. He forbade the Companions to fight for him, and was killed. ‘Ali became caliph.', 'Des rebelles l’assiégèrent chez lui. Il interdit aux Compagnons de se battre pour lui, et fut tué. ‘Ali devint calife.', 'حاصره الخارجون في داره، فنهى الصحابة عن القتال دونه، فقُتل مظلومًا، وبويع علي بالخلافة.', 'Unos rebeldes lo sitiaron en su casa. Prohibió a los Compañeros luchar por él, y fue muerto. ‘Ali fue califa.'),
    l: 'tradition', r: ['bukhari:3695'],
    b: b(5864, '10/323', 'أَنَّهُ قُتِلَ يَوْمَ الْجُمُعَةِ لِثَمَانِ عَشْرَةَ لَيْلَةً خَلَتْ مِنْ ذِي الْحِجَّةِ سَنَةَ خَمْسٍ وَثَلَاثِينَ'),
  },
  {
    id: 'jamal', era: 'rashidun', y: 36, m: 6,
    title: t('The Camel, a battle between Muslims', 'Le Chameau, une bataille entre musulmans', 'وقعة الجمل', 'El Camello, una batalla entre musulmanes'),
    text: t('The two sides were close to agreement when fighting broke out. The Qur’an calls both groups believers when it commands peace between them.', 'Les deux camps étaient près de s’accorder quand le combat éclata. Le Coran nomme croyants les deux groupes quand il ordonne la paix entre eux.', 'كان الفريقان قريبين من الصلح حين وقع القتال. وقد سمّى القرآن الطائفتين مؤمنين حين أمر بالإصلاح بينهما.', 'Los dos bandos estaban cerca del acuerdo cuando estalló el combate. El Corán llama creyentes a ambos grupos cuando ordena la paz entre ellos.'),
    l: 'tradition', r: ['49:9'],
    b: b(5993, '10/452', 'فَكَانَ ذَلِكَ لِلنِّصْفِ مِنْ جُمَادَى الْآخِرَةِ سَنَةَ سِتٍّ وَثَلَاثِينَ'),
  },
  {
    id: 'siffin', era: 'rashidun', y: 37, m: 2,
    title: t('Siffin, ended by arbitration', 'Siffin, terminée par un arbitrage', 'صفين والتحكيم', 'Siffin, terminada por arbitraje'),
    text: t('The armies of ‘Ali and Mu‘awiyah stopped fighting and wrote an agreement in Safar.', 'Les armées de ‘Ali et de Mu‘awiya cessèrent le combat et écrivirent un accord en Safar.', 'كفّ جيش علي وجيش معاوية عن القتال، وكتبوا كتاب التحكيم في صفر.', 'Los ejércitos de ‘Ali y Mu‘awiya dejaron de luchar y escribieron un acuerdo en Safar.'),
    l: 'tradition', r: ['49:9'],
    b: b(6097, '10/556', 'وَكُتِبَ فِي يَوْمِ الْأَرْبِعَاءِ لِثَلَاثَ عَشْرَةَ خَلَتْ مِنْ صَفَرٍ، سَنَةَ سَبْعٍ وَثَلَاثِينَ'),
  },
  {
    id: 'ali-killed', era: 'rashidun', y: 40, m: 9,
    title: t('‘Ali is killed', '‘Ali est tué', 'مقتل علي بن أبي طالب', '‘Ali es asesinado'),
    text: t('Ibn Muljam, one of the Kharijites, struck him at the dawn prayer, in Kufa.', 'Ibn Muljam, un des kharijites, le frappa à la prière de l’aube, à Koufa.', 'ضربه ابن ملجم، من الخوارج، عند صلاة الفجر بالكوفة.', 'Ibn Mulyam, uno de los jariyíes, lo hirió en la oración del alba, en Kufa.'),
    l: 'tradition', r: [],
    b: b(6802, '11/579', 'فِي السَّابِعَ عَشَرَ مِنْ رَمَضَانَ سَنَةَ أَرْبَعِينَ'),
  },
  {
    id: 'unity', era: 'rashidun', y: 41,
    title: t('The Year of Unity', 'L’Année de l’union', 'عام الجماعة', 'El Año de la Unidad'),
    text: t('Al-Hasan gave up the caliphate to Mu‘awiyah to spare blood. The Prophet ﷺ had said that Allah might reconcile two great groups of Muslims through him.', 'Al-Hasan laissa le califat à Mu‘awiya pour épargner le sang. Le Prophète ﷺ avait dit qu’Allah réconcilierait peut-être par lui deux grands groupes de musulmans.', 'نزل الحسن عن الخلافة لمعاوية حقنًا للدماء، وقد قال النبي ﷺ: لعل الله أن يصلح به بين فئتين عظيمتين من المسلمين.', 'Al-Hasan cedió el califato a Mu‘awiya para evitar la sangre. El Profeta ﷺ había dicho que quizá Allah reconciliaría por él a dos grandes grupos de musulmanes.'),
    l: 'tradition', r: ['bukhari:2704'],
    b: b(6371, '11/148', 'وَسُمِّيَ هَذَا الْعَامُ عَامُ الْجَمَاعَةِ; لِاجْتِمَاعِ الْكَلِمَةِ فِيهِ عَلَى أَمِيرٍ وَاحِدٍ بَعْدَ الْفُرْقَةِ'),
  },
  // ---- 41 to 132
  {
    id: 'kairouan', era: 'umayyad', y: 50,
    title: t('Kairouan is founded', 'Fondation de Kairouan', 'تأسيس القيروان', 'Fundación de Kairuán'),
    text: t('‘Uqbah ibn Nafi‘ marked out the city in a thicket of wild beasts. It became the gate of Islam to the Maghreb.', '‘Uqba ibn Nafi‘ traça la ville dans un fourré de bêtes sauvages. Elle devint la porte de l’islam vers le Maghreb.', 'اختطّها عقبة بن نافع في غيضة تأوي إليها السباع، فصارت باب الإسلام إلى المغرب.', '‘Uqba ibn Nafi‘ trazó la ciudad en una espesura de fieras. Fue la puerta del islam hacia el Magreb.'),
    l: 'tradition', r: [],
    b: b(6438, '11/215', 'افْتَتَحَ عُقْبَةُ بْنُ نَافِعٍ الْفِهْرِيُّ عَنْ أَمْرِ مُعَاوِيَةَ، بِلَادَ إِفْرِيقِيَّةَ، وَاخْتَطَّ الْقَيْرَوَانَ'),
    more: { href: '/peoples/today', label: t('How Islam reached each people', 'Comment l’islam atteignit chaque peuple', 'كيف بلغ الإسلام كل شعب', 'Cómo llegó el islam a cada pueblo') },
  },
  {
    id: 'husayn', era: 'umayyad', y: 61, m: 1,
    title: t('Al-Husayn is killed at Karbala', 'Al-Husayn est tué à Karbala', 'مقتل الحسين بكربلاء', 'Al-Husayn es asesinado en Kerbala'),
    text: t('The grandson of the Prophet ﷺ was killed with members of his family on the day of ‘Ashura. The Prophet ﷺ had called him and his brother his two sweet basils in this world.', 'Le petit-fils du Prophète ﷺ fut tué avec des membres de sa famille le jour de ‘Achoura. Le Prophète ﷺ les avait appelés, son frère et lui, ses deux basilics dans ce monde.', 'قُتل سبط النبي ﷺ ومعه من أهل بيته يوم عاشوراء. وقد قال النبي ﷺ فيه وفي أخيه: هما ريحانتاي من الدنيا.', 'El nieto del Profeta ﷺ fue muerto con miembros de su familia el día de ‘Ashura. El Profeta ﷺ los había llamado, a él y a su hermano, sus dos albahacas en este mundo.'),
    l: 'tradition', r: ['bukhari:3753'],
    b: b(6744, '11/521', 'فَقُتِلَ فِي يَوْمِ عَاشُورَاءَ مِنْ شَهْرِ الْمُحَرَّمِ مِنْ هَذِهِ السَّنَةِ'),
  },
  {
    id: 'dome', era: 'umayyad', y: 72,
    title: t('The Dome of the Rock', 'Le Dôme du Rocher', 'قبة الصخرة', 'La Cúpula de la Roca'),
    text: t('‘Abd al-Malik had it built in Jerusalem in 691–692 CE. It is the oldest work of Islamic architecture still standing.', '‘Abd al-Malik la fit bâtir à Jérusalem en 691–692. C’est la plus ancienne œuvre de l’architecture islamique encore debout.', 'بناها عبد الملك بن مروان في القدس سنة 691–692 م، وهي أقدم بناء إسلامي قائم إلى اليوم.', '‘Abd al-Malik la hizo construir en Jerusalén en 691–692. Es la obra más antigua de la arquitectura islámica que sigue en pie.'),
    l: 'tradition', r: [],
    url: wiki('Dome of the Rock', 'قبة الصخرة', 'Dome_of_the_Rock'),
  },
  {
    id: 'coins', era: 'umayyad', y: 76,
    title: t('The first Muslim coins', 'Les premières monnaies musulmanes', 'سكّ النقود الإسلامية', 'Las primeras monedas musulmanas'),
    text: t('Until then dinars were Roman and dirhams Persian; ‘Abd al-Malik struck them with Arabic words.', 'Jusque-là les dinars étaient romains et les dirhams persans ; ‘Abd al-Malik les frappa avec des mots arabes.', 'كانت الدنانير رومية والدراهم كسروية، فضربها عبد الملك بنقش عربي.', 'Hasta entonces los dinares eran romanos y los dírhams persas; ‘Abd al-Malik los acuñó con palabras árabes.'),
    l: 'tradition', r: [],
    b: b(7203, '12/263', 'وَفِي هَذِهِ السَّنَةِ نَقَشَ عَبْدُ الْمَلِكِ بْنُ مَرْوَانَ عَلَى الدَّرَاهِمِ وَالدَّنَانِيرِ، وَهُوَ أَوَّلُ مَنْ نَقَشَهَا'),
  },
  {
    id: 'nabawi88', era: 'umayyad', y: 88,
    title: t('The rooms join the Prophet’s Mosque', 'Les chambres rejoignent la Mosquée du Prophète', 'ضمّ الحجرات إلى المسجد النبوي', 'Las habitaciones se unen a la Mezquita del Profeta'),
    text: t('Al-Walid ordered the governor of Madinah, ‘Umar ibn ‘Abd al-‘Aziz, to enlarge it and take in the rooms of the Prophet’s wives.', 'Al-Walid ordonna au gouverneur de Médine, ‘Umar ibn ‘Abd al-‘Aziz, de l’agrandir et d’y inclure les chambres des épouses du Prophète.', 'أمر الوليد عامله على المدينة عمر بن عبد العزيز بتوسعته وإدخال حجر أزواج النبي ﷺ فيه.', 'Al-Walid ordenó al gobernador de Medina, ‘Umar ibn ‘Abd al-‘Aziz, ampliarla e incluir las habitaciones de las esposas del Profeta.'),
    l: 'tradition', r: [],
    b: b(7353, '12/413', 'قَدِمَ كِتَابُ الْوَلِيدِ عَلَى عُمَرَ بْنِ عَبْدِ الْعَزِيزِ بِالْمَدِينَةِ، يَأْمُرُهُ بِهَدْمِ الْمَسْجِدِ النَّبَوِيِّ، وَإِضَافَةِ حُجَرِ أَزْوَاجِ رَسُولِ اللَّهِ ﷺ فِيهِ'),
  },
  {
    id: 'andalus', era: 'umayyad', y: 92,
    title: t('Tariq ibn Ziyad crosses to al-Andalus', 'Tariq ibn Ziyad passe en al-Andalus', 'طارق بن زياد يعبر إلى الأندلس', 'Tariq ibn Ziyad cruza a al-Ándalus'),
    text: t('He crossed the strait near Ceuta with twelve thousand men. Gibraltar, Jabal Tariq, keeps his name.', 'Il passa le détroit près de Ceuta avec douze mille hommes. Gibraltar, Jabal Tariq, garde son nom.', 'عبر المضيق قرب سبتة في اثني عشر ألفًا، وما زال جبل طارق يحمل اسمه.', 'Cruzó el estrecho cerca de Ceuta con doce mil hombres. Gibraltar, Yabal Tariq, conserva su nombre.'),
    l: 'tradition', r: [],
    b: b(7376, '12/436', 'وَفِيهَا غَزَا طَارِقُ بْنُ زِيَادٍ مَوْلَى مُوسَى بْنِ نُصَيْرٍ بِلَادَ الْأَنْدَلُسِ فِي اثْنَيْ عَشَرَ أَلْفًا'),
  },
  {
    id: 'umayyad-mosque', era: 'umayyad', y: 96,
    title: t('The Umayyad Mosque is finished', 'La mosquée des Omeyyades est achevée', 'اكتمال الجامع الأموي', 'Se termina la mezquita de los omeyas'),
    text: t('Al-Walid built it in Damascus, on a site where people had worshipped since ancient times.', 'Al-Walid la bâtit à Damas, sur un lieu où l’on priait depuis l’Antiquité.', 'بناه الوليد بدمشق في موضع كان معبدًا منذ القدم.', 'Al-Walid la construyó en Damasco, en un lugar de culto desde la Antigüedad.'),
    l: 'tradition', r: [],
    b: b(7499, '12/560', 'وَفِيهَا تَكَامَلَ بِنَاءُ الْجَامِعِ الْأُمَوِيِّ بِدِمَشْقَ'),
  },
  {
    id: 'umar2', era: 'umayyad', y: 99,
    title: t('‘Umar ibn ‘Abd al-‘Aziz becomes caliph', '‘Umar ibn ‘Abd al-‘Aziz devient calife', 'خلافة عمر بن عبد العزيز', '‘Umar ibn ‘Abd al-‘Aziz es califa'),
    text: t('Sulayman named him as his successor; Ibn Sirin called it the best end of his reign. He is remembered for his justice, and ordered the hadith to be written down.', 'Sulayman le nomma pour lui succéder ; Ibn Sirin y vit la meilleure fin de son règne. On se souvient de sa justice, et il ordonna de mettre les hadiths par écrit.', 'استخلفه سليمان، وعدّ ابن سيرين ذلك خير ختام لخلافته. وعُرف بعدله، وأمر بكتابة الحديث.', 'Sulayman lo nombró sucesor; Ibn Sirin lo llamó el mejor final de su reinado. Se lo recuerda por su justicia, y ordenó poner por escrito los hadices.'),
    l: 'tradition', r: [],
    b: b(7582, '12/643', 'افْتَتَحَهَا بِإِحْيَائِهِ الصَّلَاةَ لِمَوَاقِيتِهَا، وَخَتَمَهَا بِاسْتِخْلَافِهِ عُمَرَ بْنَ عَبْدِ الْعَزِيزِ'),
    more: { href: '/hadith', label: t('How the hadith were preserved', 'Comment les hadiths furent préservés', 'كيف حُفظ الحديث', 'Cómo se preservaron los hadices') },
  },

  // ---- 132 to 339
  {
    id: 'abbasids', era: 'abbasid', y: 132, m: 4,
    title: t('The Abbasids take power', 'Les Abbassides prennent le pouvoir', 'قيام الدولة العباسية', 'Los abasíes toman el poder'),
    text: t('As-Saffah was recognised as caliph in Kufa, and the rule of Damascus ended.', 'As-Saffah fut reconnu calife à Koufa, et le règne de Damas prit fin.', 'سُلّم على السفاح بالخلافة في الكوفة، وانقضت دولة بني أمية في دمشق.', 'As-Saffah fue reconocido califa en Kufa, y terminó el gobierno de Damasco.'),
    l: 'tradition', r: [],
    b: b(7917, '13/249', 'وَذَلِكَ لَيْلَةَ الْجُمُعَةِ لِثَلَاثَ عَشْرَةَ لَيْلَةً خَلَتْ مِنْ رَبِيعٍ الْآخِرِ مِنْ هَذِهِ السَّنَةِ'),
  },
  {
    id: 'cordoba', era: 'abbasid', y: 138,
    title: t('An Umayyad prince rules al-Andalus', 'Un prince omeyyade règne sur al-Andalus', 'عبد الرحمن الداخل في الأندلس', 'Un príncipe omeya gobierna al-Ándalus'),
    text: t('‘Abd ar-Rahman “the Entrant” had fled across North Africa and founded a new state there.', '‘Abd ar-Rahman « l’Entrant » avait fui à travers l’Afrique du Nord et y fonda un État nouveau.', 'فرّ عبد الرحمن بن معاوية عبر المغرب، فلُقّب بالداخل، وأقام هناك دولة جديدة.', '‘Abd ar-Rahman «el Emigrado» había huido por el norte de África y fundó allí un nuevo Estado.'),
    l: 'tradition', r: [],
    b: b(7998, '13/330', 'وَفِيهَا كَانَتْ خِلَافَةُ الدَّاخِلِ عَلَى بِلَادِ الْأَنْدَلُسِ'),
  },
  {
    id: 'baghdad', era: 'abbasid', y: 146, m: 2,
    title: t('Baghdad, the City of Peace', 'Bagdad, la Cité de la paix', 'بغداد مدينة السلام', 'Bagdad, la Ciudad de la Paz'),
    text: t('Its building was completed, and al-Mansur settled in it in Safar.', 'Sa construction fut achevée, et al-Mansur s’y installa en Safar.', 'اكتمل بناؤها وسكنها المنصور في صفر.', 'Se completó su construcción, y al-Mansur se instaló en ella en Safar.'),
    l: 'tradition', r: [],
    b: b(8055, '13/387', 'تَكَامَلَ بِنَاءُ مَدِينَةِ السَّلَامِ بَغْدَادَ، وَسَكَنَهَا الْمَنْصُورُ بَانِيهَا فِي صَفَرٍ مِنْ هَذِهِ السَّنَةِ'),
  },
  {
    id: 'abu-hanifa', era: 'abbasid', y: 150, m: 7,
    title: t('One imam dies, another is born', 'Un imam meurt, un autre naît', 'مات إمام ووُلد إمام', 'Muere un imam, nace otro'),
    text: t('Abu Hanifah died in Baghdad in Rajab; ash-Shafi‘i was born in the same year.', 'Abu Hanifa mourut à Bagdad en Rajab ; ach-Chafi‘i naquit la même année.', 'توفي أبو حنيفة ببغداد في رجب، وفي السنة نفسها وُلد الشافعي.', 'Abu Hanifa murió en Bagdad en Rayab; ash-Shafi‘i nació el mismo año.'),
    l: 'tradition', r: [],
    b: b(8087, '13/419', 'وَكَانَتْ وَفَاتُهُ فِي رَجَبٍ مِنْ هَذِهِ السَّنَةِ'),
  },
  {
    id: 'idris', era: 'abbasid', y: 172, m: 9,
    title: t('Idris I is recognised in Morocco', 'Idris Ier est reconnu au Maroc', 'بيعة المولى إدريس الأول بالمغرب', 'Idris I es reconocido en Marruecos'),
    text: t('A descendant of ‘Ali, he had taken refuge at Walili. The Amazigh tribe of Awraba was the first to give him the pledge.', 'Descendant de ‘Ali, il s’était réfugié à Walili. La tribu amazighe d’Awraba fut la première à lui prêter serment.', 'من ذرية علي، لجأ إلى وليلي، وكانت قبيلة أوربة الأمازيغية أول من بايعه.', 'Descendiente de ‘Ali, se había refugiado en Walili. La tribu amazig de Awraba fue la primera en jurarle lealtad.'),
    l: 'tradition', r: [],
    b: i(156, '1/211', 'فَبَايعُوهُ بِمَدِينَة وليلى يَوْم الْجُمُعَة رَابِع رَمَضَان الْمُعظم سنة اثْنَتَيْنِ وَسبعين وَمِائَة'),
  },
  {
    id: 'malik', era: 'abbasid', y: 179,
    title: t('Imam Malik dies', 'Mort de l’imam Malik', 'وفاة الإمام مالك', 'Muere el imam Malik'),
    text: t('The imam of Madinah, author of al-Muwatta’. Morocco follows his school.', 'L’imam de Médine, auteur d’al-Muwatta’. Le Maroc suit son école.', 'إمام دار الهجرة وصاحب الموطأ، وعلى مذهبه أهل المغرب.', 'El imam de Medina, autor de al-Muwatta’. Marruecos sigue su escuela.'),
    l: 'tradition', r: [],
    b: b(8267, '13/599', 'وَلَكِنِ الْإِمَامُ مَالِكٌ هُوَ أَشْهَرُهُمْ، فَإِنَّهُ أَحَدُ الْأَئِمَّةِ الْأَرْبَعَةِ أَصْحَابِ الْمَذَاهِبِ الْمُتَّبَعَةِ'),
  },
  {
    id: 'fez', era: 'abbasid', y: 192, m: 3,
    title: t('Fez is founded', 'Fondation de Fès', 'بناء مدينة فاس', 'Fundación de Fez'),
    text: t('Idris II marked out the first bank of the river, and the bank of the Qarawiyyin a year later.', 'Idris II traça la première rive de l’oued, puis la rive des Qarawiyyine un an plus tard.', 'اختطّ إدريس الثاني عدوة الأندلس، ثم عدوة القرويين بعدها بسنة.', 'Idris II trazó la primera orilla del río, y la orilla de los Qarawiyyin un año después.'),
    l: 'tradition', r: [],
    b: i(167, '1/222', 'فاختط عدوة الأندلس غرَّة ربيع الأول سنة اثْنَتَيْنِ وَتِسْعين وَمِائَة'),
  },
  {
    id: 'shafii', era: 'abbasid', y: 204, m: 7,
    title: t('Imam ash-Shafi‘i dies', 'Mort de l’imam ach-Chafi‘i', 'وفاة الإمام الشافعي', 'Muere el imam ash-Shafi‘i'),
    text: t('In Egypt, on the last day of Rajab, at fifty-four.', 'En Égypte, le dernier jour de Rajab, à cinquante-quatre ans.', 'بمصر، في آخر يوم من رجب، عن أربع وخمسين سنة.', 'En Egipto, el último día de Rayab, a los cincuenta y cuatro años.'),
    l: 'tradition', r: [],
    b: b(8484, '14/140', 'وَقَدْ كَانَتْ وَفَاتُهُ بِمِصْرَ يَوْمَ الْخَمِيسِ، وَقِيلَ: يَوْمَ الْجُمُعَةِ، فِي آخِرِ يَوْمٍ مِنْ رَجَبٍ سَنَةَ أَرْبَعٍ وَمِائَتَيْنِ'),
  },
  {
    id: 'ahmad', era: 'abbasid', y: 241, m: 3,
    title: t('Imam Ahmad dies', 'Mort de l’imam Ahmad', 'وفاة الإمام أحمد بن حنبل', 'Muere el imam Ahmad'),
    text: t('He had stood firm, under prison and whip, when the caliphs forced scholars to say that the Qur’an is created.', 'Il était resté ferme, sous la prison et le fouet, quand les califes forçaient les savants à dire que le Coran est créé.', 'ثبت في السجن وتحت السياط حين امتُحن العلماء بالقول بخلق القرآن.', 'Se mantuvo firme, en la cárcel y bajo el látigo, cuando los califas obligaban a los sabios a decir que el Corán es creado.'),
    l: 'tradition', r: [],
    b: b(8766, '14/422', 'وَكَانَتْ لَيْلَةَ الْجُمُعَةِ الثَّانِيَ عَشَرَ مِنْ رَبِيعٍ الْأَوَّلِ مِنْ هَذِهِ السَّنَةِ'),
  },
  {
    id: 'qarawiyyin', era: 'abbasid', y: 245, m: 9,
    title: t('Al-Qarawiyyin, built by Fatimah al-Fihriyyah', 'Al-Qarawiyyine, bâtie par Fatima al-Fihriya', 'جامع القرويين وفاطمة الفهرية', 'Al-Qarawiyyin, construida por Fátima al-Fihriyya'),
    text: t('She spent her inheritance on a mosque in Fez, begun on the first day of Ramadan. It became a great house of learning.', 'Elle dépensa son héritage pour une mosquée à Fès, commencée le premier jour de Ramadan. Elle devint une grande maison de science.', 'أنفقت ميراثها في بناء مسجد بفاس، بدأته أول رمضان، ثم صار دارًا كبيرة للعلم.', 'Gastó su herencia en una mezquita en Fez, empezada el primer día de Ramadán. Llegó a ser una gran casa del saber.'),
    l: 'tradition', r: [],
    b: i(176, '1/231', 'وشرعت فِي حفر أساس الْمَسْجِد وَبِنَاء جدرانه وَذَلِكَ يَوْم السبت فاتح رَمَضَان الْمُعظم سنة خمس وَأَرْبَعين وَمِائَتَيْنِ'),
  },
  {
    id: 'bukhari', era: 'abbasid', y: 256, m: 10,
    title: t('Al-Bukhari dies on the night of Eid', 'Al-Boukhari meurt la nuit de l’Aïd', 'وفاة الإمام البخاري ليلة العيد', 'Al-Bujari muere la noche del Eid'),
    text: t('The author of the Sahih died near Samarkand on the night of Eid al-Fitr.', 'L’auteur du Sahih mourut près de Samarcande la nuit de l’Aïd al-Fitr.', 'توفي صاحب الصحيح قرب سمرقند ليلة عيد الفطر.', 'El autor del Sahih murió cerca de Samarcanda la noche del Eid al-Fitr.'),
    l: 'tradition', r: [],
    b: b(8877, '14/533', 'فَكَانَتْ وَفَاتُهُ لَيْلَةَ عِيدِ الْفِطْرِ'),
  },
  {
    id: 'stone-taken', era: 'abbasid', y: 317, m: 12,
    title: t('The Black Stone is stolen', 'La Pierre noire est volée', 'انتزاع الحجر الأسود', 'Roban la Piedra Negra'),
    text: t('The Qaramitah killed pilgrims in the Sacred Mosque during the Hajj, tore the Stone out and carried it away.', 'Les Qarmates tuèrent des pèlerins dans la Mosquée sacrée pendant le Hajj, arrachèrent la Pierre et l’emportèrent.', 'قتل القرامطة الحجاج في المسجد الحرام أيام الحج، وقلعوا الحجر وحملوه إلى بلادهم.', 'Los cármatas mataron a peregrinos en la Mezquita Sagrada durante el Hayy, arrancaron la Piedra y se la llevaron.'),
    l: 'tradition', r: [],
    b: b(9228, '15/38', 'ثُمَّ أَمَرَ بِأَنْ يُقْلَعَ الْحَجَرُ الْأَسْوَدُ'),
  },
  {
    id: 'stone-back', era: 'abbasid', y: 339, m: 11,
    title: t('The Black Stone comes back', 'La Pierre noire revient', 'ردّ الحجر الأسود', 'Vuelve la Piedra Negra'),
    text: t('After about twenty-two years it was put back in its place.', 'Après environ vingt-deux ans, elle fut remise à sa place.', 'رُدّ إلى مكانه بعد نحو ثنتين وعشرين سنة.', 'Tras unos veintidós años, fue devuelta a su lugar.'),
    l: 'tradition', r: [],
    b: b(9393, '15/204', 'فِي هَذِهِ السَّنَةِ الْمُبَارَكَةِ فِي ذِي الْقَعْدَةِ مِنْهَا رُدَّ الْحَجَرُ الْأَسْوَدُ الْمَكِّيُّ إِلَى مَكَانِهِ'),
  },

  // ---- 358 to 583
  {
    id: 'cairo', era: 'west', y: 358,
    title: t('Cairo is founded', 'Fondation du Caire', 'بناء القاهرة', 'Fundación de El Cairo'),
    text: t('Jawhar began it for the Fatimids, a Shi‘i dynasty that had come from North Africa. Al-Azhar followed soon after.', 'Jawhar la commença pour les Fatimides, dynastie chiite venue d’Afrique du Nord. Al-Azhar suivit peu après.', 'شرع فيها جوهر للفاطميين، وهم دولة شيعية قدمت من المغرب، ثم بُني الأزهر بعدها بقليل.', 'Yawhar la empezó para los fatimíes, dinastía chií venida del norte de África. Al-Azhar vino poco después.'),
    l: 'tradition', r: [],
    b: b(9507, '15/318', 'شَرَعَ جَوْهَرٌ الْقَائِدُ فِي بِنَاءِ الْقَاهِرَةِ الْمُعِزِّيَّةِ'),
  },
  {
    id: 'marrakesh', era: 'west', y: 454, about: true,
    title: t('Marrakesh is founded', 'Fondation de Marrakech', 'بناء مراكش', 'Fundación de Marrakech'),
    text: t('Yusuf ibn Tashfin wanted a city for the Almoravids. An-Nasiri gives 454; other dates are also given.', 'Yusuf ibn Tachfine voulait une ville pour les Almoravides. An-Nasiri donne 454 ; d’autres dates sont aussi données.', 'أراد يوسف بن تاشفين مدينة للمرابطين. وذكر الناصري سنة 454، وذُكرت تواريخ أخرى.', 'Yusuf ibn Tashfin quería una ciudad para los almorávides. An-Nasiri da 454; también se dan otras fechas.'),
    l: 'disputed', r: [],
    b: i(250, '2/24', 'لما دخلت سنة أَربع وَخمسين وَأَرْبَعمِائَة كَانَ أَمر يُوسُف بن تاشفين قد استفحل بالمغرب جدا ورسخت قدمه فِي الْملك وَعظم صيته فَسَمت همته'),
  },
  {
    id: 'manzikert', era: 'west', y: 463, m: 11,
    title: t('Manzikert', 'Manzikert', 'ملاذكرد', 'Manzikert'),
    text: t('The Seljuk sultan Alp Arslan beat the Roman emperor and took him prisoner, then let him go. Anatolia opened to the Turks.', 'Le sultan seldjoukide Alp Arslan battit l’empereur romain et le fit prisonnier, puis le relâcha. L’Anatolie s’ouvrit aux Turcs.', 'هزم السلطان السلجوقي ألب أرسلان ملك الروم وأسره ثم أطلقه، وانفتحت الأناضول للترك.', 'El sultán selyúcida Alp Arslan venció al emperador romano y lo hizo prisionero, luego lo liberó. Anatolia se abrió a los turcos.'),
    l: 'tradition', r: [],
    b: b(10008, '16/26', 'فِي يَوْمِ الْأَرْبِعَاءِ لِخَمْسٍ بَقِينَ مِنْ ذِي الْقَعْدَةِ'),
  },
  {
    id: 'zallaqa', era: 'west', y: 479, m: 7,
    title: t('Az-Zallaqah', 'Az-Zallaqa', 'وقعة الزلاقة', 'Zalaca (Sagrajas)'),
    text: t('Called by the princes of al-Andalus, Yusuf ibn Tashfin crossed from Morocco and beat Alfonso VI near Badajoz, on a Friday.', 'Appelé par les princes d’al-Andalus, Yusuf ibn Tachfine passa du Maroc et battit Alphonse VI près de Badajoz, un vendredi.', 'استنجد به ملوك الأندلس، فعبر يوسف بن تاشفين من المغرب وهزم ألفونسو السادس قرب بطليوس يوم جمعة.', 'Llamado por los príncipes de al-Ándalus, Yusuf ibn Tashfin cruzó desde Marruecos y venció a Alfonso VI cerca de Badajoz, un viernes.'),
    l: 'tradition', r: [],
    b: i(273, '2/47', 'وَكَانَ وَقت الزَّوَال يَوْم الْجُمُعَة منتصف رَجَب سنة تسع وَسبعين وَأَرْبَعمِائَة'),
  },
  {
    id: 'jerusalem-lost', era: 'west', y: 492, m: 8,
    title: t('The Crusaders take Jerusalem', 'Les Croisés prennent Jérusalem', 'أخذ الفرنج بيت المقدس', 'Los cruzados toman Jerusalén'),
    text: t('On a Friday of Sha‘ban, with a great killing of its people. They held it for some ninety years.', 'Un vendredi de Cha‘ban, avec un grand massacre de ses habitants. Ils la tinrent quelque quatre-vingt-dix ans.', 'يوم جمعة من شعبان، وقتلوا كثيرًا من أهله، وبقي في أيديهم نحو تسعين سنة.', 'Un viernes de Sha‘ban, con una gran matanza de sus habitantes. La tuvieron unos noventa años.'),
    l: 'tradition', r: [],
    b: b(10148, '16/166', 'لَمَّا كَانَ ضُحَى يَوْمَ الْجُمُعَةِ لِسَبْعٍ بَقِينَ مِنْ شَعْبَانَ سَنَةَ ثِنْتَيْنِ وَتِسْعِينَ وَأَرْبَعِمِائَةٍ'),
  },
  {
    id: 'ghazali', era: 'west', y: 505, m: 6,
    title: t('Al-Ghazali dies', 'Mort d’al-Ghazali', 'وفاة أبي حامد الغزالي', 'Muere al-Gazali'),
    text: t('The author of the Revival of the Religious Sciences died in Tus.', 'L’auteur de la Revivification des sciences de la religion mourut à Tus.', 'توفي صاحب إحياء علوم الدين بطوس.', 'El autor de la Revivificación de las ciencias religiosas murió en Tus.'),
    l: 'tradition', r: [],
    b: b(10197, '16/215', 'وَكَانَتْ وَفَاتُهُ فِي يَوْمِ الِاثْنَيْنِ الرَّابِعَ عَشَرَ مِنْ جُمَادَى الْآخِرَةِ مِنْ هَذِهِ السَّنَةِ'),
  },
  {
    id: 'hittin', era: 'west', y: 583, m: 4,
    title: t('Hittin', 'Hattin', 'وقعة حطين', 'Hattin'),
    text: t('Salah ad-Din beat the army of the Crusader kingdom in the heat of summer.', 'Salah ad-Din battit l’armée du royaume croisé dans la chaleur de l’été.', 'هزم صلاح الدين جيش الفرنج في شدة الحر.', 'Salah ad-Din venció al ejército del reino cruzado en el calor del verano.'),
    l: 'tradition', r: [],
    b: b(10563, '16/581', 'وَذَلِكَ لِخَمْسٍ بَقِينَ مِنْ رَبِيعٍ الْآخَرِ فِي شِدَّةِ الْحَرِّ'),
  },
  {
    id: 'jerusalem-back', era: 'west', y: 583, m: 7,
    title: t('Jerusalem returns', 'Jérusalem revient', 'عودة بيت المقدس', 'Vuelve Jerusalén'),
    text: t('Three months after Hittin the city surrendered to Salah ad-Din, and its people were allowed to leave for a ransom.', 'Trois mois après Hattin, la ville se rendit à Salah ad-Din, et ses habitants purent partir contre une rançon.', 'بعد حطين بثلاثة أشهر تسلّم صلاح الدين المدينة صلحًا، وأُذن لأهلها بالخروج على فداء.', 'Tres meses después de Hattin, la ciudad se rindió a Salah ad-Din, y sus habitantes pudieron marcharse por un rescate.'),
    l: 'tradition', r: [],
    b: b(10569, '16/587', 'وَذَلِكَ يَوْمَ السَّابِعِ وَالْعِشْرِينَ مِنْ رَجَبٍ'),
  },

  // ---- 654 to 986
  {
    id: 'fire', era: 'after', y: 654, m: 6,
    title: t('The fire of the Hijaz', 'Le feu du Hijaz', 'نار الحجاز', 'El fuego del Hiyaz'),
    text: t('Lava burst out near Madinah. Scholars of the time saw in it the fire that the Prophet ﷺ had foretold, which lights up the necks of camels in Busra.', 'De la lave jaillit près de Médine. Les savants de l’époque y virent le feu annoncé par le Prophète ﷺ, qui éclaire les cous des chameaux à Busra.', 'خرجت حمم قرب المدينة، ورأى فيها علماء ذلك الزمان النار التي أخبر النبي ﷺ أنها تضيء أعناق الإبل ببصرى.', 'Brotó lava cerca de Medina. Los sabios de la época vieron en ella el fuego anunciado por el Profeta ﷺ, que ilumina los cuellos de los camellos en Busra.'),
    l: 'tradition', r: ['bukhari:7118'],
    b: b(11073, '17/329', 'لَمَّا كَانَتْ لَيْلَةُ الْأَرْبِعَاءِ ثَالِثَ جُمَادَى الْآخِرَةِ سَنَةَ أَرْبَعٍ وَخَمْسِينَ وَسِتِّمِائَةٍ'),
    more: { href: '/hour', label: t('The signs of the Hour', 'Les signes de l’Heure', 'علامات الساعة', 'Las señales de la Hora') },
  },
  {
    id: 'baghdad-falls', era: 'after', y: 656, m: 1,
    title: t('The Mongols destroy Baghdad', 'Les Mongols détruisent Bagdad', 'سقوط بغداد بيد التتار', 'Los mongoles destruyen Bagdad'),
    text: t('Hulagu’s army killed for forty days. The caliph al-Musta‘sim was put to death in Safar, and the caliphate of Baghdad ended.', 'L’armée d’Hulagu tua pendant quarante jours. Le calife al-Musta‘sim fut mis à mort en Safar, et le califat de Bagdad prit fin.', 'أعمل جيش هولاكو السيف أربعين يومًا، وقُتل الخليفة المستعصم في صفر، وانتهت خلافة بغداد.', 'El ejército de Hulagu mató durante cuarenta días. El califa al-Musta‘sim fue ejecutado en Safar, y terminó el califato de Bagdad.'),
    l: 'tradition', r: [],
    b: b(11105, '17/361', 'وَكَانَ دُخُولُهُمْ إِلَى بَغْدَادَ فِي أَوَاخِرِ الْمُحَرَّمِ، وَمَا زَالَ السَّيْفُ يَقْتُلُ أَهْلَهَا أَرْبَعِينَ صَبَاحًا'),
  },
  {
    id: 'ayn-jalut', era: 'after', y: 658, m: 9,
    title: t('‘Ayn Jalut stops the Mongols', '‘Ayn Jalut arrête les Mongols', 'عين جالوت', '‘Ayn Yalut detiene a los mongoles'),
    text: t('Qutuz, sultan of Egypt, and Baybars beat them in Palestine on 25 Ramadan.', 'Qutuz, sultan d’Égypte, et Baybars les battirent en Palestine le 25 Ramadan.', 'هزمهم قطز سلطان مصر ومعه بيبرس بفلسطين في الخامس والعشرين من رمضان.', 'Qutuz, sultán de Egipto, y Baybars los vencieron en Palestina el 25 de Ramadán.'),
    l: 'tradition', r: [],
    b: b(11145, '17/401', 'فَكَانَ اجْتِمَاعُهُمْ عَلَى عَيْنِ جَالُوتَ يَوْمَ الْجُمُعَةِ الْخَامِسَ وَالْعِشْرِينَ مِنْ رَمَضَانَ'),
  },
  {
    id: 'constantinople', era: 'after', y: 857, m: 5,
    title: t('Constantinople is taken', 'Constantinople est prise', 'فتح القسطنطينية', 'Se toma Constantinopla'),
    text: t('The Ottoman sultan Mehmed II, aged twenty-one, entered it on 20 Jumada al-Ula, 29 May 1453.', 'Le sultan ottoman Mehmed II, âgé de vingt et un ans, y entra le 20 Joumada al-Oula, 29 mai 1453.', 'دخلها السلطان العثماني محمد الفاتح، وعمره إحدى وعشرون سنة، في 20 جمادى الأولى، 29 مايو 1453.', 'El sultán otomano Mehmed II, de veintiún años, entró en ella el 20 de Yumada al-Ula, 29 de mayo de 1453.'),
    l: 'tradition', r: [],
    b: d(125, '1/164', 'نبه السُّلْطَان على جيوشه بالاستعداد للهجوم فِي يَوْم ٢٠ جماد اول سنة ٨٥٧ ٢٩ مايو سنة ١٤٥٣'),
  },
  {
    id: 'granada', era: 'after', y: 897, m: 3,
    title: t('Granada falls', 'Grenade tombe', 'سقوط غرناطة', 'Cae Granada'),
    text: t('The last Muslim kingdom of al-Andalus surrendered under a treaty that was soon broken. Many of its people crossed to Morocco.', 'Le dernier royaume musulman d’al-Andalus se rendit par un traité vite rompu. Beaucoup de ses habitants passèrent au Maroc.', 'سلّمت آخر مملكة للمسلمين في الأندلس على عهد نُقض بعد قليل، وعبر كثير من أهلها إلى المغرب.', 'El último reino musulmán de al-Ándalus se rindió con un tratado que pronto se rompió. Muchos de sus habitantes pasaron a Marruecos.'),
    l: 'tradition', r: [],
    b: i(799, '4/104', 'وَفِي ثَانِي ربيع الأول من السّنة أَعنِي سنة سبع وَتِسْعين وَثَمَانمِائَة استولى النَّصَارَى على الْحَمْرَاء'),
  },
  {
    id: 'three-kings', era: 'after', y: 986, m: 5,
    title: t('Wadi al-Makhazin, the Battle of the Three Kings', 'Oued al-Makhazine, la bataille des Trois Rois', 'معركة وادي المخازن', 'Wadi al-Majazin, la batalla de los Tres Reyes'),
    text: t('On the last day of Jumada al-Ula, 4 August 1578, Morocco beat Sebastian of Portugal. Three kings died that day.', 'Le dernier jour de Joumada al-Oula, 4 août 1578, le Maroc battit Sébastien de Portugal. Trois rois moururent ce jour-là.', 'في آخر يوم من جمادى الأولى، 4 أغسطس 1578، هزم المغرب سبستيان ملك البرتغال، ومات في ذلك اليوم ثلاثة ملوك.', 'El último día de Yumada al-Ula, 4 de agosto de 1578, Marruecos venció a Sebastián de Portugal. Tres reyes murieron ese día.'),
    l: 'tradition', r: [],
    b: i(942, '5/82', 'وَكَانَ التقاء الجمعين يَوْم الِاثْنَيْنِ منسلخ جُمَادَى الأولى سنة سِتّ وَثَمَانِينَ وَتِسْعمِائَة'),
  },

  // ---- close to us
  {
    id: 'caliphate-ends', era: 'near', y: 1342, m: 7,
    title: t('The Ottoman caliphate is abolished', 'Le califat ottoman est aboli', 'إلغاء الخلافة العثمانية', 'Se abole el califato otomano'),
    text: t('The parliament of Turkey ended it on 3 March 1924, in Rajab 1342.', 'Le parlement de Turquie y mit fin le 3 mars 1924, en Rajab 1342.', 'ألغاها البرلمان التركي في 3 مارس 1924، الموافق رجب 1342.', 'El parlamento de Turquía lo abolió el 3 de marzo de 1924, en Rayab de 1342.'),
    l: 'tradition', r: [],
    url: wiki('Abolition of the Caliphate', 'إلغاء الخلافة', 'Abolition_of_the_Caliphate'),
  },
  {
    id: 'morocco', era: 'near', y: 1375, m: 7,
    title: t('Morocco is independent', 'Le Maroc est indépendant', 'استقلال المغرب', 'Marruecos es independiente'),
    text: t('The agreement that ended the French protectorate was signed on 2 March 1956, in Rajab 1375.', 'L’accord qui mit fin au protectorat français fut signé le 2 mars 1956, en Rajab 1375.', 'وُقّع الاتفاق الذي أنهى الحماية الفرنسية في 2 مارس 1956، الموافق رجب 1375.', 'El acuerdo que puso fin al protectorado francés se firmó el 2 de marzo de 1956, en Rayab de 1375.'),
    l: 'tradition', r: [],
    url: wiki('French protectorate in Morocco', 'الحماية الفرنسية على المغرب', 'French_protectorate_in_Morocco'),
  },
]

export const eventsOfMonth = (m: number): YearEvent[] => YEAR_EVENTS.filter((e) => e.m === m)

/** For `npm run verify:duas`: every sentence copied from a book, and every reference. */
export const YEAR_BOOKS = [
  ...COUNT_STEPS.flatMap((s) => (s.b ? [{ where: `hijriYears/${s.id}`, at: s.b.at, ar: s.b.ar }] : [])),
  ...YEAR_EVENTS.flatMap((e) => (e.b ? [{ where: `hijriYears/${e.id}`, at: e.b.at, ar: e.b.ar }] : [])),
]
export const YEAR_REFS = [...COUNT_STEPS, ...YEAR_EVENTS].map((e) => ({ where: `hijriYears/${e.id}`, r: e.r }))
