// Why the twelve months have their names, and why four of them are called sacred (al-ashhur al-hurum).
// The sentences of the classical books are copied from the page they name, and the hadith from the hadith they cite:
// `npm run verify:duas` checks both. Qur'an verses are cited, never typed.
import type { L4, Ref } from './types'
import type { Supplication } from './duas'
import type { BookQuote, QwPoint } from './quranWriting'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })

/** Tafsir Ibn Kathir (Dar Taybah), on 9:36. */
const IK = 8473
const ik = (id: string, page: number, p: string, ar: string, meaning: L4): BookQuote => ({ id, ar, meaning, book: 'ibnkathir', at: [IK, page], p })
const Q = (id: string, ar: string, r: Ref, meaning: L4): Supplication => ({ id, ar, r: [r], l: 'hadith', meaning })

/* ------------------------------------------------------------------ the names */

export const NAMES_POINT: QwPoint = {
  id: 'names',
  title: t('Named after what they saw and did', 'Nommés d’après ce qu’on voyait et faisait', 'أسماء من أحوالهم وأزمنتهم', 'Nombres de lo que veían y hacían'),
  text: t(
    'The Arabs named the months after what marked each one when the names were given: the heat, the cold, the raids, the camels, the Hajj. But the lunar year moves through the seasons, so a name no longer tells the weather: Ramadan, “the heat”, also falls in winter.',
    'Les Arabes ont nommé les mois d’après ce qui marquait chacun quand les noms furent donnés : la chaleur, le froid, les raids, les chameaux, le Hajj. Mais l’année lunaire traverse les saisons, et le nom ne dit plus le temps qu’il fait : Ramadan, « la chaleur », tombe aussi en hiver.',
    'سمّى العرب الشهور بما كان يميّز كل شهر حين سُمّي: الحر، والبرد، والغارات، والإبل، والحج. لكن السنة القمرية تدور في الفصول، فلم يعد الاسم يدل على الفصل: فرمضان، وهو من الحر، يقع في الشتاء أيضًا.',
    'Los árabes llamaron a los meses por lo que distinguía a cada uno cuando se dieron los nombres: el calor, el frío, las incursiones, los camellos, el Hayy. Pero el año lunar recorre las estaciones, y el nombre ya no dice el tiempo que hace: Ramadán, «el calor», cae también en invierno.',
  ),
  l: 'tradition',
  r: [],
  books: [
    {
      id: 'seasons',
      ar: 'سموا الشهور بالأزمنة التي وقعت فيها فوافق هذا الشهر أيام رمض الحر',
      meaning: t(
        'They named the months after the times in which they fell, and this month (Ramadan) coincided with the days of burning heat.',
        'Ils nommèrent les mois d’après les temps où ils tombaient, et ce mois (Ramadan) coïncida avec les jours de chaleur brûlante.',
        'قاله النسفي في تفسير الآية 185 من سورة البقرة. ورمض الحر: شدته.',
        'Llamaron a los meses por los tiempos en que caían, y este mes (Ramadán) coincidió con los días de calor abrasador.',
      ),
      book: 'nasafi',
      at: [1394, 314],
      p: '1/159',
    },
  ],
}

/** For each month, the sentence that explains its name: as-Sakhawi, quoted by Ibn Kathir. */
export const MONTH_WHY: Record<number, BookQuote> = {
  1: ik(
    'm1',
    1945,
    '4/146',
    'المحرم سمي بذلك لكونه شهرا محرما، وعندي أنه سمي بذلك تأكيدا لتحريمه؛ لأن العرب كانت تتقلب به، فتحله عاما وتحرمه عاما',
    t(
      'Al-Muharram was so called because it is a sacred month. In my view (Ibn Kathir), the name stresses its sanctity, because the Arabs kept changing it: ordinary one year, sacred the next.',
      'Al-Mouharram fut ainsi nommé car c’est un mois sacré. À mon avis (Ibn Kathir), le nom insiste sur sa sacralité, car les Arabes en changeaient sans cesse : ordinaire une année, sacré la suivante.',
      'القول الأول للسخاوي، و«عندي» كلام ابن كثير. وتتقلب به: تغيّر حكمه من عام إلى عام.',
      'Al-Muharram se llamó así por ser un mes sagrado. A mi juicio (Ibn Kazir), el nombre recalca su sacralidad, porque los árabes lo cambiaban sin cesar: ordinario un año, sagrado al siguiente.',
    ),
  ),
  2: ik(
    'm2',
    1945,
    '4/146',
    'صفر: سمي بذلك لخلو بيوتهم منه، حين يخرجون للقتال والأسفار',
    t(
      'Safar: so called because their houses stood empty when they went out to fight and to travel.',
      'Safar : ainsi nommé car leurs maisons restaient vides quand ils partaient combattre et voyager.',
      'يقال: صَفِر المكان، إذا خلا.',
      'Safar: así llamado porque sus casas quedaban vacías cuando salían a combatir y a viajar.',
    ),
  ),
  3: ik(
    'm3',
    1945,
    '4/146',
    'شهر ربيع أول: سمي بذلك لارتباعهم فيه. والارتباع الإقامة في عمارة الربع',
    t(
      'The first Rabi‘: so called because they settled in it. Irtiba‘ is to stay in the camp where one lives.',
      'Le premier Rabi‘ : ainsi nommé car ils s’y fixaient. L’irtiba‘, c’est demeurer dans le campement où l’on vit.',
      'الرَّبع: الدار والمنزل. وارتبعوا: أقاموا فيه.',
      'El primer Rabi‘: así llamado porque en él se asentaban. Irtiba‘ es permanecer en el campamento donde se vive.',
    ),
  ),
  4: ik('m4', 1945, '4/146', 'ربيع الآخر: كالأول', t('The other Rabi‘: like the first.', 'L’autre Rabi‘ : comme le premier.', 'أي سُمّي للسبب نفسه.', 'El otro Rabi‘: como el primero.')),
  5: ik(
    'm5',
    1945,
    '4/146',
    'جمادى: سمي بذلك لجمود الماء فيه',
    t('Jumada: so called because water froze in it.', 'Joumada : ainsi nommé car l’eau y gelait.', 'جمود الماء: صيرورته جليدًا.', 'Yumada: así llamado porque en él se helaba el agua.'),
  ),
  6: ik(
    'm6',
    1946,
    '4/147',
    'كانت شهورهم منوطة بالأهلة، ولا بد من دورانها، فلعلهم سموه بذلك، أول ما سمي عند جمود الماء في البرد',
    t(
      'Their months depended on the crescents, so they had to move round. Perhaps they gave it this name when it was first named, as water froze in the cold.',
      'Leurs mois dépendaient des croissants, ils devaient donc tourner. Peut-être l’ont-ils nommé ainsi la première fois, quand l’eau gelait dans le froid.',
      'تنبيه ابن كثير على أن الاسم من الزمن الذي سُمّي فيه الشهر أول مرة. ومنوطة: معلّقة.',
      'Sus meses dependían de las lunas nuevas, así que tenían que girar. Quizá le dieron ese nombre la primera vez, cuando el agua se helaba con el frío.',
    ),
  ),
  7: ik('m7', 1946, '4/147', 'رجب: من الترجيب، وهو التعظيم', t('Rajab: from tarjib, which means to honour.', 'Rajab : de tarjib, qui veut dire honorer.', 'أي كانوا يعظّمونه.', 'Rayab: de taryib, que significa honrar.')),
  8: ik(
    'm8',
    1946,
    '4/147',
    'شعبان: من تشعب القبائل وتفرقها للغارة',
    t('Sha‘ban: from the tribes branching out and scattering to raid.', 'Cha‘ban : du fait que les tribus se ramifiaient et se dispersaient pour les raids.', 'الغارة: الهجوم على العدو.', 'Sha‘ban: de que las tribus se ramificaban y se dispersaban para las incursiones.'),
  ),
  9: ik('m9', 1946, '4/147', 'ورمضان: من شدة الرمضاء، وهو الحر', t('Ramadan: from the force of the ramda’, which is the heat.', 'Ramadan : de la force de la ramda’, c’est-à-dire la chaleur.', 'الرمضاء: الأرض التي اشتد حرها.', 'Ramadán: de la fuerza de la ramda’, es decir, el calor.')),
  10: ik(
    'm10',
    1946,
    '4/147',
    'شوال: من شالت الإبل بأذنابها للطراق',
    t('Shawwal: from the camels raising their tails in the mating season.', 'Chawwal : des chameaux levant la queue à la saison des amours.', 'شالت: رفعت. والطراق: اللقاح.', 'Shawwal: de los camellos que alzan la cola en la época de celo.'),
  ),
  11: ik(
    'm11',
    1946,
    '4/147',
    'لقعودهم فيه عن القتال والترحال',
    t('Because they stayed at home in it, away from fighting and travel.', 'Parce qu’ils y restaient chez eux, sans combat ni voyage.', 'القعدة بفتح القاف، وتُكسر أيضًا.', 'Porque en él se quedaban en casa, sin combatir ni viajar.'),
  ),
  12: ik('m12', 1946, '4/147', 'سمي بذلك لإيقاعهم الحج فيه', t('So called because they performed the Hajj in it.', 'Ainsi nommé car ils y accomplissaient le Hajj.', 'الحجة بكسر الحاء، وتُفتح أيضًا.', 'Así llamado porque en él hacían el Hayy.')),
}

/* ------------------------------------------------------------------ the four sacred months */

/** The part of each one, after Ibn Kathir: three around the Hajj, and one in the middle of the year. */
export const SACRED_ORDER: { n: number; part: L4 }[] = [
  { n: 11, part: t('Before the Hajj: the fighting stops.', 'Avant le Hajj : le combat s’arrête.', 'قبل الحج: يقعدون فيه عن القتال.', 'Antes del Hayy: cesa el combate.') },
  { n: 12, part: t('The Hajj and its rites.', 'Le Hajj et ses rites.', 'الحج وأداء المناسك.', 'El Hayy y sus ritos.') },
  { n: 1, part: t('After the Hajj: the way home, in safety.', 'Après le Hajj : le retour chez soi, en sécurité.', 'بعد الحج: يرجعون إلى بلادهم آمنين.', 'Después del Hayy: el regreso a casa, a salvo.') },
  { n: 7, part: t('Alone, in the middle of the year: visiting the House, and ‘Umrah.', 'Seul, au milieu de l’année : la visite de la Maison, et la ‘Omra.', 'فرد في وسط الحول: لزيارة البيت والعمرة.', 'Solo, en mitad del año: la visita a la Casa, y la ‘Umra.') },
]

export const SACRED_POINTS: QwPoint[] = [
  {
    id: 'why-sacred',
    title: t('Why they are called “sacred”', 'Pourquoi on les dit « sacrés »', 'لماذا سُمّيت حُرُمًا', 'Por qué se llaman «sagrados»'),
    text: t(
      'Hurum is the plural of haram: what is sacred and must not be violated, as in al-Masjid al-Haram, the Sacred Mosque. The name has two reasons: the sanctity of these months is greater, and fighting was forbidden in them.',
      'Hurum est le pluriel de haram : ce qui est sacré et ne doit pas être violé, comme dans al-Masjid al-Haram, la Mosquée sacrée. Le nom a deux raisons : la sacralité de ces mois est plus grande, et le combat y était interdit.',
      'الحُرُم جمع حرام، وهو ما له حرمة لا تُنتهك، ومنه المسجد الحرام. وللتسمية سببان: زيادة حرمة هذه الشهور، وتحريم القتال فيها.',
      'Hurum es el plural de haram: lo que es sagrado y no debe violarse, como en al-Masyid al-Haram, la Mezquita Sagrada. El nombre tiene dos razones: la sacralidad de estos meses es mayor, y en ellos estaba prohibido combatir.',
    ),
    l: 'tradition',
    r: ['9:36'],
    books: [
      {
        id: 'sadi',
        ar: 'وسميت حرما لزيادة حرمتها، وتحريم القتال فيها',
        meaning: t(
          'They were called sacred because their sanctity is greater, and because fighting is forbidden in them.',
          'Ils furent dits sacrés car leur sacralité est plus grande, et car le combat y est interdit.',
          'قاله السعدي بعد أن عدّ الأربعة: رجب الفرد، وذو القعدة، وذو الحجة، والمحرم.',
          'Se llamaron sagrados porque su sacralidad es mayor, y porque en ellos está prohibido combatir.',
        ),
        book: 'saadi',
        at: [42, 672],
        p: '336',
      },
    ],
  },
  {
    id: 'three-and-one',
    title: t('Why three together and one alone', 'Pourquoi trois ensemble et un seul à part', 'لماذا ثلاثة متوالية وواحد فرد', 'Por qué tres juntos y uno solo'),
    text: t(
      'Ibn Kathir explains it by the journey to Makkah: a month without fighting before the Hajj, the month of the Hajj, and a month to go home. Rajab served those who came for ‘Umrah in the middle of the year.',
      'Ibn Kathir l’explique par le voyage à La Mecque : un mois sans combat avant le Hajj, le mois du Hajj, et un mois pour rentrer chez soi. Rajab servait à ceux qui venaient pour la ‘Omra au milieu de l’année.',
      'علّله ابن كثير بالسفر إلى مكة: شهر بلا قتال قبل الحج، ثم شهر الحج، ثم شهر للرجوع. وكان رجب لمن يأتي معتمرًا في وسط السنة.',
      'Ibn Kazir lo explica por el viaje a La Meca: un mes sin combate antes del Hayy, el mes del Hayy, y un mes para volver a casa. Rayab servía a quienes venían para la ‘Umra a mitad de año.',
    ),
    l: 'tradition',
    r: [],
    books: [
      ik(
        'journey',
        1947,
        '4/148',
        'فحرم قبل شهر الحج شهر، وهو ذو القعدة؛ لأنهم يقعدون فيه عن القتال، وحرم شهر ذي الحجة لأنهم يوقعون فيه الحج ويشتغلون فيه بأداء المناسك، وحرم بعده شهر آخر، وهو المحرم؛ ليرجعوا فيه إلى نائي أقصى بلادهم آمنين، وحرم رجب في وسط الحول، لأجل زيارة البيت والاعتمار به',
        t(
          'A month was made sacred before the month of the Hajj, Dhu al-Qa‘dah, because they stay away from fighting in it; Dhu al-Hijjah, because they perform the Hajj in it and are busy with its rites; and another month after it, al-Muharram, so that they may return in safety to the farthest of their lands. And Rajab was made sacred in the middle of the year, for visiting the House and making ‘Umrah.',
          'Un mois fut rendu sacré avant le mois du Hajj, Dhou al-Qa‘da, car on s’y abstient de combattre ; Dhou al-Hijja, car on y accomplit le Hajj et l’on s’y consacre aux rites ; et un autre mois après lui, al-Mouharram, afin que l’on rentre en sécurité jusqu’aux terres les plus lointaines. Et Rajab fut rendu sacré au milieu de l’année, pour visiter la Maison et faire la ‘Omra.',
          'النائي: البعيد. والحول: السنة.',
          'Se hizo sagrado un mes antes del mes del Hayy, Dhu al-Qa‘da, porque en él se abstienen de combatir; Dhu al-Hiyya, porque en él hacen el Hayy y se ocupan de sus ritos; y otro mes después, al-Muharram, para que vuelvan a salvo hasta la más lejana de sus tierras. Y Rayab se hizo sagrado en mitad del año, para visitar la Casa y hacer la ‘Umra.',
        ),
      ),
    ],
  },
  {
    id: 'spearheads',
    title: t('Rajab, “the remover of spearheads”', 'Rajab, « celui qui ôte les fers de lance »', 'رجب «مُنَصِّل الأسنّة»', 'Rayab, «el que quita las puntas de lanza»'),
    text: t(
      'Abu Raja’ al-‘Utaridi, who had lived before Islam, told how his people kept this month: they took the iron off every spear and every arrow.',
      'Abu Raja’ al-‘Outaridi, qui avait connu le temps d’avant l’islam, raconte comment son peuple respectait ce mois : on ôtait le fer de chaque lance et de chaque flèche.',
      'حكى أبو رجاء العطاردي، وقد أدرك الجاهلية، كيف كان قومه يعظّمون هذا الشهر: ينزعون الحديد من كل رمح وسهم.',
      'Abu Raya’ al-‘Utaridi, que había vivido antes del islam, contó cómo su gente respetaba este mes: quitaban el hierro de cada lanza y de cada flecha.',
    ),
    l: 'hadith',
    r: [],
    quotes: [
      Q(
        'asinnah',
        'فَإِذَا دَخَلَ شَهْرُ رَجَبٍ قُلْنَا مُنَصِّلُ الأَسِنَّةِ. فَلاَ نَدَعُ رُمْحًا فِيهِ حَدِيدَةٌ وَلاَ سَهْمًا فِيهِ حَدِيدَةٌ إِلاَّ نَزَعْنَاهُ وَأَلْقَيْنَاهُ شَهْرَ رَجَبٍ',
        'bukhari:4376',
        t(
          'When the month of Rajab came, we would say: “the remover of spearheads”. We left no spear and no arrow with iron on it without taking the iron off and throwing it aside for the month of Rajab.',
          'Quand arrivait le mois de Rajab, nous disions : « celui qui ôte les fers de lance ». Nous ne laissions ni lance ni flèche portant du fer sans l’ôter et le jeter de côté pour le mois de Rajab.',
          'من كلام أبي رجاء العطاردي. والأسنّة: جمع سنان، وهو نصل الرمح.',
          'Cuando llegaba el mes de Rayab decíamos: «el que quita las puntas de lanza». No dejábamos lanza ni flecha con hierro sin quitárselo y apartarlo durante el mes de Rayab.',
        ),
      ),
    ],
  },
  {
    id: 'respect',
    title: t('What changes in these months', 'Ce qui change dans ces mois', 'ما الذي يتغير فيها', 'Qué cambia en estos meses'),
    text: t(
      'The Qur’an asks people not to wrong themselves in them. The early commentators said that a wrong weighs more in these months; Ibn ‘Abbas added that a good deed and its reward are greater too.',
      'Le Coran demande de ne pas se faire de tort à soi-même durant ces mois. Les premiers exégètes ont dit qu’une injustice y pèse plus lourd ; Ibn ‘Abbas ajouta que la bonne œuvre et sa récompense y sont plus grandes aussi.',
      'نهى القرآن عن ظلم النفس فيها. وقال المفسرون الأوائل إن الظلم فيها أعظم، وزاد ابن عباس أن العمل الصالح والأجر فيها أعظم كذلك.',
      'El Corán pide no ser injusto con uno mismo en ellos. Los primeros exégetas dijeron que una injusticia pesa más en estos meses; Ibn ‘Abbas añadió que la buena obra y su recompensa también son mayores.',
    ),
    l: 'tradition',
    r: ['9:36', '5:2'],
    books: [
      ik(
        'ibnabbas',
        1947,
        '4/148',
        'اختص من ذلك أربعة أشهر فجعلهن حراما، وعظم حرماتهن، وجعل الذنب فيهن أعظم، والعمل الصالح والأجر أعظم',
        t(
          'He singled out four of these months and made them sacred, and made their sanctity great; He made the sin in them greater, and the good deed and the reward greater.',
          'Il distingua quatre de ces mois et les rendit sacrés, et rendit grande leur sacralité ; Il y rendit le péché plus grave, et la bonne œuvre et la récompense plus grandes.',
          'عن ابن عباس، من رواية علي بن أبي طلحة.',
          'Distinguió cuatro de estos meses y los hizo sagrados, y engrandeció su sacralidad; hizo en ellos más grave el pecado, y mayores la buena obra y la recompensa.',
        ),
      ),
      ik(
        'qatada',
        1947,
        '4/148',
        'إن الظلم في الأشهر الحرم أعظم خطيئة ووزرا، من الظلم فيما سواها، وإن كان الظلم على كل حال عظيما',
        t(
          'Injustice in the sacred months is a greater fault and burden than injustice in the others, although injustice is always grave.',
          'L’injustice dans les mois sacrés est une faute et un fardeau plus grands que dans les autres, bien que l’injustice soit toujours grave.',
          'قاله قتادة. والوزر: الإثم.',
          'La injusticia en los meses sagrados es una falta y una carga mayores que en los demás, aunque la injusticia es siempre grave.',
        ),
      ),
    ],
  },
  {
    id: 'postponed',
    title: t('The Arabs moved them, and Islam put them back', 'Les Arabes les déplaçaient, l’islam les a remis en place', 'النسيء: كانوا يؤخّرونها فردّها الإسلام', 'Los árabes los movían y el islam los devolvió a su lugar'),
    text: t(
      'Three months in a row without raids seemed long to some tribes. So they declared Muharram ordinary and moved its sanctity to Safar. The Qur’an condemned this postponement (an-nasi’), and in his Farewell Pilgrimage the Prophet ﷺ announced that time was back in its first order.',
      'Trois mois de suite sans raid semblaient longs à certaines tribus. Elles déclaraient donc Mouharram ordinaire et reportaient sa sacralité sur Safar. Le Coran a condamné ce report (an-nasi’), et lors du pèlerinage d’Adieu le Prophète ﷺ annonça que le temps était revenu à son ordre premier.',
      'استطالت بعض القبائل ثلاثة أشهر متوالية بلا غارات، فكانوا يحلّون المحرم ويؤخّرون حرمته إلى صفر. فذمّ القرآن هذا النسيء، وأعلن النبي ﷺ في حجة الوداع أن الزمان عاد إلى هيئته الأولى.',
      'Tres meses seguidos sin incursiones les parecían largos a algunas tribus. Entonces declaraban ordinario Muharram y pasaban su sacralidad a Safar. El Corán condenó este aplazamiento (an-nasi’), y en la Peregrinación de Despedida el Profeta ﷺ anunció que el tiempo había vuelto a su primer orden.',
    ),
    l: 'tradition',
    r: ['9:37'],
    quotes: [
      Q(
        'returned',
        'الزَّمَانُ قَدِ اسْتَدَارَ كَهَيْئَتِهِ يَوْمَ خَلَقَ السَّمَوَاتِ وَالأَرْضَ',
        'bukhari:3197',
        t(
          'Time has come round to the way it was on the day He created the heavens and the earth.',
          'Le temps est revenu tel qu’il était le jour où Il créa les cieux et la terre.',
          'أول خطبته ﷺ التي سمّى فيها الأشهر الحرم.',
          'El tiempo ha vuelto a ser como era el día en que Él creó los cielos y la tierra.',
        ),
      ),
    ],
    books: [
      ik(
        'nasi',
        1949,
        '4/150',
        'فكانوا قد أحدثوا قبل الإسلام بمدة تحليل المحرم وتأخيره إلى صفر، فيحلون الشهر الحرام، ويحرمون الشهر الحلال',
        t(
          'Some time before Islam they had begun to make al-Muharram ordinary and to put it off to Safar: they made the sacred month ordinary, and the ordinary month sacred.',
          'Quelque temps avant l’islam, ils avaient commencé à rendre al-Mouharram ordinaire et à le reporter à Safar : ils rendaient ordinaire le mois sacré, et sacré le mois ordinaire.',
          'قاله ابن كثير في تفسير الآية 37 من سورة التوبة.',
          'Algún tiempo antes del islam habían empezado a hacer ordinario al-Muharram y a aplazarlo a Safar: hacían ordinario el mes sagrado, y sagrado el mes ordinario.',
        ),
      ),
    ],
  },
  {
    id: 'fighting',
    title: t('Is fighting still forbidden in them?', 'Le combat y est-il encore interdit ?', 'هل بقي تحريم القتال فيها؟', '¿Sigue prohibido combatir en ellos?'),
    text: t(
      'Scholars differ about starting a fight in these months. Ibn Kathir reports two views: the better known says that the prohibition was lifted, the other that it still stands. For those who are attacked first, he cites 2:194.',
      'Les savants divergent sur le fait d’engager un combat durant ces mois. Ibn Kathir rapporte deux avis : le plus connu dit que l’interdiction a été levée, l’autre qu’elle demeure. Pour ceux qui sont attaqués les premiers, il cite 2:194.',
      'اختلف العلماء في ابتداء القتال فيها. وذكر ابن كثير قولين: أشهرهما أن التحريم منسوخ، والآخر أنه باقٍ. أما من بُدئ بالقتال فاستدل له بالآية 2:194.',
      'Los sabios difieren sobre iniciar un combate en estos meses. Ibn Kazir recoge dos opiniones: la más conocida dice que la prohibición se levantó, la otra que sigue en pie. Para quienes son atacados primero, cita 2:194.',
    ),
    l: 'disputed',
    r: ['2:194', '2:217'],
    books: [
      ik(
        'two-views',
        1948,
        '4/149',
        'وقد اختلف العلماء في تحريم ابتداء القتال في الشهر الحرام: هل هو منسوخ أو محكم؟ على قولين',
        t(
          'Scholars differ on the prohibition of starting a fight in the sacred month: was it lifted, or does it stand? There are two views.',
          'Les savants divergent sur l’interdiction d’engager le combat durant le mois sacré : a-t-elle été levée, ou demeure-t-elle ? Il y a deux avis.',
          'المنسوخ: ما رُفع حكمه. والمحكم هنا: ما بقي حكمه.',
          'Los sabios difieren sobre la prohibición de iniciar un combate en el mes sagrado: ¿se levantó, o sigue en pie? Hay dos opiniones.',
        ),
      ),
    ],
  },
]

/* ------------------------------------------------------------------ for the checker */

const ALL = [NAMES_POINT, ...SACRED_POINTS]
export const MONTH_BOOKS: (BookQuote & { where: string })[] = [
  ...Object.entries(MONTH_WHY).map(([n, b]) => ({ where: `months/${n}`, ...b })),
  ...ALL.flatMap((p) => (p.books ?? []).map((b) => ({ where: `months/${p.id}/${b.id}`, ...b }))),
]
export const MONTH_QUOTES: (Supplication & { where: string })[] = ALL.flatMap((p) => (p.quotes ?? []).map((d) => ({ where: `months/${p.id}/${d.id}`, ...d })))
export const MONTH_REFS: { where: string; r: Ref[] }[] = ALL.map((p) => ({ where: `months/${p.id}`, r: p.r }))
