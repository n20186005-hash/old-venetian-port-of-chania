import type { Locale } from '@/i18n/routing';

type Localized = Record<Locale, string>;
type VisitorInfo = {
  source: string;
  address?: string;
  operator?: Localized;
  operatorSource?: string;
  operatorRole?: Localized;
  hours?: Localized;
  admission?: Localized;
};

const texts = (zh: string, en: string, el: string, de: string, fr: string): Localized => ({ zh, en, el, de, fr });
const city = texts('哈尼亚市政府', 'Municipality of Chania', 'Δήμος Χανίων', 'Stadt Chania', 'Municipalité de La Canée');
const ephorate = texts('哈尼亚古迹管理局', 'Ephorate of Antiquities of Chania', 'Εφορεία Αρχαιοτήτων Χανίων', 'Ephorat für Altertümer Chania', 'Éphorie des antiquités de La Canée');
const municipalityGuide = 'https://www.chaniatourism.gr/monuments/';
const monasteries = 'https://www.visitgreece.gr/experiences/religious-tourism/monasteries/monasteries-in-chania';
const cultureGuide = 'https://www.visitgreece.gr/en/islands/Crete/Chania';
const walkingGuide = 'https://www.discovergreece.com/experiences/walking-tour-chania-old-town';

const diocese = texts('基多尼亚与阿波科罗纳斯教区', 'Diocese of Kydonia and Apokoronas', 'Ιερά Μητρόπολη Κυδωνίας και Αποκορώνου', 'Metropolie Kydonia und Apokoronas', 'Métropole de Kydonia et Apokoronas');
const dioceseSource = 'https://ec-patr.org/entities/iera-kydonias-apokoronoy/';
const beachSource = 'https://www.blueflag.gr/en/node/4075';
const beachManagement = { operator: city, operatorSource: beachSource };

const portFund = texts('哈尼亚市属港口基金会', 'Municipal Port Fund of Chania', 'Δημοτικό Λιμενικό Ταμείο Χανίων', 'Städtischer Hafenfonds Chania', 'Fonds portuaire municipal de La Canée');
const restoration = texts('修复工程', 'Restoration project', 'Έργο αποκατάστασης', 'Restaurierungsprojekt', 'Projet de restauration');
const streetUpkeep = texts('公共道路维护', 'Public street upkeep', 'Συντήρηση δημόσιων δρόμων', 'Unterhalt öffentlicher Straßen', 'Entretien des voies publiques');
const venueOperator = texts('展览场地运营', 'Exhibition venue operator', 'Διαχείριση εκθεσιακού χώρου', 'Betrieb des Ausstellungsorts', 'Gestion du lieu d’exposition');

export const guideLabels = {
  zh: { about: '关于', operator: '管理与维护', route: '游览路线', photo: '拍摄与观察重点', sights: '现场先看什么', toNext: '接着前往', trailhead: '导航至古韦尔内托修道院步道入口' },
  en: { about: 'About', operator: 'Management and upkeep', route: 'Suggested route', photo: 'What to look for and photograph', sights: 'What to look for first', toNext: 'Continue to', trailhead: 'Navigate to the trailhead at Gouverneto Monastery' },
  el: { about: 'Σχετικά με', operator: 'Διαχείριση και συντήρηση', route: 'Προτεινόμενη διαδρομή', photo: 'Σημεία παρατήρησης και φωτογράφισης', sights: 'Τι να δείτε πρώτα', toNext: 'Συνεχίστε προς', trailhead: 'Οδηγίες προς την αρχή του μονοπατιού στη Μονή Γουβερνέτου' },
  de: { about: 'Über', operator: 'Verwaltung und Pflege', route: 'Empfohlene Route', photo: 'Beobachtungs- und Fotopunkte', sights: 'Was Sie zuerst ansehen können', toNext: 'Weiter zu', trailhead: 'Route zum Wanderstart am Kloster Gouverneto' },
  fr: { about: 'À propos de', operator: 'Gestion et entretien', route: 'Itinéraire conseillé', photo: 'Points d’observation et de photo', sights: 'Que voir en premier', toNext: 'Poursuivre vers', trailhead: 'Itinéraire vers le départ du sentier au monastère de Gouverneto' },
};

export const visitorLabels = {
  zh: { address: '地址', operator: '管理或运营主体', hours: '开放时间', admission: '门票', official: '景点与参观信息', directions: '从旧港规划路线', faq: '常见问题' },
  en: { address: 'Address', operator: 'Site operator or authority', hours: 'Opening hours', admission: 'Admission', official: 'Site and visiting information', directions: 'Directions from the harbour', faq: 'Frequently asked questions' },
  el: { address: 'Διεύθυνση', operator: 'Φορέας διαχείρισης', hours: 'Ώρες λειτουργίας', admission: 'Εισιτήριο', official: 'Πληροφορίες για την επίσκεψη', directions: 'Διαδρομή από το λιμάνι', faq: 'Συχνές ερωτήσεις' },
  de: { address: 'Adresse', operator: 'Betreiber oder zuständige Stelle', hours: 'Öffnungszeiten', admission: 'Eintritt', official: 'Informationen zum Besuch', directions: 'Route ab dem Hafen', faq: 'Häufige Fragen' },
  fr: { address: 'Adresse', operator: 'Gestionnaire', hours: 'Horaires', admission: 'Tarifs', official: 'Informations de visite', directions: 'Itinéraire depuis le port', faq: 'Questions fréquentes' },
};

export const visitorInfo: Record<string, VisitorInfo> = {
  lighthouse: { source: municipalityGuide, address: 'Limani, Chania 731 32' },
  'firka-fortress': {
    source: 'https://api.et.gr/apiFEK/2/2026/6405/pdf#page=27',
    address: 'Akti Kountourioti, Chania 731 31',
    operator: ephorate,
    hours: texts('2026 年 11 月至 2027 年 3 月，周一至周五 08:00–15:00，周末关闭。', 'Nov 2026–Mar 2027, Mon–Fri 08:00–15:00. Closed weekends.', 'Νοέ. 2026–Μάρ. 2027, Δευ.–Παρ. 08:00–15:00. Κλειστά τα Σαββατοκύριακα.', 'Nov. 2026–März 2027, Mo–Fr 08:00–15:00. Am Wochenende geschlossen.', 'Nov. 2026–mars 2027, lun.–ven. 8 h–15 h. Fermé le week-end.'),
  },
  'maritime-museum': {
    source: 'https://mar-mus-crete.gr/en/opening-hours-tickets-and-tours/',
    address: 'Akti Kountourioti, Firka Fortress, Chania 731 31',
    operator: texts('克里特海事博物馆', 'Maritime Museum of Crete', 'Ναυτικό Μουσείο Κρήτης', 'Schifffahrtsmuseum von Kreta', 'Musée maritime de Crète'),
    hours: texts('周一至周六 09:00–16:00，15:30 停止入场。周日及公共假日闭馆。', 'Mon–Sat 09:00–16:00, last entry 15:30. Closed Sundays and public holidays.', 'Δευ.–Σάβ. 09:00–16:00, τελευταία είσοδος 15:30. Κλειστά Κυριακές και αργίες.', 'Mo–Sa 09:00–16:00, letzter Einlass 15:30. Sonn- und feiertags geschlossen.', 'Lun.–sam. 09 h–16 h, dernière entrée à 15 h 30. Fermé les dimanches et jours fériés.'),
    admission: texts('普通票 €5，学生票 €4。', 'Standard €5, students €4.', 'Κανονικό 5 €, φοιτητικό 4 €.', 'Regulär 5 €, Studierende 4 €.', 'Plein tarif 5 €, étudiants 4 €.'),
  },
  'yali-mosque': { source: 'https://www.dlx.gr/plirofories-episkepton-chartes/ektheseis-sto-giali-tzamisi/', operator: portFund, operatorRole: venueOperator, address: 'Akti Tompazi, Chania 731 32' },
  'venetian-shipyards': { source: municipalityGuide, operator: city, operatorRole: restoration, operatorSource: 'https://www.chania.gr/enimerosi/nea/arxeia-dt/archeio-dt-2026/dimoprateitai-to-ergo-apokatastasis-ton-epta-enetikon-neorion-to-megalytero-ergo-politistikis-klironomias-stin-istoria-tis-polis/', address: 'Akti Enoseos, Chania 731 32' },
  'etz-hayyim': {
    source: 'https://www.etz-hayyim-hania.org/visitor-information/admission/',
    address: 'Parodos Kondylaki, Chania 731 31',
    operator: texts('埃茨哈伊姆犹太会堂', 'Etz Hayyim Synagogue', 'Συναγωγή Ετζ Χαγίμ', 'Etz-Hayyim-Synagoge', 'Synagogue Etz Hayyim'),
    hours: texts('周一至周四 10:00–16:00，周五 10:00–15:00。周末与希腊公共假日关闭。', 'Mon–Thu 10:00–16:00, Fri 10:00–15:00. Closed weekends and Greek public holidays.', 'Δευ.–Πέμ. 10:00–16:00, Παρ. 10:00–15:00. Κλειστά τα Σαββατοκύριακα και τις ελληνικές αργίες.', 'Mo–Do 10:00–16:00, Fr 10:00–15:00. An Wochenenden und griechischen Feiertagen geschlossen.', 'Lun.–jeu. 10 h–16 h, ven. 10 h–15 h. Fermée le week-end et les jours fériés grecs.'),
    admission: texts('€4，14 岁以下儿童及学生免费。', '€4, free for children under 14 and students.', '4 €, δωρεάν για παιδιά κάτω των 14 και φοιτητές.', '4 €, frei für Kinder unter 14 Jahren und Studierende.', '4 €, gratuit pour les moins de 14 ans et les étudiants.'),
  },
  'trimartyri-cathedral': { source: walkingGuide, address: 'Chalidon, Chania 731 32', operator: diocese, operatorSource: dioceseSource },
  'saint-nicholas': { source: walkingGuide, address: 'Plateia Splantzia, Chania 731 32', operator: diocese, operatorSource: dioceseSource },
  'municipal-market': {
    source: 'https://www.chania.gr/ta-chania-mou/',
    address: 'Plateia Sofokli Venizelou, Chania 731 32',
    operator: city,
  },
  'archaeological-museum': {
    source: 'https://archaeologicalmuseums.culture.gov.gr/en/museum/5df34af3deca5e2d79e8c161/archaeological-museum-of-chania',
    address: '15 Skra, Chalepa, Chania 731 33',
    operator: ephorate,
    hours: texts('11 月至 3 月 08:30–15:30，4 月至 10 月 08:00–20:00。周二闭馆。', 'Nov–Mar 08:30–15:30, Apr–Oct 08:00–20:00. Closed Tuesdays.', 'Νοέ.–Μάρ. 08:30–15:30, Απρ.–Οκτ. 08:00–20:00. Κλειστά την Τρίτη.', 'Nov.–März 08:30–15:30, Apr.–Okt. 08:00–20:00. Dienstags geschlossen.', 'Nov.–mars 8 h 30–15 h 30, avr.–oct. 8 h–20 h. Fermé le mardi.'),
    admission: texts('普通票 €15。', 'Standard €15.', 'Κανονικό 15 €.', 'Regulär 15 €.', 'Plein tarif 15 €.'),
  },
  'venizelos-house': {
    source: 'https://www.venizelos-foundation.gr/en/museums/museum-venizelos-residence/opening-hours/',
    address: 'Elena Venizelou Square, Chalepa, Chania 731 33',
    operator: texts('埃莱夫塞里奥斯·K. 韦尼泽洛斯国家研究基金会', 'National Research Foundation “Eleftherios K. Venizelos”', 'Εθνικό Ίδρυμα «Ελευθέριος Κ. Βενιζέλος»', 'Nationale Forschungsstiftung „Eleftherios K. Venizelos“', 'Fondation nationale de recherche « Elefthérios K. Venizélos »'),
    hours: texts('6–9 月周二至周五 10:00–20:00，周末 10:00–18:00。10–5 月周二至周五 10:30–17:30，周末 11:00–16:00。周一闭馆，闭馆前 30 分钟停止入场。', 'Jun–Sep Tue–Fri 10:00–20:00, weekends 10:00–18:00. Oct–May Tue–Fri 10:30–17:30, weekends 11:00–16:00. Closed Mondays. Last entry 30 minutes before closing.', 'Ιούν.–Σεπ. Τρ.–Παρ. 10:00–20:00, Σαβ.–Κυρ. 10:00–18:00. Οκτ.–Μάιος Τρ.–Παρ. 10:30–17:30, Σαβ.–Κυρ. 11:00–16:00. Κλειστά Δευτέρα. Τελευταία είσοδος 30 λεπτά πριν το κλείσιμο.', 'Juni–Sept. Di–Fr 10:00–20:00, Sa–So 10:00–18:00. Okt.–Mai Di–Fr 10:30–17:30, Sa–So 11:00–16:00. Mo geschlossen. Letzter Einlass 30 Minuten vor Schließung.', 'Juin–sept. mar.–ven. 10 h–20 h, sam.–dim. 10 h–18 h. Oct.–mai mar.–ven. 10 h 30–17 h 30, sam.–dim. 11 h–16 h. Fermé le lundi. Dernière entrée 30 minutes avant la fermeture.'),
    admission: texts('普通票 €7，优惠票 €4。', 'Standard €7, reduced €4.', 'Κανονικό 7 €, μειωμένο 4 €.', 'Regulär 7 €, ermäßigt 4 €.', 'Plein tarif 7 €, réduit 4 €.'),
  },
  'venizelos-tombs': { source: municipalityGuide, operator: city, operatorSource: 'https://www.chania.gr/enimerosi/nea/arxeia-dt/arxeiodt-2016/tafoivenizelou/', address: 'Profitis Ilias, Chania' },
  tabakaria: { source: 'https://www.discovergreece.com/experiences/neighbourhood-walk-chania', address: 'Chalepa, Chania' },
  'koum-kapi': { source: cultureGuide, operator: city, operatorRole: streetUpkeep, operatorSource: 'https://www.chania.gr/enimerosi/nea/arxeia-dt/arxeiodt-2024/koumkapi10102024/', address: 'Akti Miaouli, Chania 731 32' },
  'nea-chora': { ...beachManagement, source: 'https://www.chaniatourism.gr/beach/nea-chora/', address: 'Akti Papanikoli, Chania 731 31' },
  'municipal-garden': { source: municipalityGuide, operator: city, address: 'Andrea Papandreou, Chania' },
  'byzantine-collection': {
    source: 'https://archaeologicalmuseums.gr/en/museum/5df34af3deca5e2d79e8c160/byzantine-and-post-byzantine-collection-of-chania',
    address: '78 Theotokopoulou, Chania 731 31',
    operator: ephorate,
    hours: texts('08:30–15:30，周二闭馆。', '08:30–15:30, closed Tuesdays.', '08:30–15:30, κλειστά την Τρίτη.', '08:30–15:30, dienstags geschlossen.', '8 h 30–15 h 30, fermé le mardi.'),
    admission: texts('普通票 €5。', 'Standard €5.', 'Κανονικό 5 €.', 'Regulär 5 €.', 'Plein tarif 5 €.'),
  },
  'agios-fragkiskos': { source: walkingGuide, operator: ephorate, operatorSource: 'https://www.culture.gov.gr/el/information/SitePages/viewcontest.aspx?documentID=184774', address: 'Chalidon, Chania 731 32' },
  sabbionara: { source: municipalityGuide, address: 'Akti Miaouli, Chania 731 32' },
  kydonia: { source: 'https://www.hh.gr/en/destinations/kydonia/', operator: ephorate, address: 'Kanevaro, Kastelli, Chania 731 32' },
  'agii-apostoli': { operator: city, operatorSource: 'https://www.blueflag.gr/el/beach/ag-apostoloi-1', source: 'https://www.greeka.com/crete/chania/beaches/agioi-apostoloi/', address: 'Agioi Apostoloi, Chania' },
  'golden-beach': { ...beachManagement, source: 'https://www.chaniatourism.gr/beach/chryssi-akti/', address: 'Chrissi Akti, Chania' },
  kalathas: { ...beachManagement, source: 'https://www.chaniatourism.gr/beach/kalathas/', address: 'Kalathas, Akrotiri, Chania' },
  stavros: { ...beachManagement, source: 'https://www.chaniatourism.gr/beach/stavros/', address: 'Stavros, Akrotiri, Chania' },
  'seitan-limania': { source: 'https://www.chaniatourism.gr/beach/seitan-limania-agios-stefanos/', address: 'Seitan Limania, Akrotiri, Chania' },
  marathi: { ...beachManagement, source: 'https://www.chaniatourism.gr/beach/marathi/', address: 'Marathi, Akrotiri, Chania' },
  'agia-triada': { source: monasteries, address: 'Moni Agias Triados, Akrotiri, Chania 731 00' },
  gouverneto: { source: 'https://www.chaniatourism.gr/church-monastery/gouverneto-monastery-or-lady-of-angels/', address: 'Moni Gouvernetou, Akrotiri, Chania' },
  katholiko: { source: monasteries, address: 'Avlaki Gorge, Akrotiri, Chania' },
  aptera: {
    source: 'https://www.hh.gr/en/destinations/aptera/',
    address: 'Megala Chorafia, Souda 730 03',
    operator: ephorate,
    hours: texts('周二关闭。11 月至 3 月 08:30–15:30，4 月至 8 月 08:00–20:00，9–10 月分阶段提早闭园。', 'Closed Tuesdays. Nov–Mar 08:30–15:30, Apr–Aug 08:00–20:00, earlier closing in stages in Sep–Oct.', 'Κλειστά την Τρίτη. Νοέ.–Μάρ. 08:30–15:30, Απρ.–Αύγ. 08:00–20:00. Σεπ.–Οκτ. σταδιακά νωρίτερο κλείσιμο.', 'Dienstags geschlossen. Nov.–März 08:30–15:30, Apr.–Aug. 08:00–20:00. Im Sept.–Okt. schrittweise früherer Schluss.', 'Fermé le mardi. Nov.–mars 8 h 30–15 h 30, avr.–août 8 h–20 h. En sept.–oct., fermeture progressivement avancée.'),
    admission: texts('普通票 €10，优惠票 €5。', 'Standard €10, reduced €5.', 'Κανονικό 10 €, μειωμένο 5 €.', 'Regulär 10 €, ermäßigt 5 €.', 'Plein tarif 10 €, réduit 5 €.'),
  },
  'botanical-park': {
    source: 'https://www.botanical-park.com/faqs/',
    address: 'Fournes, Chania 730 05',
    hours: texts('园方公布 09:00 开园，日落前 2 小时停止入场。出发前查看当季公告。', 'The park lists opening from 09:00 and last entry two hours before sunset. Check the seasonal notice before leaving.', 'Το πάρκο αναφέρει άνοιγμα στις 09:00 και τελευταία είσοδο δύο ώρες πριν τη δύση. Δείτε την εποχική ανακοίνωση πριν φύγετε.', 'Der Park gibt 09:00 Uhr als Öffnung und zwei Stunden vor Sonnenuntergang als letzten Einlass an. Prüfen Sie vorher die Saisonhinweise.', 'Le parc indique une ouverture à 9 h et une dernière entrée deux heures avant le coucher du soleil. Consultez l’annonce saisonnière avant de partir.'),
    admission: texts('12 岁以上 €8，6–12 岁 €4，6 岁以下由成人陪同免费。', 'Over 12 €8, ages 6–12 €4, under 6 free with an adult.', 'Άνω των 12 ετών 8 €, 6–12 ετών 4 €, κάτω των 6 δωρεάν με ενήλικα.', 'Über 12 Jahre 8 €, 6–12 Jahre 4 €, unter 6 in Begleitung kostenlos.', 'Plus de 12 ans 8 €, 6–12 ans 4 €, moins de 6 ans gratuit avec un adulte.'),
  },
  theriso: { source: cultureGuide, address: 'Theriso, Chania' },
  'souda-cemetery': {
    source: 'https://militarytourism.warmuseum.gr/en/attractions/allied-military-cemetery-souda-bay',
    address: 'Mavridaki, Souda, Chania',
    operator: texts('英联邦战争墓地委员会', 'Commonwealth War Graves Commission', 'Επιτροπή Πολεμικών Τάφων της Κοινοπολιτείας', 'Commonwealth War Graves Commission', 'Commission des sépultures de guerre du Commonwealth'),
  },
};
