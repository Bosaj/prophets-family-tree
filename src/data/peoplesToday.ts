// Peoples of today and how Islam reached them: what they believed before, how Islam came, who kept another faith,
// and what remains (issue #61). It follows `nations.ts`, which holds the peoples the Qur'an and the hadith speak of.
//
// Rules of this file:
// - Peoples, never "races". No people is praised or blamed as a whole, and the list does not claim to be complete.
// - Conquest, trade, teachers, taxes and captivity are named as historians name them. A number is never given
//   without its source.
// - Those who kept their religion are spoken of with respect, under "Those who kept another faith".
// - History (`s`, keys of SPREAD_SOURCES) is kept apart from what the Qur'an and the hadith say (`fact`, `quote`),
//   which carry their level. History is never used to prove revelation.
// - A people has one dated point on the map, never an area: peoples have no borders here.
// - Arabic hadith quotes are copied from the hadith they cite and checked by `npm run verify:duas`.
import type { Fact, L4, Level, Ref } from './types'
import type { Supplication } from './duas'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })
const f = (l: Level, text: L4, ...r: Ref[]): Fact & { t: L4 } => ({ l, t: text, r })
const q = (id: string, ar: string, meaning: L4, r: Ref[], extra: Partial<Supplication> = {}): Supplication => ({ id, ar, meaning, r, l: 'hadith', ...extra })
/** A source written in English only: the label says so in the other languages, and Arabic readers get its title in Arabic. */
const src = (name: string, ar: string, url: string) => ({ label: t(name, `${name} (en anglais)`, `${ar} (بالإنجليزية)`, `${name} (en inglés)`), url })
const wiki = (title: string, ar: string, path: string) => src(`Wikipedia: ${title}`, `ويكيبيديا، ${ar}`, `https://en.wikipedia.org/wiki/${path}`)

export const SPREAD_SOURCES = {
  africanAmerican: wiki('African-American Muslims', 'المسلمون الأمريكيون الأفارقة', 'African-American_Muslims'),
  ajam: wiki('Ajam', 'عجم', 'Ajam'),
  albanians: wiki('Albanians', 'الألبان', 'Albanians'),
  arabs: wiki('Arabs', 'العرب', 'Arabs'),
  bidayaArabs: {
    label: t('Ibn Kathir, al-Bidaya wa al-Nihaya, 3/100', 'Ibn Kathir, al-Bidaya wa an-Nihaya, 3/100', 'ابن كثير، البداية والنهاية، 3/100', 'Ibn Kazir, al-Bidaya wa an-Nihaya, 3/100'),
    url: 'https://shamela.ws/book/4445/1201',
  },
  christianity: wiki('Christianity', 'المسيحية', 'Christianity'),
  christiansPeople: wiki('Christians', 'المسيحيون', 'Christians'),
  copts: wiki('Copts', 'الأقباط', 'Copts'),
  greeks: wiki('Greeks', 'اليونانيون', 'Greeks'),
  habeshaPeoples: wiki('Habesha peoples', 'شعوب الحبشة', 'Habesha_peoples'),
  huiPeople: wiki('Hui people', 'شعب الهوي', 'Hui_people'),
  jewish: wiki('Jews', 'اليهود', 'Jews'),
  khaldunAjam: {
    label: t('Ibn Khaldun, al-Muqaddimah, 1/747–748', 'Ibn Khaldun, al-Muqaddima, 1/747–748', 'ابن خلدون، المقدمة، 1/747–748', 'Ibn Jaldún, al-Muqaddima, 1/747–748'),
    url: 'https://shamela.ws/book/12320/745',
  },
  malaysPeople: wiki('Malays (ethnic group)', 'الملايو', 'Malays_(ethnic_group)'),
  mandinka: wiki('Mandinka people', 'شعب الماندينكا', 'Mandinka_people'),
  mongolsPeople: wiki('Mongols', 'المغول', 'Mongols'),
  moriscosPeople: wiki('Moriscos', 'الموريسكيون', 'Moriscos'),
  moroccanJews: wiki('Moroccan Jews', 'اليهود المغاربة', 'Moroccan_Jews'),
  persiansPeople: wiki('Persians', 'الفرس', 'Persians'),
  soninke: wiki('Soninke people', 'شعب السوننكي', 'Soninke_people'),
  southAsians: wiki('South Asian Muslims', 'مسلمو جنوب آسيا', 'South_Asian_Muslims'),
  syriacChr: wiki('Syriac Christianity', 'المسيحية السريانية', 'Syriac_Christianity'),
  tatarsAll: wiki('Tatars', 'التتار', 'Tatars'),
  albania: wiki('Religion in Albania', 'الدين في ألبانيا', 'Religion_in_Albania'),
  almohad: wiki('Almohad Caliphate', 'الدولة الموحدية', 'Almohad_Caliphate'),
  almoravid: src('EBSCO: Almoravid Empire', 'موسوعة إبسكو، دولة المرابطين', 'https://www.ebsco.com/research-starters/history/almoravid-empire'),
  andalus: wiki('Al-Andalus', 'الأندلس', 'Al-Andalus'),
  arabchr: wiki('Arab Christians', 'المسيحيون العرب', 'Arab_Christians'),
  assyrian: wiki('Assyrian people', 'الشعب الآشوري', 'Assyrian_people'),
  baghdad: wiki('Siege of Baghdad', 'حصار بغداد', 'Siege_of_Baghdad'),
  bakri: src('Al-Bakri on Ghana, 11th century (John Jay College)', 'البكري عن غانة، القرن الحادي عشر (كلية جون جاي)', 'https://jjcweb.jjay.cuny.edu/history/worldspring09/paperdemo/albakri.html'),
  banbhore: src('UNESCO: Port of Banbhore', 'اليونسكو، ميناء بنبهور', 'https://whc.unesco.org/en/tentativelists/1885/'),
  baqt: wiki('Baqt', 'معاهدة البقط', 'Baqt'),
  berbers: wiki('Berbers', 'الأمازيغ', 'Berbers'),
  berke: wiki('Berke', 'بركة خان', 'Berke'),
  berberRevolt: wiki('Berber Revolt', 'ثورة البربر', 'Berber_Revolt'),
  bolgar: src('UNESCO: Bolgar', 'اليونسكو، بلغار', 'https://whc.unesco.org/en/list/981/'),
  bosnia: wiki('Islamization of Bosnia and Herzegovina', 'انتشار الإسلام في البوسنة والهرسك', 'Islamization_of_Bosnia_and_Herzegovina'),
  bosniaTax: src('Economic History Society: Peasants into Muslims', 'جمعية التاريخ الاقتصادي، من فلاحين إلى مسلمين', 'https://ehs.org.uk/article/peasants-into-muslims-poverty-and-conversions-to-islam-in-ottoman-bosnia/'),
  bosniaks: wiki('Bosniaks', 'البوشناق', 'Bosniaks'),
  bulliet: src('Encyclopaedia Iranica: Conversion of Iranians to Islam', 'الموسوعة الإيرانية، إسلام الإيرانيين', 'https://www.iranicaonline.org/articles/conversion-ii/'),
  cohen: src('Mark R. Cohen, Under Crescent and Cross', 'مارك كوهين، بين الهلال والصليب', 'https://press.princeton.edu/books/ebook/9781400844333/under-crescent-and-cross-0'),
  coptic: wiki('Coptic language', 'اللغة القبطية', 'Coptic_language'),
  cordoba: src('UNESCO: Historic Centre of Cordoba', 'اليونسكو، مركز قرطبة التاريخي', 'https://whc.unesco.org/en/list/313/'),
  ctesiphon: wiki('Ctesiphon', 'المدائن', 'Ctesiphon'),
  eaton: src('Richard M. Eaton, The Rise of Islam and the Bengal Frontier', 'ريتشارد إيتون، صعود الإسلام وتخوم البنغال', 'https://publishing.cdlib.org/ucpressebooks/public/book/the-rise-of-islam-and-the-bengal-frontier-1204-1760.html'),
  eatonIndia: src('Richard M. Eaton, Approaches to the Study of Conversion to Islam in India', 'ريتشارد إيتون، دراسة التحول إلى الإسلام في الهند', 'https://jan.ucc.nau.edu/sj6/eatonapproachconversion.pdf'),
  egypt: wiki('Islamization of Egypt', 'انتشار الإسلام في مصر', 'Islamization_of_Egypt'),
  ethiopia: wiki('Islam in Ethiopia', 'الإسلام في إثيوبيا', 'Islam_in_Ethiopia'),
  ghazan: wiki('Ghazan', 'غازان خان', 'Ghazan'),
  goldenHorde: wiki('Golden Horde', 'القبيلة الذهبية', 'Golden_Horde'),
  harar: src('UNESCO: Harar Jugol', 'اليونسكو، هرر', 'https://whc.unesco.org/en/list/1189/'),
  hinduIndonesia: wiki('Hinduism in Indonesia', 'الهندوسية في إندونيسيا', 'Hinduism_in_Indonesia'),
  hui: src('EBSCO: Hui people', 'موسوعة إبسكو، شعب الهوي', 'https://www.ebsco.com/research-starters/ethnic-and-cultural-studies/hui-people'),
  hunayn: wiki('Hunayn ibn Ishaq', 'حنين بن إسحاق', 'Hunayn_ibn_Ishaq'),
  indonesia: wiki('Spread of Islam in Indonesia', 'انتشار الإسلام في إندونيسيا', 'Spread_of_Islam_in_Indonesia'),
  islamAmericas: wiki('Islam in the United States', 'الإسلام في الولايات المتحدة', 'Islam_in_the_United_States'),
  islamChina: wiki('History of Islam in China', 'تاريخ الإسلام في الصين', 'History_of_Islam_in_China'),
  jews: wiki('History of the Jews under Muslim rule', 'تاريخ اليهود تحت الحكم الإسلامي', 'History_of_the_Jews_under_Muslim_rule'),
  judeoArabic: wiki('Judeo-Arabic', 'العربية اليهودية', 'Judeo-Arabic'),
  kairouan: src('UNESCO: Kairouan', 'اليونسكو، القيروان', 'https://whc.unesco.org/en/list/499/'),
  karakhanid: wiki('Kara-Khanid Khanate', 'الدولة القراخانية', 'Kara-Khanid_Khanate'),
  kashgari: wiki('Mahmud al-Kashgari', 'محمود الكاشغري', 'Mahmud_al-Kashgari'),
  kilwa: src('UNESCO: Ruins of Kilwa Kisiwani', 'اليونسكو، آثار كلوة', 'https://whc.unesco.org/en/list/144'),
  kurds: wiki('Kurds', 'الكرد', 'Kurds'),
  kurdMuslims: wiki('Kurdish Muslims', 'المسلمون الكرد', 'Kurdish_Muslims'),
  maimonides: wiki('Maimonides', 'موسى بن ميمون', 'Maimonides'),
  male: wiki('Malê revolt', 'ثورة الماليه', 'Mal%C3%AA_revolt'),
  manuscripts: wiki('Timbuktu Manuscripts', 'مخطوطات تمبكتو', 'Timbuktu_Manuscripts'),
  manzikert: wiki('Battle of Manzikert', 'معركة ملاذكرد', 'Battle_of_Manzikert'),
  mappila: wiki('Mappila Muslims', 'مسلمو المابيلا', 'Mappila_Muslims'),
  mongolia: wiki('Religion in Mongolia', 'الدين في منغوليا', 'Religion_in_Mongolia'),
  moriscos: wiki('Expulsion of the Moriscos', 'طرد الموريسكيين', 'Expulsion_of_the_Moriscos'),
  muwallad: wiki('Muladí', 'المولّدون', 'Mulad%C3%AD'),
  nubians: wiki('Nubians', 'النوبيون', 'Nubians'),
  omar: src('Library of Congress: the autobiography of Omar Ibn Said', 'مكتبة الكونغرس، سيرة عمر بن سعيد', 'https://blogs.loc.gov/loc/2019/01/new-online-rare-autobiography-in-arabic-by-enslaved-american/'),
  omarFaith: wiki('Omar ibn Said', 'عمر بن سعيد', 'Omar_ibn_Said'),
  parsis: wiki('Parsis', 'البارسيون', 'Parsis'),
  persian: wiki('Persian language', 'اللغة الفارسية', 'Persian_language'),
  pew: src('Pew Research Center, 2025: How the global Muslim population changed', 'مركز بيو للأبحاث، 2025م، تغير عدد المسلمين في العالم', 'https://www.pewresearch.org/religion/2025/06/09/muslim-population-change/'),
  pewEgypt: src('Pew Research Center, 2011: How many Christians are there in Egypt?', 'مركز بيو للأبحاث، 2011م، كم عدد النصارى في مصر؟', 'https://www.pewresearch.org/religion/2011/02/16/how-many-christians-are-there-in-egypt/'),
  populationExchange: wiki('Population exchange between Greece and Turkey', 'التبادل السكاني بين اليونان وتركيا', 'Population_exchange_between_Greece_and_Turkey'),
  quanzhou: src('UNESCO: Quanzhou', 'اليونسكو، تشوانتشو', 'https://whc.unesco.org/en/list/1561/'),
  rumMillet: wiki('Rum millet', 'ملة الروم', 'Rum_millet'),
  saladin: wiki('Saladin', 'صلاح الدين الأيوبي', 'Saladin'),
  saleh: src('Mohamed Saleh, The Journal of Economic History', 'محمد صالح، مجلة التاريخ الاقتصادي', 'https://www.cambridge.org/core/journals/journal-of-economic-history/article/on-the-road-to-heaven-taxation-conversions-and-the-copticmuslim-socioeconomic-gap-in-medieval-egypt/3407860149F95ACC44E489D1D7F526FB'),
  satuq: wiki('Sultan Satuq Bughra Khan', 'ستوق بغرا خان', 'Sultan_Satuq_Bughra_Khan'),
  shanga: wiki('Shanga', 'شانغا', 'Shanga,_Pate_Island'),
  spanishArabic: wiki('Arabic influence on the Spanish language', 'أثر العربية في الإسبانية', 'Arabic_language_influence_on_the_Spanish_language'),
  spice: src('Stanford SPICE: The Spread of Islam in West Africa', 'جامعة ستانفورد، انتشار الإسلام في غرب أفريقيا', 'https://spice.fsi.stanford.edu/docs/the_spread_of_islam_in_west_africa_containment_mixing_and_reform_from_the_eighth_to_the_twentieth_century'),
  sudan: wiki('Islamization of the Sudan region', 'انتشار الإسلام في بلاد السودان', 'Islamization_of_the_Sudan_region'),
  swahili: wiki('Swahili language', 'اللغة السواحيلية', 'Swahili_language'),
  swahiliPeople: wiki('Swahili people', 'الشعب السواحيلي', 'Swahili_people'),
  taghlib: wiki('Taghlib', 'تغلب', 'Taghlib'),
  tannous: src('Jack Tannous, The Making of the Medieval Middle East (review)', 'جاك طنوس، نشأة الشرق الأوسط الوسيط (مراجعة)', 'https://muse.jhu.edu/article/752071/pdf'),
  tatars: wiki('Volga Tatars', 'تتار الفولغا', 'Volga_Tatars'),
  throneHall: wiki('Throne Hall of Dongola', 'قاعة العرش في دنقلا', 'Throne_Hall_of_Dongola'),
  timbuktu: src('UNESCO: Timbuktu', 'اليونسكو، تمبكتو', 'https://whc.unesco.org/en/list/119/'),
  turkic: wiki('Turkic peoples', 'الشعوب التركية', 'Turkic_peoples'),
  volga: wiki('Volga Bulgaria', 'بلغار الفولغا', 'Volga_Bulgaria'),
  vryonis: src(
    'Speros Vryonis, The Decline of Medieval Hellenism in Asia Minor and the Process of Islamization', 'سبيروس فريونيس، انحسار الهيلينية في آسيا الصغرى وانتشار الإسلام',
    'https://fulcrum.org/concern/monographs/c247ds22r?locale=en',
  ),
  yazidis: wiki('Yazidi genocide', 'الإبادة الجماعية للإيزيديين', 'Yazidi_genocide'),
  zoroastrians: src('Encyclopaedia Iranica: Zoroastrianism after the Arab conquest', 'الموسوعة الإيرانية، الزرادشتية بعد الفتح العربي', 'https://www.iranicaonline.org/articles/zoroastrianism-02-arab-conquest-to-modern/'),
} satisfies Record<string, { label: L4; url: string }>

export type SpreadSource = keyof typeof SPREAD_SOURCES

/** A statement of history and the pages that say it. */
export interface Told {
  t: L4
  s: SpreadSource[]
}
const h = (text: L4, ...s: SpreadSource[]): Told => ({ t: text, s })

/** The ways Islam reached peoples. A people often knew several. */
export type SpreadWay = 'call' | 'rule' | 'trade' | 'ruler' | 'captivity'
/** Where the people stands today. Used for the colour of the label and of the map point. */
export type SpreadOutcome = 'most' | 'part' | 'kept' | 'ended'
export type SpreadRegion = 'arabia' | 'east' | 'maghreb' | 'africa' | 'asia' | 'europe'

export interface PeopleToday {
  id: string
  region: SpreadRegion
  name: L4
  ways: SpreadWay[]
  outcome: SpreadOutcome
  before: Told
  arrival: Told
  /** Those who kept another faith, then and now. */
  kept?: Told
  /** What remains today: language, places, numbers. */
  trace?: Told
  /** What the Qur'an or the hadith says about them or about one of them. */
  fact?: Fact & { t: L4 }
  quote?: Supplication
  /** Their page among the peoples of the Qur'an (id of `NATIONS`). */
  seeAlso?: string
  /** One place and one date. */
  point: { lat: number; lng: number; date: L4; label: L4 }
}

export const SPREAD_REGIONS: { id: SpreadRegion; title: L4 }[] = [
  { id: 'arabia', title: t('Arabia and its neighbours', 'L’Arabie et ses voisins', 'جزيرة العرب وجيرانها', 'Arabia y sus vecinos') },
  { id: 'east', title: t('Persia, the mountains and the steppe', 'La Perse, les montagnes et la steppe', 'فارس والجبال والسهوب', 'Persia, las montañas y la estepa') },
  { id: 'maghreb', title: t('The Maghreb and al-Andalus', 'Le Maghreb et al-Andalus', 'بلاد المغرب والأندلس', 'El Magreb y al-Ándalus') },
  { id: 'africa', title: t('The Nile and Africa south of the Sahara', 'Le Nil et l’Afrique au sud du Sahara', 'وادي النيل وأفريقيا جنوب الصحراء', 'El Nilo y África al sur del Sahara') },
  { id: 'asia', title: t('India, the islands and China', 'L’Inde, les îles et la Chine', 'الهند والجزر والصين', 'La India, las islas y China') },
  { id: 'europe', title: t('From Anatolia to the Americas', 'De l’Anatolie aux Amériques', 'من الأناضول إلى الأمريكتين', 'De Anatolia a América') },
]

export const PEOPLES_TODAY: PeopleToday[] = [
  // Arabia and its neighbours
  {
    id: 'arabs',
    region: 'arabia',
    name: t('The Arabs', 'Les Arabes', 'العرب', 'Los árabes'),
    ways: ['call', 'rule'],
    outcome: 'most',
    before: h(
      t(
        'Many worshipped idols. Some tribes were Christian, such as Taghlib, and others Jewish.',
        'Beaucoup adoraient des idoles. Certaines tribus étaient chrétiennes, comme Taghlib, et d’autres juives.',
        'كان كثير منهم يعبد الأصنام، وكانت بعض قبائلهم نصرانية كتغلب، وبعضها يهودية.',
        'Muchos adoraban ídolos. Algunas tribus eran cristianas, como Taghlib, y otras judías.',
      ),
      'taghlib',
      'jews',
    ),
    arrival: h(
      t(
        'The message was first heard among them, in Mecca, then in Medina. Within a few years most of Arabia had joined. Beyond Arabia, Christian Arab tribes converted step by step, over generations.',
        'Le message fut d’abord entendu chez eux, à La Mecque, puis à Médine. En quelques années, presque toute l’Arabie l’avait rejoint. Hors d’Arabie, des tribus arabes chrétiennes se convertirent peu à peu, sur des générations.',
        'فيهم سُمعت الرسالة أول مرة، في مكة ثم في المدينة، وفي سنوات قليلة دخل أكثر أهل جزيرة العرب في الإسلام. أما خارج الجزيرة فأسلمت قبائل عربية نصرانية شيئًا فشيئًا على مدى أجيال.',
        'El mensaje se oyó primero entre ellos, en La Meca y luego en Medina. En pocos años casi toda Arabia se había unido. Fuera de Arabia, tribus árabes cristianas se convirtieron poco a poco, durante generaciones.',
      ),
      'taghlib',
      'tannous',
    ),
    kept: h(
      t(
        'Taghlib stayed largely Christian until the 9th century. Arab Christians still live in Lebanon, Syria, Jordan, Palestine and Iraq.',
        'Taghlib resta en grande partie chrétienne jusqu’au IXe siècle. Des chrétiens arabes vivent toujours au Liban, en Syrie, en Jordanie, en Palestine et en Irak.',
        'بقي أكثر تغلب على النصرانية إلى القرن التاسع الميلادي. ولا يزال في لبنان وسوريا والأردن وفلسطين والعراق عرب نصارى.',
        'Taghlib siguió siendo en gran parte cristiana hasta el siglo IX. Aún viven árabes cristianos en el Líbano, Siria, Jordania, Palestina e Irak.',
      ),
      'taghlib',
      'arabchr',
    ),
    trace: h(
      t(
        'Most Muslims are not Arabs: only about one in five lives in the Middle East and North Africa.',
        'La plupart des musulmans ne sont pas arabes : environ un sur cinq seulement vit au Moyen-Orient et en Afrique du Nord.',
        'أكثر المسلمين من غير العرب، ولا يعيش في الشرق الأوسط وشمال أفريقيا إلا نحو خُمسهم.',
        'La mayoría de los musulmanes no son árabes: solo uno de cada cinco vive en Oriente Medio y el norte de África.',
      ),
      'pew',
    ),
    fact: f(
      'hadith',
      t(
        'Many tribes waited to see whether the Prophet ﷺ would prevail over his own people. After the conquest of Mecca they hurried to Islam. After his death some left it, and Abu Bakr fought those who refused the zakat.',
        'Beaucoup de tribus attendaient de voir si le Prophète ﷺ l’emporterait sur son propre peuple. Après la conquête de La Mecque, elles s’empressèrent d’embrasser l’islam. Après sa mort, certaines le quittèrent, et Abu Bakr combattit ceux qui refusaient la zakat.',
        'كانت قبائل كثيرة تنتظر: أيظهر النبي ﷺ على قومه؟ فلما فُتحت مكة بادرت إلى الإسلام. وبعد وفاته ارتد بعض العرب، وقاتل أبو بكر من منع الزكاة.',
        'Muchas tribus esperaban a ver si el Profeta ﷺ prevalecía sobre su propio pueblo. Tras la conquista de La Meca se apresuraron a abrazar el islam. Tras su muerte algunas lo abandonaron, y Abu Bakr combatió a quienes se negaban a pagar el zakat.',
      ),
      'bukhari:4302',
      'bukhari:1399',
      '110:2',
    ),
    seeAlso: 'quraysh',
    point: { lat: 21.4225, lng: 39.8262, date: t('630', '630', '630م', '630'), label: t('The conquest of Mecca', 'La conquête de La Mecque', 'فتح مكة', 'La conquista de La Meca') },
  },
  {
    id: 'jews',
    region: 'arabia',
    name: t('The Jews', 'Les Juifs', 'اليهود', 'Los judíos'),
    ways: ['call', 'rule'],
    outcome: 'kept',
    before: h(
      t(
        'Heirs of the Torah, with old communities in Arabia, Iraq, Egypt, the Maghreb and Spain.',
        'Héritiers de la Torah, avec d’anciennes communautés en Arabie, en Irak, en Égypte, au Maghreb et en Espagne.',
        'ورثة التوراة، وكانت لهم جماعات قديمة في جزيرة العرب والعراق ومصر والمغرب وإسبانيا.',
        'Herederos de la Torá, con antiguas comunidades en Arabia, Irak, Egipto, el Magreb y España.',
      ),
      'jews',
    ),
    arrival: h(
      t(
        'Under Muslim rule they were a protected people (dhimma): free to practise their religion, in return for a tax and a lower legal rank.',
        'Sous le pouvoir musulman, ils furent un peuple protégé (dhimma) : libres de pratiquer leur religion, contre un impôt et un rang juridique inférieur.',
        'كانوا في ظل الحكم الإسلامي أهل ذمة: يقيمون شعائر دينهم أحرارًا ويؤدون الجزية، ومنزلتهم في القانون أدنى من منزلة المسلمين.',
        'Bajo el gobierno musulmán fueron un pueblo protegido (dhimma): libres de practicar su religión, a cambio de un impuesto y de un rango legal inferior.',
      ),
      'jews',
    ),
    kept: h(
      t(
        'Most kept their faith. Their treatment changed with time and place: the Almohads, in the 12th century, forced conversions, while other lands took in Jews fleeing Europe. Historians find neither constant harmony nor constant persecution.',
        'La plupart gardèrent leur foi. Leur sort changea selon l’époque et le lieu : les Almohades, au XIIe siècle, forcèrent des conversions, tandis que d’autres terres accueillirent des juifs fuyant l’Europe. Les historiens ne trouvent ni harmonie constante ni persécution constante.',
        'بقي أكثرهم على دينهم. واختلفت معاملتهم باختلاف الزمان والمكان: فقد أكره الموحدون بعضهم على الإسلام في القرن الثاني عشر الميلادي، وآوت بلاد أخرى يهودًا فرّوا من أوروبا. ولا يجد المؤرخون وئامًا دائمًا ولا اضطهادًا دائمًا.',
        'La mayoría conservó su fe. Su trato cambió según la época y el lugar: los almohades, en el siglo XII, forzaron conversiones, mientras otras tierras acogieron a judíos que huían de Europa. Los historiadores no hallan ni armonía constante ni persecución constante.',
      ),
      'jews',
      'almohad',
      'cohen',
    ),
    trace: h(
      t(
        'Saadia Gaon, Judah Halevi and Maimonides wrote in Judeo-Arabic. Maimonides, a physician at Saladin’s court, died in Egypt in 1204. In the mid-20th century most Jews left the Muslim countries.',
        'Saadia Gaon, Juda Halévi et Maïmonide écrivirent en judéo-arabe. Maïmonide, médecin à la cour de Saladin, mourut en Égypte en 1204. Au milieu du XXe siècle, la plupart des juifs quittèrent les pays musulmans.',
        'كتب سعديا الفيومي ويهوذا اللاوي وموسى بن ميمون بالعربية اليهودية. وكان ابن ميمون طبيبًا في بلاط صلاح الدين، وتوفي في مصر سنة 1204م. وفي منتصف القرن العشرين رحل معظم اليهود عن بلاد المسلمين.',
        'Saadia Gaón, Yehudá Haleví y Maimónides escribieron en judeoárabe. Maimónides, médico en la corte de Saladino, murió en Egipto en 1204. A mediados del siglo XX la mayoría de los judíos dejó los países musulmanes.',
      ),
      'judeoArabic',
      'maimonides',
      'jews',
    ),
    fact: f(
      'quran',
      t(
        'The Qur’an blames some of the People of the Book and praises others: they are not all alike. In Medina the rabbi ‘Abdullah ibn Salam believed, but few followed him.',
        'Le Coran blâme certains des Gens du Livre et en loue d’autres : ils ne sont pas tous pareils. À Médine, le rabbin ‘Abdullah ibn Salam crut, mais peu le suivirent.',
        'يذم القرآن بعض أهل الكتاب ويثني على آخرين منهم، فليسوا سواء. وفي المدينة آمن الحبر عبد الله بن سلام، ولم يتبعه من قومه إلا قليل.',
        'El Corán reprocha a unos de la Gente del Libro y elogia a otros: no todos son iguales. En Medina el rabino ‘Abdullah ibn Salam creyó, pero pocos lo siguieron.',
      ),
      '3:113',
      '3:199',
      'bukhari:3329',
      'bukhari:3941',
    ),
    quote: q(
      'jew-funeral',
      'مَرَّتْ بِهِ جَنَازَةٌ فَقَامَ فَقِيلَ لَهُ إِنَّهَا جَنَازَةُ يَهُودِيٍّ. فَقَالَ أَلَيْسَتْ نَفْسًا',
      t(
        'A funeral passed by the Prophet ﷺ and he stood up. They told him: it is the funeral of a Jew. He said: Is it not a soul?',
        'Un cortège funèbre passa devant le Prophète ﷺ et il se leva. On lui dit : c’est l’enterrement d’un juif. Il répondit : N’est-ce pas une âme ?',
        'مرّت بالنبي ﷺ جنازة يهودي فقام لها، فلما كُلّم في ذلك بيّن أنها نفس.',
        'Pasó un cortejo fúnebre ante el Profeta ﷺ y él se puso en pie. Le dijeron: es el entierro de un judío. Respondió: ¿Acaso no es un alma?',
      ),
      ['bukhari:1312'],
    ),
    seeAlso: 'bani_israil',
    point: { lat: 30.0061, lng: 31.2301, date: t('1204', '1204', '1204م', '1204'), label: t('Maimonides dies in Egypt', 'Maïmonide meurt en Égypte', 'وفاة ابن ميمون بمصر', 'Maimónides muere en Egipto') },
  },
  {
    id: 'copts',
    region: 'arabia',
    name: t('Egyptians and Copts', 'Égyptiens et Coptes', 'المصريون والأقباط', 'Egipcios y coptos'),
    ways: ['rule', 'call'],
    outcome: 'most',
    before: h(
      t(
        'Christians for the most part, under Byzantine rule.',
        'Chrétiens pour la plupart, sous le pouvoir byzantin.',
        'كان أكثرهم نصارى، وكانت بلادهم تحت الحكم البيزنطي.',
        'Cristianos en su mayoría, bajo gobierno bizantino.',
      ),
      'saleh',
      'egypt',
    ),
    arrival: h(
      t(
        'Egypt came under Muslim rule between 639 and 642. Conversion took centuries: in 1200, by one economist’s estimate, 16% of Egyptians were still not Muslim. The poll tax, kept until 1856, led poorer Copts to convert, but it was not the only cause. Some rulers also persecuted Christians.',
        'L’Égypte passa sous pouvoir musulman entre 639 et 642. La conversion prit des siècles : en 1200, selon l’estimation d’un économiste, 16 % des Égyptiens n’étaient toujours pas musulmans. L’impôt par tête, maintenu jusqu’en 1856, poussa des Coptes pauvres à se convertir, mais ce ne fut pas la seule cause. Certains souverains persécutèrent aussi les chrétiens.',
        'دخلت مصر في الحكم الإسلامي بين سنتي 639 و642م. ودام التحول إلى الإسلام قرونًا: ففي سنة 1200م كان 16% من المصريين لا يزالون على غير الإسلام، بحسب تقدير أحد الاقتصاديين. وحملت الجزية، التي ظلت قائمة إلى سنة 1856م، فقراء من الأقباط على الإسلام، لكنها لم تكن السبب الوحيد. واضطُهد النصارى أيضًا في عهد بعض الحكام.',
        'Egipto pasó a gobierno musulmán entre 639 y 642. La conversión llevó siglos: en 1200, según la estimación de un economista, el 16 % de los egipcios aún no era musulmán. El impuesto por cabeza, mantenido hasta 1856, llevó a coptos pobres a convertirse, pero no fue la única causa. Algunos gobernantes también persiguieron a los cristianos.',
      ),
      'saleh',
      'egypt',
    ),
    kept: h(
      t(
        'The Copts kept their Church to this day: Christians are about 5% of Egyptians. Muslims and Copts of Egypt mostly descend from the same people.',
        'Les Coptes ont gardé leur Église jusqu’à aujourd’hui : les chrétiens sont environ 5 % des Égyptiens. Musulmans et Coptes d’Égypte descendent pour l’essentiel du même peuple.',
        'حافظ الأقباط على كنيستهم إلى اليوم، والنصارى نحو 5% من المصريين. ومعظم المسلمين والأقباط في مصر من أصل واحد.',
        'Los coptos han conservado su Iglesia hasta hoy: los cristianos son alrededor del 5 % de los egipcios. Musulmanes y coptos de Egipto descienden en su mayoría del mismo pueblo.',
      ),
      'pewEgypt',
      'saleh',
    ),
    trace: h(
      t(
        'Arabic slowly replaced Coptic, the last form of the language of the Pharaohs. Coptic is still the language of prayer in the church.',
        'L’arabe remplaça lentement le copte, dernière forme de la langue des pharaons. Le copte reste la langue de la prière à l’église.',
        'حلّت العربية شيئًا فشيئًا محل القبطية، آخر أطوار لغة الفراعنة. ولا تزال القبطية لغة الصلاة في الكنيسة.',
        'El árabe sustituyó lentamente al copto, la última forma de la lengua de los faraones. El copto sigue siendo la lengua de la oración en la iglesia.',
      ),
      'coptic',
    ),
    fact: f(
      'hadith',
      t(
        'The Prophet ﷺ told his companions that they would conquer Egypt, and asked them to treat its people well, for they have a right of protection and ties of kinship.',
        'Le Prophète ﷺ annonça à ses compagnons qu’ils conquerraient l’Égypte, et leur demanda de bien traiter ses habitants, car ceux-ci ont droit à la protection et leur sont liés par la parenté.',
        'أخبر النبي ﷺ أصحابه أنهم سيفتحون مصر، وأوصاهم بأهلها خيرًا، فإن لهم ذمة ورحمًا.',
        'El Profeta ﷺ anunció a sus compañeros que conquistarían Egipto, y les pidió tratar bien a su gente, pues tienen derecho a protección y los unen a ellos lazos de parentesco.',
      ),
      'muslim:2543',
    ),
    seeAlso: 'misr',
    point: { lat: 31.2001, lng: 29.9187, date: t('639–642', '639–642', '639–642م', '639–642'), label: t('Egypt under Muslim rule', 'L’Égypte sous pouvoir musulman', 'مصر تحت الحكم الإسلامي', 'Egipto bajo gobierno musulmán') },
  },
  {
    id: 'syriacs',
    region: 'arabia',
    name: t('Syriac Christians, Assyrians', 'Chrétiens syriaques, Assyriens', 'السريان والآشوريون', 'Cristianos siríacos, asirios'),
    ways: ['rule'],
    outcome: 'kept',
    before: h(
      t(
        'Among the earliest peoples to become Christian, in Iraq, Syria and Anatolia. Their language was Aramaic.',
        'Parmi les premiers peuples devenus chrétiens, en Irak, en Syrie et en Anatolie. Leur langue était l’araméen.',
        'من أوائل الشعوب التي تنصّرت، في العراق والشام والأناضول، وكانت لغتهم الآرامية.',
        'Entre los primeros pueblos en hacerse cristianos, en Irak, Siria y Anatolia. Su lengua era el arameo.',
      ),
      'assyrian',
    ),
    arrival: h(
      t(
        'Their lands came under Muslim rule in the 630s. Those who converted did so slowly, over centuries, and for no single reason.',
        'Leurs terres passèrent sous pouvoir musulman dans les années 630. Ceux qui se convertirent le firent lentement, sur des siècles, et sans cause unique.',
        'دخلت بلادهم في الحكم الإسلامي في ثلاثينيات القرن السابع الميلادي. ومن أسلم منهم أسلم على مهل، على مدى قرون، ولأسباب شتى لا لسبب واحد.',
        'Sus tierras pasaron a gobierno musulmán en la década de 630. Quienes se convirtieron lo hicieron despacio, durante siglos, y sin una causa única.',
      ),
      'assyrian',
      'tannous',
    ),
    kept: h(
      t(
        'Their Churches and their language are alive today. The genocide of the First World War and later persecutions scattered many of them across the world.',
        'Leurs Églises et leur langue vivent encore. Le génocide de la Première Guerre mondiale et des persécutions plus récentes ont dispersé beaucoup d’entre eux dans le monde.',
        'كنائسهم ولغتهم حية إلى اليوم. وقد شتّتت الإبادة الجماعية في أثناء الحرب العالمية الأولى، وما تلاها من اضطهاد، كثيرًا منهم في أنحاء العالم.',
        'Sus Iglesias y su lengua siguen vivas. El genocidio de la Primera Guerra Mundial y persecuciones posteriores dispersaron a muchos por el mundo.',
      ),
      'assyrian',
    ),
    trace: h(
      t(
        'In 9th-century Baghdad Hunayn ibn Ishaq, a Christian physician, and his circle translated Galen, Plato and Aristotle into Syriac and Arabic.',
        'À Bagdad, au IXe siècle, Hunayn ibn Ishaq, médecin chrétien, et son cercle traduisirent Galien, Platon et Aristote en syriaque et en arabe.',
        'ترجم الطبيب النصراني حنين بن إسحاق وأصحابه في بغداد، في القرن التاسع الميلادي، كتب جالينوس وأفلاطون وأرسطو إلى السريانية والعربية.',
        'En la Bagdad del siglo IX, Hunayn ibn Ishaq, médico cristiano, y su círculo tradujeron a Galeno, Platón y Aristóteles al siríaco y al árabe.',
      ),
      'hunayn',
    ),
    point: { lat: 33.34, lng: 44.39, date: t('9th century', 'IXe siècle', 'القرن 9م', 'siglo IX'), label: t('Hunayn and the translators', 'Hunayn et les traducteurs', 'حنين والمترجمون', 'Hunayn y los traductores') },
  },
  {
    id: 'habasha',
    region: 'arabia',
    name: t('Abyssinians (Ethiopia)', 'Abyssins (Éthiopie)', 'الحبشة (إثيوبيا)', 'Abisinios (Etiopía)'),
    ways: ['call', 'trade'],
    outcome: 'part',
    before: h(
      t(
        'A Christian kingdom, Aksum, ruled by a king the Arabs called the Najashi (Negus).',
        'Un royaume chrétien, Aksoum, dont les Arabes appelaient le roi Najachi (Négus).',
        'مملكة نصرانية هي أكسوم، وكان العرب يسمون ملكها النجاشي.',
        'Un reino cristiano, Aksum, a cuyo rey los árabes llamaban Najashi (Negus).',
      ),
      'ethiopia',
    ),
    arrival: h(
      t(
        'In 615 Muslims persecuted in Mecca found shelter there. Later Islam came mostly with trade, through the ports of the Red Sea and through Zeila.',
        'En 615, des musulmans persécutés à La Mecque y trouvèrent refuge. Plus tard, l’islam vint surtout avec le commerce, par les ports de la mer Rouge et par Zeila.',
        'لجأ إليها سنة 615م مسلمون اضطُهدوا في مكة. ثم جاء الإسلام بعد ذلك مع التجارة خاصة، من موانئ البحر الأحمر ومن زيلع.',
        'En 615 los musulmanes perseguidos en La Meca hallaron allí refugio. Después el islam llegó sobre todo con el comercio, por los puertos del mar Rojo y por Zeila.',
      ),
      'ethiopia',
    ),
    kept: h(
      t(
        'Christianity remained the first religion of Ethiopia. About a third of the people are Muslims.',
        'Le christianisme est resté la première religion d’Éthiopie. Environ un tiers des habitants sont musulmans.',
        'ظلت النصرانية الدين الأول في إثيوبيا، ونحو ثلث أهلها مسلمون.',
        'El cristianismo siguió siendo la primera religión de Etiopía. Cerca de un tercio de la población es musulmana.',
      ),
      'ethiopia',
    ),
    trace: h(
      t(
        'Harar, in the east, has 82 mosques, three of them from the 10th century.',
        'Harar, à l’est, compte 82 mosquées, dont trois du Xe siècle.',
        'في هرر، شرقي البلاد، 82 مسجدًا، ثلاثة منها من القرن العاشر الميلادي.',
        'Harar, en el este, tiene 82 mezquitas, tres de ellas del siglo X.',
      ),
      'harar',
    ),
    fact: f(
      'hadith',
      t(
        'Bilal the Abyssinian was freed from slavery by Abu Bakr. ‘Umar used to say: Abu Bakr is our master, and he freed our master.',
        'Bilal l’Abyssin fut affranchi par Abu Bakr. ‘Umar disait : Abu Bakr est notre maître, et il a affranchi notre maître.',
        'أعتق أبو بكر بلالًا الحبشي، وكان عمر يقول: أبو بكر سيدنا، وأعتق سيدنا، يعني بلالًا.',
        'Bilal el abisinio fue liberado de la esclavitud por Abu Bakr. ‘Umar decía: Abu Bakr es nuestro señor, y liberó a nuestro señor.',
      ),
      'bukhari:3754',
    ),
    quote: q(
      'najashi',
      'مَاتَ الْيَوْمَ رَجُلٌ صَالِحٌ، فَقُومُوا فَصَلُّوا عَلَى أَخِيكُمْ أَصْحَمَةَ',
      t(
        'When the Najashi died, the Prophet ﷺ said: Today a righteous man has died. Stand and offer the funeral prayer for your brother As-hama.',
        'À la mort du Najachi, le Prophète ﷺ dit : Aujourd’hui est mort un homme vertueux. Levez-vous et accomplissez la prière funéraire pour votre frère As-hama.',
        'قاله النبي ﷺ يوم مات النجاشي ملك الحبشة، وصلّى عليه.',
        'Cuando murió el Najashi, el Profeta ﷺ dijo: Hoy ha muerto un hombre justo. Levantaos y haced la oración fúnebre por vuestro hermano As-hama.',
      ),
      ['bukhari:3877'],
    ),
    point: { lat: 14.1297, lng: 38.7208, date: t('615', '615', '615م', '615'), label: t('Shelter in Aksum', 'Refuge à Aksoum', 'الهجرة إلى الحبشة', 'Refugio en Aksum') },
  },

  // Persia, the mountains and the steppe
  {
    id: 'persians',
    region: 'east',
    name: t('The Persians', 'Les Perses', 'الفرس', 'Los persas'),
    ways: ['rule', 'call'],
    outcome: 'most',
    before: h(
      t(
        'Mostly Zoroastrians, the religion of the Sasanian kings, with Christian, Jewish and other communities.',
        'Surtout zoroastriens, la religion des rois sassanides, avec des communautés chrétiennes, juives et autres.',
        'كان أكثرهم مجوسًا (زرادشتيين) على دين الملوك الساسانيين، وكان بينهم نصارى ويهود وغيرهم.',
        'En su mayoría zoroastrianos, la religión de los reyes sasánidas, con comunidades cristianas, judías y otras.',
      ),
      'zoroastrians',
      'bulliet',
    ),
    arrival: h(
      t(
        'Their capital, al-Mada’in, fell in 637. Few converted before 750. Then the pace grew, and around 950 most townspeople were Muslims; villages followed later. Historians no longer hold force to be a main cause.',
        'Leur capitale, al-Mada’in, tomba en 637. Peu se convertirent avant 750. Puis le rythme s’accéléra, et vers 950 la plupart des citadins étaient musulmans ; les villages suivirent plus tard. Les historiens ne voient plus dans la contrainte une cause majeure.',
        'سقطت عاصمتهم المدائن سنة 637م. ولم يُسلم منهم قبل سنة 750م إلا قليل، ثم تسارع الأمر حتى صار أكثر أهل المدن مسلمين نحو سنة 950م، ولحق بهم أهل القرى بعد ذلك. ولم يعد المؤرخون يعدّون الإكراه سببًا رئيسًا.',
        'Su capital, al-Mada’in, cayó en 637. Pocos se convirtieron antes de 750. Luego el ritmo creció, y hacia 950 la mayoría de la gente de las ciudades era musulmana; los pueblos siguieron más tarde. Los historiadores ya no ven la fuerza como causa principal.',
      ),
      'ctesiphon',
      'bulliet',
    ),
    kept: h(
      t(
        'The Zoroastrians became a small minority and suffered persecution. Some left for India, where their descendants are the Parsis.',
        'Les zoroastriens devinrent une petite minorité et subirent des persécutions. Certains partirent en Inde, où leurs descendants sont les Parsis.',
        'صار الزرادشتيون أقلية صغيرة ونالهم الاضطهاد، ورحل بعضهم إلى الهند، ويُعرف أحفادهم هناك بالبارسيين.',
        'Los zoroastrianos pasaron a ser una pequeña minoría y sufrieron persecución. Algunos marcharon a la India, donde sus descendientes son los parsis.',
      ),
      'zoroastrians',
      'parsis',
    ),
    trace: h(
      t(
        'They kept their own language. Persian has been written in Arabic letters since the 9th century.',
        'Ils gardèrent leur langue. Le persan s’écrit en lettres arabes depuis le IXe siècle.',
        'حافظوا على لغتهم، وهي تُكتب بالحروف العربية منذ القرن التاسع الميلادي.',
        'Conservaron su propia lengua. El persa se escribe con letras árabes desde el siglo IX.',
      ),
      'persian',
    ),
    fact: f(
      'hadith',
      t(
        'Salman the Persian, a companion of the Prophet ﷺ, came from Ram-Hurmuz and had passed from master to master more than ten times.',
        'Salman le Perse, compagnon du Prophète ﷺ, venait de Ram-Hurmuz et était passé de maître en maître plus de dix fois.',
        'كان سلمان الفارسي، صاحب النبي ﷺ، من رام هرمز، وتداوله بضعة عشر سيدًا، من سيد إلى سيد.',
        'Salman el persa, compañero del Profeta ﷺ, venía de Ram-Hurmuz y había pasado de amo en amo más de diez veces.',
      ),
      'bukhari:3946',
      'bukhari:3947',
    ),
    quote: q(
      'salman-pleiades',
      'لَوْ كَانَ الإِيمَانُ عِنْدَ الثُّرَيَّا لَنَالَهُ رِجَالٌ ـ أَوْ رَجُلٌ ـ مِنْ هَؤُلاَءِ',
      t(
        'Asked who are the “others who have not yet joined them” (62:3), the Prophet ﷺ placed his hand on Salman and said: If faith were at the Pleiades, men from these people, or one man, would reach it.',
        'Interrogé sur ces « autres qui ne les ont pas encore rejoints » (62:3), le Prophète ﷺ posa la main sur Salman et dit : Si la foi était aux Pléiades, des hommes de ce peuple, ou un homme, l’atteindraient.',
        'سُئل النبي ﷺ عن «الآخرين» المذكورين في سورة الجمعة (62:3): من هم؟ فوضع يده على سلمان وقال ذلك.',
        'Preguntado por los «otros que aún no se les han unido» (62:3), el Profeta ﷺ puso la mano sobre Salman y dijo: Si la fe estuviera en las Pléyades, hombres de este pueblo, o un hombre, la alcanzarían.',
      ),
      ['bukhari:4897', '62:3'],
    ),
    point: { lat: 33.0936, lng: 44.5808, date: t('637', '637', '637م', '637'), label: t('Al-Mada’in falls', 'Chute d’al-Mada’in', 'فتح المدائن', 'Cae al-Mada’in') },
  },
  {
    id: 'kurds',
    region: 'east',
    name: t('The Kurds', 'Les Kurdes', 'الكرد', 'Los kurdos'),
    ways: ['rule', 'ruler'],
    outcome: 'most',
    before: h(
      t(
        'Most followed old Iranian beliefs, within the Sasanian empire.',
        'La plupart suivaient d’anciennes croyances iraniennes, dans l’empire sassanide.',
        'كان أكثرهم على معتقدات إيرانية قديمة، وكانت بلادهم من الدولة الساسانية.',
        'La mayoría seguía antiguas creencias iranias, dentro del imperio sasánida.',
      ),
      'kurdMuslims',
    ),
    arrival: h(
      t(
        'First contact came in 637. They fought on the Persian side until about 644. Then their chiefs submitted one after another and accepted Islam, and their tribes followed.',
        'Le premier contact eut lieu en 637. Ils combattirent aux côtés des Perses jusque vers 644. Puis leurs chefs se soumirent l’un après l’autre et acceptèrent l’islam, et leurs tribus les suivirent.',
        'كان أول لقائهم بالمسلمين سنة 637م، وقاتلوا إلى جانب الفرس حتى نحو سنة 644م، ثم أذعن زعماؤهم واحدًا بعد آخر وأسلموا، وتبعتهم قبائلهم.',
        'El primer contacto se produjo en 637. Lucharon junto a los persas hasta cerca de 644. Luego sus jefes se sometieron uno tras otro y aceptaron el islam, y sus tribus los siguieron.',
      ),
      'kurdMuslims',
    ),
    kept: h(
      t(
        'Small groups in the high mountains did not convert. The Yazidis keep a religion of their own. From 2014 the group called Islamic State killed or enslaved thousands of them: a genocide.',
        'De petits groupes des hautes montagnes ne se convertirent pas. Les Yézidis gardent leur propre religion. À partir de 2014, le groupe dit État islamique tua ou réduisit en esclavage des milliers d’entre eux : un génocide.',
        'بقيت جماعات صغيرة في الجبال العالية على دينها. وللإيزيديين دين خاص بهم، ومنذ سنة 2014م قتل التنظيم المسمى «الدولة الإسلامية» آلافًا منهم أو استعبدهم، في إبادة جماعية.',
        'Pequeños grupos de las altas montañas no se convirtieron. Los yazidíes conservan su propia religión. Desde 2014 el grupo llamado Estado Islámico mató o esclavizó a miles de ellos: un genocidio.',
      ),
      'kurdMuslims',
      'kurds',
      'yazidis',
    ),
    trace: h(
      t(
        'Most Kurds are Sunni, of the Shafi‘i school. Saladin, who took Jerusalem back from the Crusaders, was of Kurdish origin.',
        'La plupart des Kurdes sont sunnites, de l’école chaféite. Saladin, qui reprit Jérusalem aux croisés, était d’origine kurde.',
        'أكثر الكرد سُنّة على المذهب الشافعي. وكان صلاح الدين، الذي استرد القدس من الصليبيين، من أصل كردي.',
        'La mayoría de los kurdos son suníes, de la escuela shafi‘í. Saladino, que recuperó Jerusalén de manos de los cruzados, era de origen kurdo.',
      ),
      'kurds',
      'saladin',
    ),
    point: { lat: 36.1911, lng: 44.0094, date: t('637–644', '637–644', '637–644م', '637–644'), label: t('The Kurds meet Islam', 'Les Kurdes découvrent l’islam', 'لقاء الكرد بالإسلام', 'Los kurdos conocen el islam') },
  },
  {
    id: 'turks',
    region: 'east',
    name: t('The Turks', 'Les Turcs', 'الترك', 'Los turcos'),
    ways: ['ruler', 'trade', 'call'],
    outcome: 'most',
    before: h(
      t(
        'Worship of the sky (Tengri), Buddhism and the Church of the East.',
        'Culte du ciel (Tengri), bouddhisme et Église de l’Orient.',
        'عبدوا السماء (تنغري)، ومنهم من كان بوذيًّا، ومنهم من تبع كنيسة المشرق.',
        'Culto al cielo (Tengri), budismo e Iglesia de Oriente.',
      ),
      'karakhanid',
    ),
    arrival: h(
      t(
        'In the 10th century Satuq Bughra Khan, who ruled Kashgar, became Muslim, taught by a man of Bukhara. The year is debated, between 934 and 955. Muslim historians report that 200,000 tents of Turks entered Islam in 960.',
        'Au Xe siècle, Satuq Bughra Khan, maître de Kachgar, devint musulman, instruit par un homme de Boukhara. L’année est débattue, entre 934 et 955. Des historiens musulmans rapportent que 200 000 tentes de Turcs entrèrent dans l’islam en 960.',
        'في القرن العاشر الميلادي أسلم ستوق بغرا خان، حاكم كاشغر، على يد رجل من بخارى، واختُلف في السنة: ما بين 934 و955م. وذكر مؤرخون مسلمون أن مائتي ألف خيمة من الترك دخلت في الإسلام سنة 960م.',
        'En el siglo X Satuq Bughra Khan, señor de Kasgar, se hizo musulmán, instruido por un hombre de Bujará. El año se discute, entre 934 y 955. Historiadores musulmanes cuentan que 200.000 tiendas de turcos entraron en el islam en 960.',
      ),
      'satuq',
      'karakhanid',
    ),
    kept: h(
      t(
        'Not every Turkic people is Muslim: the Chuvash and the Gagauz are Orthodox Christians, the Tuvans are Buddhists.',
        'Tous les peuples turciques ne sont pas musulmans : les Tchouvaches et les Gagaouzes sont chrétiens orthodoxes, les Touvains bouddhistes.',
        'ليست الشعوب التركية كلها مسلمة: فالتشوفاش والغاغاوز نصارى أرثوذكس، والتوفيون بوذيون.',
        'No todos los pueblos túrquicos son musulmanes: los chuvasios y los gagaúzos son cristianos ortodoxos, los tuvanos budistas.',
      ),
      'turkic',
    ),
    trace: h(
      t(
        'Mahmud al-Kashgari wrote the first great dictionary of the Turkic languages in Baghdad, in Arabic, in 1072–74.',
        'Mahmud al-Kashgari écrivit à Bagdad, en arabe, le premier grand dictionnaire des langues turciques, en 1072–1074.',
        'ألّف محمود الكاشغري في بغداد، بالعربية، أول معجم كبير للغات التركية، بين سنتي 1072 و1074م.',
        'Mahmud al-Kashgari escribió en Bagdad, en árabe, el primer gran diccionario de las lenguas túrquicas, en 1072–1074.',
      ),
      'kashgari',
    ),
    point: { lat: 39.4704, lng: 75.9898, date: t('10th century', 'Xe siècle', 'القرن 10م', 'siglo X'), label: t('The khan of Kashgar', 'Le khan de Kachgar', 'خان كاشغر', 'El kan de Kasgar') },
  },
  {
    id: 'tatars',
    region: 'east',
    name: t('Volga Bulgars and Tatars', 'Bulgares de la Volga et Tatars', 'بلغار الفولغا والتتار', 'Búlgaros del Volga y tártaros'),
    ways: ['ruler', 'trade', 'call'],
    outcome: 'most',
    before: h(
      t(
        'Worship of the sky (Tengri). Muslims already lived among them through trade.',
        'Culte du ciel (Tengri). Des musulmans vivaient déjà parmi eux grâce au commerce.',
        'عبدوا السماء (تنغري)، وكان بينهم مسلمون جاءت بهم التجارة.',
        'Culto al cielo (Tengri). Ya vivían musulmanes entre ellos gracias al comercio.',
      ),
      'volga',
    ),
    arrival: h(
      t(
        'Their ruler Almish asked the caliph to send him teachers. The embassy reached the Volga in 922, with Ibn Fadlan as its secretary.',
        'Leur souverain Almich demanda au calife de lui envoyer des maîtres. L’ambassade atteignit la Volga en 922, avec Ibn Fadlan pour secrétaire.',
        'طلب ملكهم ألمش من الخليفة أن يرسل إليه من يعلّمه الدين، فوصلت السفارة إلى الفولغا سنة 922م، وكان كاتبها ابن فضلان.',
        'Su soberano Almish pidió al califa que le enviara maestros. La embajada llegó al Volga en 922, con Ibn Fadlan como secretario.',
      ),
      'volga',
      'bolgar',
    ),
    kept: h(
      t(
        'Among the Tatars of today a minority is Orthodox Christian.',
        'Parmi les Tatars d’aujourd’hui, une minorité est chrétienne orthodoxe.',
        'بين تتار اليوم أقلية من النصارى الأرثوذكس.',
        'Entre los tártaros de hoy hay una minoría cristiana ortodoxa.',
      ),
      'tatars',
    ),
    trace: h(
      t(
        'Bolgar, on the Volga, is still a place of pilgrimage for the Tatars, and a UNESCO site since 2014.',
        'Bolgar, sur la Volga, reste un lieu de pèlerinage pour les Tatars, et un site de l’UNESCO depuis 2014.',
        'لا تزال مدينة بلغار على الفولغا مزارًا للتتار، وهي في قائمة اليونسكو للتراث العالمي منذ سنة 2014م.',
        'Bolgar, en el Volga, sigue siendo lugar de peregrinación para los tártaros, y sitio de la UNESCO desde 2014.',
      ),
      'bolgar',
    ),
    point: { lat: 54.9784, lng: 49.0567, date: t('922', '922', '922م', '922'), label: t('The caliph’s embassy', 'L’ambassade du calife', 'سفارة الخليفة', 'La embajada del califa') },
  },
  {
    id: 'mongols',
    region: 'east',
    name: t('The Mongols', 'Les Mongols', 'المغول', 'Los mongoles'),
    ways: ['ruler', 'call'],
    outcome: 'kept',
    before: h(
      t(
        'The sky (Tengri) and shamans. Some princes were Christians or Buddhists.',
        'Le ciel (Tengri) et les chamans. Certains princes étaient chrétiens ou bouddhistes.',
        'عبدوا السماء (تنغري) واتبعوا الشامانية، وكان من أمرائهم نصارى وبوذيون.',
        'El cielo (Tengri) y los chamanes. Algunos príncipes eran cristianos o budistas.',
      ),
      'goldenHorde',
      'ghazan',
    ),
    arrival: h(
      t(
        'They came as conquerors and sacked Baghdad in 1258. Yet several khans took the religion of the conquered: Berke in Bukhara in 1252, then Ghazan in Iran in 1295, partly to win an ally.',
        'Ils vinrent en conquérants et saccagèrent Bagdad en 1258. Pourtant, plusieurs khans prirent la religion des vaincus : Berké à Boukhara en 1252, puis Ghazan en Iran en 1295, en partie pour gagner un allié.',
        'جاؤوا غزاة، ونهبوا بغداد سنة 1258م. ومع ذلك اعتنق عدد من خاناتهم دين المغلوبين: بركة في بخارى سنة 1252م، ثم غازان في إيران سنة 1295م، وكان من دوافعه كسب حليف.',
        'Llegaron como conquistadores y saquearon Bagdad en 1258. Sin embargo, varios kanes tomaron la religión de los vencidos: Berke en Bujará en 1252, luego Ghazan en Irán en 1295, en parte para ganar un aliado.',
      ),
      'baghdad',
      'berke',
      'ghazan',
    ),
    kept: h(
      t(
        'In Mongolia today about half the people are Buddhists, two in five have no religion, and about 3% are Muslims.',
        'En Mongolie aujourd’hui, environ la moitié des habitants sont bouddhistes, deux sur cinq sans religion, et environ 3 % musulmans.',
        'نحو نصف سكان منغوليا اليوم بوذيون، ونحو خُمسيهم بلا دين، ونحو 3% منهم مسلمون.',
        'En la Mongolia de hoy cerca de la mitad de la población es budista, dos de cada cinco no tienen religión y alrededor del 3 % es musulmana.',
      ),
      'mongolia',
    ),
    trace: h(
      t(
        'In the west of their empire, the Golden Horde adopted Islam under Özbeg Khan, in the early 14th century.',
        'À l’ouest de leur empire, la Horde d’or adopta l’islam sous Özbeg Khan, au début du XIVe siècle.',
        'في غرب دولتهم اعتنقت القبيلة الذهبية الإسلام في عهد أوزبك خان، في أوائل القرن الرابع عشر الميلادي.',
        'En el oeste de su imperio, la Horda de Oro adoptó el islam bajo Özbeg Kan, a comienzos del siglo XIV.',
      ),
      'goldenHorde',
    ),
    point: { lat: 39.7747, lng: 64.4286, date: t('1252', '1252', '1252م', '1252'), label: t('Berke in Bukhara', 'Berké à Boukhara', 'بركة خان في بخارى', 'Berke en Bujará') },
  },

  // The Maghreb and al-Andalus
  {
    id: 'amazigh',
    region: 'maghreb',
    name: t('The Amazigh (Berbers)', 'Les Amazighs (Berbères)', 'الأمازيغ', 'Los amaziges (bereberes)'),
    ways: ['rule', 'call'],
    outcome: 'most',
    before: h(
      t(
        'The old gods of their lands, Christianity, and perhaps Judaism for some. Saint Augustine was born in Numidia.',
        'Les anciens dieux de leurs terres, le christianisme, et peut-être le judaïsme pour certains. Saint Augustin naquit en Numidie.',
        'عبدوا آلهة بلادهم القديمة، ومنهم من تنصّر، وربما تهوّد بعضهم. وفي نوميديا وُلد القديس أوغسطينوس.',
        'Los antiguos dioses de sus tierras, el cristianismo y quizá el judaísmo para algunos. San Agustín nació en Numidia.',
      ),
      'berbers',
    ),
    arrival: h(
      t(
        'Kairouan was founded in 670 and Carthage fell in 698. Many Amazigh resisted, then became Muslims and served in the armies. Umayyad governors still taxed and enslaved Muslims among them. They rose up in 740, in the name of equality between Muslims, and founded their own states.',
        'Kairouan fut fondée en 670 et Carthage tomba en 698. Beaucoup d’Amazighs résistèrent, puis devinrent musulmans et servirent dans les armées. Des gouverneurs omeyyades continuèrent pourtant à taxer et à asservir des musulmans parmi eux. Ils se soulevèrent en 740, au nom de l’égalité entre musulmans, et fondèrent leurs propres États.',
        'أُسست القيروان سنة 670م، وسقطت قرطاج سنة 698م. وقاوم كثير من الأمازيغ، ثم أسلموا وخدموا في الجيوش. ومع ذلك ظل ولاة من بني أمية يأخذون الجزية ممن أسلم منهم ويسترقّون بعضهم، فثاروا سنة 740م باسم المساواة بين المسلمين، وأقاموا دولهم.',
        'Kairuán se fundó en 670 y Cartago cayó en 698. Muchos amaziges resistieron, luego se hicieron musulmanes y sirvieron en los ejércitos. Aun así, gobernadores omeyas siguieron gravando y esclavizando a musulmanes entre ellos. Se alzaron en 740, en nombre de la igualdad entre musulmanes, y fundaron sus propios Estados.',
      ),
      'kairouan',
      'berbers',
      'berberRevolt',
    ),
    kept: h(
      t(
        'Christian communities faded away; some villages kept their faith until the 14th century. Jewish communities lived on in the Maghreb into the 20th century.',
        'Les communautés chrétiennes s’éteignirent ; certains villages gardèrent leur foi jusqu’au XIVe siècle. Des communautés juives vécurent au Maghreb jusqu’au XXe siècle.',
        'تلاشت الجماعات النصرانية شيئًا فشيئًا، وبقيت بعض القرى على دينها إلى القرن الرابع عشر الميلادي. وعاشت جماعات يهودية في بلاد المغرب إلى القرن العشرين.',
        'Las comunidades cristianas se fueron apagando; algunas aldeas conservaron su fe hasta el siglo XIV. Comunidades judías vivieron en el Magreb hasta el siglo XX.',
      ),
      'berbers',
      'jews',
    ),
    trace: h(
      t(
        'The Almoravids, founders of Marrakesh, were an Amazigh dynasty. Most Amazigh are Sunni today, and some are Ibadi. They still speak their languages.',
        'Les Almoravides, fondateurs de Marrakech, étaient une dynastie amazighe. La plupart des Amazighs sont sunnites aujourd’hui, et certains ibadites. Ils parlent toujours leurs langues.',
        'كانت دولة المرابطين، التي أسست مراكش، أمازيغية. وأكثر الأمازيغ اليوم سُنّة، وبعضهم إباضية، ولا يزالون يتكلمون لغاتهم.',
        'Los almorávides, fundadores de Marrakech, fueron una dinastía amazige. La mayoría de los amaziges son hoy suníes, y algunos ibadíes. Siguen hablando sus lenguas.',
      ),
      'almoravid',
      'berbers',
    ),
    point: { lat: 35.6781, lng: 10.0963, date: t('670', '670', '670م', '670'), label: t('Kairouan is founded', 'Fondation de Kairouan', 'تأسيس القيروان', 'Se funda Kairuán') },
  },
  {
    id: 'andalus',
    region: 'maghreb',
    name: t('Andalusis and Moriscos', 'Andalous et Morisques', 'الأندلسيون والموريسكيون', 'Andalusíes y moriscos'),
    ways: ['rule'],
    outcome: 'ended',
    before: h(
      t(
        'Christians for the most part, descendants of Romans, Iberians, Visigoths and Suebi, and Jews.',
        'Chrétiens pour la plupart, descendants de Romains, d’Ibères, de Wisigoths et de Suèves, et juifs.',
        'كان أكثرهم نصارى، من ذرية الرومان والإيبيريين والقوط والسويبيين، ومعهم يهود.',
        'Cristianos en su mayoría, descendientes de romanos, íberos, visigodos y suevos, y judíos.',
      ),
      'muwallad',
      'jews',
    ),
    arrival: h(
      t(
        'Muslim rule began in 711. Many converted in the 8th and 9th centuries, and more in the 10th, some to escape the poll tax. Converts may have been the majority by the year 1000, but the figures are debated.',
        'Le pouvoir musulman commença en 711. Beaucoup se convertirent aux VIIIe et IXe siècles, et plus encore au Xe, certains pour échapper à l’impôt par tête. Les convertis étaient peut-être majoritaires vers l’an mil, mais les chiffres sont débattus.',
        'بدأ الحكم الإسلامي سنة 711م. وأسلم كثيرون في القرنين الثامن والتاسع الميلاديين، وأكثر منهم في العاشر، وكان بعضهم يريد الخلاص من الجزية. ولعل المولّدين صاروا أغلبية نحو سنة 1000م، غير أن الأرقام موضع خلاف.',
        'El gobierno musulmán empezó en 711. Muchos se convirtieron en los siglos VIII y IX, y más aún en el X, algunos para librarse del impuesto por cabeza. Los conversos quizá eran mayoría hacia el año 1000, pero las cifras se discuten.',
      ),
      'andalus',
      'muwallad',
    ),
    kept: h(
      t(
        'After the Christian conquest it was the Muslims who were forced to convert. These Moriscos were then expelled from Spain, from 1609 to 1614: 275,000 to 300,000 people.',
        'Après la conquête chrétienne, ce furent les musulmans que l’on força à se convertir. Ces Morisques furent ensuite expulsés d’Espagne, de 1609 à 1614 : 275 000 à 300 000 personnes.',
        'ولما استولى النصارى على الأندلس أُكره المسلمون على التنصّر، وعُرفوا بالموريسكيين، ثم طُردوا من إسبانيا بين سنتي 1609 و1614م، وكان عددهم بين 275 ألفًا و300 ألف.',
        'Tras la conquista cristiana fueron los musulmanes quienes se vieron forzados a convertirse. Estos moriscos fueron después expulsados de España, de 1609 a 1614: entre 275.000 y 300.000 personas.',
      ),
      'moriscos',
    ),
    trace: h(
      t(
        'Some 4,000 Spanish words come from Arabic, about 8% of the dictionary. The Great Mosque of Cordoba, begun in the 8th century, became a cathedral in 1236.',
        'Quelque 4 000 mots espagnols viennent de l’arabe, environ 8 % du dictionnaire. La Grande Mosquée de Cordoue, commencée au VIIIe siècle, devint cathédrale en 1236.',
        'في الإسبانية نحو 4000 كلمة من أصل عربي، أي نحو 8% من معجمها. وصار جامع قرطبة، الذي بدأ بناؤه في القرن الثامن الميلادي، كاتدرائية سنة 1236م.',
        'Unas 4.000 palabras españolas vienen del árabe, cerca del 8 % del diccionario. La Gran Mezquita de Córdoba, empezada en el siglo VIII, pasó a ser catedral en 1236.',
      ),
      'spanishArabic',
      'cordoba',
    ),
    point: { lat: 37.8789, lng: -4.7794, date: t('711–1614', '711–1614', '711–1614م', '711–1614'), label: t('From al-Andalus to the expulsion', 'D’al-Andalus à l’expulsion', 'من قيام الأندلس إلى الطرد', 'De al-Ándalus a la expulsión') },
  },

  // The Nile and Africa south of the Sahara
  {
    id: 'nubians',
    region: 'africa',
    name: t('The Nubians', 'Les Nubiens', 'النوبيون', 'Los nubios'),
    ways: ['trade', 'call'],
    outcome: 'most',
    before: h(
      t(
        'Christians, in three kingdoms on the Nile: Nobatia, Makuria and Alodia.',
        'Chrétiens, dans trois royaumes sur le Nil : Nobatie, Makurie et Alodie.',
        'كانوا نصارى في ثلاث ممالك على النيل: نوباتيا والمقرة وعلوة.',
        'Cristianos, en tres reinos del Nilo: Nobatia, Makuria y Alodia.',
      ),
      'nubians',
    ),
    arrival: h(
      t(
        'Muslim armies did not conquer them. A treaty made in 651–652, the baqt, lasted nearly seven centuries: peace and trade, with 360 slaves sent to Egypt each year. Islam came slowly, with settlers, marriages, merchants and Sufis.',
        'Les armées musulmanes ne les conquirent pas. Un traité conclu en 651–652, le baqt, dura près de sept siècles : paix et commerce, avec 360 esclaves envoyés en Égypte chaque année. L’islam vint lentement, avec des colons, des mariages, des marchands et des soufis.',
        'لم تفتح جيوش المسلمين بلادهم، وإنما عُقدت معاهدة البقط سنة 651–652م، فدامت قرابة سبعة قرون: سلم وتجارة، و360 عبدًا يُرسلون إلى مصر كل سنة. ثم جاء الإسلام على مهل، مع المستوطنين والمصاهرة والتجار والصوفية.',
        'Los ejércitos musulmanes no los conquistaron. Un tratado de 651–652, el baqt, duró casi siete siglos: paz y comercio, con 360 esclavos enviados a Egipto cada año. El islam llegó despacio, con colonos, matrimonios, mercaderes y sufíes.',
      ),
      'baqt',
      'sudan',
    ),
    kept: h(
      t(
        'Makuria stayed Christian until the 14th century, and the last Christian kingdom fell around 1500. Nubians are Sunni Muslims today.',
        'La Makurie resta chrétienne jusqu’au XIVe siècle, et le dernier royaume chrétien tomba vers 1500. Les Nubiens sont aujourd’hui musulmans sunnites.',
        'بقيت المقرة على النصرانية إلى القرن الرابع عشر الميلادي، وسقطت آخر مملكة نصرانية نحو سنة 1500م. والنوبيون اليوم مسلمون سُنّة.',
        'Makuria siguió siendo cristiana hasta el siglo XIV, y el último reino cristiano cayó hacia 1500. Los nubios son hoy musulmanes suníes.',
      ),
      'sudan',
      'nubians',
    ),
    trace: h(
      t(
        'The throne hall of Old Dongola became a mosque in 1317 and served until 1969. Nubian languages are still spoken.',
        'La salle du trône du Vieux Dongola devint une mosquée en 1317 et servit jusqu’en 1969. Les langues nubiennes se parlent toujours.',
        'صارت قاعة العرش في دنقلا العجوز مسجدًا سنة 1317م، وظلت كذلك إلى سنة 1969م. ولا تزال اللغات النوبية حية.',
        'El salón del trono de la Vieja Dongola pasó a ser mezquita en 1317 y sirvió hasta 1969. Las lenguas nubias aún se hablan.',
      ),
      'throneHall',
      'nubians',
    ),
    point: { lat: 18.2233, lng: 30.7433, date: t('1317', '1317', '1317م', '1317'), label: t('A mosque in Old Dongola', 'Une mosquée au Vieux Dongola', 'مسجد دنقلا العجوز', 'Una mezquita en la Vieja Dongola') },
  },
  {
    id: 'west_africa',
    region: 'africa',
    name: t('Peoples of West Africa', 'Peuples d’Afrique de l’Ouest', 'شعوب غرب أفريقيا', 'Pueblos de África Occidental'),
    ways: ['trade', 'call', 'ruler'],
    outcome: 'part',
    before: h(
      t(
        'The religions of their lands. In 11th-century Ghana the king kept his own religion, beside a Muslim town with twelve mosques.',
        'Les religions de leurs terres. Dans le Ghana du XIe siècle, le roi gardait sa religion, à côté d’une ville musulmane de douze mosquées.',
        'كانوا على أديان بلادهم. وفي القرن الحادي عشر الميلادي كان ملك غانة على دينه، وإلى جانب مدينته مدينة للمسلمين فيها اثنا عشر مسجدًا.',
        'Las religiones de sus tierras. En la Ghana del siglo XI el rey conservaba su religión, junto a una ciudad musulmana con doce mezquitas.',
      ),
      'bakri',
    ),
    arrival: h(
      t(
        'Merchants and scholars crossed the Sahara from the 8th century. The kings of Mali were Muslims by 1300, and Mansa Musa made his pilgrimage in 1324. In the 19th century reformers went to war and founded states such as Sokoto.',
        'Marchands et savants traversèrent le Sahara dès le VIIIe siècle. Les rois du Mali étaient musulmans vers 1300, et Mansa Musa fit son pèlerinage en 1324. Au XIXe siècle, des réformateurs prirent les armes et fondèrent des États comme Sokoto.',
        'اجتاز التجار والعلماء الصحراء منذ القرن الثامن الميلادي. وكان ملوك مالي قد أسلموا بحلول سنة 1300م، وحج منسا موسى سنة 1324م. وفي القرن التاسع عشر حمل مصلحون السلاح وأقاموا دولًا مثل صكتو.',
        'Mercaderes y sabios cruzaron el Sahara desde el siglo VIII. Los reyes de Malí eran musulmanes hacia 1300, y Mansa Musa peregrinó en 1324. En el siglo XIX unos reformadores tomaron las armas y fundaron Estados como Sokoto.',
      ),
      'spice',
    ),
    kept: h(
      t(
        'The share of Muslims changes from one country to another: 56% in Nigeria. In the forest lands, the school of al-Hajj Salim Suwari taught Muslims to live in peace among others and to leave the conversion of others to God.',
        'La part des musulmans change d’un pays à l’autre : 56 % au Nigeria. Dans les pays de forêt, l’école d’al-Hajj Salim Suwari apprenait aux musulmans à vivre en paix parmi les autres et à laisser à Dieu leur conversion.',
        'تختلف نسبة المسلمين من بلد إلى آخر، فهي 56% في نيجيريا. وفي بلاد الغابات علّمت مدرسة الحاج سالم سواري المسلمين أن يعيشوا في سلام بين غيرهم، وأن يَكِلوا هدايتهم إلى الله.',
        'La proporción de musulmanes cambia de un país a otro: 56 % en Nigeria. En las tierras de bosque, la escuela de al-Hajj Salim Suwari enseñó a los musulmanes a vivir en paz entre los demás y a dejar en manos de Dios la conversión de estos.',
      ),
      'pew',
      'spice',
    ),
    trace: h(
      t(
        'In the 15th and 16th centuries Timbuktu was a great centre of learning. Its manuscripts are in Arabic and in African languages written with Arabic letters.',
        'Aux XVe et XVIe siècles, Tombouctou fut un grand centre du savoir. Ses manuscrits sont en arabe et en langues africaines écrites en lettres arabes.',
        'كانت تمبكتو في القرنين الخامس عشر والسادس عشر الميلاديين مركزًا كبيرًا للعلم، ومخطوطاتها بالعربية وبلغات أفريقية كُتبت بالحرف العربي.',
        'En los siglos XV y XVI Tombuctú fue un gran centro del saber. Sus manuscritos están en árabe y en lenguas africanas escritas con letras árabes.',
      ),
      'timbuktu',
      'manuscripts',
    ),
    point: { lat: 16.7735, lng: -3.0074, date: t('15th–16th c.', 'XVe–XVIe s.', 'القرنان 15–16م', 's. XV–XVI'), label: t('Timbuktu, city of books', 'Tombouctou, ville des livres', 'تمبكتو، مدينة الكتب', 'Tombuctú, ciudad de los libros') },
  },
  {
    id: 'swahili',
    region: 'africa',
    name: t('The Swahili coast', 'La côte swahilie', 'أهل الساحل السواحيلي', 'La costa suajili'),
    ways: ['trade'],
    outcome: 'most',
    before: h(
      t(
        'African peoples of the coast, mostly of Bantu language, who traded across the Indian Ocean.',
        'Peuples africains de la côte, surtout de langue bantoue, qui commerçaient à travers l’océan Indien.',
        'شعوب أفريقية على الساحل، أكثرها ناطق بلغات البانتو، كانت تتاجر عبر المحيط الهندي.',
        'Pueblos africanos de la costa, sobre todo de lengua bantú, que comerciaban por el océano Índico.',
      ),
      'swahiliPeople',
      'shanga',
    ),
    arrival: h(
      t(
        'By sea, with trade. At Shanga, in Kenya, archaeologists found a Muslim trading town that goes back to the 8th century. The great mosque of Kilwa was begun in the 11th.',
        'Par la mer, avec le commerce. À Shanga, au Kenya, les archéologues ont trouvé une ville marchande musulmane qui remonte au VIIIe siècle. La grande mosquée de Kilwa fut commencée au XIe.',
        'جاءهم الإسلام من البحر مع التجارة. ففي شانغا بكينيا عثر علماء الآثار على بلدة تجارية مسلمة تعود بداياتها إلى القرن الثامن الميلادي. وبدأ بناء جامع كلوة الكبير في القرن الحادي عشر.',
        'Por mar, con el comercio. En Shanga, en Kenia, los arqueólogos hallaron una ciudad mercantil musulmana que se remonta al siglo VIII. La gran mezquita de Kilwa se empezó en el XI.',
      ),
      'shanga',
      'kilwa',
    ),
    trace: h(
      t(
        'Swahili is an African language with many Arabic words: estimates go from 16% to 40% of its vocabulary.',
        'Le swahili est une langue africaine riche en mots arabes : les estimations vont de 16 % à 40 % du vocabulaire.',
        'السواحيلية لغة أفريقية كثيرة الألفاظ العربية، وتتراوح تقديرات هذه الألفاظ بين 16% و40% من مفرداتها.',
        'El suajili es una lengua africana con muchas palabras árabes: las estimaciones van del 16 % al 40 % de su vocabulario.',
      ),
      'swahili',
    ),
    point: { lat: -2.08, lng: 41.04, date: t('8th century', 'VIIIe siècle', 'القرن 8م', 'siglo VIII'), label: t('Shanga, a town of traders', 'Shanga, ville de marchands', 'شانغا، بلدة التجار', 'Shanga, ciudad de mercaderes') },
  },

  // India, the islands and China
  {
    id: 'south_asia',
    region: 'asia',
    name: t('Peoples of India, Pakistan and Bangladesh', 'Peuples d’Inde, du Pakistan et du Bangladesh', 'شعوب الهند وباكستان وبنغلاديش', 'Pueblos de la India, Pakistán y Bangladés'),
    ways: ['rule', 'trade', 'call'],
    outcome: 'part',
    before: h(
      t(
        'Hindu and Buddhist traditions, and the cults of peoples who lived from the forest.',
        'Traditions hindoues et bouddhistes, et cultes de peuples qui vivaient de la forêt.',
        'تقاليد هندوسية وبوذية، ومعتقدات شعوب كانت تعيش على خيرات الغابة.',
        'Tradiciones hindúes y budistas, y cultos de pueblos que vivían del bosque.',
      ),
      'eaton',
    ),
    arrival: h(
      t(
        'By several roads. Sindh came under Muslim rule early in the 8th century: an inscription of the mosque of Banbhore bears the date 727. On the Malabar coast merchants settled and married. In Bengal, farming and the clearing of forests carried Islam to the villages.',
        'Par plusieurs chemins. Le Sind passa sous pouvoir musulman au début du VIIIe siècle : une inscription de la mosquée de Banbhore porte la date de 727. Sur la côte de Malabar, des marchands s’installèrent et se marièrent. Au Bengale, l’agriculture et le défrichement des forêts portèrent l’islam dans les villages.',
        'وصل الإسلام إليهم من طرق عدة. فقد دخلت السند في الحكم الإسلامي في أوائل القرن الثامن الميلادي، وفي مسجد بنبهور نقش مؤرخ بسنة 727م. وعلى ساحل المليبار استقر التجار وتزوجوا. وفي البنغال بلغ الإسلام القرى مع الزراعة واستصلاح الغابات.',
        'Por varios caminos. El Sind pasó a gobierno musulmán a comienzos del siglo VIII: una inscripción de la mezquita de Banbhore lleva la fecha de 727. En la costa de Malabar, los mercaderes se asentaron y se casaron. En Bengala, la agricultura y la tala de los bosques llevaron el islam a las aldeas.',
      ),
      'banbhore',
      'mappila',
      'eaton',
    ),
    kept: h(
      t(
        'Most people of India kept their religions: Muslims are about 15% of the country. Historian Richard Eaton notes that conversion was greatest far from the centres of Muslim power, which the idea of conversion by the sword does not explain.',
        'La plupart des habitants de l’Inde gardèrent leurs religions : les musulmans sont environ 15 % du pays. L’historien Richard Eaton note que la conversion fut la plus forte loin des centres du pouvoir musulman, ce que l’idée d’une conversion par l’épée n’explique pas.',
        'بقي أكثر أهل الهند على أديانهم، والمسلمون نحو 15% من سكانها. ويلاحظ المؤرخ ريتشارد إيتون أن التحول إلى الإسلام كان أوسع في المناطق البعيدة عن مراكز السلطة الإسلامية، وهو ما لا تفسره فكرة انتشاره بالسيف.',
        'La mayoría de los habitantes de la India conservó sus religiones: los musulmanes son cerca del 15 % del país. El historiador Richard Eaton señala que la conversión fue mayor lejos de los centros del poder musulmán, algo que la idea de la conversión por la espada no explica.',
      ),
      'pew',
      'eatonIndia',
    ),
    trace: h(
      t(
        'Three of the four countries with the most Muslims are here: Pakistan (227 million), India (213) and Bangladesh (151).',
        'Trois des quatre pays qui comptent le plus de musulmans sont ici : le Pakistan (227 millions), l’Inde (213) et le Bangladesh (151).',
        'في هذه المنطقة ثلاثة من أكبر أربعة بلدان في عدد المسلمين: باكستان (227 مليونًا) والهند (213 مليونًا) وبنغلاديش (151 مليونًا).',
        'Aquí están tres de los cuatro países con más musulmanes: Pakistán (227 millones), la India (213) y Bangladés (151).',
      ),
      'pew',
    ),
    point: { lat: 24.752, lng: 67.5214, date: t('727', '727', '727م', '727'), label: t('The mosque of Banbhore', 'La mosquée de Banbhore', 'مسجد بنبهور', 'La mezquita de Banbhore') },
  },
  {
    id: 'malays',
    region: 'asia',
    name: t('Malays and Indonesians', 'Malais et Indonésiens', 'الملايو والإندونيسيون', 'Malayos e indonesios'),
    ways: ['trade', 'ruler', 'call'],
    outcome: 'most',
    before: h(
      t(
        'Hinduism, Buddhism and the older beliefs of the islands.',
        'Hindouisme, bouddhisme et croyances plus anciennes des îles.',
        'الهندوسية والبوذية، ومعتقدات أقدم منهما في تلك الجزر.',
        'Hinduismo, budismo y las creencias más antiguas de las islas.',
      ),
      'hinduIndonesia',
      'indonesia',
    ),
    arrival: h(
      t(
        'Muslim merchants had used the ports for centuries. The tomb of the first Muslim ruler of Samudra Pasai, in Sumatra, is dated 1297. The spread was slow and mostly peaceful, though sultanates such as Demak and Aceh also went to war.',
        'Des marchands musulmans fréquentaient les ports depuis des siècles. La tombe du premier souverain musulman de Samudra Pasai, à Sumatra, est datée de 1297. La diffusion fut lente et surtout pacifique, même si des sultanats comme Demak et Aceh firent aussi la guerre.',
        'كان التجار المسلمون يترددون على الموانئ منذ قرون. وقبر أول سلطان مسلم لسمودرا باساي، في سومطرة، مؤرخ بسنة 1297م. وكان انتشار الإسلام بطيئًا وسلميًّا في معظمه، وإن خاضت سلطنات مثل ديماك وآتشيه حروبًا.',
        'Los mercaderes musulmanes frecuentaban los puertos desde hacía siglos. La tumba del primer soberano musulmán de Samudra Pasai, en Sumatra, está fechada en 1297. La expansión fue lenta y sobre todo pacífica, aunque sultanatos como Demak y Aceh también hicieron la guerra.',
      ),
      'indonesia',
    ),
    kept: h(
      t(
        'Bali remained Hindu: nearly 87% of its people.',
        'Bali est restée hindoue : près de 87 % de ses habitants.',
        'بقيت جزيرة بالي على الهندوسية، فنحو 87% من أهلها هندوس.',
        'Bali siguió siendo hindú: casi el 87 % de su gente.',
      ),
      'hinduIndonesia',
    ),
    trace: h(
      t(
        'No country has more Muslims than Indonesia: 239 million, about 87% of its people.',
        'Aucun pays n’a plus de musulmans que l’Indonésie : 239 millions, environ 87 % de ses habitants.',
        'إندونيسيا أكبر بلدان العالم في عدد المسلمين: 239 مليونًا، أي نحو 87% من سكانها.',
        'Ningún país tiene más musulmanes que Indonesia: 239 millones, cerca del 87 % de su población.',
      ),
      'pew',
    ),
    point: { lat: 5.12, lng: 97.21, date: t('1297', '1297', '1297م', '1297'), label: t('A sultan’s tomb in Sumatra', 'La tombe d’un sultan à Sumatra', 'قبر سلطان في سومطرة', 'La tumba de un sultán en Sumatra') },
  },
  {
    id: 'hui',
    region: 'asia',
    name: t('The Hui of China', 'Les Hui de Chine', 'الهوي في الصين', 'Los hui de China'),
    ways: ['trade'],
    outcome: 'most',
    before: h(
      t(
        'A people born of meetings: Muslim merchants from Arabia and Persia, and the Chinese families they joined.',
        'Un peuple né de rencontres : des marchands musulmans d’Arabie et de Perse, et les familles chinoises auxquelles ils s’unirent.',
        'شعب وُلد من التلاقي: تجار مسلمون من جزيرة العرب وفارس، وأسر صينية صاهروها.',
        'Un pueblo nacido de encuentros: mercaderes musulmanes de Arabia y Persia, y las familias chinas a las que se unieron.',
      ),
      'hui',
    ),
    arrival: h(
      t(
        'By sea from the 7th century, then by the land roads some centuries later, through trade and marriage. The Qingjing mosque of Quanzhou dates from the 11th century.',
        'Par la mer dès le VIIe siècle, puis par les routes terrestres quelques siècles plus tard, avec le commerce et les mariages. La mosquée Qingjing de Quanzhou date du XIe siècle.',
        'جاء الإسلام بحرًا منذ القرن السابع الميلادي، ثم برًّا بعد قرون، بالتجارة والمصاهرة. ويعود مسجد تشينغجينغ في تشوانتشو إلى القرن الحادي عشر.',
        'Por mar desde el siglo VII, y siglos después por las rutas terrestres, con el comercio y los matrimonios. La mezquita Qingjing de Quanzhou data del siglo XI.',
      ),
      'hui',
      'quanzhou',
    ),
    kept: h(
      t(
        'Muslims are a small minority in China: 0.45% to 1.8% of the people, according to the estimates.',
        'Les musulmans sont une petite minorité en Chine : de 0,45 % à 1,8 % des habitants, selon les estimations.',
        'المسلمون أقلية صغيرة في الصين: بين 0.45% و1.8% من السكان بحسب التقديرات.',
        'Los musulmanes son una pequeña minoría en China: del 0,45 % al 1,8 % de la población, según las estimaciones.',
      ),
      'islamChina',
    ),
    trace: h(
      t(
        'About 11 million Hui live in China today. Ningxia is their autonomous region, and they are found in many other provinces.',
        'Environ 11 millions de Hui vivent en Chine aujourd’hui. Le Ningxia est leur région autonome, et on les trouve dans bien d’autres provinces.',
        'يعيش في الصين اليوم نحو 11 مليونًا من الهوي. ونينغشيا إقليمهم ذو الحكم الذاتي، وهم منتشرون في مقاطعات كثيرة غيره.',
        'Unos 11 millones de hui viven hoy en China. Ningxia es su región autónoma, y se los encuentra en muchas otras provincias.',
      ),
      'hui',
    ),
    point: { lat: 24.9069, lng: 118.5894, date: t('11th century', 'XIe siècle', 'القرن 11م', 'siglo XI'), label: t('The mosque of Quanzhou', 'La mosquée de Quanzhou', 'مسجد تشوانتشو', 'La mezquita de Quanzhou') },
  },

  // From Anatolia to the Americas
  {
    id: 'rum_today',
    region: 'europe',
    name: t('The Rum: Greeks and Anatolia', 'Les Rum : Grecs et Anatolie', 'الروم: اليونانيون وأهل الأناضول', 'Los Rum: griegos y Anatolia'),
    ways: ['rule', 'call'],
    outcome: 'part',
    before: h(
      t(
        'Orthodox Christians, the people of the Eastern Roman Empire, whom the Arabs called the Rum.',
        'Chrétiens orthodoxes, le peuple de l’Empire romain d’Orient, que les Arabes appelaient les Rum.',
        'نصارى أرثوذكس، هم أهل الدولة الرومانية الشرقية، وكان العرب يسمونهم الروم.',
        'Cristianos ortodoxos, el pueblo del Imperio romano de Oriente, a quienes los árabes llamaban los Rum.',
      ),
      'rumMillet',
    ),
    arrival: h(
      t(
        'After the battle of Manzikert, in 1071, Turks settled in Anatolia. From the 11th to the 15th century most of its people became Muslims.',
        'Après la bataille de Manzikert, en 1071, des Turcs s’installèrent en Anatolie. Du XIe au XVe siècle, la plupart de ses habitants devinrent musulmans.',
        'بعد معركة ملاذكرد سنة 1071م استقر الترك في الأناضول. وبين القرنين الحادي عشر والخامس عشر الميلاديين صار أكثر أهله مسلمين.',
        'Tras la batalla de Manzikert, en 1071, los turcos se asentaron en Anatolia. Del siglo XI al XV la mayoría de sus habitantes se hizo musulmana.',
      ),
      'manzikert',
      'vryonis',
    ),
    kept: h(
      t(
        'Those who kept their faith formed the Rum millet, led by their patriarch: limited freedoms, not equality. In 1923 Greece and Turkey exchanged their minorities by religion: some 1.2 million Orthodox and 355,000 to 400,000 Muslims had to leave their homes.',
        'Ceux qui gardèrent leur foi formèrent le millet des Rum, conduit par leur patriarche : des libertés limitées, pas l’égalité. En 1923, la Grèce et la Turquie échangèrent leurs minorités selon la religion : quelque 1,2 million d’orthodoxes et 355 000 à 400 000 musulmans durent quitter leurs foyers.',
        'أما من بقوا على دينهم فكوّنوا «ملة الروم» بقيادة بطريركهم، ولهم حريات محدودة من غير مساواة. وفي سنة 1923م تبادلت اليونان وتركيا أقلياتهما على أساس الدين، فاضطر نحو 1.2 مليون أرثوذكسي، وما بين 355 ألفًا و400 ألف مسلم، إلى ترك ديارهم.',
        'Quienes conservaron su fe formaron el millet de los Rum, dirigido por su patriarca: libertades limitadas, no igualdad. En 1923 Grecia y Turquía intercambiaron sus minorías según la religión: unos 1,2 millones de ortodoxos y entre 355.000 y 400.000 musulmanes tuvieron que dejar sus hogares.',
      ),
      'rumMillet',
      'populationExchange',
    ),
    fact: f(
      'hadith',
      t(
        '‘Amr ibn al-‘As, who had fought them, praised the Rum: the calmest of people in trial, good to the poor, the orphan and the weak, and the best at resisting the injustice of kings.',
        '‘Amr ibn al-‘As, qui les avait combattus, loua les Rum : les plus calmes dans l’épreuve, bons envers le pauvre, l’orphelin et le faible, et les meilleurs pour résister à l’injustice des rois.',
        'أثنى عمرو بن العاص على الروم، وقد قاتلهم، فذكر أنهم أحلم الناس عند الفتنة، وخيرهم للمسكين واليتيم والضعيف، وأمنعهم من ظلم الملوك.',
        '‘Amr ibn al-‘As, que los había combatido, elogió a los Rum: los más serenos en la prueba, buenos con el pobre, el huérfano y el débil, y los mejores resistiendo la injusticia de los reyes.',
      ),
      'muslim:2898',
    ),
    seeAlso: 'rum',
    point: { lat: 39.1447, lng: 42.5403, date: t('1071', '1071', '1071م', '1071'), label: t('The battle of Manzikert', 'La bataille de Manzikert', 'معركة ملاذكرد', 'La batalla de Manzikert') },
  },
  {
    id: 'balkans',
    region: 'europe',
    name: t('Bosniaks and Albanians', 'Bosniaques et Albanais', 'البوشناق والألبان', 'Bosníacos y albaneses'),
    ways: ['rule', 'call'],
    outcome: 'part',
    before: h(
      t(
        'Christians: Catholics, Orthodox, and in Bosnia a Church of its own.',
        'Chrétiens : catholiques, orthodoxes, et en Bosnie une Église propre.',
        'كانوا نصارى، من كاثوليك وأرثوذكس، وكانت للبوسنة كنيسة خاصة بها.',
        'Cristianos: católicos, ortodoxos, y en Bosnia una Iglesia propia.',
      ),
      'bosnia',
    ),
    arrival: h(
      t(
        'Under Ottoman rule, from the 15th century. In Bosnia it took more than a hundred years for Islam to become the majority religion. Historians name several causes: weak churches, growing towns, Sufi orders, and a poll tax that weighed on the poor.',
        'Sous le pouvoir ottoman, à partir du XVe siècle. En Bosnie, il fallut plus de cent ans pour que l’islam devienne la religion majoritaire. Les historiens citent plusieurs causes : des Églises faibles, l’essor des villes, les confréries soufies, et un impôt par tête qui pesait sur les pauvres.',
        'جاء الإسلام في ظل الحكم العثماني منذ القرن الخامس عشر الميلادي. ولم يصر دين الأغلبية في البوسنة إلا بعد أكثر من مائة سنة. ويذكر المؤرخون أسبابًا عدة: ضعف الكنائس، ونمو المدن، والطرق الصوفية، وجزية أثقلت كاهل الفقراء.',
        'Bajo gobierno otomano, desde el siglo XV. En Bosnia el islam tardó más de cien años en ser la religión mayoritaria. Los historiadores citan varias causas: Iglesias débiles, ciudades en auge, cofradías sufíes y un impuesto por cabeza que pesaba sobre los pobres.',
      ),
      'bosnia',
      'bosniaTax',
    ),
    kept: h(
      t(
        'In the Albanian census of 2023, 46% declared themselves Muslims, 5% Bektashis, 8% Catholics and 7% Orthodox.',
        'Au recensement albanais de 2023, 46 % se sont déclarés musulmans, 5 % bektachis, 8 % catholiques et 7 % orthodoxes.',
        'في تعداد ألبانيا لسنة 2023م عرّف 46% أنفسهم بأنهم مسلمون، و5% بأنهم بكتاشيون، و8% بأنهم كاثوليك، و7% بأنهم أرثوذكس.',
        'En el censo albanés de 2023, el 46 % se declaró musulmán, el 5 % bektashí, el 8 % católico y el 7 % ortodoxo.',
      ),
      'albania',
    ),
    trace: h(
      t(
        'Most Bosniaks are Sunni Muslims. They suffered a genocide during the war of the 1990s.',
        'La plupart des Bosniaques sont musulmans sunnites. Ils ont subi un génocide pendant la guerre des années 1990.',
        'أكثر البوشناق مسلمون سُنّة، وقد تعرضوا لإبادة جماعية في حرب التسعينيات.',
        'La mayoría de los bosníacos son musulmanes suníes. Sufrieron un genocidio durante la guerra de los años noventa.',
      ),
      'bosniaks',
    ),
    point: { lat: 43.8591, lng: 18.4315, date: t('15th century', 'XVe siècle', 'القرن 15م', 'siglo XV'), label: t('Bosnia under the Ottomans', 'La Bosnie sous les Ottomans', 'البوسنة في العهد العثماني', 'Bosnia bajo los otomanos') },
  },
  {
    id: 'americas',
    region: 'europe',
    name: t('Enslaved Muslims in the Americas', 'Musulmans réduits en esclavage aux Amériques', 'المسلمون المستعبدون في الأمريكتين', 'Musulmanes esclavizados en América'),
    ways: ['captivity'],
    outcome: 'ended',
    before: h(
      t(
        'Africans captured and sold across the Atlantic. Some were already Muslims: of those taken to the United States, 15% to 30% may have come from Muslim lands.',
        'Des Africains capturés et vendus au-delà de l’Atlantique. Certains étaient déjà musulmans : parmi ceux emmenés aux États-Unis, 15 % à 30 % venaient peut-être de terres musulmanes.',
        'أفارقة أُسروا وبيعوا وراء المحيط الأطلسي، وكان بعضهم مسلمين: فلعل ما بين 15% و30% ممن حُملوا إلى الولايات المتحدة جاؤوا من بلاد المسلمين.',
        'Africanos capturados y vendidos al otro lado del Atlántico. Algunos ya eran musulmanes: de los llevados a Estados Unidos, entre el 15 % y el 30 % quizá venía de tierras musulmanas.',
      ),
      'islamAmericas',
    ),
    arrival: h(
      t(
        'Omar ibn Said, a learned man from West Africa, was taken to Charleston in 1807. He wrote his life in Arabic in 1831, while still enslaved. In 1835, during Ramadan, enslaved African Muslims rose up in Salvador, in Brazil.',
        'Omar ibn Said, homme instruit d’Afrique de l’Ouest, fut emmené à Charleston en 1807. Il écrivit sa vie en arabe en 1831, encore esclave. En 1835, pendant le ramadan, des musulmans africains réduits en esclavage se soulevèrent à Salvador, au Brésil.',
        'حُمل عمر بن سعيد، وهو رجل متعلم من غرب أفريقيا، إلى تشارلستون سنة 1807م، وكتب سيرته بالعربية سنة 1831م وهو لا يزال مستعبدًا. وفي رمضان سنة 1835م ثار مسلمون أفارقة مستعبدون في سالفادور بالبرازيل.',
        'Omar ibn Said, hombre instruido de África Occidental, fue llevado a Charleston en 1807. Escribió su vida en árabe en 1831, aún esclavizado. En 1835, durante el ramadán, musulmanes africanos esclavizados se alzaron en Salvador, en Brasil.',
      ),
      'omar',
      'male',
    ),
    trace: h(
      t(
        'They tried to keep their prayers and fasts, but were forced to become Christians. Whether Omar truly converted is still debated.',
        'Ils tentèrent de garder leurs prières et leurs jeûnes, mais furent contraints de devenir chrétiens. On débat encore de la sincérité de la conversion d’Omar.',
        'حاولوا المحافظة على صلاتهم وصيامهم، لكنهم أُكرهوا على التنصّر. ولا يزال الخلاف قائمًا في حقيقة تنصّر عمر.',
        'Intentaron conservar sus oraciones y ayunos, pero fueron forzados a hacerse cristianos. Aún se discute si Omar se convirtió de verdad.',
      ),
      'islamAmericas',
      'omarFaith',
    ),
    point: { lat: 32.7765, lng: -79.9311, date: t('1807', '1807', '1807م', '1807'), label: t('Omar ibn Said in Charleston', 'Omar ibn Said à Charleston', 'عمر بن سعيد في تشارلستون', 'Omar ibn Said en Charleston') },
  },
]

export const peopleTodayById = new Map(PEOPLES_TODAY.map((p) => [p.id, p]))

/** What the Qur'an says about other peoples and other faiths. */
export const SPREAD_PRINCIPLES: { id: string; title: L4; text: L4; r: Ref[] }[] = [
  {
    id: 'no-compulsion',
    title: t('No one can be forced to believe', 'On ne force personne à croire', 'لا إكراه في الدين', 'No se puede forzar a nadie a creer'),
    text: t(
      'There is no compulsion in religion. Had your Lord willed, everyone on earth would have believed: would you then force people?',
      'Pas de contrainte en religion. Si ton Seigneur l’avait voulu, tous ceux qui sont sur terre auraient cru : vas-tu donc contraindre les gens ?',
      'نفى القرآن الإكراه في الدين، وبيّن أن الله لو شاء لآمن من في الأرض كلهم، فلا يُكره أحد على الإيمان.',
      'No hay coacción en la religión. Si tu Señor hubiera querido, todos en la tierra habrían creído: ¿vas a forzar tú a la gente?',
    ),
    r: ['2:256', '10:99'],
  },
  {
    id: 'kindness',
    title: t('Kindness and justice', 'Bonté et justice', 'البر والقسط', 'Bondad y justicia'),
    text: t(
      'Allah does not forbid you to be good and just to those who have not fought you because of religion nor driven you from your homes.',
      'Allah ne vous interdit pas d’être bons et justes envers ceux qui ne vous ont pas combattus à cause de la religion ni chassés de vos demeures.',
      'لا ينهى الله عن البر والقسط إلى من لم يقاتل المسلمين في الدين ولم يخرجهم من ديارهم.',
      'Allah no os prohíbe ser buenos y justos con quienes no os han combatido por la religión ni os han expulsado de vuestros hogares.',
    ),
    r: ['60:8'],
  },
  {
    id: 'all-people',
    title: t('A message for all people', 'Un message pour tous', 'رسالة إلى الناس كافة', 'Un mensaje para todos'),
    text: t(
      'The Prophet ﷺ was sent to all people, not to one people. Others, who had not yet joined, were still to come.',
      'Le Prophète ﷺ fut envoyé à tous les hommes, non à un seul peuple. D’autres, qui ne les avaient pas encore rejoints, devaient venir.',
      'أُرسل النبي ﷺ إلى الناس جميعًا لا إلى قوم بعينهم، وذكر القرآن آخرين لم يلحقوا بهم بعد.',
      'El Profeta ﷺ fue enviado a toda la gente, no a un solo pueblo. Otros, que aún no se habían unido, estaban por llegar.',
    ),
    r: ['34:28', '62:3'],
  },
  {
    id: 'judgement',
    title: t('The judgement belongs to Allah', 'Le jugement appartient à Allah', 'الفصل لله', 'El juicio es de Allah'),
    text: t(
      'Believers, Jews, Sabians, Christians, Magians and those who worship others beside Him: Allah will judge between them on the Day of Resurrection.',
      'Croyants, juifs, sabéens, chrétiens, mages et ceux qui Lui donnent des associés : Allah tranchera entre eux au Jour de la Résurrection.',
      'ذكر القرآن المؤمنين واليهود والصابئين والنصارى والمجوس والمشركين، وأن الله يفصل بينهم يوم القيامة.',
      'Creyentes, judíos, sabeos, cristianos, magos y quienes Le asocian otros: Allah juzgará entre ellos el Día de la Resurrección.',
    ),
    r: ['22:17'],
  },
]

export const PROTECTION_QUOTE: Supplication = q(
  'protected-person',
  'مَنْ قَتَلَ مُعَاهَدًا لَمْ يَرَحْ رَائِحَةَ الْجَنَّةِ، وَإِنَّ رِيحَهَا تُوجَدُ مِنْ مَسِيرَةِ أَرْبَعِينَ عَامًا',
  t(
    'The Prophet ﷺ said: Whoever kills a person under a covenant of protection will not smell the scent of Paradise, though its scent is found from a distance of forty years.',
    'Le Prophète ﷺ a dit : Quiconque tue une personne sous pacte de protection ne sentira pas le parfum du Paradis, alors que son parfum se sent à une distance de quarante ans.',
    'وعيد شديد لمن قتل معاهَدًا، وهو غير المسلم الذي له عهد مع المسلمين.',
    'El Profeta ﷺ dijo: Quien mate a una persona bajo pacto de protección no olerá el aroma del Paraíso, aunque su aroma se percibe a una distancia de cuarenta años.',
  ),
  ['bukhari:3166'],
)

/** The ways Islam spread, as historians describe them. The last one says where force was used. */
export const SPREAD_WAYS: { id: SpreadWay | 'force'; title: L4; told: Told }[] = [
  {
    id: 'trade',
    title: t('Trade', 'Le commerce', 'التجارة', 'El comercio'),
    told: h(
      t(
        'In West Africa, on the Swahili coast, in Indonesia and in China, merchants came first. They settled, married and taught.',
        'En Afrique de l’Ouest, sur la côte swahilie, en Indonésie et en Chine, les marchands vinrent d’abord. Ils s’installèrent, se marièrent et enseignèrent.',
        'في غرب أفريقيا والساحل السواحيلي وإندونيسيا والصين جاء التجار أولًا، فاستقروا وتزوجوا وعلّموا.',
        'En África Occidental, en la costa suajili, en Indonesia y en China, los mercaderes llegaron primero. Se asentaron, se casaron y enseñaron.',
      ),
      'spice',
      'indonesia',
      'hui',
    ),
  },
  {
    id: 'call',
    title: t('Teachers', 'Les maîtres', 'الدعاة والمعلمون', 'Los maestros'),
    told: h(
      t(
        'Scholars, judges and Sufis taught by word and example, from the Sahara to the Balkans.',
        'Savants, juges et soufis enseignèrent par la parole et l’exemple, du Sahara aux Balkans.',
        'علّم العلماء والقضاة والصوفية بالقول والقدوة، من الصحراء إلى البلقان.',
        'Sabios, jueces y sufíes enseñaron con la palabra y el ejemplo, del Sahara a los Balcanes.',
      ),
      'spice',
      'bosnia',
    ),
  },
  {
    id: 'ruler',
    title: t('A ruler first', 'Un souverain d’abord', 'الحاكم أولًا', 'Primero un soberano'),
    told: h(
      t(
        'In Kashgar, on the Volga and in Sumatra a ruler became Muslim, and his people followed, sometimes slowly.',
        'À Kachgar, sur la Volga et à Sumatra, un souverain devint musulman, et son peuple suivit, parfois lentement.',
        'في كاشغر وعلى الفولغا وفي سومطرة أسلم الحاكم ثم تبعه شعبه، على مهل أحيانًا.',
        'En Kasgar, en el Volga y en Sumatra un soberano se hizo musulmán y su pueblo lo siguió, a veces despacio.',
      ),
      'karakhanid',
      'bolgar',
      'indonesia',
    ),
  },
  {
    id: 'rule',
    title: t('Muslim rule', 'Le pouvoir musulman', 'الحكم الإسلامي', 'El gobierno musulmán'),
    told: h(
      t(
        'The first conquests spread a government faster than a religion. Others could keep their worship and paid a poll tax (jizya). In Iran and Egypt most people became Muslims only generations, or centuries, later.',
        'Les premières conquêtes répandirent un pouvoir plus vite qu’une religion. Les autres pouvaient garder leur culte et payaient un impôt par tête (jizya). En Iran et en Égypte, la plupart ne devinrent musulmans que des générations, ou des siècles, plus tard.',
        'كان انتشار الحكم بالفتوح الأولى أسرع من انتشار الدين. وكان لغير المسلمين أن يبقوا على عبادتهم ويؤدوا الجزية. ولم يصر أكثر الناس في إيران ومصر مسلمين إلا بعد أجيال أو قرون.',
        'Las primeras conquistas extendieron un gobierno más rápido que una religión. Los demás podían conservar su culto y pagaban un impuesto por cabeza (jizya). En Irán y Egipto la mayoría no se hizo musulmana hasta generaciones, o siglos, después.',
      ),
      'bulliet',
      'saleh',
      'jews',
    ),
  },
  {
    id: 'captivity',
    title: t('Captivity', 'La captivité', 'الأسر والرق', 'El cautiverio'),
    told: h(
      t(
        'People were also captured and sold, by Muslims and by others, across the Sahara and the Atlantic. This too moved faiths from land to land.',
        'Des hommes et des femmes furent aussi capturés et vendus, par des musulmans et par d’autres, à travers le Sahara et l’Atlantique. Cela aussi déplaça les croyances d’une terre à l’autre.',
        'أُسر أناس أيضًا وبيعوا، على أيدي مسلمين وغيرهم، عبر الصحراء والأطلسي، فانتقلت الأديان معهم من أرض إلى أرض.',
        'También hubo personas capturadas y vendidas, por musulmanes y por otros, a través del Sahara y del Atlántico. Esto también llevó creencias de una tierra a otra.',
      ),
      'sudan',
      'baqt',
      'islamAmericas',
    ),
  },
  {
    id: 'force',
    title: t('Force, at times', 'La contrainte, parfois', 'الإكراه أحيانًا', 'La fuerza, a veces'),
    told: h(
      t(
        'Some rulers did force people. The Almohads made Jews and Christians convert in the 12th century. In Spain, later, it was Muslims who were made to become Christians.',
        'Certains souverains ont bien forcé des gens. Les Almohades obligèrent juifs et chrétiens à se convertir au XIIe siècle. Plus tard, en Espagne, ce furent des musulmans que l’on obligea à devenir chrétiens.',
        'أكره بعض الحكام الناس فعلًا: فقد أجبر الموحدون يهودًا ونصارى على الإسلام في القرن الثاني عشر الميلادي، ثم أُجبر المسلمون في إسبانيا على التنصّر.',
        'Algunos gobernantes sí forzaron a la gente. Los almohades obligaron a judíos y cristianos a convertirse en el siglo XII. Más tarde, en España, fueron los musulmanes a quienes se obligó a hacerse cristianos.',
      ),
      'almohad',
      'moriscos',
    ),
  },
]

/** Muslims in the world in 2020 (Pew Research Center). */
export const WORLD_2020: { value: L4; label: L4 }[] = [
  {
    value: t('2.02 billion', '2,02 milliards', '2.02 مليار', '2.020 millones'),
    label: t('Muslims, about one person in four', 'de musulmans, environ une personne sur quatre', 'مسلم، أي نحو واحد من كل أربعة أشخاص', 'de musulmanes, cerca de una persona de cada cuatro'),
  },
  {
    value: t('1.19 billion', '1,19 milliard', '1.19 مليار', '1.190 millones'),
    label: t('in Asia and the Pacific', 'en Asie et dans le Pacifique', 'في آسيا والمحيط الهادئ', 'en Asia y el Pacífico'),
  },
  {
    value: t('414 million', '414 millions', '414 مليونًا', '414 millones'),
    label: t('in the Middle East and North Africa', 'au Moyen-Orient et en Afrique du Nord', 'في الشرق الأوسط وشمال أفريقيا', 'en Oriente Medio y el norte de África'),
  },
]

/** For `npm run verify:duas` and `npm run audit:content`: Arabic quotes, and every reference on the page. */
export const SPREAD_QUOTES = [
  { where: 'peoplesToday/protection', ...PROTECTION_QUOTE },
  ...PEOPLES_TODAY.flatMap((p) => (p.quote ? [{ where: `peoplesToday/${p.id}/${p.quote.id}`, ...p.quote }] : [])),
]
export const SPREAD_REFS: { where: string; r: Ref[] }[] = [
  ...SPREAD_PRINCIPLES.map((p) => ({ where: `peoplesToday/principle/${p.id}`, r: p.r })),
  ...PEOPLES_TODAY.flatMap((p) => (p.fact ? [{ where: `peoplesToday/${p.id}/fact`, r: p.fact.r ?? [] }] : [])),
]
