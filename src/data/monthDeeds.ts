// The reward (ajr) of good deeds, month by month (issue #77): what counts in every month, then what a hadith promises
// for one month. Every Arabic hadith is copied from the hadith it cites and checked by `npm run verify:duas`.
//
// Rule of this file: a special reward for a month is given only with its hadith. For the months without one, the page
// says so, and points at the deeds of every month.
import type { L4, Level, Ref } from './types'
import type { Supplication } from './duas'
import type { QwPoint } from './quranWriting'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })
const Q = (id: string, ar: string, r: Ref, meaning: L4, grade?: L4): Supplication => ({ id, ar, r: [r], l: 'hadith', meaning, ...(grade && { grade }) })
const HASAN_SAHIH = t('Hasan (at-Tirmidhi), sahih (al-Albani)', 'Hasan (at-Tirmidhi), sahih (al-Albani)', 'حسن (الترمذي)، صحيح (الألباني)', 'Hasan (at-Tirmidhi), sahih (al-Albani)')
const HASAN = t('Hasan (al-Albani)', 'Hasan (al-Albani)', 'حسن (الألباني)', 'Hasan (al-Albani)')

export const EVERY_MONTH: QwPoint[] = [
  {
    id: 'hasana',
    title: t('What a hasanah is, and its ajr', 'La hasana, et son ajr', 'الحسنة وأجرها', 'Qué es una hasana, y su ayr'),
    text: t(
      'A hasanah is a good deed, and also what is written for it. Ajr is the reward Allah gives for it. A good deed is written ten times over, up to seven hundred times and more; a bad deed is written once.',
      'La hasana est une bonne action, et aussi ce qui est inscrit pour elle. L’ajr est la récompense qu’Allah en donne. Une bonne action est inscrite dix fois, jusqu’à sept cents fois et plus ; une mauvaise est inscrite une seule fois.',
      'الحسنة هي العمل الصالح، وهي أيضًا ما يُكتب لصاحبه. والأجر هو الثواب من الله عليها. تُكتب الحسنة بعشر أمثالها إلى سبعمائة ضعف وأكثر، وتُكتب السيئة واحدة.',
      'Una hasana es una buena obra, y también lo que se escribe por ella. El ayr es la recompensa que Allah da por ella. Una buena obra se escribe diez veces, hasta setecientas y más; una mala se escribe una sola vez.',
    ),
    l: 'hadith',
    r: ['6:160', 'bukhari:6491'],
    quotes: [Q('hasana', 'فَإِنْ هُوَ هَمَّ بِهَا فَعَمِلَهَا كَتَبَهَا اللَّهُ لَهُ عِنْدَهُ عَشْرَ حَسَنَاتٍ إِلَى سَبْعِمِائَةِ ضِعْفٍ', 'bukhari:6491', t('If he intends it and does it, Allah writes it with Him as ten good deeds, up to seven hundred times.', 'S’il en a l’intention et l’accomplit, Allah l’inscrit auprès de Lui comme dix bonnes actions, jusqu’à sept cents fois.', 'من حديث ابن عباس فيما يرويه النبي ﷺ عن ربه.', 'Si la intenta y la hace, Allah la escribe junto a Él como diez buenas obras, hasta setecientas veces.'))],
  },
  {
    id: 'three-days',
    title: t('Three days of fasting a month', 'Trois jours de jeûne par mois', 'صيام ثلاثة أيام من كل شهر', 'Tres días de ayuno al mes'),
    text: t(
      'Three days, ten times over, make a whole month: whoever keeps this is as if he fasted all his life. The best are the 13th, 14th and 15th.',
      'Trois jours, comptés dix fois, font un mois entier : qui s’y tient est comme s’il jeûnait toute sa vie. Les meilleurs sont les 13, 14 et 15.',
      'ثلاثة أيام بعشر أمثالها شهر كامل، فمن داوم عليها فكأنما صام الدهر. وأفضلها الثالث عشر والرابع عشر والخامس عشر.',
      'Tres días, contados diez veces, hacen un mes entero: quien lo mantiene es como si ayunara toda su vida. Los mejores son el 13, el 14 y el 15.',
    ),
    l: 'hadith',
    r: ['bukhari:1976', 'tirmidhi:761'],
    quotes: [Q('three-days', 'وَصُمْ مِنَ الشَّهْرِ ثَلاَثَةَ أَيَّامٍ، فَإِنَّ الْحَسَنَةَ بِعَشْرِ أَمْثَالِهَا، وَذَلِكَ مِثْلُ صِيَامِ الدَّهْرِ', 'bukhari:1976', t('Fast three days of the month, for a good deed is rewarded ten times, and that is like fasting for a lifetime.', 'Jeûne trois jours du mois, car la bonne action est comptée dix fois, et c’est comme jeûner toute la vie.', 'قاله ﷺ لعبد الله بن عمرو.', 'Ayuna tres días del mes, pues la buena obra se cuenta diez veces, y eso es como ayunar toda la vida.'))],
    more: { href: '/fasting#white-days', label: t('The white days, and why the middle of the month', 'Les jours blancs, et pourquoi le milieu du mois', 'الأيام البيض، ولماذا وسط الشهر', 'Los días blancos, y por qué la mitad del mes') },
  },
  {
    id: 'monday-thursday',
    title: t('Monday and Thursday', 'Le lundi et le jeudi', 'الاثنين والخميس', 'El lunes y el jueves'),
    text: t(
      'Deeds are shown to Allah on these two days, and he liked to be fasting then.',
      'Les œuvres sont présentées à Allah ces deux jours-là, et il aimait être à jeun à ce moment.',
      'تُعرض الأعمال على الله في هذين اليومين، وكان ﷺ يحب أن يُعرض عمله وهو صائم.',
      'Las obras se presentan a Allah esos dos días, y a él le gustaba estar ayunando entonces.',
    ),
    l: 'hadith',
    r: ['tirmidhi:747'],
    quotes: [Q('monday-thursday', 'تُعْرَضُ الأَعْمَالُ يَوْمَ الاِثْنَيْنِ وَالْخَمِيسِ فَأُحِبُّ أَنْ يُعْرَضَ عَمَلِي وَأَنَا صَائِمٌ', 'tirmidhi:747', t('Deeds are presented on Monday and Thursday, and I like my deeds to be presented while I am fasting.', 'Les œuvres sont présentées le lundi et le jeudi, et j’aime que mes œuvres le soient pendant que je jeûne.', 'رواه أبو هريرة.', 'Las obras se presentan el lunes y el jueves, y me gusta que las mías se presenten mientras ayuno.'), HASAN_SAHIH)],
  },
  {
    id: 'steady',
    title: t('A little, but always', 'Peu, mais toujours', 'القليل الدائم', 'Poco, pero siempre'),
    text: t(
      'A small deed kept through the twelve months is dearer to Allah than a great effort in one month and nothing after.',
      'Une petite œuvre gardée pendant les douze mois est plus aimée d’Allah qu’un grand effort d’un mois, puis plus rien.',
      'عمل قليل تداوم عليه في الشهور كلها أحب إلى الله من اجتهاد شهر ثم انقطاع.',
      'Una obra pequeña mantenida los doce meses es más amada por Allah que un gran esfuerzo de un mes y luego nada.',
    ),
    l: 'hadith',
    r: ['bukhari:6464'],
    quotes: [Q('steady', 'وَأَنَّ أَحَبَّ الأَعْمَالِ أَدْوَمُهَا إِلَى اللَّهِ، وَإِنْ قَلَّ', 'bukhari:6464', t('The deeds most loved by Allah are the most constant, even if they are few.', 'Les œuvres les plus aimées d’Allah sont les plus constantes, même si elles sont peu nombreuses.', 'روته عائشة.', 'Las obras más amadas por Allah son las más constantes, aunque sean pocas.'))],
  },
]

export interface MonthDeed {
  title: L4
  text: L4
  l: Level
  r: Ref[]
  quotes?: Supplication[]
}

/** What the hadith promise for one month, beyond the days already listed in MONTHS (hijri.ts). */
export const MONTH_DEEDS: Record<number, MonthDeed[]> = {
  8: [
    {
      title: t('Why he fasted so much in it', 'Pourquoi il y jeûnait tant', 'سبب إكثاره من الصيام فيه', 'Por qué ayunaba tanto en él'),
      text: t('People forget it, between Rajab and Ramadan, and deeds are raised to Allah in it.', 'Les gens l’oublient, entre Rajab et Ramadan, et les œuvres y sont élevées vers Allah.', 'يغفل الناس عنه بين رجب ورمضان، وفيه تُرفع الأعمال إلى الله.', 'La gente lo olvida, entre Rayab y Ramadán, y en él las obras se elevan a Allah.'),
      l: 'hadith',
      r: [],
      quotes: [Q('shaban-raised', 'وَهُوَ شَهْرٌ تُرْفَعُ فِيهِ الأَعْمَالُ إِلَى رَبِّ الْعَالَمِينَ فَأُحِبُّ أَنْ يُرْفَعَ عَمَلِي وَأَنَا صَائِمٌ', 'nasai:2357', t('It is a month in which deeds are raised to the Lord of the worlds, and I like my deeds to be raised while I am fasting.', 'C’est un mois où les œuvres sont élevées vers le Seigneur des mondes, et j’aime que les miennes le soient pendant que je jeûne.', 'من حديث أسامة بن زيد.', 'Es un mes en que las obras se elevan al Señor de los mundos, y me gusta que las mías se eleven mientras ayuno.'), HASAN)],
    },
  ],
  9: [
    {
      title: t('Past sins forgiven', 'Les péchés passés pardonnés', 'مغفرة ما تقدم من الذنوب', 'El perdón de los pecados pasados'),
      text: t('Promised for three things done with faith and hope of reward: the fast, the night prayer of the month, and the Night of Decree.', 'Promis pour trois choses faites avec foi et espoir de récompense : le jeûne, la prière de nuit du mois, et la Nuit du Destin.', 'وُعد بها من صام رمضان، ومن قامه، ومن قام ليلة القدر، إيمانًا واحتسابًا.', 'Prometido por tres cosas hechas con fe y esperanza de recompensa: el ayuno, la oración nocturna del mes y la Noche del Decreto.'),
      l: 'hadith',
      r: [],
      quotes: [
        Q('ramadan-fast', 'مَنْ قَامَ لَيْلَةَ الْقَدْرِ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ، وَمَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ', 'bukhari:1901', t('Whoever stands in prayer on the Night of Decree with faith and hope of reward, his past sins are forgiven; and whoever fasts Ramadan with faith and hope of reward, his past sins are forgiven.', 'Quiconque prie la Nuit du Destin avec foi et espoir de récompense, ses péchés passés lui sont pardonnés ; et quiconque jeûne Ramadan avec foi et espoir de récompense, ses péchés passés lui sont pardonnés.', 'رواه أبو هريرة. والاحتساب: طلب الأجر من الله.', 'A quien reza la Noche del Decreto con fe y esperanza de recompensa se le perdonan sus pecados pasados; y a quien ayuna Ramadán con fe y esperanza de recompensa se le perdonan sus pecados pasados.')),
        Q('ramadan-nights', 'مَنْ قَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ', 'bukhari:37', t('Whoever stands in prayer in Ramadan with faith and hope of reward, his past sins are forgiven.', 'Quiconque prie les nuits de Ramadan avec foi et espoir de récompense, ses péchés passés lui sont pardonnés.', 'رواه أبو هريرة.', 'A quien reza en Ramadán con fe y esperanza de recompensa se le perdonan sus pecados pasados.')),
      ],
    },
    {
      title: t('A reward without a number', 'Une récompense sans chiffre', 'أجر الصيام بلا عدد', 'Una recompensa sin número'),
      text: t('Other deeds are counted; the reward of the fast is with Allah alone.', 'Les autres œuvres sont comptées ; la récompense du jeûne est auprès d’Allah seul.', 'لسائر الأعمال عدد معلوم، أما أجر الصيام فعند الله.', 'Las demás obras se cuentan; la recompensa del ayuno está solo junto a Allah.'),
      l: 'hadith',
      r: [],
      quotes: [Q('fast-mine', 'كُلُّ عَمَلِ ابْنِ آدَمَ لَهُ إِلاَّ الصِّيَامَ، فَإِنَّهُ لِي، وَأَنَا أَجْزِي بِهِ', 'bukhari:1904', t('Every deed of the son of Adam is his, except fasting: it is Mine, and I reward it.', 'Toute œuvre du fils d’Adam est à lui, sauf le jeûne : il est à Moi, et c’est Moi qui le récompense.', 'حديث قدسي رواه أبو هريرة.', 'Toda obra del hijo de Adán es suya, salvo el ayuno: es Mío, y Yo lo recompenso.'))],
    },
    {
      title: t('An ‘Umrah like a Hajj', 'Une ‘Omra comme un Hajj', 'عمرة تعدل حجة', 'Una ‘Umra como un Hayy'),
      text: t('In reward: it does not replace the Hajj that is a duty.', 'En récompense : elle ne remplace pas le Hajj obligatoire.', 'في الثواب، ولا تُجزئ عن حجة الفريضة.', 'En recompensa: no sustituye al Hayy obligatorio.'),
      l: 'hadith',
      r: [],
      quotes: [Q('ramadan-umrah', 'فَإِنَّ عُمْرَةً فِي رَمَضَانَ حَجَّةٌ', 'bukhari:1782', t('An ‘Umrah in Ramadan is a Hajj.', 'Une ‘Omra en Ramadan est un Hajj.', 'قاله ﷺ لامرأة من الأنصار لم تتمكن من الحج معه.', 'Una ‘Umra en Ramadán es un Hayy.'))],
    },
  ],
  10: [
    {
      title: t('No bad luck in Shawwal', 'Pas de malheur en Chawwal', 'لا شؤم في الزواج في شوال', 'Ninguna mala suerte en Shawwal'),
      text: t('The Arabs avoided marrying in it. ‘A’ishah answered them with her own marriage.', 'Les Arabes évitaient de s’y marier. ‘A’icha leur répondit par son propre mariage.', 'كان أهل الجاهلية يكرهون الزواج فيه، فردّت عائشة عليهم بزواجها.', 'Los árabes evitaban casarse en él. ‘A’isha les respondió con su propio matrimonio.'),
      l: 'hadith',
      r: [],
      quotes: [{ ...Q('shawwal-marriage', 'تَزَوَّجَنِي رَسُولُ اللَّهِ ﷺ فِي شَوَّالٍ', 'muslim:1423', t('The Messenger of Allah ﷺ married me in Shawwal.', 'Le Messager d’Allah ﷺ m’a épousée en Chawwal.', 'من كلام عائشة.', 'El Mensajero de Allah ﷺ se casó conmigo en Shawwal.')), src: ['تَزَوَّجَنِي رَسُولُ اللَّهِ', 'فِي شَوَّالٍ'] }],
    },
  ],
  11: [
    {
      title: t('What an ‘Umrah expiates', 'Ce qu’expie une ‘Omra', 'أجر العمرة', 'Lo que expía una ‘Umra'),
      text: t('This holds in every month; he chose this one for his own.', 'Cela vaut en tout mois ; il choisit celui-ci pour les siennes.', 'وهذا في كل شهر، وقد اختار ﷺ هذا الشهر لعُمَره.', 'Esto vale en cualquier mes; él eligió este para las suyas.'),
      l: 'hadith',
      r: [],
      quotes: [Q('umrah-expiates', 'الْعُمْرَةُ إِلَى الْعُمْرَةِ كَفَّارَةٌ لِمَا بَيْنَهُمَا', 'bukhari:1773', t('One ‘Umrah to the next expiates what is between them.', 'D’une ‘Omra à l’autre, ce qui est entre elles est expié.', 'رواه أبو هريرة.', 'De una ‘Umra a la siguiente se expía lo que hay entre ellas.'))],
    },
  ],
  12: [
    {
      title: t('The reward of the Hajj', 'La récompense du Hajj', 'أجر الحج', 'La recompensa del Hayy'),
      text: t('An accepted Hajj is rewarded with Paradise, and the pilgrim who keeps from foul speech and sin comes home as on the day he was born.', 'Un Hajj agréé a pour récompense le Paradis, et le pèlerin qui évite les paroles obscènes et le péché rentre comme au jour de sa naissance.', 'الحج المبرور جزاؤه الجنة، ومن حج فلم يرفث ولم يفسق رجع كيوم ولدته أمه.', 'Un Hayy aceptado tiene por recompensa el Paraíso, y el peregrino que evita las palabras obscenas y el pecado vuelve como el día en que nació.'),
      l: 'hadith',
      r: [],
      quotes: [
        Q('hajj-paradise', 'وَالْحَجُّ الْمَبْرُورُ لَيْسَ لَهُ جَزَاءٌ إِلاَّ الْجَنَّةُ', 'bukhari:1773', t('An accepted Hajj has no reward but Paradise.', 'Le Hajj agréé n’a d’autre récompense que le Paradis.', 'رواه أبو هريرة. والمبرور: المقبول الذي لا إثم فيه.', 'El Hayy aceptado no tiene más recompensa que el Paraíso.')),
        Q('hajj-newborn', 'مَنْ حَجَّ لِلَّهِ فَلَمْ يَرْفُثْ وَلَمْ يَفْسُقْ رَجَعَ كَيَوْمِ وَلَدَتْهُ أُمُّهُ', 'bukhari:1521', t('Whoever makes the Hajj for Allah, without foul speech or sin, comes back as on the day his mother bore him.', 'Quiconque fait le Hajj pour Allah, sans parole obscène ni péché, revient comme au jour où sa mère l’a mis au monde.', 'رواه أبو هريرة.', 'Quien hace el Hayy por Allah, sin palabra obscena ni pecado, vuelve como el día en que lo dio a luz su madre.')),
      ],
    },
  ],
}

/** In the four sacred months. */
export const SACRED_REWARD: MonthDeed = {
  title: t('Deeds weigh more', 'Les œuvres y pèsent plus', 'العمل فيه أعظم', 'Las obras pesan más'),
  text: t('A sacred month: the early scholars said that a good deed and its reward weigh more in it, and so does a sin.', 'Un mois sacré : les premiers savants disaient qu’une bonne œuvre et sa récompense y pèsent davantage, et le péché aussi.', 'شهر حرام: قال ابن عباس إن العمل الصالح والأجر فيه أعظم، والذنب فيه أعظم.', 'Un mes sagrado: los primeros sabios decían que una buena obra y su recompensa pesan más en él, y también el pecado.'),
  l: 'tradition',
  r: ['9:36'],
}

/** The months for which no authentic hadith is given here. */
export const NO_SPECIAL_MONTHS = [2, 3, 4, 5, 6]
export const NO_SPECIAL: L4 = t(
  'We know of no authentic hadith that sets a special act of worship or a special reward for this month. What counts in every month counts here.',
  'Nous ne connaissons aucun hadith authentique qui fixe un acte d’adoration ou une récompense propre à ce mois. Ce qui compte chaque mois compte ici.',
  'لا نعلم حديثًا صحيحًا يخص هذا الشهر بعبادة أو أجر معيّن. وما يُؤجر عليه في كل شهر يُؤجر عليه فيه.',
  'No conocemos ningún hadiz auténtico que fije un acto de adoración o una recompensa propios de este mes. Lo que cuenta cada mes cuenta aquí.',
)

/** For `npm run verify:duas`. */
const ALL = [...Object.entries(MONTH_DEEDS).flatMap(([m, ds]) => ds.map((x) => ({ id: m, ...x })))]
export const DEED_QUOTES = [...EVERY_MONTH.flatMap((p) => p.quotes ?? []), ...ALL.flatMap((x) => x.quotes ?? [])].map((x) => ({ where: `monthDeeds/${x.id}`, ...x }))
export const DEED_REFS = [...EVERY_MONTH.map((p) => ({ where: `monthDeeds/${p.id}`, r: p.r })), ...ALL.map((x) => ({ where: `monthDeeds/${x.id}`, r: x.r })), { where: 'monthDeeds/sacred', r: SACRED_REWARD.r }]
