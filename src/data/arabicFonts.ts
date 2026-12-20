// The Arabic typefaces of the /fonts page: what each one is, who drew it and which tradition it comes from.
//
// Rules of this file:
// - Only typefaces under the SIL Open Font License. Their files and versions are in public/fonts/ar/files.json,
//   written by scripts/fetch-fonts.mjs, with the copyright lines in public/fonts/ar/LICENSES.txt.
// - `note` says only what the maker of the typeface says about it (its page on Google Fonts or its repository).
// - A style is described from the page it links to. A style with no open typeface is listed too, and says so.
import type { L4 } from './types'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })

export type FontStyle = 'kufi' | 'naskh' | 'maghribi' | 'ruqaa' | 'nastaliq' | 'kano' | 'modern' | 'display' | 'thuluth' | 'diwani' | 'muhaqqaq'
export type FontTradition = 'early' | 'arab' | 'egypt' | 'morocco' | 'persian' | 'ottoman' | 'southasia' | 'westafrica' | 'kurdish' | 'southeastasia' | 'world'

export const TRADITIONS: Record<FontTradition, L4> = {
  morocco: t('Moroccan', 'Marocaine', 'مغربي', 'Marroquí'),
  early: t('Early Islamic', 'Premiers siècles de l’islam', 'من القرون الإسلامية الأولى', 'Primeros siglos del islam'),
  arab: t('Arab', 'Arabe', 'عربي', 'Árabe'),
  egypt: t('Egyptian', 'Égyptienne', 'مصري', 'Egipcia'),
  ottoman: t('Ottoman', 'Ottomane', 'عثماني', 'Otomana'),
  persian: t('Persian', 'Persane', 'فارسي', 'Persa'),
  southasia: t('South Asian', 'D’Asie du Sud', 'من جنوب آسيا', 'De Asia del Sur'),
  westafrica: t('West African', 'D’Afrique de l’Ouest', 'من غرب أفريقيا', 'De África occidental'),
  kurdish: t('Kurdish', 'Kurde', 'كردي', 'Kurda'),
  southeastasia: t('Southeast Asian', 'D’Asie du Sud-Est', 'من جنوب شرق آسيا', 'Del Sudeste Asiático'),
  world: t('Latin typeface extended to Arabic', 'Police latine étendue à l’arabe', 'خط لاتيني أضيفت إليه العربية', 'Letra latina ampliada al árabe'),
}

export interface FontStyleInfo {
  id: FontStyle
  title: L4
  origin: L4
  text: L4
  url?: string
}

export const FONT_STYLES: FontStyleInfo[] = [
  {
    id: 'maghribi',
    title: t('Maghribi', 'Maghribi', 'الخط المغربي', 'Magrebí'),
    origin: t('Morocco, the Maghreb, al-Andalus and the Sahel', 'Maroc, Maghreb, al-Andalus et Sahel', 'المغرب الأقصى وسائر بلاد المغرب والأندلس والساحل', 'Marruecos, el Magreb, al-Ándalus y el Sahel'),
    text: t(
      'A family of scripts that comes straight from the old Kufi, without passing through the rules set in Baghdad. Round letters, long horizontal strokes and open tails under the line, drawn with a pointed pen. It writes the fa with its dot below (ڢ) and the qaf with a single dot (ڧ).',
      'Une famille d’écritures issue directement du vieux koufi, sans passer par les règles fixées à Bagdad. Lettres rondes, longs traits horizontaux et queues ouvertes sous la ligne, tracés d’une plume pointue. Le fa y porte son point en dessous (ڢ) et le qaf un seul point (ڧ).',
      'أسرة من الخطوط انحدرت مباشرة من الكوفي القديم، ولم تمر بالقواعد التي وُضعت في بغداد. حروفها مستديرة، وخطوطها الأفقية طويلة، وأذيالها مفتوحة تحت السطر، وتُكتب بقلم مدبب. وتُنقط فيها الفاء من أسفل (ڢ) والقاف بنقطة واحدة (ڧ).',
      'Una familia de escrituras que viene directamente del antiguo cúfico, sin pasar por las reglas fijadas en Bagdad. Letras redondas, largos trazos horizontales y colas abiertas bajo la línea, hechos con pluma puntiaguda. La fa lleva el punto debajo (ڢ) y la qaf uno solo (ڧ).',
    ),
    url: 'https://en.wikipedia.org/wiki/Maghrebi_script',
  },
  {
    id: 'kufi',
    title: t('Kufi', 'Koufi', 'الخط الكوفي', 'Cúfico'),
    origin: t('Kufa, in Iraq; the first Qur’ans', 'Koufa, en Irak ; les premiers Corans', 'الكوفة بالعراق، والمصاحف الأولى', 'Kufa, en Irak; los primeros Coranes'),
    text: t(
      'Named after the city of Kufa. Straight, angular letters that lie along the line. It was the script of early Qur’ans and of buildings, and many others grew from it: square, floriated and knotted Kufi.',
      'Du nom de la ville de Koufa. Des lettres droites et anguleuses, étirées le long de la ligne. Ce fut l’écriture des premiers Corans et des monuments, et bien d’autres en sont nées : koufi carré, fleuri, tressé.',
      'نسبة إلى مدينة الكوفة. حروفه مستقيمة ذات زوايا، ممتدة على السطر. كُتبت به المصاحف الأولى وزُينت به المباني، ومنه تفرعت خطوط كثيرة: الكوفي المربع والمورق والمضفور.',
      'Toma su nombre de la ciudad de Kufa. Letras rectas y angulosas, tendidas sobre la línea. Fue la escritura de los primeros Coranes y de los edificios, y de ella nacieron muchas otras: cúfico cuadrado, florido y anudado.',
    ),
    url: 'https://en.wikipedia.org/wiki/Kufic',
  },
  {
    id: 'naskh',
    title: t('Naskh', 'Naskh', 'خط النسخ', 'Nasj'),
    origin: t('Iraq, then the whole Muslim world', 'Irak, puis tout le monde musulman', 'العراق، ثم العالم الإسلامي كله', 'Irak, luego todo el mundo musulmán'),
    text: t(
      'The small, round script of books. It is found from the first century of the Hijrah for everyday writing, and its proportions are credited to Ibn Muqla. Easy to read, it has long been used to copy books and the Qur’an.',
      'La petite écriture ronde des livres. On la trouve dès le premier siècle de l’Hégire pour l’usage courant, et l’on attribue ses proportions à Ibn Muqla. Facile à lire, elle sert depuis longtemps à copier les livres et le Coran.',
      'خط الكتب، صغير مستدير الحروف. وُجد منذ القرن الهجري الأول للكتابة اليومية، وتُنسب موازينه إلى ابن مقلة. وهو سهل القراءة، وبه نُسخت الكتب والمصاحف زمنًا طويلًا.',
      'La escritura pequeña y redonda de los libros. Se encuentra desde el primer siglo de la Hégira para el uso diario, y sus proporciones se atribuyen a Ibn Muqla. Fácil de leer, sirve desde hace mucho para copiar libros y el Corán.',
    ),
    url: 'https://en.wikipedia.org/wiki/Naskh_(script)',
  },
  {
    id: 'ruqaa',
    title: t('Ruq‘ah', 'Ruq‘a', 'خط الرقعة', 'Ruq‘a'),
    origin: t('The Ottoman Empire, 19th century', 'Empire ottoman, XIXe siècle', 'الدولة العثمانية، القرن التاسع عشر الميلادي', 'Imperio otomano, siglo XIX'),
    text: t(
      'A plain, quick hand for everyday writing and for signs. It existed in several forms before the Ottoman calligraphers Mumtaz Efendi and Mustafa Izzet Efendi gave it rules.',
      'Une main simple et rapide, pour l’écriture de tous les jours et les enseignes. Elle existait sous plusieurs formes avant que les calligraphes ottomans Mumtaz Efendi et Mustafa Izzet Efendi ne lui donnent des règles.',
      'خط بسيط سريع للكتابة اليومية واللافتات. كانت له صور متعددة إلى أن وضع قواعده الخطاطان العثمانيان ممتاز أفندي ومصطفى عزت أفندي.',
      'Una mano sencilla y rápida para la escritura diaria y los letreros. Existía en varias formas antes de que los calígrafos otomanos Mumtaz Efendi y Mustafa Izzet Efendi le dieran reglas.',
    ),
    url: 'https://en.wikipedia.org/wiki/Ruq%CA%BFah_script',
  },
  {
    id: 'nastaliq',
    title: t('Nasta‘liq', 'Nasta‘liq', 'خط النستعليق', 'Nasta‘liq'),
    origin: t('Iran, from the 13th century', 'Iran, dès le XIIIe siècle', 'إيران، منذ القرن الثالث عشر الميلادي', 'Irán, desde el siglo XIII'),
    text: t(
      'Born in Iran from Naskh and Ta‘liq. Each word slopes down to the line, so it needs tall lines. It writes poetry in Iran, India, Pakistan and Afghanistan, and it is the usual script of Urdu.',
      'Né en Iran du naskh et du ta‘liq. Chaque mot descend vers la ligne : il lui faut donc des lignes hautes. Il écrit la poésie en Iran, en Inde, au Pakistan et en Afghanistan, et c’est l’écriture habituelle de l’ourdou.',
      'نشأ في إيران من النسخ والتعليق. تنحدر فيه كل كلمة نحو السطر، فيحتاج إلى أسطر متباعدة. يُكتب به الشعر في إيران والهند وباكستان وأفغانستان، وهو الخط المعتاد للأردية.',
      'Nació en Irán del nasj y del ta‘liq. Cada palabra desciende hacia la línea, por eso necesita renglones altos. Escribe la poesía en Irán, la India, Pakistán y Afganistán, y es la escritura habitual del urdu.',
    ),
    url: 'https://en.wikipedia.org/wiki/Nastaliq',
  },
  {
    id: 'kano',
    title: t('Kano script', 'Écriture de Kano', 'خط كانو', 'Escritura de Kano'),
    origin: t('Nigeria and Niger', 'Nigeria et Niger', 'نيجيريا والنيجر', 'Nigeria y Níger'),
    text: t(
      'The hand of the region of Kano (Rubutun Kano): a very thick line along the bottom, thin uprights, and a page that looks almost black. Arabic letters also write Hausa and other African languages; this is called Ajami.',
      'La main de la région de Kano (Rubutun Kano) : un trait très épais en bas, des montants fins, et une page presque noire. Les lettres arabes écrivent aussi le haoussa et d’autres langues africaines : on appelle cela l’ajami.',
      'خط نواحي كانو: خط غليظ جدًّا على السطر، وقوائم دقيقة، وصفحة تكاد تكون سوداء. وبالحروف العربية تُكتب أيضًا الهوسا ولغات أفريقية أخرى، ويُسمى ذلك العجمي.',
      'La mano de la región de Kano (Rubutun Kano): un trazo muy grueso abajo, astas finas y una página casi negra. Las letras árabes escriben también el hausa y otras lenguas africanas: a eso se le llama ayami.',
    ),
    url: 'https://en.wikipedia.org/wiki/Ajami_script',
  },
  {
    id: 'modern',
    title: t('Modern, for screens', 'Modernes, pour l’écran', 'خطوط حديثة للشاشات', 'Modernas, para pantallas'),
    origin: t('Type designers of our time', 'Créateurs de caractères d’aujourd’hui', 'مصممو الخطوط في عصرنا', 'Diseñadores de letras de hoy'),
    text: t(
      'Simplified letters with strokes of nearly one thickness, made for phones, signs and interfaces. Several began as Latin typefaces and received Arabic letters later.',
      'Des lettres simplifiées, aux traits presque d’une seule épaisseur, faites pour les téléphones, les enseignes et les interfaces. Plusieurs furent d’abord des polices latines, et reçurent ensuite des lettres arabes.',
      'حروف مبسطة تكاد خطوطها تكون بسماكة واحدة، صُممت للهواتف واللافتات والواجهات. وبدأ عدد منها خطوطًا لاتينية ثم أضيفت إليها الحروف العربية.',
      'Letras simplificadas, con trazos casi de un solo grosor, hechas para teléfonos, letreros e interfaces. Varias empezaron como letras latinas y recibieron después las árabes.',
    ),
  },
  {
    id: 'display',
    title: t('Titles, posters and handwriting', 'Titres, affiches et écriture à la main', 'العناوين والملصقات وخط اليد', 'Títulos, carteles y escritura a mano'),
    origin: t('Cinema, street signs, school notebooks', 'Cinéma, enseignes, cahiers d’école', 'السينما واللافتات ودفاتر المدرسة', 'Cine, letreros, cuadernos escolares'),
    text: t(
      'Typefaces with a strong character, best in a few large words. When one marked “for titles” is chosen, hadith and supplications stay in Amiri so that they remain easy to read.',
      'Des polices au caractère fort, à leur place dans quelques grands mots. Quand on choisit une police marquée « pour les titres », hadiths et invocations restent en Amiri pour rester faciles à lire.',
      'خطوط قوية الشخصية، أجمل ما تكون في كلمات قليلة كبيرة. وإذا اختير خط موسوم بأنه «للعناوين» بقيت الأحاديث والأدعية بالخط الأميري لتظل سهلة القراءة.',
      'Letras de carácter fuerte, mejores en pocas palabras grandes. Cuando se elige una marcada «para títulos», los hadices y las súplicas siguen en Amiri para que se lean con facilidad.',
    ),
  },
  {
    id: 'thuluth',
    title: t('Thuluth', 'Thuluth', 'خط الثلث', 'Zuluz'),
    origin: t('One of the six classical pens; mosques', 'L’un des six calames classiques ; mosquées', 'من الأقلام الستة؛ خط المساجد', 'Uno de los seis cálamos clásicos; mezquitas'),
    text: t(
      'A large, curved and elegant script. Its name means “a third”. It decorated mosques in medieval times, and several other styles came from it.',
      'Une grande écriture courbe et élégante. Son nom veut dire « un tiers ». Elle ornait les mosquées au Moyen Âge, et plusieurs autres styles en sont issus.',
      'خط كبير لين أنيق. زُينت به المساجد في العصور الوسطى، ومنه اشتُقت أساليب أخرى.',
      'Una escritura grande, curva y elegante. Su nombre significa «un tercio». Adornaba las mezquitas en la Edad Media, y de ella salieron otros estilos.',
    ),
    url: 'https://en.wikipedia.org/wiki/Thuluth',
  },
  {
    id: 'diwani',
    title: t('Diwani', 'Diwani', 'الخط الديواني', 'Diwani'),
    origin: t('The Ottoman chancery, 16th century', 'La chancellerie ottomane, XVIe siècle', 'الديوان العثماني، القرن السادس عشر الميلادي', 'La cancillería otomana, siglo XVI'),
    text: t(
      'The script of the sultan’s decrees. Its letters are so interwoven that a text was hard to read and hard to forge. It is still used for ceremonies and greeting cards.',
      'L’écriture des décrets du sultan. Ses lettres sont si entrelacées qu’un texte était difficile à lire et à falsifier. Elle sert encore aux cérémonies et aux cartes de vœux.',
      'خط مراسيم السلطان. تتشابك حروفه حتى تصعب قراءته ويصعب تزويره. ولا يزال يُستعمل في المراسم وبطاقات التهنئة.',
      'La escritura de los decretos del sultán. Sus letras se entrelazan tanto que un texto era difícil de leer y de falsificar. Aún se usa en ceremonias y tarjetas de felicitación.',
    ),
    url: 'https://en.wikipedia.org/wiki/Diwani',
  },
  {
    id: 'muhaqqaq',
    title: t('Muhaqqaq', 'Muhaqqaq', 'خط المحقق', 'Muhaqqaq'),
    origin: t('Qur’ans of the Mamluk period', 'Les Corans de l’époque mamelouke', 'مصاحف العصر المملوكي', 'Los Coranes de la época mameluca'),
    text: t(
      'One of the six classical pens, often used to copy the Qur’an, above all between 1250 and 1517. Under the Ottomans, Thuluth and Naskh slowly replaced it.',
      'L’un des six calames classiques, souvent employé pour copier le Coran, surtout entre 1250 et 1517. Sous les Ottomans, le thuluth et le naskh le remplacèrent peu à peu.',
      'من الأقلام الستة، وكثيرًا ما نُسخت به المصاحف، ولا سيما بين سنتي 1250 و1517م. ثم حل محله الثلث والنسخ شيئًا فشيئًا في العهد العثماني.',
      'Uno de los seis cálamos clásicos, usado a menudo para copiar el Corán, sobre todo entre 1250 y 1517. Bajo los otomanos, el zuluz y el nasj lo fueron sustituyendo.',
    ),
    url: 'https://en.wikipedia.org/wiki/Muhaqqaq',
  },
]

export interface ArabicTypeface {
  /** Its name in public/fonts/ar/files.json; `reem` is the typeface of the site. */
  id: string
  name: string
  ar: string
  style: FontStyle
  tradition: FontTradition
  by: string
  /** `title`: for a few large words. Hadith and supplications then stay in Amiri. */
  use: 'read' | 'title'
  note: L4
  /** Where to read about it and get the .ttf files. */
  url: string
}

const google = (name: string) => `https://fonts.google.com/specimen/${name.replace(/ /g, '+')}`
const f = (id: string, name: string, ar: string, style: FontStyle, tradition: FontTradition, by: string, use: 'read' | 'title', note: L4, url = google(name)): ArabicTypeface => ({ id, name, ar, style, tradition, by, use, note, url })

export const ARABIC_TYPEFACES: ArabicTypeface[] = [
  // ---------- Maghribi ----------
  f('bouazzi-maghribi', 'Bouazzi Maghribi', 'بوعزي مغربي', 'maghribi', 'morocco', 'Mohamed Gallah', 'read', t('Brings back a classic Maghribi typeface, in memory of Dr Ahmed Bouazzi. The author’s Arabic name at the foot of this site is written in it.', 'Fait revivre une police maghribie classique, en mémoire du Dr Ahmed Bouazzi. Le nom arabe de l’auteur, au bas de ce site, est écrit avec elle.', 'يحيي خطًّا مغربيًّا كلاسيكيًّا، إهداءً إلى ذكرى الدكتور أحمد بوعزي. وبه كُتب اسم صاحب الموقع في أسفل الصفحة.', 'Recupera una letra magrebí clásica, en memoria del Dr. Ahmed Bouazzi. Con ella está escrito el nombre árabe del autor al pie de este sitio.'), 'https://github.com/aleftypefoundry/bouazzi-maghribi'),
  f('maghribi-assile', 'Maghribi Assile', 'مغربي أصيل', 'maghribi', 'morocco', 'Jamal El Hizazi', 'title', t('Inspired by Moroccan lettering, for posters and identities. Its maker calls it experimental.', 'Inspirée des lettres marocaines, pour affiches et identités. Son auteur la dit expérimentale.', 'مستوحى من الكتابة المغربية، للملصقات والهويات. ويصفه صاحبه بأنه تجريبي.', 'Inspirada en las letras marroquíes, para carteles e identidades. Su autor la llama experimental.'), 'https://github.com/elhizazi1/Font-Maghribi-Assile'),
  // ---------- Kufi ----------
  f('reem', 'Reem Kufi', 'كوفي ريم', 'kufi', 'egypt', 'Khaled Hosny', 'read', t('The typeface of this site. The Kufi of early Qur’ans set on the Fatimid grid, after the designs of the calligrapher Mohammed Abdul Qadir, who revived this art in the 20th century.', 'La police de ce site. Le koufi des premiers Corans posé sur la grille fatimide, d’après les dessins du calligraphe Mohammed Abdul Qadir, qui ranima cet art au XXe siècle.', 'خط هذا الموقع. كوفي المصاحف الأولى على شبكة الكوفي الفاطمي، عن رسوم الخطاط محمد عبد القادر الذي أحيا هذا الفن في القرن العشرين.', 'La letra de este sitio. El cúfico de los primeros Coranes sobre la retícula fatimí, según los dibujos del calígrafo Mohammed Abdul Qadir, que revivió este arte en el siglo XX.')),
  f('qahiri', 'Qahiri', 'قاهري', 'kufi', 'egypt', 'Khaled Hosny', 'title', t('The Kufi of old manuscripts as Mohammed Abdul Qadir made it regular. Named after Cairo.', 'Le koufi des vieux manuscrits, tel que Mohammed Abdul Qadir le régularisa. Du nom du Caire.', 'كوفي المخطوطات القديمة كما هذّبه محمد عبد القادر. وسُمي نسبة إلى القاهرة.', 'El cúfico de los viejos manuscritos tal como lo regularizó Mohammed Abdul Qadir. Lleva el nombre de El Cairo.')),
  f('fustat', 'Fustat', 'فسطاط', 'kufi', 'egypt', 'Mohamed Gaber, Khaled Hosny', 'read', t('Drawn from the Kufi of manuscripts, made modern.', 'Tirée du koufi des manuscrits, rendu moderne.', 'مستلهم من كوفي المخطوطات في صورة حديثة.', 'Nace del cúfico de los manuscritos, hecho moderno.')),
  f('kufam', 'Kufam', 'كوفام', 'kufi', 'early', 'Wael Morcos, Artur Schmal', 'read', t('Inspired by Kufi inscriptions of the 7th century, for signs that show the way.', 'Inspirée d’inscriptions koufies du VIIe siècle, pour les panneaux qui guident.', 'مستوحى من نقوش كوفية من القرن السابع الميلادي، للافتات الإرشادية.', 'Inspirada en inscripciones cúficas del siglo VII, para letreros que guían.')),
  f('noto-kufi-arabic', 'Noto Kufi Arabic', 'نوتو كوفي', 'kufi', 'arab', 'Google', 'read', t('A Kufi with many weights, from the Noto family of Google.', 'Un koufi à nombreuses graisses, de la famille Noto de Google.', 'خط كوفي متعدد الأوزان، من أسرة نوتو لشركة غوغل.', 'Un cúfico de muchos grosores, de la familia Noto de Google.')),
  f('cairo', 'Cairo', 'القاهرة', 'kufi', 'egypt', 'Mohamed Gaber', 'read', t('Based on the Kufi style, joined to the Latin typeface Titillium. Wide open letters that are easy to read.', 'Fondée sur le style koufi, jointe à la police latine Titillium. Des lettres bien ouvertes, faciles à lire.', 'مبني على الأسلوب الكوفي، ومقترن بخط لاتيني. حروفه واسعة الفتحات سهلة القراءة.', 'Basada en el estilo cúfico, unida a la letra latina Titillium. Letras muy abiertas, fáciles de leer.')),
  f('firjar', 'Firjar', 'فرجار', 'kufi', 'arab', 'Yazeed Omar', 'read', t('Its name means “compass”: the letters are built from quarter circles and straight lines, in the spirit of Kufi.', 'Son nom veut dire « compas » : les lettres sont faites de quarts de cercle et de lignes droites, dans l’esprit du koufi.', 'حروفه مبنية من أرباع الدوائر والخطوط المستقيمة بروح الكوفي، ومن هنا اسمه.', 'Su nombre significa «compás»: las letras se construyen con cuartos de círculo y rectas, en el espíritu del cúfico.')),
  // ---------- Naskh ----------
  f('noto-naskh-arabic', 'Noto Naskh Arabic', 'نوتو نسخ', 'naskh', 'arab', 'Google', 'read', t('A clear book Naskh. It has every sign of the Mushaf, so the Qur’an follows it.', 'Un naskh de livre, clair. Il a tous les signes du Mushaf : le Coran le suit.', 'نسخ واضح كخط الكتب. وفيه جميع علامات المصحف، فتتبعه آيات القرآن.', 'Un nasj de libro, claro. Tiene todos los signos del Mushaf, así que el Corán lo sigue.')),
  f('scheherazade-new', 'Scheherazade New', 'شهرزاد', 'naskh', 'arab', 'SIL International', 'read', t('A traditional Naskh, named after the heroine of the Arabian Nights, for all languages written in Arabic letters. Clear vowel signs; the Qur’an follows it.', 'Un naskh traditionnel, du nom de l’héroïne des Mille et Une Nuits, pour toutes les langues écrites en lettres arabes. Voyelles nettes ; le Coran le suit.', 'نسخ تقليدي سُمي باسم بطلة ألف ليلة وليلة، لجميع اللغات المكتوبة بالحرف العربي. تشكيله واضح، وتتبعه آيات القرآن.', 'Un nasj tradicional, con el nombre de la heroína de Las mil y una noches, para todas las lenguas escritas con letras árabes. Vocales claras; el Corán lo sigue.')),
  f('amiri', 'Amiri', 'أميري', 'naskh', 'egypt', 'Khaled Hosny', 'read', t('Brings back the typeface of the Bulaq Press in Cairo, the Amiriya, from the early 20th century.', 'Fait revivre la police de l’imprimerie de Boulaq au Caire, l’Amiriya, du début du XXe siècle.', 'يحيي خط مطبعة بولاق في القاهرة، المعروفة بالمطبعة الأميرية، من أوائل القرن العشرين.', 'Recupera la letra de la imprenta de Bulaq en El Cairo, la Amiriya, de principios del siglo XX.')),
  f('alyamama', 'Alyamama', 'اليمامة', 'naskh', 'arab', 'Yazeed Omar', 'read', t('A classic Naskh with sharp, simple strokes, for signs, titles and text.', 'Un naskh classique aux traits vifs et simples, pour enseignes, titres et textes.', 'نسخ كلاسيكي بخطوط حادة بسيطة، للافتات والعناوين والنصوص.', 'Un nasj clásico de trazos nítidos y sencillos, para letreros, títulos y textos.')),
  f('markazi-text', 'Markazi Text', 'مركزي', 'naskh', 'arab', 'Borna Izadpanah, Florian Runge, Fiona Ross', 'read', t('A readable text face inspired by Tim Holloway’s Markazi, made by the University of Reading and Google.', 'Une police de texte lisible, inspirée du Markazi de Tim Holloway, faite par l’université de Reading et Google.', 'خط نصوص مقروء مستوحى من خط «مركزي» لتيم هولواي، أنجزته جامعة ريدنغ وغوغل.', 'Una letra de texto legible, inspirada en la Markazi de Tim Holloway, hecha por la Universidad de Reading y Google.')),
  f('mirza', 'Mirza', 'ميرزا', 'naskh', 'persian', 'KB Studio', 'read', t('A text Naskh that keeps Arabic and Persian taste, with joined letter forms.', 'Un naskh de texte fidèle aux goûts arabe et persan, avec des lettres liées.', 'نسخ للنصوص يراعي الذوقين العربي والفارسي، بحروف متراكبة.', 'Un nasj de texto fiel al gusto árabe y persa, con letras ligadas.')),
  f('katibeh', 'Katibeh', 'کتیبه', 'naskh', 'persian', 'KB Studio', 'title', t('A headline Naskh with some features of Thuluth.', 'Un naskh de titre, avec quelques traits du thuluth.', 'نسخ للعناوين فيه بعض سمات الثلث.', 'Un nasj de titulares con algunos rasgos del zuluz.')),
  f('parastoo', 'Parastoo', 'پرستو', 'naskh', 'persian', 'Saber Rastikerdar', 'read', t('A Persian text face rooted in Naskh, with clean lines and small serifs.', 'Une police de texte persane née du naskh, aux lignes nettes et aux petits empattements.', 'خط نصوص فارسي أصله النسخ، بخطوط نظيفة وزوائد دقيقة.', 'Una letra de texto persa nacida del nasj, de líneas limpias y pequeños remates.')),
  f('el-messiri', 'El Messiri', 'المسيري', 'naskh', 'arab', 'Mohamed Gaber', 'read', t('A curved Naskh drawn as if with a brush instead of the bamboo pen.', 'Un naskh courbe, tracé comme au pinceau et non au calame de bambou.', 'نسخ لين كأنه رُسم بالفرشاة لا بقلم الخيزران.', 'Un nasj curvo, trazado como con pincel y no con cálamo de bambú.')),
  f('lateef', 'Lateef', 'لطيف', 'naskh', 'southasia', 'SIL International', 'read', t('Named after Shah Abdul Latif Bhittai, poet of Sindh, and made for Sindhi and the languages of South Asia.', 'Du nom de Shah Abdul Latif Bhittai, poète du Sind, et faite pour le sindhi et les langues d’Asie du Sud.', 'سُمي باسم شاه عبد اللطيف البهتائي شاعر السند، وصُمم للسندية ولغات جنوب آسيا.', 'Lleva el nombre de Shah Abdul Latif Bhittai, poeta de Sind, y está hecha para el sindhi y las lenguas de Asia del Sur.')),
  f('harmattan', 'Harmattan', 'هرمتان', 'naskh', 'westafrica', 'SIL International', 'read', t('Named after the winter wind of West Africa, with simple letters in the Warsh style for its languages.', 'Du nom du vent d’hiver d’Afrique de l’Ouest, aux lettres simples, dans le style warsh, pour ses langues.', 'سُمي باسم ريح الشتاء في غرب أفريقيا، وحروفه بسيطة على أسلوب ورش، للغاتها.', 'Lleva el nombre del viento invernal de África occidental, con letras sencillas al estilo warsh, para sus lenguas.')),
  // ---------- Ruq'ah ----------
  f('aref-ruqaa', 'Aref Ruqaa', 'عارف رقعة', 'ruqaa', 'ottoman', 'Abdullah Aref, Khaled Hosny', 'read', t('Aims to keep the spirit of classical Ruq‘ah.', 'Cherche à garder l’esprit du ruq‘a classique.', 'يسعى إلى حفظ روح الرقعة الكلاسيكية.', 'Busca conservar el espíritu del ruq‘a clásico.')),
  f('rakkas', 'Rakkas', 'رقّاص', 'ruqaa', 'egypt', 'Zeynep Akay', 'title', t('From the Ruq‘ah lettering of Egyptian film posters of the 1950s and 1960s.', 'Des lettres ruq‘a des affiches de cinéma égyptiennes des années 1950 et 1960.', 'من كتابات الرقعة على ملصقات الأفلام المصرية في الخمسينيات والستينيات.', 'De las letras ruq‘a de los carteles de cine egipcios de los años 50 y 60.')),
  // ---------- Nasta'liq ----------
  f('gulzar', 'Gulzar', 'گلزار', 'nastaliq', 'southasia', 'Borna Izadpanah', 'read', t('A contemporary Nasta‘liq for Urdu, made with the advice of a calligrapher.', 'Un nasta‘liq d’aujourd’hui pour l’ourdou, fait avec les conseils d’un calligraphe.', 'نستعليق معاصر للأردية، أُنجز بمشورة خطاط.', 'Un nasta‘liq actual para el urdu, hecho con el consejo de un calígrafo.')),
  f('noto-nastaliq-urdu', 'Noto Nastaliq Urdu', 'نوتو نستعليق', 'nastaliq', 'southasia', 'Google', 'read', t('The Nasta‘liq of the Noto family, made above all for Urdu.', 'Le nasta‘liq de la famille Noto, fait surtout pour l’ourdou.', 'نستعليق أسرة نوتو، صُمم للأردية خاصة.', 'El nasta‘liq de la familia Noto, hecho sobre todo para el urdu.')),
  // ---------- Kano ----------
  f('alkalami', 'Alkalami', 'القلمي', 'kano', 'westafrica', 'SIL International', 'read', t('Alkalami is the local word for the sharpened stick used to write on wooden boards, around Kano and in Niger.', 'Alkalami est le mot local pour le bâton taillé qui sert à écrire sur des planches de bois, autour de Kano et au Niger.', 'اسمه هو الاسم المحلي للقلم المبري الذي يُكتب به على الألواح الخشبية في نواحي كانو والنيجر.', 'Alkalami es la palabra local para el palo afilado con que se escribe en tablas de madera, en torno a Kano y en Níger.')),
  f('ruwudu', 'Ruwudu', 'رُوودو', 'kano', 'westafrica', 'SIL International', 'read', t('For the languages of West Africa written in the Rubutun Kano style.', 'Pour les langues d’Afrique de l’Ouest écrites dans le style Rubutun Kano.', 'للغات غرب أفريقيا المكتوبة بأسلوب كانو.', 'Para las lenguas de África occidental escritas al estilo Rubutun Kano.')),
  // ---------- modern ----------
  f('tajawal', 'Tajawal', 'تجوّل', 'modern', 'arab', 'Boutros Fonts', 'read', t('Geometric, with little contrast, yet faithful to the rules of Arabic calligraphy.', 'Géométrique et peu contrastée, mais fidèle aux règles de la calligraphie arabe.', 'هندسي قليل التباين، ويراعي مع ذلك قواعد الخط العربي.', 'Geométrica y de poco contraste, pero fiel a las reglas de la caligrafía árabe.')),
  f('almarai', 'Almarai', 'المراعي', 'modern', 'arab', 'Boutros Fonts', 'read', t('Clear and simple, with the structure of calligraphy under a geometric look.', 'Claire et simple, la structure de la calligraphie sous un air géométrique.', 'واضح بسيط، تحت مظهره الهندسي بنية خطية أصيلة.', 'Clara y sencilla, con la estructura de la caligrafía bajo un aire geométrico.')),
  f('zain', 'Zain', 'زين', 'modern', 'arab', 'Boutros Fonts', 'read', t('Made for the telecom group Zain, which works in the Middle East and Africa.', 'Faite pour le groupe de télécoms Zain, présent au Moyen-Orient et en Afrique.', 'صُمم لمجموعة زين للاتصالات العاملة في الشرق الأوسط وأفريقيا.', 'Hecha para el grupo de telecomunicaciones Zain, presente en Oriente Medio y África.')),
  f('beiruti', 'Beiruti', 'بيروتي', 'modern', 'arab', 'Boutros Fonts', 'read', t('A modern, flowing geometry that keeps the rules of calligraphy.', 'Une géométrie moderne et fluide, qui garde les règles de la calligraphie.', 'هندسة حديثة انسيابية تحفظ قواعد الخط.', 'Una geometría moderna y fluida que guarda las reglas de la caligrafía.')),
  f('mada', 'Mada', 'مدى', 'modern', 'egypt', 'Khaled Hosny', 'read', t('Inspired by the road signs of Cairo; good at small sizes.', 'Inspirée des panneaux routiers du Caire ; bonne en petit corps.', 'مستوحى من لافتات الطرق في القاهرة، ويصلح للأحجام الصغيرة.', 'Inspirada en las señales de tráfico de El Cairo; buena en tamaños pequeños.')),
  f('vazirmatn', 'Vazirmatn', 'وزیرمتن', 'modern', 'persian', 'Saber Rastikerdar', 'read', t('A simple, readable Persian face for web pages, begun in 2015.', 'Une police persane simple et lisible pour le web, commencée en 2015.', 'خط فارسي بسيط مقروء لصفحات الشبكة، بدأ سنة 2015م.', 'Una letra persa sencilla y legible para la web, iniciada en 2015.')),
  f('estedad', 'Estedad', 'استعداد', 'modern', 'persian', 'Amin Abedi', 'read', t('Its name means “talent” in Persian. Smooth and compact, with little contrast.', 'Son nom veut dire « talent » en persan. Lisse et compacte, peu contrastée.', 'معنى اسمه في الفارسية الموهبة. أملس متضام قليل التباين.', 'Su nombre significa «talento» en persa. Lisa y compacta, con poco contraste.')),
  f('noto-sans-arabic', 'Noto Sans Arabic', 'نوتو سانس', 'modern', 'arab', 'Google', 'read', t('The plain Arabic of the Noto family, with strokes of one thickness.', 'L’arabe sobre de la famille Noto, aux traits d’une seule épaisseur.', 'عربية أسرة نوتو البسيطة، بخطوط متساوية السماكة.', 'El árabe sobrio de la familia Noto, con trazos de un solo grosor.')),
  f('ibm-plex-sans-arabic', 'IBM Plex Sans Arabic', 'بلكس', 'modern', 'world', 'Khajag Apelian, Wael Morcos', 'read', t('The Arabic side of the typeface of the IBM company.', 'Le volet arabe de la police de l’entreprise IBM.', 'الشق العربي من خط شركة أمريكية للحواسيب.', 'La parte árabe de la letra de la empresa IBM.')),
  f('alexandria', 'Alexandria', 'الإسكندرية', 'modern', 'world', 'Mohamed Gaber', 'read', t('The Arabic companion of Montserrat, itself drawn from old signs of Buenos Aires.', 'La compagne arabe de Montserrat, elle-même née de vieilles enseignes de Buenos Aires.', 'الرفيق العربي لخط مونتسيرات المستوحى من لافتات بوينس آيرس القديمة.', 'La compañera árabe de Montserrat, nacida a su vez de viejos letreros de Buenos Aires.')),
  f('readex-pro', 'Readex Pro', 'ريدكس', 'modern', 'world', 'Nadine Chahine, Thomas Jockin', 'read', t('Made to find out whether a typeface can make reading Arabic easier, after the Latin typeface Lexend.', 'Faite pour savoir si une police peut faciliter la lecture de l’arabe, à la suite de la police latine Lexend.', 'صُمم لاختبار قدرة الخط على تيسير قراءة العربية، على نهج خط لاتيني سبقه.', 'Hecha para averiguar si una letra puede facilitar la lectura del árabe, siguiendo la letra latina Lexend.')),
  f('rubik', 'Rubik', 'روبيك', 'modern', 'world', 'Hubert & Fischer, Omaima Dajani', 'read', t('Letters with slightly rounded corners, first drawn for a project about Rubik’s Cube.', 'Des lettres aux coins un peu arrondis, dessinées d’abord pour un projet sur le Rubik’s Cube.', 'حروف مدورة الزوايا قليلًا، رُسمت أولًا لمشروع عن مكعب روبيك.', 'Letras de esquinas algo redondeadas, dibujadas primero para un proyecto sobre el cubo de Rubik.')),
  f('leraw', 'Leraw', 'لێرەو', 'modern', 'kurdish', 'Hubert & Fischer', 'read', t('The typeface Rubik extended to Sorani Kurdish.', 'La police Rubik étendue au kurde sorani.', 'توسيع لخط روبيك للكردية السورانية.', 'La letra Rubik ampliada al kurdo sorani.'), 'https://fontsource.org/fonts/leraw'),
  f('google-sans', 'Google Sans', 'غوغل سانس', 'modern', 'world', 'Google', 'read', t('The typeface of the Google brand.', 'La police de la marque Google.', 'خط علامة غوغل.', 'La letra de la marca Google.')),
  f('alan-sans', 'Alan Sans', 'آلان سانس', 'modern', 'world', 'Raphaël Ronot, Samar Zureik', 'read', t('A playful modern face that stays clear in an interface.', 'Une police moderne et joueuse, qui reste claire dans une interface.', 'خط حديث مرح يظل واضحًا في الواجهات.', 'Una letra moderna y juguetona que sigue clara en una interfaz.')),
  f('changa', 'Changa', 'تشانغا', 'modern', 'world', 'Eduardo Tunni', 'read', t('Short uprights and square letters, for lines set close together.', 'Montants courts et lettres carrées, pour des lignes serrées.', 'قوائم قصيرة وحروف مربعة، لأسطر متقاربة.', 'Astas cortas y letras cuadradas, para líneas juntas.')),
  f('cascadia-code', 'Cascadia Code', 'كاسكاديا', 'modern', 'world', 'Aaron Bell, Mohamad Dakak', 'read', t('Letters of one width, from the terminal of Windows.', 'Des lettres d’une seule largeur, nées du terminal de Windows.', 'حروف متساوية العرض، صُممت لنوافذ الأوامر في الحواسيب.', 'Letras de un solo ancho, nacidas del terminal de Windows.')),
  // ---------- titles, posters, handwriting ----------
  f('mikhak', 'Mikhak', 'میخک', 'display', 'persian', 'Amin Abedi', 'read', t('A Persian typeface in the style of handwriting.', 'Une police persane dans le style de l’écriture à la main.', 'خط فارسي على أسلوب خط اليد.', 'Una letra persa al estilo de la escritura a mano.'), 'https://github.com/aminabedi68/Mikhak'),
  f('playpen-sans-arabic', 'Playpen Sans Arabic', 'بلايبن', 'display', 'arab', 'TypeTogether, Azza Alameddine', 'read', t('Casual handwriting, made after two years of research on how writing is taught.', 'Une écriture décontractée, faite après deux ans de recherche sur l’enseignement de l’écriture.', 'خط يد عفوي، جاء بعد سنتين من البحث في تعليم الكتابة.', 'Escritura informal, hecha tras dos años de investigación sobre cómo se enseña a escribir.')),
  f('lemonada', 'Lemonada', 'ليمونادة', 'display', 'arab', 'Mohamed Gaber, Eduardo Tunni', 'read', t('Starts from Naskh and borrows from Diwani, with wide open letters.', 'Part du naskh et emprunte au diwani, avec des lettres bien ouvertes.', 'ينطلق من النسخ ويستعير من الديواني، بحروف واسعة.', 'Parte del nasj y toma del diwani, con letras muy abiertas.')),
  f('lalezar', 'Lalezar', 'لاله‌زار', 'display', 'persian', 'Borna Izadpanah', 'title', t('From Iranian film posters of the 1960s and 1970s.', 'Des affiches de films iraniens des années 1960 et 1970.', 'من ملصقات الأفلام الإيرانية في الستينيات والسبعينيات.', 'De los carteles de cine iraní de los años 60 y 70.')),
  f('kuhmard', 'Kuhmard', 'کوهمرد', 'display', 'persian', 'Azrast', 'title', t('After the lettering of the 3rd Tehran International Film Festival, in 1974.', 'D’après les lettres du 3e Festival international du film de Téhéran, en 1974.', 'عن كتابة مهرجان طهران السينمائي الدولي الثالث سنة 1974م.', 'Según las letras del 3.er Festival Internacional de Cine de Teherán, en 1974.'), 'https://github.com/azrast-type/kuhmard'),
  f('jomhuria', 'Jomhuria', 'جمهوریا', 'display', 'persian', 'KB Studio', 'title', t('Very dark letters, from an Iranian stencil. Its name means “republic”.', 'Des lettres très noires, d’après un pochoir iranien. Son nom veut dire « république ».', 'حروف شديدة السواد، عن قالب تفريغ إيراني. ومعنى اسمه الجمهورية.', 'Letras muy negras, a partir de una plantilla iraní. Su nombre significa «república».')),
  f('badeen-display', 'Badeen Display', 'بدين', 'display', 'arab', 'Hani Alasadi', 'title', t('Bold and round, between youth culture and Arab pop heritage.', 'Grasse et ronde, entre culture jeune et héritage pop arabe.', 'سميك مستدير، بين ثقافة الشباب والتراث الشعبي العربي.', 'Gruesa y redonda, entre la cultura joven y la herencia pop árabe.')),
  f('vibes', 'Vibes', 'فايبز', 'display', 'arab', 'AbdElmomen Kadhim', 'title', t('Lively and supple, made for titles.', 'Vive et souple, faite pour les titres.', 'حيوي مرن، صُمم للعناوين.', 'Viva y flexible, hecha para títulos.')),
  f('marhey', 'Marhey', 'مرحي', 'display', 'southeastasia', 'Nur Syamsi, Bustanul Arifin', 'title', t('Playful hand lettering that also writes Jawi, the Arabic script of Malay.', 'Des lettres à la main, joueuses, qui écrivent aussi le jawi, l’écriture arabe du malais.', 'كتابة يدوية مرحة تكتب أيضًا الجاوي، وهو الحرف العربي للغة الملايو.', 'Letras a mano, juguetonas, que también escriben el yawi, la escritura árabe del malayo.')),
  f('baloo-bhaijaan-2', 'Baloo Bhaijaan 2', 'بالو بهائيجان', 'display', 'southasia', 'Ek Type', 'title', t('The Arabic branch of an Indian family that covers nine scripts of India.', 'La branche arabe d’une famille indienne qui couvre neuf écritures de l’Inde.', 'الفرع العربي من أسرة خطوط هندية تشمل تسعًا من كتابات الهند.', 'La rama árabe de una familia india que abarca nueve escrituras de la India.')),
  f('blaka', 'Blaka', 'بلاكا', 'display', 'world', 'Mohamed Gaber', 'title', t('An experiment: European blackletter meets Kufi, both drawn with a reed pen.', 'Une expérience : la gothique européenne rencontre le koufi, toutes deux au calame.', 'تجربة تجمع الخط القوطي الأوروبي والكوفي، وكلاهما بالقصبة.', 'Un experimento: la gótica europea se une al cúfico, ambas con cálamo.')),
  f('handjet', 'Handjet', 'هاندجت', 'display', 'world', 'Rosetta', 'title', t('Letters built from many copies of one small shape.', 'Des lettres faites de nombreuses copies d’une même petite forme.', 'حروف مبنية من نسخ كثيرة لشكل صغير واحد.', 'Letras hechas con muchas copias de una misma forma pequeña.')),
  f('oi', 'Oi', 'أوي', 'display', 'world', 'Kostas Bartsokas', 'title', t('Enormously fat letters, from British types of the 1840s.', 'Des lettres énormes, issues de caractères britanniques des années 1840.', 'حروف بالغة السمنة، أصلها حروف بريطانية من أربعينيات القرن التاسع عشر.', 'Letras enormes, a partir de tipos británicos de la década de 1840.')),
]
