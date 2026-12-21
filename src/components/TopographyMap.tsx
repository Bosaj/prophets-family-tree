import { useEffect, useRef, useState, useMemo } from 'react'
import {
  Compass,
  ExternalLink,
  MapPin,
  Mountain,
  Navigation,
  RotateCcw,
  Search,
  Sparkles,
  X,
  Droplets,
  Landmark,
  Castle,
  Waypoints,
  Maximize2,
  Footprints,
  Download,
  Printer,
  AlertTriangle,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  Globe2,
} from 'lucide-react'
import type L from 'leaflet'
import { tx, useI18n } from '../i18n'
import { coreById as byId, coreProphets as prophets } from '../data/peopleCore'
import { loadPersonDetails } from '../data/people/loader'
import type { Person, PersonSummary } from '../data/types'
import {
  ARCHAEOLOGICAL_WAYPOINTS,
  resolveWaypointSource,
  SOURCE_LEVEL_BADGE,
  TRADITION_CAUTION_NOTE,
  type SiteSourceLevel,
  type SiteSourceText,
} from '../data/archaeologySites'
import { nationById, NATIONS, type Nation } from '../data/nations'
import { PEOPLES_TODAY, type PeopleToday } from '../data/peoplesToday'
import { WORLD_CORE, type WorldCore } from '../data/worldCore'
import { buildMapPosterSvg, downloadSvgPoster, printPosterAsPdf } from '../lib/posterExport'
import { useArabicFont } from '../lib/arabicFont'
import { coordText, mapRef } from '../lib/mapRef'
import { bringNear, loopWorld } from '../lib/worldLoop'
import { hrefOf } from '../lib/router'
import { SPREAD_OUTCOME, ToldText } from './peoplesShared'
import { A, FactText, q, Scene, WithQuran } from './ui'

/** Peoples whose place can be given, drawn as approximate areas (`/map?people=all` or `?people=<id>`). */
const MAPPED_NATIONS = NATIONS.filter((n) => n.map)
const NATION_COLOR = '#a78bfa'
const SPREAD_COLOR = '#2dd4bf'

type MapStyle = 'satellite' | 'dark' | 'terrain'
type SiteCategory = 'all' | 'sanctuary' | 'mountain' | 'well' | 'city'

const SITE_TYPE: Record<Exclude<SiteCategory, 'all'>, Record<'en' | 'fr' | 'ar' | 'es', string>> = {
  sanctuary: { en: 'Sanctuary', fr: 'Sanctuaire', ar: 'مقام مقدس', es: 'Santuario' },
  mountain: { en: 'Mountain', fr: 'Montagne', ar: 'جبل', es: 'Montaña' },
  well: { en: 'Spring or well', fr: 'Source ou puits', ar: 'عين أو بئر', es: 'Manantial o pozo' },
  city: { en: 'City', fr: 'Ville', ar: 'مدينة', es: 'Ciudad' },
}

export interface SacredSitePin {
  id: string
  name: { en: string; fr: string; ar: string; es?: string }
  type: 'mountain' | 'sanctuary' | 'well' | 'city'
  lat: number
  lng: number
  desc: { en: string; fr: string; ar: string; es?: string }
  prophetId?: string
  quranRef?: string
  sourceLevel?: SiteSourceLevel
  source?: SiteSourceText
}

export interface RouteWaypoint {
  name: { en: string; fr: string; ar: string; es?: string }
  lat: number
  lng: number
  desc: { en: string; fr: string; ar: string; es?: string }
  quranRef?: string
  sourceLevel?: SiteSourceLevel
  source?: SiteSourceText
}

export interface PropheticRoute {
  id: string
  name: { en: string; fr: string; ar: string; es?: string }
  color: string
  prophetId: string
  period: { en: string; fr: string; ar: string; es: string }
  desc: { en: string; fr: string; ar: string; es: string }
  coords: [number, number][]
  stops: RouteWaypoint[]
}

const BASE_SACRED_SITES: SacredSitePin[] = [
  {
    id: 'kaaba',
    name: { en: 'Al-Ka‘bah & The Sacred Sanctuary', fr: 'La Ka‘bah et le Sanctuaire Sacré', ar: 'الكعبة المشرفة والمسجد الحرام', es: 'La Ka‘ba y el Santuario Sagrado' },
    type: 'sanctuary',
    lat: 21.4225,
    lng: 39.8262,
    desc: { en: 'The first sanctuary appointed for mankind; its foundations were raised by Ibrahim and Ismail (Qur’an 2:127, 3:96).', fr: 'Premier sanctuaire édifié pour l’humanité, élevé par Ibrahim et Ismaïl (Coran 2:127, 3:96).', ar: 'أول بيت وُضع للناس في بكة مباركًا وهدى للعالمين، رفع قواعده إبراهيم وإسماعيل عليهما السلام.', es: "El primer santuario establecido para la humanidad; sus cimientos los levantaron Ibrahim e Ismail (Corán 2:127, 3:96)." },
    prophetId: 'ibrahim',
    quranRef: 'Al-Baqarah 2:127',
  },
  {
    id: 'madinah_rawdah',
    name: { en: 'The Prophet’s Mosque & Rawdah', fr: 'La Mosquée du Prophète et la Rawdah', ar: 'المسجد النبوي الشريف والروضة', es: 'La Mezquita del Profeta y la Rawda' },
    type: 'sanctuary',
    lat: 24.4686,
    lng: 39.6108,
    desc: { en: 'Sanctuary of Prophet Muhammad ﷺ in Madinah, containing the noble Rawdah: "Between my house and my pulpit is a garden from Paradise".', fr: 'Le sanctuaire du Prophète Muhammad ﷺ à Médine, abritant la noble Rawdah.', ar: 'مسجد رسول الله ﷺ ومرقده الشريف، وفيه الروضة الشريفة: «ما بين بيتي ومنبري روضة من رياض الجنة».', es: "Santuario del Profeta Muhammad ﷺ en Medina, que guarda la noble Rawda: «Entre mi casa y mi púlpito hay un jardín del Paraíso»." },
    prophetId: 'muhammad',
    quranRef: 'Sahih al-Bukhari 1195',
  },
  {
    id: 'aqsa',
    name: { en: 'Al-Masjid al-Aqsa (Jerusalem)', fr: 'Al-Masjid al-Aqsa (Jérusalem)', ar: 'المسجد الأقصى المبارك (القدس)', es: 'Al-Masyid al-Aqsa (Jerusalén)' },
    type: 'sanctuary',
    lat: 31.7761,
    lng: 35.2358,
    desc: { en: 'The second mosque placed on earth, sanctuary of the Prophets of Israel, and destination of the Night Journey (Al-Isra).', fr: 'Deuxième mosquée sur terre, destination du Voyage nocturne (Isra) et sanctuaire des Prophètes.', ar: 'ثاني مسجد وُضع في الأرض، وأولى القبلتين، ومسرى النبي ﷺ في ليلة الإسراء والمعراج.', es: "La segunda mezquita establecida en la tierra, santuario de los profetas de Israel y destino del Viaje Nocturno (al-Isra)." },
    prophetId: 'isa',
    quranRef: 'Al-Isra 17:1',
  },
  {
    id: 'sinai',
    name: { en: 'Mount Sinai (Jabal Musa / At-Tur)', fr: 'Mont Sinaï (Jabal Moussa / At-Tour)', ar: 'طور سيناء (جبل موسى)', es: 'El monte Sinaí (Yabal Musa / at-Tur)' },
    type: 'mountain',
    lat: 28.5394,
    lng: 33.9753,
    desc: { en: 'Sacred peak where Allah spoke directly to Musa without intermediary, sanctified by divine oath (Qur’an 95:2).', fr: 'Sommet sacré où Allah s’adressa directement à Moussa sans intermédiaire, sanctifié par serment divin (Coran 95:2).', ar: 'الجبل الذي كلّم الله عنده موسى تكليمًا، وأقسم به في كتابه ﴿وَطُورِ سِينِينَ﴾.', es: "Cumbre sagrada donde Allah habló directamente a Musa sin intermediario, santificada por un juramento divino (Corán 95:2)." },
    prophetId: 'musa',
    quranRef: 'At-Tin 95:2',
  },
  {
    id: 'tuwa',
    name: { en: 'The Sacred Valley of Tuwa', fr: 'La Vallée Sacrée de Touwa', ar: 'الوادي المقدس طُوى', es: 'El valle sagrado de Tuwa' },
    type: 'sanctuary',
    lat: 28.5560,
    lng: 33.9740,
    desc: { en: 'The holy valley at the foot of Mount Sinai where Musa was commanded: "Take off your sandals, indeed you are in the sacred valley of Tuwa" (Qur’an 20:12).', fr: 'La vallée bénie au pied du Sinaï où Moussa reçut l’ordre de retirer ses sandales (Coran 20:12).', ar: 'الوادي المبارك أسفل جبل الطور، وفيه نودي موسى: ﴿فَاخْلَعْ نَعْلَيْكَ إِنَّكَ بِالْوَادِ الْمُقَدَّسِ طُوًى﴾.', es: "El valle sagrado al pie del monte Sinaí donde se ordenó a Musa: «Quítate las sandalias, estás en el valle sagrado de Tuwa» (Corán 20:12)." },
    prophetId: 'musa',
    quranRef: 'Taha 20:12',
  },
  {
    id: 'judy',
    name: { en: 'Mount Judy (Jabal Judi)', fr: 'Mont Djoudi', ar: 'جبل الجودي', es: 'El monte Yudi (Yabal al-Yudi)' },
    type: 'mountain',
    lat: 37.3800,
    lng: 42.4500,
    desc: { en: 'The mountain in southeastern Anatolia overlooking the Tigris where Nuh’s Ark rested after the Great Deluge (Qur’an 11:44).', fr: 'Montagne où s’est posée l’Arche de Nuh après le grand déluge (Coran 11:44).', ar: 'الموضع الذي استوت عليه سفينة نوح بعد الطوفان العظيم: ﴿وَاسْتَوَتْ عَلَى الْجُودِيِّ وَقِيلَ بُعْدًا لِّلْقَوْمِ الظَّالِمِينَ﴾.', es: "La montaña del sureste de Anatolia, frente al Tigris, donde se posó el Arca de Nuh tras el gran diluvio (Corán 11:44)." },
    prophetId: 'nuh',
    quranRef: 'Hud 11:44',
  },
  {
    id: 'hira',
    name: { en: 'Cave of Hira (Jabal an-Nur)', fr: 'Grotte de Hira (Mont de la Lumière)', ar: 'غار حراء (جبل النور)', es: 'La cueva de Hira (Yabal an-Nur)' },
    type: 'mountain',
    lat: 21.4583,
    lng: 39.8583,
    desc: { en: 'The mountain cave northeast of Makkah where the Archangel Jibril descended with the first revelation of the Qur’an: Iqra.', fr: 'La grotte où l’ange Jibril descendit avec les premiers versets du Coran (Iqra).', ar: 'غار في قمة جبل النور كان النبي ﷺ يتحنّث فيه، وفيه نزل عليه جبريل بأول الوحي ﴿اقْرَأْ﴾.', es: "La cueva de montaña al noreste de La Meca donde el ángel Yibril descendió con la primera revelación del Corán: Iqra." },
    prophetId: 'muhammad',
    quranRef: 'Al-Alaq 96:1-5',
  },
  {
    id: 'thawr',
    name: { en: 'Cave of Thawr (Jabal Thawr)', fr: 'Grotte de Thawr', ar: 'غار ثور', es: 'La cueva de Zawr (Yabal Zawr)' },
    type: 'mountain',
    lat: 21.3786,
    lng: 39.8497,
    desc: { en: 'Sanctuary where the Prophet ﷺ and Abu Bakr hid for three nights during the historic Hijrah: "Grieve not, Allah is with us" (Qur’an 9:40).', fr: 'Refuge où le Prophète ﷺ et Abou Bakr s’abritèrent lors de l’Hégire (Coran 9:40).', ar: 'غار جنوب مكة لجأ إليه النبي ﷺ وأبو بكر ثلاث ليالٍ في طريق الهجرة ﴿إِذْ يَقُولُ لِصَاحِبِهِ لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا﴾.', es: "Refugio donde el Profeta ﷺ y Abu Bakr se ocultaron tres noches durante la Hégira: «No te entristezcas, Allah está con nosotros» (Corán 9:40)." },
    prophetId: 'muhammad',
    quranRef: 'At-Tawbah 9:40',
  },
  {
    id: 'zamzam',
    name: { en: 'The Spring of Zamzam', fr: 'Le Puits de Zamzam', ar: 'بئر زمزم المبارك', es: 'El pozo de Zamzam' },
    type: 'well',
    lat: 21.4226,
    lng: 39.8264,
    desc: { en: 'Miraculous freshwater spring that gushed forth in the arid valley for Hajar and infant Ismail.', fr: 'Source miraculeuse qui jaillit sous les pieds du nourrisson Ismaïl et de sa mère Hajar.', ar: 'النبع المبارك الذي فجّره جبريل لهاجر وطفلها إسماعيل في وادٍ غير ذي زرع.', es: "Manantial de agua dulce que brotó milagrosamente en el valle árido para Hayar y el pequeño Ismail." },
    prophetId: 'ismail',
    quranRef: 'Sahih al-Bukhari 3364',
  },
  {
    id: 'arafat',
    name: { en: 'Mount Arafat & Jabal ar-Rahmah', fr: 'Mont Arafat & Jabal ar-Rahmah', ar: 'جبل عرفات وجبل الرحمة', es: 'El monte ‘Arafat y Yabal ar-Rahma' },
    type: 'mountain',
    lat: 21.3549,
    lng: 39.9841,
    desc: { en: 'Pinnacle of Hajj ("Al-Hajju Arafah") and hill of divine mercy where the Prophet ﷺ delivered the Farewell Sermon.', fr: 'Pilier suprême du pèlerinage où le Prophète ﷺ prononça le sermon d’adieu.', ar: 'فيه الوقوف، ركن الحج الأعظم: «الحج عرفة»، وهو موضع الدعاء والضراعة، وفيه خطب النبي ﷺ خطبة الوداع.', es: "Cumbre del Hach («el Hach es ‘Arafa») y monte de la misericordia donde el Profeta ﷺ pronunció el Sermón de Despedida." },
    prophetId: 'muhammad',
    quranRef: 'Al-Baqarah 2:198',
  },
  {
    id: 'quba',
    name: { en: 'Masjid Quba', fr: 'Mosquée de Quba', ar: 'مسجد قباء', es: 'Mezquita de Quba' },
    type: 'sanctuary',
    lat: 24.4392,
    lng: 39.6172,
    desc: { en: 'The first mosque erected in Islam during the Hijrah: "A mosque founded on righteousness from the first day" (Qur’an 9:108).', fr: 'Première mosquée de l’islam, bâtie dès l’arrivée de l’Hégire et fondée sur la piété (Coran 9:108).', ar: 'أول مسجد أُسس في الإسلام، عند وصول النبي ﷺ مهاجرًا ﴿لَّمَسْجِدٌ أُسِّسَ عَلَى التَّقْوَىٰ مِنْ أَوَّلِ يَوْمٍ أَحَقُّ أَن تَقُومَ فِيهِ﴾.', es: "La primera mezquita construida en el islam durante la Hégira: «Una mezquita fundada en la piedad desde el primer día» (Corán 9:108)." },
    prophetId: 'muhammad',
    quranRef: 'At-Tawbah 9:108',
  },
  {
    id: 'badr',
    name: { en: 'The Plain of Badr (Yawm al-Furqan)', fr: 'La Plaine de Badr', ar: 'بدر (يوم الفرقان)', es: 'La llanura de Badr (Yawm al-Furqan)' },
    type: 'city',
    lat: 23.7822,
    lng: 38.7903,
    desc: { en: 'The historic battlefield and caravan wells where the decisive Day of Criterion occurred, aided by descending angels (Qur’an 3:123).', fr: 'Plaine et puits où se déroula la bataille décisive, le Jour du Discernement (Coran 3:123).', ar: 'أرض المعركة الفاصلة، يوم الفرقان الذي نصر الله فيه رسوله والمؤمنين.', es: "El campo de batalla y los pozos de caravanas donde tuvo lugar el decisivo Día del Discernimiento, con la ayuda de ángeles (Corán 3:123)." },
    prophetId: 'muhammad',
    quranRef: 'Ali \'Imran 3:123',
  },
  {
    id: 'uhud',
    name: { en: 'Mount Uhud', fr: 'Mont Ouhoud', ar: 'جبل أحد', es: 'El monte Uhud' },
    type: 'mountain',
    lat: 24.5034,
    lng: 39.6120,
    desc: { en: 'Red granite mountain north of Madinah: "Uhud is a mountain that loves us and we love it" (Sahih Bukhari), sanctuary of the martyrs.', fr: 'Mont emblématique au nord de Médine abritant les tombes des martyrs.', ar: 'الجبل الذي قال فيه النبي ﷺ: «أحد جبل يحبنا ونحبه»، وعنده مدفن سيد الشهداء حمزة وشهداء أُحد.', es: "Montaña de granito rojo al norte de Medina: «Uhud es una montaña que nos ama y que amamos» (Sahih al-Bujari), santuario de los mártires." },
    prophetId: 'muhammad',
    quranRef: 'Sahih al-Bukhari 4083',
  },
  {
    id: 'hebron',
    name: { en: 'Cave of the Patriarchs (Al-Khalil)', fr: 'Tombeau des Patriarches (Hébron)', ar: 'الحرم الإبراهيمي الشريف (الخليل)', es: 'La cueva de los Patriarcas (al-Jalil)' },
    type: 'city',
    lat: 31.5247,
    lng: 35.1107,
    desc: { en: 'The ancient stone sanctuary and cave resting place of Ibrahim, Sarah, Ishaq, and Ya‘qub in Palestine.', fr: 'Lieu d’inhumation d’Ibrahim, Sarah, Ishaq et Ya‘qub en Palestine.', ar: 'الحرم المبارك في مدينة الخليل بفلسطين، ويُتوارث أن فيه مدفن إبراهيم الخليل وزوجه سارة وإسحاق ويعقوب عليهم السلام.', es: "El antiguo santuario de piedra y la cueva donde reposan Ibrahim, Sara, Ishaq y Ya‘qub, en Palestina." },
    prophetId: 'ibrahim',
    quranRef: 'Scholarly consensus',
  },
  {
    id: 'ur_chaldees',
    name: { en: 'Ur of the Chaldees (Mesopotamia)', fr: 'Our des Chaldéens (Mésopotamie)', ar: 'أور الكلدانيين (العراق)', es: 'Ur de los caldeos (Mesopotamia)' },
    type: 'city',
    lat: 30.9628,
    lng: 46.1030,
    desc: { en: 'An ancient Sumerian city where tradition places the birth of Ibrahim, his debate with Nimrud and the fire that did not harm him (Qur’an 21:69).', fr: 'Cité sumérienne antique où la tradition place la naissance d’Ibrahim, son débat avec Nemrod et le feu qui ne lui fit aucun mal (Coran 21:69).', ar: 'مدينة سومرية عتيقة، تذكر الروايات أن إبراهيم الخليل وُلد فيها وحاجّ فيها قومه ونمرود، وفيها النار التي جعلها الله بردًا وسلامًا عليه.', es: 'Antigua ciudad sumeria donde la tradición sitúa el nacimiento de Ibrahim, su debate con Nimrud y el fuego que no le hizo daño (Corán 21:69).' },
    prophetId: 'ibrahim',
    quranRef: 'Al-Anbiya 21:69',
  },
  {
    id: 'madyan_well',
    name: { en: 'The Well of Midian (Al-Bad‘)', fr: 'Le Puits de Madyan (Al-Bad‘)', ar: 'ماء مدين وبئرها (البدع)', es: 'El pozo de Madián (al-Bad‘)' },
    type: 'well',
    lat: 28.4833,
    lng: 35.0167,
    desc: { en: 'The freshwater well where Musa watered the flocks for the two daughters of the righteous elder of Midian (Qur’an 28:23-28).', fr: 'Le puits où Moussa abreuva le troupeau pour les filles du sage de Madyan.', ar: 'الماء الذي سقى عنده موسى لابنتي الشيخ الصالح ﴿فَسَقَىٰ لَهُمَا ثُمَّ تَوَلَّىٰ إِلَى الظِّلِّ﴾.', es: "El pozo de agua dulce donde Musa dio de beber a los rebaños de las dos hijas del anciano justo de Madyan (Corán 28:23-28)." },
    prophetId: 'shuayb',
    quranRef: 'Al-Qasas 28:23',
  },
  {
    id: 'al_hijr',
    name: { en: 'Al-Hijr / Mada’in Salih (AlUla)', fr: 'Al-Hijr / Mada’in Salih (AlUla)', ar: 'الحِجر ومدائن صالح (العلا)', es: 'Al-Hiyr / Mada’in Salih (AlUla)' },
    type: 'city',
    lat: 26.8044,
    lng: 37.9547,
    desc: { en: 'The land of Thamud, who carved homes in the mountains, and the place of the she-camel of Allah (Qur’an 15:80-84). The tombs seen today are Nabataean.', fr: 'Le pays de Thamud, qui taillait des maisons dans les montagnes, et le lieu de la chamelle d’Allah (Coran 15:80-84). Les tombes visibles aujourd’hui sont nabatéennes.', ar: 'ديار ثمود الذين نحتوا الجبال، وفيها كانت آية الناقة: ﴿وَكَانُوا يَنْحِتُونَ مِنَ الْجِبَالِ بُيُوتًا آمِنِينَ﴾. أما المقابر الظاهرة اليوم فنبطية.', es: 'La tierra de Zamud, que tallaba casas en las montañas, y el lugar de la camella de Allah (Corán 15:80-84). Las tumbas que se ven hoy son nabateas.' },
    prophetId: 'salih',
    quranRef: 'Al-Hijr 15:80-84',
  },
  {
    id: 'ahqaf_iram',
    name: { en: 'Al-Ahqaf & Iram of the Pillars', fr: 'Al-Ahqaf & Iram aux colonnes', ar: 'الأحقاف وإرم ذات العماد', es: 'Al-Ahqaf e Iram la de las columnas' },
    type: 'city',
    lat: 18.2547,
    lng: 53.6489,
    desc: { en: 'Vast sand dunes between Oman and Hadramawt where Prophet Hud called the powerful nation of ‘Ad (Qur’an 46:21, 89:7).', fr: 'Désert méridional d’Arabie où le prophète Hud avertit le puissant peuple de ‘Ad.', ar: 'رمال بين عُمان وحضرموت، فيها دعا هود قومه عادًا: ﴿إِرَمَ ذَاتِ الْعِمَادِ الَّتِي لَمْ يُخْلَقْ مِثْلُهَا فِي الْبِلَادِ﴾.', es: "Vastas dunas entre Omán y Hadramaut donde el profeta Hud llamó a la poderosa nación de ‘Ad (Corán 46:21, 89:7)." },
    prophetId: 'hud',
    quranRef: 'Al-Ahqaf 46:21, Al-Fajr 89:7',
  },
  {
    id: 'qabr_hud',
    name: { en: 'Shrine of Prophet Hud (Wadi Hadramawt)', fr: 'Mausolée du Prophète Hud (Hadramaout)', ar: 'شِعب هود ومقامه (حضرموت)', es: 'Santuario del profeta Hud (Wadi Hadramaut)' },
    type: 'sanctuary',
    lat: 16.0333,
    lng: 49.5333,
    desc: { en: 'Sacred mountain ravine in Hadramawt, Yemen, revered since early antiquity as the resting place of Hud.', fr: 'Gorge sacrée au Yémen vénérée depuis des siècles comme le sanctuaire du prophète Hud.', ar: 'شِعب في وادي حضرموت باليمن، يُتوارث أنه مدفن نبي الله هود عليه السلام.', es: "Barranco sagrado en Hadramaut (Yemen), venerado desde la Antigüedad como lugar de reposo de Hud." },
    prophetId: 'hud',
    quranRef: 'Mu‘jam al-Buldan',
  },
  {
    id: 'dead_sea',
    name: { en: 'The Inverted Lands (Dead Sea / Bahr Lut)', fr: 'Les Cités Renversées (Mer Morte / Bahr Lout)', ar: 'المؤتفكات وبحر لوط (البحر الميت)', es: 'Las tierras volcadas (mar Muerto / Bahr Lut)' },
    type: 'city',
    lat: 31.3322,
    lng: 35.5000,
    desc: { en: 'The sunken valley where the corrupt cities of Sodom were turned upside down and rained upon with stones (Qur’an 11:82).', fr: 'Fossé tectonique où furent renversées les cités corrompues de Sodome (Coran 11:82).', ar: 'أرض المؤتفكات في غور الأردن التي جعل الله عاليها سافلها وأمطر عليها حجارة من سجيل.', es: "El valle hundido donde las ciudades corruptas de Sodoma fueron volteadas y recibieron una lluvia de piedras (Corán 11:82)." },
    prophetId: 'lut',
    quranRef: 'Hud 11:82',
  },
  {
    id: 'red_sea_crossing',
    name: { en: 'Red Sea Parting & Crossing Site', fr: 'Le Passage de la Mer Rouge', ar: 'موضع فلق البحر الأحمر', es: 'Lugar de la apertura y el cruce del mar Rojo' },
    type: 'sanctuary',
    lat: 29.0000,
    lng: 34.6667,
    desc: { en: 'Where Musa struck the sea with his staff, splitting the waters into two towering walls of safety for the believers (Qur’an 26:63).', fr: 'Lieu où Moussa frappa la mer de son bâton, créant un passage à sec à travers les flots (Coran 26:63).', ar: 'الموضع الذي ضرب فيه موسى البحر بعصاه، فانفلق فكان كل فِرق كالطود العظيم، ونجّى الله بني إسرائيل.', es: "Donde Musa golpeó el mar con su vara y abrió las aguas en dos murallas que salvaron a los creyentes (Corán 26:63)." },
    prophetId: 'musa',
    quranRef: 'Ash-Shu‘ara 26:63',
  },
  {
    id: 'jabal_harun',
    name: { en: 'Mount Hor (Jabal Harun, Petra)', fr: 'Mont Hor (Jabal Haroun, Pétra)', ar: 'جبل هارون (البتراء)', es: 'El monte Hor (Yabal Harun, Petra)' },
    type: 'mountain',
    lat: 30.3167,
    lng: 35.4056,
    desc: { en: 'Towering red sandstone mountain near Petra, Jordan, bearing the historic sanctuary and tomb of Prophet Harun.', fr: 'Sommet gréseux de Jordanie abritant le sanctuaire historique du prophète Haroun.', ar: 'أعلى قمم البتراء في الأردن، يعلوه مسجد أبيض ذو قبة، ويُتوارث أنه مدفن نبي الله هارون عليه السلام.', es: "Imponente montaña de arenisca roja cerca de Petra (Jordania), con el santuario y la tumba tradicional del profeta Harun." },
    prophetId: 'harun',
    quranRef: 'Classical geography',
  },
  {
    id: 'ayn_ayyub',
    name: { en: 'Ayn Ayyub (The Healing Spring)', fr: 'Ayn Ayyub (La Source de Guérison)', ar: 'عين أيوب (المغتسل البارد)', es: 'Ayn Ayyub (el manantial de la curación)' },
    type: 'well',
    lat: 32.8333,
    lng: 36.0333,
    desc: { en: 'The miraculous spring in Hauran, Syria, where Ayyub struck the ground to bathe and drink, fully healed (Qur’an 38:42).', fr: 'Source jaillie sous le pas d’Ayyub pour le purifier et le guérir miraculeusement (Coran 38:42).', ar: 'النبع الذي انبجس حين ضرب أيوب الأرض برجله بأمر الله: ﴿ارْكُضْ بِرِجْلِكَ هَذَا مُغْتَسَلٌ بَارِدٌ وَشَرَابٌ﴾.', es: "El manantial milagroso de Hauran (Siria) donde Ayyub golpeó el suelo para lavarse y beber, y quedó curado (Corán 38:42)." },
    prophetId: 'ayyub',
    quranRef: 'Sad 38:42',
  },
  {
    id: 'jubb_yusuf',
    name: { en: 'Jubb Yusuf (The Well / Pit of Joseph)', fr: 'Joub Yusuf (Le Puits de Joseph)', ar: 'جُبّ يوسف عليه السلام', es: 'Yubb Yusuf (el pozo de José)' },
    type: 'well',
    lat: 32.9667,
    lng: 35.5333,
    desc: { en: 'The ancient stone cistern in Dothan / Galilee where young Yusuf was cast by his brothers before being rescued by a caravan.', fr: 'Citerne antique où les frères jaloux jetèrent le jeune Yusuf avant qu’une caravane ne le recueille.', ar: 'البئر العتيقة التي ألقى فيها إخوة يوسف أخاهم حسدًا، ثم أخرجته سيّارة من التجار وباعوه في مصر.', es: "La antigua cisterna de piedra de Dotán, en Galilea, donde sus hermanos arrojaron al joven Yusuf antes de que lo rescatara una caravana." },
    prophetId: 'yusuf',
    quranRef: 'Yusuf 12:10, 15',
  },
  {
    id: 'memphis_yusuf',
    name: { en: 'Memphis & The Royal Granaries of Egypt', fr: 'Memphis et les Greniers d’Égypte', ar: 'منف وخزائن مصر', es: 'Menfis y los graneros reales de Egipto' },
    type: 'city',
    lat: 29.8499,
    lng: 31.2544,
    desc: { en: 'Ancient capital of Egypt where Yusuf interpreted the King’s dream, was made keeper of the storehouses, and welcomed his family.', fr: 'Capitale antique où Yusuf interpréta le rêve royal et fut établi intendant des trésors.', ar: 'عاصمة مصر القديمة، وفيها ولّى الملك يوسف خزائن الأرض، فأنقذ الله به الناس من القحط.', es: "Antigua capital de Egipto donde Yusuf interpretó el sueño del rey, fue nombrado guardián de los almacenes y recibió a su familia." },
    prophetId: 'yusuf',
    quranRef: 'Yusuf 12:55',
  },
  {
    id: 'nineveh',
    name: { en: 'Nineveh & Tell Nabi Yunus (Mosul)', fr: 'Ninive & Tell Nabi Younous (Mossoul)', ar: 'نينوى وتل النبي يونس (الموصل)', es: 'Nínive y Tell Nabi Yunus (Mosul)' },
    type: 'city',
    lat: 36.3587,
    lng: 43.1528,
    desc: { en: 'Metropolis on the Tigris where Yunus preached to over one hundred thousand people, the only entire nation whose faith averted doom.', fr: 'Capitale assyrienne sur le Tigre, dont le peuple entier se repentit et fut épargné.', ar: 'عاصمة الآشوريين على دجلة، المدينة الوحيدة التي آمن أهلها جميعًا فكشف الله عنهم عذاب الخزي.', es: "Metrópolis a orillas del Tigris donde Yunus predicó a más de cien mil personas, la única nación entera cuya fe apartó el castigo." },
    prophetId: 'yunus',
    quranRef: 'Yunus 10:98, As-Saffat 37:148',
  },
  {
    id: 'yaqtin_shore',
    name: { en: 'Shore of Deliverance & The Gourd Tree', fr: 'Le rivage du salut et le plant de courge', ar: 'شاطئ النجاة وشجرة اليقطين', es: 'La orilla de la salvación y la calabacera' },
    type: 'sanctuary',
    lat: 32.0536,
    lng: 34.7567,
    desc: { en: 'The Mediterranean coast where the great fish cast Yunus ashore exhausted, and Allah caused a gourd vine to shelter him (Qur’an 37:145-146).', fr: 'Rivage où le grand poisson rejeta Younous, et où Allah fit pousser un plant de courge pour lui donner de l’ombre.', ar: 'الساحل الذي نُبذ فيه يونس بالعراء وهو سقيم، فأنبت الله عليه شجرة من يقطين تظلّه.', es: "La costa mediterránea donde el gran pez arrojó a Yunus agotado y Allah hizo crecer una calabacera que le dio sombra (Corán 37:145-146)." },
    prophetId: 'yunus',
    quranRef: 'As-Saffat 37:145-146',
  },
  {
    id: 'mount_carmel',
    name: { en: 'Mount Carmel (Jabal Mar Ilyas)', fr: 'Mont Carmel (Jabal Mar Ilyas)', ar: 'جبل الكرمل (مار إلياس)', es: 'El monte Carmelo (Yabal Mar Ilyas)' },
    type: 'mountain',
    lat: 32.8167,
    lng: 34.9833,
    desc: { en: 'Coastal mountain ridge overlooking Haifa where Prophet Ilyas confronted the worshippers of the idol Ba‘l (Qur’an 37:123-125).', fr: 'Crête côtière où, selon la tradition, le prophète Ilyas défia les adorateurs de l’idole Ba‘l.', ar: 'سلسلة جبال مطلة على البحر المتوسط، يُروى أن نبي الله إلياس واجه فيها عبدة الصنم «بعل».', es: "Cordillera costera frente a Haifa donde el profeta Ilyas se enfrentó a los adoradores del ídolo Ba‘l (Corán 37:123-125)." },
    prophetId: 'ilyas',
    quranRef: 'As-Saffat 37:123-125',
  },
  {
    id: 'bethlehem',
    name: { en: 'Bethlehem (Bayt Lahm)', fr: 'Bethléem (Bayt Lahm)', ar: 'بيت لحم (مولد المسيح عيسى)', es: 'Belén (Bayt Lahm)' },
    type: 'city',
    lat: 31.7049,
    lng: 35.2078,
    desc: { en: 'The tranquil birthplace of Isa (Jesus) under the ripe date palm tree: "Shake toward yourself the trunk of the palm tree" (Qur’an 19:22-25).', fr: 'Lieu saint où naquit ‘Issa sous le palmier mûrissant (Coran 19:22-25).', ar: 'المكان القَصِيّ الذي ولدت فيه مريم ابنها المسيح عيسى عند جذع النخلة ﴿وَهُزِّي إِلَيْكِ بِجِذْعِ النَّخْلَةِ﴾.', es: "El tranquilo lugar de nacimiento de ‘Isa (Jesús) bajo la palmera madura: «Sacude hacia ti el tronco de la palmera» (Corán 19:22-25)." },
    prophetId: 'isa',
    quranRef: 'Maryam 19:22-25',
  },
  {
    id: 'mount_olives',
    name: { en: 'Mount of Olives (Jabal az-Zaytun)', fr: 'Mont des Oliviers', ar: 'جبل الزيتون (الطور بالقدس)', es: 'El monte de los Olivos (Yabal az-Zaytun)' },
    type: 'mountain',
    lat: 31.7781,
    lng: 35.2444,
    desc: { en: 'Sacred ridge rising east of Jerusalem where Isa prayed and from which Allah raised him physically to heaven (Qur’an 4:158).', fr: 'Colline sainte à l’est de Jérusalem d’où Allah éleva ‘Issa vers Lui.', ar: 'الجبل المشرف على المسجد الأقصى من جهة الشرق، ويُروى أنه موضع دعاء المسيح ورفعه إلى السماء ﴿بَل رَّفَعَهُ اللَّهُ إِلَيْهِ﴾.', es: "Colina sagrada al este de Jerusalén donde ‘Isa rezaba y desde donde Allah lo elevó en cuerpo al cielo (Corán 4:158)." },
    prophetId: 'isa',
    quranRef: 'An-Nisa 4:158',
  },
  {
    id: 'yahya_shrine',
    name: { en: 'Shrine of Yahya (Umayyad Sanctuary, Damascus)', fr: 'Mausolée de Yahya (Damas)', ar: 'مقام النبي يحيى (الجامع الأموي بدمشق)', es: 'Santuario de Yahya (Mezquita Omeya, Damasco)' },
    type: 'sanctuary',
    lat: 33.5119,
    lng: 36.3067,
    desc: { en: 'Grand architectural sanctuary in ancient Damascus housing the revered tomb and head of Prophet Yahya (John the Baptist).', fr: 'Merveille architecturale de Damas abritant le tombeau vénéré du prophète Yahya.', ar: 'المقام الذي في الجامع الأموي الكبير بدمشق، ويُتوارث أن فيه رأس نبي الله يحيى بن زكريا عليهما السلام.', es: "Gran santuario en la antigua Damasco que alberga la venerada tumba y la cabeza del profeta Yahya (Juan el Bautista)." },
    prophetId: 'yahya',
    quranRef: 'Tarikh Dimashq',
  },
  {
    id: 'mihrab_dawud',
    name: { en: 'Mihrab of Dawud (Citadel of Jerusalem)', fr: 'Mihrab de Dawud (Jérusalem)', ar: 'محراب داود عليه السلام (القدس)', es: 'El mihrab de Dawud (ciudadela de Jerusalén)' },
    type: 'sanctuary',
    lat: 31.7765,
    lng: 35.2285,
    desc: { en: 'The secluded chamber in Jerusalem where Dawud retired for prayer and psalm chanting, where the litigants entered (Qur’an 38:21).', fr: 'Sanctuaire retiré à Jérusalem où Dawud priait quand les deux plaideurs escaladèrent le mur.', ar: 'المحراب الذي كان داود عليه السلام يعتزل فيه للعبادة والتسبيح ﴿إِذْ تَسَوَّرُوا الْمِحْرَابَ﴾.', es: "La cámara apartada de Jerusalén donde Dawud se retiraba a rezar y a cantar los salmos, y donde entraron los litigantes (Corán 38:21)." },
    prophetId: 'dawud',
    quranRef: 'Sad 38:21',
  },
  {
    id: 'baqi_madinah',
    name: { en: 'Jannat al-Baqi‘ Cemetery (Madinah)', fr: 'Cimetière d’al-Baqi‘ (Médine)', ar: 'جنة البقيع (المدينة المنورة)', es: 'Cementerio de Yannat al-Baqi‘ (Medina)' },
    type: 'sanctuary',
    lat: 24.4672,
    lng: 39.6158,
    desc: { en: 'The cemetery beside the Prophet’s Mosque in Madinah, where, by tradition, some ten thousand Companions rest, with most of the Prophet’s wives (the Mothers of the Believers) and many of his family.', fr: 'Le cimetière voisin de la Mosquée du Prophète à Médine, où reposent, selon la tradition, quelque dix mille compagnons, la plupart des épouses du Prophète (les mères des croyants) et beaucoup de membres de sa famille.', ar: 'المقبرة المجاورة للمسجد النبوي بالمدينة المنورة، ويُذكر أن فيها نحو عشرة آلاف من الصحابة، وأكثر أمهات المؤمنين، وكثيرًا من آل البيت.', es: 'El cementerio junto a la Mezquita del Profeta en Medina, donde, según la tradición, reposan unos diez mil Compañeros, la mayoría de las esposas del Profeta (las Madres de los Creyentes) y muchos de su familia.' },
    prophetId: 'muhammad',
    quranRef: 'Sahih Muslim 974',
  },
  {
    id: 'yarmouk_battle',
    name: { en: 'Yarmouk Valley (the battle of Yarmouk)', fr: 'Vallée du Yarmouk (bataille du Yarmouk)', ar: 'وادي اليرموك (معركة اليرموك)', es: 'El valle del Yarmuk (la batalla del Yarmuk)' },
    type: 'sanctuary',
    lat: 32.7483,
    lng: 35.8690,
    desc: { en: 'The gorge where Khalid ibn al-Walid and the Companions won the decisive battle of 15 AH (636 CE). Syria, then Jerusalem, came under Muslim rule.', fr: 'Le défilé où Khalid ibn al-Walid et les compagnons remportèrent la bataille décisive de 15 H (636). La Syrie, puis Jérusalem, passèrent sous pouvoir musulman.', ar: 'الوادي الذي انتصر فيه خالد بن الوليد وأصحاب النبي ﷺ في معركة اليرموك الفاصلة سنة 15 هـ (636 م)، فدخلت الشام في الحكم الإسلامي، ثم بيت المقدس.', es: 'El desfiladero donde Jalid ibn al-Walid y los Compañeros ganaron la batalla decisiva de 15 H (636). Siria, y luego Jerusalén, pasaron a gobierno musulmán.' },
    prophetId: 'muhammad',
    quranRef: 'Tarikh at-Tabari',
  },
  {
    id: 'kufa_grand_mosque',
    name: { en: 'Great Mosque of Kufa (Capital of Ali ibn Abi Talib)', fr: 'Grande Mosquée de Koufa', ar: 'مسجد الكوفة الكبير', es: 'Gran Mezquita de Kufa (capital de ‘Ali ibn Abi Talib)' },
    type: 'sanctuary',
    lat: 32.0294,
    lng: 44.4008,
    desc: { en: 'One of the earliest grand mosques in Islam, founded in 17 AH by Sa‘d ibn Abi Waqqas, later serving as the seat of the Caliphate under the Commander of the Faithful Ali ibn Abi Talib.', fr: 'L’une des plus anciennes grandes mosquées de l’islam, fondée en 17 H par Sa‘d ibn Abi Waqqas et capitale du califat sous Ali ibn Abi Talib.', ar: 'من أقدم مساجد الإسلام الكبرى، خطّه سعد بن أبي وقاص سنة 17 هـ، ثم صارت الكوفة عاصمة خلافة أمير المؤمنين علي بن أبي طالب رضي الله عنه.', es: "Una de las primeras grandes mezquitas del islam, fundada en 17 H por Sa‘d ibn Abi Waqqas y después sede del califato del Príncipe de los Creyentes ‘Ali ibn Abi Talib." },
    prophetId: 'muhammad',
    quranRef: 'Ansab al-Ashraf',
  },
  {
    id: 'amr_mosque_fustat',
    name: { en: 'Mosque of ‘Amr ibn al-‘Aas (Fustat / Cairo)', fr: 'Mosquée d’Amr ibn al-Aas (Le Caire)', ar: 'جامع عمرو بن العاص (الفسطاط - القاهرة)', es: 'Mezquita de ‘Amr ibn al-‘As (Fustat / El Cairo)' },
    type: 'sanctuary',
    lat: 30.0101,
    lng: 31.2331,
    desc: { en: 'The "Taj al-Jawami‘" (Crown of Mosques) founded in 21 AH (642 CE) by ‘Amr ibn al-‘Aas; the first great congregational mosque of Egypt and of Africa.', fr: 'La première grande mosquée du vendredi d’Égypte et d’Afrique, fondée en 21 H (642) par le compagnon ‘Amr ibn al-‘Aas à Fustat.', ar: 'تاج الجوامع، وأول جامع كبير في مصر وأفريقيا، أسسه الصحابي عمرو بن العاص بالفسطاط سنة 21 هـ (642 م).', es: "La «Taj al-Yawami‘» (Corona de las mezquitas), fundada en 21 H (642) por ‘Amr ibn al-‘As; la primera gran mezquita de Egipto y de África." },
    prophetId: 'muhammad',
    quranRef: 'Husn al-Muhadarah',
  },
  {
    id: 'damascus_umayyad',
    name: { en: 'Great Umayyad Mosque of Damascus', fr: 'Grande Mosquée des Omeyyades de Damas', ar: 'الجامع الأموي الكبير بدمشق', es: 'Gran Mezquita Omeya de Damasco' },
    type: 'sanctuary',
    lat: 33.5119,
    lng: 36.3067,
    desc: { en: 'A masterpiece of early Islamic architecture, completed by Caliph al-Walid I in 96 AH (715 CE) in Damascus, the capital of the Umayyads.', fr: 'Chef-d’œuvre de la première architecture islamique, achevé par le calife al-Walid Ier en 96 H (715) à Damas, capitale des Omeyyades.', ar: 'من روائع العمارة الإسلامية الأولى، أتمّه الخليفة الوليد بن عبد الملك سنة 96 هـ (715 م) في دمشق عاصمة الأمويين.', es: 'Obra maestra de la primera arquitectura islámica, terminada por el califa al-Walid I en 96 H (715) en Damasco, capital de los omeyas.' },
    prophetId: 'muhammad',
    quranRef: 'Al-Bidayah wan-Nihayah',
  },
  {
    id: 'cordoba_mezquita',
    name: { en: 'Mezquita-Cathedral of Cordoba (Al-Andalus)', fr: 'Grande Mosquée de Cordoue (Al-Andalus)', ar: 'جامع قرطبة الكبير (الأندلس)', es: 'Mezquita de Córdoba (al-Ándalus)' },
    type: 'sanctuary',
    lat: 37.8790,
    lng: -4.7794,
    desc: { en: 'The great mosque of al-Andalus, founded by Abd al-Rahman I in 170 AH (786 CE). Medieval Cordoba was a great centre of philosophy, astronomy and medicine.', fr: 'La grande mosquée d’al-Andalus, fondée par Abd al-Rahman Ier en 170 H (786). La Cordoue médiévale fut un grand centre de philosophie, d’astronomie et de médecine.', ar: 'جامع الأندلس الأكبر، أسسه عبد الرحمن الداخل، صقر قريش، سنة 170 هـ (786 م). وكانت قرطبة في القرون الوسطى من كبرى حواضر الفلسفة والفلك والطب.', es: 'La gran mezquita de al-Ándalus, fundada por ‘Abd ar-Rahman I en 170 H (786). La Córdoba medieval fue un gran centro de filosofía, astronomía y medicina.' },
    prophetId: 'muhammad',
    quranRef: 'Nafh at-Tib',
  },
  {
    id: 'baghdad_house_of_wisdom',
    name: { en: 'Bayt al-Hikmah / House of Wisdom (Baghdad)', fr: 'Maison de la Sagesse (Bagdad)', ar: 'بيت الحكمة (بغداد)', es: 'Bayt al-Hikma, la Casa de la Sabiduría (Bagdad)' },
    type: 'sanctuary',
    lat: 33.3406,
    lng: 44.4010,
    desc: { en: 'A centre of learning of the Abbasid age, supported by Harun al-Rashid and al-Ma’mun in Baghdad, linked with the translation of Greek works and with the rise of algebra and astronomy.', fr: 'Un centre du savoir de l’époque abbasside, soutenu par Haroun al-Rashid et al-Ma’mun à Bagdad, lié à la traduction des œuvres grecques et à l’essor de l’algèbre et de l’astronomie.', ar: 'من مراكز العلم في العصر العباسي، رعاه الرشيد والمأمون في بغداد، وارتبط اسمه بترجمة كتب اليونان وبازدهار الجبر والفلك.', es: 'Un centro del saber de la época abasí, apoyado por Harun ar-Rashid y al-Ma’mun en Bagdad, vinculado a la traducción de obras griegas y al auge del álgebra y la astronomía.' },
    prophetId: 'muhammad',
    quranRef: 'Wafayat al-A‘yan',
  },
  {
    id: 'samarkand_bukhari',
    name: { en: 'Mausoleum of Imam al-Bukhari (Samarkand)', fr: 'Mausolée de l’Imam al-Bukhari (Samarcande)', ar: 'ضريح الإمام البخاري ومجمّعه (خرتنك، سمرقند)', es: 'Mausoleo del imam al-Bujari (Samarcanda)' },
    type: 'sanctuary',
    lat: 39.7972,
    lng: 66.9022,
    desc: { en: 'The tomb of Imam Muhammad ibn Isma‘il al-Bukhari (d. 256 AH / 870 CE), called the commander of the faithful in hadith, author of the most authentic book after the Book of Allah.', fr: 'Le tombeau de l’imam Muhammad ibn Isma‘il al-Bukhari (m. 256 H / 870), surnommé le prince des croyants en hadith, auteur du livre le plus authentique après le Coran.', ar: 'ضريح أمير المؤمنين في الحديث، الإمام محمد بن إسماعيل البخاري (ت 256 هـ)، صاحب أصح كتاب بعد كتاب الله، في خرتنك قرب سمرقند.', es: 'La tumba del imam Muhammad ibn Isma‘il al-Bujari (m. 256 H / 870), llamado príncipe de los creyentes en el hadiz, autor del libro más auténtico después del Libro de Allah.' },
    prophetId: 'muhammad',
    quranRef: 'Siyar A‘lam an-Nubala',
  },
  {
    id: 'nishapur_muslim',
    name: { en: 'Sanctuary of Imam Muslim ibn al-Hajjaj (Nishapur)', fr: 'Sanctuaire de l’Imam Muslim (Nishapour)', ar: 'مرقد الإمام مسلم بن الحجاج (نيسابور)', es: 'Santuario del imam Muslim ibn al-Hayyay (Nishapur)' },
    type: 'sanctuary',
    lat: 36.2133,
    lng: 58.7958,
    desc: { en: 'Final resting place of Imam Muslim ibn al-Hajjaj an-Naysaburi (d. 261 AH / 875 CE), author of Sahih Muslim renowned for unparalleled structural precision and hadith chains.', fr: 'Dernière demeure de l’imam Muslim an-Naysaburi (m. 261 H / 875), auteur du Sahih Muslim, célèbre pour la précision de son ordre et de ses chaînes de transmission.', ar: 'مرقد الإمام مسلم بن الحجاج القشيري النيسابوري (ت 261 هـ)، صاحب الصحيح المشهور بإحكام ترتيبه ودقة أسانيده.', es: "Lugar de reposo del imam Muslim ibn al-Hayyay an-Naysaburi (m. 261 H / 875), autor del Sahih Muslim, célebre por la precisión de su estructura y de sus cadenas." },
    prophetId: 'muhammad',
    quranRef: 'Tadhkirat al-Huffaz',
  },
  {
    id: 'fez_qarawiyyin',
    name: { en: 'University & Mosque of al-Qarawiyyin (Fez, Morocco)', fr: 'Université et Mosquée al-Qarawiyyin (Fès)', ar: 'جامع وجامعة القرويين (فاس - المغرب)', es: 'Universidad y mezquita de al-Qarawiyyin (Fez, Marruecos)' },
    type: 'sanctuary',
    lat: 34.0649,
    lng: -4.9734,
    desc: { en: 'Founded in 245 AH (859 CE) by Fatima al-Fihri, listed by Guinness World Records as the oldest continuously operating university in the world; Ibn Khaldun and Maimonides studied there.', fr: 'Fondée en 859 par Fatima al-Fihriya à Fès, citée par le Livre Guinness des records comme la plus ancienne université au monde encore en activité.', ar: 'أسستها فاطمة الفهرية سنة 245 هـ (859 م) بمدينة فاس المغربية، وتعدّها موسوعة غينيس أقدم جامعة ما زالت قائمة في العالم، ودرس فيها ابن خلدون وموسى بن ميمون.', es: "Fundada en 245 H (859) por Fátima al-Fihri, reconocida por el Libro Guinness como la universidad más antigua en funcionamiento continuo; allí estudiaron Ibn Jaldún y Maimónides." },
    prophetId: 'muhammad',
    quranRef: 'Rawd al-Qirtas',
  },
  {
    id: 'istanbul_eyup_hagia',
    name: { en: 'Sanctuary of Abu Ayyub al-Ansari & Hagia Sophia (Istanbul)', fr: 'Sanctuaire d’Abou Ayyub al-Ansari et Sainte-Sophie (Istanbul)', ar: 'مرقد الصحابي أبي أيوب الأنصاري وآيا صوفيا (إسطنبول)', es: 'Santuario de Abu Ayyub al-Ansari y Santa Sofía (Estambul)' },
    type: 'sanctuary',
    lat: 41.0478,
    lng: 28.9342,
    desc: { en: 'Resting place of the venerable companion Abu Ayyub al-Ansari who hosted the Prophet in Madinah, beside the imperial seat of the Ottoman Caliphate on the Bosphorus.', fr: 'Mausolée du vénérable compagnon Abou Ayyub al-Ansari qui accueillit le Prophète à Médine, aux côtés du siège impérial ottoman sur le Bosphore.', ar: 'مرقد الصحابي البدري أبي أيوب الأنصاري، الذي نزل النبي ﷺ ضيفًا في داره بالمدينة، في إسطنبول عاصمة الخلافة العثمانية.', es: "Lugar de reposo del venerable Compañero Abu Ayyub al-Ansari, que hospedó al Profeta en Medina, junto a la sede imperial del califato otomano a orillas del Bósforo." },
    prophetId: 'muhammad',
    quranRef: 'Musnad Ahmad 18957',
  },
]

export const SACRED_SITES: SacredSitePin[] = [
  ...BASE_SACRED_SITES,
  ...ARCHAEOLOGICAL_WAYPOINTS,
].map((site) => {
  const meta = resolveWaypointSource(site)
  return { ...site, sourceLevel: meta.sourceLevel, source: meta.source }
})

const BASE_ROUTES: PropheticRoute[] = [
  {
    id: 'ibrahim_path',
    name: { en: 'Migration Path of Ibrahim عليه السلام', fr: 'Itinéraire d’Ibrahim عليه السلام', ar: 'مسار هجرة إبراهيم الخليل عليه السلام', es: 'La migración de Ibrahim عليه السلام' },
    color: '#e9c67b',
    prophetId: 'ibrahim',
    period: { en: 'c. 1900–1800 BCE', fr: 'env. 1900–1800 av. J.-C.', ar: 'حوالي 1900–1800 ق.م', es: "h. 1900–1800 a. C." },
    desc: {
      en: 'The momentous journey of faith spanning four ancient civilisations: from Ur and Babylon across Haran and Damascus to Canaan, Egypt, and founding the sanctuary of Makkah.',
      fr: 'Le grand périple de la foi traversant quatre empires antiques : de la Mésopotamie au Levant, à l’Égypte et à La Mecque.',
      ar: 'رحلة التوحيد عبر أربع حضارات عريقة: من أور وبابل إلى حرّان ودمشق، ثم كنعان ومصر، إلى رفع قواعد الكعبة بمكة.', es: "El gran viaje de fe a través de cuatro civilizaciones antiguas: de Ur y Babilonia, por Harán y Damasco, hasta Canaán, Egipto y la fundación del santuario de La Meca." },
    coords: [
      [30.9628, 46.1030], // Ur
      [32.5422, 44.4210], // Babylon
      [36.8667, 39.0333], // Haran
      [33.5138, 36.2765], // Damascus
      [31.5247, 35.1107], // Hebron
      [30.0444, 31.2357], // Egypt
      [21.4225, 39.8262], // Makkah
    ],
    stops: [
      {
        name: { en: 'Ur of the Chaldees', fr: 'Our des Chaldéens', ar: 'أور الكلدانيين', es: 'Ur de los caldeos' },
        lat: 30.9628,
        lng: 46.1030,
        desc: { en: 'Birthplace of Ibrahim and confrontation with idolaters; delivered from the blazing fire.', fr: 'Lieu de naissance d’Ibrahim et sauvetage de la fournaise.', ar: 'موطن مولده ومحاجّته لقومه ونجاته من النار.', es: "Lugar de nacimiento de Ibrahim y de su enfrentamiento con los idólatras; salvado del fuego ardiente." },
        quranRef: 'Al-Anbiya 21:69',
      },
      {
        name: { en: 'Babylon', fr: 'Babylone', ar: 'بابل', es: 'Babilonia' },
        lat: 32.5422,
        lng: 44.4210,
        desc: { en: 'Shattering the idols and philosophical dispute with King Nimrud on life and death.', fr: 'Destruction des idoles et débat avec le roi Nemrod.', ar: 'تكسير الأصنام ومحاجّة الملك نمرود في الإحياء والإماتة.', es: "La destrucción de los ídolos y la discusión con el rey Nimrud sobre la vida y la muerte." },
        quranRef: 'Al-Baqarah 2:258',
      },
      {
        name: { en: 'Haran (Upper Mesopotamia)', fr: 'Haran', ar: 'حرّان', es: 'Harán (Alta Mesopotamia)' },
        lat: 36.8667,
        lng: 39.0333,
        desc: { en: 'Calling the worshippers of the sun, the moon and the stars.', fr: 'Prédication auprès des adorateurs des astres.', ar: 'دعوة عبدة الكواكب والشمس والقمر.', es: "Llamada a los adoradores de los astros (el sol, la luna y las estrellas)." },
        quranRef: 'Al-An‘am 6:76-79',
      },
      {
        name: { en: 'Damascus (Sham)', fr: 'Damas', ar: 'دمشق', es: 'Damasco (Sham)' },
        lat: 33.5138,
        lng: 36.2765,
        desc: { en: 'Gateway of migration into the blessed Levant.', fr: 'Porte d’entrée vers les terres bénies du Levant.', ar: 'باب الهجرة إلى الأرض المباركة في بلاد الشام.', es: "Puerta de la emigración hacia el bendito Levante." },
        quranRef: 'Al-Anbiya 21:71',
      },
      {
        name: { en: 'Hebron (Al-Khalil)', fr: 'Hébron (Al-Khalil)', ar: 'الخليل (كنعان)', es: 'Hebrón (al-Jalil)' },
        lat: 31.5247,
        lng: 35.1107,
        desc: { en: 'Settlement in the land of Canaan and announcement of the birth of Ishaq.', fr: 'Établissement en terre de Canaan et annonce d’Ishaq.', ar: 'الاستقرار في أرض كنعان، وبشارة الملائكة بإسحاق.', es: "Asentamiento en la tierra de Canaán y anuncio del nacimiento de Ishaq." },
        quranRef: 'Hud 11:69-71',
      },
      {
        name: { en: 'Nile Delta (Egypt)', fr: 'Delta du Nil (Égypte)', ar: 'مصر ووادي النيل', es: 'Delta del Nilo (Egipto)' },
        lat: 30.0444,
        lng: 31.2357,
        desc: { en: 'Journey during famine where Sarah and Hajar joined the prophetic household.', fr: 'Voyage durant la famine ; Hajar rejoint le foyer prophétique.', ar: 'الرحيل في زمن القحط، وانضمام هاجر أم إسماعيل إلى بيت إبراهيم.', es: "Viaje en tiempos de hambruna en el que Sara y Hayar se unieron a la casa profética." },
        quranRef: 'Sahih al-Bukhari 3358',
      },
      {
        name: { en: 'Valley of Bakkah (Makkah)', fr: 'Vallée de Bakkah (La Mecque)', ar: 'وادي مكة المكرمة', es: 'El valle de Bakka (La Meca)' },
        lat: 21.4225,
        lng: 39.8262,
        desc: { en: 'Leaving Hajar and Ismail in the uncultivated valley, raising the foundations of the Ka‘bah.', fr: 'Installation de Hajar et Ismaïl, élévation de la Ka‘bah.', ar: 'إسكان هاجر وإسماعيل بوادٍ غير ذي زرع، ورفع قواعد البيت العتيق.', es: 'Dejó a Hayar y a Ismail en el valle sin cultivos y levantó los cimientos de la Ka‘ba.' },
        quranRef: 'Ibrahim 14:37, Al-Baqarah 2:127',
      },
    ],
  },
  {
    id: 'musa_exodus',
    name: { en: 'The Exodus & Wandering of Musa عليه السلام', fr: 'L’Exode de Moussa عليه السلام', ar: 'مسار خروج موسى عليه السلام وبني إسرائيل', es: 'El Éxodo y la travesía de Musa عليه السلام' },
    color: '#38bdf8',
    prophetId: 'musa',
    period: { en: 'c. 13th Century BCE', fr: 'env. XIIIe siècle av. J.-C.', ar: 'حوالي القرن 13 ق.م', es: "h. siglo XIII a. C." },
    desc: {
      en: 'From royal upbringing in Pharaoh’s court to refuge in Midian, receiving divine speech at Mount Sinai, the miraculous parting of the sea, and guidance in the desert.',
      fr: 'De la cour de Pharaon à l’exil à Madyan, la théophanie au mont Sinaï et la traversée de la mer Rouge.',
      ar: 'من قصر فرعون إلى الفرار إلى مدين، ثم تكليم الله له عند الطور، وفلق البحر، وتيه بني إسرائيل.', es: "De su crianza en la corte del Faraón al refugio en Madyan, la palabra divina en el monte Sinaí, la milagrosa apertura del mar y la guía en el desierto." },
    coords: [
      [30.5852, 31.5035], // Goshen / Nile Delta
      [28.4833, 35.0167], // Midian
      [28.5394, 33.9753], // Mount Sinai / Tuwa
      [29.9668, 32.5498], // Red Sea Crossing
      [31.7683, 35.7253], // Mount Nebo / Jordan Valley
    ],
    stops: [
      {
        name: { en: 'Goshen / Nile Delta', fr: 'Goshên / Delta du Nil', ar: 'أرض جاسان (دلتا مصر)', es: 'Gosén / delta del Nilo' },
        lat: 30.5852,
        lng: 31.5035,
        desc: { en: 'Cast as an infant into the Nile, raised in Pharaoh’s court.', fr: 'Recueilli des flots du Nil et élevé au palais de Pharaon.', ar: 'إلقاؤه رضيعًا في اليم داخل التابوت، ونشأته في قصر فرعون.', es: "Arrojado de niño al Nilo y criado en la corte del Faraón." },
        quranRef: 'Al-Qasas 28:7-9',
      },
      {
        name: { en: 'Midian (Al-Bad‘)', fr: 'Madyan (Al-Bad‘)', ar: 'مدين (البدع)', es: 'Madián (al-Bad‘)' },
        lat: 28.4833,
        lng: 35.0167,
        desc: { en: 'Ten years refuge, watering flocks for the daughters of the righteous elder.', fr: 'Dix années de refuge et mariage avec la fille du vieil homme pieux.', ar: 'عشر سنين من الرعي، ومصاهرة الشيخ الصالح.', es: "Diez años de refugio, dando de beber a los rebaños de las hijas del anciano justo." },
        quranRef: 'Al-Qasas 28:22-28',
      },
      {
        name: { en: 'Mount Sinai & Valley of Tuwa', fr: 'Mont Sinaï & Vallée de Touwa', ar: 'طور سيناء والوادي المقدس', es: 'El monte Sinaí y el valle de Tuwa' },
        lat: 28.5394,
        lng: 33.9753,
        desc: { en: 'Direct speech with Allah at the burning bush and reception of the Tablets.', fr: 'Parole divine directe et don des Tables de la Loi.', ar: 'تكليم الله له وتكليفه بالرسالة، ونزول الألواح.', es: "Palabra directa con Allah junto al fuego y recepción de las Tablas." },
        quranRef: 'Taha 20:10-14',
      },
      {
        name: { en: 'Red Sea Crossing', fr: 'Passage de la Mer Rouge', ar: 'موضع فلق البحر', es: 'El cruce del mar Rojo' },
        lat: 29.9668,
        lng: 32.5498,
        desc: { en: 'Parting of the sea with his staff; salvation of the believers and drowning of Pharaoh.', fr: 'Ouverture miraculeuse des eaux et noyade de Pharaon.', ar: 'انفلاق البحر بعصا موسى، وغرق فرعون وجنوده.', es: "La apertura del mar con su vara; salvación de los creyentes y ahogamiento del Faraón." },
        quranRef: 'Ash-Shu‘ara 26:63-66',
      },
      {
        name: { en: 'Mount Nebo & Jordan Valley', fr: 'Mont Nébo & Vallée du Jourdain', ar: 'جبل نيبو وغور الأردن', es: 'El monte Nebo y el valle del Jordán' },
        lat: 31.7683,
        lng: 35.7253,
        desc: { en: 'Overlooking the Holy Land after forty years in the wilderness.', fr: 'Regard sur la Terre Sainte au terme des quarante années d’errance.', ar: 'الإشراف على الأرض المقدسة بعد أربعين سنة من التيه.', es: "Contempló la Tierra Santa tras cuarenta años en el desierto." },
        quranRef: 'Al-Ma’idah 5:21-26',
      },
    ],
  },
  {
    id: 'muhammad_hijrah',
    name: { en: 'The Blessed Hijrah of Muhammad ﷺ', fr: 'La sainte Hégire vers Médine', ar: 'طريق الهجرة النبوية الشريفة', es: 'La Hégira bendita de Muhammad ﷺ' },
    color: '#4ade80',
    prophetId: 'muhammad',
    period: { en: '622 CE / 1 AH', fr: '622 ap. J.-C. / 1 H', ar: '622 م / 1 هـ', es: "622 / 1 H" },
    desc: {
      en: 'The watershed exodus from persecution in Makkah to sovereignty in Madinah: departing secretly, sheltering in Cave Thawr, and traversing the harsh coastal trail.',
      fr: 'Le grand tournant de l’islam : départ clandestin de La Mecque, halte dans la grotte de Thawr et traversée côtière vers Médine.',
      ar: 'الخروج من مكة سرًّا، واللجوء إلى الغار، ثم طريق الساحل إلى قباء، وقيام دولة المدينة.', es: "La gran emigración de la persecución en La Meca a la soberanía en Medina: salida en secreto, refugio en la cueva de Zawr y travesía del duro camino de la costa." },
    coords: [
      [21.4225, 39.8262], // Makkah
      [21.3786, 39.8497], // Cave of Thawr
      [21.9167, 39.3167], // Usfan / Qudayd
      [22.8000, 39.0000], // Coastal Track
      [24.4392, 39.6172], // Quba
      [24.4686, 39.6108], // Al-Masjid an-Nabawi
    ],
    stops: [
      {
        name: { en: 'Makkah', fr: 'La Mecque', ar: 'مكة المكرمة', es: 'La Meca' },
        lat: 21.4225,
        lng: 39.8262,
        desc: { en: 'Secret departure under the cover of night while Ali lay in the Prophet’s bed.', fr: 'Départ secret de nuit pendant qu’Ali occupait son lit.', ar: 'الخروج سرًّا في جنح الظلام، وعلي بن أبي طالب نائم في فراش النبي ﷺ.', es: "Salida secreta al amparo de la noche mientras ‘Ali dormía en la cama del Profeta." },
        quranRef: 'Al-Anfal 8:30',
      },
      {
        name: { en: 'Cave of Thawr', fr: 'Grotte de Thawr', ar: 'غار ثور', es: 'La cueva de Zawr' },
        lat: 21.3786,
        lng: 39.8497,
        desc: { en: 'Three nights of refuge with Abu Bakr while the searchers of Quraysh stood outside.', fr: 'Trois nuits à l’abri avec Abou Bakr, tandis que Quraysh les cherchait dehors.', ar: 'المقام ثلاث ليالٍ مع أبي بكر الصديق ﴿لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا﴾.', es: 'Tres noches de refugio con Abu Bakr mientras los buscadores de Quraysh estaban fuera.' },
        quranRef: 'At-Tawbah 9:40',
      },
      {
        name: { en: 'Tent of Umm Ma‘bad (Qudayd)', fr: 'Tente d’Oumm Ma‘bad', ar: 'خيمة أم معبد (قديد)', es: 'La tienda de Umm Ma‘bad (Qudayd)' },
        lat: 21.9167,
        lng: 39.3167,
        desc: { en: 'Miracle of the dry ewe overflowing with milk for the travelers.', fr: 'Miracle de la brebis tarie qui donna du lait en abondance.', ar: 'معجزة الشاة الهزيلة التي درّت اللبن فسقت الركب المهاجر.', es: "El milagro de la oveja seca que se llenó de leche para los viajeros." },
        quranRef: 'Zad al-Ma‘ad',
      },
      {
        name: { en: 'Coastal Track (Rabigh)', fr: 'Piste côtière de Rabigh', ar: 'طريق الساحل (رابغ)', es: 'Ruta costera (Rabigh)' },
        lat: 22.8000,
        lng: 39.0000,
        desc: { en: 'Navigating untracked desert paths guided by expert tracker Abdullah ibn Urayqit.', fr: 'Navigation dans les sables côtiers guidée par Ibn Ourayqit.', ar: 'سلوك طرق وعرة غير مطروقة بدلالة عبد الله بن أريقط.', es: "Recorrido por sendas desérticas sin marcar, guiados por el experto rastreador ‘Abdullah ibn Urayqit." },
        quranRef: 'Sirat Ibn Hisham',
      },
      {
        name: { en: 'Quba Oasis', fr: 'Oasis de Quba', ar: 'واحة قباء', es: 'El oasis de Quba' },
        lat: 24.4392,
        lng: 39.6172,
        desc: { en: 'A joyful welcome by the Muslims of Madinah, and the first mosque in Islam is built.', fr: 'Accueil joyeux des musulmans de Médine et construction de la première mosquée de l’islam.', ar: 'نزل النبي ﷺ بقباء فاستقبله المسلمون فرحين، وأُسس أول مسجد على التقوى.', es: 'Alegre acogida de los musulmanes de Medina y construcción de la primera mezquita del islam.' },
        quranRef: 'At-Tawbah 9:108',
      },
      {
        name: { en: 'Al-Masjid an-Nabawi (Madinah)', fr: 'Médine l’Illuminée', ar: 'المسجد النبوي (طيبة)', es: 'Al-Masyid an-Nabawi (Medina)' },
        lat: 24.4686,
        lng: 39.6108,
        desc: { en: 'The camel Qaswa stops, the Prophet’s Mosque is built, and the Emigrants and the Ansar are joined as brothers.', fr: 'La chamelle Qaswa s’arrête, la Mosquée du Prophète est bâtie, et Émigrés et Ansar deviennent frères.', ar: 'بروك ناقته القصواء، وبناء المسجد النبوي، والمؤاخاة بين المهاجرين والأنصار.', es: 'La camella Qaswa se detiene, se construye la Mezquita del Profeta, y Emigrados y Ansar quedan hermanados.' },
        quranRef: 'Al-Hashr 59:9',
      },
    ],
  },
  {
    id: 'isra_miraj',
    name: { en: 'Al-Isra: The Miraculous Night Journey', fr: 'Al-Isra : Le Voyage nocturne', ar: 'الإسراء: الرحلة الليلية المباركة', es: 'Al-Isra: el Viaje Nocturno' },
    color: '#c084fc',
    prophetId: 'muhammad',
    period: { en: 'c. 621 CE (Pre-Hijrah)', fr: 'env. 621 ap. J.-C.', ar: 'حوالي 621 م / قبل الهجرة', es: "h. 621 (antes de la Hégira)" },
    desc: {
      en: 'The miraculous terrestrial night passage from the Sacred Mosque in Makkah to Al-Aqsa in Jerusalem aboard Al-Buraq, stopping to pray at prophetic milestones.',
      fr: 'Le voyage nocturne miraculeux de La Mecque à Jérusalem sur Al-Bouraq avec prière aux étapes prophétiques.',
      ar: 'الرحلة المعجزة ليلًا من المسجد الحرام إلى المسجد الأقصى على البراق، وصلاة النبي ﷺ في مواضع من آثار الأنبياء.', es: "El milagroso viaje nocturno por la tierra desde la Mezquita Sagrada de La Meca hasta al-Aqsa en Jerusalén a lomos de al-Buraq, con paradas para rezar en lugares de los profetas." },
    coords: [
      [21.4225, 39.8262], // Makkah
      [24.4686, 39.6108], // Yathrib / Madinah
      [28.5394, 33.9753], // Mount Sinai
      [31.7049, 35.2078], // Bethlehem
      [31.7761, 35.2358], // Al-Aqsa / Jerusalem
    ],
    stops: [
      {
        name: { en: 'Al-Masjid al-Haram (Makkah)', fr: 'Al-Masjid al-Haram (La Mecque)', ar: 'المسجد الحرام (مكة)', es: 'Al-Masyid al-Haram (La Meca)' },
        lat: 21.4225,
        lng: 39.8262,
        desc: { en: 'Starting point of the nocturnal journey from the Hijr Ismail aboard Al-Buraq.', fr: 'Point de départ sur Al-Bouraq depuis le Hijr d’Ismaïl.', ar: 'انطلاق الرحلة من الحِجر عند الكعبة المشرفة بصحبة جبريل على البراق.', es: "Punto de partida del viaje nocturno desde el Hiyr de Ismail a lomos de al-Buraq." },
        quranRef: 'Al-Isra 17:1',
      },
      {
        name: { en: 'Taybah (Madinah)', fr: 'Taybah (Médine)', ar: 'طيبة (المدينة المنورة)', es: 'Tayba (Medina)' },
        lat: 24.4686,
        lng: 39.6108,
        desc: { en: 'First prayer station at the future land of migration.', fr: 'Première halte de prière sur la terre de la future émigration.', ar: 'النزول والصلاة بأمر جبريل في طيبة، أرض النخيل وموضع الهجرة.', es: "Primera parada para rezar en la futura tierra de la emigración." },
        quranRef: 'Sunan an-Nasa’i 450',
      },
      {
        name: { en: 'Mount Sinai (Tur Sina)', fr: 'Mont Sinaï (Tour Sina)', ar: 'طور سيناء', es: 'El monte Sinaí (Tur Sina)' },
        lat: 28.5394,
        lng: 33.9753,
        desc: { en: 'Halting to pray where Allah spoke directly to Prophet Musa.', fr: 'Prière à l’endroit où Allah s’adressa à Moussa.', ar: 'الصلاة عند الجبل الذي كلّم الله عنده موسى تكليمًا.', es: "Parada para rezar donde Allah habló directamente al profeta Musa." },
        quranRef: 'Sunan an-Nasa’i 450',
      },
      {
        name: { en: 'Bayt Lahm (Bethlehem)', fr: 'Bayt Lahm (Bethléem)', ar: 'بيت لحم', es: 'Bayt Lahm (Belén)' },
        lat: 31.7049,
        lng: 35.2078,
        desc: { en: 'Halting to pray where Isa ibn Maryam was born under the palm tree.', fr: 'Prière au lieu de naissance béni d’‘Issa.', ar: 'الصلاة في موضع ولادة المسيح عيسى بن مريم عليه السلام.', es: "Parada para rezar donde nació ‘Isa hijo de Maryam, bajo la palmera." },
        quranRef: 'Sunan an-Nasa’i 450',
      },
      {
        name: { en: 'Al-Masjid al-Aqsa (Jerusalem)', fr: 'Al-Masjid al-Aqsa (Jérusalem)', ar: 'المسجد الأقصى المبارك', es: 'Al-Masyid al-Aqsa (Jerusalén)' },
        lat: 31.7761,
        lng: 35.2358,
        desc: { en: 'Leading all Prophets in congregation in prayer, followed by the ascension (Al-Mi‘raj).', fr: 'Prière collective guidée devant tous les prophètes, suivie du Mi‘raj.', ar: 'إمامة الأنبياء والمرسلين جميعًا في الصلاة ثم العروج إلى السماوات السبع.', es: "Dirigió en oración a todos los profetas, y después vino la ascensión (al-Mi‘ray)." },
        quranRef: 'Al-Isra 17:1',
      },
    ],
  },
  {
    id: 'yusuf_journey',
    name: { en: 'The Odyssey of Yusuf عليه السلام', fr: 'L’Épopée de Yusuf عليه السلام', ar: 'مسار رحلة يوسف الصديق عليه السلام', es: 'El viaje de Yusuf عليه السلام' },
    color: '#fbbf24',
    prophetId: 'yusuf',
    period: { en: 'c. 17th Century BCE', fr: 'env. XVIIe siècle av. J.-C.', ar: 'حوالي القرن 17 ق.م', es: "h. siglo XVII a. C." },
    desc: {
      en: 'From pastoral boyhood in Canaan to the dark cistern of Dothan, crossing the Sinai desert into Egyptian slavery, rising to minister of the storehouses.',
      fr: 'De l’enfance en Canaan au puits de Dothan, à l’esclavage en Égypte puis au trône de ministre des trésors.',
      ar: 'من بادية كنعان إلى ظلمة الجب، ثم مع القافلة عبر سيناء إلى مصر، ومن السجن إلى ولاية خزائنها، ثم لقاء الأبوين.', es: "De una infancia pastoril en Canaán a la oscura cisterna de Dotán, la travesía del desierto del Sinaí hacia la esclavitud en Egipto y el ascenso a ministro de los almacenes." },
    coords: [
      [31.5247, 35.1107], // Hebron / Canaan
      [32.9667, 35.5333], // Well of Dothan (Jubb Yusuf)
      [31.2589, 34.7997], // Beersheba / Negev
      [31.0500, 33.8000], // Northern Sinai Desert Track
      [29.8499, 31.2544], // Memphis / Egypt
    ],
    stops: [
      {
        name: { en: 'Canaan (Hebron)', fr: 'Canaan (Hébron)', ar: 'أرض كنعان (الخليل)', es: 'Canaán (Hebrón)' },
        lat: 31.5247,
        lng: 35.1107,
        desc: { en: 'Childhood home of Yusuf and his eleven brothers, and his vision of the eleven stars.', fr: 'Foyer d’enfance et vision prophétique des onze étoiles.', ar: 'موطن صباه، وفيه رأى أحد عشر كوكبًا والشمس والقمر له ساجدين.', es: "Hogar de infancia de Yusuf y sus once hermanos, y de su visión de las once estrellas." },
        quranRef: 'Yusuf 12:4',
      },
      {
        name: { en: 'Well of Dothan (Jubb Yusuf)', fr: 'Puits de Dothan (Joub Yusuf)', ar: 'جُبّ يوسف (دوثان)', es: 'El pozo de Dotán (Yubb Yusuf)' },
        lat: 32.9667,
        lng: 35.5333,
        desc: { en: 'Cast down the dark cistern by envious brothers and sold for a few dirhams.', fr: 'Jeté au fond du puits par ses frères jaloux, puis vendu pour quelques dirhams.', ar: 'إلقاؤه في الجب حسدًا، ثم بيعه بثمن بخس دراهم معدودة.', es: 'Arrojado a la oscura cisterna por sus hermanos envidiosos y vendido por unos pocos dírhams.' },
        quranRef: 'Yusuf 12:15-20',
      },
      {
        name: { en: 'Beersheba (Negev Caravan Highway)', fr: 'Beer-Sheva (Piste du Néguev)', ar: 'بئر السبع (طريق القوافل)', es: 'Beerseba (ruta de caravanas del Néguev)' },
        lat: 31.2589,
        lng: 34.7997,
        desc: { en: 'Caravan junction crossing southward towards the borders of Egypt.', fr: 'Croisée caravanière menant vers le sud et la frontière égyptienne.', ar: 'محطة للقوافل في طريقها إلى سيناء ومصر.', es: "Cruce de caravanas hacia el sur, en dirección a las fronteras de Egipto." },
        quranRef: 'Yusuf 12:19',
      },
      {
        name: { en: 'Northern Sinai Desert Track', fr: 'Piste du Nord-Sinaï', ar: 'درب شمال سيناء', es: 'Ruta del desierto del norte del Sinaí' },
        lat: 31.0500,
        lng: 33.8000,
        desc: { en: 'The hard trade road across the sands between the Levant and Egypt.', fr: 'La route aride du commerce reliant le Levant aux portes du Nil.', ar: 'طريق التجارة القديم عبر رمال سيناء بين الشام ومصر.', es: "La dura ruta comercial por las arenas entre el Levante y Egipto." },
        quranRef: 'Yusuf 12:21',
      },
      {
        name: { en: 'Memphis & Egyptian Royal Court', fr: 'Memphis et Palais Royal', ar: 'منف وقصر العزيز بمصر', es: 'Menfis y la corte real de Egipto' },
        lat: 29.8499,
        lng: 31.2544,
        desc: { en: 'From the mansion of Al-Aziz and prison to stewardship of all Egyptian granaries.', fr: 'De la demeure d’Al-Aziz et la prison jusqu’à l’intendance des greniers.', ar: 'من بيت العزيز والسجن إلى ولاية خزائن مصر، ثم اجتماع شمل أهله.', es: "De la casa del ‘Aziz y la prisión a la administración de todos los graneros de Egipto." },
        quranRef: 'Yusuf 12:54-56, 12:100',
      },
    ],
  },
  {
    id: 'yunus_mission',
    name: { en: 'Mission, Ordeal & Return of Yunus عليه السلام', fr: 'Mission, épreuve et retour de Younous عليه السلام', ar: 'يونس عليه السلام: دعوته ومحنته وعودته', es: 'Misión, prueba y regreso de Yunus عليه السلام' },
    color: '#2dd4bf',
    prophetId: 'yunus',
    period: { en: 'c. 8th Century BCE', fr: 'env. VIIIe siècle av. J.-C.', ar: 'حوالي القرن 8 ق.م', es: "h. siglo VIII a. C." },
    desc: {
      en: 'Sent to the mighty Assyrian capital Nineveh, departing in distress across the desert to Jaffa port, swallowed by the great fish at sea, and returned to a saved nation.',
      fr: 'Envoyé à Ninive, embarqué à Jaffa, avalé par le grand poisson, puis ramené vers un peuple sauvé.',
      ar: 'من نينوى إلى ميناء يافا، ثم التقام الحوت له في لجج البحر، ثم نجاته وشجرة اليقطين، ثم عودته إلى قومه وقد آمنوا.', es: "Enviado a Nínive, la poderosa capital asiria; partió angustiado por el desierto hasta el puerto de Jaffa, fue tragado por el gran pez en el mar y volvió a un pueblo salvado." },
    coords: [
      [36.3587, 43.1528], // Nineveh
      [34.8021, 38.9968], // Syrian Desert Route
      [32.0536, 34.7567], // Jaffa Sea Port
      [32.5000, 33.5000], // Mediterranean Sea
      [32.1000, 34.8000], // Shore of Deliverance
      [36.3587, 43.1528], // Return to Nineveh
    ],
    stops: [
      {
        name: { en: 'Nineveh (Mosul)', fr: 'Ninive (Mossoul)', ar: 'نينوى (الموصل)', es: 'Nínive (Mosul)' },
        lat: 36.3587,
        lng: 43.1528,
        desc: { en: 'Calling 100,000+ souls to monotheism before leaving in grievance.', fr: 'Prédication auprès de plus de 100 000 habitants.', ar: 'دعوة قومه، وكانوا مائة ألف أو يزيدون، ثم خروجه مغاضبًا.', es: "Llamó a más de cien mil almas al monoteísmo antes de marcharse enojado." },
        quranRef: 'Al-Anbiya 21:87, Yunus 10:98',
      },
      {
        name: { en: 'Syrian Desert Trail (Tadmur)', fr: 'Piste du Désert de Syrie', ar: 'بادية الشام (طريق تدمر)', es: 'Ruta del desierto sirio (Tadmur)' },
        lat: 34.8021,
        lng: 38.9968,
        desc: { en: 'Journeying westward towards Mediterranean maritime ports.', fr: 'Traversée vers les ports marchands de la Méditerranée.', ar: 'المسير غربًا نحو موانئ الساحل الشامي.', es: "Viaje hacia el oeste, a los puertos del Mediterráneo." },
        quranRef: 'As-Saffat 37:139-140',
      },
      {
        name: { en: 'Jaffa Port (Levant Coast)', fr: 'Port de Jaffa', ar: 'ميناء يافا القديم', es: 'Puerto de Jaffa (costa del Levante)' },
        lat: 32.0536,
        lng: 34.7567,
        desc: { en: 'Boarding the laden ship on a stormy sea.', fr: 'Embarquement sur le navire chargé, par une mer agitée.', ar: 'ركوب السفينة المشحونة في البحر الهائج ﴿إِذْ أَبَقَ إِلَى الْفُلْكِ الْمَشْحُونِ﴾.', es: 'Embarcó en la nave cargada, con el mar agitado.' },
        quranRef: 'As-Saffat 37:140',
      },
      {
        name: { en: 'Deep Mediterranean Waters', fr: 'Les profondeurs de la Méditerranée', ar: 'لجج البحر الأبيض المتوسط', es: 'Aguas profundas del Mediterráneo' },
        lat: 32.5000,
        lng: 33.5000,
        desc: { en: 'Lots were drawn and the great fish swallowed him. In the darkness he called out: "La ilaha illa Anta subhanaka".', fr: 'Le sort le désigna et le grand poisson l’avala. Dans les ténèbres, il appela son Seigneur : « La ilaha illa Anta subhanaka ».', ar: 'وقعت عليه القرعة فالتقمه الحوت وهو مليم، فنادى في الظلمات: ﴿لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ﴾.', es: 'Echaron suertes y lo tragó el gran pez. En las tinieblas llamó a su Señor: «La ilaha illa Anta subhanaka».' },
        quranRef: 'Al-Anbiya 21:87, As-Saffat 37:141-144',
      },
      {
        name: { en: 'Shore of Deliverance', fr: 'Rivage de la Délivrance', ar: 'ساحل النجاة واليقطين', es: 'La orilla de la salvación' },
        lat: 32.1000,
        lng: 34.8000,
        desc: { en: 'Cast onto the open strand; sheltered by the miraculously growing gourd tree.', fr: 'Rejeté sur la rive et protégé par le plant de courge.', ar: 'نُبذ بالعراء وهو سقيم، فأنبت الله عليه شجرة من يقطين.', es: "Arrojado a la orilla desnuda; le dio sombra una calabacera que creció milagrosamente." },
        quranRef: 'As-Saffat 37:145-146',
      },
      {
        name: { en: 'Return to Nineveh', fr: 'Retour à Ninive', ar: 'الرجوع إلى نينوى', es: 'Regreso a Nínive' },
        lat: 36.3587,
        lng: 43.1528,
        desc: { en: 'Returning to find all one hundred thousand had repented and were granted mercy.', fr: 'Retour auprès de son peuple, devenu croyant tout entier.', ar: 'عاد إلى قومه فوجدهم قد آمنوا، فمتّعهم الله إلى حين.', es: "Volvió y encontró que los cien mil se habían arrepentido y habían recibido misericordia." },
        quranRef: 'Yunus 10:98, As-Saffat 37:147-148',
      },
    ],
  },
  {
    id: 'nuh_deluge',
    name: { en: 'The Great Deluge & Ark of Nuh عليه السلام', fr: 'Le Déluge et l’Arche de Nuh عليه السلام', ar: 'طوفان نوح ومسار الفلك إلى الجودي', es: 'El gran diluvio y el arca de Nuh عليه السلام' },
    color: '#818cf8',
    prophetId: 'nuh',
    period: { en: 'Primordial Era', fr: 'Ère primordiale', ar: 'العصر الأول', es: "Era primordial" },
    desc: {
      en: 'Building the Ark upon the Mesopotamian plain, the gushing of subterranean springs and heavens bursting with rain, sailing over mountainous waves to rest on Mount Judy.',
      fr: 'L’Arche construite en Mésopotamie, le déluge, des vagues hautes comme des montagnes, puis l’arrêt sur le mont Djoudi.',
      ar: 'صنع الفلك في أرض الرافدين، ثم فار التنور، وجرت السفينة في موج كالجبال حتى استوت على الجودي.', es: "La construcción del Arca en la llanura mesopotámica, el brotar de las fuentes de la tierra y la lluvia del cielo, la navegación sobre olas como montañas y la llegada al monte Yudi." },
    coords: [
      [32.0300, 44.4000], // Plains of Kufa / Mesopotamia
      [31.0000, 47.4000], // Alluvial Flood Confluence
      [34.5000, 44.0000], // Central Mesopotamian Sea
      [36.5000, 42.8000], // Northern Mountain Gorges
      [37.3800, 42.4500], // Mount Judy
    ],
    stops: [
      {
        name: { en: 'Plains of Mesopotamia (Kufa)', fr: 'Plaines de Mésopotamie (Koufa)', ar: 'أرض الكوفة وسهل السواد', es: 'Llanuras de Mesopotamia (Kufa)' },
        lat: 32.0300,
        lng: 44.4000,
        desc: { en: 'Centuries of preaching and construction of the immense timber Ark by divine guidance.', fr: 'Siècles de prédication et construction de l’Arche colossale.', ar: 'صنع الفلك بأعين الله ووحيه، والصبر على سخرية الملأ من قومه.', es: "Siglos de predicación y la construcción de la inmensa Arca de madera bajo la guía divina." },
        quranRef: 'Hud 11:37-38',
      },
      {
        name: { en: 'Eruption of the Oven (Tannur)', fr: 'Le Tannour jaillit', ar: 'فوران التنور وتفجّر الأرض عيونًا', es: 'El horno que brotó (at-Tannur)' },
        lat: 31.0000,
        lng: 47.4000,
        desc: { en: 'The opening of heaven’s gates with pouring rain and bursting of earth’s springs.', fr: 'Ouverture des vannes célestes et jaillissement des sources terrestres.', ar: '﴿حَتَّىٰ إِذَا جَاءَ أَمْرُنَا وَفَارَ التَّنُّورُ قُلْنَا احْمِلْ فِيهَا مِن كُلٍّ زَوْجَيْنِ اثْنَيْنِ﴾.', es: "Las puertas del cielo se abrieron con lluvia torrencial y brotaron las fuentes de la tierra." },
        quranRef: 'Hud 11:40, Al-Qamar 54:11-12',
      },
      {
        name: { en: 'Waves Like Mountains', fr: 'Flots comme des montagnes', ar: 'موج كالجبال', es: 'Olas como montañas' },
        lat: 34.5000,
        lng: 44.0000,
        desc: { en: 'The vessel sailing on boundless waters; plea of Nuh to his drowning son Yam.', fr: 'L’Arche parmi des vagues géantes, et l’appel de Nuh à son fils qui se noyait.', ar: 'جريان السفينة في موج كالجبال، ونداء نوح لابنه: ﴿يَا بُنَيَّ ارْكَب مَّعَنَا وَلَا تَكُن مَّعَ الْكَافِرِينَ﴾.', es: "La nave sobre aguas sin fin; la súplica de Nuh a su hijo Yam que se ahogaba." },
        quranRef: 'Hud 11:42-43',
      },
      {
        name: { en: 'Upper Tigris Mountain Gorges', fr: 'Gorges du Haut-Tigre', ar: 'مضائق جبال أعالي دجلة', es: 'Gargantas del alto Tigris' },
        lat: 36.5000,
        lng: 42.8000,
        desc: { en: 'Waters commanded to recede: "O Earth swallow your water, and O Sky withhold!".', fr: 'Ordre divin intimé aux cieux et à la terre d’apaiser les flots.', ar: 'الأمر الإلهي: ﴿وَقِيلَ يَا أَرْضُ ابْلَعِي مَاءَكِ وَيَا سَمَاءُ أَقْلِعِي وَغِيضَ الْمَاءُ﴾.', es: "Se ordenó a las aguas retirarse: «¡Oh tierra, traga tu agua! ¡Oh cielo, detente!»." },
        quranRef: 'Hud 11:44',
      },
      {
        name: { en: 'Mount Judy (Cizre / Şırnak)', fr: 'Mont Djoudi', ar: 'جبل الجودي', es: 'El monte Yudi (Cizre / Şırnak)' },
        lat: 37.3800,
        lng: 42.4500,
        desc: { en: 'Resting in peace upon Mount Judy; descent with blessings upon the believing survivors.', fr: 'L’Arche s’arrête en paix au sommet du mont Djoudi.', ar: '﴿وَاسْتَوَتْ عَلَى الْجُودِيِّ وَقِيلَ بُعْدًا لِّلْقَوْمِ الظَّالِمِينَ﴾، ثم هبط نوح ومن معه بسلام وبركات.', es: "Reposo en paz sobre el monte Yudi; descenso con bendiciones para los creyentes supervivientes." },
        quranRef: 'Hud 11:44, 11:48',
      },
    ],
  },
  {
    id: 'islam_expansion_prophetic',
    name: {
      en: 'The Prophetic Dawn & Unification of Arabia',
      fr: 'L’Aube Prophétique et l’Unification de l’Arabie',
      ar: 'فجر النبوة وتوحيد شبه الجزيرة العربية', es: "El amanecer profético y la unificación de Arabia" },
    color: '#10b981',
    prophetId: 'muhammad',
    period: { en: '1–11 AH (622–632 CE)', fr: '1–11 H (622–632)', ar: '1–11 هـ (622–632 م)', es: "1–11 H (622–632)" },
    desc: {
      en: 'Islam began in Makkah and grew from Madinah. In little more than twenty years it joined Arabia in the worship of one God, from the Red Sea to Oman and Yemen.',
      fr: 'L’islam commença à La Mecque et grandit depuis Médine. En un peu plus de vingt ans, il réunit l’Arabie dans l’adoration d’un seul Dieu, de la mer Rouge à Oman et au Yémen.',
      ar: 'بدأ الإسلام في مكة وانتشر من المدينة، وجمع جزيرة العرب على التوحيد في نيّف وعشرين سنة، من البحر الأحمر إلى عُمان واليمن.', es: 'El islam empezó en La Meca y creció desde Medina. En poco más de veinte años unió Arabia en la adoración de un solo Dios, del mar Rojo a Omán y Yemen.' },
    coords: [
      [21.4225, 39.8262], // Makkah
      [24.4686, 39.6108], // Madinah
      [23.7833, 38.7833], // Badr
      [25.6989, 39.2972], // Khaybar
      [31.0833, 35.7000], // Mu'tah
      [28.3835, 36.5662], // Tabuk
      [17.4933, 44.1277], // Najran
      [15.3694, 44.1910], // Sana'a
      [24.3639, 56.7469], // Sohar
    ],
    stops: [
      {
        name: { en: 'Madinah al-Munawwarah', fr: 'Médine l’Illuminée', ar: 'المدينة المنورة (دار الهجرة)', es: 'Medina al-Munawwara' },
        lat: 24.4686,
        lng: 39.6108,
        desc: { en: 'The city that took in the Prophet ﷺ, where the Constitution of Madinah was written and the Emigrants and the Ansar were joined as brothers.', fr: 'La ville qui accueillit le Prophète ﷺ, où fut écrite la Constitution de Médine et où Émigrés et Ansar devinrent frères.', ar: 'دار هجرة النبي ﷺ، وفيها كُتبت وثيقة المدينة، وآخى بين المهاجرين والأنصار.', es: 'La ciudad que acogió al Profeta ﷺ, donde se escribió la Constitución de Medina y Emigrados y Ansar quedaron hermanados.' },
        quranRef: 'At-Tawbah 9:100',
      },
      {
        name: { en: 'Badr al-Kubra (Day of Criterion)', fr: 'Badr (Jour du Discernement)', ar: 'بدر الكبرى (يوم الفرقان)', es: 'Badr al-Kubra (el Día del Discernimiento)' },
        lat: 23.7833,
        lng: 38.7833,
        desc: { en: 'The momentous turning point in 2 AH where truth prevailed over idolatry with divine assistance.', fr: 'Le tournant décisif de l’an 2 de l’Hégire où la vérité triompha avec le secours divin.', ar: 'المعركة الفاصلة في 17 رمضان سنة 2 هـ: ﴿وَلَقَدْ نَصَرَكُمُ اللَّهُ بِبَدْرٍ وَأَنتُمْ أَذِلَّةٌ﴾.', es: "El gran punto de inflexión del año 2 H, cuando la verdad venció a la idolatría con ayuda divina." },
        quranRef: 'Ali Imran 3:123',
      },
      {
        name: { en: 'Conquest of Makkah (Fath Makkah)', fr: 'Conquête de La Mecque (Fath Makka)', ar: 'فتح مكة (8 هـ)', es: 'La conquista de La Meca (Fath Makka)' },
        lat: 21.4225,
        lng: 39.8262,
        desc: { en: 'The entry of 8 AH, almost without fighting: the Ka‘bah is cleared of its 360 idols and the people of Makkah are pardoned.', fr: 'L’entrée de l’an 8 H, presque sans combat : la Ka‘bah est débarrassée de ses 360 idoles et les Mecquois sont pardonnés.', ar: 'دخل النبي ﷺ مكة سنة 8 هـ بلا قتال يُذكر، وأزال الأصنام من حول الكعبة، وكانت ثلاثمائة وستين نصبًا، وعفا عن أهلها.', es: 'La entrada del año 8 H, casi sin combate: la Ka‘ba queda libre de sus 360 ídolos y los mecanos son perdonados.' },
        quranRef: 'Al-Fath 48:1',
      },
      {
        name: { en: 'Expedition of Tabuk', fr: 'Expédition de Tabouk', ar: 'غزوة تبوك (جيش العسرة)', es: 'La expedición de Tabuk' },
        lat: 28.3835,
        lng: 36.5662,
        desc: { en: 'The march of 9 AH to the Byzantine frontier in the north, in a time of hardship and great heat.', fr: 'La marche de l’an 9 H vers la frontière byzantine au nord, dans une période de gêne et de grande chaleur.', ar: 'مسير النبي ﷺ سنة 9 هـ إلى حدود الروم في الشمال، في زمن عسرة وحرّ شديد.', es: 'La marcha del año 9 H hacia la frontera bizantina del norte, en tiempo de escasez y gran calor.' },
        quranRef: 'At-Tawbah 9:117',
      },
      {
        name: { en: 'Sana‘a & Peaceful Entry of Yemen', fr: 'Sanaa et adhésion du Yémen', ar: 'صنعاء ودخول أهل اليمن في الإسلام', es: 'Saná y la entrada pacífica del Yemen' },
        lat: 15.3694,
        lng: 44.1910,
        desc: { en: 'Tribes of Yemen accepted Islam in peace through the envoys Ali ibn Abi Talib and Mu‘adh ibn Jabal.', fr: 'Des tribus du Yémen entrèrent dans l’islam en paix, par les envoyés Ali ibn Abi Talib et Mu‘adh ibn Jabal.', ar: 'أسلمت قبائل من اليمن طوعًا على يد علي بن أبي طالب ومعاذ بن جبل: ﴿وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا﴾.', es: 'Tribus del Yemen abrazaron el islam en paz con los enviados ‘Ali ibn Abi Talib y Mu‘adh ibn Yabal.' },
        quranRef: 'An-Nasr 110:2',
      },
    ],
  },
  {
    id: 'islam_expansion_rashidun',
    name: {
      en: 'The Rashidun Caliphate: Levant, Mesopotamia, Persia & Egypt',
      fr: 'Le califat des Bien Guidés : Levant, Mésopotamie, Perse et Égypte',
      ar: 'الفتوحات الراشدية: الشام والعراق وفارس ومصر', es: "El califato de los Bien Guiados: Levante, Mesopotamia, Persia y Egipto" },
    color: '#38bdf8',
    prophetId: 'muhammad',
    period: { en: '11–41 AH (632–661 CE)', fr: '11–41 H (632–661)', ar: '11–41 هـ (632–661 م)', es: "11–41 H (632–661)" },
    desc: {
      en: 'Under Abu Bakr, Umar, Uthman, and Ali (may Allah be pleased with them), the Muslim armies defeated the Sasanian empire and took Syria, Jerusalem and Egypt from Byzantium. Most people there kept their religion for generations.',
      fr: 'Sous les quatre premiers califes, les armées musulmanes vainquirent l’empire sassanide et prirent à Byzance la Syrie, Jérusalem et l’Égypte. La plupart des habitants y gardèrent leur religion pendant des générations.',
      ar: 'في خلافة أبي بكر وعمر وعثمان وعلي رضي الله عنهم، هزمت جيوش المسلمين الدولة الساسانية وأخذت الشام وبيت المقدس ومصر من البيزنطيين. وبقي أكثر أهلها على أديانهم أجيالًا.', es: "Con Abu Bakr, ‘Umar, ‘Uzman y ‘Ali (Allah esté complacido con ellos), los ejércitos musulmanes vencieron al imperio sasánida y tomaron a Bizancio Siria, Jerusalén y Egipto. La mayoría de sus habitantes conservó su religión durante generaciones." },
    coords: [
      [24.4686, 39.6108], // Madinah
      [32.7483, 35.8690], // Yarmouk
      [33.5138, 36.2765], // Damascus
      [31.7767, 35.2345], // Jerusalem
      [31.9833, 44.5333], // Al-Qadisiyyah
      [33.0936, 44.5808], // Ctesiphon
      [34.1886, 48.3769], // Nahavand
      [30.0101, 31.2331], // Fustat
      [31.2001, 29.9187], // Alexandria
      [32.8872, 13.1913], // Tripoli
    ],
    stops: [
      {
        name: { en: 'Battle of the Yarmouk Valley (15 AH)', fr: 'Bataille du Yarmouk (15 H)', ar: 'معركة اليرموك (15 هـ)', es: 'Batalla del valle del Yarmuk (15 H)' },
        lat: 32.7483,
        lng: 35.8690,
        desc: { en: 'Khalid ibn al-Walid and Abu Ubaydah defeated the Byzantine army, and Syria came under Muslim rule.', fr: 'Khalid ibn al-Walid bat l’armée byzantine, et la Syrie passe sous pouvoir musulman.', ar: 'هزم خالد بن الوليد وأبو عبيدة الجيش البيزنطي، ودخلت الشام تحت الحكم الإسلامي.', es: "Jalid ibn al-Walid y Abu ‘Ubayda vencieron al ejército bizantino, y Siria pasó a gobierno musulmán." },
        quranRef: 'Tarikh at-Tabari',
      },
      {
        name: { en: 'Conquest of Jerusalem & the Covenant of Umar (16 AH)', fr: 'Conquête de Jérusalem et pacte de ‘Umar (16 H)', ar: 'فتح بيت المقدس والعهدة العمرية (16 هـ)', es: 'Conquista de Jerusalén y pacto de ‘Umar (16 H)' },
        lat: 31.7767,
        lng: 35.2345,
        desc: { en: 'Caliph Umar came to the city in person. Al-Tabari gives the text of his covenant, which protects its people’s lives, property and churches.', fr: 'Le calife ‘Umar vint en personne. Al-Tabari donne le texte de son pacte, qui protège les personnes, les biens et les églises des habitants.', ar: 'قدم أمير المؤمنين عمر بن الخطاب إلى المدينة بنفسه، وأورد الطبري نص عهده لأهلها، وفيه الأمان لأنفسهم وأموالهم وكنائسهم.', es: 'El califa ‘Umar acudió en persona. Al-Tabari recoge el texto de su pacto, que protege las vidas, los bienes y las iglesias de sus habitantes.' },
        quranRef: 'Al-Bidayah wan-Nihayah',
      },
      {
        name: { en: 'Battle of al-Qadisiyyah & Al-Mada’in (15–16 AH)', fr: 'Bataille d’al-Qadisiyya et prise de Ctésiphon (15–16 H)', ar: 'القادسية وفتح المدائن (15–16 هـ)', es: 'Batalla de al-Qadisiyya y al-Mada’in (15–16 H)' },
        lat: 31.9833,
        lng: 44.5333,
        desc: { en: 'Sa‘d ibn Abi Waqqas defeated the Persian army, took Iraq and entered the White Palace of Ctesiphon.', fr: 'Sa‘d ibn Abi Waqqas défait l’armée sassanide, prend l’Irak et entre dans le Palais blanc de Ctésiphon.', ar: 'هزم سعد بن أبي وقاص جيش رستم، وفتح العراق، ودخل القصر الأبيض في المدائن.', es: "Sa‘d ibn Abi Waqqas venció al ejército persa, tomó Irak y entró en el Palacio Blanco de Ctesifonte." },
        quranRef: 'Sahih Muslim 2918',
      },
      {
        name: { en: 'Nahavand: The Victory of Victories (21 AH)', fr: 'Nahavand : Victoire des Victoires', ar: 'معركة نهاوند (فتح الفتوح 21 هـ)', es: 'Nahavand: la victoria de las victorias (21 H)' },
        lat: 34.1886,
        lng: 48.3769,
        desc: { en: 'The decisive battle in the Zagros mountains. Sasanian resistance broke, and Persia came under Muslim rule.', fr: 'La bataille décisive dans les monts Zagros. La résistance sassanide se brisa et la Perse passa sous pouvoir musulman.', ar: 'المعركة الفاصلة في جبال زاغروس، وبعدها انهارت مقاومة الدولة الساسانية وصارت فارس تحت الحكم الإسلامي.', es: 'La batalla decisiva en los montes Zagros. La resistencia sasánida se quebró y Persia pasó a gobierno musulmán.' },
        quranRef: 'Siyar A‘lam an-Nubala',
      },
      {
        name: { en: 'Conquest of Egypt & foundation of Fustat (20–21 AH)', fr: 'Conquête de l’Égypte et fondation de Fustat (20–21 H)', ar: 'فتح مصر وبناء الفسطاط (20–21 هـ)', es: 'Conquista de Egipto y fundación de Fustat (20–21 H)' },
        lat: 30.0101,
        lng: 31.2331,
        desc: { en: '‘Amr ibn al-‘Aas took Egypt from the Byzantines, founded Fustat and built the first great mosque of Egypt. Most Egyptians stayed Christian for centuries.', fr: '‘Amr ibn al-‘Aas prend l’Égypte aux Byzantins, fonde Fustat et bâtit la première grande mosquée du pays. La plupart des Égyptiens restèrent chrétiens pendant des siècles.', ar: 'أخذ عمرو بن العاص مصر من البيزنطيين، وأسس الفسطاط، وبنى أول جامع كبير في مصر. وبقي أكثر المصريين نصارى قرونًا.', es: "‘Amr ibn al-‘As tomó Egipto a los bizantinos, fundó Fustat y construyó la primera gran mezquita del país. La mayoría de los egipcios siguió siendo cristiana durante siglos." },
        quranRef: 'Husn al-Muhadarah',
      },
    ],
  },
  {
    id: 'islam_expansion_umayyad',
    name: {
      en: 'The Umayyads and al-Andalus: from the Atlantic to the borders of China',
      fr: 'Les Omeyyades et al-Andalus : de l’Atlantique aux confins de la Chine',
      ar: 'الأمويون والأندلس: من الأطلسي إلى تخوم الصين', es: 'Los omeyas y al-Ándalus: del Atlántico a los confines de China' },
    color: '#e9c67b',
    prophetId: 'muhammad',
    period: { en: '41–132 AH (661–750 CE)', fr: '41–132 H (661–750)', ar: '41–132 هـ (661–750 م)', es: "41–132 H (661–750)" },
    desc: {
      en: 'The largest empire of its time: from Damascus across North Africa to Spain (al-Andalus), and eastward to Bukhara, Samarkand and the Indus.',
      fr: 'Le plus grand empire de son époque : de Damas, par l’Afrique du Nord, jusqu’à l’Espagne (al-Andalus), et à l’est jusqu’à Boukhara, Samarcande et l’Indus.',
      ar: 'أكبر دولة في زمانها: من دمشق عبر شمال أفريقيا إلى الأندلس، وشرقًا إلى بخارى وسمرقند ونهر السند.', es: 'El mayor imperio de su tiempo: de Damasco, por el norte de África, hasta España (al-Ándalus), y al este hasta Bujará, Samarcanda y el Indo.' },
    coords: [
      [33.5138, 36.2765], // Damascus
      [35.6781, 10.0963], // Qayrawan
      [35.7595, -5.8340], // Tangier
      [36.1408, -5.3536], // Gibraltar
      [37.8790, -4.7794], // Cordoba
      [39.8628, -4.0273], // Toledo
      [37.6625, 62.1864], // Merv
      [39.7681, 64.4556], // Bukhara
      [39.6542, 66.9597], // Samarkand
      [39.4677, 75.9898], // Kashgar
      [24.7500, 67.5500], // Debal / Sindh
      [30.1575, 71.5249], // Multan
    ],
    stops: [
      {
        name: { en: 'Damascus (Umayyad capital)', fr: 'Damas (capitale omeyyade)', ar: 'دمشق (عاصمة الأمويين)', es: 'Damasco (capital omeya)' },
        lat: 33.5138,
        lng: 36.2765,
        desc: { en: 'From here the caliphs ruled an empire from Spain to the Indus, and here they built the Great Umayyad Mosque.', fr: 'D’ici les califes gouvernèrent un empire allant de l’Espagne à l’Indus, et ils y bâtirent la Grande Mosquée des Omeyyades.', ar: 'منها حكم الخلفاء دولة امتدت من الأندلس إلى السند، وفيها بنوا الجامع الأموي الكبير.', es: 'Desde aquí los califas gobernaron un imperio de España al Indo, y aquí construyeron la Gran Mezquita omeya.' },
        quranRef: 'Tarikh Dimashq',
      },
      {
        name: { en: 'Qayrawan (founded in 50 AH)', fr: 'Kairouan (fondée en 50 H)', ar: 'القيروان (أُسست سنة 50 هـ)', es: 'Kairuán (fundada en 50 H)' },
        lat: 35.6781,
        lng: 10.0963,
        desc: { en: 'Founded by ‘Uqba ibn Nafi‘ as a camp, it became a great centre of learning and government in North Africa.', fr: 'Fondée par ‘Uqba ibn Nafi‘ comme camp militaire, elle devint un grand centre de savoir et de gouvernement en Afrique du Nord.', ar: 'أسسها عقبة بن نافع معسكرًا للجند، ثم صارت من كبرى مراكز العلم والحكم في شمال أفريقيا.', es: 'Fundada por ‘Uqba ibn Nafi‘ como campamento, llegó a ser un gran centro de saber y de gobierno en el norte de África.' },
        quranRef: 'Riyad an-Nufus',
      },
      {
        name: { en: 'Gibraltar (Jabal Tariq) & the conquest of al-Andalus (92 AH)', fr: 'Gibraltar (Jabal Tariq) et conquête d’al-Andalus (92 H)', ar: 'جبل طارق وفتح الأندلس (92 هـ)', es: 'Gibraltar (Yabal Tariq) y la conquista de al-Ándalus (92 H)' },
        lat: 36.1408,
        lng: -5.3536,
        desc: { en: 'Tariq ibn Ziyad crossed the strait and defeated King Roderic, and Musa ibn Nusayr followed. Part of the peninsula stayed under Muslim rule until 1492.', fr: 'Tariq ibn Ziyad franchit le détroit et vainquit le roi Rodéric, puis Moussa ibn Nusayr le suivit. Une partie de la péninsule resta sous pouvoir musulman jusqu’en 1492.', ar: 'عبر طارق بن زياد المضيق وهزم الملك لذريق، ثم لحق به موسى بن نصير. وبقي جزء من شبه الجزيرة تحت حكم المسلمين حتى سنة 1492م.', es: 'Tariq ibn Ziyad cruzó el estrecho y venció al rey Rodrigo, y Musa ibn Nusayr lo siguió. Una parte de la península siguió bajo gobierno musulmán hasta 1492.' },
        quranRef: 'Nafh at-Tib',
      },
      {
        name: { en: 'Cordoba (capital of al-Andalus)', fr: 'Cordoue (capitale d’al-Andalus)', ar: 'قرطبة (عاصمة الأندلس)', es: 'Córdoba (capital de al-Ándalus)' },
        lat: 37.8790,
        lng: -4.7794,
        desc: { en: 'One of the great cities of medieval Europe, known for its libraries, its great mosque and its scholars.', fr: 'L’une des grandes villes de l’Europe médiévale, connue pour ses bibliothèques, sa grande mosquée et ses savants.', ar: 'من كبرى مدن أوروبا في القرون الوسطى، عُرفت بمكتباتها وجامعها الكبير وعلمائها.', es: 'Una de las grandes ciudades de la Europa medieval, conocida por sus bibliotecas, su gran mezquita y sus sabios.' },
        quranRef: 'Al-Hulal al-Mawshiyyah',
      },
      {
        name: { en: 'Bukhara & Samarkand (Transoxiana, 86–94 AH)', fr: 'Boukhara et Samarcande (Transoxiane, 86–94 H)', ar: 'بخارى وسمرقند (ما وراء النهر، 86–94 هـ)', es: 'Bujará y Samarcanda (Transoxiana, 86–94 H)' },
        lat: 39.6542,
        lng: 66.9597,
        desc: { en: 'Qutayba ibn Muslim took the cities beyond the Oxus. Later, great hadith scholars such as al-Bukhari and al-Tirmidhi came from this land.', fr: 'Qutayba ibn Muslim prit les villes au-delà de l’Oxus. Plus tard, de grands savants du hadith comme al-Bukhari et al-Tirmidhi vinrent de cette terre.', ar: 'فتح قتيبة بن مسلم الباهلي مدن ما وراء النهر، ومن هذه البلاد خرج بعد ذلك أئمة الحديث كالبخاري والترمذي.', es: 'Qutayba ibn Muslim tomó las ciudades más allá del Oxus. Más tarde salieron de esta tierra grandes sabios del hadiz como al-Bujari y at-Tirmidhi.' },
        quranRef: 'Tarikh at-Tabari',
      },
      {
        name: { en: 'Debal & Multan (Indus River Valley, 93 AH)', fr: 'Debal et Multan (vallée de l’Indus, 93 H)', ar: 'الديبل والملتان (وادي السند، 93 هـ)', es: 'Debal y Multán (valle del Indo, 93 H)' },
        lat: 24.7500,
        lng: 67.5500,
        desc: { en: 'Muhammad ibn al-Qasim took Sindh. Al-Baladhuri reports that in the town of al-Rur he left the people their temples and imposed a tax.', fr: 'Muhammad ibn al-Qasim prit le Sind. Al-Baladhouri rapporte que, dans la ville d’al-Rur, il laissa aux habitants leurs temples et leur imposa une taxe.', ar: 'فتح محمد بن القاسم الثقفي بلاد السند. ويذكر البلاذري أنه ترك لأهل مدينة الرور معابدهم ووضع عليهم الخراج.', es: 'Muhammad ibn al-Qasim tomó Sind. Al-Baladhuri cuenta que en la ciudad de al-Rur dejó a los habitantes sus templos y les impuso un tributo.' },
        quranRef: 'Chach Nama',
      },
    ],
  },
  {
    id: 'islam_expansion_maritime',
    name: {
      en: 'The Abbasid age: the spice sea route & the Silk Road',
      fr: 'L’époque abbasside : la route maritime des épices et la route de la soie',
      ar: 'العصر العباسي: طريق التوابل البحري وطريق الحرير', es: 'La época abasí: la ruta marítima de las especias y la Ruta de la Seda' },
    color: '#a855f7',
    prophetId: 'muhammad',
    period: { en: '132–656 AH (750–1258 CE)', fr: '132–656 H (750–1258)', ar: '132–656 هـ (750–1258 م)', es: "132–656 H (750–1258)" },
    desc: {
      en: 'The spread of Islam, mostly peaceful, with trade, teachers and seafaring across the Indian Ocean: reaching East Africa (Zanzibar), India (Kerala), and Southeast Asia (Sumatra, Malacca, Canton).',
      fr: 'Diffusion surtout pacifique, par le commerce, les maîtres et la navigation, le long de l’océan Indien : vers l’Afrique de l’Est, l’Inde et l’Asie du Sud-Est.',
      ar: 'انتشار الإسلام، وكان سلميًا في معظمه، مع التجارة والمعلمين والملاحة عبر المحيط الهندي: من موانئ البصرة وعُمان إلى زنجبار وكيرلا وسومطرة وملاكا وكانتون.', es: "La difusión del islam, sobre todo pacífica, con el comercio, los maestros y la navegación por el océano Índico: hasta África oriental (Zanzíbar), la India (Kerala) y el Sudeste Asiático (Sumatra, Malaca, Cantón)." },
    coords: [
      [33.3406, 44.4010], // Baghdad
      [30.5081, 47.7835], // Basra
      [23.5880, 58.3829], // Muscat / Sohar
      [2.0469, 45.3182],  // Mogadishu
      [-6.1659, 39.2026], // Zanzibar
      [11.2588, 75.7804], // Calicut / Kerala
      [5.1290, 97.2285],  // Samudera Pasai
      [2.1896, 102.2501], // Malacca
      [23.1291, 113.2644] // Canton / Guangzhou
    ],
    stops: [
      {
        name: { en: 'Baghdad (Dar al-Salam & the House of Wisdom)', fr: 'Bagdad (la Cité de la paix et la Maison de la Sagesse)', ar: 'بغداد (دار السلام وبيت الحكمة)', es: 'Bagdad (Dar as-Salam y la Casa de la Sabiduría)' },
        lat: 33.3406,
        lng: 44.4010,
        desc: { en: 'The Abbasid capital, where scholars of many peoples met, translated and advanced medicine, astronomy and mathematics.', fr: 'La capitale abbasside, où des savants de nombreux peuples se rencontrèrent, traduisirent et firent avancer la médecine, l’astronomie et les mathématiques.', ar: 'عاصمة العباسيين، التقى فيها علماء من شعوب كثيرة، فترجموا العلوم وتقدّم على أيديهم الطب والفلك والرياضيات.', es: 'La capital abasí, donde sabios de muchos pueblos se encontraron, tradujeron e hicieron avanzar la medicina, la astronomía y las matemáticas.' },
        quranRef: 'Tarikh Baghdad',
      },
      {
        name: { en: 'Swahili Coast: Mogadishu & Zanzibar', fr: 'Côte swahilie : Mogadiscio et Zanzibar', ar: 'الساحل السواحيلي: مقديشو وزنجبار', es: 'Costa suajili: Mogadiscio y Zanzíbar' },
        lat: -6.1659,
        lng: 39.2026,
        desc: { en: 'Trading cities that prospered on the Indian Ocean. On this coast grew Swahili, a Bantu language with many Arabic words.', fr: 'Des cités marchandes prospères sur l’océan Indien. Sur cette côte grandit le swahili, langue bantoue riche en mots arabes.', ar: 'مدن تجارية ازدهرت على المحيط الهندي، وعلى هذا الساحل نشأت السواحيلية، وهي لغة بانتوية كثيرة الألفاظ العربية.', es: 'Ciudades comerciales prósperas del océano Índico. En esta costa creció el suajili, lengua bantú con muchas palabras árabes.' },
        quranRef: 'Rihlat Ibn Battuta',
      },
      {
        name: { en: 'Malabar Coast: Cheraman Juma Mosque (Kerala, India)', fr: 'Côte de Malabar : mosquée Cheraman Juma (Kerala, Inde)', ar: 'ساحل مليبار: مسجد شيرامان (كيرلا، الهند)', es: 'Costa de Malabar: mezquita Cheraman Juma (Kerala, India)' },
        lat: 11.2588,
        lng: 75.7804,
        desc: { en: 'Muslim merchants reached the Malabar coast early; by tradition King Cheraman Perumal embraced Islam in the Prophet’s era, and the Cheraman mosque is held to be India’s oldest.', fr: 'Des marchands musulmans atteignirent tôt la côte de Malabar ; selon la tradition, le roi Cheraman Perumal embrassa l’islam du vivant du Prophète, et la mosquée Cheraman passe pour la plus ancienne de l’Inde.', ar: 'وصل التجار المسلمون إلى ساحل مليبار مبكرًا، وتذكر الرواية المحلية إسلام الملك شيرامان في عهد النبي ﷺ، ويُعدّ مسجد شيرامان أقدم مساجد الهند.', es: "Los comerciantes musulmanes llegaron pronto a la costa de Malabar; según la tradición, el rey Cheraman Perumal abrazó el islam en tiempos del Profeta, y la mezquita Cheraman se tiene por la más antigua de la India." },
        quranRef: 'Tuhfat al-Mujahidin',
      },
      {
        name: { en: 'Samudera Pasai & Malacca (Malay Archipelago)', fr: 'Samudera Pasai et Malacca (archipel malais)', ar: 'سامودرا باساي وملاكا (أرخبيل الملايو)', es: 'Samudera Pasai y Malaca (archipiélago malayo)' },
        lat: 2.1896,
        lng: 102.2501,
        desc: { en: 'Traders and Sufi teachers brought Islam to Indonesia and Malaysia, slowly and mostly in peace, though some sultanates also went to war. Indonesia has more Muslims than any other country today.', fr: 'Marchands et maîtres soufis portèrent l’islam en Indonésie et en Malaisie, lentement et surtout en paix, même si certains sultanats firent aussi la guerre. Aucun pays n’a plus de musulmans que l’Indonésie aujourd’hui.', ar: 'حمل التجار وشيوخ الصوفية الإسلام إلى إندونيسيا وماليزيا على مهل وبسلم في الغالب، وإن خاضت بعض السلطنات حروبًا. وإندونيسيا اليوم أكبر بلدان العالم من حيث عدد المسلمين.', es: 'Comerciantes y maestros sufíes llevaron el islam a Indonesia y Malasia, despacio y sobre todo en paz, aunque algunos sultanatos también hicieron la guerra. Ningún país tiene hoy más musulmanes que Indonesia.' },
        quranRef: 'Hikayat Raja-raja Pasai',
      },
      {
        name: { en: 'Huaisheng Mosque (Canton / Guangzhou, China)', fr: 'Mosquée Huaisheng (Canton, Chine)', ar: 'مسجد هوايشنغ (كانتون، الصين)', es: 'Mezquita Huaisheng (Cantón, China)' },
        lat: 23.1291,
        lng: 113.2644,
        desc: { en: 'One of the oldest mosques in China, on the maritime Silk Road; tradition attributes it to Sa‘d ibn Abi Waqqas in the Tang era, a dating historians debate.', fr: 'L’une des plus anciennes mosquées de Chine, sur la route maritime de la soie ; la tradition l’attribue à Sa‘d ibn Abi Waqqas sous les Tang, une date que les historiens discutent.', ar: 'من أقدم مساجد الصين على طريق الحرير البحري. وتنسبه الرواية إلى سعد بن أبي وقاص في عهد أسرة تانغ، وفي هذا التاريخ خلاف بين المؤرخين.', es: "Una de las mezquitas más antiguas de China, en la Ruta de la Seda marítima; la tradición la atribuye a Sa‘d ibn Abi Waqqas en la época Tang, una fecha que los historiadores discuten." },
        quranRef: 'Old Tang History',
      },
    ],
  },
  {
    id: 'islam_expansion_ottoman',
    name: {
      en: 'The Ottomans: three continents & the Balkans',
      fr: 'Les Ottomans : trois continents et les Balkans',
      ar: 'العثمانيون: ثلاث قارات والبلقان', es: 'Los otomanos: tres continentes y los Balcanes' },
    color: '#ef4444',
    prophetId: 'muhammad',
    period: { en: '699–1342 AH (1299–1924 CE)', fr: '699–1342 H (1299–1924)', ar: '699–1342 هـ (1299–1924 م)', es: "699–1342 H (1299–1924)" },
    desc: {
      en: 'The Ottomans ruled Anatolia, the Levant, Egypt and the holy places of the Hijaz, and spread deep into southeastern Europe and the Balkans, up to the gates of Vienna.',
      fr: 'Les Ottomans gouvernèrent l’Anatolie, le Levant, l’Égypte et les lieux saints du Hedjaz, et s’étendirent loin en Europe du Sud-Est et dans les Balkans, jusqu’aux portes de Vienne.',
      ar: 'حكم العثمانيون الأناضول والشام ومصر والحرمين الشريفين، وامتد سلطانهم في جنوب شرق أوروبا والبلقان حتى أسوار فيينا.', es: 'Los otomanos gobernaron Anatolia, el Levante, Egipto y los lugares santos del Hiyaz, y se extendieron por el sureste de Europa y los Balcanes hasta las puertas de Viena.' },
    coords: [
      [40.1885, 29.0610], // Bursa
      [41.6772, 26.5557], // Edirne
      [41.0082, 28.9784], // Istanbul
      [40.6401, 22.9444], // Thessaloniki
      [41.9981, 21.4254], // Skopje
      [43.8563, 18.4131], // Sarajevo
      [44.7866, 20.4489], // Belgrade
      [47.4979, 19.0402], // Buda
      [48.2082, 16.3738]  // Vienna Gates
    ],
    stops: [
      {
        name: { en: 'Bursa & Edirne (the first capitals)', fr: 'Bursa et Edirne (les premières capitales)', ar: 'بورصة وأدرنة (العاصمتان الأوليان)', es: 'Bursa y Edirne (las primeras capitales)' },
        lat: 41.6772,
        lng: 26.5557,
        desc: { en: 'Here the early Ottoman state took shape, with the solidarity of its craft guilds (Ahi) and its great architecture.', fr: 'Ici prirent forme l’État ottoman des débuts, la solidarité des corporations (Ahi) et la grande architecture.', ar: 'فيهما تكوّنت نظم الدولة العثمانية الأولى وعمارتها وجماعات الأخيّة، وهي طوائف الحرفيين المتعاونين.', es: 'Aquí tomaron forma el primer Estado otomano, la solidaridad de los gremios (Ahi) y la gran arquitectura.' },
        quranRef: 'Devlet-i Aliyye',
      },
      {
        name: { en: 'Conquest of Constantinople, now Istanbul (857 AH / 1453 CE)', fr: 'Conquête de Constantinople, aujourd’hui Istanbul (857 H / 1453)', ar: 'فتح القسطنطينية (857 هـ / 1453 م)', es: 'Conquista de Constantinopla, hoy Estambul (857 H / 1453)' },
        lat: 41.0082,
        lng: 28.9784,
        desc: { en: 'Sultan Mehmed II took the city from the Byzantines and made it the Ottoman capital. A report in Musnad Ahmad praises the one who conquers it: al-Hakim called its chain sound, the editors of the Musnad call it weak.', fr: 'Le sultan Mehmed II prit la ville aux Byzantins et en fit la capitale ottomane. Un récit du Musnad d’Ahmad loue celui qui la conquerra : al-Hakim en jugea la chaîne authentique, les éditeurs du Musnad la jugent faible.', ar: 'أخذ السلطان محمد الفاتح المدينة من البيزنطيين وجعلها عاصمة العثمانيين. وفي مسند أحمد حديث في الثناء على فاتحها: صحّح الحاكم إسناده، وضعّفه محققو المسند.', es: 'El sultán Mehmed II tomó la ciudad a los bizantinos y la convirtió en la capital otomana. Un relato del Musnad de Ahmad elogia a quien la conquiste: al-Hakim dio por auténtica su cadena, los editores del Musnad la consideran débil.' },
        quranRef: 'Musnad Ahmad 18957',
      },
      {
        name: { en: 'Sarajevo & Mostar (Bosnia and Herzegovina)', fr: 'Sarajevo et Mostar (Bosnie-Herzégovine)', ar: 'سراييفو وموستار (البوسنة والهرسك)', es: 'Sarajevo y Mostar (Bosnia y Herzegovina)' },
        lat: 43.8563,
        lng: 18.4131,
        desc: { en: 'Towns known for their mosques, their stone bridges and neighbours of several faiths.', fr: 'Des villes connues pour leurs mosquées, leurs ponts de pierre et le voisinage de plusieurs religions.', ar: 'مدينتان عُرفتا بالمساجد والجسور الحجرية وتجاور أهل الأديان.', es: 'Ciudades conocidas por sus mezquitas, sus puentes de piedra y la vecindad de varias religiones.' },
        quranRef: 'Seyahatname',
      },
      {
        name: { en: 'Belgrade Fortress on the Danube (927 AH / 1521 CE)', fr: 'Forteresse de Belgrade sur le Danube (927 H / 1521)', ar: 'قلعة بلغراد على نهر الدانوب (927 هـ / 1521 م)', es: 'Fortaleza de Belgrado sobre el Danubio (927 H / 1521)' },
        lat: 44.7866,
        lng: 20.4489,
        desc: { en: 'Sultan Suleiman took the fortress, and the Danube road to Central Europe came under Ottoman control.', fr: 'Le sultan Soliman prit la forteresse, et la route du Danube vers l’Europe centrale passa sous contrôle ottoman.', ar: 'أخذ السلطان سليمان القانوني القلعة، فصار طريق الدانوب إلى أوروبا الوسطى بيد العثمانيين.', es: 'El sultán Solimán tomó la fortaleza, y la ruta del Danubio hacia Europa central pasó a control otomano.' },
        quranRef: 'Zubdetu’l-Tevarih',
      },
      {
        name: { en: 'The gates of Vienna (935 AH / 1529 CE)', fr: 'Aux portes de Vienne (935 H / 1529)', ar: 'أسوار فيينا (935 هـ / 1529 م)', es: 'Las puertas de Viena (935 H / 1529)' },
        lat: 48.2082,
        lng: 16.3738,
        desc: { en: 'Sultan Suleiman besieged Vienna in 1529 and withdrew. The Ottomans never took the city.', fr: 'Le sultan Soliman assiégea Vienne en 1529, puis se retira. Les Ottomans ne prirent jamais la ville.', ar: 'حاصر السلطان سليمان القانوني فيينا سنة 1529م ثم رجع عنها، ولم يدخلها العثمانيون قط.', es: 'El sultán Solimán sitió Viena en 1529 y se retiró. Los otomanos nunca tomaron la ciudad.' },
      },
    ],
  },
]

export const ROUTES: PropheticRoute[] = BASE_ROUTES.map((route) => ({
  ...route,
  stops: route.stops.map((stop) => {
    const meta = resolveWaypointSource(stop)
    return { ...stop, sourceLevel: meta.sourceLevel, source: meta.source }
  }),
}))

const ERAS = [
  { id: 'all', label: { en: 'All Eras', fr: 'Toutes époques', ar: 'جميع العصور', es: 'Todas las épocas' } },
  { id: 'primordial', label: { en: 'Primordial', fr: 'Origines', ar: 'البدايات الأولى', es: 'Los orígenes' }, ids: ['adam', 'idris', 'nuh'] },
  { id: 'arabia', label: { en: 'Ancient Arabia', fr: 'Arabie antique', ar: 'العرب القدماء', es: 'Arabia antigua' }, ids: ['hud', 'salih'] },
  { id: 'abrahamic', label: { en: 'Abrahamic', fr: 'Abrahamique', ar: 'العهد الإبراهيمي', es: 'Abrahámica' }, ids: ['ibrahim', 'lut', 'ismail', 'ishaq', 'yaqub', 'yusuf'] },
  { id: 'israelite', label: { en: 'Musa & the prophets of Israel', fr: 'Moussa et les prophètes d’Israël', ar: 'موسى وأنبياء بني إسرائيل', es: 'Musa y los profetas de Israel' }, ids: ['ayyub', 'shuayb', 'musa', 'harun', 'dhulkifl', 'dawud', 'sulayman', 'ilyas', 'alyasa', 'yunus'] },
  { id: 'prophetic', label: { en: '‘Isa & the Seal of the Prophets', fr: '‘Issa et le Sceau des prophètes', ar: 'المسيح وخاتم النبيين', es: '‘Isa y el sello de la profecía' }, ids: ['zakariya', 'yahya', 'isa', 'muhammad'] },
  { id: 'islamic_spread', label: { en: 'Spread of Islam', fr: 'Expansion de l’islam', ar: 'انتشار الإسلام في العالم', es: 'La expansión del islam' }, ids: ['muhammad'] },
]

/**
 * Prophet name labels sit under their pins; where pins are close, labels would pile on top of each other.
 * Keep the most important label of each crowded spot (selected, then Ulul al-'Azm, then the rest) and hide
 * the ones that would cover it. The pins stay visible and clickable.
 */
function declutterLabels(root: HTMLElement | null) {
  if (!root) return
  const labels = [...root.querySelectorAll<HTMLElement>('.map-pin-label')]
  labels.sort((a, b) => Number(b.dataset.priority ?? 0) - Number(a.dataset.priority ?? 0))
  const kept: DOMRect[] = []
  for (const el of labels) {
    el.style.visibility = 'visible'
    const r = el.getBoundingClientRect()
    const hit = kept.some((k) => r.left < k.right + 2 && r.right > k.left - 2 && r.top < k.bottom + 2 && r.bottom > k.top - 2)
    if (hit) el.style.visibility = 'hidden'
    else kept.push(r)
  }
}

/** What the dated layer draws: the peoples of today, or the civilisations when the map opens from their page. */
type DatedPeople = Pick<PeopleToday, 'id' | 'name' | 'point'> & { today?: PeopleToday; civ?: WorldCore }
const TODAY_POINTS: DatedPeople[] = PEOPLES_TODAY.map((p) => ({ id: p.id, name: p.name, point: p.point, today: p }))
const WORLD_POINTS: DatedPeople[] = WORLD_CORE.map((c) => ({ id: c.id, name: c.name, point: c.point, civ: c }))
const WORLD_COLOR = '#fbbf24'

export function TopographyMap({ focus, people, spread: today, world }: { focus?: string; people?: string; spread?: string; world?: string }) {
  const spread = today ?? world
  const dated = world ? WORLD_POINTS : TODAY_POINTS
  const { t, pick, lang } = useI18n()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const mapContainer = useRef<HTMLDivElement>(null)
  const mapInstance = useRef<L.Map | null>(null)
  const layersRef = useRef<{ [key: string]: L.Layer }>({})

  const [mapStyle, setMapStyle] = useState<MapStyle>('satellite')
  const [selectedId, setSelectedId] = useState<string | null>(focus ?? null)
  const [selectedSite, setSelectedSite] = useState<SacredSitePin | null>(null)
  const [selectedRouteId, setSelectedRouteId] = useState<string | null>(null)
  const [siteCategory, setSiteCategory] = useState<SiteCategory>('all')
  const [activeEra, setActiveEra] = useState<string>('all')
  // A link to the peoples opens their layer alone, so the areas are not hidden under sites and routes.
  const [showSites, setShowSites] = useState(!people && !spread)
  const [showRoutes, setShowRoutes] = useState(!people && !spread)
  const [showNations, setShowNations] = useState(Boolean(people))
  const [selectedNationId, setSelectedNationId] = useState<string | null>(people && nationById.get(people)?.map ? people : null)
  // Peoples of today: one place and one date for each (`/map?spread=all` or `?spread=<id>`). The prophets' pins
  // are left out when the map opens on this layer, centuries after them.
  const [showSpread, setShowSpread] = useState(Boolean(spread))
  const [selectedSpreadId, setSelectedSpreadId] = useState<string | null>(dated.some((p) => p.id === spread) ? spread! : null)
  const [showProphets, setShowProphets] = useState(!spread)
  const [showRouteList, setShowRouteList] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [mapReady, setMapReady] = useState(false)

  const activeProphetIds = useMemo(() => {
    if (activeEra === 'all') return new Set(prophets.map((p) => p.id))
    const eraObj = ERAS.find((e) => e.id === activeEra)
    return new Set(eraObj?.ids ?? [])
  }, [activeEra])

  const [selectedDetail, setSelectedDetail] = useState<Person | null>(null)
  useEffect(() => {
    if (!selectedId) {
      setSelectedDetail(null)
      return
    }
    let cancelled = false
    loadPersonDetails(selectedId).then((full) => {
      if (!cancelled && full) setSelectedDetail(full)
    })
    return () => {
      cancelled = true
    }
  }, [selectedId])

  const selectedPerson = selectedId
    ? (selectedDetail?.id === selectedId ? selectedDetail : byId.get(selectedId))
    : undefined
  const selectedRoute = useMemo(() => ROUTES.find((r) => r.id === selectedRouteId), [selectedRouteId])
  const selectedNation = selectedNationId ? nationById.get(selectedNationId) : undefined
  const selectedSpread = dated.find((p) => p.id === selectedSpreadId)
  const drawerOpen = Boolean(selectedPerson || selectedSite || selectedRoute || selectedNation || selectedSpread)

  // Filtered sacred sites according to category
  const filteredSites = useMemo(() => {
    if (siteCategory === 'all') return SACRED_SITES
    return SACRED_SITES.filter((s) => s.type === siteCategory)
  }, [siteCategory])

  // Counts for each site category
  const siteCounts = useMemo(() => {
    return {
      all: SACRED_SITES.length,
      sanctuary: SACRED_SITES.filter((s) => s.type === 'sanctuary').length,
      mountain: SACRED_SITES.filter((s) => s.type === 'mountain').length,
      well: SACRED_SITES.filter((s) => s.type === 'well').length,
      city: SACRED_SITES.filter((s) => s.type === 'city').length,
    }
  }, [])

  // Comprehensive Search across Prophets, Sacred Sites, and Routes
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return { prophets: [], sites: [], routes: [] }

    const matchedProphets = prophets.filter((p) => {
      const matchName =
        p.name.en.toLowerCase().includes(q) ||
        p.name.fr.toLowerCase().includes(q) ||
        p.name.ar.includes(q) ||
        (p.alt?.en && p.alt.en.toLowerCase().includes(q))
      const matchRegion =
        p.topography?.region &&
        (p.topography.region.en.toLowerCase().includes(q) ||
          p.topography.region.ar.includes(q))
      return matchName || matchRegion
    })

    const matchedSites = SACRED_SITES.filter((s) => {
      return (
        s.name.en.toLowerCase().includes(q) ||
        s.name.fr.toLowerCase().includes(q) ||
        s.name.ar.includes(q) ||
        s.desc.en.toLowerCase().includes(q) ||
        s.desc.ar.includes(q)
      )
    })

    const matchedRoutes = ROUTES.filter((r) => {
      return (
        r.name.en.toLowerCase().includes(q) ||
        r.name.fr.toLowerCase().includes(q) ||
        r.name.ar.includes(q)
      )
    })

    return { prophets: matchedProphets, sites: matchedSites, routes: matchedRoutes }
  }, [searchQuery])

  const hasSearchResults =
    searchResults.prophets.length > 0 ||
    searchResults.sites.length > 0 ||
    searchResults.routes.length > 0

  // Initialize Leaflet Map Dynamically (Safe for SSR and JSDOM)
  useEffect(() => {
    if (!mapContainer.current || mapInstance.current) return

    let isMounted = true
    let resizeTimer: ReturnType<typeof setTimeout> | null = null

    import('leaflet').then((leafletModule) => {
      if (!isMounted || !mapContainer.current) return
      const Leaflet = leafletModule.default || leafletModule

      const initialCenter: [number, number] = [27.0, 39.5]
      const initialZoom = 5

      const map = Leaflet.map(mapContainer.current, {
        center: initialCenter,
        zoom: initialZoom,
        // The peoples of today reach from the Americas to China
        minZoom: spread ? 2 : 3,
        maxZoom: 17,
        maxBoundsViscosity: 1,
        zoomControl: false,
        attributionControl: false,
      })
      loopWorld(map, spread ? 2 : 3, () => {
        const { markersGroup, sitesGroup, routesGroup, nationsGroup, spreadGroup } = layersRef.current
        return [markersGroup, sitesGroup, routesGroup, nationsGroup, spreadGroup]
      })

      // Custom zoom control in bottom-end
      Leaflet.control
        .zoom({
          position: 'bottomright',
          zoomInTitle: tx(lang, 'Zoom in', 'Zoom avant', 'تكبير', 'Acercar'),
          zoomOutTitle: tx(lang, 'Zoom out', 'Zoom arrière', 'تصغير', 'Alejar'),
        })
        .addTo(map)

      mapInstance.current = map
      map.on('zoomend moveend', () => declutterLabels(mapContainer.current))
      setMapReady(true)

      // Invalidate size once DOM layout is settled to ensure all tiles render
      requestAnimationFrame(() => {
        if (mapInstance.current) {
          mapInstance.current.invalidateSize()
        }
      })
      resizeTimer = setTimeout(() => {
        if (mapInstance.current) {
          mapInstance.current.invalidateSize()
        }
      }, 200)
    })

    const handleResize = () => {
      if (mapInstance.current) {
        mapInstance.current.invalidateSize()
      }
    }
    window.addEventListener('resize', handleResize)

    return () => {
      isMounted = false
      window.removeEventListener('resize', handleResize)
      if (resizeTimer) clearTimeout(resizeTimer)
      if (mapInstance.current) {
        mapInstance.current.remove()
        mapInstance.current = null
      }
    }
  }, [])

  // Update Base Tile Layer when mapStyle changes
  useEffect(() => {
    const map = mapInstance.current
    if (!map) return
    let cancelled = false

    import('leaflet').then((leafletModule) => {
      // The page may have been left (and the map removed) while Leaflet was loading.
      if (cancelled || mapInstance.current !== map) return
      const Leaflet = leafletModule.default || leafletModule

      if (layersRef.current.tileLayer) {
        map.removeLayer(layersRef.current.tileLayer)
      }

      let tileUrl = ''
      let attribution = ''
      let subdomains = 'abc'

      if (mapStyle === 'satellite') {
        tileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
        attribution = 'Tiles &copy; Esri, Maxar, Earthstar Geographics'
      } else if (mapStyle === 'terrain') {
        tileUrl = 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png'
        attribution = 'Map data: &copy; OpenStreetMap contributors, SRTM | Map style: &copy; OpenTopoMap'
        subdomains = 'abc'
      } else {
        // Dark theme. CARTO's dark tiles now ask for an API key (they draw 'API KEY REQUIRED' on every tile),
        // so the dark map uses Esri's Dark Gray Canvas, which needs none.
        tileUrl = 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'
        attribution = 'Tiles &copy; Esri &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors'
      }

      const tileLayer = Leaflet.tileLayer(tileUrl, {
        maxZoom: mapStyle === 'dark' ? 16 : 18,
        // Phones would wait for the end of the slide, and show an empty band until then
        updateWhenIdle: false,
        subdomains,
        attribution,
      }).addTo(map)

      layersRef.current.tileLayer = tileLayer
      map.invalidateSize()
    })
    return () => {
      cancelled = true
    }
  }, [mapStyle, mapReady])

  // Update Prophet Markers, Sacred Sites & Prophetic Routes
  useEffect(() => {
    const map = mapInstance.current
    if (!map || !mapReady) return
    let cancelled = false

    import('leaflet').then((leafletModule) => {
      if (cancelled || mapInstance.current !== map) return
      const Leaflet = leafletModule.default || leafletModule

      // Remove existing marker layer groups
      if (layersRef.current.markersGroup) {
        map.removeLayer(layersRef.current.markersGroup)
      }
      if (layersRef.current.sitesGroup) {
        map.removeLayer(layersRef.current.sitesGroup)
      }
      if (layersRef.current.routesGroup) {
        map.removeLayer(layersRef.current.routesGroup)
      }
      if (layersRef.current.nationsGroup) {
        map.removeLayer(layersRef.current.nationsGroup)
      }
      if (layersRef.current.spreadGroup) {
        map.removeLayer(layersRef.current.spreadGroup)
      }

      const markersGroup = Leaflet.layerGroup()
      const sitesGroup = Leaflet.layerGroup()
      const routesGroup = Leaflet.layerGroup()
      const nationsGroup = Leaflet.layerGroup()
      const spreadGroup = Leaflet.layerGroup()

      // 0. Peoples: approximate areas, under everything else
      if (showNations) {
        MAPPED_NATIONS.forEach((n) => {
          const { lat, lng, km } = n.map!
          const isSelected = selectedNationId === n.id
          const area = Leaflet.circle([lat, lng], {
            radius: km * 1000,
            color: NATION_COLOR,
            weight: isSelected ? 3 : 2,
            dashArray: '6, 6',
            fillColor: NATION_COLOR,
            fillOpacity: isSelected ? 0.3 : 0.14,
          })
          area.on('click', () => selectNation(n))
          area.addTo(nationsGroup)

          // The name sits above the centre, where a prophet's pin often stands
          const label = Leaflet.marker([lat, lng], {
            keyboard: true,
            title: pick(n.name),
            icon: Leaflet.divIcon({
              className: 'nation-label',
              iconSize: [0, 0],
              html: `<div class="map-pin-label" data-priority="${isSelected ? 4 : 3}" style="position:absolute;bottom:18px;transform:translateX(-50%);white-space:nowrap;border-radius:999px;padding:3px 9px;background:#1b1436e6;border:1px dashed ${NATION_COLOR};color:#ddd6fe;font-weight:600;font-size:${lang === 'ar' ? '13px' : '11px'};font-family:${lang === 'ar' ? 'var(--font-naskh)' : 'inherit'}">${pick(n.name)}</div>`,
            }),
          })
          label.on('click', () => selectNation(n))
          label.addTo(nationsGroup)
        })
      }

      // 0b. Peoples of today: one dated point each, never an area
      if (showSpread) {
        dated.forEach((p) => {
          const isSelected = selectedSpreadId === p.id
          const hex = p.today ? SPREAD_OUTCOME[p.today.outcome].hex : WORLD_COLOR
          const size = isSelected ? 20 : 14
          const pin = Leaflet.marker([p.point.lat, p.point.lng], {
            keyboard: true,
            title: `${pick(p.name)} · ${pick(p.point.date)}`,
            zIndexOffset: isSelected ? 1000 : 0,
            icon: Leaflet.divIcon({
              className: 'spread-pin',
              iconSize: [size, size],
              html: `<div style="position:relative;width:${size}px;height:${size}px;border-radius:50%;background:${hex};border:2px solid #080b1c;box-shadow:0 0 0 2px ${hex}66"></div><div class="map-pin-label" data-priority="${isSelected ? 4 : 3}" style="position:absolute;bottom:${size + 5}px;left:50%;transform:translateX(-50%);white-space:nowrap;border-radius:999px;padding:3px 9px;background:#06201ee6;border:1px solid ${SPREAD_COLOR};color:#ccfbf1;font-weight:600;font-size:${lang === 'ar' ? '13px' : '11px'};font-family:${lang === 'ar' ? 'var(--font-naskh)' : 'inherit'}">${pick(p.name)} · ${pick(p.point.date)}</div>`,
            }),
          })
          pin.on('click', () => selectSpread(p))
          pin.addTo(spreadGroup)
        })
      }

      // 1. Draw Routes and Waypoints
      if (showRoutes) {
        ROUTES.forEach((r) => {
          const isSelected = selectedRouteId === r.id
          const opacity = isSelected ? 1 : selectedRouteId ? 0.35 : 0.85
          const weight = isSelected ? 5 : 3.5

          // Active route glow background line
          if (isSelected) {
            Leaflet.polyline(r.coords, {
              color: '#ffffff',
              weight: 8,
              opacity: 0.3,
            }).addTo(routesGroup)
          }

          const polyline = Leaflet.polyline(r.coords, {
            color: r.color,
            weight,
            opacity,
            dashArray: isSelected ? undefined : '6, 8',
          })

          polyline.bindTooltip(
            `<div style="font-family: inherit; font-size: 11px; font-weight: bold; padding: 2px 4px; color: ${r.color};">${(r.name[lang] ?? r.name.en)}</div>`,
            { sticky: true, className: 'leaflet-tooltip-dark' }
          )

          polyline.on('click', () => {
            handleSelectRoute(r)
          })

          polyline.addTo(routesGroup)
        })

        // Draw interactive numbered waypoints if a route is selected
        if (selectedRoute) {
          selectedRoute.stops.forEach((stop, index) => {
            const stopIcon = Leaflet.divIcon({
              html: `
                <div style="
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  width: 26px;
                  height: 26px;
                  border-radius: 50%;
                  background: #080b1c;
                  border: 2px solid ${selectedRoute.color};
                  color: #ffffff;
                  font-family: var(--font-sans);
                  font-size: 11px;
                  font-weight: 800;
                  box-shadow: 0 0 14px ${selectedRoute.color};
                  cursor: pointer;
                ">
                  ${index + 1}
                </div>
              `,
              className: 'route-stop-pin',
              iconSize: [26, 26],
              iconAnchor: [13, 13],
            })

            const stopLevel = stop.sourceLevel ?? 'archaeology'
            const stopBadge = SOURCE_LEVEL_BADGE[stopLevel][lang]
            const marker = Leaflet.marker([stop.lat, stop.lng], { icon: stopIcon })
            marker.bindTooltip(
              `<div style="font-family: inherit; font-size: 11px; font-weight: 700; padding: 3px 6px;">${index + 1}. ${(stop.name[lang] ?? stop.name.en)} <span style="opacity:0.75;font-weight:500;">· ${stopBadge}</span></div>`,
              { direction: 'top', offset: [0, -12] }
            )
            marker.on('click', () => {
              map.flyTo([stop.lat, stop.lng], Math.max(map.getZoom(), 8), { duration: 1 })
            })
            marker.addTo(routesGroup)
          })
        }
      }

      // 2. Sacred Sites Markers
      if (showSites) {
        filteredSites.forEach((site) => {
          const isMountain = site.type === 'mountain'
          const isSanctuary = site.type === 'sanctuary'
          const isWell = site.type === 'well'
          const bgCol = isSanctuary
            ? '#e9c67b'
            : isMountain
              ? '#38bdf8'
              : isWell
                ? '#34d399'
                : '#f472b6'

          const isSelected = selectedSite?.id === site.id
          const isTradition = site.sourceLevel === 'tradition'
          const siteBadge = SOURCE_LEVEL_BADGE[site.sourceLevel ?? 'archaeology'][lang]

          const iconHtml = `
            <div style="
              display: flex;
              align-items: center;
              justify-content: center;
              width: ${isSelected ? '28px' : '22px'};
              height: ${isSelected ? '28px' : '22px'};
              border-radius: 50%;
              background: #080b1c;
              border: 1.5px ${isTradition ? 'dashed' : 'solid'} ${bgCol};
              box-shadow: 0 0 ${isSelected ? '18px 4px' : '10px 1px'} ${bgCol};
              cursor: pointer;
              transition: all 0.25s ease;
            ">
              <div style="width: ${isSelected ? '10px' : '7px'}; height: ${isSelected ? '10px' : '7px'}; border-radius: 50%; background: ${bgCol};"></div>
            </div>
          `

          const siteIcon = Leaflet.divIcon({
            html: iconHtml,
            className: 'site-pin-glow',
            iconSize: [28, 28],
            iconAnchor: [14, 14],
          })

          const marker = Leaflet.marker([site.lat, site.lng], { icon: siteIcon })
          marker.on('click', () => {
            setSelectedSite(site)
            setSelectedId(null)
            setSelectedRouteId(null)
            setSelectedNationId(null)
            setSelectedSpreadId(null)
            map.flyTo([site.lat, site.lng], Math.max(map.getZoom(), 8), { duration: 1 })
          })
          marker.bindTooltip(
            `<div style="font-family: inherit; font-size: 11px; font-weight: bold; padding: 2px 4px;">${(site.name[lang] ?? site.name.en)} <span style="opacity:0.75;font-weight:500;">· ${siteBadge}</span></div>`,
            { direction: 'top', offset: [0, -10] },
          )
          marker.addTo(sitesGroup)
        })
      }

      // 3. Prophet Markers
      prophets.forEach((p) => {
        if (!p.topography?.mapCoordinates) return
        const isVisible = showProphets && activeProphetIds.has(p.id)
        if (!isVisible) return

        const { lat, lng } = p.topography.mapCoordinates
        const isSelected = selectedId === p.id
        const isUlul = p.ululAzm

        const orbColor = isSelected ? '#ffffff' : '#e9c67b'
        const borderColor = isUlul ? '#fbe6b0' : 'rgba(233, 198, 123, 0.8)'
        const pulseAnim = isSelected ? 'animation: pulse-ring 2s infinite;' : ''

        const iconHtml = `
          <div style="position: relative; display: flex; flex-direction: column; align-items: center; cursor: pointer; user-select: none;">
            <div style="
              position: relative;
              width: ${isSelected ? '32px' : '26px'};
              height: ${isSelected ? '32px' : '26px'};
              border-radius: 50%;
              background: radial-gradient(circle at 35% 35%, #fff, ${orbColor} 60%, #8a6327 100%);
              border: 2px solid ${borderColor};
              box-shadow: 0 0 ${isSelected ? '24px 6px' : '12px 2px'} rgba(233, 198, 123, 0.85);
              transition: all 0.3s ease;
              ${pulseAnim}
            "></div>
            <div class="map-pin-label" data-priority="${isSelected ? 2 : isUlul ? 1 : 0}" style="
              margin-top: 4px;
              background: rgba(8, 11, 28, 0.88);
              border: 1px solid rgba(233, 198, 123, 0.35);
              backdrop-filter: blur(8px);
              padding: 2px 8px;
              border-radius: 12px;
              color: #fbe6b0;
              font-family: ${lang === 'ar' ? 'var(--font-naskh)' : 'inherit'};
              font-size: ${lang === 'ar' ? '13px' : '12px'};
              font-weight: 600;
              white-space: nowrap;
              box-shadow: 0 4px 12px rgba(0,0,0,0.7);
            ">
              ${pick(p.name)}
            </div>
          </div>
        `

        const markerIcon = Leaflet.divIcon({
          html: iconHtml,
          className: 'prophet-pin-glow',
          iconSize: [80, 50],
          iconAnchor: [40, 15],
        })

        const marker = Leaflet.marker([lat, lng], { icon: markerIcon })
        marker.on('click', () => {
          setSelectedId(p.id)
          setSelectedSite(null)
          setSelectedRouteId(null)
          setSelectedNationId(null)
          setSelectedSpreadId(null)
          map.flyTo([lat, lng], Math.max(map.getZoom(), 7), { duration: 1.2 })
        })
        marker.addTo(markersGroup)
      })

      // The reader may already have slid to another copy of the world
      const centre = map.getCenter().lng
      for (const group of [nationsGroup, spreadGroup, markersGroup, sitesGroup, routesGroup]) bringNear(group, centre)

      nationsGroup.addTo(map)
      spreadGroup.addTo(map)
      markersGroup.addTo(map)
      sitesGroup.addTo(map)
      routesGroup.addTo(map)
      requestAnimationFrame(() => declutterLabels(mapContainer.current))

      layersRef.current.markersGroup = markersGroup
      layersRef.current.sitesGroup = sitesGroup
      layersRef.current.routesGroup = routesGroup
      layersRef.current.nationsGroup = nationsGroup
      layersRef.current.spreadGroup = spreadGroup
    })
    return () => {
      cancelled = true
    }
  }, [activeProphetIds, selectedId, selectedSite, selectedRouteId, filteredSites, showSites, showRoutes, showNations, selectedNationId, showSpread, selectedSpreadId, showProphets, mapReady, lang, selectedRoute])

  // Another Arabic typeface changes the width of the names
  const arabicFont = useArabicFont()
  useEffect(() => {
    if (mapReady) declutterLabels(mapContainer.current)
  }, [arabicFont, mapReady])

  // Center on initial focus if provided
  useEffect(() => {
    if (!focus || !mapInstance.current || !mapReady) return
    const p = byId.get(focus)
    if (p?.topography?.mapCoordinates) {
      mapInstance.current.flyTo(
        [p.topography.mapCoordinates.lat, p.topography.mapCoordinates.lng],
        7,
        { duration: 1.5 },
      )
    }
  }, [focus, mapReady])

  const flyToNation = (n: Nation, duration = 1.2) => {
    if (!n.map || !mapInstance.current) return
    // Zoom so the area is roughly 200 to 300 pixels across, which also fits a phone
    const zoom = Math.max(4, Math.min(8, Math.round(Math.log2(15000 / n.map.km))))
    // Keep the area clear of its drawer: under it on a phone, beside it on a wider screen
    const map = mapInstance.current
    const size = map.getSize()
    const point = map.project([n.map.lat, n.map.lng], zoom)
    const side = document.documentElement.dir === 'rtl' ? -1 : 1
    const centre = size.x < 640 ? point.add([0, size.y * 0.25]) : point.add([side * 200, 0])
    map.flyTo(map.unproject(centre, zoom), zoom, { duration })
  }

  const selectNation = (n: Nation) => {
    setSelectedNationId(n.id)
    setSelectedSpreadId(null)
    setSelectedId(null)
    setSelectedSite(null)
    setSelectedRouteId(null)
    setSearchQuery('')
    flyToNation(n)
  }

  const flyToSpread = (p: DatedPeople, duration = 1.2) => {
    const map = mapInstance.current
    if (!map) return
    const zoom = 5
    const point = map.project([p.point.lat, p.point.lng], zoom)
    const size = map.getSize()
    const side = document.documentElement.dir === 'rtl' ? -1 : 1
    const centre = size.x < 640 ? point.add([0, size.y * 0.25]) : point.add([side * 200, 0])
    map.flyTo(map.unproject(centre, zoom), zoom, { duration })
  }

  const selectSpread = (p: DatedPeople) => {
    setSelectedSpreadId(p.id)
    setSelectedNationId(null)
    setSelectedId(null)
    setSelectedSite(null)
    setSelectedRouteId(null)
    setSearchQuery('')
    flyToSpread(p)
  }

  /** From al-Andalus to China and down to Kilwa; the Americas are one drag to the west. The civilisations need them all. */
  const showOldWorld = (animate: boolean) => {
    mapInstance.current?.fitBounds(world ? [[-40, -105], [62, 176]] : [[-8, -10], [58, 122]], { animate, paddingTopLeft: [10, 120], paddingBottomRight: [10, 20], maxZoom: 5 })
  }

  // Opened from the page about the peoples of today, or from the page about civilisations.
  useEffect(() => {
    if (!spread || !mapReady) return
    const p = dated.find((x) => x.id === spread)
    if (p) flyToSpread(p, 1.5)
    else showOldWorld(false)
  }, [spread, mapReady])

  // Opened from the peoples page: go to that people, or to the whole region.
  useEffect(() => {
    if (!people || !mapReady) return
    const n = nationById.get(people)
    if (n) flyToNation(n, 1.5)
  }, [people, mapReady])

  const flyToProphet = (p: Person | PersonSummary) => {
    setShowProphets(true)
    setSelectedId(p.id)
    setSelectedSite(null)
    setSelectedRouteId(null)
    setSelectedNationId(null)
    setSelectedSpreadId(null)
    setSearchQuery('')
    if (p.topography?.mapCoordinates && mapInstance.current) {
      mapInstance.current.flyTo(
        [p.topography.mapCoordinates.lat, p.topography.mapCoordinates.lng],
        7,
        { duration: 1.2 },
      )
    }
  }

  const flyToSite = (site: SacredSitePin) => {
    setSelectedSite(site)
    setSelectedId(null)
    setSelectedRouteId(null)
    setSelectedNationId(null)
    setSelectedSpreadId(null)
    setSearchQuery('')
    if (mapInstance.current) {
      mapInstance.current.flyTo([site.lat, site.lng], 8, { duration: 1.2 })
    }
  }

  const handleSelectRoute = (r: PropheticRoute) => {
    setSelectedRouteId(r.id)
    setSelectedId(null)
    setSelectedSite(null)
    setSelectedNationId(null)
    setSelectedSpreadId(null)
    setShowRouteList(false)
    setSearchQuery('')

    if (mapInstance.current) {
      import('leaflet').then((leafletModule) => {
        const Leaflet = leafletModule.default || leafletModule
        const bounds = Leaflet.latLngBounds(r.coords)
        mapInstance.current?.fitBounds(bounds, { padding: [50, 50], maxZoom: 8 })
      })
    }
  }

  const flyToWaypoint = (wp: RouteWaypoint) => {
    if (mapInstance.current) {
      mapInstance.current.flyTo([wp.lat, wp.lng], 9, { duration: 1 })
    }
  }

  const resetView = () => {
    setSelectedId(null)
    setSelectedSite(null)
    setSelectedRouteId(null)
    setSelectedNationId(null)
    setSelectedSpreadId(null)
    if (mapInstance.current) {
      mapInstance.current.flyTo([27.0, 39.5], 5, { duration: 1 })
    }
  }

  return (
    <div className={`relative h-full w-full overflow-hidden bg-night ${drawerOpen ? 'map-drawer-open' : ''}`}>
      {/* Leaflet adds its own classes to this element: a className that changes would erase them, and sliding by touch with them */}
      <div ref={mapContainer} className="relative z-0 h-full w-full outline-none" tabIndex={0} />

      {/* Floating Header Controls */}
      <div className={`pointer-events-none absolute inset-x-3 top-3 z-[1050] max-h-[calc(100%-1.5rem)] flex-col gap-2 sm:inset-x-6 sm:top-4 sm:flex ${drawerOpen ? 'hidden' : 'flex'}`}>
        <div className="flex flex-wrap items-center justify-between gap-2.5">
        {/* Style & Layer Toggles */}
        <div className="bg-night-surface/90 backdrop-blur-xl border border-white/15 pointer-events-auto flex items-center gap-1 rounded-full p-1.5 shadow-2xl">
          <button
            type="button"
            onClick={() => setMapStyle('satellite')}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
              mapStyle === 'satellite'
                ? 'bg-gold/30 text-gold-2 shadow-sm'
                : 'text-ink-2 hover:text-ink'
            }`}
          >
            <Compass className="size-3.5" />
            <span>{({ en: 'Satellite', fr: 'Satellite', ar: 'قمر صناعي', es: 'Satélite' } as const)[lang]}</span>
          </button>
          <button
            type="button"
            onClick={() => setMapStyle('dark')}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
              mapStyle === 'dark'
                ? 'bg-gold/30 text-gold-2 shadow-sm'
                : 'text-ink-2 hover:text-ink'
            }`}
          >
            <Sparkles className="size-3.5" />
            <span>{({ en: 'Dark', fr: 'Sombre', ar: 'داكنة', es: 'Oscuro' } as const)[lang]}</span>
          </button>
          <button
            type="button"
            onClick={() => setMapStyle('terrain')}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-all ${
              mapStyle === 'terrain'
                ? 'bg-gold/30 text-gold-2 shadow-sm'
                : 'text-ink-2 hover:text-ink'
            }`}
          >
            <Mountain className="size-3.5" />
            <span>{({ en: 'Terrain', fr: 'Relief', ar: 'تضاريس', es: 'Relieve' } as const)[lang]}</span>
          </button>
        </div>

        {/* Feature Toggles (Sites, Routes, Route Picker) */}
        <div className="bg-night-surface/90 backdrop-blur-xl border border-white/15 pointer-events-auto flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full p-1.5 text-xs shadow-2xl [scrollbar-width:none] [&>button]:shrink-0 [&>button]:whitespace-nowrap">
          <button
            type="button"
            onClick={() => setShowSites((v) => !v)}
            className={`rounded-full px-3 py-1 font-medium transition-colors ${
              showSites ? 'bg-sky-400/20 text-sky-200' : 'text-ink-2 hover:text-ink'
            }`}
            title={tx(lang, 'Show or hide sacred sites', 'Afficher ou masquer les lieux saints', 'إظهار المواقع المقدسة أو إخفاؤها', 'Mostrar u ocultar los lugares sagrados')}
          >
            <MapPin className="me-1 inline size-3" />
            <span>{t('sacredSites')}</span>
            <span className="ms-1.5 rounded-full bg-sky-400/30 px-1.5 py-0.2 text-[0.65rem] font-bold">
              {filteredSites.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setShowRoutes((v) => !v)}
            className={`rounded-full px-3 py-1 font-medium transition-colors ${
              showRoutes ? 'bg-emerald-400/20 text-emerald-200' : 'text-ink-2 hover:text-ink'
            }`}
            title={tx(lang, 'Show or hide routes', 'Afficher ou masquer les itinéraires', 'إظهار المسارات أو إخفاؤها', 'Mostrar u ocultar las rutas')}
          >
            <Navigation className="me-1 inline size-3" />
            <span>{t('missionRoute')}</span>
            <span className="ms-1.5 rounded-full bg-emerald-400/30 px-1.5 py-0.2 text-[0.65rem] font-bold">
              {ROUTES.length}
            </span>
          </button>

          <button
            type="button"
            aria-pressed={showNations}
            onClick={() => {
              setShowNations((v) => !v)
              setSelectedNationId(null)
              setSelectedSpreadId(null)
            }}
            className={`rounded-full px-3 py-1 font-medium transition-colors ${
              showNations ? 'bg-violet-400/20 text-violet-200' : 'text-ink-2 hover:text-ink'
            }`}
            title={tx(lang, 'Show or hide the peoples', 'Afficher ou masquer les peuples', 'إظهار الأقوام أو إخفاؤهم', 'Mostrar u ocultar los pueblos')}
          >
            <Users className="me-1 inline size-3" />
            <span>{t('mapPeoples')}</span>
            <span className="ms-1.5 rounded-full bg-violet-400/30 px-1.5 py-0.2 text-[0.65rem] font-bold">
              {MAPPED_NATIONS.length}
            </span>
          </button>

          <button
            type="button"
            aria-pressed={showSpread}
            onClick={() => {
              setShowSpread((v) => !v)
              setShowProphets(true)
              setSelectedSpreadId(null)
            }}
            className={`rounded-full px-3 py-1 font-medium transition-colors ${
              showSpread ? 'bg-teal-400/20 text-teal-200' : 'text-ink-2 hover:text-ink'
            }`}
            title={
              world
                ? tx(lang, 'Show or hide the civilisations, one place and one date each', 'Afficher ou masquer les civilisations, un lieu et une date chacune', 'إظهار الحضارات أو إخفاؤها، لكل حضارة مكان وتاريخ', 'Mostrar u ocultar las civilizaciones, un lugar y una fecha cada una')
                : tx(lang, 'Show or hide the peoples of today, one place and one date each', 'Afficher ou masquer les peuples d’aujourd’hui, un lieu et une date chacun', 'إظهار شعوب اليوم أو إخفاؤها، لكل شعب مكان وتاريخ', 'Mostrar u ocultar los pueblos de hoy, un lugar y una fecha cada uno')
            }
          >
            <Globe2 className="me-1 inline size-3" />
            <span>{world ? tx(lang, 'Civilisations', 'Civilisations', 'الحضارات', 'Civilizaciones') : t('mapSpread')}</span>
            <span className="ms-1.5 rounded-full bg-teal-400/30 px-1.5 py-0.2 text-[0.65rem] font-bold">
              {dated.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setShowRouteList((v) => !v)}
            className={`rounded-full px-3 py-1 font-medium transition-colors ${
              showRouteList || selectedRouteId
                ? 'bg-gold/30 text-gold-2 shadow-sm'
                : 'text-ink-2 hover:text-ink'
            }`}
            title={tx(lang, 'Browse the prophets’ journeys', 'Parcourir les voyages des prophètes', 'تصفح رحلات الأنبياء', 'Explorar los viajes de los profetas')}
          >
            <Waypoints className="me-1 inline size-3" />
            <span>{t('routesTitle')}</span>
          </button>

          <button
            type="button"
            onClick={resetView}
            className="flex items-center gap-1 rounded-full px-2 py-1 text-ink-3 hover:text-gold transition-colors"
            title={t('resetView')}
          >
            <RotateCcw className="size-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              const svg = buildMapPosterSvg(SACRED_SITES, ROUTES, lang)
              downloadSvgPoster(svg, `shajara-sacred-map-${lang}.svg`)
            }}
            className="flex items-center gap-1 rounded-full px-2 py-1 text-ink-3 hover:text-gold transition-colors"
            aria-label={t('posterSvg')}
            title={t('posterSvg')}
          >
            <Download className="size-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              const svg = buildMapPosterSvg(SACRED_SITES, ROUTES, lang)
              printPosterAsPdf(svg, `${t('brand')} — ${t('posterPdf')}`, lang)
            }}
            className="flex items-center gap-1 rounded-full px-2 py-1 text-ink-3 hover:text-gold transition-colors"
            aria-label={t('posterPdf')}
            title={t('posterPdf')}
          >
            <Printer className="size-3.5" />
          </button>
        </div>
      </div>

      {/* Phones: the filters fold away so the map stays visible */}
      <div className="flex w-full items-start gap-2">
        <button
          type="button"
          onClick={() => setFiltersOpen((v) => !v)}
          aria-expanded={filtersOpen}
          className={`pointer-events-auto flex h-10 shrink-0 items-center gap-1.5 rounded-2xl border px-3 text-xs font-semibold shadow-2xl backdrop-blur-xl transition-colors sm:hidden ${
            filtersOpen ? 'border-gold/50 bg-gold/20 text-gold-2' : 'border-white/15 bg-night-surface/90 text-ink'
          }`}
        >
          <SlidersHorizontal className="size-4 text-gold" aria-hidden="true" />
          {tx(lang, 'Filters', 'Filtres', 'التصفية', 'Filtros')}
        </button>
      {/* Floating Universal Search Widget */}
      <div className="pointer-events-none min-w-0 flex-1 sm:w-72 sm:flex-none">
        <div className="bg-night-surface/90 backdrop-blur-xl border border-white/15 pointer-events-auto relative rounded-2xl p-1.5 shadow-2xl">
          <div className="relative flex items-center">
            <Search className="size-4 absolute start-3 text-ink-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full rounded-xl bg-black/40 py-1.5 ps-9 pe-3 text-xs text-ink placeholder:text-ink-3 focus:outline-none focus:ring-1 focus:ring-gold/50"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute end-2 text-ink-3 hover:text-ink"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          {/* Unified Search Dropdown Results */}
          {hasSearchResults && (
            <div className="mt-2 max-h-72 overflow-y-auto rounded-xl border border-white/10 bg-night-2/95 p-1.5 backdrop-blur shadow-2xl space-y-2">
              {/* Prophets */}
              {searchResults.prophets.length > 0 && (
                <div>
                  <div className="px-2 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-gold">
                    {t('statProphets')}
                  </div>
                  {searchResults.prophets.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => flyToProphet(p)}
                      className="flex w-full items-center justify-between rounded-lg px-2 py-1 text-start text-xs text-ink hover:bg-gold/15 transition-colors"
                    >
                      <span className="font-semibold text-gold-2">{q(pick(p.name))}</span>
                      {lang !== 'ar' && <span lang="ar" className="ar-name text-sm text-gold">{p.name.ar}</span>}
                    </button>
                  ))}
                </div>
              )}

              {/* Sacred Sites */}
              {searchResults.sites.length > 0 && (
                <div className="border-t border-white/5 pt-1.5">
                  <div className="px-2 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-sky-400">
                    {t('sacredSites')}
                  </div>
                  {searchResults.sites.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => flyToSite(s)}
                      className="flex w-full items-center justify-between rounded-lg px-2 py-1 text-start text-xs text-ink hover:bg-sky-400/15 transition-colors"
                    >
                      <span className="font-semibold text-sky-200">{(s.name[lang] ?? s.name.en)}</span>
                      <span className="text-[0.65rem] uppercase text-ink-3">{SITE_TYPE[s.type][lang]}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Routes */}
              {searchResults.routes.length > 0 && (
                <div className="border-t border-white/5 pt-1.5">
                  <div className="px-2 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-emerald-400">
                    {t('routesTitle')}
                  </div>
                  {searchResults.routes.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => handleSelectRoute(r)}
                      className="flex w-full items-center justify-between rounded-lg px-2 py-1 text-start text-xs text-ink hover:bg-emerald-400/15 transition-colors"
                    >
                      <span className="font-semibold text-emerald-200">{(r.name[lang] ?? r.name.en)}</span>
                      {lang !== 'ar' && <span lang="ar" className="ar-name text-xs text-gold">{r.name.ar}</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      </div>

      {/* Floating Filter Bars: Eras & Sacred Site Categories */}
      <div className={`${filtersOpen ? 'flex' : 'hidden'} min-w-0 flex-col items-center gap-2 sm:flex`}>
        {/* Era Filter Bar */}
        <div className="bg-night-surface/90 backdrop-blur-xl border border-white/15 pointer-events-auto flex max-w-full flex-nowrap items-center justify-start gap-1 overflow-x-auto rounded-2xl p-1 shadow-2xl [scrollbar-width:none] sm:max-w-2xl sm:flex-wrap sm:justify-center [&>button]:shrink-0 [&>button]:whitespace-nowrap">
          {ERAS.map((era) => (
            <button
              key={era.id}
              type="button"
              onClick={() => {
                setActiveEra(era.id)
                setShowProphets(true)
              }}
              className={`rounded-xl px-2.5 py-0.5 text-xs transition-colors ${
                activeEra === era.id
                  ? 'border border-gold/40 bg-gold/25 text-gold-2 font-bold shadow-sm'
                  : 'text-ink-2 hover:text-ink hover:bg-white/10'
              }`}
            >
              {(era.label[lang] ?? era.label.en)}
            </button>
          ))}
        </div>

        {/* Sacred Site Category Bar (When Sites Enabled) */}
        {showSites && (
          <div className="bg-night-surface/90 backdrop-blur-xl border border-white/15 pointer-events-auto flex max-w-full flex-nowrap items-center justify-start gap-1 overflow-x-auto rounded-2xl p-1 shadow-2xl text-[0.7rem] [scrollbar-width:none] sm:max-w-xl sm:flex-wrap sm:justify-center [&>button]:shrink-0 [&>button]:whitespace-nowrap">
            <button
              type="button"
              onClick={() => setSiteCategory('all')}
              className={`rounded-lg px-2.5 py-0.5 transition-colors ${
                siteCategory === 'all'
                  ? 'bg-white/20 text-ink font-semibold'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              {t('siteCategoryAll')} ({siteCounts.all})
            </button>
            <button
              type="button"
              onClick={() => setSiteCategory('sanctuary')}
              className={`flex items-center gap-1 rounded-lg px-2.5 py-0.5 transition-colors ${
                siteCategory === 'sanctuary'
                  ? 'bg-amber-400/25 text-amber-200 font-semibold'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              <Landmark className="size-3 text-amber-300" />
              <span>{t('siteCategorySanctuary')}</span> ({siteCounts.sanctuary})
            </button>
            <button
              type="button"
              onClick={() => setSiteCategory('mountain')}
              className={`flex items-center gap-1 rounded-lg px-2.5 py-0.5 transition-colors ${
                siteCategory === 'mountain'
                  ? 'bg-sky-400/25 text-sky-200 font-semibold'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              <Mountain className="size-3 text-sky-300" />
              <span>{t('siteCategoryMountain')}</span> ({siteCounts.mountain})
            </button>
            <button
              type="button"
              onClick={() => setSiteCategory('well')}
              className={`flex items-center gap-1 rounded-lg px-2.5 py-0.5 transition-colors ${
                siteCategory === 'well'
                  ? 'bg-emerald-400/25 text-emerald-200 font-semibold'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              <Droplets className="size-3 text-emerald-300" />
              <span>{t('siteCategoryWell')}</span> ({siteCounts.well})
            </button>
            <button
              type="button"
              onClick={() => setSiteCategory('city')}
              className={`flex items-center gap-1 rounded-lg px-2.5 py-0.5 transition-colors ${
                siteCategory === 'city'
                  ? 'bg-pink-400/25 text-pink-200 font-semibold'
                  : 'text-ink-2 hover:text-ink'
              }`}
            >
              <Castle className="size-3 text-pink-300" />
              <span>{t('siteCategoryCity')}</span> ({siteCounts.city})
            </button>
          </div>
        )}
      </div>
      </div>

      {/* Prophetic Journeys Modal / Dropdown Picker */}
      {showRouteList && (
        <div className="map-card glass-strong absolute inset-x-4 top-28 z-[1100] mx-auto max-w-xl rounded-3xl border border-gold/40 p-4 shadow-2xl backdrop-blur-xl sm:top-32">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Waypoints className="size-4 text-gold" />
              <h3 className="text-sm font-bold text-ink">{t('routesTitle')}</h3>
            </div>
            <button
              type="button"
              onClick={() => setShowRouteList(false)}
              aria-label={tx(lang, 'Close', 'Fermer', 'إغلاق', 'Cerrar')}
              className="rounded-full p-1 text-ink-3 hover:text-ink"
            >
              <X className="size-4" />
            </button>
          </div>
          <div className="mt-3 max-h-[60vh] space-y-2 overflow-y-auto pe-1">
            {ROUTES.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => handleSelectRoute(r)}
                className={`flex w-full flex-col items-start rounded-2xl border p-3 text-start transition-all ${
                  selectedRouteId === r.id
                    ? 'border-gold bg-gold/15 shadow-md'
                    : 'border-white/5 bg-white/[0.02] hover:border-gold/40 hover:bg-white/[0.05]'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="size-3 shrink-0 rounded-full"
                      style={{ backgroundColor: r.color, boxShadow: `0 0 8px ${r.color}` }}
                    />
                    <span className="text-xs font-bold text-ink">{(r.name[lang] ?? r.name.en)}</span>
                  </div>
                  {lang !== 'ar' && <span lang="ar" className="ar-name text-sm text-gold">{r.name.ar}</span>}
                </div>
                <p className="mt-1.5 text-[0.7rem] leading-relaxed text-ink-3 line-clamp-2">
                  <WithQuran text={r.desc[lang] ?? r.desc.en} />
                </p>
                <div className="mt-2 flex items-center justify-between w-full text-[0.65rem] text-ink-3">
                  <span className="rounded-full bg-white/5 px-2 py-0.5 text-gold-2">
                    {r.period[lang] ?? r.period.en}
                  </span>
                  <span>{tx(lang, `${r.stops.length} stops`, `${r.stops.length} étapes`, `المحطات: ${r.stops.length}`, `${r.stops.length} etapas`)}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}


      {/* Selected Route Drawer */}
      {selectedRoute && !selectedPerson && (
        <aside className="map-card glass-strong absolute inset-x-3 bottom-3 z-[1100] flex max-h-[82vh] flex-col overflow-hidden rounded-3xl border border-emerald-400/40 p-4 shadow-2xl sm:inset-x-auto sm:end-6 sm:top-20 sm:bottom-6 sm:w-[420px]">
          <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: selectedRoute.color, boxShadow: `0 0 8px ${selectedRoute.color}` }}
                />
                <span className="text-[0.65rem] font-bold uppercase tracking-wider text-emerald-300">
                  {selectedRoute.period[lang] ?? selectedRoute.period.en}
                </span>
              </div>
              <h3 className="mt-1 text-base font-bold text-ink sm:text-lg">{(selectedRoute.name[lang] ?? selectedRoute.name.en)}</h3>
              {lang !== 'ar' && <p lang="ar" className="ar-name text-xl font-bold text-gold">{selectedRoute.name.ar}</p>}
            </div>
            <button
              type="button"
              aria-label={t('close')}
              onClick={() => setSelectedRouteId(null)}
              className="rounded-full p-1 text-ink-3 hover:bg-white/10 hover:text-ink"
            >
              <X className="size-4" />
            </button>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-ink-2">
            <WithQuran text={selectedRoute.desc[lang] ?? selectedRoute.desc.en} />
          </p>

          {/* Associated Prophet Jump Button */}
          {byId.get(selectedRoute.prophetId) && (
            <div className="mt-3 flex items-center justify-between rounded-xl border border-gold/30 bg-gold/10 p-2.5">
              <div className="flex items-center gap-2">
                <Footprints className="size-4 text-gold" />
                <span className="text-xs font-semibold text-gold-2">
                  {t('relatedProphet')}: {q(pick(byId.get(selectedRoute.prophetId)!.name))}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  const p = byId.get(selectedRoute.prophetId)!
                  setSelectedId(p.id)
                  setSelectedRouteId(null)
                }}
                className="rounded-lg bg-gold/20 px-2 py-1 text-[0.65rem] font-bold text-gold hover:bg-gold/30"
              >
                {t('openProfile')}
              </button>
            </div>
          )}

          {/* Chronological Waypoints List */}
          <div className="mt-4 flex-1 overflow-y-auto pe-1 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold text-gold">
              <div className="flex items-center gap-1.5">
                <Waypoints className="size-3.5" />
                <span>{t('routeWaypoints')}</span>
              </div>
              <span className="text-ink-3 text-[0.7rem]">{selectedRoute.stops.length}</span>
            </div>

            {selectedRoute.stops.map((stop, idx) => {
              const stopMeta = resolveWaypointSource(stop)
              const stopBadge = SOURCE_LEVEL_BADGE[stopMeta.sourceLevel]
              return (
                <div
                  key={idx}
                  className="group relative rounded-2xl border border-white/5 bg-white/[0.02] p-3 transition-colors hover:border-emerald-400/40 hover:bg-white/[0.04]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/20 text-[0.65rem] font-extrabold text-emerald-300">
                        {idx + 1}
                      </span>
                      <span className="text-xs font-bold text-ink">{(stop.name[lang] ?? stop.name.en)}</span>
                    </div>
                    {lang !== 'ar' && <span lang="ar" className="ar-name text-xs text-gold">{stop.name.ar}</span>}
                  </div>

                  <p className="mt-1.5 ps-7 text-[0.7rem] leading-relaxed text-ink-3">
                    <WithQuran text={stop.desc[lang] ?? stop.desc.en} />
                  </p>

                  <div className="mt-2 ps-7 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-1.5 text-[0.62rem]">
                      <span className={`rounded-full border px-2 py-0.5 font-semibold ${stopBadge.colorClass}`}>
                        {stopBadge[lang]}
                      </span>
                      {stop.quranRef && (
                        <span className="rounded bg-white/5 px-1.5 py-0.5 text-sky-300 font-mono">
                          {mapRef(stop.quranRef, lang)}
                        </span>
                      )}
                    </div>
                    <p className="text-[0.65rem] leading-snug text-ink-3">
                      {stopMeta.source[lang] ?? stopMeta.source.en}
                    </p>
                    <div className="flex items-center justify-between text-[0.65rem]">
                      <span className="font-mono text-ink-3">
                        <bdi dir="ltr">{coordText(stop.lat, stop.lng)}</bdi>
                      </span>
                      <button
                        type="button"
                        onClick={() => flyToWaypoint(stop)}
                        className="flex items-center gap-1 text-emerald-300 hover:text-emerald-200 font-medium"
                      >
                        <span>{t('flyToWaypoint')}</span>
                        <Maximize2 className="size-3" />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </aside>
      )}

      {/* Selected People Drawer */}
      {selectedNation && !selectedPerson && !selectedSite && !selectedRoute && (
        <aside className="map-card glass-strong absolute inset-x-3 bottom-3 z-[1100] flex max-h-[60vh] flex-col rounded-3xl border border-violet-400/40 p-5 shadow-2xl sm:inset-x-auto sm:end-6 sm:top-20 sm:bottom-auto sm:max-h-[75vh] sm:w-[400px]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <span className="rounded-full bg-violet-400/20 px-2.5 py-0.5 text-[0.7rem] font-semibold text-violet-200">{q(pick(selectedNation.fateLabel))}</span>
              <h3 className="mt-2 text-lg font-bold text-ink sm:text-xl">{q(pick(selectedNation.name))}</h3>
              {lang !== 'ar' && (
                <p lang="ar" className="ar-name text-2xl font-bold text-gold">
                  {selectedNation.name.ar}
                </p>
              )}
            </div>
            <button
              type="button"
              aria-label={t('close')}
              onClick={() => setSelectedNationId(null)}
              className="rounded-full p-1 text-ink-3 hover:bg-white/10 hover:text-ink"
            >
              <X className="size-4" />
            </button>
          </div>
          <div className="mt-4 min-h-0 flex-1 space-y-4 overflow-y-auto pe-1 text-sm">
            <FactText fact={selectedNation.place} />
            {selectedNation.worship && <FactText fact={selectedNation.worship} />}
            <FactText fact={selectedNation.end} />
            <p className="text-xs text-ink-3">{tx(lang, 'The area is approximate.', 'La zone est approximative.', 'المنطقة تقريبية.', 'La zona es aproximada.')}</p>
          </div>
          <A href={`/peoples#${selectedNation.id}`} className="btn btn-gold mt-4 justify-center text-sm">
            {tx(lang, 'Read their story', 'Lire leur histoire', 'اقرأ قصتهم', 'Leer su historia')}
          </A>
        </aside>
      )}

      {/* Selected People of Today Drawer */}
      {selectedSpread && !selectedPerson && !selectedSite && !selectedRoute && !selectedNation && (
        <aside className="map-card glass-strong absolute inset-x-3 bottom-3 z-[1100] flex max-h-[60vh] flex-col rounded-3xl border border-teal-400/40 p-5 shadow-2xl sm:inset-x-auto sm:end-6 sm:top-20 sm:bottom-auto sm:max-h-[75vh] sm:w-[400px]">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              {selectedSpread.today && (
                <span className={`rounded-full border px-2.5 py-0.5 text-[0.7rem] font-semibold ${SPREAD_OUTCOME[selectedSpread.today.outcome].chip}`}>{q(pick(SPREAD_OUTCOME[selectedSpread.today.outcome].label))}</span>
              )}
              <h3 className="mt-2 text-lg font-bold text-ink sm:text-xl">{q(pick(selectedSpread.name))}</h3>
              <p className="mt-1 text-sm text-teal-200">
                {q(pick(selectedSpread.point.label))} · {q(pick(selectedSpread.point.date))}
              </p>
            </div>
            <button
              type="button"
              aria-label={t('close')}
              onClick={() => setSelectedSpreadId(null)}
              className="rounded-full p-1 text-ink-3 hover:bg-white/10 hover:text-ink"
            >
              <X className="size-4" />
            </button>
          </div>
          <div className="mt-4 min-h-0 flex-1 space-y-4 overflow-y-auto pe-1 text-sm">
            {selectedSpread.today && <ToldText told={selectedSpread.today.arrival} />}
            {selectedSpread.civ && <p className="leading-relaxed text-ink">{q(pick(selectedSpread.civ.line))}</p>}
            <p className="text-xs text-ink-3">{tx(lang, 'One place and one date, not a border.', 'Un lieu et une date, pas une frontière.', 'مكان وتاريخ، لا حدود.', 'Un lugar y una fecha, no una frontera.')}</p>
          </div>
          <A href={`/peoples/${world ? 'world' : 'today'}#${selectedSpread.id}`} className="btn btn-gold mt-4 justify-center text-sm">
            {tx(lang, 'Read more about them', 'En savoir plus sur eux', 'اقرأ المزيد عنهم', 'Leer más sobre ellos')}
          </A>
        </aside>
      )}

      {/* Selected Sacred Site Drawer */}
      {selectedSite && !selectedPerson && (
        <aside className="map-card glass-strong absolute inset-x-3 bottom-3 z-[1100] flex flex-col rounded-3xl border border-sky-400/30 p-5 shadow-2xl sm:inset-x-auto sm:end-6 sm:top-20 sm:bottom-6 sm:w-[380px]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded-full bg-sky-400/20 px-2.5 py-0.5 text-[0.65rem] font-bold text-sky-200 uppercase tracking-wider">
                  {SITE_TYPE[selectedSite.type][lang]}
                </span>
                {(() => {
                  const meta = resolveWaypointSource(selectedSite)
                  const badge = SOURCE_LEVEL_BADGE[meta.sourceLevel]
                  return (
                    <span className={`rounded-full border px-2.5 py-0.5 text-[0.65rem] font-semibold ${badge.colorClass}`}>
                      {badge[lang]}
                    </span>
                  )
                })()}
                {selectedSite.quranRef && (
                  <span className="rounded-full bg-gold/20 px-2 py-0.5 text-[0.65rem] font-mono text-gold-2">
                    {mapRef(selectedSite.quranRef, lang)}
                  </span>
                )}
              </div>
              <h3 className="mt-1.5 text-lg font-bold text-ink sm:text-xl">{(selectedSite.name[lang] ?? selectedSite.name.en)}</h3>
              {lang !== 'ar' && <p lang="ar" className="ar-name text-2xl font-bold text-gold">{selectedSite.name.ar}</p>}
            </div>
            <button
              type="button"
              aria-label={t('close')}
              onClick={() => setSelectedSite(null)}
              className="rounded-full p-1 text-ink-3 hover:bg-white/10 hover:text-ink"
            >
              <X className="size-4" />
            </button>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-ink-2"><WithQuran text={selectedSite.desc[lang] ?? selectedSite.desc.en} /></p>

          {(() => {
            const meta = resolveWaypointSource(selectedSite)
            return (
              <div className="mt-3 space-y-2">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5 text-[0.7rem] leading-relaxed text-ink-2">
                  <div className="flex items-center gap-1.5 font-semibold text-gold-2 mb-1">
                    <ShieldCheck className="size-3.5 text-gold shrink-0" />
                    <span>{({ en: 'Scholarly & Archaeological Source', fr: 'Source académique et archéologique', ar: 'المصدر العلمي والأثري', es: 'Fuente académica y arqueológica' } as const)[lang]}</span>
                  </div>
                  <p><WithQuran text={meta.source[lang] ?? meta.source.en} /></p>
                </div>
                {meta.sourceLevel === 'tradition' && (
                  <div className="rounded-xl border border-amber-400/35 bg-amber-500/10 p-2.5 text-[0.68rem] leading-relaxed text-amber-200 flex items-start gap-2">
                    <AlertTriangle className="size-4 text-amber-300 shrink-0 mt-0.5" />
                    <span>{TRADITION_CAUTION_NOTE[lang] ?? TRADITION_CAUTION_NOTE.en}</span>
                  </div>
                )}
              </div>
            )
          })()}

          {/* Associated Prophet link if present */}
          {selectedSite.prophetId && byId.get(selectedSite.prophetId) && (
            <div className="mt-4 flex items-center justify-between rounded-xl border border-gold/30 bg-gold/10 p-2.5">
              <span className="text-xs font-semibold text-gold-2">
                {t('relatedProphet')}: {q(pick(byId.get(selectedSite.prophetId)!.name))}
              </span>
              <button
                type="button"
                onClick={() => {
                  const p = byId.get(selectedSite.prophetId!)!
                  setSelectedId(p.id)
                  setSelectedSite(null)
                }}
                className="rounded-lg bg-gold/20 px-2 py-1 text-[0.65rem] font-bold text-gold hover:bg-gold/30"
              >
                {t('openProfile')}
              </button>
            </div>
          )}

          <div className="mt-4 flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] p-3 text-xs text-ink-3">
            <span>
              <span className="font-medium text-ink-2">{tx(lang, 'Coordinates:', 'Coordonnées :', 'الإحداثيات:', 'Coordenadas:')}</span> <bdi dir="ltr">{coordText(selectedSite.lat, selectedSite.lng)}</bdi>
            </span>
            <button
              type="button"
              onClick={() => {
                if (mapInstance.current) {
                  mapInstance.current.flyTo([selectedSite.lat, selectedSite.lng], 12, { duration: 1 })
                }
              }}
              className="flex items-center gap-1 text-sky-300 hover:text-sky-200 font-medium"
            >
              <span>{tx(lang, 'Zoom in', 'Zoomer', 'تكبير', 'Acercar')}</span>
              <Maximize2 className="size-3" />
            </button>
          </div>
        </aside>
      )}

      {/* Selected Prophet Detail Drawer */}
      {selectedPerson && (
        <aside className="map-card glass-strong absolute inset-x-3 bottom-3 z-[1100] flex max-h-[82vh] flex-col overflow-hidden rounded-3xl border border-gold/40 shadow-2xl sm:inset-x-auto sm:end-6 sm:top-20 sm:bottom-6 sm:w-[420px]">
          {/* Header Image Scene */}
          <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-night-2">
            <Scene image={selectedPerson.image} sizes="420px" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-night via-night/40 to-transparent" />
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label={tx(lang, 'Close', 'Fermer', 'إغلاق', 'Cerrar')}
              className="absolute end-3 top-3 flex size-8 items-center justify-center rounded-full bg-black/60 text-ink-2 backdrop-blur hover:text-ink"
            >
              <X className="size-4" />
            </button>
            <div className="absolute inset-x-4 bottom-3">
              <p className="ar-name gold-text text-3xl font-bold">{selectedPerson.name.ar}</p>
              <h2 className="text-base font-semibold text-ink">
                {q(pick(selectedPerson.name))}
                {selectedPerson.alt && lang !== 'ar' && (
                  <span className="text-xs text-ink-3 ms-2">· {q(pick(selectedPerson.alt))}</span>
                )}
              </h2>
            </div>
          </div>

          {/* Drawer Body Scroll */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
            {/* Historical Region & Modern Countries */}
            {selectedPerson.topography && (
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 space-y-2">
                <div>
                  <span className="text-[0.65rem] tracking-wider uppercase text-gold font-semibold">
                    {t('region')}
                  </span>
                  <p className="text-ink font-medium">{q(pick(selectedPerson.topography.region))}</p>
                </div>
                <div>
                  <span className="text-[0.65rem] tracking-wider uppercase text-sky-300 font-semibold">
                    {t('modernCountries')}
                  </span>
                  <p className="text-ink-2">{q(pick(selectedPerson.topography.modernCountries))}</p>
                </div>
              </div>
            )}

            {/* Mission Route */}
            {selectedPerson.topography?.missionRoute && (
              <div>
                <h4 className="font-semibold text-gold mb-1">{t('missionRoute')}</h4>
                <p className="text-ink-2 leading-relaxed">{q(pick(selectedPerson.topography.missionRoute))}</p>
              </div>
            )}

            {/* Burial Site */}
            {selectedPerson.topography?.burialSite && (
              <div>
                <h4 className="font-semibold text-gold mb-1">{t('burialSite')}</h4>
                <FactText fact={selectedPerson.topography.burialSite} />
              </div>
            )}

            {/* Sacred Sites List */}
            {selectedPerson.topography?.sacredSites && selectedPerson.topography.sacredSites.length > 0 && (
              <div>
                <h4 className="font-semibold text-gold mb-2">{t('sacredSites')}</h4>
                <ul className="space-y-1.5">
                  {selectedPerson.topography.sacredSites.map((s, idx) => (
                    <li key={idx} className="rounded-xl border border-white/5 bg-white/[0.02] p-2.5">
                      <span className="font-semibold text-ink">{q(pick(s.name))}</span>
                      {s.desc && <p className="text-ink-3 mt-0.5 leading-snug"><WithQuran text={pick(s.desc)} /></p>}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Biography Snippet */}
            {selectedPerson.biography && selectedPerson.biography.length > 0 && (
              <div className="border-t border-white/5 pt-3">
                <h4 className="font-semibold text-gold mb-1">{t('fullBiography')}</h4>
                <p className="text-ink-3 leading-relaxed line-clamp-4">{q(pick(selectedPerson.biography[0]!))}</p>
              </div>
            )}
          </div>

          {/* Drawer Footer Actions */}
          <div className="border-t border-white/10 bg-night-2 p-3 flex items-center justify-between">
            <A
              href={hrefOf({ name: 'person', id: selectedPerson.id })}
              className="btn btn-gold text-xs py-2 px-4"
            >
              <span>{t('openProfile')}</span>
              <ExternalLink className="size-3.5 ms-1" />
            </A>
            <A
              href={hrefOf({ name: 'tree', focus: selectedPerson.id })}
              className="btn btn-ghost text-xs py-2 px-3.5"
            >
              <span>{t('treeView')}</span>
            </A>
          </div>
        </aside>
      )}
    </div>
  )
}
