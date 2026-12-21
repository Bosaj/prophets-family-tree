// Names of the peoples and the links to their cards: what the search box and the pages of the prophets need, without
// loading the long texts of nations.ts, peoplesToday.ts, peoplesRoots.ts and worldCivs.ts. prophetOrigins.test.ts keeps
// it equal to them.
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
  { href: '/peoples/world#mesopotamia', name: { en: 'Mesopotamia: Sumer, Babylon, Assyria', fr: 'Mésopotamie : Sumer, Babylone, Assyrie', ar: 'بلاد الرافدين: سومر وبابل وآشور', es: 'Mesopotamia: Sumer, Babilonia, Asiria' }, hints: 'sumerian babylonian assyrian babylone babilonia irak iraq عراق بابليون سومريون آشوريون' },
  { href: '/peoples/world#phoenicians', name: { en: 'Phoenicians and Carthage', fr: 'Phéniciens et Carthage', ar: 'الفينيقيون وقرطاج', es: 'Fenicios y Cartago' }, hints: 'phoenician phénicien fenicio canaanite cananéen cananeo lebanon liban tyre tunisia فينيقي كنعانيون قرطاجة' },
  { href: '/peoples/world#persia', name: { en: 'Ancient Persia', fr: 'La Perse antique', ar: 'فارس القديمة', es: 'La Persia antigua' }, hints: 'achaemenid sasanian achéménide sassanide cyrus iran ساسانيون كسرى' },
  { href: '/peoples/world#egypt', name: { en: 'Ancient Egypt', fr: 'L’Égypte antique', ar: 'مصر القديمة', es: 'El Egipto antiguo' }, hints: 'pharaohs pyramids pharaons pyramides faraones pirámides فراعنة أهرام' },
  { href: '/peoples/world#kush', name: { en: 'The Kingdom of Kush', fr: 'Le royaume de Koush', ar: 'مملكة كوش', es: 'El reino de Kush' }, hints: 'kushite nubia meroe koush nubie sudan soudan مروي' },
  { href: '/peoples/world#zimbabwe', name: { en: 'Great Zimbabwe and the Shona', fr: 'Grand Zimbabwe et les Shona', ar: 'زيمبابوي العظمى والشونا', es: 'Gran Zimbabue y los shona' }, hints: 'shona bantu bantou bantú rhodesia' },
  { href: '/peoples/world#india', name: { en: 'India', fr: 'L’Inde', ar: 'الهند', es: 'La India' }, hints: 'indian indians indien indiens indio indios hindu hindou indus gupta mughal moghol هندي هنود هندوس' },
  { href: '/peoples/world#china', name: { en: 'China', fr: 'La Chine', ar: 'الصين', es: 'China' }, hints: 'chinese chinois chino chinos han صيني صينيون' },
  { href: '/peoples/world#japan', name: { en: 'Japan', fr: 'Le Japon', ar: 'اليابان', es: 'Japón' }, hints: 'japanese japonais japonés japoneses samurai samouraï shinto ياباني يابانيون ساموراي' },
  { href: '/peoples/world#korea', name: { en: 'Korea', fr: 'La Corée', ar: 'كوريا', es: 'Corea' }, hints: 'korean coréen coreano silla joseon كوري كوريون' },
  { href: '/peoples/world#greece', name: { en: 'Ancient Greece', fr: 'La Grèce antique', ar: 'اليونان القديمة', es: 'La Grecia antigua' }, hints: 'greek greeks grec grecs griego griegos athens athènes atenas mycenaean إغريق يوناني' },
  { href: '/peoples/world#rome', name: { en: 'Rome', fr: 'Rome', ar: 'روما', es: 'Roma' }, hints: 'roman romans romain romains romano romanos latin latins رومان روماني' },
  { href: '/peoples/world#celts', name: { en: 'The Celts', fr: 'Les Celtes', ar: 'الكلت', es: 'Los celtas' }, hints: 'celt celtic celte celtique celta gaul gaulois galo irish irlandais irlandés scottish welsh gaelic كلتيون سلتيون أيرلندا' },
  { href: '/peoples/world#vikings', name: { en: 'Vikings and Norse', fr: 'Vikings et peuples nordiques', ar: 'الفايكنغ وأهل الشمال', es: 'Vikingos y pueblos nórdicos' }, hints: 'viking norse norseman nordic nordique nórdico scandinavia scandinave escandinavo rus varangian فايكينغ نورمان إسكندنافيا' },
  { href: '/peoples/world#slavs', name: { en: 'The Slavs', fr: 'Les Slaves', ar: 'السلاف (الصقالبة)', es: 'Los eslavos' }, hints: 'slav slavic slave slaves eslavo russian russe ruso polish polonais polaco serb saqaliba صقالبة روس' },
  { href: '/peoples/world#maya', name: { en: 'The Maya', fr: 'Les Mayas', ar: 'المايا', es: 'Los mayas' }, hints: 'mayan mayas maya guatemala mexico mexique' },
  { href: '/peoples/world#aztecs', name: { en: 'The Aztecs', fr: 'Les Aztèques', ar: 'الأزتك', es: 'Los aztecas' }, hints: 'aztec aztèque azteca mexica nahua mexico mexique méxico mexicain أزتيك' },
  { href: '/peoples/world#incas', name: { en: 'The Incas', fr: 'Les Incas', ar: 'الإنكا', es: 'Los incas' }, hints: 'inca quechua peru pérou perú إنكا بيرو' },
  { href: '/peoples/world#polynesians', name: { en: 'The Polynesians', fr: 'Les Polynésiens', ar: 'البولينيزيون', es: 'Los polinesios' }, hints: 'polynesian polynésien polinesio maori māori hawaii hawaï samoa tonga new zealand ماوري' },
  { href: '/peoples/world#australians', name: { en: 'First peoples of Australia', fr: 'Premiers peuples d’Australie', ar: 'سكان أستراليا الأصليون', es: 'Primeros pueblos de Australia' }, hints: 'aboriginal aborigines aborigène aborigen australia australie أبورجين' },
]
