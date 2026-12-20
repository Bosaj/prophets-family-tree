// Names of the peoples and the links to their cards: what the search box and the pages of the prophets need, without
// loading the long texts of nations.ts, peoplesToday.ts and peoplesRoots.ts. peoplesIndex.test.ts keeps it equal to them.
import type { L4 } from './types'

export interface PeopleEntry {
  href: string
  name: L4
  /** Other names readers may type. */
  hints?: string
  /** Prophets of this people, for the peoples of the Qur'an. */
  prophets?: string[]
}

export const PEOPLE_INDEX: PeopleEntry[] = [
  { href: '/peoples/today#arabs', name: { en: 'The Arabs', fr: 'Les Arabes', ar: 'العرب', es: 'Los árabes' }, hints: 'arab arabe عرب عربي qahtan adnan' },
  { href: '/peoples/today#jews', name: { en: 'The Jews', fr: 'Les Juifs', ar: 'اليهود', es: 'Los judíos' }, hints: 'jew juif judío يهود يهودي israelites hebrew hébreu sephardi séfarade moroccan jews' },
  { href: '/peoples/today#copts', name: { en: 'Egyptians and Copts', fr: 'Égyptiens et Coptes', ar: 'المصريون والأقباط', es: 'Egipcios y coptos' }, hints: 'copt copte copto قبط egypt égypte egipto' },
  { href: '/peoples/today#syriacs', name: { en: 'Syriac Christians, Assyrians', fr: 'Chrétiens syriaques, Assyriens', ar: 'السريان والآشوريون', es: 'Cristianos siríacos, asirios' }, hints: 'chaldean chaldéen aramean araméen كلدان آراميون' },
  { href: '/peoples/today#habasha', name: { en: 'Abyssinians (Ethiopia)', fr: 'Abyssins (Éthiopie)', ar: 'الحبشة (إثيوبيا)', es: 'Abisinios (Etiopía)' }, hints: 'ethiopia éthiopie etiopía habesha abyssinia najashi' },
  { href: '/peoples/today#persians', name: { en: 'The Persians', fr: 'Les Perses', ar: 'الفرس', es: 'Los persas' }, hints: 'persian perse persa iran iranian فارس' },
  { href: '/peoples/today#kurds', name: { en: 'The Kurds', fr: 'Les Kurdes', ar: 'الكرد', es: 'Los kurdos' }, hints: 'kurd kurde kurdo أكراد' },
  { href: '/peoples/today#turks', name: { en: 'The Turks', fr: 'Les Turcs', ar: 'الترك', es: 'Los turcos' }, hints: 'turk turc turco أتراك ottoman' },
  { href: '/peoples/today#tatars', name: { en: 'Volga Bulgars and Tatars', fr: 'Bulgares de la Volga et Tatars', ar: 'بلغار الفولغا والتتار', es: 'Búlgaros del Volga y tártaros' }, hints: 'tatar tartare tártaro' },
  { href: '/peoples/today#mongols', name: { en: 'The Mongols', fr: 'Les Mongols', ar: 'المغول', es: 'Los mongoles' }, hints: 'mongol تتر' },
  { href: '/peoples/today#amazigh', name: { en: 'The Amazigh (Berbers)', fr: 'Les Amazighs (Berbères)', ar: 'الأمازيغ', es: 'Los amaziges (bereberes)' }, hints: 'berber berbère bereber بربر imazighen chleuh rif kabyle tamazight أمازيغي' },
  { href: '/peoples/today#andalus', name: { en: 'Andalusis and Moriscos', fr: 'Andalous et Morisques', ar: 'الأندلسيون والموريسكيون', es: 'Andalusíes y moriscos' }, hints: 'andalusia andalousie andalucía morisco morisque spain مولدون' },
  { href: '/peoples/today#nubians', name: { en: 'The Nubians', fr: 'Les Nubiens', ar: 'النوبيون', es: 'Los nubios' }, hints: 'nubian nubien nubio kush sudan' },
  { href: '/peoples/today#west_africa', name: { en: 'Peoples of West Africa', fr: 'Peuples d’Afrique de l’Ouest', ar: 'شعوب غرب أفريقيا', es: 'Pueblos de África Occidental' }, hints: 'mali ghana soninke mandinka hausa fulani' },
  { href: '/peoples/today#swahili', name: { en: 'The Swahili coast', fr: 'La côte swahilie', ar: 'أهل الساحل السواحيلي', es: 'La costa suajili' }, hints: 'zanzibar kenya tanzania' },
  { href: '/peoples/today#south_asia', name: { en: 'Peoples of India, Pakistan and Bangladesh', fr: 'Peuples d’Inde, du Pakistan et du Bangladesh', ar: 'شعوب الهند وباكستان وبنغلاديش', es: 'Pueblos de la India, Pakistán y Bangladés' }, hints: 'indian indien indio hindu bengali هنود' },
  { href: '/peoples/today#malays', name: { en: 'Malays and Indonesians', fr: 'Malais et Indonésiens', ar: 'الملايو والإندونيسيون', es: 'Malayos e indonesios' }, hints: 'malay malais malayo indonesia malaysia' },
  { href: '/peoples/today#hui', name: { en: 'The Hui of China', fr: 'Les Hui de Chine', ar: 'الهوي في الصين', es: 'Los hui de China' }, hints: 'chinese chinois chino صينيون' },
  { href: '/peoples/today#rum_today', name: { en: 'The Rum: Greeks and Anatolia', fr: 'Les Rum : Grecs et Anatolie', ar: 'الروم: اليونانيون وأهل الأناضول', es: 'Los Rum: griegos y Anatolia' }, hints: 'greek grec griego byzantine يونان' },
  { href: '/peoples/today#balkans', name: { en: 'Bosniaks and Albanians', fr: 'Bosniaques et Albanais', ar: 'البوشناق والألبان', es: 'Bosníacos y albaneses' }, hints: 'bosnian albanian bosnia albania' },
  { href: '/peoples/today#americas', name: { en: 'Enslaved Muslims in the Americas', fr: 'Musulmans réduits en esclavage aux Amériques', ar: 'المسلمون المستعبدون في الأمريكتين', es: 'Musulmanes esclavizados en América' }, hints: 'african american afro-américain afroamericano slaves esclaves esclavos' },
  { href: '/peoples/today#christians', name: { en: 'The Christians', fr: 'Les chrétiens', ar: 'النصارى', es: 'Los cristianos' }, hints: 'christian chrétien cristiano nasara نصراني مسيحي مسيحيون masihi' },
  { href: '/peoples/today#ajam', name: { en: 'The ‘Ajam (those who are not Arabs)', fr: 'Les ‘Ajam (ceux qui ne sont pas arabes)', ar: 'العجم', es: 'Los ‘ayam (quienes no son árabes)' }, hints: 'ajam ajami non-arab non-arabe no árabe أعجمي أعاجم' },
  { href: '/peoples#nuh', name: { en: 'The people of Nuh', fr: 'Le peuple de Nuh', ar: 'قوم نوح', es: 'El pueblo de Nuh' }, prophets: ['nuh'] },
  { href: '/peoples#ad', name: { en: '‘Ad', fr: '‘Ad', ar: 'عاد', es: '‘Ad' }, prophets: ['hud'] },
  { href: '/peoples#thamud', name: { en: 'Thamud', fr: 'Thamud', ar: 'ثمود', es: 'Zamud' }, prophets: ['salih'] },
  { href: '/peoples#ibrahim', name: { en: 'The people of Ibrahim', fr: 'Le peuple d’Ibrahim', ar: 'قوم إبراهيم', es: 'El pueblo de Ibrahim' }, prophets: ['ibrahim'] },
  { href: '/peoples#lut', name: { en: 'The people of Lut', fr: 'Le peuple de Lut', ar: 'قوم لوط', es: 'El pueblo de Lut' }, prophets: ['lut'] },
  { href: '/peoples#madyan', name: { en: 'Madyan', fr: 'Madyan', ar: 'مدين', es: 'Madyan' }, prophets: ['shuayb', 'musa'] },
  { href: '/peoples#aykah', name: { en: 'The Companions of the Thicket', fr: 'Les Gens du Fourré', ar: 'أصحاب الأيكة', es: 'Los Compañeros de la Espesura' }, prophets: ['shuayb'] },
  { href: '/peoples#misr', name: { en: 'The people of Pharaoh, in Egypt', fr: 'Le peuple de Pharaon, en Égypte', ar: 'قوم فرعون في مصر', es: 'El pueblo de Faraón, en Egipto' }, hints: 'egypt pharaoh égypte pharaon faraón', prophets: ['yusuf', 'musa', 'harun'] },
  { href: '/peoples#bani_israil', name: { en: 'The Children of Israel', fr: 'Les Enfants d’Israël', ar: 'بنو إسرائيل', es: 'Los Hijos de Israel' }, hints: 'israel israélites banu israil', prophets: ['yaqub', 'yusuf', 'musa', 'harun', 'dawud', 'sulayman', 'zakariya', 'yahya', 'isa'] },
  { href: '/peoples#ilyas', name: { en: 'The people of Ilyas', fr: 'Le peuple d’Ilyas', ar: 'قوم إلياس', es: 'El pueblo de Ilyas' }, prophets: ['ilyas'] },
  { href: '/peoples#yunus', name: { en: 'The people of Yunus', fr: 'Le peuple de Younous', ar: 'قوم يونس', es: 'El pueblo de Yunus' }, prophets: ['yunus'] },
  { href: '/peoples#saba', name: { en: 'Saba’ (Sheba)', fr: 'Saba’ (Saba)', ar: 'سبأ', es: 'Saba’ (Saba)' }, hints: 'sheba reine de saba', prophets: ['sulayman'] },
  { href: '/peoples#tubba', name: { en: 'The people of Tubba‘', fr: 'Le peuple de Tubba‘', ar: 'قوم تُبّع', es: 'El pueblo de Tubba‘' } },
  { href: '/peoples#ukhdud', name: { en: 'The believers of the Trench', fr: 'Les croyants du Fossé', ar: 'مؤمنو الأخدود', es: 'Los creyentes del Foso' } },
  { href: '/peoples#quraysh', name: { en: 'Quraysh', fr: 'Quraysh', ar: 'قريش', es: 'Quraysh' }, prophets: ['ismail', 'muhammad'] },
  { href: '/peoples#ansar', name: { en: 'The Ansar (Aws and Khazraj)', fr: 'Les Ansar (Aws et Khazraj)', ar: 'الأنصار (الأوس والخزرج)', es: 'Los Ansar (Aws y Jazrach)' }, prophets: ['muhammad'] },
  { href: '/peoples#rum', name: { en: 'The Rum (Byzantines)', fr: 'Les Rum (Byzantins)', ar: 'الروم', es: 'Los Rum (bizantinos)' }, hints: 'romans romains romanos byzantine', prophets: ['muhammad'] },
  { href: '/peoples#rass', name: { en: 'The Companions of the Rass', fr: 'Les Gens du Rass', ar: 'أصحاب الرس', es: 'Los Compañeros del Rass' } },
  { href: '/peoples#qarya', name: { en: 'The people of the town (Ya-Sin)', fr: 'Les gens de la cité (Ya-Sin)', ar: 'أصحاب القرية (يس)', es: 'La gente de la ciudad (Ya-Sin)' } },
  { href: '/peoples#yajuj', name: { en: 'Ya’juj and Ma’juj', fr: 'Ya’juj et Ma’juj', ar: 'يأجوج ومأجوج', es: 'Ya’yuy y Ma’yuy' }, hints: 'gog magog' },
]
