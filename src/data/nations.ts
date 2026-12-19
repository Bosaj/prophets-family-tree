// The peoples the Qur'an and the authentic hadith speak of: who was sent to them, where they lived, what they
// worshipped, what they did, how it ended, and their link with Islam (issue #59).
//
// Rules of this file:
// - "Peoples" (أمم، شعوب وقبائل), never "races": the Qur'an speaks of peoples and tribes (49:13).
// - What historians and archaeologists say sits in `history`, with a link to the source. It is never mixed with
//   what the Qur'an and the hadith say, and never used to prove it.
// - A place known only from the commentators is `tradition`, even when the Qur'an names the people. A people whose
//   place is unknown has no `map`. Areas on the map are approximate.
// - Qur'an verses are cited, never typed. Arabic hadith quotes are copied from the hadith they cite
//   (fawazahmed0/hadith-api) and checked by `npm run verify:duas`.
import type { Fact, L4, Level, Ref } from './types'
import type { Supplication } from './duas'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })
const f = (l: Level, text: L4, ...r: Ref[]): Fact & { t: L4 } => ({ l, t: text, r })
const q = (id: string, ar: string, meaning: L4, r: Ref[], extra: Partial<Supplication> = {}): Supplication => ({ id, ar, meaning, r, l: 'hadith', ...extra })

const HASAN_ALBANI = t('Hasan (al-Albani)', 'Hasan (al-Albani)', 'حسن (الألباني)', 'Hasan (al-Albani)')

/** How a people's story ends in the texts. Used for the colour of the label. */
export type NationFate = 'destroyed' | 'believed' | 'mixed' | 'untold'

export type NationEra = 'first' | 'ibrahim' | 'nile' | 'yemen' | 'prophet' | 'unplaced'

/** What historians or archaeologists add, with the page that says it. */
export interface NationHistory {
  text: L4
  source: L4
  url: string
}

export interface Nation {
  id: string
  era: NationEra
  name: L4
  /** Prophets sent to them or living among them (ids of the people dataset). */
  prophets: string[]
  place: Fact & { t: L4 }
  worship?: Fact & { t: L4 }
  deeds?: Fact & { t: L4 }
  end: Fact & { t: L4 }
  fate: NationFate
  /** Two or three words for the end: "Drowned", "Believed"… */
  fateLabel: L4
  /** Their link with the Prophet ﷺ and with Islam, when a text gives one. */
  islam?: Fact & { t: L4 }
  quote?: Supplication
  note?: Fact & { t: L4 }
  history?: NationHistory[]
  /** Approximate area on the map: centre and radius in kilometres. */
  map?: { lat: number; lng: number; km: number }
}

export const NATION_ERAS: { id: NationEra; title: L4; lead: L4 }[] = [
  {
    id: 'first',
    title: t('The first nations', 'Les premiers peuples', 'الأمم الأولى', 'Las primeras naciones'),
    lead: t(
      'Nuh, then Hud, then Salih: the Qur’an names these three peoples together, each coming after the other.',
      'Nuh, puis Hud, puis Salih : le Coran nomme ces trois peuples ensemble, chacun venu après l’autre.',
      'نوح ثم هود ثم صالح: يذكر القرآن هذه الأقوام الثلاثة معًا، كل قوم خلفاء لمن قبلهم.',
      'Nuh, luego Hud, luego Salih: el Corán nombra juntos a estos tres pueblos, cada uno sucesor del anterior.',
    ),
  },
  {
    id: 'ibrahim',
    title: t('In the time of Ibrahim and after', 'Au temps d’Ibrahim et après', 'في عهد إبراهيم وبعده', 'En tiempos de Ibrahim y después'),
    lead: t(
      'Ibrahim left his people for the blessed land. Lut, who believed in him, was sent to the towns nearby. Shu‘ayb came later, to Madyan.',
      'Ibrahim quitta son peuple pour la terre bénie. Lut, qui crut en lui, fut envoyé aux villes voisines. Chu‘ayb vint plus tard, à Madyan.',
      'هاجر إبراهيم من قومه إلى الأرض المباركة، وأُرسل لوط، وكان ممن آمن به، إلى القرى القريبة، ثم جاء شعيب بعدهم إلى مدين.',
      'Ibrahim dejó a su pueblo por la tierra bendita. Lut, que creyó en él, fue enviado a las ciudades cercanas. Shu‘ayb vino después, a Madyan.',
    ),
  },
  {
    id: 'nile',
    title: t('Egypt, the Children of Israel and their neighbours', 'L’Égypte, les Enfants d’Israël et leurs voisins', 'مصر وبنو إسرائيل ومن جاورهم', 'Egipto, los Hijos de Israel y sus vecinos'),
    lead: t(
      'From Yusuf in Egypt to ‘Isa, most of the prophets named in the Qur’an came to these peoples.',
      'De Yusuf en Égypte à ‘Issa, la plupart des prophètes nommés dans le Coran vinrent à ces peuples.',
      'من يوسف في مصر إلى عيسى، كان أكثر الأنبياء المذكورين في القرآن مبعوثين إلى هذه الأقوام.',
      'De Yusuf en Egipto a ‘Isa, la mayoría de los profetas nombrados en el Corán vinieron a estos pueblos.',
    ),
  },
  {
    id: 'yemen',
    title: t('Yemen and the south of Arabia', 'Le Yémen et le sud de l’Arabie', 'اليمن وجنوب الجزيرة', 'Yemen y el sur de Arabia'),
    lead: t(
      'Gardens, a great dam and powerful kings: the Qur’an tells of them, and their inscriptions can still be read.',
      'Des jardins, un grand barrage et des rois puissants : le Coran en parle, et leurs inscriptions se lisent encore.',
      'جنات وسد عظيم وملوك أقوياء: ذكرهم القرآن، وما زالت نقوشهم تُقرأ إلى اليوم.',
      'Jardines, una gran presa y reyes poderosos: el Corán habla de ellos, y sus inscripciones aún se leen.',
    ),
  },
  {
    id: 'prophet',
    title: t('In the time of the Prophet Muhammad ﷺ', 'Au temps du Prophète Muhammad ﷺ', 'في عهد النبي محمد ﷺ', 'En tiempos del Profeta Muhammad ﷺ'),
    lead: t(
      'His own tribe, the people who welcomed him, and the empire to the north. He himself was sent to all of humankind.',
      'Sa propre tribu, ceux qui l’accueillirent, et l’empire du nord. Lui-même fut envoyé à toute l’humanité.',
      'قبيلته، ومن آووه ونصروه، ودولة الروم في الشمال. أما هو فأُرسل إلى الناس كافة.',
      'Su propia tribu, quienes lo acogieron y el imperio del norte. Él mismo fue enviado a toda la humanidad.',
    ),
  },
  {
    id: 'unplaced',
    title: t('Named, but their place is not known', 'Nommés, mais leur lieu est inconnu', 'أقوام مذكورون، ومكانهم غير معلوم', 'Nombrados, pero su lugar se desconoce'),
    lead: t(
      'The Qur’an gives the lesson and not the address. These peoples are not drawn on the map.',
      'Le Coran donne la leçon, pas l’adresse. Ces peuples ne sont pas dessinés sur la carte.',
      'ذكر القرآن العبرة ولم يذكر المكان، فلم نضعهم على الخريطة.',
      'El Corán da la lección, no la dirección. Estos pueblos no se dibujan en el mapa.',
    ),
  },
]

export const NATIONS: Nation[] = [
  // ---------- the first nations ----------
  {
    id: 'nuh',
    era: 'first',
    name: t('The people of Nuh', 'Le peuple de Nuh', 'قوم نوح', 'El pueblo de Nuh'),
    prophets: ['nuh'],
    place: f(
      'tradition',
      t(
        'The Qur’an does not say where they lived. It names only the place where the Ark came to rest, al-Judi. Tradition puts them in Iraq.',
        'Le Coran ne dit pas où ils vivaient. Il nomme seulement le lieu où l’Arche se posa, al-Judi. La tradition les place en Irak.',
        'لم يذكر القرآن موطنهم، وإنما سمّى الموضع الذي استوت عليه السفينة، وهو الجودي. وتذكر الروايات أنهم كانوا في العراق.',
        'El Corán no dice dónde vivían. Solo nombra el lugar donde se posó el Arca, al-Yudi. La tradición los sitúa en Irak.',
      ),
      '11:44',
      'book:qisas',
    ),
    worship: f(
      'quran',
      t(
        'Idols. The Qur’an names five: Wadd, Suwa‘, Yaghuth, Ya‘uq and Nasr. Ibn ‘Abbas explained that these were the names of pious men: images were set up for them after their death, and worshipped once knowledge was lost.',
        'Des idoles. Le Coran en nomme cinq : Wadd, Suwa‘, Yaghuth, Ya‘uq et Nasr. Ibn ‘Abbas expliqua que c’étaient les noms d’hommes pieux : on leur dressa des images après leur mort, et on les adora une fois le savoir perdu.',
        'الأصنام، وسمّى القرآن خمسة منها: ودًّا وسواعًا ويغوث ويعوق ونسرًا. وبيّن ابن عباس أنها أسماء رجال صالحين، نُصبت لهم أنصاب بعد موتهم، ثم عُبدت لما نُسي العلم.',
        'Ídolos. El Corán nombra cinco: Wadd, Suwa‘, Yaghuth, Ya‘uq y Nasr. Ibn ‘Abbas explicó que eran nombres de hombres piadosos: se les levantaron imágenes tras su muerte, y se los adoró cuando se perdió el conocimiento.',
      ),
      '71:23',
      'bukhari:4920',
    ),
    deeds: f(
      'quran',
      t(
        'He called them for nine hundred and fifty years. They put their fingers in their ears, despised the poor who believed, and laughed at the building of the Ark.',
        'Il les appela pendant neuf cent cinquante ans. Ils mirent leurs doigts dans leurs oreilles, méprisèrent les pauvres qui croyaient, et rirent de la construction de l’Arche.',
        'دعاهم تسعمائة وخمسين سنة، فجعلوا أصابعهم في آذانهم، واحتقروا من آمن من الضعفاء، وسخروا منه وهو يصنع الفلك.',
        'Los llamó durante novecientos cincuenta años. Se taparon los oídos con los dedos, despreciaron a los pobres que creían y se rieron de la construcción del Arca.',
      ),
      '29:14',
      '71:5-7',
      '11:27',
      '11:38',
    ),
    end: f(
      'quran',
      t('Drowned in the Flood. Nuh and those on the Ark were saved.', 'Noyés dans le Déluge. Nuh et ceux de l’Arche furent sauvés.', 'أغرقهم الطوفان، ونجا نوح ومن معه في السفينة.', 'Ahogados en el Diluvio. Nuh y los del Arca se salvaron.'),
      '29:14-15',
      '54:11-13',
    ),
    fate: 'destroyed',
    fateLabel: t('The Flood', 'Le Déluge', 'الطوفان', 'El Diluvio'),
    islam: f(
      'hadith',
      t(
        'On the Last Day they will say that no one warned them, and the community of Muhammad ﷺ will bear witness that Nuh did.',
        'Au Jour dernier, ils diront que personne ne les a avertis, et la communauté de Muhammad ﷺ témoignera que Nuh l’a fait.',
        'يوم القيامة ينكرون أن نوحًا بلّغهم، فتشهد له أمة محمد ﷺ أنه قد بلّغ.',
        'En el Último Día dirán que nadie les advirtió, y la comunidad de Muhammad ﷺ dará testimonio de que Nuh lo hizo.',
      ),
      'bukhari:3339',
      '2:143',
    ),
    map: { lat: 32.8, lng: 44.8, km: 240 },
  },
  {
    id: 'ad',
    era: 'first',
    name: t('‘Ad', '‘Ad', 'عاد', '‘Ad'),
    prophets: ['hud'],
    place: f(
      'tradition',
      t(
        'Al-Ahqaf, “the sand dunes”, says the Qur’an. The commentators place it in the south of Arabia, between Yemen and Oman. The exact site is not known.',
        'Al-Ahqaf, « les dunes de sable », dit le Coran. Les commentateurs le placent au sud de l’Arabie, entre le Yémen et Oman. Le lieu exact n’est pas connu.',
        'الأحقاف، كما سمّاها القرآن، وهي الرمال المستطيلة. ويجعلها المفسرون في جنوب الجزيرة بين اليمن وعُمان، ولا يُعرف الموضع بعينه.',
        'Al-Ahqaf, «las dunas de arena», dice el Corán. Los comentaristas lo sitúan en el sur de Arabia, entre Yemen y Omán. El lugar exacto no se conoce.',
      ),
      '46:21',
      'book:ibnkathir',
    ),
    worship: f(
      'quran',
      t(
        'The gods of their fathers. They refused to worship Allah alone.',
        'Les dieux de leurs pères. Ils refusèrent d’adorer Allah seul.',
        'ما كان يعبد آباؤهم من الآلهة، وأبوا أن يعبدوا الله وحده.',
        'Los dioses de sus padres. Se negaron a adorar solo a Allah.',
      ),
      '7:70',
      '46:22',
    ),
    deeds: f(
      'quran',
      t(
        'Tall and strong, rich in herds, gardens and springs, they raised a monument on every height and struck like tyrants. “Who is stronger than us?” they said.',
        'Grands et forts, riches en troupeaux, en jardins et en sources, ils dressaient un monument sur chaque hauteur et frappaient en tyrans. « Qui est plus fort que nous ? » disaient-ils.',
        'كانوا ذوي بسطة وقوة وأنعام وجنات وعيون، يبنون بكل ريع آية، ويبطشون بطش الجبارين، وقالوا: من أشد منا قوة؟',
        'Altos y fuertes, ricos en ganado, jardines y manantiales, levantaban un monumento en cada altura y golpeaban como tiranos. «¿Quién es más fuerte que nosotros?», decían.',
      ),
      '7:69',
      '26:128-134',
      '41:15',
    ),
    end: f(
      'quran',
      t(
        'A roaring wind, for seven nights and eight days. In the morning only their dwellings could be seen. Hud and those with him were saved.',
        'Un vent hurlant, sept nuits et huit jours. Au matin, on ne voyait plus que leurs demeures. Hud et ceux qui étaient avec lui furent sauvés.',
        'ريح صرصر عاتية سبع ليالٍ وثمانية أيام، فأصبحوا لا يُرى إلا مساكنهم، ونجا هود والذين معه.',
        'Un viento rugiente, siete noches y ocho días. Por la mañana solo se veían sus viviendas. Hud y los que estaban con él se salvaron.',
      ),
      '69:6-8',
      '46:24-25',
      '7:72',
    ),
    fate: 'destroyed',
    fateLabel: t('The wind', 'Le vent', 'الريح', 'El viento'),
    quote: q(
      'ad-wind',
      'نُصِرْتُ بِالصَّبَا، وَأُهْلِكَتْ عَادٌ بِالدَّبُورِ',
      t(
        'The Prophet ﷺ said: I was given victory by the east wind, and ‘Ad were destroyed by the west wind.',
        'Le Prophète ﷺ a dit : J’ai reçu la victoire par le vent d’est, et ‘Ad furent détruits par le vent d’ouest.',
        'الصَّبا هي الريح الشرقية، وبها نُصر النبي ﷺ يوم الخندق، والدَّبور هي الريح الغربية.',
        'El Profeta ﷺ dijo: Se me dio la victoria con el viento del este, y ‘Ad fueron destruidos con el viento del oeste.',
      ),
      ['bukhari:3205', 'muslim:900'],
    ),
    note: f(
      'disputed',
      t(
        '“Iram of the pillars” (89:7): some commentators take it as another name of ‘Ad or of one of their tribes, others as a city. Ibn Kathir rejected the tales of a city of gold and silver.',
        '« Iram aux piliers » (89:7) : des commentateurs y voient un autre nom de ‘Ad ou d’une de leurs tribus, d’autres une ville. Ibn Kathir rejeta les récits d’une cité d’or et d’argent.',
        'إرم ذات العماد (الفجر 7): قيل هي عاد نفسها أو قبيلة منها، وقيل مدينة. وردّ ابن كثير ما يُحكى من أنها مدينة من ذهب وفضة.',
        '«Iram la de las columnas» (89:7): unos comentaristas la entienden como otro nombre de ‘Ad o de una de sus tribus, otros como una ciudad. Ibn Kazir rechazó los relatos de una ciudad de oro y plata.',
      ),
      '89:6-8',
      'book:ibnkathir',
    ),
    history: [
      {
        text: t(
          'In the 1990s the ruins of Shisr, in Oman, were presented as “Ubar” and linked to Iram. Most scholars do not accept this.',
          'Dans les années 1990, les ruines de Shisr, à Oman, furent présentées comme « Ubar » et reliées à Iram. La plupart des chercheurs ne l’acceptent pas.',
          'في تسعينيات القرن العشرين قيل إن آثار شِصر في عُمان هي «أوبار»، ورُبط بينها وبين إرم، ولا يقبل ذلك أكثر الباحثين.',
          'En los años 1990 las ruinas de Shisr, en Omán, se presentaron como «Ubar» y se vincularon a Iram. La mayoría de los investigadores no lo acepta.',
        ),
        source: t('Wikipedia, Iram of the Pillars', 'Wikipédia (en anglais), Iram of the Pillars', 'ويكيبيديا (بالإنجليزية)، إرم ذات العماد', 'Wikipedia (en inglés), Iram of the Pillars'),
        url: 'https://en.wikipedia.org/wiki/Iram_of_the_Pillars',
      },
    ],
    map: { lat: 18.2, lng: 51.2, km: 300 },
  },
  {
    id: 'thamud',
    era: 'first',
    name: t('Thamud', 'Thamud', 'ثمود', 'Zamud'),
    prophets: ['salih'],
    place: f(
      'hadith',
      t(
        'Al-Hijr, in the north-west of Arabia. The Prophet ﷺ passed there with his companions and called it the land of those who had wronged themselves.',
        'Al-Hijr, au nord-ouest de l’Arabie. Le Prophète ﷺ y passa avec ses compagnons et parla des demeures de ceux qui s’étaient fait du tort à eux-mêmes.',
        'الحِجر في شمال غرب الجزيرة، وقد مرّ به النبي ﷺ مع أصحابه، وذكر أنه مساكن الذين ظلموا أنفسهم.',
        'Al-Hiyr, en el noroeste de Arabia. El Profeta ﷺ pasó por allí con sus compañeros y habló de las moradas de quienes se habían hecho daño a sí mismos.',
      ),
      'bukhari:3379',
      '15:80',
    ),
    worship: f(
      'quran',
      t(
        'What their fathers had worshipped. “Do you forbid us this?” they asked Salih.',
        'Ce que leurs pères adoraient. « Nous l’interdis-tu ? » demandèrent-ils à Salih.',
        'ما كان يعبد آباؤهم، وقالوا لصالح: أتنهانا عن ذلك؟',
        'Lo que adoraban sus padres. «¿Nos lo prohíbes?», preguntaron a Salih.',
      ),
      '11:61-62',
    ),
    deeds: f(
      'quran',
      t(
        'They built palaces on the plains and carved homes in the mountains, among gardens and springs. They asked for a sign. The she-camel of Allah came, and they killed her.',
        'Ils bâtissaient des palais dans les plaines et taillaient des maisons dans les montagnes, parmi jardins et sources. Ils demandèrent un signe. La chamelle d’Allah vint, et ils la tuèrent.',
        'اتخذوا من السهول قصورًا ونحتوا الجبال بيوتًا، في جنات وعيون. وطلبوا آية فجاءتهم ناقة الله فعقروها.',
        'Construían palacios en las llanuras y tallaban casas en las montañas, entre jardines y manantiales. Pidieron un signo. Vino la camella de Allah, y la mataron.',
      ),
      '7:73-74',
      '26:146-157',
    ),
    end: f(
      'quran',
      t(
        'Three days later, a blast and an earthquake. Salih and those who believed with him were saved.',
        'Trois jours plus tard, un cri et un séisme. Salih et ceux qui crurent avec lui furent sauvés.',
        'بعد ثلاثة أيام أخذتهم الصيحة والرجفة، ونجا صالح والذين آمنوا معه.',
        'Tres días después, un estruendo y un terremoto. Salih y los que creyeron con él se salvaron.',
      ),
      '11:65-67',
      '7:78',
    ),
    fate: 'destroyed',
    fateLabel: t('The blast', 'Le cri', 'الصيحة', 'El estruendo'),
    quote: q(
      'thamud-hijr',
      'لاَ تَدْخُلُوا مَسَاكِنَ الَّذِينَ ظَلَمُوا إِلاَّ أَنْ تَكُونُوا بَاكِينَ، أَنْ يُصِيبَكُمْ مَا أَصَابَهُمْ',
      t(
        'When he passed by al-Hijr, the Prophet ﷺ said: Do not enter the dwellings of those who wronged themselves unless you are weeping, lest what struck them strike you.',
        'Passant par al-Hijr, le Prophète ﷺ dit : N’entrez dans les demeures de ceux qui se sont fait du tort qu’en pleurant, de peur que ce qui les a frappés ne vous frappe.',
        'قاله النبي ﷺ لما مرّ بالحِجر، ثم غطّى رأسه وهو على رحله.',
        'Al pasar por al-Hiyr, el Profeta ﷺ dijo: No entréis en las moradas de quienes fueron injustos consigo mismos sino llorando, no sea que os alcance lo que a ellos.',
      ),
      ['bukhari:3380'],
    ),
    history: [
      {
        text: t(
          'The decorated tombs seen at al-Hijr (Hegra) today are Nabataean. They were cut mostly from the 1st century BCE to the 1st century CE, so they are not taken for the homes of Salih’s people.',
          'Les tombes décorées que l’on voit aujourd’hui à al-Hijr (Hégra) sont nabatéennes. Elles datent surtout du Iᵉʳ siècle av. J.-C. au Iᵉʳ siècle apr. J.-C. ; on ne les prend donc pas pour les maisons du peuple de Salih.',
          'المقابر المزخرفة الظاهرة اليوم في الحِجر نبطية، نُحت أكثرها بين القرن الأول قبل الميلاد والقرن الأول بعده، فلا تُعدّ بيوتًا لقوم صالح.',
          'Las tumbas decoradas que se ven hoy en al-Hiyr (Hegra) son nabateas. Se tallaron sobre todo entre el siglo I a. C. y el siglo I d. C., por lo que no se consideran las casas del pueblo de Salih.',
        ),
        source: t('UNESCO, Hegra Archaeological Site', 'UNESCO, site archéologique de Hégra', 'اليونسكو، موقع الحِجر الأثري', 'UNESCO, sitio arqueológico de Hegra'),
        url: 'https://whc.unesco.org/en/list/1293/',
      },
      {
        text: t(
          'In the 8th century BCE the Assyrian king Sargon II lists the “Tamud” among the Arab tribes he defeated.',
          'Au VIIIᵉ siècle av. J.-C., le roi assyrien Sargon II cite les « Tamud » parmi les tribus arabes qu’il a vaincues.',
          'في القرن الثامن قبل الميلاد يذكر الملك الآشوري سرجون الثاني «تمود» بين قبائل العرب التي هزمها.',
          'En el siglo VIII a. C., el rey asirio Sargón II cita a los «Tamud» entre las tribus árabes que venció.',
        ),
        source: t('Annals of Sargon II (ANET 286), Center for Online Judaic Studies', 'Annales de Sargon II (ANET 286), Center for Online Judaic Studies (en anglais)', 'حوليات سرجون الثاني، نص مترجم إلى الإنجليزية', 'Anales de Sargón II (ANET 286), Center for Online Judaic Studies (en inglés)'),
        url: 'https://cojs.org/?p=7846',
      },
    ],
    map: { lat: 26.8, lng: 37.95, km: 90 },
  },
  // ---------- Ibrahim and after ----------
  {
    id: 'ibrahim',
    era: 'ibrahim',
    name: t('The people of Ibrahim', 'Le peuple d’Ibrahim', 'قوم إبراهيم', 'El pueblo de Ibrahim'),
    prophets: ['ibrahim'],
    place: f(
      'tradition',
      t(
        'The Qur’an names no city. Tradition places them in Iraq, in the land of Babylon.',
        'Le Coran ne nomme aucune ville. La tradition les place en Irak, au pays de Babylone.',
        'لم يسمِّ القرآن مدينتهم، وتذكر الروايات أنهم كانوا في العراق بأرض بابل.',
        'El Corán no nombra ninguna ciudad. La tradición los sitúa en Irak, en la tierra de Babilonia.',
      ),
      'book:qisas',
    ),
    worship: f(
      'quran',
      t(
        'Statues, because they had found their fathers doing so. With the star, the moon and the sun, Ibrahim showed them that what sets is not a god.',
        'Des statues, parce qu’ils avaient vu leurs pères en faire autant. Par l’étoile, la lune et le soleil, Ibrahim leur montra que ce qui se couche n’est pas un dieu.',
        'التماثيل، لأنهم وجدوا آباءهم كذلك يفعلون. وبيّن لهم إبراهيم بالكوكب والقمر والشمس أن ما يأفل ليس إلهًا.',
        'Estatuas, porque vieron a sus padres hacer lo mismo. Con la estrella, la luna y el sol, Ibrahim les mostró que lo que se pone no es un dios.',
      ),
      '26:70-74',
      '21:52',
      '6:76-79',
    ),
    deeds: f(
      'quran',
      t(
        'When he broke their idols, they threw him into the fire. A king argued with him about his Lord and was left without an answer.',
        'Quand il brisa leurs idoles, ils le jetèrent au feu. Un roi argumenta contre lui au sujet de son Seigneur et resta sans réponse.',
        'لما كسر أصنامهم ألقوه في النار، وحاجّه ملك في ربه فبُهت.',
        'Cuando rompió sus ídolos, lo arrojaron al fuego. Un rey discutió con él sobre su Señor y se quedó sin respuesta.',
      ),
      '21:57-58',
      '21:68-69',
      '2:258',
    ),
    end: f(
      'quran',
      t(
        'Their plot failed. Lut believed in Ibrahim, and both left for the land Allah had blessed. The Qur’an does not tell how the others ended.',
        'Leur complot échoua. Lut crut en Ibrahim, et tous deux partirent pour la terre qu’Allah avait bénie. Le Coran ne raconte pas la fin des autres.',
        'خاب كيدهم، وآمن لوط لإبراهيم، ونجّاهما الله إلى الأرض المباركة. ولم يفصّل القرآن مصير الباقين.',
        'Su plan fracasó. Lut creyó en Ibrahim, y ambos partieron a la tierra que Allah había bendecido. El Corán no cuenta cómo acabaron los demás.',
      ),
      '21:70-71',
      '29:26',
    ),
    fate: 'untold',
    fateLabel: t('Ibrahim left them', 'Ibrahim les quitta', 'هاجر عنهم', 'Ibrahim los dejó'),
    islam: f(
      'quran',
      t(
        'The Prophet ﷺ was told to follow the way of Ibrahim, and the Qur’an says those nearest to Ibrahim are the ones who follow him, this Prophet and the believers.',
        'Le Prophète ﷺ reçut l’ordre de suivre la voie d’Ibrahim, et le Coran dit que les plus proches d’Ibrahim sont ceux qui l’ont suivi, ce Prophète et les croyants.',
        'أُمر النبي ﷺ باتباع ملة إبراهيم، وأخبر القرآن أن أولى الناس بإبراهيم من اتبعه وهذا النبي والمؤمنون.',
        'Al Profeta ﷺ se le ordenó seguir el camino de Ibrahim, y el Corán dice que los más cercanos a Ibrahim son quienes lo siguieron, este Profeta y los creyentes.',
      ),
      '16:123',
      '3:67-68',
    ),
    map: { lat: 32.1, lng: 45.1, km: 110 },
  },
  {
    id: 'lut',
    era: 'ibrahim',
    name: t('The people of Lut', 'Le peuple de Lut', 'قوم لوط', 'El pueblo de Lut'),
    prophets: ['lut'],
    place: f(
      'tradition',
      t(
        '“The overturned towns”. The Makkans passed by them morning and night on their journeys. Tradition places them by the Dead Sea.',
        '« Les villes renversées ». Les Mecquois y passaient matin et soir dans leurs voyages. La tradition les place près de la mer Morte.',
        'المؤتفكات، وكان أهل مكة يمرون عليها في أسفارهم مصبحين وبالليل. وتذكر الروايات أنها عند البحر الميت.',
        '«Las ciudades volcadas». Los mequíes pasaban por ellas mañana y noche en sus viajes. La tradición las sitúa junto al mar Muerto.',
      ),
      '53:53',
      '37:137-138',
      'book:qisas',
    ),
    worship: f(
      'quran',
      t(
        'The Qur’an names no idol of theirs. It says that they denied the messengers.',
        'Le Coran ne nomme aucune de leurs idoles. Il dit qu’ils traitèrent les messagers de menteurs.',
        'لم يذكر القرآن لهم صنمًا، وإنما ذكر أنهم كذبوا المرسلين.',
        'El Corán no nombra ningún ídolo suyo. Dice que desmintieron a los mensajeros.',
      ),
      '26:160',
    ),
    deeds: f(
      'quran',
      t(
        'Men approached men instead of women, an indecency no people before them had committed. They cut off the road, and did wrong openly in their gatherings.',
        'Les hommes approchaient les hommes au lieu des femmes, une turpitude qu’aucun peuple avant eux n’avait commise. Ils coupaient la route et faisaient le mal ouvertement dans leurs assemblées.',
        'أتوا الرجال شهوة من دون النساء، وهي فاحشة ما سبقهم بها أحد، وقطعوا السبيل، وأتوا المنكر في ناديهم.',
        'Los hombres se acercaban a los hombres en lugar de a las mujeres, una indecencia que ningún pueblo anterior había cometido. Cortaban el camino y hacían el mal abiertamente en sus reuniones.',
      ),
      '7:80-81',
      '29:28-29',
    ),
    end: f(
      'quran',
      t(
        'At sunrise their towns were turned upside down under a rain of stones. Lut and his family were saved, except his wife.',
        'Au lever du soleil, leurs villes furent renversées sous une pluie de pierres. Lut et sa famille furent sauvés, sauf sa femme.',
        'مع الشروق جُعل عالي قراهم سافلها وأُمطروا حجارة، ونجا لوط وأهله إلا امرأته.',
        'Al salir el sol, sus ciudades fueron volcadas bajo una lluvia de piedras. Lut y su familia se salvaron, salvo su esposa.',
      ),
      '15:73-74',
      '11:81-83',
      '7:83-84',
    ),
    fate: 'destroyed',
    fateLabel: t('Overturned', 'Renversées', 'قُلبت قراهم', 'Volcadas'),
    history: [
      {
        text: t(
          'No ruin is established as their town. A 2021 article said that an explosion in the sky destroyed Tall el-Hammam, in Jordan, and suggested a link with Sodom. The journal retracted it in April 2025.',
          'Aucune ruine n’est établie comme leur ville. Un article de 2021 disait qu’une explosion dans le ciel avait détruit Tall el-Hammam, en Jordanie, et suggérait un lien avec Sodome. La revue l’a rétracté en avril 2025.',
          'لم يثبت أن أثرًا بعينه هو مدينتهم. ونُشر سنة 2021م بحث يقول إن انفجارًا في الجو دمّر تل الحمام في الأردن، وربط ذلك بسدوم، ثم سحبته المجلة في أبريل 2025م.',
          'Ninguna ruina está establecida como su ciudad. Un artículo de 2021 decía que una explosión en el cielo destruyó Tall el-Hammam, en Jordania, y sugería un vínculo con Sodoma. La revista lo retractó en abril de 2025.',
        ),
        source: t('Retraction Watch, 23 April 2025', 'Retraction Watch, 23 avril 2025 (en anglais)', 'موقع تتبع البحوث المسحوبة، 23 أبريل 2025م (بالإنجليزية)', 'Retraction Watch, 23 de abril de 2025 (en inglés)'),
        url: 'https://retractionwatch.com/2025/04/23/sodom-comet-paper-to-be-retracted-two-years-after-editors-note-acknowledging-concerns/',
      },
    ],
    map: { lat: 31.25, lng: 35.47, km: 45 },
  },
  {
    id: 'madyan',
    era: 'ibrahim',
    name: t('Madyan', 'Madyan', 'مدين', 'Madyan'),
    prophets: ['shuayb', 'musa'],
    place: f(
      'tradition',
      t(
        'The north-west of Arabia, by the Gulf of Aqaba. Musa found refuge there when he fled Egypt.',
        'Le nord-ouest de l’Arabie, près du golfe d’Aqaba. Moussa y trouva refuge quand il fuit l’Égypte.',
        'شمال غرب الجزيرة عند خليج العقبة، وإليها لجأ موسى حين خرج من مصر.',
        'El noroeste de Arabia, junto al golfo de Áqaba. Allí se refugió Musa cuando huyó de Egipto.',
      ),
      '28:22-23',
      'book:qisas',
    ),
    worship: f(
      'quran',
      t('What their fathers had worshipped, besides Allah.', 'Ce que leurs pères adoraient en dehors d’Allah.', 'ما كان يعبد آباؤهم من دون الله.', 'Lo que adoraban sus padres, aparte de Allah.'),
      '11:84',
      '11:87',
    ),
    deeds: f(
      'quran',
      t(
        'Traders who lived in comfort, they cheated in measure and weight. They sat on every road to threaten those who believed.',
        'Commerçants vivant dans l’aisance, ils trichaient sur la mesure et le poids. Ils se postaient sur chaque route pour menacer ceux qui croyaient.',
        'كانوا أهل تجارة وسعة عيش، فنقصوا المكيال والميزان، وقعدوا بكل صراط يوعدون من آمن.',
        'Comerciantes que vivían con holgura, hacían trampa en la medida y el peso. Se apostaban en cada camino para amenazar a los que creían.',
      ),
      '11:84-85',
      '7:85-86',
    ),
    end: f(
      'quran',
      t(
        'An earthquake and a blast. They lay lifeless in their homes, as if they had never lived there. Shu‘ayb and the believers were saved.',
        'Un séisme et un cri. Ils gisaient sans vie dans leurs maisons, comme s’ils n’y avaient jamais vécu. Chu‘ayb et les croyants furent sauvés.',
        'أخذتهم الرجفة والصيحة فأصبحوا في ديارهم جاثمين كأن لم يغنوا فيها، ونجا شعيب والذين آمنوا معه.',
        'Un terremoto y un estruendo. Yacían sin vida en sus casas, como si nunca hubieran vivido allí. Shu‘ayb y los creyentes se salvaron.',
      ),
      '7:91-92',
      '11:94-95',
    ),
    fate: 'destroyed',
    fateLabel: t('The earthquake', 'Le séisme', 'الرجفة', 'El terremoto'),
    history: [
      {
        text: t(
          'At the oasis of Qurayyah, in this region, potters made painted ware from the 17th–15th centuries BCE and sent it as far as the southern Levant. It used to be called “Midianite pottery”.',
          'À l’oasis de Qurayyah, dans cette région, des potiers fabriquaient une céramique peinte dès les XVIIᵉ–XVᵉ siècles av. J.-C. et l’envoyaient jusqu’au sud du Levant. On l’appelait « poterie madianite ».',
          'في واحة قُريّة بهذه المنطقة صُنع فخار ملوّن منذ ما بين القرنين السابع عشر والخامس عشر قبل الميلاد، ووصل إلى جنوب الشام، وكان يُسمى «الفخار المديني».',
          'En el oasis de Qurayyah, en esta región, se hacía cerámica pintada desde los siglos XVII–XV a. C., que llegaba hasta el sur del Levante. Se la llamaba «cerámica madianita».',
        ),
        source: t('Biblical Archaeology Society, Dating Qurayyah’s Pottery', 'Biblical Archaeology Society, Dating Qurayyah’s Pottery (en anglais)', 'جمعية آثار الكتاب المقدس، تأريخ فخار قُريّة (بالإنجليزية)', 'Biblical Archaeology Society, Dating Qurayyah’s Pottery (en inglés)'),
        url: 'https://library.biblicalarchaeology.org/sidebar/dating-qurayyahs-pottery/',
      },
    ],
    map: { lat: 28.4, lng: 35.4, km: 95 },
  },
  {
    id: 'aykah',
    era: 'ibrahim',
    name: t('The Companions of the Thicket', 'Les Gens du Fourré', 'أصحاب الأيكة', 'Los Compañeros de la Espesura'),
    prophets: ['shuayb'],
    place: f(
      'disputed',
      t(
        'Scholars differ. Ibn Kathir holds that they are the people of Madyan under another name; others speak of a second people to whom Shu‘ayb was sent. They are not drawn apart on the map.',
        'Les savants divergent. Ibn Kathir tient qu’ils sont le peuple de Madyan sous un autre nom ; d’autres parlent d’un second peuple à qui Chu‘ayb fut envoyé. Ils ne sont pas dessinés à part sur la carte.',
        'اختلف العلماء: فذهب ابن كثير إلى أنهم أهل مدين أنفسهم، وقال غيره إنهم أمة ثانية أُرسل إليها شعيب. ولم نفردهم على الخريطة.',
        'Los sabios difieren. Ibn Kazir sostiene que son el pueblo de Madyan con otro nombre; otros hablan de un segundo pueblo al que fue enviado Shu‘ayb. No se dibujan aparte en el mapa.',
      ),
      '26:176-177',
      '15:78-79',
      'book:ibnkathir',
    ),
    worship: f(
      'tradition',
      t(
        'Al-Aykah means dense trees. Ibn Kathir reports that they worshipped a tree of this name.',
        'Al-Aykah signifie des arbres touffus. Ibn Kathir rapporte qu’ils adoraient un arbre de ce nom.',
        'الأيكة هي الشجر الملتف، وذكر ابن كثير أنها شجرة كانوا يعبدونها.',
        'Al-Aykah significa árboles espesos. Ibn Kazir transmite que adoraban un árbol de ese nombre.',
      ),
      'book:ibnkathir',
    ),
    deeds: f(
      'quran',
      t(
        'Shu‘ayb asked them to give full measure and to weigh with a fair balance. They answered: let pieces of the sky fall on us, if you tell the truth.',
        'Chu‘ayb leur demanda de donner pleine mesure et de peser avec une balance juste. Ils répondirent : fais tomber sur nous des morceaux du ciel, si tu dis vrai.',
        'أمرهم شعيب أن يوفوا الكيل ويزنوا بالقسطاس المستقيم، فقالوا: أسقط علينا كسفًا من السماء إن كنت صادقًا.',
        'Shu‘ayb les pidió dar la medida completa y pesar con balanza justa. Respondieron: haz caer sobre nosotros pedazos del cielo, si dices la verdad.',
      ),
      '26:181-187',
    ),
    end: f(
      'quran',
      t('The punishment came on “the day of the cloud”.', 'Le châtiment vint « le jour de l’ombre ».', 'أخذهم عذاب يوم الظلة.', 'El castigo llegó «el día de la nube».'),
      '26:189',
    ),
    fate: 'destroyed',
    fateLabel: t('The day of the cloud', 'Le jour de l’ombre', 'يوم الظلة', 'El día de la nube'),
  },
  // ---------- Egypt, the Children of Israel and neighbours ----------
  {
    id: 'misr',
    era: 'nile',
    name: t('The people of Pharaoh, in Egypt', 'Le peuple de Pharaon, en Égypte', 'قوم فرعون في مصر', 'El pueblo de Faraón, en Egipto'),
    prophets: ['yusuf', 'musa', 'harun'],
    place: f(
      'quran',
      t('Egypt, which the Qur’an names, with its rivers.', 'L’Égypte, que le Coran nomme, avec ses fleuves.', 'مصر، وقد سمّاها القرآن وذكر أنهارها.', 'Egipto, que el Corán nombra, con sus ríos.'),
      '43:51',
      '12:99',
    ),
    worship: f(
      'quran',
      t(
        'In the days of Yusuf, many lords. In the days of Musa, Pharaoh said “I am your highest lord”.',
        'Au temps de Yusuf, plusieurs seigneurs. Au temps de Moussa, Pharaon dit : « Je suis votre seigneur, le plus haut ».',
        'في عهد يوسف أرباب متفرقون، وفي عهد موسى قال فرعون إنه ربهم الأعلى.',
        'En tiempos de Yusuf, muchos señores. En tiempos de Musa, Faraón dijo: «Yo soy vuestro señor, el más alto».',
      ),
      '12:39-40',
      '79:24',
      '7:127',
    ),
    deeds: f(
      'quran',
      t(
        'Pharaoh divided the people of the land, oppressed the Children of Israel and killed their sons. His court rejected nine clear signs.',
        'Pharaon divisa les gens du pays, opprima les Enfants d’Israël et tua leurs fils. Sa cour rejeta neuf signes clairs.',
        'جعل فرعون أهلها شيعًا، واستضعف بني إسرائيل وذبّح أبناءهم، وكذّب هو وملؤه بتسع آيات بينات.',
        'Faraón dividió a la gente del país, oprimió a los Hijos de Israel y mató a sus hijos. Su corte rechazó nueve signos claros.',
      ),
      '28:4',
      '7:130-133',
      '17:101',
    ),
    end: f(
      'quran',
      t(
        'Pharaoh and his soldiers drowned in the sea. Others in Egypt had believed: the magicians, Pharaoh’s wife, and a man of his family who hid his faith.',
        'Pharaon et ses soldats se noyèrent dans la mer. D’autres en Égypte avaient cru : les magiciens, la femme de Pharaon, et un homme de sa famille qui cachait sa foi.',
        'غرق فرعون وجنوده في البحر. وكان في مصر من آمن: السحرة، وامرأة فرعون، ورجل من آله كان يكتم إيمانه.',
        'Faraón y sus soldados se ahogaron en el mar. Otros en Egipto habían creído: los magos, la esposa de Faraón y un hombre de su familia que ocultaba su fe.',
      ),
      '10:90-92',
      '7:120-122',
      '66:11',
      '40:28',
    ),
    fate: 'mixed',
    fateLabel: t('The army drowned, some believed', 'L’armée noyée, certains crurent', 'غرق الجند، وآمن بعض القوم', 'El ejército ahogado, algunos creyeron'),
    quote: q(
      'misr-kindness',
      'إِنَّكُمْ سَتَفْتَحُونَ مِصْرَ وَهِيَ أَرْضٌ يُسَمَّى فِيهَا الْقِيرَاطُ فَإِذَا فَتَحْتُمُوهَا فَأَحْسِنُوا إِلَى أَهْلِهَا فَإِنَّ لَهُمْ ذِمَّةً وَرَحِمًا',
      t(
        'The Prophet ﷺ said: You will conquer Egypt, a land where the qirat is spoken of. When you conquer it, be good to its people, for they have a covenant and a tie of kinship.',
        'Le Prophète ﷺ a dit : Vous conquerrez l’Égypte, une terre où l’on parle de qirat. Quand vous l’aurez conquise, soyez bons envers ses habitants, car ils ont un pacte et un lien de parenté.',
        'أوصى النبي ﷺ بأهل مصر خيرًا. والرحم المذكورة من جهة هاجر أم إسماعيل، كما ذكر الشرّاح.',
        'El Profeta ﷺ dijo: Conquistaréis Egipto, una tierra donde se habla del qirat. Cuando la conquistéis, sed buenos con su gente, pues tienen un pacto y un lazo de parentesco.',
      ),
      ['muslim:2543'],
    ),
    map: { lat: 29.7, lng: 31.2, km: 170 },
  },
  {
    id: 'bani_israil',
    era: 'nile',
    name: t('The Children of Israel', 'Les Enfants d’Israël', 'بنو إسرائيل', 'Los Hijos de Israel'),
    prophets: ['yaqub', 'yusuf', 'musa', 'harun', 'dawud', 'sulayman', 'zakariya', 'yahya', 'isa'],
    place: f(
      'quran',
      t(
        'The descendants of Ya‘qub, who is Israel. They entered Egypt with Yusuf and left it with Musa, for the Holy Land.',
        'Les descendants de Ya‘qub, qui est Israël. Ils entrèrent en Égypte avec Yusuf et en sortirent avec Moussa, vers la Terre sainte.',
        'ذرية يعقوب، وهو إسرائيل. دخلوا مصر مع يوسف وخرجوا منها مع موسى إلى الأرض المقدسة.',
        'Los descendientes de Ya‘qub, que es Israel. Entraron en Egipto con Yusuf y salieron con Musa, hacia la Tierra Santa.',
      ),
      '12:99-100',
      '5:21',
      '3:93',
    ),
    worship: f(
      'quran',
      t(
        'Allah alone, the faith of Ibrahim, Isma‘il and Ishaq, with the Torah as guidance and light. While Musa was away, some worshipped a calf.',
        'Allah seul, la foi d’Ibrahim, d’Ismaïl et d’Ishaq, avec la Torah pour guide et lumière. En l’absence de Moussa, certains adorèrent un veau.',
        'عبدوا الله وحده على دين إبراهيم وإسماعيل وإسحاق، ومعهم التوراة فيها هدى ونور. وعبد بعضهم العجل حين غاب موسى.',
        'Solo a Allah, la fe de Ibrahim, Isma‘il e Ishaq, con la Torá como guía y luz. Mientras Musa estaba ausente, algunos adoraron un becerro.',
      ),
      '2:133',
      '5:44',
      '7:148',
    ),
    deeds: f(
      'quran',
      t(
        'Saved from Pharaoh when the sea parted, they received a covenant, a Scripture and many prophets. The Qur’an recalls these favours to them, and blames those who broke the covenant.',
        'Sauvés de Pharaon quand la mer s’ouvrit, ils reçurent une alliance, une Écriture et de nombreux prophètes. Le Coran leur rappelle ces bienfaits et blâme ceux qui rompirent l’alliance.',
        'نجّاهم الله من فرعون وفرق بهم البحر، وأخذ ميثاقهم، وآتاهم الكتاب، وبعث فيهم أنبياء كثيرين. ويذكّرهم القرآن بهذه النعم، ويذم من نقض الميثاق.',
        'Salvados de Faraón cuando el mar se abrió, recibieron un pacto, una Escritura y muchos profetas. El Corán les recuerda estos favores y censura a quienes rompieron el pacto.',
      ),
      '2:47-50',
      '5:12-13',
      '5:20',
    ),
    end: f(
      'quran',
      t(
        'The Qur’an does not judge them as one: “they are not all the same”. When ‘Isa came, a group of them believed and a group did not.',
        'Le Coran ne les juge pas d’un bloc : « ils ne sont pas tous pareils ». Quand ‘Issa vint, un groupe d’entre eux crut et un autre non.',
        'لا يحكم القرآن عليهم حكمًا واحدًا، فقد أخبر أنهم ليسوا سواء. ولما جاء عيسى آمنت طائفة منهم وكفرت طائفة.',
        'El Corán no los juzga en bloque: «no son todos iguales». Cuando vino ‘Isa, un grupo de ellos creyó y otro no.',
      ),
      '3:113-114',
      '61:14',
      '7:159',
    ),
    fate: 'mixed',
    fateLabel: t('Their story goes on', 'Leur histoire continue', 'قصتهم مستمرة', 'Su historia continúa'),
    islam: f(
      'hadith',
      t(
        '‘Abdullah ibn Salam, whom the Jews of Madinah called the most learned among them, came to the Prophet ﷺ when he arrived, asked him three questions and embraced Islam.',
        '‘Abdullah ibn Salam, que les juifs de Médine disaient le plus savant d’entre eux, vint au Prophète ﷺ à son arrivée, lui posa trois questions et embrassa l’islam.',
        'عبد الله بن سلام، الذي قال عنه يهود المدينة إنه أعلمهم، أتى النبي ﷺ عند مقدمه فسأله عن ثلاث ثم أسلم.',
        '‘Abdullah ibn Salam, a quien los judíos de Medina llamaban el más sabio de ellos, acudió al Profeta ﷺ a su llegada, le hizo tres preguntas y abrazó el islam.',
      ),
      'bukhari:3329',
    ),
    history: [
      {
        text: t(
          'The oldest known text outside Scripture that names Israel is the stela of the Pharaoh Merneptah, from about 1208 BCE. It writes the name as that of a people.',
          'Le plus ancien texte connu, hors des Écritures, qui nomme Israël est la stèle du pharaon Mérenptah, vers 1208 av. J.-C. Elle écrit ce nom comme celui d’un peuple.',
          'أقدم نص معروف خارج الكتب المقدسة يذكر إسرائيل هو لوح الفرعون مرنبتاح نحو سنة 1208 قبل الميلاد، وكُتب فيه الاسم على أنه اسم قوم.',
          'El texto más antiguo conocido, fuera de las Escrituras, que nombra a Israel es la estela del faraón Merneptah, de hacia 1208 a. C. Escribe el nombre como el de un pueblo.',
        ),
        source: t('Biblical Archaeology Society, The Merneptah Stela', 'Biblical Archaeology Society, The Merneptah Stela (en anglais)', 'جمعية آثار الكتاب المقدس، لوح مرنبتاح (بالإنجليزية)', 'Biblical Archaeology Society, The Merneptah Stela (en inglés)'),
        url: 'https://library.biblicalarchaeology.org/sidebar/the-merneptah-stela-israel-enters-history/',
      },
    ],
    map: { lat: 32.0, lng: 35.2, km: 95 },
  },
  {
    id: 'ilyas',
    era: 'nile',
    name: t('The people of Ilyas', 'Le peuple d’Ilyas', 'قوم إلياس', 'El pueblo de Ilyas'),
    prophets: ['ilyas'],
    place: f(
      'tradition',
      t(
        'The Qur’an names no place. Tradition speaks of Ba‘labakk, in Lebanon.',
        'Le Coran ne nomme aucun lieu. La tradition parle de Ba‘labakk, au Liban.',
        'لم يذكر القرآن موضعهم، وتذكر الروايات أنهم أهل بعلبك في لبنان.',
        'El Corán no nombra ningún lugar. La tradición habla de Ba‘labakk, en el Líbano.',
      ),
      'book:qisas',
    ),
    worship: f(
      'quran',
      t('An idol called Ba‘l.', 'Une idole appelée Ba‘l.', 'صنم اسمه بعل.', 'Un ídolo llamado Ba‘l.'),
      '37:125',
    ),
    deeds: f(
      'quran',
      t(
        'Ilyas asked them how they could call upon Ba‘l and leave the best of creators. They denied him.',
        'Ilyas leur demanda comment ils pouvaient invoquer Ba‘l et délaisser le meilleur des créateurs. Ils le traitèrent de menteur.',
        'قال لهم إلياس: كيف تدعون بعلًا وتتركون أحسن الخالقين؟ فكذبوه.',
        'Ilyas les preguntó cómo podían invocar a Ba‘l y dejar al mejor de los creadores. Lo desmintieron.',
      ),
      '37:123-127',
    ),
    end: f(
      'quran',
      t(
        'They will be brought to account, except the sincere servants of Allah. The Qur’an says no more of their end.',
        'Ils seront amenés à rendre compte, sauf les serviteurs sincères d’Allah. Le Coran n’en dit pas plus sur leur fin.',
        'هم محضرون للعذاب إلا عباد الله المخلصين، ولم يذكر القرآن غير ذلك من نهايتهم.',
        'Serán llevados a rendir cuentas, salvo los siervos sinceros de Allah. El Corán no dice más de su final.',
      ),
      '37:127-128',
    ),
    fate: 'untold',
    fateLabel: t('Their end is not told', 'Leur fin n’est pas racontée', 'لم تُذكر نهايتهم', 'Su final no se cuenta'),
    history: [
      {
        text: t(
          'Baalbek was a Phoenician city where three gods were worshipped. The great temples seen today are Roman.',
          'Baalbek était une ville phénicienne où l’on adorait trois dieux. Les grands temples visibles aujourd’hui sont romains.',
          'كانت بعلبك مدينة فينيقية تُعبد فيها ثلاثة آلهة، أما المعابد الكبيرة الظاهرة اليوم فرومانية.',
          'Baalbek era una ciudad fenicia donde se adoraba a tres dioses. Los grandes templos que se ven hoy son romanos.',
        ),
        source: t('UNESCO, Baalbek', 'UNESCO, Baalbek', 'اليونسكو، بعلبك', 'UNESCO, Baalbek'),
        url: 'https://whc.unesco.org/en/list/294/',
      },
    ],
    map: { lat: 34.0, lng: 36.2, km: 40 },
  },
  {
    id: 'yunus',
    era: 'nile',
    name: t('The people of Yunus', 'Le peuple de Younous', 'قوم يونس', 'El pueblo de Yunus'),
    prophets: ['yunus'],
    place: f(
      'tradition',
      t(
        'Nineveh, by today’s Mosul in Iraq. In the sira the Prophet ﷺ, at Ta’if, calls Nineveh the town of the righteous man Yunus.',
        'Ninive, près de l’actuelle Mossoul en Irak. Dans la sira, le Prophète ﷺ, à Ta’if, appelle Ninive la ville de l’homme pieux Younous.',
        'نينوى قرب الموصل في العراق. وفي السيرة أن النبي ﷺ سمّاها في الطائف قرية الرجل الصالح يونس.',
        'Nínive, junto a la actual Mosul en Irak. En la sira, el Profeta ﷺ, en Ta’if, llama a Nínive la ciudad del hombre justo Yunus.',
      ),
      'book:sira',
    ),
    deeds: f(
      'quran',
      t(
        'A people of a hundred thousand or more. Yunus left them in anger, and was sent to them after the fish had cast him ashore. The Qur’an does not say what they worshipped.',
        'Un peuple de cent mille ou plus. Younous les quitta en colère, et leur fut envoyé après que le poisson l’eut rejeté sur le rivage. Le Coran ne dit pas ce qu’ils adoraient.',
        'كانوا مائة ألف أو يزيدون. ذهب يونس مغاضبًا، ثم أُرسل إليهم بعد أن نُبذ من بطن الحوت. ولم يذكر القرآن ما كانوا يعبدون.',
        'Un pueblo de cien mil o más. Yunus los dejó enojado, y fue enviado a ellos después de que el pez lo arrojara a la orilla. El Corán no dice qué adoraban.',
      ),
      '37:145-147',
      '21:87',
    ),
    end: f(
      'quran',
      t(
        'They believed, and the punishment was lifted from them. The Qur’an says this of no other town.',
        'Ils crurent, et le châtiment fut écarté d’eux. Le Coran ne le dit d’aucune autre cité.',
        'آمنوا فكُشف عنهم العذاب، ولم يذكر القرآن ذلك لقرية غيرهم.',
        'Creyeron, y se les retiró el castigo. El Corán no lo dice de ninguna otra ciudad.',
      ),
      '10:98',
      '37:148',
    ),
    fate: 'believed',
    fateLabel: t('They believed', 'Ils crurent', 'آمنوا', 'Creyeron'),
    history: [
      {
        text: t(
          'Nineveh was the last capital of Assyria and fell in 612 BCE. One of its two mounds is still called Nebi Yunus, “the Prophet Yunus”.',
          'Ninive fut la dernière capitale de l’Assyrie et tomba en 612 av. J.-C. L’une de ses deux collines s’appelle toujours Nebi Yunus, « le Prophète Younous ».',
          'كانت نينوى آخر عواصم آشور وسقطت سنة 612 قبل الميلاد، وما زال أحد تليها يُسمى النبي يونس.',
          'Nínive fue la última capital de Asiria y cayó en 612 a. C. Una de sus dos colinas aún se llama Nebi Yunus, «el Profeta Yunus».',
        ),
        source: t('Livius, Nineveh (Mosul)', 'Livius, Nineveh (Mosul) (en anglais)', 'موقع ليفيوس للتاريخ القديم، نينوى (بالإنجليزية)', 'Livius, Nineveh (Mosul) (en inglés)'),
        url: 'https://www.livius.org/articles/place/nineveh-mosul/',
      },
    ],
    map: { lat: 36.36, lng: 43.15, km: 50 },
  },
  // ---------- Yemen and the south ----------
  {
    id: 'saba',
    era: 'yemen',
    name: t('Saba’ (Sheba)', 'Saba’ (Saba)', 'سبأ', 'Saba’ (Saba)'),
    prophets: ['sulayman'],
    place: f(
      'hadith',
      t(
        'Yemen. Asked whether Saba’ was a land or a woman, the Prophet ﷺ said it was a man who had ten sons: six settled to the south, in Yemen, and four to the north, towards Sham.',
        'Le Yémen. Quand on lui demanda si Saba’ était une terre ou une femme, le Prophète ﷺ répondit que c’était un homme qui eut dix fils : six s’établirent au sud, au Yémen, et quatre au nord, vers le Sham.',
        'اليمن. وسُئل النبي ﷺ عن سبأ: أرض أم امرأة؟ فأخبر أنه رجل وُلد له عشرة، تيامن منهم ستة، أي سكنوا اليمن، وتشاءم أربعة، أي سكنوا الشام.',
        'Yemen. Cuando le preguntaron si Saba’ era una tierra o una mujer, el Profeta ﷺ dijo que era un hombre que tuvo diez hijos: seis se establecieron al sur, en Yemen, y cuatro al norte, hacia Sham.',
      ),
      'tirmidhi:3222',
      '34:15',
    ),
    worship: f(
      'quran',
      t('In the days of their queen, the sun.', 'Au temps de leur reine, le soleil.', 'الشمس، في عهد ملكتهم.', 'En tiempos de su reina, el sol.'),
      '27:22-24',
    ),
    deeds: f(
      'quran',
      t(
        'Two gardens, to the right and to the left, and safe stages on the road north. They turned away and were not thankful.',
        'Deux jardins, à droite et à gauche, et des étapes sûres sur la route du nord. Ils se détournèrent et ne furent pas reconnaissants.',
        'جنتان عن يمين وشمال، وقرى ظاهرة يسيرون فيها آمنين، فأعرضوا ولم يشكروا.',
        'Dos jardines, a derecha e izquierda, y etapas seguras en el camino al norte. Se apartaron y no fueron agradecidos.',
      ),
      '34:15-19',
    ),
    end: f(
      'quran',
      t(
        'Their queen submitted to Allah with Sulayman. The Qur’an also tells that the flood of the dam ruined the gardens of Saba’, and that they were scattered.',
        'Leur reine se soumit à Allah avec Soulayman. Le Coran raconte aussi que la crue du barrage ruina les jardins de Saba’, et qu’ils furent dispersés.',
        'أسلمت ملكتهم مع سليمان لله. وذكر القرآن أيضًا أن سيل العرم أتلف جنتيهم وأنهم مُزّقوا كل ممزق.',
        'Su reina se sometió a Allah con Sulayman. El Corán cuenta también que la inundación de la presa arruinó los jardines de Saba’, y que fueron dispersados.',
      ),
      '27:44',
      '34:16-19',
    ),
    fate: 'mixed',
    fateLabel: t('The queen believed, then they were scattered', 'La reine crut, puis la dispersion', 'أسلمت الملكة ثم تفرقوا', 'La reina creyó, luego la dispersión'),
    quote: q(
      'yemen-faith',
      'أَتَاكُمْ أَهْلُ الْيَمَنِ، هُمْ أَرَقُّ أَفْئِدَةً وَأَلْيَنُ قُلُوبًا، الإِيمَانُ يَمَانٍ وَالْحِكْمَةُ يَمَانِيَةٌ',
      t(
        'Of the people of Yemen who came to him, the Prophet ﷺ said: The people of Yemen have come to you, the most tender of heart. Faith is Yemeni and wisdom is Yemeni.',
        'Des gens du Yémen venus à lui, le Prophète ﷺ dit : Les gens du Yémen sont venus à vous, les plus tendres de cœur. La foi est yéménite et la sagesse est yéménite.',
        'قاله النبي ﷺ لما قدم عليه أهل اليمن.',
        'De la gente de Yemen que vino a él, el Profeta ﷺ dijo: Os ha llegado la gente de Yemen, los más tiernos de corazón. La fe es yemení y la sabiduría es yemení.',
      ),
      ['bukhari:4388', 'muslim:52'],
    ),
    history: [
      {
        text: t(
          'The dam of Ma’rib fed a great oasis for more than a thousand years, until the 6th century CE. The kingdom grew rich on the incense trade.',
          'Le barrage de Ma’rib nourrit une grande oasis pendant plus de mille ans, jusqu’au VIᵉ siècle. Le royaume s’enrichit du commerce de l’encens.',
          'سقى سد مأرب واحة عظيمة أكثر من ألف سنة حتى القرن السادس الميلادي، واغتنت المملكة بتجارة البخور.',
          'La presa de Ma’rib alimentó un gran oasis durante más de mil años, hasta el siglo VI. El reino se enriqueció con el comercio del incienso.',
        ),
        source: t('UNESCO, Landmarks of the Ancient Kingdom of Saba, Marib', 'UNESCO, Hauts lieux de l’ancien royaume de Saba, Marib', 'اليونسكو، معالم مملكة سبأ القديمة في مأرب', 'UNESCO, Monumentos del antiguo reino de Saba, Marib'),
        url: 'https://whc.unesco.org/en/list/1700/',
      },
    ],
    map: { lat: 15.43, lng: 45.35, km: 120 },
  },
  {
    id: 'tubba',
    era: 'yemen',
    name: t('The people of Tubba‘', 'Le peuple de Tubba‘', 'قوم تُبّع', 'El pueblo de Tubba‘'),
    prophets: [],
    place: f(
      'tradition',
      t(
        'Yemen. Tubba‘ was the title of the kings of Himyar, say the commentators.',
        'Le Yémen. Tubba‘ était le titre des rois de Himyar, disent les commentateurs.',
        'اليمن. وتُبّع لقب لملوك حِمير كما قال المفسرون.',
        'Yemen. Tubba‘ era el título de los reyes de Himyar, dicen los comentaristas.',
      ),
      'book:ibnkathir',
    ),
    deeds: f(
      'quran',
      t(
        'A power greater than Quraysh, to whom they are given as a warning. The Qur’an says that they denied the messengers, without naming what they worshipped.',
        'Une puissance plus grande que Quraysh, à qui ils sont donnés en avertissement. Le Coran dit qu’ils traitèrent les messagers de menteurs, sans nommer ce qu’ils adoraient.',
        'كانوا أقوى من قريش، فذُكروا لهم تحذيرًا. وأخبر القرآن أنهم كذبوا الرسل، ولم يذكر ما كانوا يعبدون.',
        'Un poder mayor que Quraysh, para quienes sirven de advertencia. El Corán dice que desmintieron a los mensajeros, sin nombrar lo que adoraban.',
      ),
      '44:37',
      '50:14',
    ),
    end: f('quran', t('Destroyed for their wrongs.', 'Détruits pour leurs méfaits.', 'أُهلكوا بإجرامهم.', 'Destruidos por sus delitos.'), '44:37'),
    fate: 'destroyed',
    fateLabel: t('Destroyed', 'Détruits', 'أُهلكوا', 'Destruidos'),
    note: f(
      'tradition',
      t(
        'Ibn Kathir reports from Ka‘b that Allah blamed his people and not Tubba‘ himself, whom other reports describe as a righteous man.',
        'Ibn Kathir rapporte de Ka‘b qu’Allah a blâmé son peuple et non Tubba‘ lui-même, que d’autres récits décrivent comme un homme vertueux.',
        'نقل ابن كثير عن كعب أن الله ذمّ قومه ولم يذمه، وفي أخبار أخرى أنه كان رجلًا صالحًا.',
        'Ibn Kazir transmite de Ka‘b que Allah censuró a su pueblo y no al propio Tubba‘, a quien otros relatos describen como un hombre justo.',
      ),
      'book:ibnkathir',
    ),
    history: [
      {
        text: t(
          'Between 380 and 384 CE the kings of Himyar stopped invoking the old gods in their inscriptions and named only one, the Lord of the Sky. This new religion was close to Judaism.',
          'Entre 380 et 384, les rois de Himyar cessèrent d’invoquer les anciens dieux dans leurs inscriptions et n’en nommèrent plus qu’un, le Seigneur du Ciel. Cette nouvelle religion était proche du judaïsme.',
          'بين سنتي 380 و384م كفّ ملوك حِمير عن ذكر الآلهة القديمة في نقوشهم، ولم يذكروا إلا إلهًا واحدًا هو رب السماء، وكان هذا الدين الجديد قريبًا من اليهودية.',
          'Entre 380 y 384 los reyes de Himyar dejaron de invocar a los antiguos dioses en sus inscripciones y nombraron solo a uno, el Señor del Cielo. Esta nueva religión era cercana al judaísmo.',
        ),
        source: t('Christian Robin, The Judaism of the Ancient Kingdom of Himyar (2021)', 'Christian Robin, The Judaism of the Ancient Kingdom of Himyar (2021, en anglais)', 'كريستيان روبان، اليهودية في مملكة حِمير القديمة (2021م، بالإنجليزية)', 'Christian Robin, The Judaism of the Ancient Kingdom of Himyar (2021, en inglés)'),
        url: 'https://books.openbookpublishers.com/10.11647/obp.0219/ch7.xhtml',
      },
    ],
    map: { lat: 14.21, lng: 44.4, km: 95 },
  },
  {
    id: 'ukhdud',
    era: 'yemen',
    name: t('The believers of the Trench', 'Les croyants du Fossé', 'مؤمنو الأخدود', 'Los creyentes del Foso'),
    prophets: [],
    place: f(
      'tradition',
      t(
        'Najran, in the south of Arabia, say many commentators. The Qur’an and the hadith name no place.',
        'Najran, au sud de l’Arabie, disent beaucoup de commentateurs. Le Coran et le hadith ne nomment aucun lieu.',
        'نجران في جنوب الجزيرة عند كثير من المفسرين، ولم يُسمَّ الموضع في القرآن ولا في الحديث.',
        'Najrán, en el sur de Arabia, dicen muchos comentaristas. Ni el Corán ni el hadiz nombran un lugar.',
      ),
      'book:ibnkathir',
      'muslim:3005',
    ),
    worship: f(
      'quran',
      t(
        'Allah, the Almighty, the Praised. This was the only thing held against them.',
        'Allah, le Puissant, le Digne de louange. C’était la seule chose qu’on leur reprochait.',
        'الله العزيز الحميد، ولم يُنقم منهم إلا ذلك.',
        'A Allah, el Poderoso, el Digno de alabanza. Era lo único que se les reprochaba.',
      ),
      '85:8',
    ),
    deeds: f(
      'hadith',
      t(
        'A king killed a boy for his faith, and the people said: we believe in the Lord of the boy. The king had trenches dug and filled with fire for whoever would not turn back.',
        'Un roi tua un garçon pour sa foi, et les gens dirent : nous croyons au Seigneur du garçon. Le roi fit creuser des fossés remplis de feu pour quiconque ne reniait pas sa foi.',
        'قتل ملك غلامًا لإيمانه، فقال الناس: آمنا برب الغلام، فأمر بالأخاديد فخُدّت وأُضرمت فيها النيران لمن لم يرجع عن دينه.',
        'Un rey mató a un muchacho por su fe, y la gente dijo: creemos en el Señor del muchacho. El rey mandó cavar fosos llenos de fuego para quien no renegara de su fe.',
      ),
      'muslim:3005',
      '85:4-7',
    ),
    end: f(
      'quran',
      t(
        'They died for their faith. The Qur’an promises gardens to the believers, and the Fire to those who burned them and did not repent.',
        'Ils moururent pour leur foi. Le Coran promet des jardins aux croyants, et le Feu à ceux qui les brûlèrent sans se repentir.',
        'ماتوا على إيمانهم، ووعد القرآن المؤمنين بالجنات، وتوعّد الذين فتنوهم ولم يتوبوا بالحريق.',
        'Murieron por su fe. El Corán promete jardines a los creyentes, y el Fuego a quienes los quemaron y no se arrepintieron.',
      ),
      '85:10-11',
    ),
    fate: 'believed',
    fateLabel: t('Martyrs', 'Martyrs', 'شهداء', 'Mártires'),
    history: [
      {
        text: t(
          'In 523 CE Yusuf, king of Himyar, crushed Najran and killed many of its Christians. Many writers see here the people of the Trench.',
          'En 523, Yusuf, roi de Himyar, écrasa Najran et tua beaucoup de ses chrétiens. Beaucoup d’auteurs y voient les gens du Fossé.',
          'في سنة 523م بطش يوسف ملك حِمير بنجران وقتل كثيرًا من نصاراها، ويرى كثير من الكتّاب أنهم أصحاب الأخدود.',
          'En 523 Yusuf, rey de Himyar, aplastó Najrán y mató a muchos de sus cristianos. Muchos autores ven aquí a la gente del Foso.',
        ),
        source: t('Christian Robin, The Judaism of the Ancient Kingdom of Himyar (2021)', 'Christian Robin, The Judaism of the Ancient Kingdom of Himyar (2021, en anglais)', 'كريستيان روبان، اليهودية في مملكة حِمير القديمة (2021م، بالإنجليزية)', 'Christian Robin, The Judaism of the Ancient Kingdom of Himyar (2021, en inglés)'),
        url: 'https://books.openbookpublishers.com/10.11647/obp.0219/ch7.xhtml',
      },
    ],
    map: { lat: 17.5, lng: 44.15, km: 55 },
  },
  // ---------- in the time of the Prophet ﷺ ----------
  {
    id: 'quraysh',
    era: 'prophet',
    name: t('Quraysh', 'Quraysh', 'قريش', 'Quraysh'),
    prophets: ['ismail', 'muhammad'],
    place: f(
      'hadith',
      t(
        'Makkah, around the Ka‘bah. They descend from Kinanah, of the children of Isma‘il, and the Prophet ﷺ was one of them.',
        'La Mecque, autour de la Ka‘ba. Ils descendent de Kinana, des enfants d’Ismaïl, et le Prophète ﷺ était l’un d’eux.',
        'مكة حول الكعبة. وهم من كنانة من ولد إسماعيل، ومنهم النبي ﷺ.',
        'La Meca, alrededor de la Ka‘ba. Descienden de Kinana, de los hijos de Isma‘il, y el Profeta ﷺ era uno de ellos.',
      ),
      'muslim:2276',
      '14:37',
    ),
    worship: f(
      'quran',
      t(
        'They knew that Allah had created them, and worshipped idols to come nearer to Him: al-Lat, al-‘Uzza, Manat. Three hundred and sixty stood around the Ka‘bah.',
        'Ils savaient qu’Allah les avait créés, et adoraient des idoles pour s’approcher de Lui : al-Lat, al-‘Uzza, Manat. Il y en avait trois cent soixante autour de la Ka‘ba.',
        'كانوا يقرّون بأن الله خلقهم، ويعبدون الأصنام لتقرّبهم إليه: اللات والعزى ومناة. وكان حول الكعبة ثلاثمائة وستون نصبًا.',
        'Sabían que Allah los había creado, y adoraban ídolos para acercarse a Él: al-Lat, al-‘Uzza, Manat. Había trescientos sesenta alrededor de la Ka‘ba.',
      ),
      '43:87',
      '39:3',
      '53:19-20',
      'bukhari:4287',
    ),
    deeds: f(
      'quran',
      t(
        'Traders, with one caravan in winter and one in summer, fed and kept safe by the Lord of the House. Most of them fought their own Prophet ﷺ for years.',
        'Commerçants, avec une caravane en hiver et une en été, nourris et protégés par le Seigneur de la Maison. La plupart combattirent leur propre Prophète ﷺ pendant des années.',
        'كانوا تجارًا لهم رحلة الشتاء والصيف، أطعمهم رب البيت وآمنهم. وقاتل أكثرهم النبي ﷺ سنين وهو منهم.',
        'Comerciantes, con una caravana en invierno y otra en verano, alimentados y protegidos por el Señor de la Casa. La mayoría combatió durante años a su propio Profeta ﷺ.',
      ),
      '106:1-4',
      'book:sira',
    ),
    end: f(
      'hadith',
      t(
        'In the 8th year of the Hijrah, Makkah was conquered. The idols fell and Quraysh entered Islam.',
        'En l’an 8 de l’Hégire, La Mecque fut conquise. Les idoles tombèrent et Quraysh entra dans l’islam.',
        'فُتحت مكة سنة ثمانٍ من الهجرة، فسقطت الأصنام ودخلت قريش في الإسلام.',
        'En el año 8 de la Hégira, La Meca fue conquistada. Los ídolos cayeron y Quraysh entró en el islam.',
      ),
      'bukhari:4287',
      '110:1-3',
      'book:sira',
    ),
    fate: 'believed',
    fateLabel: t('Entered Islam', 'Entrés dans l’islam', 'دخلوا في الإسلام', 'Entraron en el islam'),
    map: { lat: 21.42, lng: 39.83, km: 45 },
  },
  {
    id: 'ansar',
    era: 'prophet',
    name: t('The Ansar (Aws and Khazraj)', 'Les Ansar (Aws et Khazraj)', 'الأنصار (الأوس والخزرج)', 'Los Ansar (Aws y Jazrach)'),
    prophets: ['muhammad'],
    place: f(
      'quran',
      t('Yathrib, which became al-Madinah.', 'Yathrib, devenue Médine.', 'يثرب، التي صارت المدينة المنورة.', 'Yazrib, que pasó a ser Medina.'),
      '33:13',
      '9:100',
    ),
    worship: f(
      'hadith',
      t(
        'Before Islam many of them honoured Manat, an idol between Makkah and Madinah.',
        'Avant l’islam, beaucoup d’entre eux honoraient Manat, une idole entre La Mecque et Médine.',
        'كان كثير منهم قبل الإسلام يُهلّون لمناة، وهو صنم بين مكة والمدينة.',
        'Antes del islam, muchos de ellos honraban a Manat, un ídolo entre La Meca y Medina.',
      ),
      'bukhari:4861',
    ),
    deeds: f(
      'quran',
      t(
        'Enemies whose hearts Allah joined. They loved those who emigrated to them, and put them before themselves even when they were in need.',
        'Des ennemis dont Allah unit les cœurs. Ils aimèrent ceux qui émigrèrent chez eux, et les firent passer avant eux-mêmes, même dans le besoin.',
        'كانوا أعداء فألّف الله بين قلوبهم. وأحبّوا من هاجر إليهم، وآثروهم على أنفسهم ولو كان بهم خصاصة.',
        'Enemigos cuyos corazones Allah unió. Amaron a quienes emigraron a ellos, y los antepusieron a sí mismos incluso en la necesidad.',
      ),
      '3:103',
      '59:9',
    ),
    end: f(
      'quran',
      t(
        'They entered Islam before the Hijrah and gave the Prophet ﷺ a home. Allah Himself named them Ansar, the helpers.',
        'Ils entrèrent dans l’islam avant l’Hégire et donnèrent un foyer au Prophète ﷺ. Allah Lui-même les nomma Ansar, les auxiliaires.',
        'دخلوا في الإسلام قبل الهجرة وآووا النبي ﷺ، والله هو الذي سمّاهم الأنصار.',
        'Entraron en el islam antes de la Hégira y dieron un hogar al Profeta ﷺ. Allah mismo los llamó Ansar, los auxiliares.',
      ),
      '59:9',
      '9:100',
      'bukhari:3776',
    ),
    fate: 'believed',
    fateLabel: t('Entered Islam', 'Entrés dans l’islam', 'دخلوا في الإسلام', 'Entraron en el islam'),
    map: { lat: 24.47, lng: 39.61, km: 45 },
  },
  {
    id: 'rum',
    era: 'prophet',
    name: t('The Rum (Byzantines)', 'Les Rum (Byzantins)', 'الروم', 'Los Rum (bizantinos)'),
    prophets: ['muhammad'],
    place: f(
      'tradition',
      t(
        'The Roman empire of the East, ruled from Constantinople. It was beaten in “the nearest land”, which the commentators read as Sham.',
        'L’empire romain d’Orient, gouverné depuis Constantinople. Il fut vaincu sur « la terre la plus proche », que les commentateurs identifient au Sham.',
        'دولة الروم الشرقية وعاصمتها القسطنطينية. وغُلبت في أدنى الأرض، وهي الشام عند المفسرين.',
        'El imperio romano de Oriente, gobernado desde Constantinopla. Fue vencido en «la tierra más cercana», que los comentaristas entienden como Sham.',
      ),
      '30:2-3',
      'book:ibnkathir',
    ),
    worship: f(
      'hadith',
      t(
        'They were Christians. The Prophet ﷺ wrote to their emperor as to People of the Book.',
        'Ils étaient chrétiens. Le Prophète ﷺ écrivit à leur empereur comme aux Gens du Livre.',
        'كانوا نصارى، وكتب النبي ﷺ إلى ملكهم يخاطبهم بأهل الكتاب.',
        'Eran cristianos. El Profeta ﷺ escribió a su emperador como a Gente del Libro.',
      ),
      'bukhari:7',
    ),
    deeds: f(
      'quran',
      t(
        'When they had been beaten, the Qur’an announced that they would win within three to nine years.',
        'Alors qu’ils venaient d’être vaincus, le Coran annonça qu’ils vaincraient dans un délai de trois à neuf ans.',
        'أخبر القرآن بعد هزيمتهم أنهم سيغلبون في بضع سنين.',
        'Cuando acababan de ser vencidos, el Corán anunció que vencerían en un plazo de tres a nueve años.',
      ),
      '30:2-5',
    ),
    end: f(
      'hadith',
      t(
        'Heraclius received the Prophet’s ﷺ letter, questioned Abu Sufyan and recognised the signs of a prophet. When his nobles rushed to the doors at the idea of following him, he let the matter go.',
        'Héraclius reçut la lettre du Prophète ﷺ, interrogea Abu Sufyan et reconnut les signes d’un prophète. Quand ses nobles se ruèrent vers les portes à l’idée de le suivre, il abandonna l’affaire.',
        'وصل كتاب النبي ﷺ إلى هرقل، فسأل أبا سفيان وعرف علامات النبوة. فلما عرض على عظماء الروم اتباعه نفروا إلى الأبواب، فترك الأمر.',
        'Heraclio recibió la carta del Profeta ﷺ, interrogó a Abu Sufyan y reconoció los signos de un profeta. Cuando sus nobles corrieron a las puertas ante la idea de seguirlo, dejó el asunto.',
      ),
      'bukhari:7',
    ),
    fate: 'mixed',
    fateLabel: t('Invited to Islam', 'Invités à l’islam', 'دُعوا إلى الإسلام', 'Invitados al islam'),
    history: [
      {
        text: t(
          'The Persians took Jerusalem in 614. Heraclius beat them near Nineveh in December 627, and peace followed in 628.',
          'Les Perses prirent Jérusalem en 614. Héraclius les battit près de Ninive en décembre 627, et la paix suivit en 628.',
          'أخذ الفرس بيت المقدس سنة 614م، ثم هزمهم هرقل قرب نينوى في ديسمبر 627م، وتلا ذلك الصلح سنة 628م.',
          'Los persas tomaron Jerusalén en 614. Heraclio los venció cerca de Nínive en diciembre de 627, y la paz llegó en 628.',
        ),
        source: t('Encyclopaedia Iranica, Khosrow II', 'Encyclopaedia Iranica, Khosrow II (en anglais)', 'الموسوعة الإيرانية، كسرى الثاني (بالإنجليزية)', 'Encyclopaedia Iranica, Khosrow II (en inglés)'),
        url: 'https://www.iranicaonline.org/articles/khosrow-ii/',
      },
    ],
    map: { lat: 39.0, lng: 32.5, km: 430 },
  },
  // ---------- named, place unknown ----------
  {
    id: 'rass',
    era: 'unplaced',
    name: t('The Companions of the Rass', 'Les Gens du Rass', 'أصحاب الرس', 'Los Compañeros del Rass'),
    prophets: [],
    place: f(
      'disputed',
      t(
        'Unknown. Rass means a well. The commentators give several places, and none is certain.',
        'Inconnu. Rass signifie un puits. Les commentateurs donnent plusieurs lieux, et aucun n’est certain.',
        'غير معلوم. والرسّ هو البئر، وذكر المفسرون مواضع متعددة لا يُجزم بشيء منها.',
        'Desconocido. Rass significa un pozo. Los comentaristas dan varios lugares, y ninguno es seguro.',
      ),
      '25:38',
      'book:ibnkathir',
    ),
    deeds: f(
      'quran',
      t(
        'They denied the messengers. The Qur’an names them twice and tells no more.',
        'Ils traitèrent les messagers de menteurs. Le Coran les nomme deux fois et n’en dit pas plus.',
        'كذبوا الرسل. ذكرهم القرآن مرتين ولم يفصّل خبرهم.',
        'Desmintieron a los mensajeros. El Corán los nombra dos veces y no cuenta más.',
      ),
      '50:12-14',
      '25:38',
    ),
    end: f('quran', t('Destroyed.', 'Détruits.', 'أُهلكوا.', 'Destruidos.'), '25:38-39'),
    fate: 'destroyed',
    fateLabel: t('Destroyed', 'Détruits', 'أُهلكوا', 'Destruidos'),
  },
  {
    id: 'qarya',
    era: 'unplaced',
    name: t('The people of the town (Ya-Sin)', 'Les gens de la cité (Ya-Sin)', 'أصحاب القرية (يس)', 'La gente de la ciudad (Ya-Sin)'),
    prophets: [],
    place: f(
      'disputed',
      t(
        'The Qur’an does not name the town. Many commentators said Antioch; Ibn Kathir found this unlikely.',
        'Le Coran ne nomme pas la cité. Beaucoup de commentateurs ont dit Antioche ; Ibn Kathir l’a jugé peu probable.',
        'لم يسمِّ القرآن القرية، وقال كثير من المفسرين إنها أنطاكية، واستبعد ذلك ابن كثير.',
        'El Corán no nombra la ciudad. Muchos comentaristas dijeron Antioquía; Ibn Kazir lo consideró improbable.',
      ),
      '36:13',
      'book:ibnkathir',
    ),
    worship: f(
      'quran',
      t('Other gods, besides the Most Merciful.', 'D’autres dieux, en dehors du Tout Miséricordieux.', 'آلهة من دون الرحمن.', 'Otros dioses, aparte del Misericordioso.'),
      '36:23',
    ),
    deeds: f(
      'quran',
      t(
        'Three messengers came to them, and they threatened to stone them. A man came running from the far end of the town to defend them.',
        'Trois messagers vinrent à eux, et ils menacèrent de les lapider. Un homme accourut du bout de la cité pour les défendre.',
        'جاءهم ثلاثة مرسلين فهددوهم بالرجم، وجاء رجل من أقصى المدينة يسعى لنصرتهم.',
        'Tres mensajeros vinieron a ellos, y amenazaron con lapidarlos. Un hombre llegó corriendo desde el extremo de la ciudad para defenderlos.',
      ),
      '36:13-21',
    ),
    end: f(
      'quran',
      t(
        'A single blast. The man who believed entered Paradise, wishing his people knew.',
        'Un seul cri. L’homme qui avait cru entra au Paradis, en souhaitant que son peuple le sache.',
        'صيحة واحدة فإذا هم خامدون. ودخل الرجل المؤمن الجنة وهو يتمنى لو يعلم قومه.',
        'Un solo estruendo. El hombre que creyó entró en el Paraíso, deseando que su pueblo lo supiera.',
      ),
      '36:26-29',
    ),
    fate: 'destroyed',
    fateLabel: t('One blast', 'Un seul cri', 'صيحة واحدة', 'Un solo estruendo'),
  },
  {
    id: 'yajuj',
    era: 'unplaced',
    name: t('Ya’juj and Ma’juj', 'Ya’juj et Ma’juj', 'يأجوج ومأجوج', 'Ya’yuy y Ma’yuy'),
    prophets: [],
    place: f(
      'quran',
      t(
        'Behind the barrier of iron and copper that Dhul-Qarnayn built between two mountains. Its place is not given.',
        'Derrière la barrière de fer et de cuivre que Dhul-Qarnayn bâtit entre deux montagnes. Son lieu n’est pas donné.',
        'وراء الردم الذي بناه ذو القرنين بين الجبلين من حديد ونحاس، ولم يُذكر موضعه.',
        'Tras la barrera de hierro y cobre que Dhul-Qarnayn construyó entre dos montañas. Su lugar no se indica.',
      ),
      '18:93-97',
    ),
    deeds: f(
      'quran',
      t('They spread corruption in the land.', 'Ils semaient la corruption sur la terre.', 'كانوا مفسدين في الأرض.', 'Sembraban la corrupción en la tierra.'),
      '18:94',
    ),
    end: f(
      'quran',
      t(
        'Their coming out is one of the signs of the Hour.',
        'Leur sortie est l’un des signes de l’Heure.',
        'خروجهم من أشراط الساعة.',
        'Su salida es uno de los signos de la Hora.',
      ),
      '21:96-97',
      '18:98',
      'muslim:2937',
    ),
    fate: 'untold',
    fateLabel: t('Still to come', 'Encore à venir', 'لم يقع بعد', 'Aún por venir'),
    note: f(
      'disputed',
      t(
        'Writers of each century have pointed at a living people. Neither the Qur’an nor an authentic hadith does so.',
        'Les auteurs de chaque siècle ont désigné un peuple vivant. Ni le Coran ni un hadith authentique ne le font.',
        'في كل قرن زعم كتّاب أنهم قوم بعينهم من أهل زمانهم، ولم يعيّنهم القرآن ولا حديث صحيح.',
        'Autores de cada siglo han señalado a un pueblo vivo. Ni el Corán ni un hadiz auténtico lo hacen.',
      ),
      '18:94',
    ),
  },
]

export const nationById = new Map(NATIONS.map((n) => [n.id, n]))

/** The peoples a prophet was sent to, in page order. */
export const nationsOf = (prophetId: string): Nation[] => NATIONS.filter((n) => n.prophets.includes(prophetId))

/** What the Qur'an says about peoples in general. The verses are read live from the Mushaf. */
export const NATION_PRINCIPLES: { id: string; title: L4; text: L4; r: Ref[] }[] = [
  {
    id: 'signs',
    title: t('Languages and colours are signs', 'Les langues et les couleurs sont des signes', 'الألسنة والألوان آيات', 'Las lenguas y los colores son signos'),
    text: t(
      'The Qur’an counts the variety of languages and colours among the signs of Allah, next to the creation of the heavens and the earth.',
      'Le Coran compte la diversité des langues et des couleurs parmi les signes d’Allah, à côté de la création des cieux et de la terre.',
      'عدّ القرآن اختلاف الألسنة والألوان من آيات الله، مع خلق السماوات والأرض.',
      'El Corán cuenta la variedad de lenguas y colores entre los signos de Allah, junto a la creación de los cielos y la tierra.',
    ),
    r: ['30:22'],
  },
  {
    id: 'warner',
    title: t('Every nation had a warner', 'Chaque peuple eut un avertisseur', 'لكل أمة نذير', 'Cada pueblo tuvo quien le advirtiera'),
    text: t(
      'A messenger came to every nation with the same call: worship Allah alone. No people was forgotten.',
      'Un messager vint à chaque peuple avec le même appel : adorer Allah seul. Aucun peuple ne fut oublié.',
      'بُعث في كل أمة رسول بدعوة واحدة: أن اعبدوا الله وحده، ولم تُترك أمة بلا نذير.',
      'A cada nación llegó un mensajero con la misma llamada: adorar solo a Allah. Ningún pueblo fue olvidado.',
    ),
    r: ['16:36', '35:24', '10:47'],
  },
  {
    id: 'untold',
    title: t('Many are known to Allah alone', 'Beaucoup ne sont connus que d’Allah', 'أمم لا يعلمها إلا الله', 'A muchos solo los conoce Allah'),
    text: t(
      'After Nuh, ‘Ad and Thamud came peoples whom none knows but Allah, and messengers whose story was not told. So this page is not a list of every people that ever lived.',
      'Après Nuh, ‘Ad et Thamud vinrent des peuples que nul ne connaît sauf Allah, et des messagers dont l’histoire n’a pas été racontée. Cette page n’est donc pas la liste de tous les peuples qui ont existé.',
      'بعد قوم نوح وعاد وثمود أمم لا يعلمها إلا الله، ورسل لم تُقصّ علينا أخبارهم. فليست هذه الصفحة إحصاءً لكل أمة عاشت.',
      'Después de Nuh, ‘Ad y Zamud hubo pueblos que nadie conoce salvo Allah, y mensajeros cuya historia no se contó. Por eso esta página no es una lista de todos los pueblos que han existido.',
    ),
    r: ['14:9', '40:78'],
  },
]

/** The Prophet ﷺ on pride of birth. Checked word for word by `npm run verify:duas`. */
export const ORIGIN_QUOTES: Supplication[] = [
  q(
    'dust',
    'أَنْتُمْ بَنُو آدَمَ وَآدَمُ مِنْ تُرَابٍ',
    t(
      'The Prophet ﷺ said that Allah has taken away the pride of the age of ignorance and its boasting about ancestors: You are the children of Adam, and Adam is from dust.',
      'Le Prophète ﷺ a dit qu’Allah a ôté l’orgueil du temps de l’ignorance et sa vanité des ancêtres : Vous êtes les enfants d’Adam, et Adam est de poussière.',
      'أخبر النبي ﷺ أن الله أذهب كبر الجاهلية وفخرها بالآباء، فالناس مؤمن تقي أو فاجر شقي.',
      'El Profeta ﷺ dijo que Allah quitó el orgullo de la época de la ignorancia y su jactancia de los antepasados: Sois hijos de Adán, y Adán es de polvo.',
    ),
    ['abudawud:5116'],
    { grade: HASAN_ALBANI },
  ),
  q(
    'hearts',
    'إِنَّ اللَّهَ لاَ يَنْظُرُ إِلَى صُوَرِكُمْ وَأَمْوَالِكُمْ وَلَكِنْ يَنْظُرُ إِلَى قُلُوبِكُمْ وَأَعْمَالِكُمْ',
    t(
      'The Prophet ﷺ said: Allah does not look at your appearance or your wealth. He looks at your hearts and your deeds.',
      'Le Prophète ﷺ a dit : Allah ne regarde ni votre apparence ni vos biens. Il regarde vos cœurs et vos actes.',
      'ميزان الناس عند الله القلوب والأعمال، لا الصور والأموال.',
      'El Profeta ﷺ dijo: Allah no mira vuestra apariencia ni vuestros bienes. Mira vuestros corazones y vuestras obras.',
    ),
    ['muslim:2564'],
  ),
]

/** Why the page does not sort peoples by the three sons of Nuh. */
export const SONS_OF_NUH: { title: L4; facts: (Fact & { t: L4 })[] } = {
  title: t('And Sam, Ham and Yafith?', 'Et Sam, Ham et Yafith ?', 'وماذا عن سام وحام ويافث؟', '¿Y Sam, Ham y Yafiz?'),
  facts: [
    f(
      'quran',
      t(
        'The Qur’an says that the descendants of Nuh are those who remained. It does not name these three sons, nor give a people to each.',
        'Le Coran dit que les descendants de Nuh sont ceux qui restèrent. Il ne nomme pas ces trois fils et n’attribue pas un peuple à chacun.',
        'أخبر القرآن أن ذرية نوح هم الباقون، ولم يسمِّ هؤلاء الأبناء الثلاثة ولم ينسب إلى كل واحد منهم أمة.',
        'El Corán dice que los descendientes de Nuh son los que quedaron. No nombra a estos tres hijos ni da un pueblo a cada uno.',
      ),
      '37:77',
    ),
    f(
      'disputed',
      t(
        'A report in al-Tirmidhi calls them fathers of the Arabs, the Abyssinians and the Rum. Al-Tirmidhi called it hasan; Ahmad Shakir and al-Albani graded it weak.',
        'Un récit chez at-Tirmidhi en fait les pères des Arabes, des Abyssins et des Rum. At-Tirmidhi l’a dit hasan ; Ahmad Shakir et al-Albani l’ont jugé faible.',
        'في جامع الترمذي أنهم آباء العرب والحبش والروم. حسّنه الترمذي، وضعّفه أحمد شاكر والألباني.',
        'Un relato en at-Tirmidhi los llama padres de los árabes, los abisinios y los Rum. At-Tirmidhi lo calificó de hasan; Ahmad Shakir y al-Albani, de débil.',
      ),
      'tirmidhi:3931',
    ),
    f(
      'tradition',
      t(
        'Later tales made dark skin a curse on Ham and his children. No verse and no authentic hadith says this. Ibn Khaldun rejected it in his Muqaddimah and explained skin colour by climate.',
        'Des récits tardifs firent de la peau noire une malédiction sur Ham et ses enfants. Aucun verset ni hadith authentique ne le dit. Ibn Khaldun l’a rejeté dans sa Muqaddima et a expliqué la couleur par le climat.',
        'وزعمت حكايات متأخرة أن سواد اللون من دعوة على حام وذريته، ولم يرد ذلك في آية ولا حديث صحيح. وردّه ابن خلدون في مقدمته، وعلّل اللون بالهواء والإقليم.',
        'Relatos tardíos hicieron de la piel oscura una maldición sobre Ham y sus hijos. Ningún versículo ni hadiz auténtico lo dice. Ibn Jaldún lo rechazó en su Muqaddima y explicó el color por el clima.',
      ),
      'book:khaldun',
    ),
  ],
}

/** For `npm run verify:duas`: Arabic quotes, and every reference on the page. */
export const NATION_QUOTES = [
  ...ORIGIN_QUOTES.map((d) => ({ where: `nations/origin/${d.id}`, ...d })),
  ...NATIONS.flatMap((n) => (n.quote ? [{ where: `nations/${n.id}/${n.quote.id}`, ...n.quote }] : [])),
]
export const NATION_REFS: { where: string; r: Ref[] }[] = [
  ...NATION_PRINCIPLES.map((p) => ({ where: `nations/principle/${p.id}`, r: p.r })),
  ...SONS_OF_NUH.facts.map((x, i) => ({ where: `nations/sons/${i}`, r: x.r ?? [] })),
  ...NATIONS.flatMap((n) =>
    (['place', 'worship', 'deeds', 'end', 'islam', 'note'] as const).flatMap((k) => (n[k] ? [{ where: `nations/${n.id}/${k}`, r: n[k].r ?? [] }] : [])),
  ),
]
