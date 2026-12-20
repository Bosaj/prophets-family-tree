// Where each people of `peoplesToday.ts` comes from, and its language and culture (issue #71). Loaded only with the
// page about the peoples of today.
//
// Rules of this file:
// - Origin is told as historians tell it, with the page that says it. What is debated is called debated.
// - No people is a block: the texts speak of languages, places and customs, never of "blood" or "race".
// - "Christians" and "‘Ajam" are not peoples. They are groups: a faith, and a word for those who are not Arabs.
import type { Fact, L4, Level, Ref } from './types'
import type { SpreadSource, Told } from './peoplesToday'

const t = (en: string, fr: string, ar: string, es: string): L4 => ({ en, fr, ar, es })
const h = (text: L4, ...s: SpreadSource[]): Told => ({ t: text, s })
const f = (l: Level, text: L4, ...r: Ref[]): Fact & { t: L4 } => ({ l, t: text, r })

export interface Roots {
  /** Where the people comes from, and where its name comes from. */
  origin: Told
  /** Language, arts and customs. */
  culture: Told
}

/** Keyed by the id of the people in `PEOPLES_TODAY`. */
export const PEOPLE_ROOTS: Record<string, Roots> = {
  arabs: {
    origin: h(
      t(
        'Their name first appears in an Assyrian text of the 9th century BCE. An inscription of 328 calls Imru’ al-Qays ibn ‘Amr “king of all the Arabs”. Muslim genealogists speak of the first Arabs, such as ‘Ad and Thamud, of the Arabs of Yemen, from Qahtan, and of those of the Hijaz, from Ismail.',
        'Leur nom apparaît d’abord dans un texte assyrien du IXe siècle av. J.-C. Une inscription de 328 appelle Imru’ al-Qays ibn ‘Amr « roi de tous les Arabes ». Les généalogistes musulmans parlent des premiers Arabes, comme ‘Ad et Thamud, des Arabes du Yémen, issus de Qahtan, et de ceux du Hedjaz, issus d’Ismaïl.',
        'أول ذكر لاسمهم في نص آشوري من القرن التاسع قبل الميلاد. وفي نقش من سنة 328م سُمي امرؤ القيس بن عمرو «ملك العرب كلهم». ويميّز النسابون المسلمون بين العرب العاربة كعاد وثمود، وعرب اليمن من قحطان، وعرب الحجاز من ذرية إسماعيل.',
        'Su nombre aparece primero en un texto asirio del siglo IX a. C. Una inscripción de 328 llama a Imru’ al-Qays ibn ‘Amr «rey de todos los árabes». Los genealogistas musulmanes hablan de los primeros árabes, como ‘Ad y Zamud, de los árabes del Yemen, de Qahtan, y de los del Hiyaz, de Ismail.',
      ),
      'arabs',
      'bidayaArabs',
    ),
    culture: h(
      t(
        'The Arabic language unites them, with its poetry, older than Islam. Being Arab is not a religion: there have long been Christian Arabs, such as the Ghassanids, and Christian Arab writers had a great part in the literary revival of modern times, the Nahda.',
        'La langue arabe les unit, avec sa poésie, plus ancienne que l’islam. Être arabe n’est pas une religion : il y a depuis longtemps des Arabes chrétiens, comme les Ghassanides, et des écrivains arabes chrétiens eurent une grande part dans le renouveau littéraire moderne, la Nahda.',
        'تجمعهم اللغة العربية وشعرها الذي سبق الإسلام. والعروبة ليست دينًا: فمن العرب نصارى منذ القدم كالغساسنة، وكان للأدباء النصارى العرب نصيب كبير في النهضة الأدبية الحديثة.',
        'Los une la lengua árabe, con su poesía, anterior al islam. Ser árabe no es una religión: hay desde antiguo árabes cristianos, como los gasánidas, y los escritores árabes cristianos tuvieron gran parte en el renacimiento literario moderno, la Nahda.',
      ),
      'arabs',
      'arabchr',
    ),
  },
  jews: {
    origin: h(
      t(
        'They descend from the Israelites of the ancient kingdoms of Israel and Judah. Their name comes from Judah (Yahudha), one of the sons of Ya‘qub. After the exiles, communities grew far from that land.',
        'Ils descendent des Israélites des anciens royaumes d’Israël et de Juda. Leur nom vient de Juda (Yahudha), l’un des fils de Ya‘qub. Après les exils, des communautés grandirent loin de cette terre.',
        'ينحدرون من بني إسرائيل أهل مملكتي إسرائيل ويهوذا القديمتين، واسمهم من يهوذا أحد أبناء يعقوب. وبعد السبي والشتات نشأت لهم جماعات بعيدة عن تلك الأرض.',
        'Descienden de los israelitas de los antiguos reinos de Israel y de Judá. Su nombre viene de Judá (Yahudha), uno de los hijos de Ya‘qub. Tras los exilios crecieron comunidades lejos de aquella tierra.',
      ),
      'jewish',
    ),
    culture: h(
      t(
        'Hebrew is the language of their prayer. In exile they also spoke Aramaic, Judeo-Arabic, Ladino and Yiddish. They speak of Ashkenazim (central and eastern Europe), Sephardim (Spain, then North Africa) and Mizrahim (the East). In Morocco they have lived since Roman times: 250,000 to 350,000 in the 1950s, about 2,500 today.',
        'L’hébreu est la langue de leur prière. En exil, ils parlèrent aussi l’araméen, le judéo-arabe, le ladino et le yiddish. On distingue les Ashkénazes (Europe centrale et orientale), les Séfarades (Espagne, puis Afrique du Nord) et les Mizrahim (Orient). Au Maroc, ils vivent depuis l’époque romaine : 250 000 à 350 000 dans les années 1950, environ 2 500 aujourd’hui.',
        'العبرية لغة صلاتهم، وتكلموا في الشتات أيضًا بالآرامية والعربية اليهودية واللادينو واليديشية. ومنهم الأشكناز (وسط أوروبا وشرقها)، والسفارديم (إسبانيا ثم شمال أفريقيا)، والمزراحيون (المشرق). وهم في المغرب منذ العهد الروماني: كانوا بين 250 ألفًا و350 ألفًا في خمسينيات القرن العشرين، وهم اليوم نحو 2500.',
        'El hebreo es la lengua de su oración. En el exilio hablaron también arameo, judeoárabe, ladino y yidis. Se distinguen los asquenazíes (Europa central y oriental), los sefardíes (España y luego el norte de África) y los mizrajíes (Oriente). En Marruecos viven desde la época romana: entre 250 000 y 350 000 en los años cincuenta, unos 2500 hoy.',
      ),
      'jewish',
      'judeoArabic',
      'moroccanJews',
    ),
  },
  copts: {
    origin: h(
      t(
        'A people of Egypt since antiquity. Like Egyptians as a whole, they descend from the ancient Egyptians.',
        'Un peuple d’Égypte depuis l’Antiquité. Comme l’ensemble des Égyptiens, ils descendent des anciens Égyptiens.',
        'من أهل مصر منذ القدم، وهم كسائر المصريين ينحدرون من المصريين القدماء.',
        'Un pueblo de Egipto desde la Antigüedad. Como el conjunto de los egipcios, descienden de los antiguos egipcios.',
      ),
      'copts',
    ),
    culture: h(
      t(
        'Their church still prays in Coptic and follows the Coptic calendar, which is based on that of ancient Egypt.',
        'Leur Église prie encore en copte et suit le calendrier copte, fondé sur celui de l’Égypte ancienne.',
        'لا تزال كنيستهم تصلي بالقبطية وتسير على التقويم القبطي المبني على تقويم مصر القديمة.',
        'Su Iglesia aún reza en copto y sigue el calendario copto, basado en el del antiguo Egipto.',
      ),
      'coptic',
      'copts',
    ),
  },
  syriacs: {
    origin: h(
      t(
        'A people of Mesopotamia with roots in ancient Assyria. Some call themselves Chaldeans or Arameans, according to their church, their region and their history.',
        'Un peuple de Mésopotamie dont les racines remontent à l’Assyrie antique. Certains se disent Chaldéens ou Araméens, selon leur Église, leur région et leur histoire.',
        'شعب من بلاد الرافدين تمتد جذوره إلى آشور القديمة. ومنهم من يسمي نفسه كلدانيًّا أو آراميًّا، بحسب الكنيسة والمنطقة والتاريخ.',
        'Un pueblo de Mesopotamia con raíces en la antigua Asiria. Algunos se llaman caldeos o arameos, según su Iglesia, su región y su historia.',
      ),
      'assyrian',
    ),
    culture: h(
      t(
        'They speak Neo-Aramaic. Syriac, a form of Aramaic, was one of the three great languages of early Christianity, with Greek and Latin, and travelled with their church as far as India and China.',
        'Ils parlent le néo-araméen. Le syriaque, une forme de l’araméen, fut l’une des trois grandes langues du premier christianisme, avec le grec et le latin, et voyagea avec leur Église jusqu’en Inde et en Chine.',
        'يتكلمون الآرامية الحديثة. وكانت السريانية، وهي من الآرامية، إحدى اللغات الثلاث الكبرى في النصرانية الأولى مع اليونانية واللاتينية، وبلغت مع كنيستهم الهند والصين.',
        'Hablan neoarameo. El siríaco, una forma del arameo, fue una de las tres grandes lenguas del primer cristianismo, con el griego y el latín, y viajó con su Iglesia hasta la India y China.',
      ),
      'assyrian',
      'syriacChr',
    ),
  },
  habasha: {
    origin: h(
      t(
        'A name for several peoples of the highlands of Ethiopia and Eritrea, first of all the Amhara and the Tigrayans. An old theory made them settlers from Yemen. Scholars now largely set it aside.',
        'Un nom pour plusieurs peuples des hauts plateaux d’Éthiopie et d’Érythrée, d’abord les Amharas et les Tigréens. Une ancienne théorie en faisait des colons venus du Yémen. Les chercheurs l’écartent aujourd’hui en grande partie.',
        'اسم لعدة شعوب من هضاب إثيوبيا وإريتريا، أولها الأمهرة والتيغراي. وكانت نظرية قديمة تجعلهم مهاجرين من اليمن، وقد عدل عنها أكثر الباحثين اليوم.',
        'Un nombre para varios pueblos de las tierras altas de Etiopía y Eritrea, ante todo los amhara y los tigray. Una antigua teoría los hacía colonos llegados del Yemen. Hoy los estudiosos la descartan en gran parte.',
      ),
      'habeshaPeoples',
    ),
    culture: h(
      t(
        'Ge‘ez, a Semitic language with its own script, is no longer spoken but remains the language of prayer of their churches. Roasting, grinding and serving coffee for guests is a ceremony.',
        'Le guèze, langue sémitique avec sa propre écriture, n’est plus parlé mais reste la langue de prière de leurs Églises. Griller, moudre et servir le café aux invités est une cérémonie.',
        'الجعزية لغة سامية لها خطها، لم تعد محكية لكنها باقية لغةَ صلاة في كنائسهم. وتحميص القهوة وطحنها وتقديمها للضيوف عندهم احتفال له آدابه.',
        'El ge‘ez, lengua semítica con su propia escritura, ya no se habla, pero sigue siendo la lengua de oración de sus Iglesias. Tostar, moler y servir el café a los invitados es una ceremonia.',
      ),
      'habeshaPeoples',
    ),
  },
  persians: {
    origin: h(
      t(
        'They descend from ancient Iranian peoples who settled in Persis, today the province of Fars, by the 9th century BCE. In 552 BCE the Persians rose under Cyrus and founded the Achaemenid empire.',
        'Ils descendent d’anciens peuples iraniens établis en Perside, l’actuelle province du Fars, dès le IXe siècle av. J.-C. En 552 av. J.-C., les Perses se soulevèrent avec Cyrus et fondèrent l’empire achéménide.',
        'ينحدرون من شعوب إيرانية قديمة استقرت في فارس، وهي محافظة فارس اليوم، قبل نهاية القرن التاسع قبل الميلاد. وفي سنة 552 قبل الميلاد ثار الفرس مع كورش وأسسوا الدولة الأخمينية.',
        'Descienden de antiguos pueblos iranios asentados en Persis, la actual provincia de Fars, ya en el siglo IX a. C. En 552 a. C. los persas se alzaron con Ciro y fundaron el Imperio aqueménida.',
      ),
      'persiansPeople',
    ),
    culture: h(
      t(
        'Persian poetry: the Shahnameh of Ferdowsi, Rumi, Hafez, Omar Khayyam. Gardens, carpets, miniature painting. Nowruz, the new year, falls on the first day of spring.',
        'La poésie persane : le Chahnameh de Ferdowsi, Rumi, Hafez, Omar Khayyam. Les jardins, les tapis, la miniature. Norouz, le nouvel an, tombe au premier jour du printemps.',
        'الشعر الفارسي: شاهنامة الفردوسي، وجلال الدين الرومي، وحافظ، وعمر الخيام. ومن فنونهم الحدائق والسجاد والمنمنمات. والنوروز رأس السنة عندهم في أول يوم من الربيع.',
        'La poesía persa: el Shahnameh de Ferdousí, Rumi, Hafez, Omar Jayam. Los jardines, las alfombras, la miniatura. El Nouruz, el año nuevo, cae en el primer día de la primavera.',
      ),
      'persiansPeople',
    ),
  },
  kurds: {
    origin: h(
      t(
        'A people of the mountains where Turkey, Iraq, Iran and Syria meet. Their language belongs to the Iranian family, like Persian. Where the name “Kurd” comes from is not known for certain.',
        'Un peuple des montagnes où se rejoignent la Turquie, l’Irak, l’Iran et la Syrie. Leur langue est de la famille iranienne, comme le persan. L’origine du nom « Kurde » n’est pas connue avec certitude.',
        'شعب الجبال التي تلتقي فيها تركيا والعراق وإيران وسوريا. ولغتهم من الأسرة الإيرانية كالفارسية، وأصل اسم «الكرد» غير معروف على وجه اليقين.',
        'Un pueblo de las montañas donde se unen Turquía, Irak, Irán y Siria. Su lengua es de la familia irania, como el persa. El origen del nombre «kurdo» no se conoce con certeza.',
      ),
      'kurds',
    ),
    culture: h(
      t(
        'Singers, the dengbêj, and storytellers carried their history by voice. Their new year, Newroz, is on 21 March. In Turkey their language was banned after the coup of 1980, until 1991.',
        'Des chanteurs, les dengbêj, et des conteurs ont porté leur histoire de vive voix. Leur nouvel an, Newroz, est le 21 mars. En Turquie, leur langue fut interdite après le coup d’État de 1980, jusqu’en 1991.',
        'حمل المغنون المعروفون بالدنغبيج والقصاصون تاريخهم مشافهة. ورأس سنتهم نوروز في 21 مارس. وقد مُنعت لغتهم في تركيا بعد انقلاب 1980م إلى سنة 1991م.',
        'Cantores, los dengbêj, y narradores llevaron su historia de viva voz. Su año nuevo, Newroz, es el 21 de marzo. En Turquía su lengua fue prohibida tras el golpe de 1980, hasta 1991.',
      ),
      'kurds',
    ),
  },
  turks: {
    origin: h(
      t(
        'Linguists place the first Turkic speakers in inner Asia, perhaps around the Altai, in Mongolia or in Tuva. The name Türk stands in the Orkhon inscriptions, in Mongolia, in 735. From there many peoples moved west.',
        'Les linguistes placent les premiers locuteurs du turc en Asie intérieure, peut-être vers l’Altaï, en Mongolie ou en Touva. Le nom Türk figure dans les inscriptions de l’Orkhon, en Mongolie, en 735. De là, de nombreux peuples partirent vers l’ouest.',
        'يضع اللغويون أوائل الناطقين بالتركية في قلب آسيا، ولعل ذلك كان حول جبال ألطاي أو في منغوليا أو توفا. وورد اسم «الترك» في نقوش أورخون بمنغوليا سنة 735م، ومن هناك سارت شعوب كثيرة غربًا.',
        'Los lingüistas sitúan a los primeros hablantes de lenguas túrquicas en Asia interior, quizá en torno al Altái, en Mongolia o en Tuvá. El nombre Türk figura en las inscripciones del Orjón, en Mongolia, en 735. Desde allí muchos pueblos marcharon al oeste.',
      ),
      'turkic',
    ),
    culture: h(
      t(
        'Herders of the steppe before they built cities. Their languages form one family, spoken today across Central, East and North Asia and in parts of Europe.',
        'Éleveurs de la steppe avant de bâtir des villes. Leurs langues forment une seule famille, parlée aujourd’hui en Asie centrale, orientale et du Nord et dans certaines régions d’Europe.',
        'كانوا رعاة في السهوب قبل أن يبنوا المدن. ولغاتهم أسرة واحدة، يُتكلم بها اليوم في وسط آسيا وشرقها وشمالها وفي أنحاء من أوروبا.',
        'Pastores de la estepa antes de construir ciudades. Sus lenguas forman una sola familia, hablada hoy en Asia central, oriental y del norte y en partes de Europa.',
      ),
      'turkic',
    ),
  },
  tatars: {
    origin: h(
      t(
        'The Volga Bulgars settled on the middle Volga in the 7th century. After the Mongol conquest the name “Tatar” spread to the peoples of the Golden Horde. The Tatars of the Volga, of Crimea and of Siberia were formed separately.',
        'Les Bulgares de la Volga s’établirent sur la moyenne Volga au VIIe siècle. Après la conquête mongole, le nom « Tatar » s’étendit aux peuples de la Horde d’or. Les Tatars de la Volga, de Crimée et de Sibérie se formèrent séparément.',
        'استقر بلغار الفولغا على أواسط نهر الفولغا في القرن السابع الميلادي. وبعد الغزو المغولي شمل اسم «التتار» شعوب القبيلة الذهبية. وقد نشأ تتار الفولغا والقرم وسيبيريا كل على حدة.',
        'Los búlgaros del Volga se asentaron en el Volga medio en el siglo VII. Tras la conquista mongola, el nombre «tártaro» se extendió a los pueblos de la Horda de Oro. Los tártaros del Volga, de Crimea y de Siberia se formaron por separado.',
      ),
      'tatarsAll',
    ),
    culture: h(
      t(
        'Tatar is a Turkic language of the Kipchak branch, close to Bashkir. The Tatars of Kazan take their name from their main city.',
        'Le tatar est une langue turque de la branche kiptchak, proche du bachkir. Les Tatars de Kazan portent le nom de leur grande ville.',
        'التتارية لغة تركية من فرع القبجاق، قريبة من البشكيرية. وينتسب تتار قازان إلى مدينتهم الكبرى.',
        'El tártaro es una lengua túrquica de la rama kipchak, cercana al baskir. Los tártaros de Kazán toman el nombre de su gran ciudad.',
      ),
      'tatarsAll',
    ),
  },
  mongols: {
    origin: h(
      t(
        'Peoples of the steppe whose languages form the Mongolic family. Scholars look for their ancestors among older peoples of the steppe, such as the Xianbei and the Khitans.',
        'Des peuples de la steppe dont les langues forment la famille mongole. Les chercheurs cherchent leurs ancêtres parmi d’anciens peuples de la steppe, comme les Xianbei et les Khitans.',
        'شعوب من السهوب تؤلف لغاتها الأسرة المغولية. ويبحث الدارسون عن أسلافهم بين شعوب السهوب القديمة كالشيانبي والخيتان.',
        'Pueblos de la estepa cuyas lenguas forman la familia mongólica. Los estudiosos buscan a sus antepasados entre antiguos pueblos de la estepa, como los xianbei y los jitán.',
      ),
      'mongolsPeople',
    ),
    culture: h(
      t(
        'A nomadic life with herds, and shamans who spoke to the spirits. Buddhism came early among some of them and is today the first religion of Mongolia.',
        'Une vie nomade avec les troupeaux, et des chamanes qui parlaient aux esprits. Le bouddhisme toucha tôt certains d’entre eux ; c’est aujourd’hui la première religion de Mongolie.',
        'عاشوا رُحّلًا مع قطعانهم، وكان لهم شامانات يخاطبون الأرواح. ووصلت البوذية إلى بعضهم مبكرًا، وهي اليوم أوسع الأديان انتشارًا في منغوليا.',
        'Una vida nómada con los rebaños, y chamanes que hablaban a los espíritus. El budismo llegó pronto a algunos de ellos y es hoy la primera religión de Mongolia.',
      ),
      'mongolsPeople',
      'mongolia',
    ),
  },
  amazigh: {
    origin: h(
      t(
        'The people of North Africa since prehistory, from Morocco to the oasis of Siwa in Egypt and south into the Sahara. Their ancestors include the Capsian culture. They founded the kingdoms of Numidia and Mauretania before Rome, and great Muslim dynasties after the 11th century.',
        'Le peuple d’Afrique du Nord depuis la préhistoire, du Maroc à l’oasis de Siwa en Égypte et vers le sud jusqu’au Sahara. Parmi leurs ancêtres, les hommes de la culture capsienne. Ils fondèrent les royaumes de Numidie et de Maurétanie avant Rome, et de grandes dynasties musulmanes à partir du XIe siècle.',
        'أهل شمال أفريقيا منذ عصور ما قبل التاريخ، من المغرب إلى واحة سيوة في مصر وجنوبًا إلى الصحراء الكبرى. ومن أسلافهم أهل الحضارة القفصية. أسسوا مملكتي نوميديا وموريطنية قبل روما، ودولًا إسلامية كبرى منذ القرن الحادي عشر الميلادي.',
        'El pueblo del norte de África desde la prehistoria, de Marruecos al oasis de Siwa, en Egipto, y hacia el sur hasta el Sáhara. Entre sus antepasados están las gentes de la cultura capsiense. Fundaron los reinos de Numidia y Mauritania antes de Roma, y grandes dinastías musulmanas desde el siglo XI.',
      ),
      'berbers',
      'almoravid',
    ),
    culture: h(
      t(
        'Many prefer their own name, Amazigh (plural Imazighen), to “Berber”, which recalls “barbarian”. Their languages have an old script, Tifinagh. Each tribe has its own patterns in its woven kilims, and its silver jewellery.',
        'Beaucoup préfèrent leur propre nom, Amazigh (pluriel Imazighen), à « Berbère », qui rappelle « barbare ». Leurs langues ont une écriture ancienne, le tifinagh. Chaque tribu a ses motifs dans ses kilims tissés, et ses bijoux d’argent.',
        'يفضل كثير منهم اسمهم «أمازيغ» (وجمعه بلغتهم إيمازيغن) على «البربر» لما فيه من معنى الهمجية. وللغاتهم خط قديم هو تيفيناغ. ولكل قبيلة نقوشها في بُسطها المنسوجة وحُليّها من الفضة.',
        'Muchos prefieren su propio nombre, amazig (plural imazighen), a «bereber», que recuerda a «bárbaro». Sus lenguas tienen una escritura antigua, el tifinagh. Cada tribu tiene sus motivos en sus kilims tejidos, y sus joyas de plata.',
      ),
      'berbers',
    ),
  },
  andalus: {
    origin: h(
      t(
        'Several peoples in one land: Arabs and Amazigh from across the sea, and people of the country who became Muslims, the Muwallads. By the end of the 10th century these were the majority. Beside them lived Christians and Jews.',
        'Plusieurs peuples sur une même terre : des Arabes et des Amazighs venus d’outre-mer, et des gens du pays devenus musulmans, les Muwallads. À la fin du Xe siècle, ceux-ci étaient la majorité. À leurs côtés vivaient des chrétiens et des juifs.',
        'شعوب عدة في أرض واحدة: عرب وأمازيغ من وراء البحر، ومن أسلم من أهل البلاد وهم المولّدون، وقد صاروا الأكثرية في أواخر القرن العاشر الميلادي. وعاش إلى جانبهم نصارى ويهود.',
        'Varios pueblos en una misma tierra: árabes y amaziges llegados del otro lado del mar, y gentes del país que se hicieron musulmanas, los muladíes. A finales del siglo X eran la mayoría. Junto a ellos vivían cristianos y judíos.',
      ),
      'muwallad',
      'andalus',
    ),
    culture: h(
      t(
        'After Arabic was taken from them, the Moriscos wrote Spanish in Arabic letters (aljamiado), above all to keep their religion.',
        'Quand l’arabe leur fut retiré, les Morisques écrivirent l’espagnol en lettres arabes (aljamiado), surtout pour garder leur religion.',
        'لما مُنعت عنهم العربية كتب الموريسكيون الإسبانية بحروف عربية (الألخميادو)، حفظًا لدينهم في المقام الأول.',
        'Cuando se les quitó el árabe, los moriscos escribieron el español con letras árabes (aljamiado), sobre todo para conservar su religión.',
      ),
      'moriscosPeople',
    ),
  },
  nubians: {
    origin: h(
      t(
        'They come from the early inhabitants of the middle Nile, in what is now the south of Egypt and the north of Sudan, the land of the ancient kingdom of Kush.',
        'Ils viennent des premiers habitants du Nil moyen, dans l’actuel sud de l’Égypte et le nord du Soudan, la terre de l’ancien royaume de Kouch.',
        'ينحدرون من أوائل سكان أواسط وادي النيل، في جنوب مصر وشمال السودان اليوم، وهي أرض مملكة كوش القديمة.',
        'Vienen de los primeros habitantes del Nilo medio, en el actual sur de Egipto y norte de Sudán, la tierra del antiguo reino de Kush.',
      ),
      'nubians',
    ),
    culture: h(
      t(
        'Old Nubian was written from the 8th century and is among the oldest recorded languages of Africa. Their houses open on a wide courtyard, through a gate with bright decoration, if possible facing the Nile.',
        'Le vieux nubien s’écrivit dès le VIIIe siècle et compte parmi les plus anciennes langues écrites d’Afrique. Leurs maisons s’ouvrent sur une grande cour, par une porte aux couleurs vives, si possible face au Nil.',
        'كُتبت النوبية القديمة منذ القرن الثامن الميلادي، وهي من أقدم اللغات المدوّنة في أفريقيا. وتنفتح بيوتهم على فناء واسع من بوابة زاهية الزخارف، تستقبل النيل ما أمكن.',
        'El nubio antiguo se escribió desde el siglo VIII y está entre las lenguas más antiguas documentadas de África. Sus casas se abren a un gran patio, por una puerta de vivos adornos, si es posible de cara al Nilo.',
      ),
      'nubians',
    ),
  },
  west_africa: {
    origin: h(
      t(
        'Many peoples. The Soninke founded the old empire of Ghana (Wagadu). The Mandinka go back to the empire of Mali, which rose in the 13th century under Sundiata Keita.',
        'De nombreux peuples. Les Soninkés fondèrent l’ancien empire du Ghana (Wagadou). Les Mandingues remontent à l’empire du Mali, né au XIIIe siècle sous Soundiata Keïta.',
        'شعوب كثيرة: فالسوننكي أسسوا إمبراطورية غانة القديمة (واغادو)، والماندينكا يعودون إلى إمبراطورية مالي التي قامت في القرن الثالث عشر الميلادي على يد سوندياتا كيتا.',
        'Muchos pueblos. Los soninké fundaron el antiguo imperio de Ghana (Wagadu). Los mandinga se remontan al imperio de Malí, surgido en el siglo XIII con Sundiata Keita.',
      ),
      'soninke',
      'mandinka',
    ),
    culture: h(
      t(
        'History is passed on by voice. Among the Mandinka, griots keep it and sing it to the kora, a harp of 21 strings made from half a calabash.',
        'L’histoire se transmet de vive voix. Chez les Mandingues, des griots la gardent et la chantent à la kora, une harpe de 21 cordes faite d’une demi-calebasse.',
        'يُروى التاريخ مشافهة. وعند الماندينكا رواة يحفظونه ويغنونه على الكورا، وهي قيثارة من 21 وترًا تُصنع من نصف قرعة.',
        'La historia se transmite de viva voz. Entre los mandinga, los griots la guardan y la cantan con la kora, un arpa de 21 cuerdas hecha con media calabaza.',
      ),
      'mandinka',
    ),
  },
  swahili: {
    origin: h(
      t(
        'Their name comes from the Arabic sawahil, “coasts”. They are peoples of the East African coast, mostly Bantu. Over the centuries families from Persia and Arabia joined some of them.',
        'Leur nom vient de l’arabe sawahil, « côtes ». Ce sont des peuples de la côte est-africaine, surtout bantous. Au fil des siècles, des familles de Perse et d’Arabie s’unirent à certains d’entre eux.',
        'اسمهم من كلمة «سواحل» العربية. وهم شعوب من ساحل أفريقيا الشرقي، أكثرهم من البانتو، وخالطت بعضهم على مر القرون أسر من فارس وجزيرة العرب.',
        'Su nombre viene del árabe sawahil, «costas». Son pueblos de la costa oriental de África, en su mayoría bantúes. Con los siglos, familias de Persia y de Arabia se unieron a algunos de ellos.',
      ),
      'swahiliPeople',
    ),
    culture: h(
      t(
        'Swahili is a Bantu language. It served the trade of the coast from the 9th century, and today it is the most spoken African language, far beyond the Swahili themselves.',
        'Le swahili est une langue bantoue. Il servit au commerce de la côte dès le IXe siècle, et c’est aujourd’hui la langue africaine la plus parlée, bien au-delà des Swahilis eux-mêmes.',
        'السواحيلية من لغات البانتو. كانت لغة التجارة على الساحل منذ القرن التاسع الميلادي، وهي اليوم أوسع اللغات الأفريقية انتشارًا، يتكلم بها من هم أكثر من أهلها بكثير.',
        'El suajili es una lengua bantú. Sirvió al comercio de la costa desde el siglo IX, y hoy es la lengua africana más hablada, mucho más allá de los propios suajilis.',
      ),
      'swahiliPeople',
    ),
  },
  south_asia: {
    origin: h(
      t(
        'Not one people but many, from Bengal, Punjab, Sindh, Kerala and elsewhere. Arab merchants traded with Malabar before Islam, and Islam was heard on those coasts in its first centuries.',
        'Non pas un peuple mais beaucoup, du Bengale, du Pendjab, du Sind, du Kerala et d’ailleurs. Des marchands arabes commerçaient avec le Malabar avant l’islam, et l’islam fut entendu sur ces côtes dès ses premiers siècles.',
        'ليسوا شعبًا واحدًا بل شعوبًا كثيرة، من البنغال والبنجاب والسند وكيرالا وغيرها. وكان التجار العرب يقصدون مليبار قبل الإسلام، ثم سُمع بالإسلام في تلك السواحل منذ قرونه الأولى.',
        'No un pueblo sino muchos, de Bengala, Panyab, Sind, Kerala y otros lugares. Mercaderes árabes comerciaban con Malabar antes del islam, y el islam se oyó en esas costas desde sus primeros siglos.',
      ),
      'southAsians',
    ),
    culture: h(
      t(
        'Muslims became the majority above all in two regions far from the capitals of the sultans: East Bengal and West Punjab. There Sufi teachers settled among farmers who were clearing the land.',
        'Les musulmans devinrent majoritaires surtout dans deux régions loin des capitales des sultans : l’est du Bengale et l’ouest du Pendjab. Des maîtres soufis s’y établirent parmi des paysans qui défrichaient la terre.',
        'صار المسلمون أكثرية في منطقتين خاصة، بعيدتين عن عواصم السلاطين: شرق البنغال وغرب البنجاب. وهناك نزل شيوخ الصوفية بين فلاحين كانوا يستصلحون الأرض.',
        'Los musulmanes llegaron a ser mayoría sobre todo en dos regiones lejos de las capitales de los sultanes: Bengala oriental y el Panyab occidental. Allí se asentaron maestros sufíes entre campesinos que roturaban la tierra.',
      ),
      'southAsians',
    ),
  },
  malays: {
    origin: h(
      t(
        'An Austronesian people of the Malay Peninsula, eastern Sumatra and the coasts of Borneo. Indian cultures and religions marked their language before Islam.',
        'Un peuple austronésien de la péninsule malaise, de l’est de Sumatra et des côtes de Bornéo. Les cultures et les religions de l’Inde marquèrent leur langue avant l’islam.',
        'شعب من الشعوب الأسترونيزية في شبه جزيرة الملايو وشرق سومطرة وسواحل بورنيو. وقد تركت ثقافات الهند وأديانها أثرها في لغتهم قبل الإسلام.',
        'Un pueblo austronesio de la península malaya, el este de Sumatra y las costas de Borneo. Las culturas y religiones de la India marcaron su lengua antes del islam.',
      ),
      'malaysPeople',
    ),
    culture: h(
      t(
        'Malay is spoken by about 33 million people as a mother tongue and by some 220 million as a second language. It has long been written in Arabic letters too (Jawi). Its poets use short forms such as the pantun and the syair.',
        'Le malais est la langue maternelle d’environ 33 millions de personnes et la seconde langue d’environ 220 millions. On l’écrit aussi depuis longtemps en lettres arabes (jawi). Ses poètes aiment les formes brèves, comme le pantoun et le syair.',
        'الملايوية لغة أم لنحو 33 مليون إنسان، ولغة ثانية لنحو 220 مليونًا. وهي تُكتب أيضًا منذ زمن بعيد بحروف عربية (الخط الجاوي). ومن قوالب شعرها القصيرة البانتون والشعير.',
        'El malayo es la lengua materna de unos 33 millones de personas y la segunda lengua de unos 220 millones. También se escribe desde hace mucho con letras árabes (yawi). Sus poetas usan formas breves, como el pantun y el syair.',
      ),
      'malaysPeople',
    ),
  },
  hui: {
    origin: h(
      t(
        'They descend from Han Chinese and from immigrants of the Silk Road: people of Central Asia, Arabs and Persians, whom the Tang, Song and Yuan dynasties welcomed.',
        'Ils descendent de Chinois han et d’immigrés de la Route de la soie : gens d’Asie centrale, Arabes et Perses, que les dynasties Tang, Song et Yuan accueillirent.',
        'ينحدرون من الصينيين الهان ومن مهاجري طريق الحرير من أهل آسيا الوسطى والعرب والفرس، وقد رحبت بهم أسر تانغ وسونغ ويوان.',
        'Descienden de chinos han y de inmigrantes de la Ruta de la Seda: gentes de Asia central, árabes y persas, a quienes acogieron las dinastías Tang, Song y Yuan.',
      ),
      'huiPeople',
    ),
    culture: h(
      t(
        'They speak Chinese. They have their own Chinese cuisine, without pork, and some wear the white cap. Among them are masters of Arabic calligraphy, such as Noor Deen Mi Guangjiang.',
        'Ils parlent chinois. Ils ont leur propre cuisine chinoise, sans porc, et certains portent la calotte blanche. Ils ont des maîtres de la calligraphie arabe, comme Noor Deen Mi Guangjiang.',
        'يتكلمون الصينية، ولهم مطبخ صيني خاص بهم لا خنزير فيه، ويلبس بعضهم الطاقية البيضاء. ومنهم أعلام في الخط العربي مثل نور الدين مي قوانغ جيانغ.',
        'Hablan chino. Tienen su propia cocina china, sin cerdo, y algunos llevan el gorro blanco. Entre ellos hay maestros de la caligrafía árabe, como Noor Deen Mi Guangjiang.',
      ),
      'huiPeople',
    ),
  },
  rum_today: {
    origin: h(
      t(
        'The first Greek speakers probably reached Greece in the 3rd millennium BCE. In the Middle Ages the Greek Christians of the Eastern empire called themselves Romans (Rhomaioi), and so the Arabs said Rum.',
        'Les premiers locuteurs du grec arrivèrent sans doute en Grèce au IIIe millénaire av. J.-C. Au Moyen Âge, les chrétiens grecs de l’Empire d’Orient se disaient Romains (Rhomaioi) : d’où le nom arabe de Rum.',
        'يرجَّح أن أوائل الناطقين باليونانية وصلوا إلى اليونان في الألف الثالث قبل الميلاد. وكان نصارى الإمبراطورية الشرقية من اليونانيين في العصور الوسطى يسمون أنفسهم رومانًا، ومن هنا قال العرب: الروم.',
        'Los primeros hablantes de griego llegaron probablemente a Grecia en el III milenio a. C. En la Edad Media los cristianos griegos del Imperio de Oriente se llamaban romanos (rhomaioi); de ahí el nombre árabe de Rum.',
      ),
      'greeks',
    ),
    culture: h(
      t(
        'Greek has been written since at least the 14th century BCE. The New Testament was first written in it, and it is still the language of prayer of their Orthodox church.',
        'Le grec s’écrit depuis au moins le XIVe siècle av. J.-C. Le Nouveau Testament fut d’abord écrit dans cette langue, qui reste celle de la prière de leur Église orthodoxe.',
        'تُكتب اليونانية منذ القرن الرابع عشر قبل الميلاد على الأقل، وبها كُتب العهد الجديد أول مرة، ولا تزال لغة الصلاة في كنيستهم الأرثوذكسية.',
        'El griego se escribe desde al menos el siglo XIV a. C. En él se escribió primero el Nuevo Testamento, y sigue siendo la lengua de oración de su Iglesia ortodoxa.',
      ),
      'greeks',
    ),
  },
  balkans: {
    origin: h(
      t(
        'Two peoples. Most scholars hold that the Albanians descend at least in part from the Illyrians, and their language is the last of its branch. The Bosniaks go back to the Slavs who settled in Bosnia after the 6th century and mixed with the people already there.',
        'Deux peuples. La plupart des chercheurs pensent que les Albanais descendent au moins en partie des Illyriens, et leur langue est la dernière de sa branche. Les Bosniaques remontent aux Slaves établis en Bosnie après le VIe siècle et mêlés à ceux qui y vivaient déjà.',
        'شعبان اثنان. يرى أكثر الباحثين أن الألبان ينحدرون ولو جزئيًّا من الإليريين، ولغتهم آخر ما بقي من فرعها. أما البوشناق فيعودون إلى السلاف الذين استقروا في البوسنة بعد القرن السادس الميلادي واختلطوا بمن كان فيها.',
        'Dos pueblos. La mayoría de los estudiosos sostiene que los albaneses descienden al menos en parte de los ilirios, y su lengua es la última de su rama. Los bosníacos se remontan a los eslavos que se asentaron en Bosnia después del siglo VI y se mezclaron con quienes ya vivían allí.',
      ),
      'albanians',
      'bosniaks',
    ),
    culture: h(
      t(
        'For Albanians a word once given, the besa, is never broken. Bosniaks are known for the sevdalinka, a slow and melancholic song, and for the filigree of the craftsmen of Sarajevo.',
        'Pour les Albanais, la parole donnée, la besa, ne se rompt jamais. Les Bosniaques sont connus pour la sevdalinka, un chant lent et mélancolique, et pour le filigrane des artisans de Sarajevo.',
        'العهد عند الألبان، واسمه «بيسا»، لا يُنقض أبدًا. ويُعرف البوشناق بأغاني السيفدالينكا البطيئة الحزينة وبصياغة التخريم عند حرفيي سراييفو.',
        'Para los albaneses la palabra dada, la besa, no se rompe nunca. Los bosníacos son conocidos por la sevdalinka, un canto lento y melancólico, y por la filigrana de los artesanos de Sarajevo.',
      ),
      'albanians',
      'bosniaks',
    ),
  },
  americas: {
    origin: h(
      t(
        'Men, women and children of many peoples of West and Central Africa, taken by force. Omar ibn Said, a scholar, came from Futa Toro, in today’s Senegal, and was enslaved in 1807.',
        'Des hommes, des femmes et des enfants de nombreux peuples d’Afrique de l’Ouest et centrale, emmenés de force. Omar ibn Said, un savant, venait du Fouta-Toro, dans l’actuel Sénégal, et fut réduit en esclavage en 1807.',
        'رجال ونساء وأطفال من شعوب كثيرة في غرب أفريقيا ووسطها، أُخذوا قسرًا. ومنهم العالم عمر بن سعيد، من فوتا تورو في السنغال اليوم، وقد استُعبد سنة 1807م.',
        'Hombres, mujeres y niños de muchos pueblos de África occidental y central, llevados por la fuerza. Omar ibn Said, un sabio, venía de Futa Toro, en el actual Senegal, y fue esclavizado en 1807.',
      ),
      'africanAmerican',
    ),
    culture: h(
      t(
        'Omar ibn Said left 14 manuscripts in Arabic. Bilali Muhammad, enslaved on Sapelo Island in Georgia, wrote down the rules of ablution and prayer in Arabic. In the 20th century many African Americans turned to Islam: they are over 20% of the Muslims of the United States.',
        'Omar ibn Said laissa 14 manuscrits en arabe. Bilali Muhammad, esclave sur l’île de Sapelo, en Géorgie, écrivit en arabe les règles des ablutions et de la prière. Au XXe siècle, beaucoup d’Afro-Américains se tournèrent vers l’islam : ils sont plus de 20 % des musulmans des États-Unis.',
        'ترك عمر بن سعيد 14 مخطوطًا بالعربية. وكتب بلالي محمد، المستعبد في جزيرة سابيلو بولاية جورجيا، أحكام الوضوء والصلاة بالعربية. وفي القرن العشرين أقبل كثير من الأمريكيين الأفارقة على الإسلام، وهم أكثر من 20% من مسلمي الولايات المتحدة.',
        'Omar ibn Said dejó 14 manuscritos en árabe. Bilali Muhammad, esclavo en la isla de Sapelo, en Georgia, escribió en árabe las reglas de la ablución y la oración. En el siglo XX muchos afroamericanos se acercaron al islam: son más del 20 % de los musulmanes de Estados Unidos.',
      ),
      'africanAmerican',
    ),
  },
}

/** A name that covers several peoples. */
export interface PeopleGroup extends Roots {
  id: 'christians' | 'ajam'
  name: L4
  /** One line: what the name is, and is not. */
  what: L4
  /** Its history in a few words. */
  today: Told
  fact: Fact & { t: L4 }
  /** Peoples of `PEOPLES_TODAY` it covers, in whole or in part. */
  members: string[]
  /** A quote already on the page, by the id of its people. */
  quoteOf?: string
  more: { href: string; label: L4 }[]
}

export const PEOPLE_GROUPS: PeopleGroup[] = [
  {
    id: 'christians',
    name: t('The Christians', 'Les chrétiens', 'النصارى', 'Los cristianos'),
    what: t('A faith shared by many peoples, not one people.', 'Une foi partagée par de nombreux peuples, pas un seul peuple.', 'دين تتبعه شعوب كثيرة، لا شعب واحد.', 'Una fe compartida por muchos pueblos, no un solo pueblo.'),
    origin: h(
      t(
        'This faith began in the 1st century as a movement among the Jews of Judaea. According to the Acts of the Apostles, the disciples were first called “Christians” at Antioch. In Arabic the Qur’an calls them Nasara.',
        'Cette foi commença au Ier siècle comme un mouvement parmi les juifs de Judée. Selon les Actes des Apôtres, les disciples furent appelés « chrétiens » pour la première fois à Antioche. En arabe, le Coran les nomme Nasara.',
        'بدأت النصرانية في القرن الأول الميلادي حركةً في أوساط اليهود بولاية يهودا الرومانية. وجاء في سفر أعمال الرسل أن التلاميذ سُموا «مسيحيين» أول مرة في أنطاكية. ويسميهم القرآن النصارى.',
        'Esta fe empezó en el siglo I como un movimiento entre los judíos de Judea. Según los Hechos de los Apóstoles, a los discípulos se los llamó «cristianos» por primera vez en Antioquía. En árabe, el Corán los llama nasara.',
      ),
      'christianity',
      'christiansPeople',
    ),
    culture: h(
      t(
        'No single culture. Each people prays in its own way and often in its own old language: Greek, Latin, Syriac, Coptic, Ge‘ez. The churches of the East and of the West parted in the 5th and 11th centuries, and the Protestants in the 16th.',
        'Aucune culture unique. Chaque peuple prie à sa manière et souvent dans sa vieille langue : grec, latin, syriaque, copte, guèze. Les Églises d’Orient et d’Occident se séparèrent aux Ve et XIe siècles, et les protestants au XVIe.',
        'ليست لهم ثقافة واحدة: فكل شعب يصلي على طريقته، وكثيرًا ما يصلي بلغته القديمة كاليونانية واللاتينية والسريانية والقبطية والجعزية. وافترقت كنائس الشرق والغرب في القرنين الخامس والحادي عشر، ثم انفصل البروتستانت في القرن السادس عشر.',
        'Ninguna cultura única. Cada pueblo reza a su manera y a menudo en su antigua lengua: griego, latín, siríaco, copto, ge‘ez. Las Iglesias de Oriente y de Occidente se separaron en los siglos V y XI, y los protestantes en el XVI.',
      ),
      'christianity',
      'christiansPeople',
    ),
    today: h(
      t(
        'In 2020 they were about 2.3 billion, 28.8% of humankind. About half are Catholics. Christians of the East still live in Egypt, Lebanon, Syria, Iraq, Ethiopia and Armenia.',
        'En 2020, ils étaient environ 2,3 milliards, 28,8 % de l’humanité. Environ la moitié sont catholiques. Des chrétiens d’Orient vivent toujours en Égypte, au Liban, en Syrie, en Irak, en Éthiopie et en Arménie.',
        'كانوا سنة 2020م نحو 2.3 مليار، أي 28.8% من البشر، ونحو نصفهم كاثوليك. ولا يزال نصارى الشرق يعيشون في مصر ولبنان وسوريا والعراق وإثيوبيا وأرمينيا.',
        'En 2020 eran unos 2300 millones, el 28,8 % de la humanidad. Cerca de la mitad son católicos. Aún viven cristianos de Oriente en Egipto, el Líbano, Siria, Irak, Etiopía y Armenia.',
      ),
      'christianity',
      'christiansPeople',
      'arabchr',
    ),
    fact: f(
      'quran',
      t(
        'The Qur’an counts them among the People of the Book and says that some of their priests and monks are not proud and weep when they hear the truth. It also corrects what they say of ‘Isa: he is the Messiah, a messenger of Allah, not His son. The helpers of ‘Isa said: we are the helpers of Allah.',
        'Le Coran les compte parmi les Gens du Livre et dit que certains de leurs prêtres et de leurs moines ne sont pas orgueilleux et pleurent en entendant la vérité. Il corrige aussi ce qu’ils disent de ‘Issa : il est le Messie, un messager d’Allah, non Son fils. Les auxiliaires de ‘Issa dirent : nous sommes les auxiliaires d’Allah.',
        'يعدّهم القرآن من أهل الكتاب، ويذكر أن منهم قسيسين ورهبانًا لا يستكبرون وتفيض أعينهم من الدمع إذا سمعوا الحق. ويصحح قولهم في عيسى: فهو المسيح رسول الله، لا ابنه. وقال الحواريون إنهم أنصار الله.',
        'El Corán los cuenta entre la Gente del Libro y dice que algunos de sus sacerdotes y monjes no son soberbios y lloran al oír la verdad. También corrige lo que dicen de ‘Isa: es el Mesías, un mensajero de Allah, no Su hijo. Los auxiliares de ‘Isa dijeron: somos los auxiliares de Allah.',
      ),
      '5:82',
      '5:83',
      '4:171',
      '61:14',
    ),
    members: ['arabs', 'copts', 'syriacs', 'habasha', 'rum_today', 'balkans'],
    quoteOf: 'habasha',
    more: [
      { href: '/p/isa', label: t('‘Isa, peace be upon him', '‘Issa, paix sur lui', 'عيسى عليه السلام', '‘Isa, la paz sea con él') },
      { href: '/peoples#rum', label: t('The Rum in the Qur’an', 'Les Rum dans le Coran', 'الروم في القرآن', 'Los Rum en el Corán') },
    ],
  },
  {
    id: 'ajam',
    name: t('The ‘Ajam (those who are not Arabs)', 'Les ‘Ajam (ceux qui ne sont pas arabes)', 'العجم', 'Los ‘ayam (quienes no son árabes)'),
    what: t('A word, not a people: everyone whose language is not Arabic.', 'Un mot, pas un peuple : tous ceux dont la langue n’est pas l’arabe.', 'كلمة لا شعب: تشمل كل من لسانه غير العربية.', 'Una palabra, no un pueblo: todos aquellos cuya lengua no es el árabe.'),
    origin: h(
      t(
        'The Arabic verb first meant “to mumble, to speak indistinctly”. The word was used for Persians above all, and also for Greeks, Abyssinians, Egyptians, Amazigh and others. At times it was said with contempt.',
        'Le verbe arabe signifiait d’abord « marmonner, parler de façon confuse ». Le mot désigna surtout les Perses, mais aussi les Grecs, les Abyssins, les Égyptiens, les Amazighs et d’autres. On le dit parfois avec mépris.',
        'أصل الكلمة من العُجمة، وهي عدم الإبانة في الكلام. وأكثر ما أُطلقت على الفرس، وأُطلقت أيضًا على الروم والحبشة والمصريين والأمازيغ وغيرهم، وقيلت أحيانًا على سبيل الاحتقار.',
        'El verbo árabe significaba primero «mascullar, hablar de modo confuso». La palabra se usó sobre todo para los persas, y también para griegos, abisinios, egipcios, amaziges y otros. A veces se dijo con desprecio.',
      ),
      'ajam',
    ),
    culture: h(
      t(
        'Ibn Khaldun noted in the 14th century that most of those who carried the learning of Islam were ‘Ajam: Sibawayh in Arabic grammar, most of the keepers of the hadith, and most commentators of the Qur’an.',
        'Ibn Khaldun notait au XIVe siècle que la plupart de ceux qui portèrent le savoir de l’islam étaient des ‘Ajam : Sibawayh pour la grammaire arabe, la plupart des gardiens du hadith et la plupart des commentateurs du Coran.',
        'لاحظ ابن خلدون في القرن الثامن الهجري أن حملة العلم في الإسلام أكثرهم من العجم: فمنهم سيبويه في النحو، وأكثر حفاظ الحديث، وأكثر المفسرين.',
        'Ibn Jaldún observó en el siglo XIV que la mayoría de quienes llevaron el saber del islam eran ‘ayam: Sibawayh en la gramática árabe, la mayoría de los guardianes del hadiz y la mayoría de los comentaristas del Corán.',
      ),
      'khaldunAjam',
    ),
    today: h(
      t(
        'Most Muslims of the world are ‘Ajam in this sense. Many of their languages were written in Arabic letters: in West Africa that script is called Ajami, and in Spain it was called aljamiado.',
        'La plupart des musulmans du monde sont des ‘Ajam en ce sens. Beaucoup de leurs langues s’écrivirent en lettres arabes : en Afrique de l’Ouest, cette écriture s’appelle l’ajami, et en Espagne on disait aljamiado.',
        'أكثر مسلمي العالم من العجم بهذا المعنى. وكثير من لغاتهم كُتب بالحروف العربية: ففي غرب أفريقيا يسمى هذا الخط «العجمي»، ومن الكلمة نفسها جاء اسم الألخميادو في إسبانيا.',
        'La mayoría de los musulmanes del mundo son ‘ayam en este sentido. Muchas de sus lenguas se escribieron con letras árabes: en África Occidental esa escritura se llama ajami, y en España se decía aljamiado.',
      ),
      'pew',
      'ajam',
    ),
    fact: f(
      'quran',
      t(
        'Differences of language are signs of Allah, and the most honoured is the most pious. The Prophet ﷺ was sent to all people, and the Qur’an speaks of “others who have not yet joined them”.',
        'Les différences de langue sont des signes d’Allah, et le plus honoré est le plus pieux. Le Prophète ﷺ fut envoyé à tous les hommes, et le Coran parle d’« autres qui ne les ont pas encore rejoints ».',
        'اختلاف الألسنة من آيات الله، والأكرم هو الأتقى. وقد أُرسل النبي ﷺ إلى الناس كافة، وذكر القرآن آخرين لم يلحقوا بهم بعد.',
        'Las diferencias de lengua son signos de Allah, y el más honrado es el más piadoso. El Profeta ﷺ fue enviado a toda la gente, y el Corán habla de «otros que aún no se les han unido».',
      ),
      '30:22',
      '49:13',
      '34:28',
      '62:3',
    ),
    members: ['persians', 'kurds', 'turks', 'tatars', 'mongols', 'amazigh', 'nubians', 'habasha', 'west_africa', 'swahili', 'south_asia', 'malays', 'hui', 'rum_today', 'balkans'],
    quoteOf: 'persians',
    more: [{ href: '/quran', label: t('The marks added for them to the Mushaf', 'Les signes ajoutés pour eux au Mushaf', 'العلامات التي أُضيفت من أجلهم إلى المصحف', 'Los signos añadidos para ellos al Mushaf') }],
  },
]

/** The five groups readers ask for first. Each opens a card of the page. */
export const PEOPLE_DOORS: { id: string; name: L4; line: L4 }[] = [
  {
    id: 'arabs',
    name: t('Arabs', 'Arabes', 'العرب', 'Árabes'),
    line: t('A language, from Arabia to the Atlantic', 'Une langue, de l’Arabie à l’Atlantique', 'لسان واحد من الجزيرة إلى الأطلسي', 'Una lengua, de Arabia al Atlántico'),
  },
  {
    id: 'amazigh',
    name: t('Amazigh (Berbers)', 'Amazighs (Berbères)', 'الأمازيغ', 'Amaziges (bereberes)'),
    line: t('The first people of North Africa', 'Le premier peuple d’Afrique du Nord', 'أهل شمال أفريقيا الأولون', 'El primer pueblo del norte de África'),
  },
  {
    id: 'jews',
    name: t('Jews', 'Juifs', 'اليهود', 'Judíos'),
    line: t('From the ancient Israelites', 'Issus des anciens Israélites', 'من بني إسرائيل الأقدمين', 'De los antiguos israelitas'),
  },
  {
    id: 'christians',
    name: t('Christians', 'Chrétiens', 'النصارى', 'Cristianos'),
    line: t('One faith, many peoples', 'Une foi, de nombreux peuples', 'دين واحد وشعوب كثيرة', 'Una fe, muchos pueblos'),
  },
  {
    id: 'ajam',
    name: t('‘Ajam', '‘Ajam', 'العجم', '‘Ayam'),
    line: t('All who are not Arabs', 'Tous ceux qui ne sont pas arabes', 'كل من ليس عربيًّا', 'Todos los que no son árabes'),
  },
]

/** References with no quote, for the checkers. */
export const ROOTS_REFS: { where: string; r: Ref[] }[] = PEOPLE_GROUPS.map((g) => ({ where: `peoplesRoots/${g.id}`, r: g.fact.r ?? [] }))
