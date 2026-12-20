// Where each prophet comes from: his people, his lineage, his land (issue #71). It links the tree, the map and the
// pages about peoples.
//
// Rules of this file:
// - What the Qur'an or the hadith says, and what genealogists and historians report, carry different levels.
// - Long chains of names are not given as certain: Ibn Kathir himself says that some come from the People of the Book.
// - When nothing is told, the text says so.
// - The Arabic sentence under a card is copied from the page of al-Bidaya wa al-Nihaya it names, and checked by
//   `npm run verify:duas`.
import type { Fact, L4, Level, Ref } from './types'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })
const f = (l: Level, text: L4, ...r: Ref[]): Fact & { t: L4 } => ({ l, t: text, r })

/** Page of Ibn Kathir, al-Bidaya wa al-Nihaya, ed. al-Turki: page on shamela.ws, volume/page in print, his words. */
export interface BidayaPage {
  at: number
  p: string
  ar: string
}
const b = (at: number, p: string, ar: string): BidayaPage => ({ at, p, ar })
/** Book number on shamela.ws and turath.io. */
export const BIDAYA_BOOK = 4445

export type OriginLine = 'first' | 'arabs' | 'ibrahim' | 'israel' | 'unsure' | 'last'

export interface ProphetOrigin {
  /** Id of the prophet in the tree. */
  id: string
  line: OriginLine
  /** His people, in a few words. */
  people: L4
  lineage: Fact & { t: L4 }
  /** Where he came from and where he lived. */
  from: Fact & { t: L4 }
  note?: Fact & { t: L4 }
  books: BidayaPage[]
  /** Cards of the page about the peoples of today. */
  today?: string[]
}

export const ORIGIN_LINES: { id: OriginLine; title: L4; lead: L4 }[] = [
  {
    id: 'first',
    title: t('Before there were peoples', 'Avant qu’il y ait des peuples', 'قبل أن تكون الشعوب', 'Antes de que hubiera pueblos'),
    lead: t('From Adam to Nuh, humankind is one family.', 'D’Adam à Nuh, l’humanité est une seule famille.', 'من آدم إلى نوح كان الناس أسرة واحدة.', 'De Adam a Nuh, la humanidad es una sola familia.'),
  },
  {
    id: 'arabs',
    title: t('Among the first Arabs', 'Parmi les premiers Arabes', 'في العرب الأولين', 'Entre los primeros árabes'),
    lead: t(
      'Arabia had prophets long before Ismail: their peoples are called al-‘Arab al-‘Ariba, the first Arabs.',
      'L’Arabie eut des prophètes bien avant Ismaïl : leurs peuples sont appelés al-‘Arab al-‘Ariba, les premiers Arabes.',
      'كان في جزيرة العرب أنبياء قبل إسماعيل بزمن طويل، وتسمى أقوامهم العرب العاربة.',
      'Arabia tuvo profetas mucho antes de Ismail: a sus pueblos se los llama al-‘Arab al-‘Ariba, los primeros árabes.',
    ),
  },
  {
    id: 'ibrahim',
    title: t('Ibrahim and his house', 'Ibrahim et sa maison', 'إبراهيم وآل بيته', 'Ibrahim y su casa'),
    lead: t(
      'From Iraq to Sham, Mecca and Egypt. After him prophethood stayed among his descendants (29:27).',
      'De l’Irak au Cham, à La Mecque et à l’Égypte. Après lui, la prophétie resta dans sa descendance (29:27).',
      'من العراق إلى الشام ومكة ومصر. ومن بعده جُعلت النبوة في ذريته (29:27).',
      'De Irak a Sham, La Meca y Egipto. Después de él la profecía quedó en su descendencia (29:27).',
    ),
  },
  {
    id: 'israel',
    title: t('Among the Children of Israel', 'Parmi les Enfants d’Israël', 'في بني إسرائيل', 'Entre los Hijos de Israel'),
    lead: t(
      'The descendants of Ya‘qub. The Prophet ﷺ said that prophets led them: whenever one died, another followed (Bukhari 3455).',
      'Les descendants de Ya‘qub. Le Prophète ﷺ a dit que des prophètes les dirigeaient : quand l’un mourait, un autre lui succédait (Boukhari 3455).',
      'ذرية يعقوب. وأخبر النبي ﷺ أن الأنبياء كانت تسوسهم، كلما هلك نبي خلفه نبي (البخاري 3455).',
      'Los descendientes de Ya‘qub. El Profeta ﷺ dijo que los guiaban profetas: cuando uno moría, otro lo sucedía (Bujari 3455).',
    ),
  },
  {
    id: 'unsure',
    title: t('Little is told', 'On en sait peu', 'ما لم يُذكر عنه إلا القليل', 'Se cuenta poco'),
    lead: t('The Qur’an names them and praises them. It does not give their lineage.', 'Le Coran les nomme et les loue. Il ne donne pas leur lignée.', 'سمّاهما القرآن وأثنى عليهما، ولم يذكر نسبهما.', 'El Corán los nombra y los elogia. No da su linaje.'),
  },
  {
    id: 'last',
    title: t('The last of the prophets', 'Le dernier des prophètes', 'خاتم النبيين', 'El último de los profetas'),
    lead: t('An Arab, from the line of Ismail, sent to all peoples.', 'Un Arabe, de la lignée d’Ismaïl, envoyé à tous les peuples.', 'عربي من ذرية إسماعيل، أُرسل إلى الناس كافة.', 'Un árabe, del linaje de Ismail, enviado a todos los pueblos.'),
  },
]

export const PROPHET_ORIGINS: ProphetOrigin[] = [
  {
    id: 'adam',
    line: 'first',
    people: t('The father of all peoples', 'Le père de tous les peuples', 'أبو الناس جميعًا', 'El padre de todos los pueblos'),
    lineage: f(
      'quran',
      t(
        'He has no father and no mother: Allah created him from clay. All peoples come from him and his wife.',
        'Il n’a ni père ni mère : Allah l’a créé d’argile. Tous les peuples viennent de lui et de son épouse.',
        'لا أب له ولا أم: خلقه الله من طين، ومنه ومن زوجه جاءت الشعوب كلها.',
        'No tiene padre ni madre: Allah lo creó de arcilla. Todos los pueblos vienen de él y de su esposa.',
      ),
      '15:26',
      '3:59',
      '4:1',
    ),
    from: f(
      'disputed',
      t(
        'The Garden, then the earth. The Qur’an does not say where he came down. Old reports disagree: India, as-Safa in Mecca, or a land between Mecca and Ta’if.',
        'Le Jardin, puis la terre. Le Coran ne dit pas où il descendit. Les récits anciens divergent : l’Inde, as-Safa à La Mecque, ou une terre entre La Mecque et Taëf.',
        'الجنة ثم الأرض. ولم يذكر القرآن أين أُهبط، واختلفت الآثار: الهند، أو الصفا بمكة، أو أرض بين مكة والطائف.',
        'El Jardín y luego la tierra. El Corán no dice dónde bajó. Los relatos antiguos difieren: la India, as-Safa en La Meca, o una tierra entre La Meca y Taif.',
      ),
      '2:36',
    ),
    books: [b(186, '1/187', 'أهبط آدم بالهند، وحواء بجدة')],
  },
  {
    id: 'idris',
    line: 'first',
    people: t('The first generations', 'Les premières générations', 'الأجيال الأولى', 'Las primeras generaciones'),
    lineage: f(
      'tradition',
      t(
        'The Qur’an gives him no lineage. Genealogists say that he is Khanukh (Enoch), a descendant of Shith son of Adam and an ancestor of Nuh.',
        'Le Coran ne donne pas sa lignée. Les généalogistes disent qu’il est Khanukh (Hénoch), descendant de Shith fils d’Adam et ancêtre de Nuh.',
        'لم يذكر القرآن نسبه. ويقول النسابون إنه خنوخ، من ذرية شيث بن آدم، ومن أجداد نوح.',
        'El Corán no da su linaje. Los genealogistas dicen que es Janúj (Enoc), descendiente de Shiz hijo de Adam y antepasado de Nuh.',
      ),
      '19:56',
    ),
    from: f(
      'tradition',
      t(
        'His land is not told. Ibn Ishaq reports that he was the first to write with the pen.',
        'Sa terre n’est pas mentionnée. Ibn Ishaq rapporte qu’il fut le premier à écrire avec la plume.',
        'لم تُذكر أرضه. وذكر ابن إسحاق أنه أول من خط بالقلم.',
        'No se dice cuál fue su tierra. Ibn Ishaq refiere que fue el primero en escribir con la pluma.',
      ),
      '19:57',
    ),
    books: [b(233, '1/234', 'وذكر ابن إسحاق أنه أول من خط بالقلم')],
  },
  {
    id: 'nuh',
    line: 'first',
    people: t('The first messenger to the people of the earth', 'Le premier messager aux gens de la terre', 'أول الرسل إلى أهل الأرض', 'El primer mensajero a la gente de la tierra'),
    lineage: f(
      'tradition',
      t(
        'Son of Lamak, in the line of Idris and Shith, say the genealogists. The Qur’an says that those who remained after the Flood are his descendants.',
        'Fils de Lamak, dans la lignée d’Idris et de Shith, disent les généalogistes. Le Coran dit que ceux qui restèrent après le Déluge sont ses descendants.',
        'هو ابن لامك، من نسل إدريس وشيث، كما يقول النسابون. ويخبر القرآن أن ذريته هم الباقون بعد الطوفان.',
        'Hijo de Lamak, en el linaje de Idris y Shiz, dicen los genealogistas. El Corán dice que quienes quedaron tras el Diluvio son sus descendientes.',
      ),
      '37:77',
      'bukhari:3340',
    ),
    from: f(
      'tradition',
      t(
        'The Qur’an does not name his land. It says that the Ark came to rest on al-Judi. Tradition places his people in Mesopotamia.',
        'Le Coran ne nomme pas sa terre. Il dit que l’Arche se posa sur al-Judi. La tradition place son peuple en Mésopotamie.',
        'لم يسمّ القرآن أرضه، وذكر أن السفينة استوت على الجودي. ويضع المؤرخون قومه في بلاد الرافدين.',
        'El Corán no nombra su tierra. Dice que el Arca se posó sobre al-Yudi. La tradición sitúa a su pueblo en Mesopotamia.',
      ),
      '11:44',
    ),
    books: [b(236, '1/237', 'هو نوح بن لامك بن متوشلخ بن خنوخ، وهو إدريس')],
  },
  {
    id: 'hud',
    line: 'arabs',
    people: t('An Arab, of ‘Ad', 'Un Arabe, de ‘Ad', 'عربي من عاد', 'Un árabe, de ‘Ad'),
    lineage: f(
      'tradition',
      t(
        'The Qur’an calls him the brother of ‘Ad. Ibn Kathir reports three lineages; all go back to Sam, son of Nuh.',
        'Le Coran l’appelle le frère de ‘Ad. Ibn Kathir rapporte trois lignées ; toutes remontent à Sam, fils de Nuh.',
        'سمّاه القرآن أخا عاد. ونقل ابن كثير في نسبه ثلاثة أقوال، كلها تنتهي إلى سام بن نوح.',
        'El Corán lo llama hermano de ‘Ad. Ibn Kazir refiere tres linajes; todos se remontan a Sam, hijo de Nuh.',
      ),
      '7:65',
    ),
    from: f(
      'tradition',
      t(
        'Al-Ahqaf, the sand dunes the Qur’an speaks of. Ibn Kathir places them in Yemen, towards Oman and Hadramawt, above the sea.',
        'Al-Ahqaf, les dunes dont parle le Coran. Ibn Kathir les place au Yémen, vers Oman et l’Hadramaout, au-dessus de la mer.',
        'الأحقاف، وهي جبال الرمل التي ذكرها القرآن. وجعلها ابن كثير باليمن من عمان وحضرموت، في أرض مطلة على البحر.',
        'Al-Ahqaf, las dunas de las que habla el Corán. Ibn Kazir las sitúa en el Yemen, hacia Omán y Hadramaut, sobre el mar.',
      ),
      '46:21',
    ),
    books: [b(282, '1/282', 'وكانوا عربا يسكنون الأحقاف، وهي جبال الرمل')],
    today: ['arabs'],
  },
  {
    id: 'salih',
    line: 'arabs',
    people: t('An Arab, of Thamud', 'Un Arabe, de Thamud', 'عربي من ثمود', 'Un árabe, de Zamud'),
    lineage: f(
      'tradition',
      t(
        'The Qur’an calls him the brother of Thamud. Ibn Kathir counts this tribe among the first Arabs, from Sam, son of Nuh.',
        'Le Coran l’appelle le frère de Thamud. Ibn Kathir compte cette tribu parmi les premiers Arabes, issus de Sam, fils de Nuh.',
        'سمّاه القرآن أخا ثمود. وعدّ ابن كثير هذه القبيلة من العرب العاربة، من ذرية سام بن نوح.',
        'El Corán lo llama hermano de Zamud. Ibn Kazir cuenta a esta tribu entre los primeros árabes, de Sam, hijo de Nuh.',
      ),
      '7:73',
    ),
    from: f(
      'hadith',
      t(
        'Al-Hijr, in the north-west of Arabia. The Prophet ﷺ stopped there on the way to Tabuk and told his companions not to use its wells.',
        'Al-Hijr, au nord-ouest de l’Arabie. Le Prophète ﷺ s’y arrêta en route vers Tabuk et dit à ses compagnons de ne pas utiliser ses puits.',
        'الحجر، في شمال غرب جزيرة العرب. وقد نزل به النبي ﷺ في طريقه إلى تبوك، ونهى أصحابه عن الاستقاء من بئره.',
        'Al-Hiyr, en el noroeste de Arabia. El Profeta ﷺ se detuvo allí camino de Tabuk y dijo a sus compañeros que no usaran sus pozos.',
      ),
      '15:80',
      'bukhari:3378',
    ),
    books: [b(304, '1/304', 'وكانوا عربا من العاربة يسكنون الحجر الذي بين الحجاز وتبوك')],
    today: ['arabs'],
  },
  {
    id: 'shuayb',
    line: 'arabs',
    people: t('An Arab, of Madyan', 'Un Arabe, de Madyan', 'عربي من مدين', 'Un árabe, de Madyan'),
    lineage: f(
      'disputed',
      t(
        'The Qur’an calls him the brother of Madyan. Ibn Kathir says that its people were Arabs, from Madyan, a descendant of Ibrahim. For Shu‘ayb himself he reports several lineages, with doubt.',
        'Le Coran l’appelle le frère de Madyan. Ibn Kathir dit que ses gens étaient des Arabes, issus de Madyan, descendant d’Ibrahim. Pour Chu‘ayb lui-même, il rapporte plusieurs lignées, avec réserve.',
        'سمّاه القرآن أخا مدين. وقال ابن كثير إن أهلها قوم عرب من بني مدين من ذرية إبراهيم. أما نسب شعيب نفسه فنقل فيه عدة أقوال، وفي بعضها نظر.',
        'El Corán lo llama hermano de Madyan. Ibn Kazir dice que su gente eran árabes, de Madyan, descendiente de Ibrahim. Del propio Shu‘ayb refiere varios linajes, con reservas.',
      ),
      '7:85',
    ),
    from: f(
      'tradition',
      t(
        'Madyan, in the land of Ma‘an, where Sham meets the Hijaz.',
        'Madyan, dans la région de Ma‘an, là où le Cham rejoint le Hedjaz.',
        'مدين، من أرض معان من أطراف الشام مما يلي الحجاز.',
        'Madyan, en la región de Ma‘an, donde Sham se une al Hiyaz.',
      ),
      '15:79',
    ),
    books: [b(430, '1/427', 'كان أهل مدين قوما عربا يسكنون مدينتهم مدين')],
    today: ['arabs'],
  },
  {
    id: 'ibrahim',
    line: 'ibrahim',
    people: t('From Babylon, father of two lines', 'De Babylone, père de deux lignées', 'من بابل، وهو أبو فرعين', 'De Babilonia, padre de dos linajes'),
    lineage: f(
      'tradition',
      t(
        'In the line of Sam, son of Nuh; Ibn Kathir notes that the names in between come from the People of the Book. From his son Ismail come the Arabs of the Hijaz, and from Ishaq the Children of Israel.',
        'Dans la lignée de Sam, fils de Nuh ; Ibn Kathir précise que les noms intermédiaires viennent des Gens du Livre. De son fils Ismaïl viennent les Arabes du Hedjaz, et d’Ishaq les Enfants d’Israël.',
        'من ذرية سام بن نوح، ونبّه ابن كثير على أن الأسماء بينهما منقولة عن أهل الكتاب. ومن ابنه إسماعيل عرب الحجاز، ومن إسحاق بنو إسرائيل.',
        'Del linaje de Sam, hijo de Nuh; Ibn Kazir señala que los nombres intermedios vienen de la Gente del Libro. De su hijo Ismail vienen los árabes del Hiyaz, y de Ishaq los Hijos de Israel.',
      ),
      '14:39',
    ),
    from: f(
      'tradition',
      t(
        'Born in Babylon, in Iraq: Ibn Kathir calls this the sound view. He left for the blessed land, Sham, then settled Hajar and Ismail in the valley of Mecca.',
        'Né à Babylone, en Irak : Ibn Kathir appelle cela l’avis juste. Il partit pour la terre bénie, le Cham, puis installa Hajar et Ismaïl dans la vallée de La Mecque.',
        'وُلد ببابل في العراق، وهو القول الصحيح عند ابن كثير. ثم هاجر إلى الأرض المباركة، وهي الشام، وأسكن هاجر وإسماعيل بوادي مكة.',
        'Nació en Babilonia, en Irak: Ibn Kazir dice que es la opinión correcta. Partió hacia la tierra bendita, Sham, y luego asentó a Hayar y a Ismail en el valle de La Meca.',
      ),
      '21:71',
      '14:37',
    ),
    note: f(
      'quran',
      t(
        'He lived before the Torah and the Gospel. The Qur’an says that he was neither a Jew nor a Christian, but turned to Allah alone.',
        'Il vécut avant la Torah et l’Évangile. Le Coran dit qu’il n’était ni juif ni chrétien, mais tourné vers Allah seul.',
        'كان قبل التوراة والإنجيل، وأخبر القرآن أنه لم يكن يهوديًّا ولا نصرانيًّا، بل كان حنيفًا مسلمًا.',
        'Vivió antes de la Torá y del Evangelio. El Corán dice que no era judío ni cristiano, sino entregado solo a Allah.',
      ),
      '3:65',
      '3:67',
    ),
    books: [b(325, '1/325', 'والصحيح أنه ولد ببابل')],
    today: ['arabs', 'jews'],
  },
  {
    id: 'lut',
    line: 'ibrahim',
    people: t('Of the family of Ibrahim, sent to another people', 'De la famille d’Ibrahim, envoyé à un autre peuple', 'من آل إبراهيم، أُرسل إلى قوم آخرين', 'De la familia de Ibrahim, enviado a otro pueblo'),
    lineage: f(
      'tradition',
      t(
        'The Qur’an says that he believed in Ibrahim. Ibn Kathir: he was the son of Haran, the brother of Ibrahim.',
        'Le Coran dit qu’il crut en Ibrahim. Ibn Kathir : il était le fils de Haran, frère d’Ibrahim.',
        'أخبر القرآن أنه آمن لإبراهيم. وذكر ابن كثير أنه ابن هاران أخي إبراهيم.',
        'El Corán dice que creyó en Ibrahim. Ibn Kazir: era hijo de Harán, hermano de Ibrahim.',
      ),
      '29:26',
    ),
    from: f(
      'tradition',
      t(
        'He left Iraq with Ibrahim for the blessed land. Tradition places the towns he was sent to by the Dead Sea.',
        'Il quitta l’Irak avec Ibrahim pour la terre bénie. La tradition place les cités où il fut envoyé près de la mer Morte.',
        'خرج من العراق مع إبراهيم إلى الأرض المباركة. ويضع المؤرخون القرى التي أُرسل إليها عند البحر الميت.',
        'Dejó Irak con Ibrahim hacia la tierra bendita. La tradición sitúa las ciudades a las que fue enviado junto al mar Muerto.',
      ),
      '21:71',
      '21:74',
    ),
    books: [b(325, '1/325', 'وولد لهاران لوط')],
  },
  {
    id: 'ismail',
    line: 'ibrahim',
    people: t('Son of Ibrahim, father of the Arabs of the Hijaz', 'Fils d’Ibrahim, père des Arabes du Hedjaz', 'ابن إبراهيم وأبو عرب الحجاز', 'Hijo de Ibrahim, padre de los árabes del Hiyaz'),
    lineage: f(
      'hadith',
      t(
        'Son of Ibrahim and Hajar. The Prophet ﷺ called men of the tribe of Aslam “sons of Ismail”.',
        'Fils d’Ibrahim et de Hajar. Le Prophète ﷺ appela des hommes de la tribu d’Aslam « fils d’Ismaïl ».',
        'ابن إبراهيم وهاجر. ونادى النبي ﷺ رجالًا من قبيلة أسلم: «بني إسماعيل».',
        'Hijo de Ibrahim y de Hayar. El Profeta ﷺ llamó a hombres de la tribu de Aslam «hijos de Ismail».',
      ),
      '14:39',
      'bukhari:3373',
    ),
    from: f(
      'hadith',
      t(
        'Brought as an infant to the valley of Mecca, where nothing grew. He grew up among the Arabs of Jurhum, learned Arabic from them and married one of their women.',
        'Amené tout petit dans la vallée de La Mecque, où rien ne poussait. Il grandit parmi les Arabes de Jurhum, apprit l’arabe auprès d’eux et épousa une femme des leurs.',
        'جيء به رضيعًا إلى وادي مكة حيث لا زرع. ونشأ بين العرب من جرهم، وتعلم العربية منهم، وتزوج امرأة منهم.',
        'Llevado de niño de pecho al valle de La Meca, donde nada crecía. Creció entre los árabes de Yurhum, aprendió de ellos el árabe y se casó con una de sus mujeres.',
      ),
      '14:37',
      'bukhari:3364',
    ),
    note: f(
      'tradition',
      t(
        'So one becomes an Arab through language: genealogists call his descendants al-‘Arab al-Musta‘riba, “those who became Arabs”.',
        'On devient donc arabe par la langue : les généalogistes appellent ses descendants al-‘Arab al-Musta‘riba, « ceux qui devinrent arabes ».',
        'فالعربية لسان يُكتسب: ولهذا سمّى النسابون ذريته العرب المستعربة.',
        'Uno se hace, pues, árabe por la lengua: los genealogistas llaman a sus descendientes al-‘Arab al-Musta‘riba, «los que se hicieron árabes».',
      ),
      'bukhari:3364',
    ),
    books: [b(283, '1/283', 'وأما العرب المستعربة فهم من ولد إسماعيل بن إبراهيم الخليل')],
    today: ['arabs'],
  },
  {
    id: 'ishaq',
    line: 'ibrahim',
    people: t('Son of Ibrahim, father of Ya‘qub', 'Fils d’Ibrahim, père de Ya‘qub', 'ابن إبراهيم ووالد يعقوب', 'Hijo de Ibrahim, padre de Ya‘qub'),
    lineage: f(
      'quran',
      t(
        'The angels announced him to the wife of Ibrahim, and after him Ya‘qub.',
        'Les anges l’annoncèrent à l’épouse d’Ibrahim, et après lui Ya‘qub.',
        'بشّرت به الملائكة امرأة إبراهيم، ومن ورائه يعقوب.',
        'Los ángeles lo anunciaron a la esposa de Ibrahim, y después de él a Ya‘qub.',
      ),
      '11:71',
      '37:112',
    ),
    from: f(
      'tradition',
      t(
        'The blessed land, Sham, where his father had settled. The Qur’an does not name his town.',
        'La terre bénie, le Cham, où son père s’était établi. Le Coran ne nomme pas sa ville.',
        'الأرض المباركة، وهي الشام، حيث استقر أبوه. ولم يسمّ القرآن بلدته.',
        'La tierra bendita, Sham, donde se había asentado su padre. El Corán no nombra su ciudad.',
      ),
      '21:71',
      '21:72',
    ),
    books: [],
    today: ['jews'],
  },
  {
    id: 'yaqub',
    line: 'ibrahim',
    people: t('Father of the Children of Israel', 'Père des Enfants d’Israël', 'أبو بني إسرائيل', 'Padre de los Hijos de Israel'),
    lineage: f(
      'hadith',
      t(
        'Son of Ishaq, son of Ibrahim. The Children of Israel are his descendants, in twelve tribes.',
        'Fils d’Ishaq, fils d’Ibrahim. Les Enfants d’Israël sont ses descendants, en douze tribus.',
        'ابن إسحاق بن إبراهيم. وبنو إسرائيل ذريته، وكانوا اثني عشر سبطًا.',
        'Hijo de Ishaq, hijo de Ibrahim. Los Hijos de Israel son sus descendientes, en doce tribus.',
      ),
      'bukhari:3390',
      '7:160',
    ),
    from: f(
      'quran',
      t(
        'He lived in the desert, in Canaan according to tradition. In old age he came to Egypt with all his family, when Yusuf called them.',
        'Il vivait au désert, en Canaan selon la tradition. Âgé, il vint en Égypte avec toute sa famille, quand Yusuf les appela.',
        'كان يسكن البادية، في كنعان كما يقول المؤرخون. ثم قدم مصر في كبره مع أهله أجمعين لما دعاهم يوسف.',
        'Vivía en el desierto, en Canaán según la tradición. Ya anciano fue a Egipto con toda su familia, cuando Yusuf los llamó.',
      ),
      '12:93',
      '12:99',
      '12:100',
    ),
    books: [],
    today: ['jews'],
  },
  {
    id: 'yusuf',
    line: 'ibrahim',
    people: t('Son of Ya‘qub, raised in Egypt', 'Fils de Ya‘qub, élevé en Égypte', 'ابن يعقوب، نشأ في مصر', 'Hijo de Ya‘qub, criado en Egipto'),
    lineage: f(
      'hadith',
      t(
        'The Prophet ﷺ gave his lineage: Yusuf, son of Ya‘qub, son of Ishaq, son of Ibrahim.',
        'Le Prophète ﷺ a donné sa lignée : Yusuf, fils de Ya‘qub, fils d’Ishaq, fils d’Ibrahim.',
        'ذكر النبي ﷺ نسبه: يوسف بن يعقوب بن إسحاق بن إبراهيم.',
        'El Profeta ﷺ dio su linaje: Yusuf, hijo de Ya‘qub, hijo de Ishaq, hijo de Ibrahim.',
      ),
      'bukhari:3390',
    ),
    from: f(
      'quran',
      t(
        'Taken from a well by travellers and sold in Egypt, he was later put in charge of the storehouses of the land.',
        'Tiré d’un puits par des voyageurs et vendu en Égypte, il fut plus tard chargé des greniers du pays.',
        'أخرجه قوم سيارة من البئر وباعوه في مصر، ثم جُعل على خزائن الأرض.',
        'Sacado de un pozo por unos viajeros y vendido en Egipto, más tarde quedó a cargo de los graneros del país.',
      ),
      '12:19',
      '12:21',
      '12:55',
    ),
    books: [],
    today: ['jews', 'copts'],
  },
  {
    id: 'ayyub',
    line: 'ibrahim',
    people: t('Among the descendants of Ibrahim', 'Parmi les descendants d’Ibrahim', 'من ذرية إبراهيم', 'Entre los descendientes de Ibrahim'),
    lineage: f(
      'disputed',
      t(
        'Genealogists trace him to al-‘Is (Esau), son of Ishaq, and Ibn Ishaq calls him “a man of the Rum”. Other lineages are reported. Ibn Kathir prefers the view that he descends from Ibrahim, after 6:84.',
        'Les généalogistes le rattachent à al-‘Is (Ésaü), fils d’Ishaq, et Ibn Ishaq l’appelle « un homme des Rum ». D’autres lignées sont rapportées. Ibn Kathir retient qu’il descend d’Ibrahim, d’après 6:84.',
        'ينسبه النسابون إلى العيص بن إسحاق، وقال ابن إسحاق إنه كان رجلًا من الروم، وقيل غير ذلك. ورجّح ابن كثير أنه من ذرية إبراهيم استنادًا إلى آية الأنعام (6:84).',
        'Los genealogistas lo remontan a al-‘Is (Esaú), hijo de Ishaq, e Ibn Ishaq lo llama «un hombre de los Rum». Se refieren otros linajes. Ibn Kazir prefiere que desciende de Ibrahim, según 6:84.',
      ),
      '6:84',
    ),
    from: f(
      'tradition',
      t(
        'His land is not told in the Qur’an. Tradition says Hawran, in Sham.',
        'Le Coran ne mentionne pas sa terre. La tradition dit le Hauran, au Cham.',
        'لم يذكر القرآن أرضه. ويقول المؤرخون إنها حوران بالشام.',
        'El Corán no dice cuál fue su tierra. La tradición dice Hawrán, en Sham.',
      ),
      '21:84',
    ),
    books: [b(510, '1/506', 'قال ابن إسحاق كان رجلا من الروم')],
  },
  {
    id: 'musa',
    line: 'israel',
    people: t('Of the Children of Israel, born in Egypt', 'Des Enfants d’Israël, né en Égypte', 'من بني إسرائيل، وُلد بمصر', 'De los Hijos de Israel, nacido en Egipto'),
    lineage: f(
      'hadith',
      t(
        'The Prophet ﷺ called him Musa son of ‘Imran. Genealogists trace him to Lawi (Levi), son of Ya‘qub.',
        'Le Prophète ﷺ l’a appelé Moussa fils de ‘Imran. Les généalogistes le rattachent à Lawi (Lévi), fils de Ya‘qub.',
        'سمّاه النبي ﷺ موسى بن عمران. وينسبه النسابون إلى لاوي بن يعقوب.',
        'El Profeta ﷺ lo llamó Musa hijo de ‘Imran. Los genealogistas lo remontan a Lawi (Leví), hijo de Ya‘qub.',
      ),
      'muslim:165',
    ),
    from: f(
      'quran',
      t(
        'Raised in the house of Pharaoh in Egypt, he fled to Madyan, was called in the valley of Tuwa, then led his people out across the sea.',
        'Élevé dans la maison de Pharaon en Égypte, il s’enfuit à Madyan, fut appelé dans la vallée de Tuwa, puis fit sortir son peuple à travers la mer.',
        'رُبي في بيت فرعون بمصر، ثم فرّ إلى مدين، ونودي بالوادي المقدس طوى، ثم خرج بقومه وجاوز بهم البحر.',
        'Criado en la casa de Faraón, en Egipto, huyó a Madyan, fue llamado en el valle de Tuwa y luego sacó a su pueblo a través del mar.',
      ),
      '28:9',
      '28:22',
      '20:12',
      '26:63',
    ),
    books: [b(550, '2/31', 'وهو موسى بن عمران بن قاهث بن عازر بن لاوي بن يعقوب')],
    today: ['jews', 'copts'],
  },
  {
    id: 'harun',
    line: 'israel',
    people: t('Of the Children of Israel, brother of Musa', 'Des Enfants d’Israël, frère de Moussa', 'من بني إسرائيل، أخو موسى', 'De los Hijos de Israel, hermano de Musa'),
    lineage: f(
      'quran',
      t('Brother of Musa, made a prophet at his request.', 'Frère de Moussa, fait prophète à sa demande.', 'أخو موسى، جُعل نبيًّا استجابة لدعائه.', 'Hermano de Musa, hecho profeta a petición suya.'),
      '19:53',
      '20:30',
    ),
    from: f(
      'quran',
      t(
        'Egypt, where he went to Pharaoh with Musa. He stayed with the people when Musa went to the mountain.',
        'L’Égypte, où il alla vers Pharaon avec Moussa. Il resta avec le peuple quand Moussa partit vers la montagne.',
        'مصر، حيث ذهب مع موسى إلى فرعون. وخلفه في قومه حين ذهب إلى الميقات.',
        'Egipto, donde fue a Faraón con Musa. Se quedó con el pueblo cuando Musa fue al monte.',
      ),
      '10:75',
      '7:142',
    ),
    books: [],
    today: ['jews', 'copts'],
  },
  {
    id: 'dawud',
    line: 'israel',
    people: t('Of the Children of Israel, prophet and king', 'Des Enfants d’Israël, prophète et roi', 'من بني إسرائيل، نبي وملك', 'De los Hijos de Israel, profeta y rey'),
    lineage: f(
      'tradition',
      t(
        'Genealogists trace him to Yahudha (Judah), son of Ya‘qub.',
        'Les généalogistes le rattachent à Yahudha (Juda), fils de Ya‘qub.',
        'ينسبه النسابون إلى يهوذا بن يعقوب.',
        'Los genealogistas lo remontan a Yahudha (Judá), hijo de Ya‘qub.',
      ),
      '2:251',
    ),
    from: f(
      'tradition',
      t(
        'The Qur’an says that Allah made him a ruler on earth. Ibn Kathir names the land of Bayt al-Maqdis (Jerusalem).',
        'Le Coran dit qu’Allah fit de lui un souverain sur terre. Ibn Kathir nomme la terre de Bayt al-Maqdis (Jérusalem).',
        'أخبر القرآن أن الله جعله خليفة في الأرض. وذكر ابن كثير أنها أرض بيت المقدس.',
        'El Corán dice que Allah lo hizo gobernante en la tierra. Ibn Kazir nombra la tierra de Bayt al-Maqdis (Jerusalén).',
      ),
      '38:26',
    ),
    books: [b(819, '2/300', 'يهوذا بن يعقوب بن إسحاق بن إبراهيم الخليل')],
    today: ['jews'],
  },
  {
    id: 'sulayman',
    line: 'israel',
    people: t('Of the Children of Israel, son of Dawud', 'Des Enfants d’Israël, fils de Dawud', 'من بني إسرائيل، ابن داود', 'De los Hijos de Israel, hijo de Dawud'),
    lineage: f(
      'quran',
      t('Allah gave him to Dawud, and he was his heir.', 'Allah le donna à Dawud, et il fut son héritier.', 'وهبه الله لداود، وورثه سليمان.', 'Allah se lo dio a Dawud, y fue su heredero.'),
      '38:30',
      '27:16',
    ),
    from: f(
      'quran',
      t(
        'He ruled over the kingdom of his father and called the Queen of Saba’, in Yemen, to Allah.',
        'Il régna sur le royaume de son père et appela à Allah la reine de Saba’, au Yémen.',
        'ملك بعد أبيه، ودعا ملكة سبأ في اليمن إلى الله.',
        'Reinó sobre el reino de su padre y llamó a Allah a la reina de Saba’, en el Yemen.',
      ),
      '27:22',
      '27:44',
    ),
    books: [],
    today: ['jews'],
  },
  {
    id: 'ilyas',
    line: 'israel',
    people: t('Of the Children of Israel, in tradition', 'Des Enfants d’Israël, selon la tradition', 'من بني إسرائيل عند المؤرخين', 'De los Hijos de Israel, en la tradición'),
    lineage: f(
      'disputed',
      t(
        'The Qur’an names him among the righteous prophets. Genealogists trace him to Harun, with different names in between.',
        'Le Coran le nomme parmi les prophètes vertueux. Les généalogistes le rattachent à Haroun, avec des noms intermédiaires différents.',
        'ذكره القرآن في الأنبياء الصالحين. وينسبه النسابون إلى هارون، مع اختلاف في الأسماء بينهما.',
        'El Corán lo nombra entre los profetas virtuosos. Los genealogistas lo remontan a Harun, con nombres intermedios distintos.',
      ),
      '6:85',
      '37:123',
    ),
    from: f(
      'tradition',
      t(
        'Sent to the people of Baalbek, in today’s Lebanon, say the genealogists. They called upon an idol named Ba‘l.',
        'Envoyé aux gens de Baalbek, dans l’actuel Liban, disent les généalogistes. Ils invoquaient une idole nommée Ba‘l.',
        'أُرسل إلى أهل بعلبك، في لبنان اليوم، كما قال النسابون. وكانوا يدعون صنمًا يسمونه بعلًا.',
        'Enviado a la gente de Baalbek, en el actual Líbano, dicen los genealogistas. Invocaban a un ídolo llamado Ba‘l.',
      ),
      '37:125',
    ),
    books: [b(791, '2/272', 'وكان إرساله إلى أهل بعلبك، غربي دمشق')],
    today: ['jews'],
  },
  {
    id: 'alyasa',
    line: 'israel',
    people: t('Of the Children of Israel, in tradition', 'Des Enfants d’Israël, selon la tradition', 'من بني إسرائيل عند المؤرخين', 'De los Hijos de Israel, en la tradición'),
    lineage: f(
      'disputed',
      t(
        'Son of Akhtub, says Ibn Ishaq. Ibn ‘Asakir gives other names and traces him to Yusuf, son of Ya‘qub.',
        'Fils d’Akhtub, dit Ibn Ishaq. Ibn ‘Asakir donne d’autres noms et le rattache à Yusuf, fils de Ya‘qub.',
        'هو ابن أخطوب كما قال ابن إسحاق. وذكر ابن عساكر أسماء أخرى، ونسبه إلى يوسف بن يعقوب.',
        'Hijo de Ajtub, dice Ibn Ishaq. Ibn ‘Asakir da otros nombres y lo remonta a Yusuf, hijo de Ya‘qub.',
      ),
      '6:86',
      '38:48',
    ),
    from: f(
      'tradition',
      t('His land is not told. Tradition makes him the successor of Ilyas.', 'Sa terre n’est pas mentionnée. La tradition en fait le successeur d’Ilyas.', 'لم تُذكر أرضه. ويقول المؤرخون إنه خلف إلياس.', 'No se dice cuál fue su tierra. La tradición lo hace sucesor de Ilyas.'),
      '38:48',
    ),
    books: [b(804, '2/285', 'هو اليسع بن أخطوب')],
    today: ['jews'],
  },
  {
    id: 'zakariya',
    line: 'israel',
    people: t('Of the Children of Israel, of the family of Ya‘qub', 'Des Enfants d’Israël, de la famille de Ya‘qub', 'من بني إسرائيل، من آل يعقوب', 'De los Hijos de Israel, de la familia de Ya‘qub'),
    lineage: f(
      'disputed',
      t(
        'He prayed for an heir who would inherit from the family of Ya‘qub. Ibn ‘Asakir traces him to Sulayman, son of Dawud, and reports that others say otherwise.',
        'Il pria pour un héritier qui hériterait de la famille de Ya‘qub. Ibn ‘Asakir le rattache à Soulayman, fils de Dawud, et d’autres avis sont rapportés.',
        'دعا ربه أن يهبه وليًّا يرث من آل يعقوب. ونسبه ابن عساكر إلى سليمان بن داود، وقيل غير ذلك.',
        'Pidió un heredero que heredara de la familia de Ya‘qub. Ibn ‘Asakir lo remonta a Sulayman, hijo de Dawud, y se refieren otras opiniones.',
      ),
      '19:6',
    ),
    from: f(
      'quran',
      t(
        'He was the guardian of Maryam and came to her in the place of prayer: in Bayt al-Maqdis (Jerusalem), according to tradition.',
        'Il fut le tuteur de Maryam et venait la voir dans le lieu de prière : à Bayt al-Maqdis (Jérusalem), selon la tradition.',
        'كفل مريم وكان يدخل عليها المحراب، وهو في بيت المقدس كما يقول المؤرخون.',
        'Fue el tutor de Maryam y entraba a verla en el lugar de oración: en Bayt al-Maqdis (Jerusalén), según la tradición.',
      ),
      '3:37',
    ),
    books: [b(914, '2/395', 'وقد قيل غير ذلك في نسبه')],
    today: ['jews'],
  },
  {
    id: 'yahya',
    line: 'israel',
    people: t('Of the Children of Israel, son of Zakariya', 'Des Enfants d’Israël, fils de Zakariya', 'من بني إسرائيل، ابن زكريا', 'De los Hijos de Israel, hijo de Zakariya'),
    lineage: f(
      'hadith',
      t(
        'Son of Zakariya; no one had borne his name before him. The Prophet ﷺ met him with ‘Isa on the night of the Ascension and called them cousins on their mothers’ side.',
        'Fils de Zakariya ; personne n’avait porté ce nom avant lui. Le Prophète ﷺ le rencontra avec ‘Issa la nuit de l’Ascension et les appela cousins par leurs mères.',
        'ابن زكريا، ولم يُسمَّ أحد باسمه من قبل. ولقيه النبي ﷺ مع عيسى ليلة المعراج، وذكر أنهما ابنا خالة.',
        'Hijo de Zakariya; nadie había llevado su nombre antes. El Profeta ﷺ lo encontró con ‘Isa la noche de la Ascensión y los llamó primos por parte de madre.',
      ),
      '19:7',
      'bukhari:3430',
    ),
    from: f(
      'tradition',
      t(
        'The Qur’an does not name his land. He was born to Zakariya, whom tradition places in Bayt al-Maqdis (Jerusalem).',
        'Le Coran ne nomme pas sa terre. Il naquit chez Zakariya, que la tradition place à Bayt al-Maqdis (Jérusalem).',
        'لم يسمّ القرآن أرضه. وهو ابن زكريا الذي كان ببيت المقدس كما يقول المؤرخون.',
        'El Corán no nombra su tierra. Nació de Zakariya, a quien la tradición sitúa en Bayt al-Maqdis (Jerusalén).',
      ),
      '19:12',
    ),
    books: [],
    today: ['jews'],
  },
  {
    id: 'isa',
    line: 'israel',
    people: t('Of the Children of Israel, son of Maryam', 'Des Enfants d’Israël, fils de Maryam', 'من بني إسرائيل، ابن مريم', 'De los Hijos de Israel, hijo de Maryam'),
    lineage: f(
      'quran',
      t(
        'He has no father. His mother Maryam was the daughter of ‘Imran; Ibn Kathir says that no one disputes that she descends from Dawud.',
        'Il n’a pas de père. Sa mère Maryam était la fille de ‘Imran ; Ibn Kathir dit que nul ne conteste qu’elle descend de Dawud.',
        'لا أب له. وأمه مريم ابنة عمران، وذكر ابن كثير أنه لا خلاف في أنها من سلالة داود.',
        'No tiene padre. Su madre, Maryam, era hija de ‘Imran; Ibn Kazir dice que nadie discute que ella desciende de Dawud.',
      ),
      '3:45',
      '3:47',
      '66:12',
    ),
    from: f(
      'quran',
      t(
        'Born beside the trunk of a palm tree, in a remote place: Bethlehem, according to tradition. He was sent to the Children of Israel.',
        'Né près du tronc d’un palmier, en un lieu éloigné : Bethléem, selon la tradition. Il fut envoyé aux Enfants d’Israël.',
        'وُلد عند جذع النخلة في مكان قصيّ، وهو بيت لحم كما يقول المؤرخون. وأُرسل إلى بني إسرائيل.',
        'Nació junto al tronco de una palmera, en un lugar apartado: Belén, según la tradición. Fue enviado a los Hijos de Israel.',
      ),
      '19:22',
      '19:23',
      '3:49',
    ),
    books: [b(937, '2/418', 'ولا خلاف أنها من سلالة داود')],
    today: ['christians', 'jews'],
  },
  {
    id: 'yunus',
    line: 'unsure',
    people: t('Sent to a people who believed', 'Envoyé à un peuple qui crut', 'أُرسل إلى قوم آمنوا', 'Enviado a un pueblo que creyó'),
    lineage: f(
      'hadith',
      t(
        'The Prophet ﷺ named him Yunus son of Matta. The rest of his lineage is not told.',
        'Le Prophète ﷺ l’a nommé Younous fils de Matta. Le reste de sa lignée n’est pas mentionné.',
        'سمّاه النبي ﷺ يونس بن متى، ولم يُذكر بقية نسبه.',
        'El Profeta ﷺ lo nombró Yunus hijo de Matta. El resto de su linaje no se cuenta.',
      ),
      'bukhari:3395',
      '37:139',
    ),
    from: f(
      'tradition',
      t(
        'He was sent to a hundred thousand people or more. Commentators name Nineveh, in the land of Mosul, in Iraq.',
        'Il fut envoyé à cent mille personnes ou plus. Les commentateurs nomment Ninive, dans la région de Mossoul, en Irak.',
        'أُرسل إلى مائة ألف أو يزيدون. وقال أهل التفسير إنهم أهل نينوى من أرض الموصل بالعراق.',
        'Fue enviado a cien mil personas o más. Los comentaristas nombran Nínive, en la región de Mosul, en Irak.',
      ),
      '37:147',
      '10:98',
    ),
    books: [b(536, '2/17', 'من أرض الموصل')],
  },
  {
    id: 'dhulkifl',
    line: 'unsure',
    people: t('Not known for certain', 'Non connu avec certitude', 'غير معروف على وجه اليقين', 'No se conoce con certeza'),
    lineage: f(
      'disputed',
      t(
        'Many say that he is Bishr, a son of Ayyub; Ibn Kathir reports this without confirming it. Scholars also differ on whether he was a prophet or a righteous man. Ibn Kathir holds the first view, since the Qur’an names him among prophets.',
        'Beaucoup disent qu’il est Bichr, un fils d’Ayyub ; Ibn Kathir le rapporte sans le confirmer. Les savants divergent aussi : prophète ou homme vertueux. Ibn Kathir retient le premier avis, car le Coran le nomme parmi des prophètes.',
        'يزعم كثير من الناس أنه بشر بن أيوب، ونقل ابن كثير ذلك ولم يجزم به. واختُلف أيضًا: أنبي هو أم رجل صالح؟ واختار ابن كثير أنه نبي، لأن القرآن قرنه بالأنبياء.',
        'Muchos dicen que es Bishr, un hijo de Ayyub; Ibn Kazir lo refiere sin confirmarlo. Los sabios difieren también en si fue profeta u hombre virtuoso. Ibn Kazir prefiere lo primero, pues el Corán lo nombra entre profetas.',
      ),
      '21:85',
      '38:48',
    ),
    from: f('disputed', t('Neither his land nor his time is told.', 'Ni sa terre ni son époque ne sont mentionnées.', 'لم تُذكر أرضه ولا زمانه.', 'No se dice cuál fue su tierra ni su época.'), '21:85'),
    books: [b(519, '1/515', 'بشر بن أيوب، وهو الذي يزعم كثير من الناس أنه ذو الكفل')],
  },
  {
    id: 'muhammad',
    line: 'last',
    people: t('An Arab, of Quraysh, for all peoples', 'Un Arabe, de Quraysh, pour tous les peuples', 'عربي من قريش، أُرسل إلى الناس كافة', 'Un árabe, de Quraysh, para todos los pueblos'),
    lineage: f(
      'hadith',
      t(
        'He said that he was chosen from Banu Hashim, they from Quraysh, Quraysh from Kinanah, and Kinanah from the children of Ismail. No one disputes that his ancestor ‘Adnan descends from Ismail; how many fathers stand between them is disputed.',
        'Il a dit avoir été choisi parmi les Banu Hachim, eux parmi Quraysh, Quraysh parmi Kinanah, et Kinanah parmi les enfants d’Ismaïl. Nul ne conteste que son ancêtre ‘Adnan descend d’Ismaïl ; le nombre de pères entre eux est discuté.',
        'أخبر ﷺ أن الله اصطفاه من بني هاشم، واصطفاهم من قريش، وقريشًا من كنانة، وكنانة من ولد إسماعيل. ولا خلاف أن جده عدنان من ذرية إسماعيل، وإنما اختُلف في عدد الآباء بينهما.',
        'Dijo que fue elegido de entre los Banu Hashim, ellos de Quraysh, Quraysh de Kinanah, y Kinanah de los hijos de Ismail. Nadie discute que su antepasado ‘Adnan desciende de Ismail; se discute cuántos padres hay entre ambos.',
      ),
      'muslim:2276',
    ),
    from: f(
      'hadith',
      t(
        'Mecca, his town. He received the revelation at forty, stayed thirteen more years, then went to Medina, where he lived ten years and died.',
        'La Mecque, sa ville. Il reçut la révélation à quarante ans, y resta treize ans encore, puis partit à Médine, où il vécut dix ans et mourut.',
        'مكة بلده. أُنزل عليه وهو ابن أربعين، فمكث بها ثلاث عشرة سنة، ثم هاجر إلى المدينة فمكث بها عشر سنين حتى توفي ﷺ.',
        'La Meca, su ciudad. Recibió la revelación a los cuarenta años, permaneció trece años más y luego fue a Medina, donde vivió diez años y murió.',
      ),
      'bukhari:3851',
    ),
    note: f(
      'quran',
      t(
        'His message has no people of its own: he was sent to all humankind, as a mercy to the worlds.',
        'Son message n’est pas celui d’un seul peuple : il fut envoyé à toute l’humanité, miséricorde pour les mondes.',
        'ليست رسالته لقوم دون قوم: فقد أُرسل إلى الناس كافة، رحمة للعالمين.',
        'Su mensaje no es de un solo pueblo: fue enviado a toda la humanidad, como misericordia para los mundos.',
      ),
      '34:28',
      '21:107',
    ),
    books: [b(1304, '3/203', 'لا خلاف أن عدنان من سلالة إسماعيل')],
    today: ['arabs'],
  },
]

export const originOf = new Map(PROPHET_ORIGINS.map((o) => [o.id, o]))

/** What the Qur'an and the hadith say about prophets and peoples. Shown first. */
export const ORIGIN_RULES: { id: string; title: L4; fact: Fact & { t: L4 } }[] = [
  {
    id: 'nations',
    title: t('Every nation had a messenger', 'Chaque nation eut un messager', 'لكل أمة رسول', 'Cada nación tuvo un mensajero'),
    fact: f(
      'quran',
      t(
        'The twenty-five named in the Qur’an are not all. There are messengers Allah has not told us about.',
        'Les vingt-cinq que nomme le Coran ne sont pas tous. Il est des messagers dont Allah ne nous a pas parlé.',
        'ليس الخمسة والعشرون المذكورون في القرآن كل الأنبياء، فمن الرسل من لم يقصصه الله علينا.',
        'Los veinticinco que nombra el Corán no son todos. Hay mensajeros de los que Allah no nos ha hablado.',
      ),
      '16:36',
      '4:164',
    ),
  },
  {
    id: 'language',
    title: t('In the language of his people', 'Dans la langue de son peuple', 'بلسان قومه', 'En la lengua de su pueblo'),
    fact: f(
      'quran',
      t(
        'Each messenger spoke the language of his people, to make things clear to them.',
        'Chaque messager parla la langue de son peuple, pour lui rendre les choses claires.',
        'أُرسل كل رسول بلسان قومه ليبيّن لهم.',
        'Cada mensajero habló la lengua de su pueblo, para explicarle las cosas con claridad.',
      ),
      '14:4',
    ),
  },
  {
    id: 'line',
    title: t('A line, and no privilege', 'Une lignée, sans privilège', 'ذرية بلا محاباة', 'Un linaje, sin privilegio'),
    fact: f(
      'quran',
      t(
        'Prophethood was placed among the descendants of Nuh and Ibrahim. Yet when Ibrahim asked for his descendants, he was told that the covenant does not cover wrongdoers.',
        'La prophétie fut placée dans la descendance de Nuh et d’Ibrahim. Mais quand Ibrahim pria pour ses descendants, il lui fut dit que l’engagement ne couvre pas les injustes.',
        'جُعلت النبوة في ذرية نوح وإبراهيم. ولما سأل إبراهيم لذريته قيل له إن العهد لا ينال الظالمين.',
        'La profecía se puso en la descendencia de Nuh y de Ibrahim. Pero cuando Ibrahim pidió por sus descendientes, se le dijo que el pacto no alcanza a los injustos.',
      ),
      '57:26',
      '2:124',
    ),
  },
  {
    id: 'brothers',
    title: t('Brothers in one religion', 'Frères dans une seule religion', 'إخوة ودينهم واحد', 'Hermanos en una sola religión'),
    fact: f(
      'hadith',
      t(
        'The Prophet ﷺ said that the prophets are brothers from one father: their mothers differ and their religion is one. Muslims make no distinction between them.',
        'Le Prophète ﷺ a dit que les prophètes sont frères d’un même père : leurs mères diffèrent et leur religion est une. Les musulmans ne font pas de différence entre eux.',
        'أخبر النبي ﷺ أن الأنبياء إخوة لعلات، أمهاتهم شتى ودينهم واحد. والمسلمون لا يفرقون بين أحد منهم.',
        'El Profeta ﷺ dijo que los profetas son hermanos de un mismo padre: sus madres difieren y su religión es una. Los musulmanes no hacen distinción entre ellos.',
      ),
      'bukhari:3443',
      '2:285',
    ),
  },
]

/** For the checkers. */
export const ORIGIN_REFS: { where: string; r: Ref[] }[] = [
  ...PROPHET_ORIGINS.flatMap((o) => (['lineage', 'from', 'note'] as const).flatMap((k) => (o[k] ? [{ where: `origins/${o.id}/${k}`, r: o[k].r ?? [] }] : []))),
  ...ORIGIN_RULES.map((x) => ({ where: `origins/rule/${x.id}`, r: x.fact.r ?? [] })),
]
export const ORIGIN_BOOKS: { where: string; ar: string; at: [number, number] }[] = PROPHET_ORIGINS.flatMap((o) =>
  o.books.map((x) => ({ where: `origins/${o.id}`, ar: x.ar, at: [BIDAYA_BOOK, x.at] as [number, number] })),
)
