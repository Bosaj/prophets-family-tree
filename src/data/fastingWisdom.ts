// Fasting (issue #79): why it was prescribed, the white days and why they fall in the middle of the month, what studies
// say about the moon and the human body, and the days on which one fasts or does not.
//
// Rules of this file. The reason for fasting is the one the Qur'an gives; health is never offered as the reason. What a
// scholar deduced is shown as his view, with his sentence. A study is cited for what its own abstract says, and studies
// that disagree are shown together. Arabic is copied from its source and checked by `npm run verify:duas`.
import type { L4, Level, Ref } from './types'
import type { Supplication } from './duas'
import type { BookQuote, Paper, QwPoint } from './quranWriting'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })
const Q = (id: string, ar: string, r: Ref, meaning: L4, grade?: L4): Supplication => ({ id, ar, r: [r], l: 'hadith', meaning, ...(grade && { grade }) })
const B = (id: string, book: string, at: [number, number], p: string, ar: string, meaning: L4): BookQuote => ({ id, book, at, p, ar, meaning })
const doi = (label: string, id: string): Paper => ({ label, url: `https://doi.org/${id}` })
const SAHIH = t('Sahih (al-Albani)', 'Sahih (al-Albani)', 'صحيح (الألباني)', 'Sahih (al-Albani)')

/** Why Allah prescribed it. */
export const FAST_WISDOM: QwPoint[] = [
  {
    id: 'taqwa',
    title: t('The aim the Qur’an names: taqwa', 'Le but que nomme le Coran : la taqwa', 'الغاية التي سمّاها القرآن: التقوى', 'El fin que nombra el Corán: la taqwa'),
    text: t(
      'Taqwa is to live mindful of Allah and to keep from what displeases Him. Whoever can leave water and bread for Him, though they are lawful, learns to leave what is forbidden. The verse adds that peoples before us fasted too.',
      'La taqwa, c’est vivre conscient d’Allah et se garder de ce qui Lui déplaît. Qui peut laisser pour Lui l’eau et le pain, pourtant licites, apprend à laisser l’interdit. Le verset ajoute que les peuples d’avant nous jeûnaient aussi.',
      'التقوى أن يستحضر العبد ربه ويجتنب ما يسخطه. ومن ترك لله الماء والخبز وهما حلال، تعلّم أن يترك الحرام. وتذكر الآية أن الصيام كُتب على من قبلنا أيضًا.',
      'La taqwa es vivir consciente de Allah y guardarse de lo que Le desagrada. Quien puede dejar por Él el agua y el pan, aunque son lícitos, aprende a dejar lo prohibido. La aleya añade que los pueblos anteriores también ayunaban.',
    ),
    l: 'quran',
    r: ['2:183'],
    books: [B('ibnkathir', 'ibnkathir', [8473, 546], '1/497', 'لما فيه زكاة النفس وطهارتها وتنقيتها من الأخلاط الرديئة والأخلاق الرذيلة', t('…for the growth of the soul in it, its purity, and its cleansing from bad mixtures and low manners.', '…pour ce qu’il contient de croissance de l’âme, de pureté, et de nettoyage des mauvais mélanges et des bas comportements.', 'قاله ابن كثير في تفسير الآية.', '…por el crecimiento del alma que hay en él, su pureza y su limpieza de las malas mezclas y los bajos modales.'))],
  },
  {
    id: 'secret',
    title: t('A secret between you and Him', 'Un secret entre toi et Lui', 'سرّ بينك وبينه', 'Un secreto entre tú y Él'),
    text: t(
      'Prayer and alms can be seen. Nobody knows whether you drank when alone. So Allah calls the fast His own, and rewards it Himself.',
      'La prière et l’aumône se voient. Personne ne sait si tu as bu quand tu étais seul. Aussi Allah dit que le jeûne est à Lui, et Il le récompense Lui-même.',
      'الصلاة والصدقة يراهما الناس، ولا يعلم أحد هل شربت وأنت وحدك. لذلك نسب الله الصوم إلى نفسه، وتولّى جزاءه.',
      'La oración y la limosna se ven. Nadie sabe si bebiste estando a solas. Por eso Allah dice que el ayuno es Suyo, y lo recompensa Él mismo.',
    ),
    l: 'hadith',
    r: ['bukhari:1904'],
    books: [B('secret', 'zadmaad', [21713, 502], '2/27', 'وَهُوَ سِرٌّ بَيْنَ الْعَبْدِ وَرَبِّهِ لَا يَطَّلِعُ عَلَيْهِ سِوَاهُ', t('It is a secret between the servant and his Lord; no one else sees it.', 'C’est un secret entre le serviteur et son Seigneur ; nul autre ne le voit.', 'من كلام ابن القيم.', 'Es un secreto entre el siervo y su Señor; nadie más lo ve.'))],
  },
  {
    id: 'mastery',
    title: t('To be master of oneself', 'Être maître de soi', 'أن تملك نفسك', 'Ser dueño de uno mismo'),
    text: t(
      'The Prophet ﷺ called the fast a shield, and advised it to those who cannot marry yet. Ibn al-Qayyim says that it weans the soul from its habits.',
      'Le Prophète ﷺ a appelé le jeûne un bouclier, et l’a conseillé à qui ne peut pas encore se marier. Ibn al-Qayyim dit qu’il sèvre l’âme de ses habitudes.',
      'سمّاه النبي ﷺ جُنّة، أي وقاية، وأوصى به من لم يقدر على الزواج. وقال ابن القيم إنه فطام للنفس عن مألوفاتها.',
      'El Profeta ﷺ llamó al ayuno un escudo, y lo aconsejó a quien aún no puede casarse. Ibn al-Qayyim dice que desteta al alma de sus costumbres.',
    ),
    l: 'hadith',
    r: ['bukhari:1894', 'bukhari:1905'],
    quotes: [Q('shield', 'الصِّيَامُ جُنَّةٌ، فَلاَ يَرْفُثْ وَلاَ يَجْهَلْ، وَإِنِ امْرُؤٌ قَاتَلَهُ أَوْ شَاتَمَهُ فَلْيَقُلْ إِنِّي صَائِمٌ', 'bukhari:1894', t('Fasting is a shield: so let him not speak obscenely nor act foolishly, and if someone fights or insults him, let him say: I am fasting.', 'Le jeûne est un bouclier : qu’il ne dise pas d’obscénités et n’agisse pas en insensé, et si quelqu’un le combat ou l’insulte, qu’il dise : je jeûne.', 'رواه أبو هريرة. والرفث: الكلام الفاحش وما يتصل به.', 'El ayuno es un escudo: que no diga obscenidades ni actúe con necedad, y si alguien lo combate o lo insulta, que diga: estoy ayunando.'))],
    books: [B('aim', 'zadmaad', [21713, 502], '2/27', 'الْمَقْصُودُ مِنَ الصِّيَامِ حَبْسَ النَّفْسِ عَنِ الشَّهَوَاتِ، وَفِطَامَهَا عَنِ الْمَأْلُوفَاتِ', t('The purpose of the fast is to hold the soul back from its desires and to wean it from what it is used to.', 'Le but du jeûne est de retenir l’âme de ses désirs et de la sevrer de ce à quoi elle est habituée.', 'من كلام ابن القيم.', 'El propósito del ayuno es contener al alma de sus deseos y destetarla de aquello a lo que está acostumbrada.'))],
  },
  {
    id: 'tongue',
    title: t('The tongue fasts too', 'La langue jeûne aussi', 'اللسان يصوم أيضًا', 'La lengua también ayuna'),
    text: t(
      'Hunger is the means, not the goal. A fast that leaves lying and wronging as they were has missed what was asked.',
      'La faim est le moyen, non le but. Un jeûne qui laisse intacts le mensonge et l’injustice a manqué ce qui était demandé.',
      'الجوع وسيلة لا غاية. ومن صام وبقي على الكذب والظلم فقد فاته المطلوب.',
      'El hambre es el medio, no el fin. Un ayuno que deja intactas la mentira y la injusticia no ha alcanzado lo que se pedía.',
    ),
    l: 'hadith',
    r: ['bukhari:1903'],
    quotes: [Q('false-speech', 'مَنْ لَمْ يَدَعْ قَوْلَ الزُّورِ وَالْعَمَلَ بِهِ فَلَيْسَ لِلَّهِ حَاجَةٌ فِي أَنْ يَدَعَ طَعَامَهُ وَشَرَابَهُ', 'bukhari:1903', t('Whoever does not give up false speech and acting on it, Allah has no need of his giving up his food and drink.', 'Quiconque ne laisse pas la parole mensongère et les actes qui en découlent, Allah n’a nul besoin qu’il laisse sa nourriture et sa boisson.', 'رواه أبو هريرة. والزور: الكذب والباطل.', 'Quien no deja la palabra falsa y el obrar según ella, Allah no necesita que deje su comida y su bebida.'))],
  },
  {
    id: 'hungry',
    title: t('To remember those who are hungry', 'Se souvenir de ceux qui ont faim', 'تذكّر الجائعين', 'Recordar a los que tienen hambre'),
    text: t('One day without food says more about poverty than many words.', 'Un jour sans manger en dit plus sur la pauvreté que beaucoup de mots.', 'يوم بلا طعام يعرّفك بحال الفقير أكثر من كلام كثير.', 'Un día sin comer dice más de la pobreza que muchas palabras.'),
    l: 'tradition',
    r: [],
    books: [B('hungry', 'zadmaad', [21713, 502], '2/27', 'وَيُذَكِّرُهَا بِحَالِ الْأَكْبَادِ الْجَائِعَةِ مِنَ الْمَسَاكِينِ', t('…and it reminds the soul of the state of the hungry among the poor.', '…et il rappelle à l’âme l’état des pauvres qui ont faim.', 'من كلام ابن القيم. والأكباد الجائعة: كناية عن الجياع.', '…y recuerda al alma el estado de los pobres que pasan hambre.'))],
  },
  {
    id: 'ease',
    title: t('Thanks, and ease', 'La gratitude, et la facilité', 'الشكر واليسر', 'La gratitud, y la facilidad'),
    text: t(
      'Ramadan is fasted in thanks for the Qur’an that came down in it. In the same verse Allah says that He wants ease for us, not hardship: the sick and the traveller fast later.',
      'On jeûne Ramadan en remerciement pour le Coran qui y descendit. Dans le même verset, Allah dit qu’Il veut pour nous la facilité, non la difficulté : le malade et le voyageur jeûnent plus tard.',
      'يُصام رمضان شكرًا على القرآن الذي أُنزل فيه. وفي الآية نفسها أن الله يريد بنا اليسر لا العسر، فالمريض والمسافر يصومان بعد ذلك.',
      'Se ayuna Ramadán en agradecimiento por el Corán que descendió en él. En la misma aleya Allah dice que quiere para nosotros la facilidad, no la dificultad: el enfermo y el viajero ayunan más tarde.',
    ),
    l: 'quran',
    r: ['2:185'],
  },
]

export const FAST_REWARD: QwPoint[] = [
  {
    id: 'rayyan',
    title: t('A gate of Paradise of its own', 'Une porte du Paradis à eux', 'باب في الجنة للصائمين', 'Una puerta del Paraíso para ellos'),
    text: t('Its name, ar-Rayyan, comes from quenched thirst.', 'Son nom, ar-Rayyan, vient de la soif étanchée.', 'والريّان من الرِّيّ، وهو ضد العطش.', 'Su nombre, ar-Rayyan, viene de la sed saciada.'),
    l: 'hadith',
    r: [],
    quotes: [Q('rayyan', 'إِنَّ فِي الْجَنَّةِ بَابًا يُقَالُ لَهُ الرَّيَّانُ، يَدْخُلُ مِنْهُ الصَّائِمُونَ يَوْمَ الْقِيَامَةِ', 'bukhari:1896', t('In Paradise there is a gate called ar-Rayyan; those who fast enter by it on the Day of Resurrection.', 'Il y a au Paradis une porte appelée ar-Rayyan ; ceux qui jeûnent y entrent le Jour de la Résurrection.', 'رواه سهل بن سعد.', 'En el Paraíso hay una puerta llamada ar-Rayyan; por ella entran los que ayunan el Día de la Resurrección.'))],
  },
  {
    id: 'joys',
    title: t('Two joys', 'Deux joies', 'فرحتان', 'Dos alegrías'),
    text: t('One each evening, and one that remains.', 'Une chaque soir, et une qui demeure.', 'فرحة كل مساء، وفرحة تبقى.', 'Una cada tarde, y otra que permanece.'),
    l: 'hadith',
    r: [],
    quotes: [Q('joys', 'لِلصَّائِمِ فَرْحَتَانِ يَفْرَحُهُمَا إِذَا أَفْطَرَ فَرِحَ، وَإِذَا لَقِيَ رَبَّهُ فَرِحَ بِصَوْمِهِ', 'bukhari:1904', t('The one who fasts has two joys: when he breaks his fast he is glad, and when he meets his Lord he is glad of his fast.', 'Celui qui jeûne a deux joies : quand il rompt son jeûne il se réjouit, et quand il rencontre son Seigneur il se réjouit de son jeûne.', 'رواه أبو هريرة.', 'El que ayuna tiene dos alegrías: cuando rompe el ayuno se alegra, y cuando encuentra a su Señor se alegra de su ayuno.'))],
  },
  {
    id: 'like',
    title: t('Nothing like it', 'Rien ne lui ressemble', 'لا مثل له', 'Nada se le parece'),
    text: t('Abu Umamah asked for one thing to hold to.', 'Abu Umama demanda une chose à laquelle se tenir.', 'سأله أبو أمامة عن أمر يأخذه عنه.', 'Abu Umama pidió una cosa a la que aferrarse.'),
    l: 'hadith',
    r: [],
    quotes: [Q('like', 'عَلَيْكَ بِالصَّوْمِ فَإِنَّهُ لاَ مِثْلَ لَهُ', 'nasai:2220', t('Hold to fasting, for there is nothing like it.', 'Tiens-toi au jeûne, car rien ne lui ressemble.', 'رواه أبو أمامة.', 'Aférrate al ayuno, pues nada se le parece.'), SAHIH)],
  },
]

/** The white days, 13 to 15 of the Hijri month. */
export const WHITE_DAYS: QwPoint[] = [
  {
    id: 'which',
    title: t('Which days, and what they are worth', 'Quels jours, et ce qu’ils valent', 'أي الأيام هي، وما أجرها', 'Qué días son, y cuánto valen'),
    text: t(
      'The 13th, 14th and 15th of the Hijri month. A good deed counts ten times: three days count as thirty, and whoever keeps them every month is as if he fasted all his life.',
      'Les 13, 14 et 15 du mois hégirien. Une bonne action compte dix fois : trois jours valent trente, et qui les garde chaque mois est comme s’il jeûnait toute sa vie.',
      'الثالث عشر والرابع عشر والخامس عشر من الشهر الهجري. والحسنة بعشر أمثالها، فثلاثة أيام كثلاثين، ومن داوم عليها كل شهر فكأنما صام الدهر.',
      'El 13, el 14 y el 15 del mes de la Hégira. Una buena obra cuenta diez veces: tres días valen treinta, y quien los guarda cada mes es como si ayunara toda su vida.',
    ),
    l: 'hadith',
    r: ['tirmidhi:761', 'nasai:2420', 'bukhari:1979'],
    quotes: [{ ...Q('white-order', 'كَانَ رَسُولُ اللَّهِ ﷺ يَأْمُرُنَا أَنْ نَصُومَ الْبِيضَ ثَلاَثَ عَشْرَةَ وَأَرْبَعَ عَشْرَةَ وَخَمْسَ عَشْرَةَ. قَالَ وَقَالَ هُنَّ كَهَيْئَةِ الدَّهْرِ', 'abudawud:2449', t('The Messenger of Allah ﷺ used to tell us to fast the white days: the thirteenth, fourteenth and fifteenth. He said: They are like a lifetime.', 'Le Messager d’Allah ﷺ nous disait de jeûner les jours blancs : le treize, le quatorze et le quinze. Il dit : ils sont comme toute une vie.', 'رواه قتادة بن ملحان القيسي.', 'El Mensajero de Allah ﷺ nos decía que ayunáramos los días blancos: el trece, el catorce y el quince. Dijo: son como toda una vida.'), SAHIH), src: ['يَأْمُرُنَا أَنْ نَصُومَ الْبِيضَ ثَلاَثَ عَشْرَةَ وَأَرْبَعَ عَشْرَةَ وَخَمْسَ عَشْرَةَ', 'هُنَّ كَهَيْئَةِ الدَّهْرِ'] }],
  },
  {
    id: 'white',
    title: t('Why “white”', 'Pourquoi « blancs »', 'لماذا سُمّيت بيضًا', 'Por qué «blancos»'),
    text: t(
      'The moon lights these nights from their beginning to their end. The day is white by the sun, and its night by the moon.',
      'La lune éclaire ces nuits du début à la fin. Le jour est blanc par le soleil, et sa nuit par la lune.',
      'لأن القمر يضيء لياليها من أولها إلى آخرها، فالنهار أبيض بالشمس، والليل أبيض بالقمر.',
      'La luna ilumina estas noches de principio a fin. El día es blanco por el sol, y su noche por la luna.',
    ),
    l: 'tradition',
    r: [],
    books: [B('why-white', 'fath', [1673, 2516], '4/226', 'وَلَيْسَ فِي الشَّهْرِ يَوْمٌ أَبْيَضُ كُلُّهُ إِلَّا هَذِهِ الْأَيَّامُ؛ لِأَنَّ لَيْلَهَا أَبْيَضُ وَنَهَارَهَا أَبْيَضُ', t('No day of the month is white all of it except these days, because their night is white and their daytime is white.', 'Aucun jour du mois n’est blanc tout entier sauf ces jours-là, car leur nuit est blanche et leur journée est blanche.', 'من كلام ابن حجر في شرح صحيح البخاري.', 'Ningún día del mes es blanco por entero salvo estos, porque su noche es blanca y su jornada es blanca.'))],
  },
  {
    id: 'middle',
    title: t('Why the middle of the month', 'Pourquoi le milieu du mois', 'لماذا وسط الشهر', 'Por qué la mitad del mes'),
    text: t(
      'We know of no hadith that gives the reason. Ibn Hajar offers two: the middle of a thing is its most balanced part; and eclipses usually fall then, when more worship is asked, so whoever fasts these days is ready. A lunar eclipse can indeed only happen at full moon.',
      'Nous ne connaissons aucun hadith qui en donne la raison. Ibn Hajar en propose deux : le milieu d’une chose en est la part la plus équilibrée ; et l’éclipse tombe le plus souvent alors, quand plus d’adoration est demandée, si bien que celui qui jeûne ces jours est prêt. Une éclipse de lune n’arrive en effet qu’à la pleine lune.',
      'لا نعلم حديثًا يذكر السبب. وذكر ابن حجر وجهين: أن وسط الشيء أعدله، وأن الكسوف يقع غالبًا فيها، وقد أُمرنا عنده بمزيد من العبادة، فيكون صائمها مستعدًا. وخسوف القمر لا يكون فعلًا إلا والقمر بدر.',
      'No conocemos ningún hadiz que dé la razón. Ibn Hayar propone dos: el medio de una cosa es su parte más equilibrada; y el eclipse suele caer entonces, cuando se pide más adoración, de modo que quien ayuna esos días está preparado. Un eclipse de luna, en efecto, solo ocurre con luna llena.',
    ),
    l: 'tradition',
    r: [],
    books: [B('why-middle', 'fath', [1673, 2517], '4/227', 'وَتَتَرَجَّحُ الْبِيضُ بِكَوْنِهَا وَسَطَ الشَّهْرِ وَوَسَطُ الشَّيْءِ أَعْدَلُهُ، وَلِأَنَّ الْكُسُوفَ غَالِبًا يَقَعُ فِيهَا', t('The white days are preferred because they are the middle of the month, and the middle of a thing is its most balanced part; and because the eclipse usually occurs in them.', 'Les jours blancs sont préférés parce qu’ils sont le milieu du mois, et que le milieu d’une chose en est la part la plus équilibrée ; et parce que l’éclipse y survient le plus souvent.', 'من كلام ابن حجر في شرح صحيح البخاري.', 'Los días blancos se prefieren porque son la mitad del mes, y el medio de una cosa es su parte más equilibrada; y porque el eclipse suele ocurrir en ellos.'))],
    papers: [{ label: 'NASA', url: 'https://science.nasa.gov/moon/eclipses/' }],
  },
  {
    id: 'any',
    title: t('You missed them? Any three days', 'Tu les as manqués ? Trois jours au choix', 'فاتتك؟ صم أي ثلاثة أيام', '¿Los perdiste? Tres días cualesquiera'),
    text: t(
      'The reward of three days a month does not depend on the date. ‘A’ishah was asked which days he fasted. The white days come first, because he advised them.',
      'La récompense de trois jours par mois ne dépend pas de la date. On demanda à ‘A’icha quels jours il jeûnait. Les jours blancs passent d’abord, parce qu’il les a conseillés.',
      'أجر صيام ثلاثة أيام من الشهر لا يتوقف على تاريخها. سُئلت عائشة: من أي أيام الشهر كان يصوم؟ وتُقدَّم البيض لأنه أوصى بها.',
      'La recompensa de tres días al mes no depende de la fecha. Preguntaron a ‘A’isha qué días ayunaba. Los días blancos van primero, porque él los aconsejó.',
    ),
    l: 'hadith',
    r: [],
    quotes: [Q('any-days', 'لَمْ يَكُنْ يُبَالِي مِنْ أَىِّ أَيَّامِ الشَّهْرِ يَصُومُ', 'muslim:1160', t('He did not mind which days of the month he fasted.', 'Peu lui importait quels jours du mois il jeûnait.', 'من كلام عائشة.', 'No le importaba qué días del mes ayunaba.'))],
  },
  {
    id: 'not-then',
    title: t('Two months are different', 'Deux mois font exception', 'شهران مختلفان', 'Dos meses son distintos'),
    text: t(
      'In Ramadan every day is already fasted. And 13 Dhu al-Hijjah is a day of eating and drinking: that month, fast the 14th, the 15th and another day.',
      'En Ramadan, chaque jour est déjà jeûné. Et le 13 Dhou al-Hijja est un jour où l’on mange et boit : ce mois-là, jeûne le 14, le 15 et un autre jour.',
      'في رمضان تُصام الأيام كلها. والثالث عشر من ذي الحجة يوم أكل وشرب، فصم فيه الرابع عشر والخامس عشر ويومًا آخر.',
      'En Ramadán ya se ayunan todos los días. Y el 13 de Dhu al-Hiyya es un día de comer y beber: ese mes, ayuna el 14, el 15 y otro día.',
    ),
    l: 'hadith',
    r: ['muslim:1141'],
  },
  {
    id: 'adam',
    title: t('A story to leave: Adam’s skin', 'Une histoire à laisser : la peau d’Adam', 'قصة لا تصح: جسد آدم', 'Un relato que hay que dejar: la piel de Adán'),
    text: t(
      'It is told that Adam’s body turned black, then a third of it whitened with each of these fasts. The specialists of hadith judged this report invented.',
      'On raconte que le corps d’Adam noircit, puis qu’un tiers en blanchit à chacun de ces jeûnes. Les spécialistes du hadith ont jugé ce récit inventé.',
      'يُروى أن جسد آدم اسودّ، ثم ابيضّ ثلثه مع صيام كل يوم منها. وقد حكم أهل الحديث على هذه الرواية بالوضع.',
      'Se cuenta que el cuerpo de Adán se ennegreció, y que un tercio blanqueó con cada uno de estos ayunos. Los especialistas del hadiz juzgaron inventado este relato.',
    ),
    r: [],
    books: [B('adam', 'kashshaf', [622, 2258], '5/312', 'هذا حديث لا يُشك في وضعه', t('A hadith whose fabrication is not in doubt.', 'Un hadith dont l’invention ne fait pas de doute.', 'قاله ابن الجوزي، ونقله البهوتي.', 'Un hadiz cuya invención no ofrece duda.'))],
  },
]

/** The moon and the human body: where the idea comes from, and what studies found. */
export const MOON_BODY: QwPoint[] = [
  {
    id: 'origin',
    title: t('Where the idea comes from', 'D’où vient l’idée', 'من أين جاءت الفكرة', 'De dónde viene la idea'),
    text: t(
      'Many say that the full moon stirs the blood or the water of the body, and that this is why we fast then. We know of no hadith that says so. The idea belongs to the old medicine of the four humours: Ibn Sina wrote that they are stirred in the middle of the month, as the light of the moon grows. Ibn al-Qayyim quotes him about cupping, not about fasting.',
      'Beaucoup disent que la pleine lune agite le sang ou l’eau du corps, et que c’est pour cela qu’on jeûne alors. Nous ne connaissons aucun hadith qui le dise. L’idée appartient à l’ancienne médecine des quatre humeurs : Ibn Sina écrivit qu’elles s’agitent au milieu du mois, quand croît la lumière de la lune. Ibn al-Qayyim le cite au sujet de la saignée par ventouses, non du jeûne.',
      'يقول كثيرون إن البدر يهيّج دم الجسم أو ماءه، وإن هذا سبب الصيام عنده. ولا نعلم حديثًا يقول ذلك. والفكرة من الطب القديم القائم على الأخلاط الأربعة: كتب ابن سينا أنها تهيج وسط الشهر مع زيادة نور القمر. ونقل ابن القيم كلامه في الحجامة لا في الصيام.',
      'Muchos dicen que la luna llena agita la sangre o el agua del cuerpo, y que por eso se ayuna entonces. No conocemos ningún hadiz que lo diga. La idea pertenece a la antigua medicina de los cuatro humores: Ibn Sina escribió que se agitan a mitad de mes, cuando crece la luz de la luna. Ibn al-Qayyim lo cita sobre las ventosas, no sobre el ayuno.',
    ),
    r: [],
    books: [B('qanun', 'qanun', [10706, 290], '1/300', 'وسط الشَّهْر حِين تكون الأخلاط هائجة تَابِعَة فِي تزيدها لزيد النُّور فِي جرم الْقَمَر', t('…in the middle of the month, when the humours are stirred, following in their increase the increase of light in the body of the moon.', '…au milieu du mois, quand les humeurs sont agitées, suivant dans leur accroissement celui de la lumière dans le corps de la lune.', 'كلام ابن سينا في وقت الحجامة.', '…a mitad de mes, cuando los humores están agitados, siguiendo en su aumento el de la luz en el cuerpo de la luna.'))],
  },
  {
    id: 'water',
    title: t('The tides, and the water of the body', 'Les marées, et l’eau du corps', 'المدّ والجزر وماء الجسم', 'Las mareas, y el agua del cuerpo'),
    text: t(
      'The moon raises the tides of the seas. A review of 1988 examined its light, its gravity and its tidal force: none was enough to explain an effect on human behaviour.',
      'La lune soulève les marées des mers. Une revue de 1988 examina sa lumière, sa gravité et sa force de marée : aucune ne suffisait à expliquer un effet sur le comportement humain.',
      'القمر يرفع ماء البحار في المدّ. ودرست مراجعة علمية سنة 1988 ضوءه وجاذبيته وقوة المدّ، فلم تجد في شيء منها ما يكفي لتفسير أثر في سلوك الإنسان.',
      'La luna levanta las mareas de los mares. Una revisión de 1988 examinó su luz, su gravedad y su fuerza de marea: ninguna bastaba para explicar un efecto en la conducta humana.',
    ),
    r: [],
    papers: [doi('Culver, Rotton & Kelly, 1988', '10.2466/pr0.1988.62.3.683')],
  },
  {
    id: 'biology',
    title: t('Mood, illness, births', 'Humeur, maladies, naissances', 'المزاج والأمراض والولادات', 'Ánimo, enfermedades, nacimientos'),
    text: t(
      'A review of 2008 found no solid evidence that the lunar cycle regulates human biology. A study of 564,039 births over 62 lunar cycles found no difference from one phase of the moon to another.',
      'Une revue de 2008 n’a trouvé aucune preuve solide que le cycle lunaire règle la biologie humaine. Une étude de 564 039 naissances sur 62 cycles lunaires n’a trouvé aucune différence d’une phase de la lune à l’autre.',
      'لم تجد مراجعة علمية سنة 2008 دليلًا متينًا على أن دورة القمر تنظّم وظائف جسم الإنسان. ولم تجد دراسة شملت 564,039 ولادة في 62 دورة قمرية فرقًا بين طور وآخر من أطوار القمر.',
      'Una revisión de 2008 no halló pruebas sólidas de que el ciclo lunar regule la biología humana. Un estudio de 564 039 nacimientos en 62 ciclos lunares no halló diferencias entre una fase de la luna y otra.',
    ),
    r: [],
    papers: [doi('Foster & Roenneberg, 2008', '10.1016/j.cub.2008.07.003'), doi('Arliss et al., 2005', '10.1016/j.ajog.2004.12.034')],
  },
  {
    id: 'sleep',
    title: t('Sleep: studies disagree', 'Le sommeil : les études divergent', 'النوم: الدراسات مختلفة', 'El sueño: los estudios discrepan'),
    text: t(
      'In a laboratory (2013), people slept about 20 minutes less around the full moon. In daily life (2021), sleep began later and was shorter in the nights before it, when the moon lights the evening. Other studies found little or no link.',
      'En laboratoire (2013), on dormait environ 20 minutes de moins autour de la pleine lune. Dans la vie courante (2021), le sommeil commençait plus tard et durait moins les nuits qui la précèdent, quand la lune éclaire le soir. D’autres études ont trouvé peu ou pas de lien.',
      'في مختبر (2013) نام الناس نحو 20 دقيقة أقل حول ليالي البدر. وفي الحياة اليومية (2021) تأخّر النوم وقصر في الليالي التي تسبقه، حين يضيء القمر أول الليل. ووجدت دراسات أخرى صلة ضعيفة أو لم تجد صلة.',
      'En un laboratorio (2013), se dormía unos 20 minutos menos en torno a la luna llena. En la vida diaria (2021), el sueño empezaba más tarde y era más corto las noches anteriores, cuando la luna ilumina la tarde. Otros estudios hallaron poca relación o ninguna.',
    ),
    r: [],
    papers: [doi('Cajochen et al., 2013', '10.1016/j.cub.2013.06.029'), doi('Casiraghi et al., 2021', '10.1126/sciadv.abe0465'), doi('Cordi et al., 2014', '10.1016/j.cub.2014.05.017')],
  },
  {
    id: 'cycles',
    title: t('Women’s cycles: an open question', 'Les cycles des femmes : question ouverte', 'دورة النساء: سؤال مفتوح', 'Los ciclos de las mujeres: cuestión abierta'),
    text: t(
      'In long records, cycles of more than 27 days kept step with the moon at times, not always. The authors themselves call the influence of the moon controversial.',
      'Dans de longs relevés, des cycles de plus de 27 jours suivaient la lune par moments, non toujours. Les auteurs eux-mêmes disent que l’influence de la lune est controversée.',
      'في سجلات طويلة، وافقت الدورات التي تزيد على 27 يومًا دورة القمر أحيانًا لا دائمًا. ويصف الباحثون أنفسهم أثر القمر بأنه موضع خلاف.',
      'En registros largos, los ciclos de más de 27 días iban a veces al paso de la luna, no siempre. Los propios autores llaman controvertida la influencia de la luna.',
    ),
    r: [],
    papers: [doi('Helfrich-Förster et al., 2021', '10.1126/sciadv.abe1358')],
  },
  {
    id: 'sign',
    title: t('What the moon is for us', 'Ce que la lune est pour nous', 'ما القمر لنا', 'Lo que la luna es para nosotros'),
    text: t(
      'The Qur’an calls it a light with measured stations, so that we know the number of years, and the new moons marks of time for people and for the Hajj. We fast the white days because the Prophet ﷺ taught them, not because of a proven effect on the body.',
      'Le Coran l’appelle une lumière aux stations mesurées, pour que nous connaissions le nombre des années, et les nouvelles lunes des repères du temps pour les gens et pour le Hajj. Nous jeûnons les jours blancs parce que le Prophète ﷺ les a enseignés, non pour un effet prouvé sur le corps.',
      'سمّاه القرآن نورًا وقدّره منازل لنعلم عدد السنين، وجعل الأهلّة مواقيت للناس والحج. ونصوم البيض لأن النبي ﷺ علّمنا ذلك، لا لأثر مُثبت في الجسم.',
      'El Corán la llama luz con estaciones medidas, para que conozcamos el número de los años, y a las lunas nuevas señales del tiempo para la gente y para el Hayy. Ayunamos los días blancos porque el Profeta ﷺ los enseñó, no por un efecto probado en el cuerpo.',
    ),
    l: 'quran',
    r: ['10:5', '2:189'],
  },
]

export const FAST_HEALTH: QwPoint[] = [
  {
    id: 'mixed',
    title: t('What studies of the fast found', 'Ce que les études du jeûne ont trouvé', 'ما وجدته الدراسات عن الصيام', 'Lo que hallaron los estudios del ayuno'),
    text: t(
      'Findings on the health of those who fast Ramadan are mixed. In 70 publications, weight and fat went down a little, then came back towards their level within 2 to 5 weeks. For the heart, a Cochrane review of intermittent fasting found no clear advantage over eating less each day.',
      'Les résultats sur la santé de ceux qui jeûnent Ramadan sont partagés. Dans 70 publications, le poids et la graisse baissaient un peu, puis revenaient vers leur niveau en 2 à 5 semaines. Pour le cœur, une revue Cochrane sur le jeûne intermittent n’a pas trouvé d’avantage net par rapport à manger moins chaque jour.',
      'نتائج الدراسات عن صحة صائمي رمضان متباينة. ففي 70 بحثًا نقص الوزن والدهون قليلًا، ثم عادا نحو مستواهما خلال أسبوعين إلى خمسة. وفي شأن القلب، لم تجد مراجعة كوكرين للصيام المتقطع فائدة واضحة تفوق تقليل الطعام كل يوم.',
      'Los resultados sobre la salud de quienes ayunan Ramadán son dispares. En 70 publicaciones, el peso y la grasa bajaban un poco y luego volvían hacia su nivel en 2 a 5 semanas. Para el corazón, una revisión Cochrane del ayuno intermitente no halló una ventaja clara frente a comer menos cada día.',
    ),
    r: [],
    papers: [doi('Trepanowski & Bloomer, 2010', '10.1186/1475-2891-9-57'), doi('Fernando et al., 2019', '10.3390/nu11020478'), doi('Cochrane, 2021', '10.1002/14651858.CD013496.pub2')],
  },
  {
    id: 'fast-and-be-healthy',
    title: t('“Fast and be healthy”', '« Jeûnez, vous serez en bonne santé »', '«صوموا تصحّوا»', '«Ayunad y tendréis salud»'),
    text: t(
      'Often shared as a hadith. Al-‘Iraqi says that its chain is weak. The fast needs no such support: its reason is in the Qur’an.',
      'Souvent partagé comme un hadith. Al-‘Iraqi dit que sa chaîne est faible. Le jeûne n’a pas besoin de cet appui : sa raison est dans le Coran.',
      'يُتداول على أنه حديث، وقال العراقي إن سنده ضعيف. والصيام لا يحتاج إليه، فحكمته في القرآن.',
      'Se comparte a menudo como hadiz. Al-‘Iraqi dice que su cadena es débil. El ayuno no necesita ese apoyo: su razón está en el Corán.',
    ),
    r: [],
    books: [B('iraqi', 'iraqi', [38171, 1581], '4/1606', 'رواه الطبراني في الأوسط وأبو نعيم في الطب النبوي من حديث أبي هريرة بسند ضعيف', t('At-Tabarani in al-Awsat and Abu Nu‘aym in Prophetic Medicine reported it from Abu Hurayrah, with a weak chain.', 'At-Tabarani dans al-Awsat et Abu Nu‘aym dans la Médecine prophétique l’ont rapporté d’Abu Hurayra, avec une chaîne faible.', 'كلام العراقي في تخريج أحاديث الإحياء.', 'At-Tabarani en al-Awsat y Abu Nu‘aym en la Medicina profética lo transmitieron de Abu Hurayra, con una cadena débil.'))],
  },
  {
    id: 'excused',
    title: t('Who does not fast', 'Qui ne jeûne pas', 'من لا يصوم', 'Quién no ayuna'),
    text: t(
      'The sick and the traveller make up the days later. Whoever can no longer fast, such as an old person, feeds a poor person for each day. If you have diabetes, are pregnant or take medicine, ask your doctor first: this page does not replace one.',
      'Le malade et le voyageur rattrapent les jours plus tard. Qui ne peut plus jeûner, comme une personne âgée, nourrit un pauvre pour chaque jour. Si tu es diabétique, enceinte ou sous traitement, demande d’abord à ton médecin : cette page ne le remplace pas.',
      'المريض والمسافر يقضيان ما أفطرا. ومن عجز عن الصيام، كالشيخ الكبير، يطعم مسكينًا عن كل يوم. ومن كان مصابًا بالسكري، أو كانت حاملًا، أو من يتناول دواء، فليسأل طبيبه أولًا، فهذه الصفحة لا تغني عنه.',
      'El enfermo y el viajero recuperan los días más tarde. Quien ya no puede ayunar, como una persona anciana, alimenta a un pobre por cada día. Si tienes diabetes, estás embarazada o tomas medicinas, pregunta primero a tu médico: esta página no lo sustituye.',
    ),
    l: 'quran',
    r: ['2:184', '2:185', 'bukhari:4505'],
    papers: [doi('IDF-DAR, 2021', '10.1016/j.diabres.2021.109185')],
  },
]

export interface FastingRule {
  id: string
  title: L4
  text: L4
  l: Level
  r: Ref[]
}

export const FAST_YES: FastingRule[] = [
  { id: 'white', title: t('The white days', 'Les jours blancs', 'الأيام البيض', 'Los días blancos'), text: t('13, 14 and 15 of each month.', 'Les 13, 14 et 15 de chaque mois.', '13 و14 و15 من كل شهر.', '13, 14 y 15 de cada mes.'), l: 'hadith', r: ['tirmidhi:761'] },
  { id: 'week', title: t('Monday and Thursday', 'Lundi et jeudi', 'الاثنين والخميس', 'Lunes y jueves'), text: t('Deeds are shown to Allah on them.', 'Les œuvres y sont présentées à Allah.', 'تُعرض فيهما الأعمال على الله.', 'En ellos se presentan las obras a Allah.'), l: 'hadith', r: ['tirmidhi:747'] },
  { id: 'shawwal', title: t('Six days of Shawwal', 'Six jours de Chawwal', 'ستة أيام من شوال', 'Seis días de Shawwal'), text: t('With Ramadan, like a lifetime of fasting.', 'Avec Ramadan, comme le jeûne de toute une vie.', 'مع رمضان كصيام الدهر.', 'Con Ramadán, como ayunar toda la vida.'), l: 'hadith', r: ['muslim:1164'] },
  { id: 'arafah', title: t('The day of ‘Arafah', 'Le jour de ‘Arafa', 'يوم عرفة', 'El día de ‘Arafa'), text: t('For those not on Hajj: it expiates two years.', 'Pour qui n’est pas au Hajj : il expie deux années.', 'لغير الحاج، ويكفّر سنتين.', 'Para quien no está en el Hayy: expía dos años.'), l: 'hadith', r: ['muslim:1162'] },
  { id: 'ashura', title: t('‘Ashura, with the 9th', '‘Achoura, avec le 9', 'عاشوراء ومعه التاسع', '‘Ashura, con el 9'), text: t('It expiates the year before.', 'Il expie l’année précédente.', 'يكفّر السنة الماضية.', 'Expía el año anterior.'), l: 'hadith', r: ['muslim:1162', 'muslim:1134'] },
  { id: 'muharram', title: t('The month of Muharram', 'Le mois de Mouharram', 'شهر المحرم', 'El mes de Muharram'), text: t('The best fast after Ramadan.', 'Le meilleur jeûne après Ramadan.', 'أفضل الصيام بعد رمضان.', 'El mejor ayuno después de Ramadán.'), l: 'hadith', r: ['muslim:1163'] },
  { id: 'shaban', title: t('Much of Sha‘ban', 'Une grande part de Cha‘ban', 'أكثر شعبان', 'Gran parte de Sha‘ban'), text: t('He fasted in it more than in any other month but Ramadan.', 'Il y jeûnait plus que dans tout autre mois, hormis Ramadan.', 'كان ﷺ يصوم فيه أكثر من غيره سوى رمضان.', 'Ayunaba en él más que en cualquier otro mes, salvo Ramadán.'), l: 'hadith', r: ['bukhari:1969'] },
  { id: 'dawud', title: t('The fast of Dawud', 'Le jeûne de Dawud', 'صيام داود', 'El ayuno de Dawud'), text: t('One day yes, one day no: the most loved by Allah.', 'Un jour sur deux : le plus aimé d’Allah.', 'يصوم يومًا ويفطر يومًا، وهو أحب الصيام إلى الله.', 'Un día sí y otro no: el más amado por Allah.'), l: 'hadith', r: ['bukhari:1131'] },
]

export const FAST_NO: FastingRule[] = [
  { id: 'eids', title: t('The two Eids', 'Les deux Aïds', 'العيدان', 'Los dos Eid'), text: t('Forbidden.', 'Interdit.', 'يحرم صومهما.', 'Prohibido.'), l: 'hadith', r: ['bukhari:1992'] },
  { id: 'tashriq', title: t('11, 12 and 13 Dhu al-Hijjah', 'Les 11, 12 et 13 Dhou al-Hijja', '11 و12 و13 من ذي الحجة', '11, 12 y 13 de Dhu al-Hiyya'), text: t('Days of eating and drinking.', 'Des jours où l’on mange et boit.', 'أيام أكل وشرب.', 'Días de comer y beber.'), l: 'hadith', r: ['muslim:1141'] },
  { id: 'friday', title: t('Friday on its own', 'Le vendredi seul', 'الجمعة منفردة', 'El viernes solo'), text: t('Add the day before or the day after.', 'Ajoute la veille ou le lendemain.', 'إلا أن تصوم يومًا قبله أو بعده.', 'Añade el día anterior o el siguiente.'), l: 'hadith', r: ['bukhari:1985'] },
  { id: 'doubt', title: t('The day or two before Ramadan', 'Le jour ou les deux jours avant Ramadan', 'يوم أو يومان قبل رمضان', 'El día o los dos días antes de Ramadán'), text: t('Unless it is a fast you already keep.', 'Sauf si c’est un jeûne que tu gardes déjà.', 'إلا صومًا اعتدت عليه.', 'Salvo que sea un ayuno que ya mantienes.'), l: 'hadith', r: ['bukhari:1914'] },
  { id: 'always', title: t('Every day, without a break', 'Tous les jours, sans relâche', 'صيام الدهر بلا انقطاع', 'Todos los días, sin descanso'), text: t('He told ‘Abdullah ibn ‘Amr that it wears out the eyes and the soul.', 'Il dit à ‘Abdallah ibn ‘Amr que cela use les yeux et l’âme.', 'نهى عنه عبد الله بن عمرو، لأنه يُتعب العين والنفس.', 'Dijo a ‘Abdallah ibn ‘Amr que desgasta los ojos y el alma.'), l: 'hadith', r: ['bukhari:1979'] },
  {
    id: 'mid-shaban',
    title: t('A special fast for mid-Sha‘ban', 'Un jeûne spécial pour la mi-Cha‘ban', 'تخصيص نصف شعبان بصيام', 'Un ayuno especial para la mitad de Sha‘ban'),
    text: t('The report that asks for it is very weak. The 15th is still a white day, as in the other months.', 'Le récit qui le demande est très faible. Le 15 reste un jour blanc, comme dans les autres mois.', 'الحديث الوارد فيه ضعيف جدًا. ويبقى الخامس عشر من الأيام البيض كسائر الشهور.', 'El relato que lo pide es muy débil. El 15 sigue siendo un día blanco, como en los demás meses.'),
    l: 'disputed',
    r: ['ibnmajah:1388'],
  },
]

/** For `npm run verify:duas` and `npm run audit:content`. */
const POINTS = [...FAST_WISDOM, ...FAST_REWARD, ...WHITE_DAYS, ...MOON_BODY, ...FAST_HEALTH]
export const FASTING_QUOTES = POINTS.flatMap((p) => (p.quotes ?? []).map((x) => ({ where: `fastingWisdom/${p.id}`, ...x })))
export const FASTING_BOOKS = POINTS.flatMap((p) => (p.books ?? []).map((x) => ({ where: `fastingWisdom/${p.id}`, ...x })))
export const FASTING_REFS = [...POINTS, ...FAST_YES, ...FAST_NO].map((p) => ({ where: `fastingWisdom/${p.id}`, r: p.r }))
export const FASTING_PAPERS = POINTS.flatMap((p) => (p.papers ?? []).map((x) => ({ where: `fastingWisdom/${p.id}`, ...x })))
