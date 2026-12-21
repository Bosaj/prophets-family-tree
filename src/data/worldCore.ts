// The civilisations of the page `/peoples/world`: name, one line, and one dated point for the map (issue #73).
// The long texts and their sources are in `worldCivs.ts`, loaded with the page only.
//
// Rules of this file:
// - The order is by region, never by rank.
// - A civilisation has one dated point on the map, never an area. The date of the point is stated, with its source, in
//   the texts of `worldCivs.ts`.
import type { L4 } from './types'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })

export type WorldRegion = 'west_asia' | 'africa' | 'asia' | 'europe' | 'americas' | 'oceania'

export const WORLD_REGIONS: { id: WorldRegion; title: L4 }[] = [
  { id: 'west_asia', title: t('West Asia', 'Asie de l’Ouest', 'غرب آسيا', 'Asia Occidental') },
  { id: 'africa', title: t('Africa', 'Afrique', 'أفريقيا', 'África') },
  { id: 'asia', title: t('South and East Asia', 'Asie du Sud et de l’Est', 'جنوب آسيا وشرقها', 'Asia meridional y oriental') },
  { id: 'europe', title: t('Europe', 'Europe', 'أوروبا', 'Europa') },
  { id: 'americas', title: t('The Americas', 'Les Amériques', 'الأمريكتان', 'América') },
  { id: 'oceania', title: t('Oceania', 'Océanie', 'أوقيانوسيا', 'Oceanía') },
]

export interface WorldCore {
  id: string
  region: WorldRegion
  name: L4
  line: L4
  point: { lat: number; lng: number; date: L4; label: L4 }
  /** Pages of the site that say more about the same people. */
  more?: { href: string; label: L4 }[]
}

export const WORLD_CORE: WorldCore[] = [
  {
    id: 'mesopotamia',
    region: 'west_asia',
    name: t('Mesopotamia: Sumer, Babylon, Assyria', 'Mésopotamie : Sumer, Babylone, Assyrie', 'بلاد الرافدين: سومر وبابل وآشور', 'Mesopotamia: Sumer, Babilonia, Asiria'),
    line: t(
      'The land between the Tigris and the Euphrates, in Iraq today, where writing began.',
      'Le pays entre le Tigre et l’Euphrate, dans l’Irak actuel, où l’écriture est née.',
      'الأرض التي بين دجلة والفرات، في العراق اليوم، وفيها بدأت الكتابة.',
      'La tierra entre el Tigris y el Éufrates, en el Irak actual, donde nació la escritura.',
    ),
    point: {
      lat: 31.3222,
      lng: 45.6361,
      date: t('c. 3350 BCE', 'vers 3350 av. J.-C.', 'نحو 3350 قبل الميلاد', 'hacia 3350 a. C.'),
      label: t('The oldest written texts, at Uruk', 'Les plus anciens textes écrits, à Uruk', 'أقدم النصوص المكتوبة، في أوروك', 'Los textos escritos más antiguos, en Uruk'),
    },
    more: [{ href: '/peoples#ibrahim', label: t('The people of Ibrahim', 'Le peuple d’Ibrahim', 'قوم إبراهيم', 'El pueblo de Ibrahim') }],
  },
  {
    id: 'phoenicians',
    region: 'west_asia',
    name: t('Phoenicians and Carthage', 'Phéniciens et Carthage', 'الفينيقيون وقرطاج', 'Fenicios y Cartago'),
    line: t(
      'Sailors and merchants of the coast of Lebanon, settled as far as Tunisia and Morocco.',
      'Marins et marchands de la côte du Liban, établis jusqu’en Tunisie et au Maroc.',
      'بحارة وتجار من ساحل لبنان، بلغوا تونس والمغرب واستقروا فيهما.',
      'Marinos y mercaderes de la costa del Líbano, establecidos hasta Túnez y Marruecos.',
    ),
    point: {
      lat: 36.8528,
      lng: 10.3233,
      date: t('c. 814 BCE', 'vers 814 av. J.-C.', 'نحو 814 قبل الميلاد', 'hacia 814 a. C.'),
      label: t('Merchants of Tyre found Carthage', 'Des marchands de Tyr fondent Carthage', 'تجار من صور يؤسسون قرطاج', 'Mercaderes de Tiro fundan Cartago'),
    },
    more: [{ href: '/peoples#ilyas', label: t('The people of Ilyas', 'Le peuple d’Ilyas', 'قوم إلياس', 'El pueblo de Ilyas') }],
  },
  {
    id: 'persia',
    region: 'west_asia',
    name: t('Ancient Persia', 'La Perse antique', 'فارس القديمة', 'La Persia antigua'),
    line: t(
      'From Cyrus to the Sasanians: twelve centuries, with breaks, of empires in Iran.',
      'De Cyrus aux Sassanides : douze siècles d’empires en Iran, avec des interruptions.',
      'من كورش إلى الساسانيين: اثنا عشر قرنًا من الدول الكبرى في إيران، تخللتها فترات انقطاع.',
      'De Ciro a los sasánidas: doce siglos de imperios en Irán, con interrupciones.',
    ),
    point: {
      lat: 30.1939,
      lng: 53.1672,
      date: t('550 BCE', '550 av. J.-C.', '550 قبل الميلاد', '550 a. C.'),
      label: t('Cyrus founds the Achaemenid Empire', 'Cyrus fonde l’Empire achéménide', 'كورش يؤسس الدولة الأخمينية', 'Ciro funda el Imperio aqueménida'),
    },
    more: [{ href: '/peoples/today#persians', label: t('The Persians today', 'Les Perses aujourd’hui', 'الفرس اليوم', 'Los persas hoy') }],
  },
  {
    id: 'egypt',
    region: 'africa',
    name: t('Ancient Egypt', 'L’Égypte antique', 'مصر القديمة', 'El Egipto antiguo'),
    line: t(
      'A kingdom of the Nile, united about 3150 BCE and ruled by pharaohs until Rome.',
      'Un royaume du Nil, uni vers 3150 av. J.-C. et gouverné par des pharaons jusqu’à Rome.',
      'مملكة على النيل، توحدت نحو 3150 قبل الميلاد وحكمها الفراعنة إلى أن جاء الرومان.',
      'Un reino del Nilo, unido hacia 3150 a. C. y gobernado por faraones hasta Roma.',
    ),
    point: {
      lat: 29.9792,
      lng: 31.1342,
      date: t('2686–2181 BCE', '2686–2181 av. J.-C.', '2686–2181 قبل الميلاد', '2686–2181 a. C.'),
      label: t('The Old Kingdom, age of the pyramids of Giza', 'L’Ancien Empire, temps des pyramides de Gizeh', 'الدولة القديمة، زمن أهرام الجيزة', 'El Imperio Antiguo, época de las pirámides de Guiza'),
    },
    more: [
      { href: '/peoples#misr', label: t('The people of Pharaoh', 'Le peuple de Pharaon', 'قوم فرعون', 'El pueblo de Faraón') },
      { href: '/peoples/today#copts', label: t('Egyptians and Copts', 'Égyptiens et Coptes', 'المصريون والأقباط', 'Egipcios y coptos') },
    ],
  },
  {
    id: 'kush',
    region: 'africa',
    name: t('The Kingdom of Kush', 'Le royaume de Koush', 'مملكة كوش', 'El reino de Kush'),
    line: t(
      'A kingdom of Nubia, in Sudan today, whose kings also ruled Egypt.',
      'Un royaume de Nubie, dans le Soudan actuel, dont les rois gouvernèrent aussi l’Égypte.',
      'مملكة في بلاد النوبة، في السودان اليوم، حكم ملوكها مصر أيضًا.',
      'Un reino de Nubia, en el Sudán actual, cuyos reyes gobernaron también Egipto.',
    ),
    point: {
      lat: 16.9383,
      lng: 33.749,
      date: t('c. 591 BCE', 'vers 591 av. J.-C.', 'نحو 591 قبل الميلاد', 'hacia 591 a. C.'),
      label: t('Meroe becomes the capital', 'Méroé devient la capitale', 'مروي تصير العاصمة', 'Meroe pasa a ser la capital'),
    },
    more: [{ href: '/peoples/today#nubians', label: t('The Nubians', 'Les Nubiens', 'النوبيون', 'Los nubios') }],
  },
  {
    id: 'zimbabwe',
    region: 'africa',
    name: t('Great Zimbabwe and the Shona', 'Grand Zimbabwe et les Shona', 'زيمبابوي العظمى والشونا', 'Gran Zimbabue y los shona'),
    line: t(
      'A city of stone in southern Africa, linked to the Indian Ocean by the gold trade.',
      'Une cité de pierre en Afrique australe, reliée à l’océan Indien par le commerce de l’or.',
      'مدينة من حجر في جنوب القارة الأفريقية، ربطتها تجارة الذهب بالمحيط الهندي.',
      'Una ciudad de piedra en el África austral, unida al océano Índico por el comercio del oro.',
    ),
    point: {
      lat: -20.2675,
      lng: 30.9333,
      date: t('11th century', 'XIe siècle', 'القرن الحادي عشر', 'siglo XI'),
      label: t('The great stone buildings begin', 'Début des grandes constructions de pierre', 'بدء تشييد المباني الحجرية الكبرى', 'Comienzan las grandes construcciones de piedra'),
    },
    more: [{ href: '/peoples/today#swahili', label: t('The Swahili coast', 'La côte swahilie', 'أهل الساحل السواحيلي', 'La costa suajili') }],
  },
  {
    id: 'india',
    region: 'asia',
    name: t('India', 'L’Inde', 'الهند', 'La India'),
    line: t(
      'From the cities of the Indus to the Mughals: many peoples, languages and faiths.',
      'Des cités de l’Indus aux Moghols : de nombreux peuples, langues et religions.',
      'من مدن السند إلى المغول: شعوب ولغات وأديان كثيرة.',
      'De las ciudades del Indo a los mogoles: muchos pueblos, lenguas y religiones.',
    ),
    point: {
      lat: 27.3292,
      lng: 68.1389,
      date: t('2600–1900 BCE', '2600–1900 av. J.-C.', '2600–1900 قبل الميلاد', '2600–1900 a. C.'),
      label: t('The great cities of the Indus, such as Mohenjo-daro', 'Les grandes cités de l’Indus, comme Mohenjo-daro', 'مدن السند الكبرى، مثل موهنجو دارو', 'Las grandes ciudades del Indo, como Mohenjo-Daro'),
    },
    more: [{ href: '/peoples/today#south_asia', label: t('Peoples of India, Pakistan and Bangladesh', 'Peuples d’Inde, du Pakistan et du Bangladesh', 'شعوب الهند وباكستان وبنغلاديش', 'Pueblos de la India, Pakistán y Bangladés') }],
  },
  {
    id: 'china',
    region: 'asia',
    name: t('China', 'La Chine', 'الصين', 'China'),
    line: t(
      'Born on the Yellow River, with a writing more than three thousand years old.',
      'Née sur le fleuve Jaune, avec une écriture vieille de plus de trois mille ans.',
      'نشأت على النهر الأصفر، وعمر كتابتها أكثر من ثلاثة آلاف سنة.',
      'Nacida en el río Amarillo, con una escritura de más de tres mil años.',
    ),
    point: {
      lat: 36.1393,
      lng: 114.316,
      date: t('c. 1250 BCE', 'vers 1250 av. J.-C.', 'نحو 1250 قبل الميلاد', 'hacia 1250 a. C.'),
      label: t('The oldest Chinese writing, near Anyang', 'La plus ancienne écriture chinoise, près d’Anyang', 'أقدم كتابة صينية، قرب أنيانغ', 'La escritura china más antigua, cerca de Anyang'),
    },
    more: [{ href: '/peoples/today#hui', label: t('The Hui of China', 'Les Hui de Chine', 'الهوي في الصين', 'Los hui de China') }],
  },
  {
    id: 'japan',
    region: 'asia',
    name: t('Japan', 'Le Japon', 'اليابان', 'Japón'),
    line: t(
      'Islands peopled in several waves, land of Shinto shrines, emperors and samurai.',
      'Des îles peuplées en plusieurs vagues, terre des sanctuaires shinto, des empereurs et des samouraïs.',
      'جزر سكنها الناس على موجات، وهي بلاد مزارات الشنتو والأباطرة والساموراي.',
      'Islas pobladas en varias oleadas, tierra de santuarios sintoístas, emperadores y samuráis.',
    ),
    point: {
      lat: 34.6851,
      lng: 135.8048,
      date: t('710', '710', '710م', '710'),
      label: t('Nara becomes the capital', 'Nara devient la capitale', 'نارا تصير العاصمة', 'Nara pasa a ser la capital'),
    },
  },
  {
    id: 'korea',
    region: 'asia',
    name: t('Korea', 'La Corée', 'كوريا', 'Corea'),
    line: t(
      'A peninsula of old kingdoms, whose alphabet was made by a king.',
      'Une péninsule d’anciens royaumes, dont l’alphabet fut créé par un roi.',
      'شبه جزيرة قامت فيها ممالك قديمة، ووضع أبجديتها ملك.',
      'Una península de antiguos reinos, cuyo alfabeto fue creado por un rey.',
    ),
    point: {
      lat: 35.8562,
      lng: 129.2247,
      date: t('668', '668', '668م', '668'),
      label: t('Silla, whose capital was Gyeongju, conquers the last rival kingdom', 'Silla, dont la capitale était Gyeongju, conquiert le dernier royaume rival', 'مملكة سيلا، وعاصمتها غيونغجو، تُخضع آخر الممالك المنافسة', 'Silla, con capital en Gyeongju, conquista el último reino rival'),
    },
  },
  {
    id: 'greece',
    region: 'europe',
    name: t('Ancient Greece', 'La Grèce antique', 'اليونان القديمة', 'La Grecia antigua'),
    line: t(
      'Cities of the Aegean, whose philosophy and medicine were later translated into Arabic.',
      'Des cités de l’Égée, dont la philosophie et la médecine furent ensuite traduites en arabe.',
      'مدن على بحر إيجه، نُقلت فلسفتها وطبها بعد ذلك إلى العربية.',
      'Ciudades del Egeo, cuya filosofía y medicina se tradujeron después al árabe.',
    ),
    point: {
      lat: 37.7308,
      lng: 22.7564,
      date: t('c. 1750 BCE', 'vers 1750 av. J.-C.', 'نحو 1750 قبل الميلاد', 'hacia 1750 a. C.'),
      label: t('The age of Mycenae begins', 'Début de l’époque mycénienne', 'بداية العصر الموكياني', 'Comienza la época micénica'),
    },
    more: [{ href: '/peoples/today#rum_today', label: t('The Rum: Greeks and Anatolia', 'Les Rum : Grecs et Anatolie', 'الروم: اليونانيون وأهل الأناضول', 'Los Rum: griegos y Anatolia') }],
  },
  {
    id: 'rome',
    region: 'europe',
    name: t('Rome', 'Rome', 'روما', 'Roma'),
    line: t(
      'A town on the Tiber that came to rule the shores of the Mediterranean, Morocco included.',
      'Une ville du Tibre qui finit par gouverner les rives de la Méditerranée, jusqu’au Maroc.',
      'بلدة على نهر التيبر، انتهى بها الأمر إلى حكم سواحل البحر المتوسط، ومنها المغرب.',
      'Una ciudad del Tíber que llegó a gobernar las orillas del Mediterráneo, incluido Marruecos.',
    ),
    point: {
      lat: 41.8902,
      lng: 12.4922,
      date: t('753 BCE', '753 av. J.-C.', '753 قبل الميلاد', '753 a. C.'),
      label: t('Founding of Rome, by the traditional date', 'Fondation de Rome, selon la date traditionnelle', 'تأسيس روما، على التاريخ المتوارث', 'Fundación de Roma, según la fecha tradicional'),
    },
    more: [{ href: '/peoples#rum', label: t('The Rum (Byzantines)', 'Les Rum (Byzantins)', 'الروم', 'Los Rum (bizantinos)') }],
  },
  {
    id: 'celts',
    region: 'europe',
    name: t('The Celts', 'Les Celtes', 'الكلت', 'Los celtas'),
    line: t(
      'Many peoples of ancient Europe, joined by related languages, from the Alps to Ireland.',
      'De nombreux peuples de l’Europe ancienne, liés par des langues parentes, des Alpes à l’Irlande.',
      'شعوب كثيرة في أوروبا القديمة، تجمعها لغات متقاربة، من جبال الألب إلى أيرلندا.',
      'Muchos pueblos de la Europa antigua, unidos por lenguas emparentadas, de los Alpes a Irlanda.',
    ),
    point: {
      lat: 47.5622,
      lng: 13.6493,
      date: t('c. 800–500 BCE', 'vers 800–500 av. J.-C.', 'نحو 800–500 قبل الميلاد', 'hacia 800–500 a. C.'),
      label: t('The Hallstatt culture', 'La culture de Hallstatt', 'ثقافة هالشتات', 'La cultura de Hallstatt'),
    },
  },
  {
    id: 'vikings',
    region: 'europe',
    name: t('Vikings and Norse', 'Vikings et peuples nordiques', 'الفايكنغ وأهل الشمال', 'Vikingos y pueblos nórdicos'),
    line: t(
      'Seafarers of Denmark, Norway and Sweden, farmers and traders as much as raiders.',
      'Marins du Danemark, de Norvège et de Suède, paysans et marchands autant que pillards.',
      'أهل بحر من الدنمارك والنرويج والسويد، كانوا فلاحين وتجارًا كما كانوا غزاة.',
      'Marinos de Dinamarca, Noruega y Suecia, campesinos y mercaderes tanto como saqueadores.',
    ),
    point: {
      lat: 59.335,
      lng: 17.545,
      date: t('c. 750', 'vers 750', 'نحو 750م', 'hacia 750'),
      label: t('Birka, a trading town of Sweden, is founded', 'Fondation de Birka, ville marchande de Suède', 'تأسيس بيركا، مدينة التجارة في السويد', 'Se funda Birka, ciudad mercantil de Suecia'),
    },
  },
  {
    id: 'slavs',
    region: 'europe',
    name: t('The Slavs', 'Les Slaves', 'السلاف (الصقالبة)', 'Los eslavos'),
    line: t(
      'Peoples of eastern and central Europe and the Balkans, known to the Arabs as Saqaliba.',
      'Des peuples d’Europe orientale et centrale et des Balkans, que les Arabes appelaient Saqaliba.',
      'شعوب في شرق أوروبا ووسطها والبلقان، سماها العرب الصقالبة.',
      'Pueblos de Europa oriental y central y de los Balcanes, que los árabes llamaban saqaliba.',
    ),
    point: {
      lat: 50.4501,
      lng: 30.5234,
      date: t('c. 988', 'vers 988', 'نحو 988م', 'hacia 988'),
      label: t('Vladimir brings Christianity to Kyiv', 'Vladimir introduit le christianisme à Kiev', 'فلاديمير يُدخل النصرانية إلى كييف', 'Vladimiro lleva el cristianismo a Kiev'),
    },
    more: [{ href: '/peoples/today#balkans', label: t('Bosniaks and Albanians', 'Bosniaques et Albanais', 'البوشناق والألبان', 'Bosníacos y albaneses') }],
  },
  {
    id: 'maya',
    region: 'americas',
    name: t('The Maya', 'Les Mayas', 'المايا', 'Los mayas'),
    line: t(
      'Cities of Mexico and Central America, with a full script and a sign for zero.',
      'Des cités du Mexique et d’Amérique centrale, avec une écriture complète et un signe pour le zéro.',
      'مدن في المكسيك وأمريكا الوسطى، لها كتابة تامة ورمز للصفر.',
      'Ciudades de México y América Central, con una escritura completa y un signo para el cero.',
    ),
    point: {
      lat: 17.222,
      lng: -89.6237,
      date: t('c. 200–900', 'vers 200–900', 'نحو 200–900م', 'hacia 200–900'),
      label: t('Tikal, in Guatemala, at its height', 'Apogée de Tikal, au Guatemala', 'تيكال، في غواتيمالا، في أوجها', 'Apogeo de Tikal, en Guatemala'),
    },
  },
  {
    id: 'aztecs',
    region: 'americas',
    name: t('The Aztecs', 'Les Aztèques', 'الأزتك', 'Los aztecas'),
    line: t(
      'The Mexica and their allies, masters of central Mexico until 1521.',
      'Les Mexicas et leurs alliés, maîtres du centre du Mexique jusqu’en 1521.',
      'المكسيكا وحلفاؤهم، سادة وسط المكسيك إلى سنة 1521م.',
      'Los mexicas y sus aliados, dueños del centro de México hasta 1521.',
    ),
    point: {
      lat: 19.4326,
      lng: -99.1332,
      date: t('1325', '1325', '1325م', '1325'),
      label: t('Tenochtitlan is founded, where Mexico City stands', 'Fondation de Tenochtitlan, à l’emplacement de Mexico', 'تأسيس تينوتشتيتلان، حيث مدينة مكسيكو اليوم', 'Se funda Tenochtitlan, donde hoy está la Ciudad de México'),
    },
  },
  {
    id: 'incas',
    region: 'americas',
    name: t('The Incas', 'Les Incas', 'الإنكا', 'Los incas'),
    line: t(
      'The largest empire of the Americas before Columbus, held together by roads and knotted cords.',
      'Le plus grand empire d’Amérique avant Colomb, tenu par des routes et des cordelettes à nœuds.',
      'أكبر دولة في الأمريكتين قبل كولومبوس، ربطت بين أطرافها الطرق والحبال المعقودة.',
      'El mayor imperio de América antes de Colón, unido por caminos y cuerdas anudadas.',
    ),
    point: {
      lat: -13.532,
      lng: -71.9675,
      date: t('1438', '1438', '1438م', '1438'),
      label: t('Cusco begins its great expansion', 'Cuzco commence sa grande expansion', 'كوسكو تبدأ توسعها الكبير', 'Cuzco comienza su gran expansión'),
    },
  },
  {
    id: 'polynesians',
    region: 'oceania',
    name: t('The Polynesians', 'Les Polynésiens', 'البولينيزيون', 'Los polinesios'),
    line: t(
      'Navigators who settled the Pacific, from Samoa and Tonga to Hawaii and New Zealand.',
      'Des navigateurs qui peuplèrent le Pacifique, des Samoa et des Tonga à Hawaï et à la Nouvelle-Zélande.',
      'ملاحون عمّروا جزر المحيط الهادئ، من ساموا وتونغا إلى هاواي ونيوزيلندا.',
      'Navegantes que poblaron el Pacífico, de Samoa y Tonga a Hawái y Nueva Zelanda.',
    ),
    point: {
      lat: -36.85,
      lng: 174.76,
      date: t('c. 1200', 'vers 1200', 'نحو 1200م', 'hacia 1200'),
      label: t('Polynesians reach New Zealand', 'Des Polynésiens atteignent la Nouvelle-Zélande', 'بولينيزيون يصلون إلى نيوزيلندا', 'Los polinesios llegan a Nueva Zelanda'),
    },
  },
  {
    id: 'australians',
    region: 'oceania',
    name: t('First peoples of Australia', 'Premiers peuples d’Australie', 'سكان أستراليا الأصليون', 'Primeros pueblos de Australia'),
    line: t(
      'Hundreds of peoples and languages, with some of the oldest continuous cultures in the world.',
      'Des centaines de peuples et de langues, avec des cultures parmi les plus anciennes du monde encore vivantes.',
      'مئات الشعوب واللغات، وثقافاتهم من أقدم ثقافات العالم المتصلة إلى اليوم.',
      'Cientos de pueblos y lenguas, con algunas de las culturas vivas más antiguas del mundo.',
    ),
    point: {
      lat: -15.5,
      lng: 126.0,
      date: t('50,000 to 65,000 years ago', 'il y a 50 000 à 65 000 ans', 'قبل 50 ألفًا إلى 65 ألف سنة', 'hace entre 50 000 y 65 000 años'),
      label: t('The first people reach Australia, perhaps by the Kimberley', 'Les premiers humains atteignent l’Australie, peut-être par le Kimberley', 'وصول أوائل الناس إلى أستراليا، وربما من جهة كيمبرلي', 'Los primeros humanos llegan a Australia, quizá por Kimberley'),
    },
  },
]
