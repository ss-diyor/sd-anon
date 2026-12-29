// Foydalanuvchi javob kutayotganda ko'radigan ma'lumotlar. Matnlar oddiy matn, HTML emas.
// Odamlar ularni ro'yxatdagi tartib bo'yicha ko'radi.

export const HISTORY = [
  "“Algoritm” so'zi buyuk olim Al-Xorazmiy ismining lotincha “Algoritmi” shaklidan kelib chiqqan.",
  "1437-yilda Mirzo Ulug'bek yulduz yilining uzunligini 365 kun 6 soat 10 daqiqa 8 soniya deb hisoblagan. Xatosi bir daqiqaga ham yetmaydi.",
  "Tarixda birinchi pochta markasi “Qora penni” 1840-yil 1-mayda Buyuk Britaniyada chiqarilgan.",
  "Abu Rayhon Beruniy tog' balandligini o'lchash orqali Yerning radiusini hisoblash usulini o'ylab topgan.",
  "Shaxmatning eng qadimgi ma'lum ajdodi, chaturanga, qariyb 1500 yil oldin Hindistonda o'ynalgan.",
  "“Ipak yo'li” atamasi unchalik qadimiy emas: uni 1877-yilda nemis geografi Ferdinand fon Rixtgofen ommalashtirgan.",
  "“Algebra” so'zi arabcha “al-jabr”dan olingan. Al-Xorazmiy bu so'zni IX asrda yozgan mashhur asari nomida ishlatgan.",
  "Aka-uka Raytlar samolyotining ilk parvozi atigi 12 soniya davom etgan va samolyot 37 metr uchgan.",
  "Ibn Sinoning “Tib qonunlari” asari Yevropada XVIII asrgacha tibbiyot darsligi sifatida ishlatilgan.",
  "Kleopatra yashagan davr Xufu ehromi qurilishidan ko'ra insonning Oyga qadam qo'yishiga yaqinroq bo'lgan.",
  "Afrosiyobdagi VII asrga oid mashhur devoriy suratlar 1965-yilda, yo'l qurilishi paytida topilgan.",
  "Bizgacha yetib kelgan eng qadimgi fotosurat 1827-yilda olingan. Uni fransuz ixtirochisi Nisefor Nyeps o'z uyining derazasidan tushirgan.",
  "Buxorodagi Somoniylar maqbarasi X asrda qurilgan. U asrlar davomida qum-loy ostida qolib ketgan va XX asrda qazib ochilgan.",
  "Mariya Kyuri ikki xil fan sohasida Nobel mukofotini olgan: 1903-yilda fizika, 1911-yilda kimyo bo'yicha.",
  "Alisher Navoiy “Muhokamat ul-lug'atayn” asarini 1499-yilda yakunlagan. Unda turkiy tilning boyligi va nafisligini himoya qilgan.",
  "1896-yilda Afinada o'tgan birinchi zamonaviy Olimpiya o'yinlarida bor-yo'g'i 14 ta davlatdan 241 nafarga yaqin sportchi qatnashgan.",
  "Buxorodagi Minorai Kalon 1127-yilda qurilgan, balandligi 45,6 metr.",
  "Oksfordda 1096-yildayoq dars berilgan. Asteklarning poytaxti Tenochtitlan esa 1325-yilda barpo etilgan.",
  "Rivoyatga ko'ra, islom olamida qog'oz ishlab chiqarish ilk bor VIII asrda Samarqandda yo'lga qo'yilgan.",
  "“Voyajer” kosmik apparatlari 1977-yildan beri Yerdan salom olib ketmoqda: ulardagi oltin plastinkaga 55 tilda salomlashuv yozilgan.",
  "Bobur “Boburnoma”ni o'z ona tilida, chig'atoy turkiysida yozgan.",
  "Yunonistonning Antikitera oroli yaqinida 1901-yilda topilgan mexanizm miloddan avvalgi II asrda yasalgan. U osmon jismlari harakatini hisoblab bergan.",
  "Ulug'bek madrasasi 1417–1420-yillarda Registonda qurilgan. Mirzo Ulug'bek u yerga ko'plab matematik va astronomlarni taklif qilgan.",
  "Misr iyerogliflarining siri 1822-yilda ochilgan: fransuz olimi Shampolyon ularning ham tovush, ham ma'no bildirishini ko'rsatgan.",
  "Nol soni bilan ishlash qoidalarini VII asrda hind matematigi Brahmagupta bayon qilgan.",
  "Xivadagi Ichan-qal'a 1990-yildan beri YUNESKOning Butunjahon merosi ro'yxatida.",
  "Islandiya parlamenti Alting 930-yilda tashkil topgan. U dunyodagi eng qadimgi parlament hisoblanadi.",
  "Marokashdagi Al-Qaraviyyin dunyodagi eng qadimgi universitetlardan biri. Uni IX asrda Fotima al-Fihriya ismli ayol masjid sifatida qurdirgan.",
  "Gutenberg Bibliyasi 1455-yil atrofida chop etilgan. Uning 49 ta nusxasi bizgacha yetib kelgan.",
  "Xufu ehromi 3700 yildan ortiq vaqt davomida dunyodagi eng baland inshoot bo'lib turgan.",
];

// photo: rasm fayl sifatida yuboriladi. Faqat public domain rasmlar uchun (hozirgilari Wikimedia Commons'dan).
//   key o'zgarmasligi kerak: Telegram'ga bir marta yuklangan rasm shu nom bilan eslab qolinadi.
// link: rasm o'rniga shu sahifaning havolasi va ko'rinishi chiqadi. Mualliflik huquqi hali
//   amalda bo'lgan asarlar uchun, masalan Dali (1989-yilda vafot etgan).
export const ART = [
  {
    key: "starry", title: "Yulduzli tun", author: "Vinsent van Gog", year: "1889",
    text: "Osmon rassom davolanayotgan shifoxona derazasidan ko'rinadi, qishloqni esa u tasavvuridan qo'shgan.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/VanGogh-starry_night_ballance1.jpg/1280px-VanGogh-starry_night_ballance1.jpg",
  },
  {
    title: "Xotiraning doimiyligi", author: "Salvador Dali", year: "1931",
    text: "Erib oqayotgan soatlar ko'pincha vaqtning nisbiyligi ramzi deb talqin qilinadi. Asar 1934-yildan beri Nyu-Yorkdagi MoMA muzeyida.",
    link: "https://en.wikipedia.org/wiki/The_Persistence_of_Memory",
  },
  {
    key: "sherdor", title: "Registondagi Sherdor madrasasi", author: "Vasiliy Vereshchagin", year: "1869–1870",
    text: "1619–1636-yillarda qurilgan madrasaning XIX asrdagi ko'rinishi.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/%D0%9C%D0%B5%D0%B4%D1%80%D0%B5%D1%81%D0%B5_%D0%A8%D0%B8%D1%80-%D0%94%D0%BE%D1%80_%D0%BD%D0%B0_%D0%BF%D0%BB%D0%BE%D1%89%D0%B0%D0%B4%D0%B8_%D0%A0%D0%B5%D0%B3%D0%B8%D1%81%D1%82%D0%B0%D0%BD_%D0%B2_%D0%A1%D0%B0%D0%BC%D0%B0%D1%80%D0%BA%D0%B0%D0%BD%D0%B4%D0%B5.jpg/1280px-%D0%9C%D0%B5%D0%B4%D1%80%D0%B5%D1%81%D0%B5_%D0%A8%D0%B8%D1%80-%D0%94%D0%BE%D1%80_%D0%BD%D0%B0_%D0%BF%D0%BB%D0%BE%D1%89%D0%B0%D0%B4%D0%B8_%D0%A0%D0%B5%D0%B3%D0%B8%D1%81%D1%82%D0%B0%D0%BD_%D0%B2_%D0%A1%D0%B0%D0%BC%D0%B0%D1%80%D0%BA%D0%B0%D0%BD%D0%B4%D0%B5.jpg",
  },
  {
    key: "pearl", title: "Marvarid sirg'ali qiz", author: "Yan Vermeer", year: "taxminan 1665",
    text: "1881-yilda bu asar kimoshdi savdosida atigi ikki guldenga sotilgan.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/1665_Girl_with_a_Pearl_Earring.jpg/1280px-1665_Girl_with_a_Pearl_Earring.jpg",
  },
  {
    key: "wave", title: "Kanagavadagi katta to'lqin", author: "Katsusika Xokusay", year: "1831",
    text: "To'lqin ortidagi kichkina qorli cho'qqi — Fudzi tog'i.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Tsunami_by_hokusai_19th_century.jpg/1280px-Tsunami_by_hokusai_19th_century.jpg",
  },
  {
    title: "Fillarni aks ettirgan oqqushlar", author: "Salvador Dali", year: "1937",
    text: "Suvga diqqat bilan qarang: oqqushlar va daraxtlarning aksi fillarga aylanadi.",
    link: "https://en.wikipedia.org/wiki/Swans_Reflecting_Elephants",
  },
  {
    key: "almond", title: "Gullagan bodom", author: "Vinsent van Gog", year: "1890",
    text: "Rassom bu asarni yangi tug'ilgan jiyani sharafiga chizgan. Bolaga uning ismini qo'yishgan edi.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Vincent_van_Gogh_-_Almond_blossom_-_Google_Art_Project.jpg/1280px-Vincent_van_Gogh_-_Almond_blossom_-_Google_Art_Project.jpg",
  },
  {
    key: "behzod", title: "Xavarnaq qasrining qurilishi", author: "Kamoliddin Behzod", year: "taxminan 1494–1495",
    text: "Behzod Hirotdagi saroy ustaxonasiga rahbarlik qilgan. Bu miniatyurada u oddiy quruvchilarning ishini tasvirlagan.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Kamal-ud-din_Bihzad_-_Construction_of_the_fort_of_Kharnaq.jpg/1280px-Kamal-ud-din_Bihzad_-_Construction_of_the_fort_of_Kharnaq.jpg",
  },
  {
    key: "mona", title: "Mona Liza", author: "Leonardo da Vinchi", year: "XVI asr boshi",
    text: "1911-yilda asar Luvrdan o'g'irlangan va ikki yil o'g'rining uyida turgan. Uning shuhratiga bu voqea ham hissa qo'shgan.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/1280px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg",
  },
  {
    title: "Sferalar Galateyasi", author: "Salvador Dali", year: "1952",
    text: "Dali rafiqasi Galaning portretini havoda muallaq turgan sharlardan yig'gan.",
    link: "https://en.wikipedia.org/wiki/Galatea_of_the_Spheres",
  },
  {
    key: "dnepr", title: "Dneprdagi oydin kecha", author: "Arxip Kuinji", year: "1880",
    text: "Oy nuri shunchalik jonli chiqqanki, ko'rgazmaga kelganlar surat ortiga chiroq yashirilgan deb o'ylashgan.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Kuindzhi_Moonlit_night_on_the_Dnieper_1880_grm_x2.jpg/1280px-Kuindzhi_Moonlit_night_on_the_Dnieper_1880_grm_x2.jpg",
  },
  {
    key: "watch", title: "Tungi soqchilar", author: "Rembrandt", year: "1642",
    text: "Aslida bu tun manzarasi emas: vaqt o'tib qoraygan lok sababli asar shunday nom olgan.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/La_ronda_de_noche%2C_por_Rembrandt_van_Rijn.jpg/1280px-La_ronda_de_noche%2C_por_Rembrandt_van_Rijn.jpg",
  },
  {
    key: "lilies", title: "Suv nilufarlari", author: "Klod Mone", year: "1906",
    text: "Mone o'z bog'idagi nilufarlarni 250 ga yaqin suratda tasvirlagan.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Claude_Monet_-_Water_Lilies_-_1906%2C_Ryerson.jpg/1280px-Claude_Monet_-_Water_Lilies_-_1906%2C_Ryerson.jpg",
  },
  {
    title: "Omar-telefon", author: "Salvador Dali", year: "1938",
    text: "Go'shagi o'rnida omar turgan haqiqiy telefon. Dali uni ingliz shoiri Edvard Jeyms uchun yaratgan.",
    link: "https://www.tate.org.uk/art/artworks/dali-lobster-telephone-t03257",
  },
  {
    key: "amir", title: "Buxoro amiri Olimxon", author: "Sergey Prokudin-Gorskiy", year: "1911",
    text: "Bu bo'yalgan surat emas, haqiqiy rangli fotosurat: kadr qizil, yashil va ko'k filtrlar orqali uch marta olingan.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Prokudin-Gorskii-19.jpg/1280px-Prokudin-Gorskii-19.jpg",
  },
  {
    key: "fog", title: "Tuman dengizi uzra sayyoh", author: "Kaspar David Fridrix", year: "taxminan 1818",
    text: "Sayyoh bizga orqasi bilan turibdi, shuning uchun manzaraga u bilan birga qaraymiz.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Caspar_David_Friedrich_-_Wanderer_above_the_Sea_of_Fog.jpeg/1280px-Caspar_David_Friedrich_-_Wanderer_above_the_Sea_of_Fog.jpeg",
  },
  {
    key: "impression", title: "Taassurot. Quyosh chiqishi", author: "Klod Mone", year: "1872",
    text: "Impressionizm oqimi o'z nomini aynan shu asardan olgan.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Monet_-_Impression%2C_Sunrise.jpg/1280px-Monet_-_Impression%2C_Sunrise.jpg",
  },
  {
    title: "Narsissning o'zgarishi", author: "Salvador Dali", year: "1937",
    text: "Chapda ko'l bo'yida engashgan Narsiss, o'ngda esa uning qomatini takrorlagan, tuxum ushlagan tosh qo'l.",
    link: "https://en.wikipedia.org/wiki/Metamorphosis_of_Narcissus",
  },
  {
    key: "bears", title: "Qarag'ayzorda tong", author: "Ivan Shishkin", year: "1889",
    text: "O'rmonni Shishkin chizgan, ayiqlarni esa rassom Konstantin Savitskiy qo'shgan.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Utro_v_sosnovom_lesu.jpg/1280px-Utro_v_sosnovom_lesu.jpg",
  },
  {
    key: "athens", title: "Afina maktabi", author: "Rafael", year: "1509–1511",
    text: "Markazda Aflotun va Arastu turibdi. Aflotun Leonardo da Vinchiga o'xshatib chizilgan deb hisoblanadi.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg/1280px-%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg",
  },
  {
    key: "cafe", title: "Tungi kafe ayvoni", author: "Vinsent van Gog", year: "1888",
    text: "Rassom bu tunni qora bo'yoqsiz tasvirlaganini xatida yozgan.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Van_Gogh_-_Terrace_of_a_Caf%C3%A9_at_Night_%28Place_du_Forum%29_1888.jpg/1280px-Van_Gogh_-_Terrace_of_a_Caf%C3%A9_at_Night_%28Place_du_Forum%29_1888.jpg",
  },
  {
    title: "Chupa Chups logotipi", author: "Salvador Dali", year: "1969",
    text: "Mashhur konfetning logotipini ham aynan Dali chizgan.",
    link: "https://en.wikipedia.org/wiki/Chupa_Chups",
  },
  {
    key: "meninas", title: "Las-Meninas", author: "Diyego Velaskes", year: "1656",
    text: "Orqadagi ko'zguga qarang: unda qirol va qirolichaning aksi ko'rinadi.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Las_Meninas%2C_by_Diego_Vel%C3%A1zquez%2C_from_Prado_in_Google_Earth.jpg/1280px-Las_Meninas%2C_by_Diego_Vel%C3%A1zquez%2C_from_Prado_in_Google_Earth.jpg",
  },
  {
    key: "hare", title: "Yosh quyon", author: "Albrext Dyurer", year: "1502",
    text: "Quyonning ko'zlarida deraza aksi ham chizilgan.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Albrecht_D%C3%BCrer_-_Hare%2C_1502_-_Google_Art_Project.jpg/1280px-Albrecht_D%C3%BCrer_-_Hare%2C_1502_-_Google_Art_Project.jpg",
  },
  {
    key: "shower", title: "Sin-Oxasi ko'prigi uzra jala", author: "Utagava Xirosige", year: "1857",
    text: "Keyinchalik Van Gog bu asarning moybo'yoqdagi nusxasini chizgan.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Utagawa_Hiroshige_-_Evening_Shower_at_Atake_and_the_Great_Bridge.jpg/1280px-Utagawa_Hiroshige_-_Evening_Shower_at_Atake_and_the_Great_Bridge.jpg",
  },
  {
    title: "Fillar", author: "Salvador Dali", year: "1948",
    text: "Odatda og'ir va kuchli deb bilinadigan fillar bu yerda ingichka, juda uzun oyoqlarda yuradi.",
    link: "https://en.wikipedia.org/wiki/The_Elephants",
  },
  {
    key: "kiss", title: "Bo'sa", author: "Gustav Klimt", year: "1907–1908",
    text: "Asarda moybo'yoq bilan birga oltin, kumush va platina ishlatilgan.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg/1280px-The_Kiss_-_Gustav_Klimt_-_Google_Cultural_Institute.jpg",
  },
  {
    key: "hunters", title: "Qordagi ovchilar", author: "Piter Breygel", year: "1565",
    text: "Yil fasllariga bag'ishlangan turkumdan. Uzoqda, muzlagan ko'lda odamlar konki uchmoqda.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Pieter_Bruegel_the_Elder_-_Hunters_in_the_Snow_%28Winter%29_-_Google_Art_Project.jpg/1280px-Pieter_Bruegel_the_Elder_-_Hunters_in_the_Snow_%28Winter%29_-_Google_Art_Project.jpg",
  },
  {
    key: "astronomer", title: "Astronom", author: "Yan Vermeer", year: "1668",
    text: "Olim osmon globusiga qarab turibdi, stolidagi kitob ham astronomiyaga oid haqiqiy nashr.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Johannes_Vermeer_-_The_Astronomer_-_1668.jpg/1280px-Johannes_Vermeer_-_The_Astronomer_-_1668.jpg",
  },
  {
    title: "Xotira doimiyligining yemirilishi", author: "Salvador Dali", year: "1954",
    text: "Dali mashhur soatli asarini 23 yildan keyin qayta chizgan. Bu safar manzarani suv bosgan.",
    link: "https://en.wikipedia.org/wiki/The_Disintegration_of_the_Persistence_of_Memory",
  },
  {
    key: "jatte", title: "Grand-Jatt orolida yakshanba", author: "Jorj Syora", year: "1884–1886",
    text: "Rassom ranglarni mayda nuqtalar bilan qo'ygan, uzoqdan qaraganda ular yaxlit tusga aylanadi.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/A_Sunday_on_La_Grande_Jatte%2C_Georges_Seurat%2C_1884.jpg/1280px-A_Sunday_on_La_Grande_Jatte%2C_Georges_Seurat%2C_1884.jpg",
  },
  {
    key: "ninth", title: "To'qqizinchi to'lqin", author: "Ivan Ayvazovskiy", year: "1850",
    text: "Dengizchilar iborasiga ko'ra, to'lqinlar birin-ketin kattalashib boradi va oxirida eng ulkani keladi.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Hovhannes_Aivazovsky_-_The_Ninth_Wave_-_Google_Art_Project.jpg/1280px-Hovhannes_Aivazovsky_-_The_Ninth_Wave_-_Google_Art_Project.jpg",
  },
  {
    key: "ermine", title: "Oqsuvsarli xonim", author: "Leonardo da Vinchi", year: "taxminan 1489–1491",
    text: "Leonardo chizgan ayollar portretidan bizgacha faqat to'rttasi yetib kelgan, bu shulardan biri.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Lady_with_an_Ermine_-_Leonardo_da_Vinci_%28adjusted_levels%29.jpg/1280px-Lady_with_an_Ermine_-_Leonardo_da_Vinci_%28adjusted_levels%29.jpg",
  },
  {
    title: "Dali teatr-muzeyi", author: "Salvador Dali", year: "1974",
    text: "Figerasdagi eski teatr o'rnida Dalining o'zi yaratgan muzey. U buni “ulkan syurrealistik buyum” deb atagan.",
    link: "https://www.salvador-dali.org/en/museums/dali-theatre-museum-in-figueres/",
  },
  {
    key: "sunflowers", title: "Kungaboqarlar", author: "Vinsent van Gog", year: "1888",
    text: "Van Gog do'sti Pol Gogen keladigan xonani kungaboqar suratlari bilan bezagan.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Vincent_Willem_van_Gogh_127.jpg/1280px-Vincent_Willem_van_Gogh_127.jpg",
  },
  {
    key: "arnolfini", title: "Arnolfinilar portreti", author: "Yan van Eyk", year: "1434",
    text: "Devordagi ko'zgu tepasida rassom “Yan van Eyk shu yerda bo'lgan, 1434” deb yozib qo'ygan.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/The_Arnolfini_portrait_%281434%29.jpg/1280px-The_Arnolfini_portrait_%281434%29.jpg",
  },
  {
    key: "gleaners", title: "Boshoq teruvchilar", author: "Jan-Fransua Mille", year: "1857",
    text: "O'rimdan keyin dalada qolgan boshoqlarni terayotgan uch dehqon ayol.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Jean-Fran%C3%A7ois_Millet_-_Gleaners_-_Google_Art_Project_2.jpg/1280px-Jean-Fran%C3%A7ois_Millet_-_Gleaners_-_Google_Art_Project_2.jpg",
  },
  {
    key: "whistler", title: "Uistlerning onasi", author: "Jeyms Uistler", year: "1871",
    text: "Uistler onasini tik turgan holda chizmoqchi bo'lgan, lekin uzoq turish unga og'irlik qilgan.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Whistlers_Mother_high_res.jpg/1280px-Whistlers_Mother_high_res.jpg",
  },
  {
    key: "galette", title: "Mulen de la Galettdagi bal", author: "Ogyust Renuar", year: "1876",
    text: "Parijning Monmartr dahasidagi odatiy yakshanba kuni tasvirlangan.",
    photo: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Renoir%2C_Pierre-Auguste_-_Dance_at_Le_Moulin_de_la_Galette%2C_1876.jpg/1280px-Renoir%2C_Pierre-Auguste_-_Dance_at_Le_Moulin_de_la_Galette%2C_1876.jpg",
  },
];
