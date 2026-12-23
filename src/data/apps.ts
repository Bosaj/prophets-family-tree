import type { AppEntry } from './appsIndex'
import type { L4, Lang } from './types'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })

/** A picture of the app itself, never a mock-up. */
export interface Shot {
  file: string
  w: number
  h: number
  caption: L4
}

export interface FreeApp {
  id: AppEntry['id']
  intro: L4
  chips: L4[]
  /** The large picture, by language of the page. */
  main: Record<Lang, Shot>
  gallery: Record<Lang, Shot[]>
  points: { id: string; title: L4; text: L4 }[]
  steps: L4[]
  /** What to know before relying on it. */
  know: L4[]
  get: { label: L4; note: L4; url: string }
  more: { label: L4; url: string }[]
  source: string
}

const TODAY = t('The day’s prayers', 'Les prières du jour', 'صلوات اليوم', 'Las oraciones del día')
const PRACTICE = t('The tasbih counter and the prayer log', 'Le tasbih et le journal des prières', 'عدّاد التسبيح وسجل الصلوات', 'El contador de tasbih y el registro de oraciones')
const HADITH = t('The hadith of the day', 'Le hadith du jour', 'حديث اليوم', 'El hadiz del día')
const LOCK = t('On the lock screen', 'Sur l’écran de verrouillage', 'على شاشة القفل', 'En la pantalla de bloqueo')
const ibada = (file: string, caption: L4): Shot => ({ file: `ibada-${file}`, w: 1493, h: 994, caption })
const lock: Shot = { file: 'ibada-lockscreen-en', w: 688, h: 717, caption: LOCK }

const SCREEN = t(
  'The mosque’s screen. The words already recited are the brightest.',
  'L’écran de la mosquée. Les mots déjà récités sont les plus clairs.',
  'شاشة المسجد. والكلمات التي تُليت هي الأشد وضوحًا.',
  'La pantalla de la mezquita. Las palabras ya recitadas son las más claras.',
)
const PANEL = t('The page of the person at the laptop', 'La page de la personne à l’ordinateur', 'صفحة من يجلس أمام الحاسوب', 'La página de la persona que está en el portátil')
const screen = (l: string): Shot => ({ file: `tarawih-screen-${l}`, w: 1920, h: 1080, caption: SCREEN })
const panel = (l: string): Shot => ({ file: `tarawih-panel-${l}`, w: 2360, h: 1520, caption: PANEL })

/**
 * Two free works by the author of Shajara. Each statement is true of the version that readers get from
 * the link, not of code that is still to be released.
 */
export const APPS: readonly FreeApp[] = [
  {
    id: 'ibada',
    intro: t(
      '3ibada puts the next prayer and the time left on the Windows taskbar. One click opens the times of the day. Its window adds the month, the Qibla, a hadith each day, a tasbih counter and a prayer log.',
      '3ibada met la prochaine prière et le temps qui reste dans la barre des tâches de Windows. Un clic ouvre les horaires du jour. Sa fenêtre ajoute le mois, la Qibla, un hadith par jour, un tasbih et un journal des prières.',
      'يضع برنامج عبادة الصلاة القادمة والوقت المتبقي لها على شريط مهام ويندوز. وبنقرة واحدة تظهر مواقيت اليوم. وفي نافذته مواقيت الشهر والقبلة وحديث كل يوم وعدّاد للتسبيح وسجل للصلوات.',
      '3ibada pone la próxima oración y el tiempo que falta en la barra de tareas de Windows. Un clic abre los horarios del día. Su ventana añade el mes, la Qibla, un hadiz al día, un contador de tasbih y un registro de oraciones.',
    ),
    chips: [
      t('For Windows', 'Pour Windows', 'لنظام ويندوز', 'Para Windows'),
      t('One file of about 1 MB', 'Un seul fichier d’environ 1 Mo', 'ملف واحد بحجم 1 ميغابايت تقريبًا', 'Un solo archivo de 1 MB aproximadamente'),
      t('8 languages', '8 langues', '8 لغات', '8 idiomas'),
      t('Open source (MIT)', 'Code ouvert (MIT)', 'مفتوح المصدر (MIT)', 'Código abierto (MIT)'),
    ],
    main: { en: ibada('today-en', TODAY), fr: ibada('today-en', TODAY), ar: ibada('today-ar', t('The day’s prayers', 'Les prières du jour', 'صلوات اليوم. صورة جامع قرطبة: Martinvl، رخصة CC BY-SA 4.0', 'Las oraciones del día')), es: ibada('today-es', TODAY) },
    gallery: {
      en: [ibada('practice-en', PRACTICE), ibada('hadith-en', HADITH), lock],
      fr: [ibada('place-fr', t('190 Moroccan cities', '190 villes du Maroc, et la recherche dans le monde entier', '190 مدينة مغربية', '190 ciudades marroquíes')), ibada('practice-en', PRACTICE), lock],
      ar: [ibada('practice-ar', PRACTICE), ibada('hadith-ar', HADITH), lock],
      es: [ibada('practice-en', PRACTICE), ibada('hadith-en', HADITH), lock],
    },
    points: [
      {
        id: 'official',
        title: t('The official times in Morocco', 'Les horaires officiels au Maroc', 'المواقيت الرسمية في المغرب', 'Los horarios oficiales en Marruecos'),
        text: t(
          'The timetable of the Ministry of Habous for 190 cities. For the rest of the world, the times of AlAdhan. Without internet, the app calculates them.',
          'Les horaires du ministère des Habous pour 190 villes. Pour le reste du monde, ceux d’AlAdhan. Sans internet, l’application les calcule.',
          'مواقيت وزارة الأوقاف لـ190 مدينة، ومواقيت AlAdhan لبقية العالم. ومن دون إنترنت يحسبها البرنامج بنفسه.',
          'Los horarios del Ministerio de Habús para 190 ciudades. Para el resto del mundo, los de AlAdhan. Sin internet, la aplicación los calcula.',
        ),
      },
      {
        id: 'taskbar',
        title: t('Beside the clock', 'À côté de l’horloge', 'بجانب الساعة', 'Junto al reloj'),
        text: t(
          'The prayer, its time and the time left, without opening anything. If you want, also on the desktop and on the lock screen.',
          'La prière, son heure et le temps qui reste, sans rien ouvrir. Si tu veux, aussi sur le bureau et sur l’écran de verrouillage.',
          'الصلاة ووقتها وما بقي لها، من غير أن تفتح شيئًا. وإن شئت فعلى سطح المكتب وشاشة القفل أيضًا.',
          'La oración, su hora y el tiempo que falta, sin abrir nada. Si quieres, también en el escritorio y en la pantalla de bloqueo.',
        ),
      },
      {
        id: 'adhan',
        title: t('The adhan, or silence', 'L’adhan, ou le silence', 'الأذان أو الصمت', 'El adhan, o el silencio'),
        text: t(
          'A recorded adhan, a short sound, your own file or nothing. A quiet reminder can come before the time.',
          'Un adhan enregistré, un son bref, ton propre fichier ou rien. Un rappel silencieux peut venir avant l’heure.',
          'أذان مسجّل أو صوت قصير أو ملف من عندك أو لا شيء. ويمكن أن يسبق الوقتَ تذكيرٌ صامت.',
          'Un adhan grabado, un sonido breve, tu propio archivo o nada. Un aviso silencioso puede llegar antes de la hora.',
        ),
      },
      {
        id: 'hadith',
        title: t('A hadith each day', 'Un hadith par jour', 'حديث كل يوم', 'Un hadiz cada día'),
        text: t(
          'The Forty Hadith of an-Nawawi, in Arabic beside a translation. They are in the app, so they open without internet.',
          'Les Quarante hadiths d’an-Nawawi, en arabe à côté d’une traduction. Ils sont dans l’application, donc ils s’ouvrent sans internet.',
          'الأربعون النووية بالعربية وبجانبها ترجمة. وهي داخل البرنامج، فتُفتح من دون إنترنت.',
          'Los Cuarenta hadices de an-Nawawi, en árabe junto a una traducción. Están en la aplicación, así que se abren sin internet.',
        ),
      },
      {
        id: 'log',
        title: t('Your prayers, only for you', 'Tes prières, pour toi seul', 'صلواتك لك وحدك', 'Tus oraciones, solo para ti'),
        text: t(
          'Mark each prayer once it is done, and count the tasbih after it. The log stays on your computer.',
          'Coche chaque prière une fois faite, et compte le tasbih après elle. Le journal reste sur ton ordinateur.',
          'ضع علامة على كل صلاة بعد أدائها، وعُدّ التسبيح بعدها. والسجل يبقى على حاسوبك.',
          'Marca cada oración cuando la hagas y cuenta el tasbih después. El registro se queda en tu ordenador.',
        ),
      },
      {
        id: 'ramadan',
        title: t('Ramadan and the great days', 'Ramadan et les grands jours', 'رمضان والأيام الفاضلة', 'Ramadán y los grandes días'),
        text: t(
          'Reminders for suhoor, imsak and iftar in Ramadan, and on the eve of ‘Arafah, ‘Ashura and the two Eids.',
          'Des rappels pour le souhour, l’imsak et l’iftar pendant Ramadan, et la veille de ‘Arafa, de ‘Achoura et des deux Aïds.',
          'تذكير بالسحور والإمساك والإفطار في رمضان، وتذكير ليلة عرفة وعاشوراء والعيدين.',
          'Avisos para el suhur, el imsak y el iftar en Ramadán, y la víspera de ‘Arafa, ‘Ashura y las dos fiestas del Id.',
        ),
      },
    ],
    steps: [
      t('Download the file on your computer and open it. There is nothing to install.', 'Télécharge le fichier sur ton ordinateur et ouvre-le. Il n’y a rien à installer.', 'حمّل الملف على حاسوبك وافتحه. ولا يحتاج إلى تثبيت.', 'Descarga el archivo en tu ordenador y ábrelo. No hay nada que instalar.'),
      t(
        'Windows may say “Windows protected your PC”, because the file is not signed yet. Press More info, then Run anyway.',
        'Windows peut afficher « Windows a protégé votre ordinateur », car le fichier n’est pas encore signé. Clique sur Informations complémentaires, puis sur Exécuter quand même.',
        'قد يعرض ويندوز رسالة أنه حمى حاسوبك، لأن الملف غير موقّع بعد. اضغط “مزيد من المعلومات” ثم “التشغيل على أي حال”.',
        'Windows puede decir «Windows protegió su PC», porque el archivo aún no está firmado. Pulsa Más información y luego Ejecutar de todas formas.',
      ),
      t('Choose your city. The next prayer appears on the taskbar.', 'Choisis ta ville. La prochaine prière apparaît dans la barre des tâches.', 'اختر مدينتك، فتظهر الصلاة القادمة على شريط المهام.', 'Elige tu ciudad. La próxima oración aparece en la barra de tareas.'),
    ],
    know: [
      t('It has been tested on Windows 11. It should work on Windows 10, but this has not been tested.', 'Elle a été testée sur Windows 11. Elle devrait marcher sur Windows 10, mais cela n’a pas été testé.', 'جُرّب البرنامج على ويندوز 11. والمتوقع أن يعمل على ويندوز 10، لكنه لم يُجرَّب عليه.', 'Se ha probado en Windows 11. Debería funcionar en Windows 10, pero no se ha probado.'),
      t('To be sure of the file, compare it with the SHA-256 code on the download page.', 'Pour être sûr du fichier, compare-le avec le code SHA-256 de la page de téléchargement.', 'للتأكد من الملف قارنه برمز SHA-256 في صفحة التحميل.', 'Para estar seguro del archivo, compáralo con el código SHA-256 de la página de descarga.'),
      t('There is no version for phones yet.', 'Il n’y a pas encore de version pour téléphone.', 'لا توجد نسخة للهاتف بعد.', 'Aún no hay versión para teléfonos.'),
    ],
    get: {
      label: t('Download for Windows', 'Télécharger pour Windows', 'تحميل لويندوز', 'Descargar para Windows'),
      note: t('3ibada.exe, about 1 MB. Always the latest version.', '3ibada.exe, environ 1 Mo. Toujours la dernière version.', '3ibada.exe بحجم 1 ميغابايت تقريبًا، وهو دائمًا أحدث إصدار.', '3ibada.exe, 1 MB aproximadamente. Siempre la última versión.'),
      url: 'https://github.com/Bosaj/3ibada/releases/latest/download/3ibada.exe',
    },
    more: [{ label: t('Download page', 'Page de téléchargement', 'صفحة التحميل', 'Página de descarga'), url: 'https://bosaj.github.io/3ibada/' }],
    source: 'https://github.com/Bosaj/3ibada',
  },
  {
    id: 'tarawih',
    intro: t(
      'A laptop in the mosque listens to the recitation, finds the verse and shows it in large letters on the projector or the television. Everyone can follow, with a translation if you want.',
      'Un ordinateur dans la mosquée écoute la récitation, trouve le verset et l’affiche en grandes lettres sur le projecteur ou la télévision. Chacun peut suivre, avec une traduction si tu veux.',
      'حاسوب في المسجد يستمع إلى التلاوة، ويجد الآية، ويعرضها بخط كبير على المسقاط أو التلفاز. فيتابع الجميع، ومع ترجمة إن شئت.',
      'Un portátil en la mezquita escucha la recitación, encuentra la aleya y la muestra en letras grandes en el proyector o la televisión. Todos pueden seguirla, con traducción si quieres.',
    ),
    chips: [
      t('In the browser, nothing to install', 'Dans le navigateur, rien à installer', 'في المتصفح ومن دون تثبيت', 'En el navegador, sin instalar nada'),
      t('Warsh and Hafs', 'Warsh et Hafs', 'ورش وحفص', 'Warsh y Hafs'),
      t('Arabic, French, English', 'Arabe, français, anglais', 'العربية والفرنسية والإنجليزية', 'Árabe, francés, inglés'),
      t('Free, for non-commercial use', 'Gratuit, pour un usage non commercial', 'مجاني للاستعمال غير التجاري', 'Gratis, para uso no comercial'),
    ],
    main: { en: screen('en'), fr: screen('fr'), ar: screen('ar'), es: screen('en') },
    gallery: { en: [panel('en')], fr: [panel('fr')], ar: [panel('ar')], es: [panel('en')] },
    points: [
      {
        id: 'riwaya',
        title: t('Warsh as in Morocco, or Hafs', 'Warsh comme au Maroc, ou Hafs', 'ورش كما في المغرب، أو حفص', 'Warsh como en Marruecos, o Hafs'),
        text: t(
          'Each riwaya has its own text, its own verse numbers and its own letters, from the King Fahd Complex in Medina.',
          'Chaque riwaya a son texte, sa numérotation et ses lettres, ceux du Complexe du roi Fahd à Médine.',
          'لكل رواية نصها وترقيم آياتها وخطها، من مجمع الملك فهد بالمدينة المنورة.',
          'Cada riwaya tiene su texto, su numeración y sus letras, los del Complejo del Rey Fahd en Medina.',
        ),
      },
      {
        id: 'prayer',
        title: t('It knows the prayer', 'Il connaît la prière', 'تعرف سير الصلاة', 'Conoce la oración'),
        text: t(
          'Al-Fatiha opens each rak‘ah. Then the screen goes back to the place where the imam stopped.',
          'Al-Fatiha ouvre chaque rak‘a. Puis l’écran revient à l’endroit où l’imam s’était arrêté.',
          'تُفتتح كل ركعة بالفاتحة، ثم تعود الشاشة إلى الموضع الذي وقف عنده الإمام.',
          'Al-Fatiha abre cada rak‘a. Luego la pantalla vuelve al lugar donde se detuvo el imam.',
        ),
      },
      {
        id: 'unsure',
        title: t('In doubt, it waits', 'Dans le doute, il attend', 'عند الشك تنتظر', 'En la duda, espera'),
        text: t(
          'When it is not sure of what it heard, it keeps the verse. A late verse is better than a wrong one.',
          'Quand il n’est pas sûr de ce qu’il a entendu, il garde le verset. Mieux vaut un verset en retard qu’un verset faux.',
          'إذا لم تتأكد مما سمعت أبقت الآية كما هي. فآية متأخرة خير من آية خاطئة.',
          'Cuando no está segura de lo que ha oído, mantiene la aleya. Más vale una aleya con retraso que una equivocada.',
        ),
      },
      {
        id: 'voice',
        title: t('The voice stays in the mosque', 'La voix reste dans la mosquée', 'الصوت يبقى في المسجد', 'La voz se queda en la mezquita'),
        text: t(
          'With “On this computer”, the sound never leaves the laptop. After a first download of 100 to 160 MB, it works without internet.',
          'Avec « Sur cet ordinateur », le son ne quitte jamais l’appareil. Après un premier téléchargement de 100 à 160 Mo, il marche sans internet.',
          'مع خيار “على هذا الحاسوب” لا يغادر الصوت الجهاز أبدًا. وبعد تحميل أول بين 100 و160 ميغابايت تعمل من دون إنترنت.',
          'Con «On this computer», el sonido nunca sale del portátil. Tras una primera descarga de 100 a 160 MB, funciona sin internet.',
        ),
      },
    ],
    steps: [
      t('Open it in Chrome or Edge on a laptop and press Demo. It needs no microphone.', 'Ouvre-le dans Chrome ou Edge sur un ordinateur et choisis Démonstration. Aucun micro n’est nécessaire.', 'افتحها في متصفح Chrome أو Edge على حاسوب واختر “عرض تجريبي”. ولا تحتاج إلى ميكروفون.', 'Ábrela en Chrome o Edge en un portátil y elige Demo. No necesita micrófono.'),
      t('For the mosque, choose the riwaya, then the surah and the verse, before the prayer.', 'Pour la mosquée, choisis la riwaya, puis la sourate et le verset, avant la prière.', 'في المسجد اختر الرواية ثم السورة والآية قبل الصلاة.', 'Para la mezquita, elige la riwaya y luego la sura y la aleya, antes de la oración.'),
      t('Open the display screen on the projector or the television, and start listening.', 'Ouvre l’écran d’affichage sur le projecteur ou la télévision, et démarre l’écoute.', 'افتح شاشة العرض على المسقاط أو التلفاز، ثم ابدأ الاستماع.', 'Abre la pantalla en el proyector o la televisión y empieza a escuchar.'),
    ],
    know: [
      t(
        'It has been tested on recordings, also with an artificial echo, but not yet in a real mosque. Try it before the prayer.',
        'Il a été testé sur des enregistrements, aussi avec un écho artificiel, mais pas encore dans une vraie mosquée. Essaie-le avant la prière.',
        'جُرّبت على تسجيلات، ومنها ما أُضيف إليه صدى اصطناعي، ولم تُجرَّب بعد في مسجد حقيقي. فجرّبها قبل الصلاة.',
        'Se ha probado con grabaciones, también con un eco artificial, pero aún no en una mezquita real. Pruébala antes de la oración.',
      ),
      t('Someone must stay at the laptop: the arrow keys bring back the right verse.', 'Quelqu’un doit rester près de l’ordinateur : les flèches ramènent le bon verset.', 'لا بد أن يبقى أحد قرب الحاسوب: فمفاتيح الأسهم تعيد الآية الصحيحة.', 'Alguien debe quedarse junto al portátil: las flechas devuelven la aleya correcta.'),
      t('The printed Mushaf remains the reference.', 'Le Mushaf imprimé reste la référence.', 'والمصحف المطبوع هو المرجع.', 'El Mushaf impreso sigue siendo la referencia.'),
    ],
    get: {
      label: t('Open the app', 'Ouvrir l’application', 'افتح التطبيق', 'Abrir la aplicación'),
      note: t('It opens in your browser. The demo is ready at once.', 'S’ouvre dans ton navigateur. La démonstration est prête tout de suite.', 'تُفتح في متصفحك، والعرض التجريبي جاهز فورًا.', 'Se abre en tu navegador. La demostración está lista al instante.'),
      url: 'https://tarawih-display.vercel.app/',
    },
    more: [{ label: t('Guide for the mosque', 'Guide pour la mosquée', 'دليل الإعداد في المسجد', 'Guía para la mezquita'), url: 'https://github.com/Bosaj/quran-tarawih-display#set-it-up-in-the-mosque' }],
    source: 'https://github.com/Bosaj/quran-tarawih-display',
  },
]
