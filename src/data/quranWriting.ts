// How the Qur'an was written without dots or vowel signs, who added the marks, and how the text was preserved.
// Sister of hadithScience.ts. Hadith quotes are copied from the hadith they cite; quotes from the classical books
// are copied from the page they name. Both are checked by `npm run verify:duas`. No verse is typed here: the page
// loads it from the Mushaf. Statements about manuscripts and printing carry no level, only their source.
import type { L4, Level, Ref } from './types'
import type { Supplication } from './duas'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })

/** A sentence copied from a classical book, with the page it comes from (numbering of shamela.ws). */
export interface BookQuote {
  id: string
  ar: string
  meaning: L4
  /** Key of BOOKS in sources.ts. */
  book: string
  /** Book and page on shamela.ws. */
  at: [book: number, page: number]
  /** Page of the printed edition. */
  p: string
}

/** A study or a page of a scientific body. */
export interface Paper {
  label: string
  url: string
}

export interface QwPoint {
  id: string
  title: L4
  text: L4
  /** Absent for modern findings (manuscripts, printing), which come from no religious source. */
  l?: Level
  r: Ref[]
  quotes?: Supplication[]
  books?: BookQuote[]
  papers?: Paper[]
  /** A page of this site that says more. */
  more?: { href: string; label: L4 }
}

const Q = (id: string, ar: string, r: Ref, meaning: L4): Supplication => ({ id, ar, r: [r], l: 'hadith', meaning })

/** Verses offered for the illustration: short, about the revelation itself. */
export const STAGE_VERSES: { r: Ref; name: L4 }[] = [
  { r: '96:1', name: t('The first revealed (96:1)', 'Le premier révélé (96:1)', 'أول ما نزل (96:1)', 'La primera revelada (96:1)') },
  { r: '97:1', name: t('The Night of Decree (97:1)', 'La Nuit du Destin (97:1)', 'ليلة القدر (97:1)', 'La Noche del Decreto (97:1)') },
  { r: '112:1', name: t('God is One (112:1)', 'Dieu est Un (112:1)', 'التوحيد (112:1)', 'Dios es Uno (112:1)') },
]

export const STAGES: { id: string; when: L4; title: L4; text: L4; alt: L4 }[] = [
  {
    id: 'bare',
    when: t('First copies', 'Premières copies', 'المصاحف الأولى', 'Primeras copias'),
    title: t('Bare letters', 'Des lettres nues', 'حروف مجردة', 'Letras desnudas'),
    text: t(
      'No vowels, and few or no dots. One shape can stand for several letters. Readers already knew the words by heart: the page reminded them, it did not teach them.',
      'Pas de voyelles, et peu ou pas de points. Une même forme peut valoir plusieurs lettres. Les lecteurs savaient déjà les mots par cœur : la page les rappelait, elle ne les enseignait pas.',
      'لا حركات فيها، ونقطها قليل أو معدوم، والصورة الواحدة تحتمل عدة حروف. وكان القارئ يحفظ الكلمات من قبل، فالصفحة تذكّره ولا تعلّمه.',
      'Sin vocales y con pocos puntos o ninguno. Una misma forma puede valer por varias letras. Los lectores ya sabían las palabras de memoria: la página las recordaba, no las enseñaba.',
    ),
    alt: t('The verse in bare letters, without dots or vowels', 'Le verset en lettres nues, sans points ni voyelles', 'الآية بحروف مجردة من النقط والشكل', 'La aleya en letras desnudas, sin puntos ni vocales'),
  },
  {
    id: 'vowels',
    when: t('Basra, before 69 AH (688)', 'Bassora, avant 69 H (688)', 'البصرة، قبل 69هـ', 'Basora, antes de 69 H (688)'),
    title: t('Coloured dots for the vowels', 'Des points de couleur pour les voyelles', 'نقط ملونة للحركات', 'Puntos de color para las vocales'),
    text: t(
      'Abu al-Aswad al-Du’ali. A dot above the letter is “a”, below it “i”, in front of it “u”; two dots add the final “n”. Another ink, so that nobody takes them for the text.',
      'Abu al-Aswad ad-Du’ali. Un point au-dessus de la lettre vaut « a », au-dessous « i », devant elle « ou » ; deux points ajoutent le « n » final. Une autre encre, pour que nul ne les prenne pour le texte.',
      'أبو الأسود الدؤلي: النقطة فوق الحرف فتحة، وتحته كسرة، وأمامه ضمة، والنقطتان تنوين. وكانت بلون غير لون المداد حتى لا تختلط بالنص.',
      'Abu al-Aswad ad-Du’ali. Un punto sobre la letra es «a», debajo «i», delante «u»; dos puntos añaden la «n» final. Con otra tinta, para que nadie los tome por el texto.',
    ),
    alt: t('The same letters with red dots for the vowels', 'Les mêmes lettres avec des points rouges pour les voyelles', 'الحروف نفسها مع نقط حمراء للحركات', 'Las mismas letras con puntos rojos para las vocales'),
  },
  {
    id: 'letters',
    when: t('Iraq, 65–86 AH (685–705)', 'Irak, 65–86 H (685–705)', 'العراق، 65–86هـ', 'Irak, 65–86 H (685–705)'),
    title: t('Dots on the letters', 'Des points sur les lettres', 'نقط الإعجام على الحروف', 'Puntos en las letras'),
    text: t(
      'Nasr ibn ‘Asim and Yahya ibn Ya‘mar, as the reports tell. Marks in the ink of the text now separate b, t, th, n and y, or h, j and kh.',
      'Nasr ibn ‘Asim et Yahya ibn Ya‘mar, d’après les récits. Des marques de l’encre du texte séparent désormais b, t, th, n et y, ou h, j et kh.',
      'نصر بن عاصم ويحيى بن يعمر كما جاء في الروايات. صارت علامات بمداد النص نفسه تفرّق بين الباء والتاء والثاء والنون والياء، وبين الجيم والحاء والخاء.',
      'Nasr ibn ‘Asim y Yahya ibn Ya‘mar, según los relatos. Unas marcas con la tinta del texto separan ya b, t, th, n e y, o h, y y j.',
    ),
    alt: t('The letters with their dots, and red dots for the vowels', 'Les lettres avec leurs points, et des points rouges pour les voyelles', 'الحروف منقوطة مع نقط حمراء للحركات', 'Las letras con sus puntos, y puntos rojos para las vocales'),
  },
  {
    id: 'today',
    when: t('From the 2nd century AH (8th century)', 'À partir du IIe siècle H (VIIIe siècle)', 'من القرن الثاني الهجري', 'Desde el siglo II H (siglo VIII)'),
    title: t('The signs of today', 'Les signes d’aujourd’hui', 'علامات اليوم', 'Los signos de hoy'),
    text: t(
      'Al-Khalil ibn Ahmad replaces the coloured dots with small letters: a flat alif for “a”, a small waw for “u”, a ya for “i”. Signs for pauses come later.',
      'Al-Khalil ibn Ahmad remplace les points de couleur par de petites lettres : un alif couché pour « a », un petit waw pour « ou », un ya pour « i ». Les signes de pause viendront plus tard.',
      'جعل الخليل بن أحمد مكان النقط الملونة حروفًا صغيرة: ألفًا مبطوحة للفتحة، وواوًا صغيرة للضمة، وياءً للكسرة. ثم جاءت علامات الوقف بعد ذلك.',
      'Al-Jalil ibn Ahmad cambia los puntos de color por letras pequeñas: un alif tumbado para «a», un waw pequeño para «u», una ya para «i». Los signos de pausa llegan después.',
    ),
    alt: t('The verse as printed today', 'Le verset tel qu’on l’imprime aujourd’hui', 'الآية كما تُطبع اليوم', 'La aleya tal como se imprime hoy'),
  },
]

/** In the Maghreb the dots of fa and qaf are placed differently to this day. */
export const MAGHREB: QwPoint = {
  id: 'maghreb',
  title: t('In Morocco, the dots are not in the same place', 'Au Maroc, les points ne sont pas au même endroit', 'في المغرب موضع النقط مختلف', 'En Marruecos, los puntos no están en el mismo sitio'),
  text: t(
    'In the East, fa has one dot above and qaf has two. In the Maghreb, fa has its dot below and qaf has one dot above. Al-Dani, who lived in al-Andalus, noted it a thousand years ago; Maghribi script still writes them this way.',
    'En Orient, le fa porte un point au-dessus et le qaf deux. Au Maghreb, le fa a son point au-dessous et le qaf un seul au-dessus. Ad-Dani, qui vivait en al-Andalus, le notait il y a mille ans ; l’écriture maghribi les trace encore ainsi.',
    'أهل المشرق ينقطون الفاء بواحدة من فوق والقاف باثنتين، وأهل المغرب ينقطون الفاء من تحت والقاف بواحدة من فوق. ذكر ذلك أبو عمرو الداني الأندلسي قبل ألف سنة، وما زال الخط المغربي يكتبهما كذلك.',
    'En Oriente, la fa lleva un punto encima y la qaf dos. En el Magreb, la fa lleva el punto debajo y la qaf uno solo encima. Ad-Dani, que vivía en al-Ándalus, lo anotó hace mil años; la escritura magrebí aún las traza así.',
  ),
  l: 'tradition',
  r: ['book:muhkam', 'book:maghribi'],
  books: [
    {
      id: 'faqaf',
      ar: 'أهل المشرق ينقطون الفاء بواحدة من فوقها والقاف باثنين من فوقها، وأهل المغرب ينقطون الفاء بواحدة من تحتها والقاف بواحدة من فوقها، وكلهم أراد الفرق بينهما بذلك',
      meaning: t(
        'The people of the East put one dot above fa and two above qaf; the people of the Maghreb put one below fa and one above qaf. All of them meant to tell the two apart.',
        'Les gens d’Orient mettent un point au-dessus du fa et deux au-dessus du qaf ; ceux du Maghreb en mettent un au-dessous du fa et un au-dessus du qaf. Tous ont voulu les distinguer.',
        'اختلفت المواضع، والغاية واحدة: التفريق بين الحرفين.',
        'La gente de Oriente pone un punto sobre la fa y dos sobre la qaf; la del Magreb pone uno debajo de la fa y uno encima de la qaf. Todos quisieron distinguirlas.',
      ),
      book: 'muhkam',
      at: [5552, 37],
      p: '37',
    },
  ],
}

/** The signs of al-Khalil and the letter each one comes from. */
export const SIGNS: { sign: string; below?: boolean; name: L4; from: L4 }[] = [
  { sign: 'ـَ', name: t('Fatha, “a”', 'Fatha, « a »', 'الفتحة', 'Fatha, «a»'), from: t('an alif laid flat above the letter', 'un alif couché au-dessus de la lettre', 'ألف مبطوحة فوق الحرف', 'un alif tumbado sobre la letra') },
  { sign: 'ـُ', name: t('Damma, “u”', 'Damma, « ou »', 'الضمة', 'Damma, «u»'), from: t('a small waw above the letter', 'un petit waw au-dessus de la lettre', 'واو صغيرة فوق الحرف', 'un waw pequeño sobre la letra') },
  { sign: 'ـِ', below: true, name: t('Kasra, “i”', 'Kasra, « i »', 'الكسرة', 'Kasra, «i»'), from: t('a ya below the letter', 'un ya au-dessous de la lettre', 'ياء تحت الحرف', 'una ya debajo de la letra') },
  { sign: 'ـّ', name: t('Shadda, a doubled letter', 'Chadda, lettre doublée', 'الشدة', 'Shadda, letra doblada'), from: t('the start of the word shadid, “strong”', 'le début du mot chadid, « fort »', 'أول كلمة «شديد»', 'el comienzo de la palabra shadid, «fuerte»') },
  { sign: 'ـْ', name: t('Sukun, no vowel', 'Soukoun, sans voyelle', 'السكون', 'Sukun, sin vocal'), from: t('the first letter of khafif, “light”', 'la première lettre de khafif, « léger »', 'أول كلمة «خفيف»', 'la primera letra de jafif, «ligero»') },
  { sign: 'ـٌ', name: t('Tanwin, final “n”', 'Tanwin, « n » final', 'التنوين', 'Tanwin, «n» final'), from: t('the sign of the vowel written twice', 'le signe de la voyelle écrit deux fois', 'علامة الحركة مكررة', 'el signo de la vocal escrito dos veces') },
]
export const SIGNS_REFS: Ref[] = ['book:muhkam', 'book:nahhas']

/** Who added the marks, in order. */
export const WHO: (QwPoint & { when: L4 })[] = [
  {
    id: 'before',
    when: t('Before the marks', 'Avant les signes', 'قبل العلامات', 'Antes de los signos'),
    title: t('Why the first copies were bare', 'Pourquoi les premières copies étaient nues', 'لماذا كانت المصاحف الأولى مجردة', 'Por qué las primeras copias estaban desnudas'),
    text: t(
      'Arabic was then written mostly without dots. They existed, but were rarely used: a receipt from Egypt dated 22 AH (643), the papyrus PERF 558, already has some. Al-Dani gives a second reason: the Companions left the copies bare to keep room for the ways of reciting that God had allowed.',
      'L’arabe s’écrivait alors le plus souvent sans points. Ils existaient, mais servaient peu : un reçu d’Égypte daté de 22 H (643), le papyrus PERF 558, en porte déjà quelques-uns. Ad-Dani donne une seconde raison : les Compagnons ont laissé les copies nues pour garder la place des récitations que Dieu avait permises.',
      'كانت العربية تُكتب يومئذ بلا نقط في الغالب. وكان النقط معروفًا لكنه قليل الاستعمال، ففي بردية من مصر مؤرخة بسنة 22هـ بعض الحروف المنقوطة. وذكر الداني سببًا آخر: أن الصحابة جردوا المصاحف ليبقى فيها متسع للقراءات التي أذن الله بها.',
      'El árabe se escribía entonces casi siempre sin puntos. Existían, pero se usaban poco: un recibo de Egipto fechado en 22 H (643), el papiro PERF 558, ya lleva algunos. Ad-Dani da otra razón: los Compañeros dejaron las copias desnudas para dar cabida a las recitaciones que Dios había permitido.',
    ),
    l: 'tradition',
    r: ['book:muhkam', 'book:perf'],
    books: [
      {
        id: 'room',
        ar: 'وإنما أخلى الصدر منهم المصاحف من ذلك ومن الشكل من حيث أرادوا الدلالة على بقاء السعة في اللغات والفسحة في القراءات التي أذن الله تعالى لعباده في الأخذ بها',
        meaning: t(
          'The first of them left the copies free of dots and vowels only because they wished to show that the breadth of dialects remained, and the latitude in the recitations that God the Most High allowed His servants to take.',
          'Les premiers d’entre eux n’ont laissé les copies sans points ni voyelles que pour montrer que demeuraient l’étendue des parlers et la latitude des récitations que Dieu le Très-Haut a permises à Ses serviteurs.',
          'تركوا المصاحف مجردة لتبقى السعة في القراءات الثابتة.',
          'Los primeros de ellos dejaron las copias sin puntos ni vocales solo para mostrar que seguían en pie la amplitud de los dialectos y la holgura de las recitaciones que Dios Altísimo permitió a Sus siervos.',
        ),
        book: 'muhkam',
        at: [5552, 3],
        p: '3',
      },
    ],
  },
  {
    id: 'aswad',
    when: t('d. 69 AH (688)', 'm. 69 H (688)', 'ت 69هـ', 'm. 69 H (688)'),
    title: t('Abu al-Aswad al-Du’ali: the vowels', 'Abu al-Aswad ad-Du’ali : les voyelles', 'أبو الأسود الدؤلي: الحركات', 'Abu al-Aswad ad-Du’ali: las vocales'),
    text: t(
      'Many new Muslims did not speak Arabic, and mistakes spread. Ziyad, governor of Basra, asked Abu al-Aswad for signs; he refused. Then he heard a man read verse 9:3 with one wrong vowel. “God and His Messenger are free of the idolaters” became “God is free of the idolaters and of His Messenger”. He accepted at once, chose a scribe and dictated this rule.',
      'Beaucoup de nouveaux musulmans ne parlaient pas arabe, et les fautes se répandaient. Ziyad, gouverneur de Bassora, demanda des signes à Abu al-Aswad ; il refusa. Puis il entendit un homme lire le verset 9:3 avec une seule voyelle fausse. « Dieu et Son Messager désavouent les polythéistes » devenait « Dieu désavoue les polythéistes et Son Messager ». Il accepta aussitôt, choisit un scribe et lui dicta cette règle.',
      'دخل في الإسلام كثير ممن لا يتكلم العربية ففشا اللحن. فطلب زياد والي البصرة من أبي الأسود أن يضع للناس علامات فأبى. ثم سمع رجلًا يقرأ الآية 9:3 بكسر لام «ورسوله»، فصار المعنى أن الله بريء من رسوله، فاستعظم ذلك وأجاب من فوره، واختار كاتبًا وأملى عليه هذه القاعدة.',
      'Muchos nuevos musulmanes no hablaban árabe y los errores se extendían. Ziyad, gobernador de Basora, pidió signos a Abu al-Aswad, que se negó. Luego oyó a un hombre leer la aleya 9:3 con una sola vocal equivocada. «Dios y Su Mensajero se desentienden de los idólatras» pasaba a ser «Dios se desentiende de los idólatras y de Su Mensajero». Aceptó al instante, eligió a un escriba y le dictó esta regla.',
    ),
    l: 'tradition',
    r: ['9:3', 'book:muhkam', 'book:fihrist'],
    books: [
      {
        id: 'rule',
        ar: 'خذ المصحف وصبغًا يخالف لون المداد، فإذا فتحت شفتي فانقط واحدة فوق الحرف، وإذا ضممتهما فاجعل النقطة إلى جانب الحرف، وإذا كسرتهما فاجعل النقطة في أسفله، فإن أتبعت شيئًا من هذه الحركات غنة فانقط نقطتين',
        meaning: t(
          'Take the Mushaf and a dye that differs from the colour of the ink. When I open my lips, put one dot above the letter; when I round them, put the dot beside the letter; when I draw them down, put it below. If I follow any of these with a nasal sound, put two dots.',
          'Prends le Mushaf et une teinture d’une autre couleur que l’encre. Quand j’ouvre les lèvres, mets un point au-dessus de la lettre ; quand je les arrondis, mets le point à côté de la lettre ; quand je les abaisse, mets-le au-dessous. Si je fais suivre l’un de ces sons d’une nasale, mets deux points.',
          'فتح الشفتين علامته نقطة فوق الحرف، وضمهما نقطة إلى جانبه، وكسرهما نقطة تحته، والتنوين نقطتان.',
          'Toma el Mushaf y un tinte de color distinto al de la tinta. Cuando abra los labios, pon un punto sobre la letra; cuando los redondee, pon el punto al lado de la letra; cuando los baje, ponlo debajo. Si a uno de estos sonidos le sigue uno nasal, pon dos puntos.',
        ),
        book: 'muhkam',
        at: [5552, 4],
        p: '4',
      },
    ],
  },
  {
    id: 'nasr',
    when: t('Under ‘Abd al-Malik (65–86 AH, 685–705)', 'Sous ‘Abd al-Malik (65–86 H, 685–705)', 'في خلافة عبد الملك (65–86هـ)', 'Bajo ‘Abd al-Malik (65–86 H, 685–705)'),
    title: t('Nasr ibn ‘Asim and Yahya ibn Ya‘mar: the letters', 'Nasr ibn ‘Asim et Yahya ibn Ya‘mar : les lettres', 'نصر بن عاصم ويحيى بن يعمر: الحروف', 'Nasr ibn ‘Asim y Yahya ibn Ya‘mar: las letras'),
    text: t(
      'In Iraq, readers began to confuse letters of the same shape. Al-Hajjaj, the governor, asked his scribes for marks to tell them apart. Reports do not agree on who was first: some name Nasr, others Yahya, others ‘Abdullah ibn Abi Ishaq, all of Basra. They also use one word, naqt, for both kinds of dots. Al-Dani thinks Yahya and Nasr were the first to dot copies for the public, after learning it from Abu al-Aswad.',
      'En Irak, des lecteurs se mirent à confondre les lettres de même forme. Al-Hajjaj, le gouverneur, demanda à ses scribes des marques pour les distinguer. Les récits ne s’accordent pas sur le premier : les uns nomment Nasr, d’autres Yahya, d’autres ‘Abdullah ibn Abi Ishaq, tous de Bassora. Ils emploient aussi un seul mot, naqt, pour les deux sortes de points. Ad-Dani pense que Yahya et Nasr furent les premiers à ponctuer des copies pour le public, après l’avoir appris d’Abu al-Aswad.',
      'كثر في العراق الخلط بين الحروف المتشابهة، فطلب الحجاج من كتّابه علامات تفرّق بينها. واختلفت الروايات في أول من فعل: فقيل نصر، وقيل يحيى، وقيل عبد الله بن أبي إسحاق، وكلهم من البصرة. وتستعمل الروايات كلمة «النقط» للنوعين معًا. ورأى الداني أن يحيى ونصرًا أول من نقط المصاحف للناس، وأخذا ذلك عن أبي الأسود.',
      'En Irak, los lectores empezaron a confundir las letras de la misma forma. Al-Hayyay, el gobernador, pidió a sus escribas marcas para distinguirlas. Los relatos no coinciden en quién fue el primero: unos nombran a Nasr, otros a Yahya, otros a ‘Abdullah ibn Abi Ishaq, todos de Basora. Además usan una sola palabra, naqt, para las dos clases de puntos. Ad-Dani piensa que Yahya y Nasr fueron los primeros en puntuar copias para el público, tras aprenderlo de Abu al-Aswad.',
    ),
    l: 'disputed',
    r: ['book:wafayat', 'book:muhkam', 'book:masahif', 'book:burhan'],
    books: [
      {
        id: 'hajjaj',
        ar: 'ففزع الحجاج بن يوسف الثقفي إلى كتابه وسألهم أن يضعوا لهذه الحروف المشتبهة علامات، فيقال: إن نصر بن عاصم قام بذلك فوضع النقط أفرادًا وأزواجًا وخالف بين أماكنها',
        meaning: t(
          'Al-Hajjaj ibn Yusuf al-Thaqafi turned to his scribes and asked them to make signs for these letters that look alike. It is said that Nasr ibn ‘Asim did so: he set dots, single and in pairs, and varied their places.',
          'Al-Hajjaj ibn Yusuf ath-Thaqafi se tourna vers ses scribes et leur demanda des signes pour ces lettres qui se ressemblent. On dit que Nasr ibn ‘Asim s’en chargea : il mit des points, seuls ou par deux, et varia leurs places.',
          'طلب الحجاج علامات للحروف المتشابهة، ويُروى أن نصر بن عاصم هو الذي وضعها.',
          'Al-Hayyay ibn Yusuf az-Zaqafi acudió a sus escribas y les pidió signos para estas letras que se parecen. Se dice que Nasr ibn ‘Asim lo hizo: puso puntos, sueltos y en parejas, y varió sus lugares.',
        ),
        book: 'wafayat',
        at: [1000, 504],
        p: '2/32',
      },
      {
        id: 'first',
        ar: 'يحتمل أن يكون يحيى ونصر أول من نقطاها للناس بالبصرة وأخذا ذلك عن أبي الأسود إذ كان السابق إلى ذلك والمبتدئ به',
        meaning: t(
          'It may be that Yahya and Nasr were the first to dot them for the people in Basra, and that they took this from Abu al-Aswad, since he was the one who came before and began it.',
          'Il se peut que Yahya et Nasr aient été les premiers à les ponctuer pour les gens de Bassora, et qu’ils l’aient pris d’Abu al-Aswad, puisqu’il les avait précédés et avait commencé.',
          'جمع الداني بين الروايات: البدء لأبي الأسود، والنشر بين الناس ليحيى ونصر.',
          'Puede ser que Yahya y Nasr fueran los primeros en puntuarlas para la gente de Basora, y que lo tomaran de Abu al-Aswad, pues él se adelantó y lo empezó.',
        ),
        book: 'muhkam',
        at: [5552, 6],
        p: '6',
      },
    ],
  },
  {
    id: 'khalil',
    when: t('c. 100–170 AH (718–786)', 'v. 100–170 H (718–786)', 'نحو 100–170هـ', 'h. 100–170 H (718–786)'),
    title: t('Al-Khalil ibn Ahmad: the signs of today', 'Al-Khalil ibn Ahmad : les signes d’aujourd’hui', 'الخليل بن أحمد: علامات اليوم', 'Al-Jalil ibn Ahmad: los signos de hoy'),
    text: t(
      'Two sets of dots on one page were easy to confuse. Al-Khalil, author of the first Arabic dictionary, drew the vowels as small letters instead. His signs were first used in books of poetry and language. In the Mushaf the coloured dots stayed for centuries: al-Dani (d. 444 AH, 1053) still preferred them.',
      'Deux séries de points sur une même page se confondaient vite. Al-Khalil, auteur du premier dictionnaire arabe, dessina plutôt les voyelles comme de petites lettres. Ses signes servirent d’abord dans les livres de poésie et de langue. Dans le Mushaf, les points de couleur restèrent des siècles : ad-Dani (m. 444 H, 1053) les préférait encore.',
      'كان من السهل أن يختلط نوعان من النقط في صفحة واحدة. فرسم الخليل، صاحب أول معجم عربي، الحركات حروفًا صغيرة. واستُعملت علاماته أولًا في كتب الشعر واللغة، وبقيت النقط الملونة في المصاحف قرونًا، وكان الداني (ت 444هـ) ما يزال يفضلها.',
      'Dos clases de puntos en una misma página se confundían pronto. Al-Jalil, autor del primer diccionario árabe, dibujó las vocales como letras pequeñas. Sus signos se usaron primero en libros de poesía y de lengua. En el Mushaf los puntos de color duraron siglos: ad-Dani (m. 444 H, 1053) aún los prefería.',
    ),
    l: 'tradition',
    r: ['book:nahhas', 'book:muhkam'],
    books: [
      {
        id: 'shapes',
        ar: 'الشكل الذي في الكتب من عمل الخليل، وهو مأخوذ من صور الحروف، فالضمة واو صغيرة الصورة في أعلى الحرف لئلا تلتبس بالواو المكتوبة، والكسرة ياء تحت الحرف، والفتحة ألف مبطوحة فوق الحرف',
        meaning: t(
          'The vowel signs found in books are the work of al-Khalil. They are taken from the shapes of the letters: damma is a small waw above the letter, so that it is not confused with the written waw; kasra is a ya below the letter; fatha is an alif laid flat above the letter.',
          'Les signes des voyelles que l’on trouve dans les livres sont l’œuvre d’al-Khalil. Ils viennent de la forme des lettres : la damma est un petit waw au-dessus de la lettre, pour ne pas la confondre avec le waw écrit ; la kasra est un ya au-dessous de la lettre ; la fatha est un alif couché au-dessus de la lettre.',
          'كل حركة صورة مصغرة للحرف الذي يناسبها: الواو للضمة، والياء للكسرة، والألف للفتحة.',
          'Los signos de las vocales que hay en los libros son obra de al-Jalil. Vienen de la forma de las letras: la damma es un waw pequeño sobre la letra, para no confundirla con el waw escrito; la kasra es una ya debajo de la letra; la fatha es un alif tumbado sobre la letra.',
        ),
        book: 'nahhas',
        at: [26803, 171],
        p: '196',
      },
    ],
  },
  {
    id: 'pauses',
    when: t('2nd to 6th century AH', 'Du IIe au VIe siècle H', 'من القرن الثاني إلى السادس الهجري', 'Siglos II a VI H'),
    title: t('Groups of verses and pauses', 'Groupes de versets et pauses', 'التخميس والتعشير وعلامات الوقف', 'Grupos de aleyas y pausas'),
    text: t(
      'Qatadah (d. 118 AH) sums up the order: first the dots, then a mark every five verses, then every ten. Later al-Sajawandi (d. 560 AH, 1165) sorted the pauses into five kinds, each with a red sign above the place. Most copyists after him followed his system, the origin of the small letters seen above the lines of many Mushafs.',
      'Qatada (m. 118 H) résume l’ordre : d’abord les points, puis une marque tous les cinq versets, puis tous les dix. Plus tard, as-Sajawandi (m. 560 H, 1165) classa les pauses en cinq sortes, chacune avec un signe rouge au-dessus de l’endroit. La plupart des copistes l’ont suivi ; de là viennent les petites lettres au-dessus des lignes de nombreux Mushafs.',
      'لخّص قتادة (ت 118هـ) الترتيب: بدؤوا بالنقط، ثم علّموا كل خمس آيات، ثم كل عشر. ثم قسم السجاوندي (ت 560هـ) الوقف خمسة أقسام، لكل قسم علامة حمراء فوق موضعه، وتبعه أكثر كتّاب المصاحف من بعده، ومن هنا جاءت الحروف الصغيرة فوق السطور في كثير من المصاحف.',
      'Qatada (m. 118 H) resume el orden: primero los puntos, luego una marca cada cinco aleyas, luego cada diez. Más tarde, as-Sayawandi (m. 560 H, 1165) ordenó las pausas en cinco clases, cada una con un signo rojo sobre el lugar. La mayoría de los copistas lo siguió; de ahí vienen las letras pequeñas sobre las líneas de muchos Mushaf.',
    ),
    l: 'tradition',
    r: ['book:muhkam', 'book:jazairi'],
    books: [
      {
        id: 'order',
        ar: 'بدؤوا فنقطوا ثم خمسوا ثم عشروا',
        meaning: t('They began with the dots, then marked the fives, then the tens.', 'Ils commencèrent par les points, puis marquèrent les cinq, puis les dix.', 'هذا ترتيب ما زيد في المصاحف.', 'Empezaron por los puntos, luego marcaron los cincos, luego los dieces.'),
        book: 'muhkam',
        at: [5552, 2],
        p: '2',
      },
    ],
  },
  {
    id: 'allowed',
    when: t('The debate', 'Le débat', 'الخلاف في حكمه', 'El debate'),
    title: t('Was it allowed to add marks?', 'Avait-on le droit d’ajouter des signes ?', 'هل يجوز أن تزاد العلامات؟', '¿Se podían añadir signos?'),
    text: t(
      'Not everyone agreed at first. Ibn ‘Umar, Qatadah, al-Hasan and Ibn Sirin are reported to have disliked it, for fear that something be added to the text. Malik refused marks in the great reference copies and allowed them in the small ones from which children learn. That is why another colour was used. Later, al-Nawawi (d. 676 AH, 1277) wrote that scholars recommend them.',
      'Tous n’étaient pas d’accord au début. On rapporte qu’Ibn ‘Umar, Qatada, al-Hasan et Ibn Sirin n’aimaient pas cela, de peur qu’on ajoute au texte. Malik refusait les signes dans les grandes copies de référence et les permettait dans les petites où apprennent les enfants. D’où l’usage d’une autre couleur. Plus tard, an-Nawawi (m. 676 H, 1277) écrit que les savants les recommandent.',
      'لم يتفقوا عليه أول الأمر. فرُوي عن ابن عمر وقتادة والحسن وابن سيرين أنهم كرهوه خشية أن يُزاد في النص. ومنعه مالك في المصاحف الأمهات وأجازه في المصاحف الصغار التي يتعلم فيها الصبيان. ولذلك جُعل بلون آخر. ثم نقل النووي (ت 676هـ) عن العلماء استحبابه.',
      'No todos estaban de acuerdo al principio. Se cuenta que a Ibn ‘Umar, Qatada, al-Hasan e Ibn Sirin no les gustaba, por miedo a que se añadiera algo al texto. Malik rechazaba los signos en las grandes copias de referencia y los permitía en las pequeñas donde aprenden los niños. Por eso se usó otro color. Más tarde, an-Nawawi (m. 676 H, 1277) escribe que los sabios los recomiendan.',
    ),
    l: 'tradition',
    r: ['book:muhkam', 'book:tibyan'],
    books: [
      {
        id: 'masud',
        ar: 'جردوا القرآن ولا تخلطوه بشيء',
        meaning: t('‘Abdullah ibn Mas‘ud: “Keep the Qur’an bare and mix nothing with it.”', '‘Abdullah ibn Mas‘ud : « Laissez le Coran nu et n’y mêlez rien. »', 'من كلام عبد الله بن مسعود رضي الله عنه.', '‘Abdullah ibn Mas‘ud: «Dejad el Corán desnudo y no lo mezcléis con nada».'),
        book: 'muhkam',
        at: [5552, 10],
        p: '10',
      },
      {
        id: 'nawawi',
        ar: 'قال العلماء ويستحب نقط المصحف وشكله فإنه صيانة من اللحن فيه وتصحيفه',
        meaning: t(
          'Scholars have said: it is recommended to put the dots and the vowels on the Mushaf, for this protects it from mistakes in reading and from confusing its letters.',
          'Les savants ont dit : il est recommandé de mettre les points et les voyelles au Mushaf, car cela le protège des fautes de lecture et de la confusion de ses lettres.',
          'لأن العلامات صارت تحفظ القراءة من الخطأ.',
          'Los sabios han dicho: se recomienda poner los puntos y las vocales en el Mushaf, pues lo protegen de los errores de lectura y de la confusión de sus letras.',
        ),
        book: 'tibyan',
        at: [1969, 184],
        p: '189',
      },
    ],
  },
]

/** How the text was kept, from the first revelation to today. */
export const KEPT: (QwPoint & { when: L4 })[] = [
  {
    id: 'heart',
    when: t('610–632', '610–632', '13 ق.هـ – 11هـ', '610–632'),
    title: t('Heard and learned by heart', 'Entendu et appris par cœur', 'سماع وحفظ', 'Oído y aprendido de memoria'),
    text: t(
      'The Qur’an was first a voice. The Prophet ﷺ recited it in the prayer and taught it aloud, and the Qur’an itself promised him that it would be gathered and recited. He named four Companions from whom to learn it: ‘Abdullah ibn Mas‘ud, Salim, Mu‘adh and Ubayy ibn Ka‘b.',
      'Le Coran fut d’abord une voix. Le Prophète ﷺ le récitait dans la prière et l’enseignait à haute voix, et le Coran lui-même lui promit qu’il serait rassemblé et récité. Il nomma quatre Compagnons de qui l’apprendre : ‘Abdullah ibn Mas‘ud, Salim, Mu‘adh et Ubayy ibn Ka‘b.',
      'كان القرآن صوتًا يُسمع قبل أن يكون كتابًا. كان النبي ﷺ يقرؤه في الصلاة ويعلّمه مشافهة، ووعده الله بجمعه وقرآنه. وسمّى أربعة من أصحابه يؤخذ عنهم القرآن: عبد الله بن مسعود وسالم ومعاذ وأبي بن كعب.',
      'El Corán fue primero una voz. El Profeta ﷺ lo recitaba en la oración y lo enseñaba en voz alta, y el propio Corán le prometió que sería reunido y recitado. Nombró a cuatro Compañeros de quienes aprenderlo: ‘Abdullah ibn Mas‘ud, Salim, Mu‘adh y Ubayy ibn Ka‘b.',
    ),
    l: 'hadith',
    r: ['75:17-18', 'bukhari:4999', 'bukhari:5027'],
    quotes: [
      Q('best', 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ', 'bukhari:5027', t('The best of you are those who learn the Qur’an and teach it.', 'Les meilleurs d’entre vous sont ceux qui apprennent le Coran et l’enseignent.', 'حثّ على تعلّم القرآن وتعليمه معًا.', 'Los mejores de vosotros son los que aprenden el Corán y lo enseñan.')),
    ],
  },
  {
    id: 'written',
    when: t('610–632', '610–632', '13 ق.هـ – 11هـ', '610–632'),
    title: t('Written as it came down', 'Écrit au fil de la révélation', 'كتابة الوحي عند نزوله', 'Escrito a medida que descendía'),
    text: t(
      'When a verse came, the Prophet ﷺ called a scribe. Al-Bara’ describes the day Zayd ibn Thabit was sent for, with the tools of the time. The Prophet ﷺ also said to write nothing from him but the Qur’an, so that the two would not be mixed; other reports show him allowing hadith to be written.',
      'Quand un verset venait, le Prophète ﷺ appelait un scribe. Al-Bara’ décrit le jour où l’on fit venir Zayd ibn Thabit, avec les outils de l’époque. Le Prophète ﷺ dit aussi de n’écrire de lui que le Coran, pour que les deux ne se mêlent pas ; d’autres récits le montrent permettant d’écrire les hadiths.',
      'كان النبي ﷺ إذا نزلت الآية دعا كاتبًا. ووصف البراء يوم دُعي زيد بن ثابت ومعه أدوات ذلك الزمان. ونهى النبي ﷺ أن يُكتب عنه غير القرآن حتى لا يختلط به غيره، وثبت في أحاديث أخرى إذنه بكتابة الحديث.',
      'Cuando llegaba una aleya, el Profeta ﷺ llamaba a un escriba. Al-Bara’ describe el día en que hicieron venir a Zayd ibn Thabit, con los útiles de la época. El Profeta ﷺ dijo también que no se escribiera de él más que el Corán, para que no se mezclaran; otros relatos lo muestran permitiendo escribir los hadices.',
    ),
    l: 'hadith',
    r: ['bukhari:4990', 'muslim:3004', 'bukhari:113'],
    quotes: [
      Q('board', 'ادْعُ لِي زَيْدًا وَلْيَجِئْ بِاللَّوْحِ وَالدَّوَاةِ وَالْكَتِفِ', 'bukhari:4990', t('Call Zayd for me, and let him bring the board, the inkwell and the shoulder blade.', 'Appelle-moi Zayd, et qu’il apporte la planchette, l’encrier et l’omoplate.', 'اللوح والكتف مما كان يُكتب عليه، والدواة للمداد.', 'Llámame a Zayd, y que traiga la tablilla, el tintero y el omóplato.')),
    ],
    more: { href: '/hadith#history', label: t('Writing the hadith', 'L’écriture des hadiths', 'كتابة الحديث', 'La escritura de los hadices') },
  },
  {
    id: 'review',
    when: t('Every Ramadan', 'Chaque ramadan', 'كل رمضان', 'Cada ramadán'),
    title: t('Reviewed every year with Jibril', 'Révisé chaque année avec Jibril', 'عرضه على جبريل كل عام', 'Repasado cada año con Yibril'),
    text: t(
      'Each year the whole revelation so far was recited and checked between the Prophet ﷺ and the angel Jibril. In the last year of his life it was done twice. Ibn al-Jazari says the copies of ‘Uthman follow the wording fixed in that last review.',
      'Chaque année, toute la révélation reçue était récitée et vérifiée entre le Prophète ﷺ et l’ange Jibril. La dernière année de sa vie, ce fut fait deux fois. Ibn al-Jazari dit que les copies de ‘Uthman suivent les mots fixés lors de cette dernière révision.',
      'كان ما نزل من القرآن يُعرض كل عام بين النبي ﷺ وجبريل عليه السلام، وعُرض في العام الذي قُبض فيه مرتين. وذكر ابن الجزري أن مصاحف عثمان كُتبت على اللفظ الذي استقر في العرضة الأخيرة.',
      'Cada año, toda la revelación recibida se recitaba y comprobaba entre el Profeta ﷺ y el ángel Yibril. En el último año de su vida se hizo dos veces. Ibn al-Yazari dice que las copias de ‘Uthman siguen las palabras fijadas en ese último repaso.',
    ),
    l: 'hadith',
    r: ['bukhari:4998', 'bukhari:4997', 'book:nashr'],
    quotes: [
      Q('twice', 'كَانَ يَعْرِضُ عَلَى النَّبِيِّ صلى الله عليه وسلم الْقُرْآنَ كُلَّ عَامٍ مَرَّةً، فَعَرَضَ عَلَيْهِ مَرَّتَيْنِ فِي الْعَامِ الَّذِي قُبِضَ', 'bukhari:4998', t('He used to go over the Qur’an with the Prophet ﷺ once every year, and he went over it with him twice in the year he died.', 'Il repassait le Coran avec le Prophète ﷺ une fois par an, et il le repassa avec lui deux fois l’année de sa mort.', 'الذي كان يعرض القرآن هو جبريل عليه السلام.', 'Repasaba el Corán con el Profeta ﷺ una vez al año, y lo repasó con él dos veces el año en que murió.')),
    ],
  },
  {
    id: 'abubakr',
    when: t('11–13 AH (632–634)', '11–13 H (632–634)', '11–13هـ', '11–13 H (632–634)'),
    title: t('Gathered under Abu Bakr', 'Réuni sous Abu Bakr', 'جمعه في عهد أبي بكر', 'Reunido bajo Abu Bakr'),
    text: t(
      'Many who knew the Qur’an by heart fell in the battle of al-Yamamah. ‘Umar urged Abu Bakr to have it gathered. He gave the task to Zayd, who had written the revelation. Zayd said that moving a mountain would have been lighter. The sheets stayed with Abu Bakr, then with ‘Umar, then with Hafsah.',
      'Beaucoup de ceux qui savaient le Coran par cœur tombèrent à la bataille d’al-Yamama. ‘Umar pressa Abu Bakr de le faire réunir. Il confia la tâche à Zayd, qui avait écrit la révélation. Zayd dit que déplacer une montagne aurait été moins lourd. Les feuillets restèrent chez Abu Bakr, puis chez ‘Umar, puis chez Hafsa.',
      'قُتل كثير من القراء يوم اليمامة، فأشار عمر على أبي بكر بجمع القرآن، فكلّف به زيد بن ثابت كاتب الوحي. وقال زيد إن نقل جبل كان أهون عليه من ذلك. وبقيت الصحف عند أبي بكر، ثم عند عمر، ثم عند حفصة رضي الله عنهم.',
      'Muchos de los que sabían el Corán de memoria cayeron en la batalla de al-Yamama. ‘Umar instó a Abu Bakr a reunirlo. Encargó la tarea a Zayd, que había escrito la revelación. Zayd dijo que mover una montaña habría sido menos pesado. Las hojas quedaron con Abu Bakr, luego con ‘Umar, luego con Hafsa.',
    ),
    l: 'hadith',
    r: ['bukhari:4986'],
    quotes: [
      Q('gather', 'فَتَتَبَّعْتُ الْقُرْآنَ أَجْمَعُهُ مِنَ الْعُسُبِ وَاللِّخَافِ وَصُدُورِ الرِّجَالِ', 'bukhari:4986', t('So I searched for the Qur’an, gathering it from palm stalks, thin stones and the hearts of men.', 'J’ai donc recherché le Coran, le réunissant à partir de tiges de palmier, de pierres plates et de la mémoire des hommes.', 'العُسُب جريد النخل، واللِّخاف حجارة رقيقة. فاجتمع المكتوب والمحفوظ.', 'Busqué, pues, el Corán, reuniéndolo de tallos de palmera, piedras delgadas y la memoria de los hombres.')),
    ],
  },
  {
    id: 'uthman',
    when: t('Under ‘Uthman (23–35 AH, 644–656)', 'Sous ‘Uthman (23–35 H, 644–656)', 'في خلافة عثمان (23–35هـ)', 'Bajo ‘Uthman (23–35 H, 644–656)'),
    title: t('One text sent to every region', 'Un même texte envoyé à chaque région', 'مصحف إلى كل أفق', 'Un mismo texto enviado a cada región'),
    text: t(
      'Hudhayfah saw soldiers of Syria and Iraq disagree over the recitation and warned ‘Uthman. He had Hafsah’s sheets copied by Zayd and three men of Quraysh, sent a copy to each region and ordered the other sheets to be burned. Most scholars count four copies, for Kufah, Basra, Syria and Madinah; others say seven.',
      'Hudhayfa vit des soldats de Syrie et d’Irak se disputer sur la récitation et avertit ‘Uthman. Celui-ci fit copier les feuillets de Hafsa par Zayd et trois hommes de Quraych, envoya une copie à chaque région et ordonna de brûler les autres feuillets. La plupart des savants comptent quatre copies, pour Koufa, Bassora, la Syrie et Médine ; d’autres disent sept.',
      'رأى حذيفة اختلاف أهل الشام وأهل العراق في القراءة فحذّر عثمان. فأمر عثمان زيدًا وثلاثة من قريش بنسخ الصحف التي عند حفصة، وأرسل إلى كل أفق بمصحف، وأمر بإحراق ما سواه. وأكثر العلماء على أنها أربع نسخ: للكوفة والبصرة والشام والمدينة، وقيل سبع.',
      'Hudhayfa vio a soldados de Siria y de Irak discrepar sobre la recitación y avisó a ‘Uthman. Este hizo copiar las hojas de Hafsa por Zayd y tres hombres de Quraysh, envió una copia a cada región y ordenó quemar las demás hojas. La mayoría de los sabios cuenta cuatro copias, para Kufa, Basora, Siria y Medina; otros dicen siete.',
    ),
    l: 'hadith',
    r: ['bukhari:4987', 'book:burhan'],
    quotes: [
      Q('horizon', 'وَأَرْسَلَ إِلَى كُلِّ أُفُقٍ بِمُصْحَفٍ مِمَّا نَسَخُوا', 'bukhari:4987', t('And he sent to every region a Mushaf from those they had copied.', 'Et il envoya à chaque contrée un Mushaf de ceux qu’ils avaient copiés.', 'الأفق: الناحية من البلاد.', 'Y envió a cada región un Mushaf de los que habían copiado.')),
    ],
  },
  {
    id: 'teachers',
    when: t('1st century AH', 'Ier siècle H', 'القرن الأول الهجري', 'Siglo I H'),
    title: t('A teacher with every copy', 'Un maître avec chaque copie', 'مع كل مصحف معلّم', 'Un maestro con cada copia'),
    text: t(
      'A page without dots needs a voice. Abu ‘Abd al-Rahman al-Sulami, who reports the hadith above from ‘Uthman, taught the Qur’an in Kufah from the time of ‘Uthman until al-Hajjaj. That hadith, he said, is what kept him in his seat. His pupil’s pupil, Hafs, carried the reading most Muslims use today.',
      'Une page sans points a besoin d’une voix. Abu ‘Abd ar-Rahman as-Sulami, qui rapporte de ‘Uthman le hadith cité plus haut, enseigna le Coran à Koufa du temps de ‘Uthman jusqu’à al-Hajjaj. C’est ce hadith, disait-il, qui le gardait assis là. L’élève de son élève, Hafs, a porté la lecture que la plupart des musulmans utilisent aujourd’hui.',
      'الصفحة الخالية من النقط تحتاج إلى معلم. فأبو عبد الرحمن السلمي، راوي الحديث السابق عن عثمان، أقرأ الناس في الكوفة من خلافة عثمان إلى زمن الحجاج، وقال إن ذلك الحديث هو الذي أقعده مقعده. وحمل حفص، تلميذ تلميذه، القراءة التي يقرأ بها أكثر المسلمين اليوم.',
      'Una página sin puntos necesita una voz. Abu ‘Abd ar-Rahman as-Sulami, que transmite de ‘Uthman el hadiz citado arriba, enseñó el Corán en Kufa desde la época de ‘Uthman hasta al-Hayyay. Ese hadiz, decía, era lo que lo mantenía en su asiento. El alumno de su alumno, Hafs, llevó la lectura que hoy usa la mayoría de los musulmanes.',
    ),
    l: 'hadith',
    r: ['bukhari:5027', 'book:muharrar'],
    quotes: [
      Q('taught', 'وَأَقْرَأَ أَبُو عَبْدِ الرَّحْمَنِ فِي إِمْرَةِ عُثْمَانَ حَتَّى كَانَ الْحَجَّاجُ', 'bukhari:5027', t('Abu ‘Abd al-Rahman taught the recitation under ‘Uthman and until the time of al-Hajjaj.', 'Abu ‘Abd ar-Rahman enseigna la récitation sous ‘Uthman et jusqu’au temps d’al-Hajjaj.', 'أي ظل يعلّم القرآن طوال هذه المدة.', 'Abu ‘Abd ar-Rahman enseñó la recitación bajo ‘Uthman y hasta la época de al-Hayyay.')),
    ],
  },
  {
    id: 'readings',
    when: t('4th to 9th century AH', 'Du IVe au IXe siècle H', 'من القرن الرابع إلى التاسع الهجري', 'Siglos IV a IX H'),
    title: t('The readings recorded with their chains', 'Les lectures consignées avec leurs chaînes', 'تدوين القراءات بأسانيدها', 'Las lecturas registradas con sus cadenas'),
    text: t(
      'Ibn Mujahid (d. 324 AH, 936) recorded seven readings known across the great cities. Ibn al-Jazari (d. 833 AH, 1429) set out ten, with the names of every teacher back to the Prophet ﷺ, and stated the three conditions a reading must meet.',
      'Ibn Mujahid (m. 324 H, 936) consigna sept lectures connues dans les grandes villes. Ibn al-Jazari (m. 833 H, 1429) en exposa dix, avec le nom de chaque maître jusqu’au Prophète ﷺ, et énonça les trois conditions qu’une lecture doit remplir.',
      'دوّن ابن مجاهد (ت 324هـ) سبع قراءات مشهورة في الأمصار. ثم بيّن ابن الجزري (ت 833هـ) عشرًا، وذكر أسماء الشيوخ واحدًا واحدًا إلى النبي ﷺ، ونص على الشروط الثلاثة لقبول القراءة.',
      'Ibn Muyahid (m. 324 H, 936) registró siete lecturas conocidas en las grandes ciudades. Ibn al-Yazari (m. 833 H, 1429) expuso diez, con el nombre de cada maestro hasta el Profeta ﷺ, y enunció las tres condiciones que debe cumplir una lectura.',
    ),
    l: 'tradition',
    r: ['book:nashr', 'book:qiraat'],
    books: [
      {
        id: 'three',
        ar: 'كل قراءة وافقت العربية ولو بوجه، ووافقت أحد المصاحف العثمانية ولو احتمالًا، وصح سندها، فهي القراءة الصحيحة التي لا يجوز ردها ولا يحل إنكارها',
        meaning: t(
          'Every reading that agrees with Arabic, even in one way, agrees with one of the ‘Uthmanic copies, even as a possibility, and has an authentic chain, is the sound reading that may not be rejected or denied.',
          'Toute lecture qui s’accorde avec l’arabe, ne serait-ce que d’une façon, qui s’accorde avec l’une des copies de ‘Uthman, ne serait-ce qu’en puissance, et dont la chaîne est authentique, est la lecture juste, qu’il n’est permis ni de rejeter ni de nier.',
          'ثلاثة شروط: موافقة العربية، وموافقة رسم المصحف العثماني، وصحة السند.',
          'Toda lectura que concuerda con el árabe, aunque sea de un solo modo, concuerda con una de las copias de ‘Uthman, aunque sea como posibilidad, y tiene una cadena auténtica, es la lectura correcta, que no se puede rechazar ni negar.',
        ),
        book: 'nashr',
        at: [22642, 17],
        p: '1/9',
      },
    ],
  },
  {
    id: 'printed',
    when: t('20th century', 'XXe siècle', 'القرن العشرون', 'Siglo XX'),
    title: t('Printed and recorded', 'Imprimé et enregistré', 'الطباعة والتسجيل', 'Impreso y grabado'),
    text: t(
      'On 10 July 1924 the Amiri Press in Cairo printed an edition prepared over 17 years under scholars of al-Azhar; many later editions follow it. Mahmoud Khalil al-Husary was the first to record the whole Qur’an in a measured recitation. Since 1985 the King Fahd Complex in Madinah has printed more than 128 million copies, written by the calligrapher Uthman Taha.',
      'Le 10 juillet 1924, l’imprimerie Amiri du Caire publia une édition préparée pendant 17 ans sous le contrôle de savants d’al-Azhar ; beaucoup d’éditions la suivent. Mahmoud Khalil al-Husary fut le premier à enregistrer tout le Coran en récitation posée. Depuis 1985, le Complexe du roi Fahd à Médine a imprimé plus de 128 millions d’exemplaires, de la main du calligraphe Uthman Taha.',
      'في 10 يوليو 1924 طبعت المطبعة الأميرية في القاهرة مصحفًا استغرق إعداده 17 سنة بإشراف علماء الأزهر، وتبعته طبعات كثيرة. وكان محمود خليل الحصري أول من سجل القرآن كاملًا مرتلًا. ومنذ 1985 طبع مجمع الملك فهد في المدينة أكثر من 128 مليون نسخة بخط عثمان طه.',
      'El 10 de julio de 1924, la imprenta Amiri de El Cairo publicó una edición preparada durante 17 años bajo sabios de al-Azhar; muchas ediciones la siguen. Mahmoud Jalil al-Husari fue el primero en grabar todo el Corán en recitación pausada. Desde 1985, el Complejo del Rey Fahd en Medina ha impreso más de 128 millones de ejemplares, escritos por el calígrafo Uthman Taha.',
    ),
    r: ['book:cairo', 'book:husary', 'book:kfgqpc'],
  },
]

export interface QwLink {
  name: L4
  note: L4
}
const PROPHET: QwLink = { name: t('The Prophet Muhammad ﷺ', 'Le Prophète Muhammad ﷺ', 'النبي محمد ﷺ', 'El Profeta Muhammad ﷺ'), note: t('received it from Jibril', 'le reçut de Jibril', 'تلقاه عن جبريل عليه السلام', 'lo recibió de Yibril') }

/** The two recitations most used today, each with its chain of teachers. */
export const RECITATIONS: { id: string; title: L4; lead: L4; links: QwLink[]; r: Ref[] }[] = [
  {
    id: 'hafs',
    title: t('Hafs from ‘Asim', 'Hafs d’après ‘Asim', 'حفص عن عاصم', 'Hafs, de ‘Asim'),
    lead: t('The reading of most printed Mushafs. This chain is stated at the end of the Mushaf of Madinah.', 'La lecture de la plupart des Mushafs imprimés. Cette chaîne est donnée à la fin du Mushaf de Médine.', 'قراءة أكثر المصاحف المطبوعة. وهذا السند مذكور في آخر مصحف المدينة.', 'La lectura de la mayoría de los Mushaf impresos. Esta cadena figura al final del Mushaf de Medina.'),
    links: [
      PROPHET,
      { name: t('‘Uthman, ‘Ali, Zayd ibn Thabit and Ubayy ibn Ka‘b', '‘Uthman, ‘Ali, Zayd ibn Thabit et Ubayy ibn Ka‘b', 'عثمان وعلي وزيد بن ثابت وأبي بن كعب', '‘Uthman, ‘Ali, Zayd ibn Thabit y Ubayy ibn Ka‘b'), note: t('Companions', 'Compagnons', 'من الصحابة', 'Compañeros') },
      { name: t('Abu ‘Abd al-Rahman al-Sulami', 'Abu ‘Abd ar-Rahman as-Sulami', 'أبو عبد الرحمن السلمي', 'Abu ‘Abd ar-Rahman as-Sulami'), note: t('Kufah, 1st century AH', 'Koufa, Ier siècle H', 'الكوفة، القرن الأول', 'Kufa, siglo I H') },
      { name: t('‘Asim ibn Abi al-Najud', '‘Asim ibn Abi an-Najud', 'عاصم بن أبي النجود', '‘Asim ibn Abi an-Nayud'), note: t('Kufah, d. 127 AH (745)', 'Koufa, m. 127 H (745)', 'الكوفة، ت 127هـ', 'Kufa, m. 127 H (745)') },
      { name: t('Hafs ibn Sulayman', 'Hafs ibn Sulayman', 'حفص بن سليمان', 'Hafs ibn Sulayman'), note: t('Kufah, 90–180 AH (d. 796)', 'Koufa, 90–180 H (m. 796)', 'الكوفة، 90–180هـ', 'Kufa, 90–180 H (m. 796)') },
    ],
    r: ['book:muharrar', 'book:hafs'],
  },
  {
    id: 'warsh',
    title: t('Warsh from Nafi‘', 'Warsh d’après Nafi‘', 'ورش عن نافع', 'Warsh, de Nafi‘'),
    lead: t('The reading of Morocco, Algeria, Mauritania and much of West Africa.', 'La lecture du Maroc, de l’Algérie, de la Mauritanie et d’une grande partie de l’Afrique de l’Ouest.', 'قراءة المغرب والجزائر وموريتانيا وكثير من غرب إفريقيا.', 'La lectura de Marruecos, Argelia, Mauritania y gran parte de África Occidental.'),
    links: [
      PROPHET,
      { name: t('Ubayy ibn Ka‘b and Zayd ibn Thabit', 'Ubayy ibn Ka‘b et Zayd ibn Thabit', 'أبي بن كعب وزيد بن ثابت', 'Ubayy ibn Ka‘b y Zayd ibn Thabit'), note: t('then Ibn ‘Abbas and Abu Hurayrah, who read to Ubayy', 'puis Ibn ‘Abbas et Abu Hurayra, qui récitèrent devant Ubayy', 'ثم ابن عباس وأبو هريرة، وقد قرآ على أبي', 'luego Ibn ‘Abbas y Abu Hurayra, que recitaron ante Ubayy') },
      { name: t('Al-A‘raj and the Successors of Madinah', 'Al-A‘raj et les Successeurs de Médine', 'الأعرج وتابعو المدينة', 'Al-A‘ray y los Sucesores de Medina'), note: t('Nafi‘: “I read with seventy Successors”', 'Nafi‘ : « J’ai récité devant soixante-dix Successeurs »', 'قال نافع: «قرأت على سبعين من التابعين»', 'Nafi‘: «Recité ante setenta Sucesores»') },
      { name: t('Nafi‘ ibn ‘Abd al-Rahman', 'Nafi‘ ibn ‘Abd ar-Rahman', 'نافع بن عبد الرحمن', 'Nafi‘ ibn ‘Abd ar-Rahman'), note: t('Madinah, d. 169 AH (785)', 'Médine, m. 169 H (785)', 'المدينة، ت 169هـ', 'Medina, m. 169 H (785)') },
      { name: t('Warsh (‘Uthman ibn Sa‘id)', 'Warsh (‘Uthman ibn Sa‘id)', 'ورش (عثمان بن سعيد)', 'Warsh (‘Uthman ibn Sa‘id)'), note: t('Egypt, 110–197 AH (d. 813); read with Nafi‘ about 155 AH', 'Égypte, 110–197 H (m. 813) ; récita devant Nafi‘ vers 155 H', 'مصر، 110–197هـ؛ قرأ على نافع نحو 155هـ', 'Egipto, 110–197 H (m. 813); recitó ante Nafi‘ hacia 155 H') },
    ],
    r: ['book:nashr', 'book:marifa', 'book:warsh'],
  },
]

/** What the Qur'an and the hadith have in common in the way they were kept. */
export const ALIKE: QwPoint[] = [
  {
    id: 'voice',
    title: t('The ear before the page', 'L’oreille avant la page', 'السماع قبل الكتاب', 'El oído antes que la página'),
    text: t('Both were received from a person, face to face. A reciter who had only read a Mushaf was not a teacher, and neither was a narrator who had only found a notebook.', 'Les deux se reçoivent d’une personne, face à face. Un récitateur qui n’avait fait que lire un Mushaf n’était pas un maître, pas plus qu’un transmetteur qui n’avait trouvé qu’un cahier.', 'كلاهما يؤخذ عن الشيوخ مشافهة. فلم يكن من اكتفى بالقراءة من المصحف معلمًا، ولا من وجد صحيفة محدّثًا.', 'Ambos se reciben de una persona, cara a cara. Un recitador que solo había leído un Mushaf no era maestro, ni lo era un transmisor que solo había hallado un cuaderno.'),
    l: 'tradition',
    r: ['book:nashr'],
    books: [
      {
        id: 'hearts',
        ar: 'ثم إن الاعتماد في نقل القرآن على حفظ القلوب والصدور لا على حفظ المصاحف والكتب، وهذه أشرف خصيصة من الله تعالى لهذه الأمة',
        meaning: t(
          'In passing on the Qur’an, reliance is on what hearts and memories hold, not on what copies and books hold. This is the noblest mark God the Most High gave this community.',
          'Dans la transmission du Coran, on s’appuie sur ce que gardent les cœurs et les mémoires, non sur ce que gardent les copies et les livres. C’est la plus noble particularité que Dieu le Très-Haut a donnée à cette communauté.',
          'الأصل في نقل القرآن الحفظ، والمصحف معين عليه.',
          'En la transmisión del Corán uno se apoya en lo que guardan los corazones y las memorias, no en lo que guardan las copias y los libros. Es el rasgo más noble que Dios Altísimo dio a esta comunidad.',
        ),
        book: 'nashr',
        at: [22642, 14],
        p: '1/6',
      },
    ],
  },
  {
    id: 'chain',
    title: t('A chain of names', 'Une chaîne de noms', 'الإسناد', 'Una cadena de nombres'),
    text: t('Each reading and each hadith comes with its isnad: who learned it from whom, back to the Prophet ﷺ. A reciter who masters a reading today still receives an ijazah, a licence that carries these names.', 'Chaque lecture et chaque hadith a son isnad : qui l’a appris de qui, jusqu’au Prophète ﷺ. Le récitateur qui maîtrise une lecture reçoit encore aujourd’hui une ijaza, une autorisation qui porte ces noms.', 'لكل قراءة ولكل حديث إسناد: من أخذ عمّن، إلى النبي ﷺ. ومن أتقن قراءة اليوم أُجيز بسند يذكر هذه الأسماء.', 'Cada lectura y cada hadiz lleva su isnad: quién lo aprendió de quién, hasta el Profeta ﷺ. Quien domina una lectura recibe aún hoy una iyaza, una licencia que lleva esos nombres.'),
    l: 'tradition',
    r: ['book:nashr', 'book:muslimintro'],
    more: { href: '/hadith#what', label: t('The chain of a hadith', 'La chaîne d’un hadith', 'إسناد حديث', 'La cadena de un hadiz') },
  },
  {
    id: 'early',
    title: t('Written from the start', 'Écrits dès le début', 'كتابة مبكرة', 'Escritos desde el principio'),
    text: t('Writing began in the lifetime of the Prophet ﷺ for both. The Qur’an was written by appointed scribes; hadith by some Companions for themselves, then collected later.', 'L’écriture a commencé du vivant du Prophète ﷺ pour les deux. Le Coran fut écrit par des scribes désignés ; les hadiths par certains Compagnons pour eux-mêmes, puis rassemblés plus tard.', 'بدأت كتابة كليهما في حياة النبي ﷺ: كتب القرآنَ كتّابُ الوحي، وكتب بعض الصحابة الحديث لأنفسهم ثم جُمع بعد ذلك.', 'La escritura empezó en vida del Profeta ﷺ para ambos. El Corán lo escribieron escribas designados; los hadices, algunos Compañeros para sí mismos, y se reunieron más tarde.'),
    l: 'hadith',
    r: ['bukhari:4990', 'bukhari:113'],
  },
  {
    id: 'rules',
    title: t('Conditions known to all', 'Des conditions connues de tous', 'شروط معلومة', 'Condiciones conocidas por todos'),
    text: t('Three conditions for a reading, five for a hadith. In both, the chain comes first; a fine meaning has never been enough.', 'Trois conditions pour une lecture, cinq pour un hadith. Dans les deux cas la chaîne est première ; un beau sens n’a jamais suffi.', 'ثلاثة شروط للقراءة، وخمسة للحديث. والأصل فيهما السند، ولم يكن حسن المعنى كافيًا قط.', 'Tres condiciones para una lectura, cinco para un hadiz. En ambos la cadena es lo primero; un sentido hermoso nunca ha bastado.'),
    l: 'tradition',
    r: ['book:nashr', 'book:ibnsalah'],
    more: { href: '/hadith#tests', label: t('The five conditions of a hadith', 'Les cinq conditions d’un hadith', 'شروط الحديث الخمسة', 'Las cinco condiciones de un hadiz') },
  },
  {
    id: 'critics',
    title: t('Critics who spared no one', 'Des critiques qui n’épargnaient personne', 'نقد لا يحابي أحدًا', 'Críticos que no perdonaban a nadie'),
    text: t('The best example is Hafs himself. His recitation is followed by most Muslims, yet the critics of hadith rejected him as a narrator of hadith, and wrote both judgements in one line.', 'Le meilleur exemple est Hafs lui-même. Sa récitation est suivie par la plupart des musulmans, et pourtant les critiques du hadith l’ont rejeté comme transmetteur de hadiths, en écrivant les deux jugements sur une même ligne.', 'وأوضح مثال حفص نفسه: يقرأ أكثر المسلمين بروايته، ومع ذلك ترك نقاد الحديث حديثه، وكتبوا الحكمين في سطر واحد.', 'El mejor ejemplo es el propio Hafs. La mayoría de los musulmanes sigue su recitación, y sin embargo los críticos del hadiz lo rechazaron como transmisor de hadices, y escribieron ambos juicios en una misma línea.'),
    l: 'tradition',
    r: ['book:taqrib'],
    books: [
      {
        id: 'matruk',
        ar: 'متروك الحديث مع إمامته في القراءة',
        meaning: t('Ibn Hajar on Hafs: “Abandoned in hadith, though a leading authority in recitation.”', 'Ibn Hajar sur Hafs : « Abandonné en hadith, quoiqu’il fasse autorité en récitation. »', 'من كلام ابن حجر في حفص: إمام في القراءة، متروك في الحديث.', 'Ibn Hayar sobre Hafs: «Abandonado en hadiz, aunque es autoridad en la recitación».'),
        book: 'taqrib',
        at: [8609, 98],
        p: '172',
      },
    ],
  },
]

/** The oldest witnesses that can be seen today. Modern findings: no level, only sources. */
export const MANUSCRIPTS: QwPoint[] = [
  {
    id: 'birmingham',
    title: t('Birmingham', 'Birmingham', 'برمنغهام', 'Birmingham'),
    text: t(
      'Two leaves with parts of surahs 18 to 20. Radiocarbon dates the parchment to 568–645 (95.4% confidence). No vowel signs; a few letters carry small strokes. The text is that of today’s Mushaf, with an older spelling that often leaves out the long “a”. The date is that of the skin, not of the ink: some specialists place the writing under ‘Uthman or later.',
      'Deux feuillets avec des parties des sourates 18 à 20. Le radiocarbone date le parchemin de 568–645 (confiance de 95,4 %). Pas de voyelles ; quelques lettres portent de petits traits. Le texte est celui du Mushaf actuel, avec une orthographe ancienne qui omet souvent le « a » long. La date est celle de la peau, non de l’encre : des spécialistes placent l’écriture sous ‘Uthman ou plus tard.',
      'ورقتان فيهما أجزاء من السور 18 إلى 20. ويعود الرَّق بحسب الكربون المشع إلى 568–645م (بدرجة ثقة 95.4%). لا شكل فيهما، وعلى بعض الحروف شرطات صغيرة. والنص هو نص المصحف اليوم بإملاء قديم كثيرًا ما تُحذف منه الألف. والتاريخ تاريخ الجلد لا المداد، ولذلك يضع بعض المختصين الكتابة في عهد عثمان أو بعده.',
      'Dos hojas con partes de las suras 18 a 20. El radiocarbono fecha el pergamino en 568–645 (95,4 % de confianza). Sin vocales; algunas letras llevan pequeños trazos. El texto es el del Mushaf actual, con una ortografía antigua que omite a menudo la «a» larga. La fecha es la de la piel, no la de la tinta: algunos especialistas sitúan la escritura bajo ‘Uthman o después.',
    ),
    r: ['book:birmingham', 'book:birminghamwiki'],
  },
  {
    id: 'paris',
    title: t('Paris and Saint Petersburg', 'Paris et Saint-Pétersbourg', 'باريس وسانت بطرسبرغ', 'París y San Petersburgo'),
    text: t(
      'One Mushaf from the mosque of ‘Amr in Fustat, Egypt, now shared between libraries. 118 leaves survive, about 45% of the Qur’an, in the hands of five scribes. François Déroche dates it to the late 7th century; others place it later. He finds many differences of spelling, some slips of the copyists and a few real variants, with no substantial difference from today’s text.',
      'Un Mushaf de la mosquée de ‘Amr à Fustat, en Égypte, aujourd’hui partagé entre des bibliothèques. 118 feuillets subsistent, environ 45 % du Coran, de la main de cinq scribes. François Déroche le date de la fin du VIIe siècle ; d’autres le placent plus tard. Il relève beaucoup de différences d’orthographe, quelques fautes de copistes et de rares variantes réelles, sans différence substantielle avec le texte actuel.',
      'مصحف من جامع عمرو بالفسطاط في مصر، تفرّق اليوم بين المكتبات. بقي منه 118 ورقة فيها نحو 45% من القرآن بخط خمسة نساخ. ويؤرخه فرانسوا ديروش بأواخر القرن السابع الميلادي، ويؤخره غيره. ووجد فيه فروقًا إملائية كثيرة وأخطاء نسخ وقليلًا من القراءات المختلفة، من غير فرق جوهري عن نص اليوم.',
      'Un Mushaf de la mezquita de ‘Amr en Fustat, Egipto, hoy repartido entre bibliotecas. Quedan 118 hojas, cerca del 45 % del Corán, de la mano de cinco escribas. François Déroche lo fecha a finales del siglo VII; otros lo sitúan más tarde. Halla muchas diferencias de ortografía, algunos descuidos de los copistas y pocas variantes reales, sin diferencia sustancial con el texto actual.',
    ),
    r: ['book:parisino', 'book:corpus'],
  },
  {
    id: 'sanaa',
    title: t('Sanaa', 'Sanaa', 'صنعاء', 'Saná'),
    text: t(
      'Found in 1972 in the Great Mosque. Its sheets were used twice. The upper text agrees with the ‘Uthmanic Mushaf. The erased text beneath has another order of surahs and other wordings, though its verses almost always follow the same order. Researchers call it the only known early manuscript outside the ‘Uthmanic text. Al-Bukhari’s report above says that such differing sheets existed, and that ‘Uthman’s copies were made to end the dispute.',
      'Trouvé en 1972 dans la Grande Mosquée. Ses feuillets ont servi deux fois. Le texte du dessus concorde avec le Mushaf de ‘Uthman. Le texte effacé, dessous, a un autre ordre des sourates et d’autres formulations, mais ses versets suivent presque toujours le même ordre. Des chercheurs y voient le seul manuscrit ancien connu hors du texte de ‘Uthman. Le récit d’al-Bukhari cité plus haut dit que de tels feuillets divergents existaient, et que les copies de ‘Uthman furent faites pour clore la dispute.',
      'عُثر عليه سنة 1972 في الجامع الكبير. وقد استُعملت رقوقه مرتين: فالنص الأعلى يوافق المصحف العثماني، والنص الممحو تحته يختلف في ترتيب السور وفي بعض الألفاظ، وآياته على الترتيب نفسه إلا نادرًا. ويعده باحثون المخطوط القديم الوحيد المعروف خارج النص العثماني. وفي حديث البخاري السابق أن صحفًا مختلفة كانت موجودة، وأن مصاحف عثمان كُتبت لقطع الخلاف.',
      'Hallado en 1972 en la Gran Mezquita. Sus hojas se usaron dos veces. El texto superior concuerda con el Mushaf de ‘Uthman. El texto borrado de debajo tiene otro orden de suras y otras redacciones, aunque sus aleyas siguen casi siempre el mismo orden. Los investigadores lo llaman el único manuscrito antiguo conocido fuera del texto de ‘Uthman. El relato de al-Bujari citado arriba dice que existían tales hojas divergentes y que las copias de ‘Uthman se hicieron para acabar con la disputa.',
    ),
    r: ['book:sanaa', 'book:earlymss', 'bukhari:4987'],
  },
]

export const QUESTIONS_QW: QwPoint[] = [
  {
    id: 'read',
    title: t('“Without dots, how could they read it?”', '« Sans points, comment pouvaient-ils le lire ? »', '«كيف كانوا يقرؤونه بلا نقط؟»', '«Sin puntos, ¿cómo podían leerlo?»'),
    text: t('They did not discover the words on the page; they had heard them, recited them in the five prayers and learned them from a teacher. The page served as a reminder. A person who knows a text by heart can follow it even in shorthand. Errors appeared when people tried to read without a teacher, and that is when the marks were added.', 'Ils ne découvraient pas les mots sur la page ; ils les avaient entendus, récités dans les cinq prières et appris d’un maître. La page servait de rappel. Qui sait un texte par cœur peut le suivre même en abrégé. Les fautes sont apparues quand on a voulu lire sans maître, et c’est alors que les signes furent ajoutés.', 'لم يكونوا يكتشفون الكلمات في الصفحة، بل سمعوها وقرؤوها في الصلوات الخمس وتعلموها من معلم، فالصفحة تذكير. ومن حفظ نصًّا استطاع متابعته ولو كُتب مختصرًا. وإنما ظهر الخطأ حين قرأ الناس بلا معلم، وعندئذ أضيفت العلامات.', 'No descubrían las palabras en la página; las habían oído, recitado en las cinco oraciones y aprendido de un maestro. La página servía de recordatorio. Quien sabe un texto de memoria puede seguirlo incluso abreviado. Los errores aparecieron cuando se quiso leer sin maestro, y fue entonces cuando se añadieron los signos.'),
    l: 'tradition',
    r: ['book:nashr', 'book:muhkam', 'book:wafayat'],
  },
  {
    id: 'changed',
    title: t('“Did the dots and vowels change the Qur’an?”', '« Les points et les voyelles ont-ils changé le Coran ? »', '«هل غيّر النقط والشكل القرآن؟»', '«¿Cambiaron los puntos y las vocales el Corán?»'),
    text: t('They wrote down a recitation that was already known. The letters of ‘Uthman’s copies stayed as they were, and the marks went above and below them, at first in another colour. Al-Dani refused black ink for the vowels precisely because a black dot might be taken for part of a letter.', 'Ils ont noté une récitation déjà connue. Les lettres des copies de ‘Uthman sont restées telles quelles, et les signes se sont placés au-dessus et au-dessous, d’abord dans une autre couleur. Ad-Dani refusait l’encre noire pour les voyelles justement parce qu’un point noir aurait pu passer pour une partie de la lettre.', 'إنما دوّنت العلامات قراءة معروفة من قبل. فبقيت حروف مصاحف عثمان على حالها، ووُضعت العلامات فوقها وتحتها، بلون آخر أول الأمر. ولم يُجز الداني المداد الأسود للحركات لأن النقطة السوداء قد تُظن جزءًا من الحرف.', 'Anotaron una recitación ya conocida. Las letras de las copias de ‘Uthman quedaron como estaban, y los signos se pusieron encima y debajo, al principio en otro color. Ad-Dani rechazaba la tinta negra para las vocales precisamente porque un punto negro podía tomarse por parte de la letra.'),
    l: 'tradition',
    r: ['book:muhkam', 'book:tibyan'],
  },
  {
    id: 'two',
    title: t('“Are Hafs and Warsh two different Qur’ans?”', '« Hafs et Warsh sont-ils deux Corans différents ? »', '«هل رواية حفص ورواية ورش قرآنان؟»', '«¿Son Hafs y Warsh dos Coranes distintos?»'),
    text: t('No: one book, recited in ways that the Prophet ﷺ taught. He said that Jibril taught him up to seven ahruf (ways). Most differences are in pronunciation; some change a vowel, a dot or a word. In 1:4, for example, Hafs reads maliki with a long “a”, “Owner”, and Warsh with a short one, “King”. Scholars accept both, because both have a chain.', 'Non : un seul livre, récité selon des manières enseignées par le Prophète ﷺ. Il a dit que Jibril lui en apprit jusqu’à sept ahruf (manières). La plupart des différences tiennent à la prononciation ; certaines changent une voyelle, un point ou un mot. En 1:4, par exemple, Hafs lit maliki avec un « a » long, « Maître », et Warsh avec un « a » bref, « Roi ». Les savants acceptent les deux, car les deux ont une chaîne.', 'لا، بل كتاب واحد يُقرأ بأوجه علّمها النبي ﷺ، وأخبر أن جبريل أقرأه إلى سبعة أحرف. وأكثر الفروق في النطق، وبعضها في حركة أو نقطة أو كلمة. ففي الآية 1:4 يقرأ حفص «مالك» بالألف، ويقرأ ورش «ملك» بغير ألف. وكلتاهما مقبولة عند العلماء لثبوت سندها.', 'No: un solo libro, recitado de maneras que enseñó el Profeta ﷺ. Dijo que Yibril le enseñó hasta siete ahruf (maneras). La mayoría de las diferencias son de pronunciación; algunas cambian una vocal, un punto o una palabra. En 1:4, por ejemplo, Hafs lee maliki con una «a» larga, «Dueño», y Warsh con una breve, «Rey». Los sabios aceptan ambas, porque ambas tienen cadena.'),
    l: 'hadith',
    r: ['bukhari:4991', 'muslim:818', 'book:nashr', 'book:qiraat'],
    quotes: [
      Q('seven', 'أَقْرَأَنِي جِبْرِيلُ عَلَى حَرْفٍ فَرَاجَعْتُهُ، فَلَمْ أَزَلْ أَسْتَزِيدُهُ وَيَزِيدُنِي حَتَّى انْتَهَى إِلَى سَبْعَةِ أَحْرُفٍ', 'bukhari:4991', t('Jibril taught me to recite in one way. I kept asking him for more, and he kept giving me more, until it reached seven ways.', 'Jibril m’apprit à réciter selon une manière. Je ne cessai de lui en demander davantage, et il m’en accorda jusqu’à sept.', 'الأحرف أوجه في القراءة، واختلف العلماء في تحديد معناها.', 'Yibril me enseñó a recitar de una manera. No dejé de pedirle más, y él de darme más, hasta que llegaron a siete.')),
    ],
  },
  {
    id: 'burned',
    title: t('“Why were the other sheets burned?”', '« Pourquoi avoir brûlé les autres feuillets ? »', '«لماذا أُحرقت الصحف الأخرى؟»', '«¿Por qué se quemaron las otras hojas?»'),
    text: t('To end a dispute between soldiers of two regions. It was done in public, in front of Companions who knew the Qur’an by heart, and ‘Ali defended it in the words below. Al-Suyuti judges the chain of this report authentic.', 'Pour clore une dispute entre soldats de deux régions. Cela se fit au grand jour, devant des Compagnons qui savaient le Coran par cœur, et ‘Ali le défendit dans les mots ci-dessous. As-Suyuti juge authentique la chaîne de ce récit.', 'لقطع الخلاف بين جند الشام وجند العراق. وقد جرى ذلك علانية بحضور صحابة يحفظون القرآن، ودافع عنه علي رضي الله عنه بالقول الآتي. وصحح السيوطي سند هذا الأثر.', 'Para acabar con una disputa entre soldados de dos regiones. Se hizo a la vista de todos, ante Compañeros que sabían el Corán de memoria, y ‘Ali lo defendió con las palabras de abajo. As-Suyuti juzga auténtica la cadena de este relato.'),
    l: 'hadith',
    r: ['bukhari:4987', 'book:masahif', 'book:itqan'],
    books: [
      {
        id: 'ali',
        ar: 'فوالله ما فعل الذي فعل في المصاحف إلا عن ملأ منا جميعًا',
        meaning: t('‘Ali ibn Abi Talib: “By God, what he did with the Mushafs he did only before us all, with our agreement.”', '‘Ali ibn Abi Talib : « Par Dieu, ce qu’il a fait des Mushafs, il ne l’a fait que devant nous tous, avec notre accord. »', 'من كلام علي بن أبي طالب في عثمان رضي الله عنهما.', '‘Ali ibn Abi Talib: «Por Dios, lo que hizo con los Mushaf solo lo hizo ante todos nosotros, con nuestro acuerdo».'),
        book: 'masahif',
        at: [13067, 79],
        p: '97',
      },
    ],
  },
]

const ALL = [MAGHREB, ...WHO, ...KEPT, ...ALIKE, ...MANUSCRIPTS, ...QUESTIONS_QW]

/** The hadith quoted on this page, for the checker. */
export const QURAN_WRITING_QUOTES: (Supplication & { where: string })[] = ALL.flatMap((p) => (p.quotes ?? []).map((d) => ({ where: `quran/${p.id}/${d.id}`, ...d })))

/** The sentences copied from books, for the checker. */
export const QURAN_WRITING_BOOKS: (BookQuote & { where: string })[] = ALL.flatMap((p) => (p.books ?? []).map((b) => ({ where: `quran/${p.id}/${b.id}`, ...b })))

/** References with no quote, for the checker. */
export const QURAN_WRITING_REFS: { where: string; r: Ref[] }[] = [
  ...ALL.map((p) => ({ where: `quran/${p.id}`, r: p.r })),
  ...RECITATIONS.map((c) => ({ where: `quran/${c.id}`, r: c.r })),
  { where: 'quran/signs', r: SIGNS_REFS },
  { where: 'quran/stages', r: STAGE_VERSES.map((v) => v.r) },
]
