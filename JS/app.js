// ============================================================
// 1. Oyun Veri Havuzu (Dizi ve Nesne Yapısı)
// ============================================================
const oyunlar = [
  // --- AÇIK DÜNYA & HİKAYE ---
  {
    id: 1,
    baslik: "Red Dead Redemption 2",
    tur: "Açık Dünya",
    satis: 65,
    puan: 9.7,
    yil: 2018,
    gorsel: "Images/RDR2.jpg",
    ozet: "1899 yılında Arthur Morgan ve Van der Linde çetesinin sanayileşen Amerika'daki çöküş, sadakat ve kefaret hikayesi.",
    atmosfer: "vahsi-bati",
    odak: "acik-dunya",
    tema: { vurgu: "#dc2626", gradyan: "linear-gradient(135deg, #dc2626 0%, #450a0a 100%)" }
  },
  {
    id: 2,
    baslik: "Red Dead Redemption",
    tur: "Açık Dünya",
    satis: 23,
    puan: 9.5,
    yil: 2010,
    gorsel: "Images/RDR.jpg",
    ozet: "John Marston'un ailesini kurtarmak için eski çete üyelerinin peşine düştüğü sınır ötesi adalet ve hesaplaşma destanı.",
    atmosfer: "vahsi-bati",
    odak: "acik-dunya",
    tema: { vurgu: "#b91c1c", gradyan: "linear-gradient(135deg, #b91c1c 0%, #2b0606 100%)" }
  },
  {
    id: 3,
    baslik: "Detroit: Become Human",
    tur: "Açık Dünya",
    satis: 10,
    puan: 8.8,
    yil: 2018,
    gorsel: "Images/Detroit.jpg",
    ozet: "İnsanlaşan üç androidin özgürlük, kimlik ve etik sorgulamalarıyla şekillenen çok dallı bilim kurgu.",
    atmosfer: "felsefi-teknoloji",
    odak: "karar-secim",
    tema: { vurgu: "#0284c7", gradyan: "linear-gradient(135deg, #0284c7 0%, #082f49 100%)" }
  },
  {
    id: 4,
    baslik: "The Last of Us Part I",
    tur: "Açık Dünya",
    satis: 20,
    puan: 9.5,
    yil: 2013,
    gorsel: "Images/TLOU.jpg",
    ozet: "Salgın sonrası yıkılmış dünyada Joel ve Ellie'nin hayatta kalma ve derin duygusal bağı.",
    atmosfer: "kiyamet-dram",
    odak: "duygusal-bag",
    tema: { vurgu: "#16a34a", gradyan: "linear-gradient(135deg, #16a34a 0%, #052e16 100%)" }
  },
  {
    id: 5,
    baslik: "The Last of Us Part II",
    tur: "Açık Dünya",
    satis: 17,
    puan: 9.3,
    yil: 2020,
    gorsel: "Images/TLOU2.jpg",
    ozet: "Seattle'da Ellie ve Abby ekseninde ilerleyen intikam döngüsü, yas ve empati üzerine sarsıcı bir devam hikayesi.",
    atmosfer: "kiyamet-dram",
    odak: "duygusal-bag",
    tema: { vurgu: "#15803d", gradyan: "linear-gradient(135deg, #15803d 0%, #052e16 100%)" }
  },
  {
    id: 6,
    baslik: "Grand Theft Auto III",
    tur: "Açık Dünya",
    satis: 14,
    puan: 9.0,
    yil: 2001,
    gorsel: "Images/GTA3.jpg",
    ozet: "Liberty City'de ihanete uğrayan bir suçlunun yeraltı kartelleri ve mafya aileleri arasında yükselme hikayesi.",
    atmosfer: "vahsi-bati",
    odak: "acik-dunya",
    tema: { vurgu: "#9333ea", gradyan: "linear-gradient(135deg, #9333ea 0%, #3b0764 100%)" }
  },
  {
    id: 7,
    baslik: "Grand Theft Auto: Vice City",
    tur: "Açık Dünya",
    satis: 17,
    puan: 9.3,
    yil: 2002,
    gorsel: "Images/GTAVC.jpg",
    ozet: "1980'lerin neon ışıklı Vice City sokaklarında Tommy Vercetti'nin suç imparatorluğu kurma mücadelesi.",
    atmosfer: "vahsi-bati",
    odak: "acik-dunya",
    tema: { vurgu: "#ec4899", gradyan: "linear-gradient(135deg, #ec4899 0%, #500724 100%)" }
  },
  {
    id: 8,
    baslik: "Grand Theft Auto: San Andreas",
    tur: "Açık Dünya",
    satis: 27,
    puan: 9.6,
    yil: 2004,
    gorsel: "Images/GTASA.jpg",
    ozet: "Carl 'CJ' Johnson'ın Grove Street'e dönüşüyle Los Santos, San Fierro ve Las Venturas'ta aile ve sadakat sınavı.",
    atmosfer: "vahsi-bati",
    odak: "acik-dunya",
    tema: { vurgu: "#16a34a", gradyan: "linear-gradient(135deg, #16a34a 0%, #052e16 100%)" }
  },
  {
    id: 9,
    baslik: "Grand Theft Auto IV",
    tur: "Açık Dünya",
    satis: 25,
    puan: 9.8,
    yil: 2008,
    gorsel: "Images/GTA4.jpg",
    ozet: "Niko Bellic'in geçmişinden kaçıp Liberty City'de Amerikan rüyasını ararken karşılaştığı kasvetli gerçeklik.",
    atmosfer: "vahsi-bati",
    odak: "karar-secim",
    tema: { vurgu: "#64748b", gradyan: "linear-gradient(135deg, #64748b 0%, #0f172a 100%)" }
  },
  {
    id: 10,
    baslik: "Grand Theft Auto V",
    tur: "Açık Dünya",
    satis: 195,
    puan: 9.7,
    yil: 2013,
    gorsel: "Images/GTA5.jpg",
    ozet: "Los Santos'ta Michael, Franklin ve Trevor'ın Amerikan rüyasının karanlık sokaklarında kesişen suç hikayesi.",
    atmosfer: "vahsi-bati",
    odak: "acik-dunya",
    tema: { vurgu: "#22c55e", gradyan: "linear-gradient(135deg, #22c55e 0%, #052e16 100%)" }
  },
  {
    id: 11,
    baslik: "Grand Theft Auto VI",
    tur: "Açık Dünya",
    satis: 50,
    puan: 9.6,
    yil: 2025,
    gorsel: "Images/GTA6.jpg",
    ozet: "Leonida eyaleti ve Vice City'nin modern yüzünde Lucia ile suç ortaklığının yüksek gerilimli hikayesi.",
    atmosfer: "vahsi-bati",
    odak: "karar-secim",
    tema: { vurgu: "#d946ef", gradyan: "linear-gradient(135deg, #d946ef 0%, #4a044e 100%)" }
  },
  {
    id: 12,
    baslik: "Bully",
    tur: "Açık Dünya",
    satis: 5,
    puan: 8.7,
    yil: 2006,
    gorsel: "Images/Bully.jpg",
    ozet: "Bullworth Akademisi'nde Jimmy Hopkins'in okul klikleri, zorbalık ve hiyerarşi arasındaki düzen kurma mücadelesi.",
    atmosfer: "vahsi-bati",
    odak: "karar-secim",
    tema: { vurgu: "#d97706", gradyan: "linear-gradient(135deg, #d97706 0%, #451a03 100%)" }
  },

  // --- KORKU & HAYATTA KALMA ---
  {
    id: 13,
    baslik: "Phasmophobia",
    tur: "Korku & Hayatta Kalma",
    satis: 15,
    puan: 8.5,
    yil: 2020,
    gorsel: "Images/Phasmophobia.jpg",
    ozet: "Lanetli mekanlarda dedektif ekipmanlarıyla doğaüstü varlıkları teşhis edip akıl sağlığını koruma mücadelesi.",
    atmosfer: "felsefi-teknoloji",
    odak: "duygusal-bag",
    tema: { vurgu: "#94a3b8", gradyan: "linear-gradient(135deg, #64748b 0%, #0f172a 100%)" }
  },
  {
    id: 14,
    baslik: "DEVOUR",
    tur: "Korku & Hayatta Kalma",
    satis: 4,
    puan: 8.1,
    yil: 2021,
    gorsel: "Images/Devour.jpg",
    ozet: "Azazel tarikatının etkisi altındaki iblisleşmiş yoldaşları kurtarmak için keçileri kurban etme ve hayatta kalma kurgusu.",
    atmosfer: "kiyamet-dram",
    odak: "duygusal-bag",
    tema: { vurgu: "#ef4444", gradyan: "linear-gradient(135deg, #ef4444 0%, #450a0a 100%)" }
  },
  {
    id: 15,
    baslik: "Escape the Backrooms",
    tur: "Korku & Hayatta Kalma",
    satis: 3,
    puan: 8.2,
    yil: 2022,
    gorsel: "Images/EscapeTheBackrooms.jpg",
    ozet: "Gerçekliğin sınırından düşülen sonsuz sarı koridorlar, anomali seviyeleri ve varlıkların arasında çıkış arayışı.",
    atmosfer: "felsefi-teknoloji",
    odak: "duygusal-bag",
    tema: { vurgu: "#eab308", gradyan: "linear-gradient(135deg, #eab308 0%, #422006 100%)" }
  },
  {
    id: 16,
    baslik: "ARK: Survival Evolved",
    tur: "Korku & Hayatta Kalma",
    satis: 20,
    puan: 8.4,
    yil: 2017,
    gorsel: "Images/ARK.jpg",
    ozet: "Gizemli ARK adalarında dinozorları evcilleştirip kadim gözetleyicilerin ve elementin sırrını çözme destanı.",
    atmosfer: "kiyamet-dram",
    odak: "acik-dunya",
    tema: { vurgu: "#22c55e", gradyan: "linear-gradient(135deg, #22c55e 0%, #14532d 100%)" }
  },
  {
    id: 17,
    baslik: "The Forest",
    tur: "Korku & Hayatta Kalma",
    satis: 6,
    puan: 8.6,
    yil: 2018,
    gorsel: "Images/TheForest.jpg",
    ozet: "Uçak kazasının ardından yarımadada kaybolan Timmy'yi ararken Sahara Therapeutics'in yapay diriltme sırlarıyla yüzleşme.",
    atmosfer: "kiyamet-dram",
    odak: "duygusal-bag",
    tema: { vurgu: "#16a34a", gradyan: "linear-gradient(135deg, #16a34a 0%, #052e16 100%)" }
  },
  {
    id: 18,
    baslik: "Sons of the Forest",
    tur: "Korku & Hayatta Kalma",
    satis: 6,
    puan: 8.5,
    yil: 2024,
    gorsel: "Images/SOTF.jpg",
    ozet: "İzole bir adada kayıp Puffcorp ailesini ararken yeraltı sığınakları, altın küp ve mutant kabilelerle verilen mücadele.",
    atmosfer: "kiyamet-dram",
    odak: "acik-dunya",
    tema: { vurgu: "#10b981", gradyan: "linear-gradient(135deg, #10b981 0%, #064e3b 100%)" }
  },
  {
    id: 19,
    baslik: "Dying Light",
    tur: "Korku & Hayatta Kalma",
    satis: 20,
    puan: 8.7,
    yil: 2015,
    gorsel: "Images/DL.jpg",
    ozet: "Harran karantinasında GRE ajanı Kyle Crane'in hayatta kalanlar ve virüsün formülü arasında kalan vicdan sınavı.",
    atmosfer: "kiyamet-dram",
    odak: "duygusal-bag",
    tema: { vurgu: "#f97316", gradyan: "linear-gradient(135deg, #f97316 0%, #431407 100%)" }
  },
  {
    id: 20,
    baslik: "Dying Light 2 Stay Human",
    tur: "Korku & Hayatta Kalma",
    satis: 10,
    puan: 8.4,
    yil: 2022,
    gorsel: "Images/DL2.jpg",
    ozet: "Villedor şehrinde Aiden Caldwell'in kız kardeşi Mia'yı ararken Barış Muhafızları ve Dönüştürücüler arasındaki seçimleri.",
    atmosfer: "kiyamet-dram",
    odak: "karar-secim",
    tema: { vurgu: "#ea580c", gradyan: "linear-gradient(135deg, #ea580c 0%, #431407 100%)" }
  },
  {
    id: 21,
    baslik: "Dying Light: The Beast",
    tur: "Korku & Hayatta Kalma",
    satis: 5,
    puan: 8.6,
    yil: 2025,
    gorsel: "Images/DLTB.jpg",
    ozet: "Yıllar süren deneylerin ardından özgürlüğüne kavuşan Kyle Crane'in içindeki canavar ve intikam arzusuyla hesaplaşması.",
    atmosfer: "kiyamet-dram",
    odak: "duygusal-bag",
    tema: { vurgu: "#dc2626", gradyan: "linear-gradient(135deg, #dc2626 0%, #450a0a 100%)" }
  },

  // --- AKSİYON & SAVAŞ ---
  {
    id: 22,
    baslik: "God of War (2018)",
    tur: "Aksiyon & Savaş",
    satis: 23,
    puan: 9.4,
    yil: 2018,
    gorsel: "Images/GOW.jpg",
    ozet: "İskandinav diyarında Kratos ve Atreus'un geçmişle yüzleşme ve baba-oğul ilişkisi yolculuğu.",
    atmosfer: "kiyamet-dram",
    odak: "acik-dunya",
    tema: { vurgu: "#38bdf8", gradyan: "linear-gradient(135deg, #38bdf8 0%, #0c4a6e 100%)" }
  },
  {
    id: 23,
    baslik: "God of War Ragnarök",
    tur: "Aksiyon & Savaş",
    satis: 15,
    puan: 9.5,
    yil: 2022,
    gorsel: "Images/GOWR.jpg",
    ozet: "Fimbulwinter'ın ardından dokuz diyarda kader, kehanetler ve değişim arayışıyla örülen destansı son savaş.",
    atmosfer: "kiyamet-dram",
    odak: "acik-dunya",
    tema: { vurgu: "#0ea5e9", gradyan: "linear-gradient(135deg, #0ea5e9 0%, #082f49 100%)" }
  },
  {
    id: 24,
    baslik: "Mortal Kombat 9",
    tur: "Aksiyon & Savaş",
    satis: 10,
    puan: 9.0,
    yil: 2011,
    gorsel: "Images/MK9.jpg",
    ozet: "Armageddon öncesinde Raiden'ın geçmişe gönderdiği zihinsel mesajla Earthrealm'in kaderini değiştirme çabası.",
    atmosfer: "kiyamet-dram",
    odak: "karar-secim",
    tema: { vurgu: "#9f1239", gradyan: "linear-gradient(135deg, #9f1239 0%, #4c0519 100%)" }
  },
  {
    id: 25,
    baslik: "Mortal Kombat X",
    tur: "Aksiyon & Savaş",
    satis: 12,
    puan: 8.7,
    yil: 2015,
    gorsel: "Images/MKX.jpg",
    ozet: "Shinnok'un Netherrealm istilasına karşı Cassie Cage, Takeda ve yeni nesil dövüşçülerin Earthrealm savunması.",
    atmosfer: "kiyamet-dram",
    odak: "karar-secim",
    tema: { vurgu: "#be123c", gradyan: "linear-gradient(135deg, #be123c 0%, #4c0519 100%)" }
  },
  {
    id: 26,
    baslik: "Mortal Kombat 11",
    tur: "Aksiyon & Savaş",
    satis: 15,
    puan: 8.8,
    yil: 2019,
    gorsel: "Images/MK11.jpg",
    ozet: "Zamanın koruyucusu Kronika'nın tarihi baştan yazma planına karşı geçmiş ve şimdiki zaman dövüşçülerinin ittifakı.",
    atmosfer: "kiyamet-dram",
    odak: "karar-secim",
    tema: { vurgu: "#e11d48", gradyan: "linear-gradient(135deg, #e11d48 0%, #4c0519 100%)" }
  },
  {
    id: 27,
    baslik: "Mortal Kombat 1",
    tur: "Aksiyon & Savaş",
    satis: 4,
    puan: 8.6,
    yil: 2023,
    gorsel: "Images/MK1.jpg",
    ozet: "Ateş Tanrısı Liu Kang tarafından sıfırdan kurulan yeni evrende kaderin ve kadim düşmanlıkların yeniden doğuşu.",
    atmosfer: "felsefi-teknoloji",
    odak: "karar-secim",
    tema: { vurgu: "#f43f5e", gradyan: "linear-gradient(135deg, #f43f5e 0%, #4c0519 100%)" }
  },
  {
    id: 28,
    baslik: "Escape from Tarkov",
    tur: "Aksiyon & Savaş",
    satis: 5,
    puan: 8.4,
    yil: 2017,
    gorsel: "Images/EFT.jpg",
    ozet: "Norvinsk bölgesinde kilitli kalan USEC ve BEAR paralı askerlerinin Scav çetelerine karşı hayatta kalma ve tahliye savaşı.",
    atmosfer: "vahsi-bati",
    odak: "karar-secim",
    tema: { vurgu: "#84cc16", gradyan: "linear-gradient(135deg, #84cc16 0%, #1a2e05 100%)" }
  },
  {
    id: 29,
    baslik: "PUBG: Battlegrounds",
    tur: "Aksiyon & Savaş",
    satis: 75,
    puan: 8.2,
    yil: 2017,
    gorsel: "Images/PUBG.jpg",
    ozet: "Erangel adasından Miramar çöllerine kadar 100 oyuncunun daralan mavi alanda tek hayatta kalan olmak için çatışması.",
    atmosfer: "vahsi-bati",
    odak: "acik-dunya",
    tema: { vurgu: "#eab308", gradyan: "linear-gradient(135deg, #eab308 0%, #422006 100%)" }
  },
  {
    id: 30,
    baslik: "Battlefield 1",
    tur: "Aksiyon & Savaş",
    satis: 25,
    puan: 9.0,
    yil: 2016,
    gorsel: "Images/BF1.jpg",
    ozet: "1. Dünya Savaşı'nın çamurlu siperlerinden Osmanlı çöllerine kadar bireysel asker hikayeleriyle savaşın trajedisi.",
    atmosfer: "vahsi-bati",
    odak: "duygusal-bag",
    tema: { vurgu: "#f97316", gradyan: "linear-gradient(135deg, #f97316 0%, #431407 100%)" }
  },
  {
    id: 31,
    baslik: "Call of Duty 4: Modern Warfare",
    tur: "Aksiyon & Savaş",
    satis: 20,
    puan: 9.4,
    yil: 2007,
    gorsel: "Images/CODMW1.jpg",
    ozet: "Kaptan Price, Gaz ve Çavuş 'Soap' MacTavish'in nükleer tehdit ve Zakhaev'in aşırı milliyetçilerine karşı küresel savaşı.",
    atmosfer: "vahsi-bati",
    odak: "karar-secim",
    tema: { vurgu: "#16a34a", gradyan: "linear-gradient(135deg, #16a34a 0%, #052e16 100%)" }
  },
  {
    id: 32,
    baslik: "Call of Duty: Modern Warfare 2 (2009)",
    tur: "Aksiyon & Savaş",
    satis: 25,
    puan: 9.5,
    yil: 2009,
    gorsel: "Images/CODMW2.jpg",
    ozet: "Task Force 141, Ghost, Roach ve General Shepherd'ın ihaneti; Washington DC savunması ve 'No Russian' krizinin sarsıcı hikayesi.",
    atmosfer: "vahsi-bati",
    odak: "karar-secim",
    tema: { vurgu: "#84cc16", gradyan: "linear-gradient(135deg, #84cc16 0%, #1a2e05 100%)" }
  },
  {
    id: 33,
    baslik: "Call of Duty: Modern Warfare 3 (2011)",
    tur: "Aksiyon & Savaş",
    satis: 30,
    puan: 8.9,
    yil: 2011,
    gorsel: "Images/CODMW3.jpg",
    ozet: "Delta Force ekibinden Sandman, Grinch, Truck ve Frost ile 3. Dünya Savaşı'nın ortasında Makarov'un sonunu getirme seferi.",
    atmosfer: "vahsi-bati",
    odak: "karar-secim",
    tema: { vurgu: "#10b981", gradyan: "linear-gradient(135deg, #10b981 0%, #064e3b 100%)" }
  },
  {
    id: 34,
    baslik: "Crysis",
    tur: "Aksiyon & Savaş",
    satis: 5,
    puan: 9.1,
    yil: 2007,
    gorsel: "Images/Crysis.jpg",
    ozet: "Lingshan Adaları'nda Nomad ve Raptor Timi'nin nano giysi teknolojisiyle Ceph uzaylı istilasına karşı ilk savaşı.",
    atmosfer: "felsefi-teknoloji",
    odak: "karar-secim",
    tema: { vurgu: "#06b6d4", gradyan: "linear-gradient(135deg, #06b6d4 0%, #083344 100%)" }
  },
  {
    id: 35,
    baslik: "Crysis Warhead",
    tur: "FPS",
    satis: 3,
    puan: 8.5,
    yil: 2008,
    gorsel: "Images/CrysisW.jpg",
    ozet: "Ling Shan adasının diğer ucunda Psycho'nun gözünden kargo konteynerinin peşinde geçen, aksiyon dozu daha yüksek ve patlayıcı bir yan hikaye.",
    atmosfer: "buzul-ada",
    odak: "nanogiysi-aksiyon",
    tema: { vurgu: "#0284c7", gradyan: "linear-gradient(135deg, #0284c7 0%, #082f49 100%)" }
  },
  {
    id: 36,
    baslik: "Crysis 2",
    tur: "FPS",
    satis: 4,
    puan: 8.8,
    yil: 2011,
    gorsel: "Images/Crysis2.jpg",
    ozet: "Manhattan harabelerinde salgın ve Ceph istilası ortasında Nanosuit 2.0 ile insanlığın son savunma hattını çizen Alcatraz'ın destanı.",
    atmosfer: "yikik-metropol",
    odak: "sehir-savasi",
    tema: { vurgu: "#475569", gradyan: "linear-gradient(135deg, #475569 0%, #0f172a 100%)" }
  },
  {
    id: 37,
    baslik: "Crysis 3",
    tur: "FPS",
    satis: 3,
    puan: 8.6,
    yil: 2013,
    gorsel: "Images/Crysis3.jpg",
    ozet: "CELL kubbesi altındaki vahşi New York kentsel yağmur ormanında, kompozit yay ve nanogiysiyle hem şirkete hem Alpha Ceph'e karşı verilen nihai av.",
    atmosfer: "kentsel-yagmur-ormani",
    odak: "gizlilik-avci",
    tema: { vurgu: "#059669", gradyan: "linear-gradient(135deg, #059669 0%, #022c22 100%)" }
  },
  {
    id: 38,
    baslik: "Half-Life",
    tur: "Aksiyon & Savaş",
    satis: 9,
    puan: 9.5,
    yil: 1998,
    gorsel: "Images/HL.jpg",
    ozet: "Black Mesa Araştırma Tesisi'nde başarısız deney sonucu açılan boyutlar arası çatlak ve Gordon Freeman'ın hayatta kalışı.",
    atmosfer: "felsefi-teknoloji",
    odak: "karar-secim",
    tema: { vurgu: "#f97316", gradyan: "linear-gradient(135deg, #f97316 0%, #431407 100%)" }
  },
  {
    id: 39,
    baslik: "Half-Life 2",
    tur: "Aksiyon & Savaş",
    satis: 12,
    puan: 9.6,
    yil: 2004,
    gorsel: "Images/HL2.jpg",
    ozet: "City 17'de Gordon Freeman'ın Alyx Vance ve insanlık direnişiyle evrenler arası Combine tiranlığına başkaldırısı.",
    atmosfer: "felsefi-teknoloji",
    odak: "karar-secim",
    tema: { vurgu: "#ea580c", gradyan: "linear-gradient(135deg, #ea580c 0%, #431407 100%)" }
  },
  {
    id: 40,
    baslik: "Hitman: Absolution",
    tur: "Aksiyon & Savaş",
    satis: 5,
    puan: 8.6,
    yil: 2012,
    gorsel: "Images/HA.jpg",
    ozet: "Ajan 47'nin eski handler'ı Diana'nın son emriyle Victoria'yı korurken ICA ve karanlık rakiplerine karşı verdiği kişisel savaş.",
    atmosfer: "felsefi-teknoloji",
    odak: "duygusal-bag",
    tema: { vurgu: "#e11d48", gradyan: "linear-gradient(135deg, #e11d48 0%, #4c0519 100%)" }
  },
  {
    id: 41,
    baslik: "Far Cry Primal",
    tur: "Aksiyon & Savaş",
    satis: 6,
    puan: 8.2,
    yil: 2016,
    gorsel: "Images/FCP.jpg",
    ozet: "M.Ö. 10.000 Oros vadisinde Takkar'ın yırtıcı hayvanları ehlileştirip Wenja kabilesini yok olmaktan kurtarma savaşı.",
    atmosfer: "vahsi-bati",
    odak: "acik-dunya",
    tema: { vurgu: "#d97706", gradyan: "linear-gradient(135deg, #d97706 0%, #451a03 100%)" }
  },

  // --- STRATEJİ & RYO ---
  {
    id: 42,
    baslik: "Mount & Blade: Warband",
    tur: "Strateji & RYO",
    satis: 7,
    puan: 8.9,
    yil: 2010,
    gorsel: "Images/MBW.jpg",
    ozet: "Kalradya kıtasında paralı askerlikten başlayıp derebeyi olma, kale fetihleri ve krallık tacını takma efsanesi.",
    atmosfer: "vahsi-bati",
    odak: "karar-secim",
    tema: { vurgu: "#eab308", gradyan: "linear-gradient(135deg, #eab308 0%, #422006 100%)" }
  },
  {
    id: 43,
    baslik: "Mount & Blade II: Bannerlord",
    tur: "Strateji & RYO",
    satis: 5,
    puan: 8.6,
    yil: 2022,
    gorsel: "Images/MB2B.jpg",
    ozet: "İmparatorluğun çöküş çağında klanını yüceltme, sancak birleştirme ve diplomatik ittifaklarla yeni düzen kurma.",
    atmosfer: "vahsi-bati",
    odak: "karar-secim",
    tema: { vurgu: "#d97706", gradyan: "linear-gradient(135deg, #d97706 0%, #451a03 100%)" }
  },
  {
    id: 44,
    baslik: "Age of Empires II",
    tur: "Strateji & RYO",
    satis: 10,
    puan: 9.2,
    yil: 1999,
    gorsel: "Images/AOE2.jpg",
    ozet: "Karanlık Çağ'dan İmparatorluk Çağı'na medeniyet kurma, tarihi seferler ve taktiksel kuşatma savaşları.",
    atmosfer: "vahsi-bati",
    odak: "karar-secim",
    tema: { vurgu: "#f59e0b", gradyan: "linear-gradient(135deg, #f59e0b 0%, #451a03 100%)" }
  },
  {
    id: 45,
    baslik: "Hearts of Iron IV",
    tur: "Strateji & RYO",
    satis: 6,
    puan: 8.8,
    yil: 2016,
    gorsel: "Images/HOI4.jpg",
    ozet: "1936-1945 döneminde dünyadaki herhangi bir ulusun sanayisini, doktrinini ve ideolojisini yöneterek tarihi yeniden yazma.",
    atmosfer: "felsefi-teknoloji",
    odak: "karar-secim",
    tema: { vurgu: "#3b82f6", gradyan: "linear-gradient(135deg, #3b82f6 0%, #172554 100%)" }
  },
  {
    id: 46,
    baslik: "The Sims 4",
    tur: "Strateji & RYO",
    satis: 70,
    puan: 8.5,
    yil: 2014,
    gorsel: "Images/TS4.jpg",
    ozet: "Özgün sim'ler tasarlayıp yaşam hedefleri, kariyerler, ev tasarımları ve dramatik ilişkiler kurguladığın yaşam simülasyonu.",
    atmosfer: "felsefi-teknoloji",
    odak: "duygusal-bag",
    tema: { vurgu: "#22c55e", gradyan: "linear-gradient(135deg, #22c55e 0%, #052e16 100%)" }
  },

  // --- EVREN & MMORPG ---
  {
    id: 47,
    baslik: "Metin2",
    tur: "Evren & MMORPG",
    satis: 30,
    puan: 8.3,
    yil: 2004,
    gorsel: "Images/Metin2.jpg",
    ozet: "Gökyüzünden düşen Metin Taşları'nın yozlaştırdığı diyarda Shinsoo, Chunjo ve Jinno krallıklarının ebedi savaşı.",
    atmosfer: "kiyamet-dram",
    odak: "duygusal-bag",
    tema: { vurgu: "#c084fc", gradyan: "linear-gradient(135deg, #c084fc 0%, #3b0764 100%)" }
  },
  {
    id: 48,
    baslik: "Knight Online",
    tur: "Evren & MMORPG",
    satis: 20,
    puan: 8.5,
    yil: 2002,
    gorsel: "Images/KO.jpg",
    ozet: "Adonis kıtasında El Morad (İnsanlar) ve Karus (Orklar) ırkları arasındaki Colony Zone ve Lunar Savaşları çekişmesi.",
    atmosfer: "vahsi-bati",
    odak: "duygusal-bag",
    tema: { vurgu: "#3b82f6", gradyan: "linear-gradient(135deg, #3b82f6 0%, #1e3a8a 100%)" }
  },
  {
    id: 49,
    baslik: "League of Legends",
    tur: "Evren & MMORPG",
    satis: 150,
    puan: 9.2,
    yil: 2009,
    gorsel: "Images/LOL.jpg",
    ozet: "Piltover ve Zaun arasındaki teknolojik uçurumdan Noxus, Demacia ve Gölge Adalar'ın şampiyonlar mitolojisine uzanan küresel evren.",
    atmosfer: "felsefi-teknoloji",
    odak: "duygusal-bag",
    tema: { vurgu: "#06b6d4", gradyan: "linear-gradient(135deg, #06b6d4 0%, #083344 100%)" }
  },
  {
    id: 50,
    baslik: "VALORANT",
    tur: "Evren & MMORPG",
    satis: 40,
    puan: 8.6,
    yil: 2020,
    gorsel: "Images/VALORANT.jpg",
    ozet: "Birinci Işık vakasıyla ortaya çıkan Radyanit kaynakları için Dünya ile Omega Dünya ajanlarının gizli protokol çatışması.",
    atmosfer: "felsefi-teknoloji",
    odak: "karar-secim",
    tema: { vurgu: "#f43f5e", gradyan: "linear-gradient(135deg, #f43f5e 0%, #4c0519 100%)" }
  }
];

// Mevcut filtre ve arama durumları
let aktifKategori = "hepsi";
let aramaMetni = "";
let aktifSiralama = "varsayilan";

// DOM Elemanları
const gamesGrid = document.getElementById("gamesGrid");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const sortSelect = document.getElementById("sortSelect");
const quizForm = document.getElementById("quizForm");
const quizResult = document.getElementById("quizResult");
const themeToggleBtn = document.getElementById("themeToggleBtn");

// ============================================================
// 2. Oyun Kartlarını Listeleme ve Filtreleme/Sıralama Fonksiyonu
// ============================================================
function oyunlariGuncelle() {
  if (!gamesGrid) return;

  // Önce kategori ve arama metnine göre filtrele
  let filtrelenmis = oyunlar.filter(oyun => {
    const kategoriUygun = aktifKategori === "hepsi" || oyun.tur === aktifKategori;
    const aranan = aramaMetni.trim().toLowerCase();
    const aramaUygun =
      oyun.baslik.toLowerCase().includes(aranan) ||
      oyun.tur.toLowerCase().includes(aranan) ||
      oyun.ozet.toLowerCase().includes(aranan);

    return kategoriUygun && aramaUygun;
  });

  // Seçime göre sırala (orijinal diziyi bozmamak için kopya üzerinde)
  if (aktifSiralama === "satis") {
    filtrelenmis.sort((a, b) => b.satis - a.satis);
  } else if (aktifSiralama === "puan") {
    filtrelenmis.sort((a, b) => b.puan - a.puan);
  } else if (aktifSiralama === "yil-yeni") {
    filtrelenmis.sort((a, b) => b.yil - a.yil);
  }

  // Ekrana bas
  if (filtrelenmis.length === 0) {
    gamesGrid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; color: var(--text-muted);">Aradığınız kriterlere uygun oyun bulunamadı.</p>`;
    return;
  }

  gamesGrid.innerHTML = filtrelenmis
    .map(
      oyun => `
      <article class="game-card">
        <div class="game-img-wrapper">
          <img src="${oyun.gorsel}" alt="${oyun.baslik}">
          <span class="game-category-tag">${oyun.tur}</span>
        </div>
        <div class="game-info">
          <h3>${oyun.baslik}</h3>
          <p>${oyun.ozet}</p>
          <div class="game-meta">
            <span class="game-rating">★ ${oyun.puan} / 10</span>
            <span>${oyun.satis}M+ Satış • ${oyun.yil}</span>
          </div>
          <a href="game-detail.html?oyun=${encodeURIComponent(oyun.baslik)}" class="read-story-btn">Hikayeyi İncele</a>
        </div>
      </article>
    `
    )
    .join("");
}
// ============================================================
// 3. Oyun Kapak Fotoğrafları
// ============================================================
const oyunKapaklari = {
  "Red Dead Redemption 2": "Images/RDR2.jpg",
  "Red Dead Redemption": "Images/RDR.jpg",
  "Detroit: Become Human": "Images/Detroit.jpg",
  "The Last of Us Part I": "Images/TLOU1.jpg",
  "The Last of Us Part II": "Images/TLOU2.jpg",
  "Grand Theft Auto III": "Images/GTA3.jpg",
  "Grand Theft Auto: Vice City": "Images/GTAVC.jpg",
  "Grand Theft Auto: San Andreas": "Images/GTASA.jpg",
  "Grand Theft Auto IV": "Images/GTA4.jpg",
  "Grand Theft Auto V": "Images/GTA5.jpg",
  "Grand Theft Auto VI": "Images/GTA6.jpg",
  "Bully": "Images/Bully.jpg",
  "Phasmophobia": "Images/Phasmophobia.jpg",
  "Devour": "Images/Devour.jpg",
  "Escape the Backrooms": "Images/EscapeTheBackrooms.jpg",
  "ARK: Survival Evolved": "Images/ARK.jpg",
  "The Forest": "Images/TheForest.jpg",
  "Sons of the Forest": "Images/SOTF.jpg",
  "Dying Light": "Images/DL.jpg",
  "Dying Light 2: Stay Human": "Images/DL2.jpg",
  "Dying Light: The Beast": "Images/DLTB.jpg",
  "God of War": "Images/GOW.jpg",
  "God of War Ragnarök": "Images/GOWR.jpg",
  "Mortal Kombat 9": "Images/MK9.jpg",
  "Mortal Kombat X": "Images/MKX.jpg",
  "Mortal Kombat 11": "Images/MK11.jpg",
  "Mortal Kombat 1": "Images/MK1.jpg",
  "PUBG: BATTLEGROUNDS": "Images/PUBG.jpg",
  "Escape from Tarkov": "Images/EFT.jpg",
  "Battlefield 1": "Images/BF1.jpg",
  "Call of Duty 4: Modern Warfare": "Images/CODMW1.jpg",
  "Call of Duty: Modern Warfare 2": "Images/CODMW2.jpg",
  "Call of Duty: Modern Warfare 3": "Images/CODMW3.jpg",
  "Crysis": "Images/Crysis.jpg",
  "Crysis Warhead": "Images/CrysisW.jpg",
  "Crysis 2": "Images/Crysis2.jpg",
  "Crysis 3": "Images/Crysis3.jpg",
  "Half-Life": "Images/HL.jpg",
  "Half-Life 2": "Images/HL2.jpg",
  "Hitman: Absolution": "Images/HA.jpg",
  "Far Cry Primal": "Images/FCP.jpg",
  "Mount & Blade: Warband": "Images/MBW.jpg",
  "Mount & Blade II: Bannerlord": "Images/MB2B.jpg",
  "Age of Empires II": "Images/AOE2.jpg",
  "Hearts of Iron IV": "Images/HOI4.jpg",
  "The Sims 4": "Images/TS4.jpg",
  "Metin2": "Images/Metin2.jpg",
  "Knight Online": "Images/KO.jpg",
  "League of Legends": "Images/LOL.jpg",
  "Valorant": "Images/VALORANT.jpg"
};

// ============================================================
// 4. Olay Dinleyicileri (Arama, Kategori, Sıralama)
// ============================================================
if (searchInput) {
  searchInput.addEventListener("input", e => {
    aramaMetni = e.target.value;
    oyunlariGuncelle();
  });
}

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    aktifKategori = btn.dataset.category;
    oyunlariGuncelle();
  });
});

if (sortSelect) {
  sortSelect.addEventListener("change", e => {
    aktifSiralama = e.target.value;
    oyunlariGuncelle();
  });
}

// ============================================================
// 4. Oyun Öneri Testi Mantığı (Gelişmiş Quiz Motoru)
// ============================================================
const quizBtn = document.getElementById("btnQuizBul");
const quizSonucAlani = document.getElementById("quizResult");

if (quizBtn && quizSonucAlani) {
  quizBtn.addEventListener("click", () => {
    const tema = document.getElementById("quizTheme")?.value || "hepsi";
    const oynanis = document.getElementById("quizGameplay")?.value || "acik-dunya";
    const atmosfer = document.getElementById("quizAtmosphere")?.value || "agır-dram";

    if (typeof oyunlar === "undefined" || !oyunlar.length) return;

    // Kriter puanlama algoritması
    const puanlananOyunlar = oyunlar.map(oyun => {
      let skor = 0;
      const metin = `${oyun.baslik} ${oyun.tur || ""} ${oyun.kategori || ""} ${oyun.ozet || oyun.kisaAciklama || ""}`.toLowerCase();

      // 1. Evren & Tema Puanlaması
      if (tema === "vahsi-bati" && (metin.includes("red dead") || metin.includes("vahşi batı") || metin.includes("kovboy"))) skor += 5;
      if (tema === "zombi-kiyamet" && (metin.includes("dying light") || metin.includes("last of us") || metin.includes("zombi") || metin.includes("salgın"))) skor += 5;
      if (tema === "bilim-kurgu" && (metin.includes("detroit") || metin.includes("android") || metin.includes("bilim kurgu"))) skor += 5;
      if (tema === "fantastik" && (metin.includes("witcher") || metin.includes("god of war") || metin.includes("mitoloji"))) skor += 5;
      if (tema === "suc-gerilim" && (metin.includes("gta") || metin.includes("suç") || metin.includes("mafya"))) skor += 5;

      // 2. Oynanış Tarzı Puanlaması
      if (oynanis === "acik-dunya" && (metin.includes("açık dünya") || metin.includes("red dead") || metin.includes("witcher"))) skor += 3;
      if (oynanis === "secim-odakli" && (metin.includes("detroit") || metin.includes("seçim") || metin.includes("karar"))) skor += 4;
      if (oynanis === "hizli-aksiyon" && (metin.includes("dying light") || metin.includes("god of war") || metin.includes("aksiyon"))) skor += 3;
      if (oynanis === "lineer-sinematik" && (metin.includes("last of us") || metin.includes("hikaye") || metin.includes("sinematik"))) skor += 3;

      // 3. Atmosfer Puanlaması
      if (atmosfer === "agır-dram" && (metin.includes("dram") || metin.includes("kefaret") || metin.includes("arthur") || metin.includes("joel"))) skor += 2;
      if (atmosfer === "karanlik-gerilim" && (metin.includes("korku") || metin.includes("hayatta kalma") || metin.includes("gece"))) skor += 2;
      if (atmosfer === "epik-kahramanlik" && (metin.includes("kratos") || metin.includes("geralt") || metin.includes("savaş"))) skor += 2;

      return { oyun, skor };
    });

    // En yüksek skoru alanı belirle
    puanlananOyunlar.sort((a, b) => b.skor - a.skor);
    const secilenOyun = puanlananOyunlar[0]?.oyun || oyunlar[0];

    // Sonucu bas ve görünür kıl
    quizSonucAlani.innerHTML = `
      <span class="quiz-tag">Senin İçin Seçildi</span>
      <h3 style="margin-top: 0.6rem; font-size: 1.4rem;">${secilenOyun.baslik}</h3>
      <p style="color: var(--text-muted); margin: 0.5rem 0 1rem;">${secilenOyun.ozet || secilenOyun.kisaAciklama || ""}</p>
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.8rem;">
        <span class="game-rating">★ ${secilenOyun.puan} / 10 (${secilenOyun.tur})</span>
        <a href="game-detail.html?oyun=${encodeURIComponent(secilenOyun.baslik)}" class="read-story-btn" style="margin-top: 0;">Hikayeyi Oku →</a>
      </div>
    `;
    quizSonucAlani.classList.remove("hidden");
  });
}

// ============================================================
// 5. Tema Değiştirme (localStorage Kayıtlı)
// ============================================================
function temaUygula() {
  const kayitliTema = localStorage.getItem("oyunwiki_tema");
  if (kayitliTema === "light") {
    document.body.classList.add("light-theme");
    if (themeToggleBtn) themeToggleBtn.textContent = "☀️";
  } else {
    document.body.classList.remove("light-theme");
    if (themeToggleBtn) themeToggleBtn.textContent = "🌙";
  }
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const acikMi = document.body.classList.contains("light-theme");
    localStorage.setItem("oyunwiki_tema", acikMi ? "light" : "dark");
    themeToggleBtn.textContent = acikMi ? "☀️" : "🌙";
  });
}

// Sayfa yüklendiğinde çalıştır
temaUygula();
oyunlariGuncelle();

// ============================================================
// 6. Spoiler Butonu Etkileşimi (Detay Sayfası)
// ============================================================
const toggleSpoilerBtn = document.getElementById("toggleSpoilerBtn");
const spoilerContent = document.getElementById("spoilerContent");

if (toggleSpoilerBtn && spoilerContent) {
  toggleSpoilerBtn.addEventListener("click", () => {
    const gizliMi = spoilerContent.classList.toggle("hidden");
    toggleSpoilerBtn.textContent = gizliMi ? "İçeriği Göster" : "İçeriği Gizle";
  });
}

// ============================================================
// 7. Form Doğrulama (submit.html - JS Form Validation)
// ============================================================
const storyForm = document.getElementById("storySubmitForm");
const formSuccess = document.getElementById("formSuccessMessage");
const storyTextarea = document.getElementById("storyText");
const charCountSpan = document.getElementById("charCount");

// Karakter Sayacı (Kullanıcı yazdıkça güncellenir)
if (storyTextarea && charCountSpan) {
  storyTextarea.addEventListener("input", (e) => {
    const len = e.target.value.length;
    charCountSpan.textContent = `${len} / 30`;
    charCountSpan.style.color = len >= 30 ? "var(--text-muted)" : "#f87171";
  });
}

if (storyForm) {
  storyForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Alanlar
    const authorName = document.getElementById("authorName");
    const authorEmail = document.getElementById("authorEmail");
    const gameTitle = document.getElementById("gameTitle");
    const gameGenre = document.getElementById("gameGenre");
    const termsCheck = document.getElementById("termsCheck");

    let formGecerli = true;

    // Yardımcı Hata Fonksiyonu
    function hataAyarla(inputEl, errorId, mesaj) {
      const errorEl = document.getElementById(errorId);
      if (mesaj) {
        inputEl.classList.add("invalid");
        errorEl.textContent = mesaj;
        formGecerli = false;
      } else {
        inputEl.classList.remove("invalid");
        errorEl.textContent = "";
      }
    }

    // 1. İsim Kontrolü
    if (authorName.value.trim().length < 3) {
      hataAyarla(authorName, "authorNameError", "Lütfen en az 3 karakterli ad soyad girin.");
    } else {
      hataAyarla(authorName, "authorNameError", "");
    }

    // 2. E-posta Kontrolü (Regex ile basit kontrol)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(authorEmail.value.trim())) {
      hataAyarla(authorEmail, "authorEmailError", "Lütfen geçerli bir e-posta adresi girin.");
    } else {
      hataAyarla(authorEmail, "authorEmailError", "");
    }

    // 3. Oyun Adı Kontrolü
    if (gameTitle.value.trim().length < 2) {
      hataAyarla(gameTitle, "gameTitleError", "Lütfen oyunun adını eksiksiz girin.");
    } else {
      hataAyarla(gameTitle, "gameTitleError", "");
    }

    // 4. Tür Seçimi Kontrolü
    if (!gameGenre.value) {
      hataAyarla(gameGenre, "gameGenreError", "Lütfen bir oyun türü seçin.");
    } else {
      hataAyarla(gameGenre, "gameGenreError", "");
    }

    // 5. Hikaye Metni (En az 30 karakter)
    if (storyTextarea.value.trim().length < 30) {
      hataAyarla(storyTextarea, "storyTextError", "Hikaye metni en az 30 karakter olmalıdır.");
    } else {
      hataAyarla(storyTextarea, "storyTextError", "");
    }

    // 6. Onay Kutusu
    const termsError = document.getElementById("termsCheckError");
    if (!termsCheck.checked) {
      termsError.textContent = "Devam etmek için yayın onayını işaretlemelisiniz.";
      formGecerli = false;
    } else {
      termsError.textContent = "";
    }

    // Eğer tüm alanlar geçerliyse formu başarıyla tamamla
    if (formGecerli) {
      formSuccess.classList.remove("hidden");
      storyForm.reset();
      if (charCountSpan) charCountSpan.textContent = "0 / 30";

      // 5 saniye sonra bildirim kaybolsun
      setTimeout(() => {
        formSuccess.classList.add("hidden");
      }, 5000);
    }
  });
}

// ============================================================
// 8. Ayrıntılı Hikaye Veri Havuzu ve Dinamik Detay Sayfası
// ============================================================
// ============================================================
// Ayrıntılı Hikaye Veri Havuzu (Tüm Oyunlar İçin Başlangıç İskeleti)
// ============================================================
const ayrintiHikayeler = {
  "Red Dead Redemption 2": {
    altBaslik: "Sadakat, Çöküş ve Kefaret",
    bolumBasligi: "1899: Kanun Kaçaklarının Son Günleri ve Değişen Amerika",
    paragrafBasligi: "Vahşi Batı'nın Kapanan Çağı ve Dağılan Bir Aile",
    paragraflar: [
      "1899 yılının sonlarına doğru Amerika Birleşik Devletleri; sanayileşmenin çarkları, demiryolu hatları ve modern hukukun katı kurallarıyla hızla merkezileşmektedir. Bir zamanlar sınır boylarında sınır tanımayan kanunsuzlar ve kovboylar için artık saklanacak bakir topraklar kalmamış, modern uygarlık kendi nizamını kurmaya başlamıştır. Dutch van der Linde liderliğindeki çete ise bu değişen dünyaya ayak uydurmayı kesin bir dille reddeder; kendilerini adi birer haydut olarak değil, yozlaşmış sisteme direnen son özgür ruhlar olarak görürler.",
      "Ancak Blackwater kasabasında planlanan büyük feribot soygununun kanlı bir fiyaskoyla sonuçlanması, çetenin kaderini geri dönülemez biçimde mühürler. Kasadaki serveti geride bırakıp peşlerindeki Pinkerton dedektiflerinden kaçarak Colter'ın dondurucu dağlarına sığınmak zorunda kalan ekip, amansız kış şartlarında hayatta kalma mücadelesi verir. Baharın gelişiyle birlikte dağlardan inen çete; Horseshoe Overlook, Clemens Point ve Shady Belle gibi geçici kamplar kurarak hem kaybettikleri mali gücü yeniden toplamaya hem de üyelerini bir arada tutmaya çabalar.",
      "Anlatının kalbinde yer alan Arthur Morgan, çocuk yaşta yetim kalıp Dutch ve Hosea tarafından büyütülmüş, çetenin hem en sadık uygulayıcısı hem de omurgasıdır. Çete yeni soygunlara, kurnazca kurgulanmış planlara ve yerel güç odaklarıyla tehlikeli ittifaklara giriştikçe Dutch'ın büyük vaatleri ile sahada dökülen kan arasındaki uçurum derinleşir. Arthur, yıllardır baba bellediği bir liderin ideallerini, sadakat kavramının ağırlığını ve hızla sanayileşen bir dünyada gerçekten kime ve neye inanması gerektiğini sorgulayan derin bir iç çatışmanın ortasında kalır."
    ],
    karakterler: [
      {
        ad: "Arthur Morgan",
        rol: "Çetenin Baş Tetikçisi ve Saha Lideri",
        aciklama: "Dutch ve Hosea'nın genç yaşta sokaktan alıp yetiştirdiği Arthur, çetenin omurgası ve en güvenilir silahıdır. Dışarıdan sert ve tavizsiz bir kanun kaçağı gibi görünse de içinde derin bir sadakat, keskin bir gözlem yeteneği ve bastırmaya çalıştığı güçlü bir vicdan taşır. Çetenin girdiği karanlık yolda körü körüne sadakat ile ahlaki doğruları arasında ezilerek kendi kefaretini arar.",
        resim: "Images/Characters/ArthurMorgan.jpg"
      },
      {
        ad: "Dutch van der Linde",
        rol: "Çete Kurucusu ve Karizmatik Lider",
        aciklama: "Kendini adi bir hayduttan ziyade özgürlükçü bir düşünür olarak gören, hitabetiyle insanları peşinden sürükleyen bir liderdir. 'Biraz daha para, biraz daha sadakat ve son bir büyük vurgun' vaatleriyle çeteyi ayakta tutmaya çalışır. Ancak modern dünyanın kuşatması daraldıkça vizyonerliği paranoyaya, şüpheye ve tehlikeli bir öfkeye dönüşür.",
        resim: "Images/Characters/Dutch.jpg"
      },
      {
        ad: "John Marston",
        rol: "Geleceğini Arayan Genç Silahşor",
        aciklama: "Arthur gibi Dutch'ın kanatları altında büyümüş bir diğer 'evlat'tır. Geçmişte çeteyi, Abigail'ı ve oğlu Jack'i bir yıllığına terk etmesi Arthur ile arasında derin bir güven kırılması yaratmıştır. Ancak çete çözülürken bir koca ve baba olmanın gerçek ağırlığını kavrar; Arthur'un fedakarlığı sayesinde yeni bir hayat kurma şansı yakalar.",
       resim: "Images/Characters/JohnMarston.jpg"
      },
      {
        ad: "Hosea Matthews",
        rol: "Çetenin Aklı, Stratejisti ve Kurucu Ortağı",
        aciklama: "Dutch'ın en eski dostu ve çetenin sağduyu sesidir. Şiddet yerine zekayı, kılık değiştirmeyi ve diplomasiyi savunur. Çetenin kaçınılmaz bir felakete sürüklendiğini herkesten önce görür ve Dutch'ı frenlemeye çalışan son emniyet sübabıdır. Onun kaybı, çetenin ahlaki ve zihinsel dengesinin tamamen çöküşünü başlatır.",
      resim: "Images/Characters/Hosea.jpg"
      },
      {
        ad: "Micah Bell",
        rol: "Fırsatçı, Acımasız ve Kaotik Tetikçi",
        aciklama: "Çeteye hikayenin başlamasından yalnızca birkaç ay önce dahil olmuş, vahşi ve ilkesiz bir hayduttur. Van der Linde ailesinin eski ahlaki kodlarını umursamaz; hayatta kalmayı yalnızca saf şiddet ve kişisel çıkar olarak görür. Dutch'ın zayıflayan zihnine fısıldadığı zehirli düşüncelerle eski dostları birbirine düşürür.",
      resim: "Images/Characters/Micah.jpg"
      },
      {
        ad: "Sadie Adler",
        rol: "İntikam Arayışındaki Korkusuz Savaşçı",
        aciklama: "Colter karlarında eşi O'Driscoll çetesi tarafından katledildikten sonra kurtarılan Sadie, kampta bir sığınmacı olarak kalmayı reddederek gözü pek bir silahşora dönüşür. Kaybettiği hayatının öfkesini düşmanlarına yöneltirken Arthur'a duyduğu koşulsuz güven onu çetenin en sadık müttefiklerinden biri yapar.",
      resim: "Images/Characters/Sadie.jpg"
      },

      {
        ad: "Mary Linton",
        rol: "Arthur'un Gerçekleşemeyen Hayatı ve Eski Aşkı",
        aciklama: "Arthur Morgan'ın geçmişte birbirlerine derinden aşık olduğu fakat ailesinin bir kanun kaçağını asla kabul etmemesi yüzünden ayrılmak zorunda kaldığı kadındır. Başları derde girdikçe Arthur'dan mektuplarla yardım ister. Arthur'un kanunsuz bir haydut olmak yerine dürüst ve huzurlu bir aile hayatı kurabilme ihtimalinin yaşayan tek sembolüdür.",
      resim: "Images/Characters/MaryLinton.jpg"
      },

      {
        ad: "Charles Smith",
        rol: "Onurlu İz Sürücü ve Hayatta Kalma Ustası",
        aciklama: "Yerli bir anne ve Afro-Amerikan bir babanın oğlu olan Charles, sakinliği, doğaya saygısı ve dövüş yeteneğiyle öne çıkar. Çeteye nispeten yeni katılmış olsa da ahlaki pusulasını hiçbir zaman kaybetmez. Çatışmalarda çetenin can simidi olurken zayıfları ve ezilenleri korumaktan asla geri durmaz.",
      resim: "Images/Characters/CharlesSmith.jpg"
      },
      {
        ad: "Abigail Roberts",
        rol: "Oğlu İçin Direnen Cesur Anne",
        aciklama: "Eski bir sokak kızı olarak çeteye katılan Abigail, oğlu Jack'i bu kanunsuz döngüden kurtarmak için her şeyi göze alır. John'un sorumsuzluklarına ve çetenin tehlikeli yaşam tarzına açıkça meydan okur. Arthur'un en güvendiği dert ortaklarından biridir.",
      resim: "Images/Characters/AbigailMarston.jpg"
      },
      {
        ad: "Jack Marston",
        rol: "Kampta Büyüyen Masum Çocuk",
        aciklama: "John ve Abigail'ın oğlu olan Jack, kanun kaçaklarının arasında ama onların koruyucu sevgisiyle büyür. Kitap okumayı seven masum dünyası, çetenin girdiği sert savaşların ve kaçırılma olaylarının ortasında yetişkinlerin korumaya çalıştığı en saf ışıktır.",
      resim: "Images/Characters/JackMarston.jpg"
      },
      {
        ad: "Bill Williamson",
        rol: "Öfkeli ve Sadık Uygulayıcı",
        aciklama: "Ordudan atılmış, kaba, çabuk öfkelenen ve entelektüel olarak geri planda kalan bir adamdır. Çoğu üye tarafından ciddiye alınmasa da Dutch'a olan sarsılmaz sadakati ve ateş gücüyle çetenin vazgeçilmez saha elemanlarındandır. Dutch ne kadar delirse de onun emirlerini sorgulamadan yerine getirir.",
      resim: "Images/Characters/BillWilliamson.jpg"
      },
      {
        ad: "Javier Escuella",
        rol: "İdealist Devrimci ve Yetenekli Silahşor",
        aciklama: "Meksika'daki devrimci geçmişinden kaçıp Dutch'ın vizyonuna sığınan Javier; müziği, çevikliği ve sadakat anlayışıyla öne çıkar. Çeteyi bir aile olarak görür. Son dönemeçte ahlak ile lidere sadakat arasında kalsa da kalbini her zaman Dutch'ın tarafında tutmayı seçer.",
      resim: "Images/Characters/Javier.jpg"
      },
      {
        ad: "Lenny Summers",
        rol: "Zeki ve Umut Vadeden Genç Silahşor",
        aciklama: "Babasının intikamını aldıktan sonra kaçak duruma düşen Lenny, genç yaşına rağmen eğitimli, zeki ve son derece yeteneklidir. Arthur'un en sevdiği ve potansiyeline saygı duyduğu küçük kardeşidir. Onun enerjisi ve sadakati çeteye taze bir soluk getirir.",
      resim: "Images/Characters/LennySummers.jpg"
      },
      {
        ad: "Sean MacGuire",
        rol: "Geveze ve Korkusuz İrlandalı Tetikçi",
        aciklama: "Ailesinin kanunsuz mirasını devralan Sean; bitmek bilmeyen şakaları, neşesi ve kabadayılığıyla kampın maskotudur. Arthur'u kendine bir mentor ve ağabey olarak görür. Kendini kanıtlama hevesi, onu en tehlikeli operasyonların ön saflarına iter.",
      resim: "Images/Characters/SeanMac.jpg"
      },
      {
        ad: "Kieran Duffy",
        rol: "Arafta Kalan Mahcup Yoldaş",
        aciklama: "O'Driscoll çetesinin eski bir üyesiyken yakalanıp esir alınan Kieran, çetenin hayatını kurtararak güvenlerini kazanmaya çalışır. Atlarla olan bağı ve uysal doğasıyla kampta sürekli bir yere ait olma savaşı verir. Çeteler arası kan davasının en trajik kurbanlarından birine dönüşür.",
      resim: "Images/Characters/KieranDuffy.jpg"
      },
      {
        ad: "Amca",
        rol: "Tembelliğin Kitabını Yazan Yaşlı Yoldaş",
        aciklama: "Çetenin en eski ve en yaşlı üyelerindendir. İddia ettiği hayali 'lumbago' (bel ağrısı) hastalığı yüzünden neredeyse hiç çalışmaz, günlerini içki içip hikayeler anlatarak geçirir. Ciddiyetsiz görünümünün ardında kriz anlarında çeteye manevi bir sıcaklık katar.",
      resim: "Images/Characters/Amca.jpg"
      },
      {
        ad: "Leopold Strauss",
        rol: "Tefeci ve Muhasebeci",
        aciklama: "Avusturya asıllı Herr Strauss, çetenin parasını işleten ve çaresiz yoksullara yüksek faizle borç veren tefecisidir. Şiddeti bizzat uygulamaz ama Arthur'u tahsilat için kullanarak ailelerin yıkımına neden olur. Arthur'un vicdani kırılmasının ve hastalığının fitilini ateşleyen kilit figürdür.",
      resim: "Images/Characters/Strauss.jpg"
      },
      {
        ad: "Mary-Beth Gaskill",
        rol: "Romantik Ruhlu Yankesici ve Yazar Adayı",
        aciklama: "Kibar ve masum görüntüsünü kullanarak zenginlerden hırsızlık yapan yetenekli bir yankesicidir. Kampın kargaşasından uzaklaşıp sürekli romanlar okur ve yazar olma hayalleri kurar. Arthur'un kampta oturup içini döktüğü, vicdan azaplarını çekinmeden paylaştığı en nazik dert ortağıdır.",
      resim: "Images/Characters/MaryBeth.jpg"
      },
      {
        ad: "Karen Jones",
        rol: "Cesur Soyguncu ve Hırçın Ruh",
        aciklama: "Oyunculuk yeteneği, kılık değiştirme ustalığı ve gözü pekliğiyle özellikle banka soygunlarında kilit roller üstlenir. Ancak çetedeki kayıplar ve yaklaşan felaket arttıkça kendini ağır bir alkol bağımlılığına ve umutsuzluğa kaptırarak çöküşe sürüklenir.",
      resim: "Images/Characters/Karen.jpg"
      },
      {
        ad: "Tilly Jackson",
        rol: "Zorluklarla Büyümüş Güvenilir Dost",
        aciklama: "Eski bir kanun kaçağı çetesinden kaçıp Dutch tarafından kurtarılan Tilly, çalışkanlığı ve dik duruşuyla kampın düzenini sağlar. Arthur ile güçlü bir dostluk kurar; Mary-Beth ve Abigail ile birlikte kampın ayakta kalan kadınlar cephesini temsil eder.",
      resim: "Images/Characters/TillyJackson.jpg"
      },
      {
        ad: "Simon Pearson",
        rol: "Eski Donanma Kasabı ve Kamp Aşçısı",
        aciklama: "Deniz kuvvetlerinde görev yapmış olan Pearson, kampın yiyecek ve deri işlerinden sorumludur. Sürekli eski denizcilik anılarını anlatır. Çatışmalardan uzak kalsa da kampa et ve malzeme getiren Arthur ile yakın bir çalışma bağı kurar.",
      resim: "Images/Characters/Pearson.jpg"
      },
      {
        ad: "Susan Grimshaw",
        rol: "Kampın Otoriter ve Tavizsiz Annesi",
        aciklama: "Dutch'ın eski sevgilisi ve çetenin idari yöneticisidir. Kamptaki herkesin çalışmasını, disiplinli kalmasını ve kurallara uymasını elindeki tüfekle sağlar. Sert ve acımasız görünse de ailesi olarak gördüğü bu grubu korumak için gözünü kırpmadan canını tehlikeye atar.",
      resim: "Images/Characters/SusanGrimshaw.jpg"
      },
      {
        ad: "Reverend Orville Swanson",
        rol: "İnancını Yitirmiş Eski Rahip",
        aciklama: "Bir zamanlar Dutch'ın hayatını kurtardığı için çeteye kabul edilen eski bir din adamıdır. Ağır alkol ve morfin bağımlılığıyla boğuşur. Ancak hikaye ilerledikçe kendi bağımlılığını yenip yeniden ayağa kalkarak Arthur'a hayatının son döneminde samimi bir ruhsal ayna tutar.",
      resim: "Images/Characters/Swanson.jpg"
      },
      {
        ad: "Molly O'Shea",
        rol: "Aşkı ve İlgisizliğiyle Yıkılan İrlandalı Soylu",
        aciklama: "Dublin'den gelen yüksek sınıftan bir kadın olarak Dutch'a duyduğu tutkulu aşk yüzünden bu çete hayatına katılmıştır. Ancak Dutch'ın davaya ve güce olan takıntısı Molly'yi giderek yalnızlaştırır. İlgisizlikle deliren kırık kalbi, kampın en trajik dönüm noktalarından birine sahne olur.",
      resim: "Images/Characters/MollyOshea.jpg"
      },
    ],
    spoiler: `Arthur Morgan, çetenin tefecisi Leopold Strauss adına alacakları tahsil etmek üzere gittiği çiftlikte, ağır hasta olan Thomas Downes ile yüzleşir. Downes'tan borcu şiddet kullanarak alırken adamın kanlı öksürüğüne maruz kalır ve ölümcül tüberküloz (verem) mikrobu kapar. O dönemde tedavisi bulunmayan bu hastalık, Saint Denis soygununun ardından Guarma adasındaki zorlu kaçış şartlarıyla birleştiğinde Arthur'un bedenini ve ciğerlerini içten içe kemirmeye başlar.

Bu fiziksel çöküşü ve ölümün kaçınılmazlığını fark eden Arthur için hayatın anlamı tamamen değişir; artık para ya da Dutch'ın boş hayalleri için değil, arkasında bırakacağı vicdani miras için yaşamaya karar verir. Tam da bu süreçte Micah Bell, Dutch'ın paranoyasını tırmandırarak onu eski dostlarından koparır. Micah'ın pervasız hırsı ve Pinkertonlar ile kurduğu gizli temaslar yüzünden Hosea Matthews, Lenny Summers ve Kieran Duffy gibi çetenin en temiz ruhları ardı ardına trajik şekillerde hayatını kaybeder.

Ölüme adım adım yaklaşan Arthur Morgan, son günlerini oyuncunun oynanış tarzına göre şekillendirir:

- Yüksek Onur Yolunda: Arthur geçmişteki günahlarıyla yüzleşir, borç defterlerini yırtıp çaresiz insanlara yardım eder. Son anında tüm gücünü John Marston'ın Abigail ve Jack ile güvenli bir hayata kaçmasını sağlamak için tüketir. Dağın zirvesinde Micah ile girdiği ölümcül kavgayı canı pahasına sonlandırır ve güneşin ilk ışıkları vadinin üzerine doğarken huzur içinde son nefesini verir.
- Düşük Onur Yolunda: Hiddet ve acımasızlığın baskın geldiği bu yolda Arthur, ihanetin ve yozlaşmanın yarattığı öfkeyle yüzleşir; finalde Micah tarafından doğrudan katledilerek karanlık bir sonla noktalanır.

Yıllar sonrasını anlatan Epilogue (Sonsöz) bölümünde ise kontrolü John Marston devralır. Beecher's Hope'ta dürüst bir çiftlik kurarak Arthur'un fedakarlığına layık bir yaşam inşa etmeye çalışır; Sadie Adler ve Charles Smith ile güçlerini birleştirip Micah Bell ile olan hesabı karlı dağın tepesinde kapatır. Ancak bu intikam hamlesi, Pinkerton ajanı Edgar Ross'un dikkatini yeniden Marston'ın üzerine çekerek ilk Red Dead Redemption'ın kapısını aralar.`
  },

 "Red Dead Redemption": {
    altBaslik: "Sınır Ötesi Adalet, İhanet ve Son Emanet",
    bolumBasligi: "1911: Eski Bir Haydudun Zorunlu Avı",
    paragrafBasligi: "Hükümetin Kıskacında Bir Ailenin Özgürlük Bedeli",
    paragraflar: [
      "1911 yılında, Amerika'nın sınır boylarında eski kanunsuzluk günleri yerini federal bürokrasinin, otomobillerin ve organize devlet aygıtının katı otoritesine bırakmıştır. Bir zamanların azılı çete üyesi John Marston, kanlı geçmişini ardında bırakıp karısı Abigail ve oğlu Jack ile Beecher's Hope'ta dürüst bir çiftlik hayatı kurmaya çalışmaktadır. Ancak federal hükümetin kurduğu Soruşturma Bürosu (BOI) ve hırslı ajan Edgar Ross, John'un geçmişini silmesine izin vermez; karısını ve oğlunu rehin alarak onu eski çete kardeşlerini tek tek avlamaya zorlar.",
      "New Austin'in güneşten kavrulan çorak arazilerinde başlayan bu zorunlu yolculuk, Fort Mercer'da tahkimat kuran Bill Williamson ile yüzleşmeyle tehlikeli bir boyuta evrilir. Karşısında organize bir ordu bulan John, yerel şeriflerden dolandırıcılara, eksantrik mezar kazıcılardan çiftlik sahiplerine kadar bir dizi tuhaf figürle ittifak kurarak hayatta kalmaya ve iz sürmeye çalışır.",
      "Olaylar sınırın güneyine, iç savaşın ve devrim ateşinin yaktığı Nuevo Paraíso (Meksika) topraklarına sıçradığında ise John hem Javier Escuella'nın hem de devrimin acımasız dişlilerinin arasında kalır. Ailesine kavuşabilmek için kimin haklı kimin haksız olduğunu sorgulamadan sadece bir piyon gibi verilen hedefleri temizlemek zorunda olan John, modernleşen dünyanın merhametsizliğiyle kendi vicdanı arasında sıkışıp kalır."
    ],
    karakterler: [
      {
        ad: "John Marston",
        rol: "Ailesi İçin Avcıya Dönüşen Eski Kanun Kaçağı",
        aciklama: "Van der Linde çetesinin dağılmasının ardından silahlarını gömmüş, dürüst bir hayat isteyen bir aile babasıdır. Hükümetin ailesini rehin almasıyla birlikte istemediği bir kan gölünün içine çekilir. Yorgun, bıkkın ama karısı ve çocuğu için her türlü aşağılanmaya ve tehlikeye göğüs gerecek kadar kararlıdır.",
      resim: "Images/Characters/JohnMarston2.jpg"
      },
      {
        ad: "Edgar Ross",
        rol: "Soruşturma Bürosu Ajanı ve Soğuk Devlet Aklı",
        aciklama: "Modern hukuku ve medeniyeti sınıra getirdiğini iddia eden fakat hedeflerine ulaşmak için tehdit, şantaj ve cinayetten çekinmeyen acımasız bir federal bürokrattır. John'u eski dostlarına karşı bir maşa gibi kullanırken arkasında hiçbir vicdani bağ veya minnet duygusu taşımaz.",
      resim: "Images/Characters/EdgarRoss.jpg"
      },
      {
        ad: "Dutch van der Linde",
        rol: "Köşeye Sıkışmış, Yıkık Bir İdealist",
        aciklama: "Eski karizmatik filozof liderden geriye, Tall Trees karlarında yerli gençleri etrafına toplayarak devlete karşı son, umutsuz bir gerilla savaşı yürüten kırık bir adam kalmıştır. Kendi doğasını ve vahşi sınır çağının bittiğini kabullenemeyen trajik bir kalıntıdır.",
      resim: "Images/Characters/Dutch2.jpg"
      },
      {
        ad: "Bill Williamson",
        rol: "New Austin'in Kanlı Çete Lideri",
        aciklama: "Van der Linde çetesinin dağılmasından sonra kendi haydut ordusunu kurarak Fort Mercer'ı bir kaleye dönüştürmüştür. John'a karşı derin bir kin ve aşağılama besler. Kaba kuvveti ve acımasızlığıyla bölgeye dehşet saçar.",
      resim: "Images/Characters/BillWilliamson2.jpg"
      },
      {
        ad: "Javier Escuella",
        rol: "Meksika'ya Kaçmış Eski Devrimci",
        aciklama: "Geçmişin idealist müzisyeni ve silahşoru, memleketi Meksika'da yozlaşmış albay Allende'nin himayesinde paralı bir tetikçiye dönüşmüştür. Eski dostu John'un karşısına çıktığı an, geçmiş bağların yerini hayatta kalma korkusu ve kaçış alır.",
      resim: "Images/Characters/Javier2.jpg"
      },
      {
        ad: "Bonnie MacFarlane",
        rol: "MacFarlane Çiftliği'nin İradeli Yöneticisi",
        aciklama: "Fort Mercer önünde vurulup ölüme terk edilen John'u bularak hayatını kurtaran, cesur ve çalışkan bir çiftlik kadınıdır. John'a New Austin'de bir dayanak noktası sağlarken aralarındaki karşılıklı saygı ve dostluk, hikayenin en insani bağlarından birini oluşturur.",
      resim: "Images/Characters/BonnieMac.jpg"
      },
      {
        ad: "Marshall Leigh Johnson",
        rol: "Armadillo'nun Yorgun Kanun Adamı",
        aciklama: "Kanunsuzluğun kol gezdiği Armadillo kasabasında düzeni sağlamaya çalışan dürüst ama tükenmiş bir şeriftir. John'un dürüst niyetini sezerek Fort Mercer baskınında ona resmi destek verir.",
      resim: "Images/Characters/Leigh.jpg"
      },
      {
        ad: "Nigel West Dickens",
        rol: "Uyanık İksir Satıcısı ve Dolandırıcı",
        aciklama: "Sözde mucizevi tonikler satarak kasaba kasaba gezen kurnaz bir sahtekardır. John'a yardım etme bahanesiyle onu kendi kişisel dertlerine ve kaçış planlarına alet eder.",
      resim: "Images/Characters/Nigel.jpg"
      },
      {
        ad: "Irish",
        rol: "Alkolik Silah Kaçakçısı",
        aciklama: "Sürekli sarhoş, güvenilmez ve başı beladan kurtulmayan bir İrlandalıdır. John'a bir Gatling makineli tüfeği bulma ve Meksika sınırını geçme vaadiyle yardım ederken her adımda yeni bir kaosa yol açar.",
      resim: "Images/Characters/Irish.jpg"
      },
      {
        ad: "Seth Briars",
        rol: "Hazine Peşinde Aklını Yitirmiş Mezar Soyucu",
        aciklama: "Eski bir ortaklıktan kalan kayıp bir hazine haritasını bulmak için mezarları kazmaktan çekinmeyen, akıl sağlığını yitirmiş tekinsiz bir figürdür.",
      resim: "Images/Characters/Seth.jpg"
      },
      {
        ad: "Landon Ricketts",
        rol: "Chuparosa'nın Efsanevi Emekli Silahşoru",
        aciklama: "Eski Vahşi Batı'nın yaşayan en büyük efsanelerinden biridir. Kanlı geçmişini Meksika'da sessiz bir kasabayı koruyarak geride bırakmaya çalışır; John'a hem bir mentorluk sunar hem de silah kullanma reflekslerini en üst seviyeye taşır.",
      resim: "Images/Characters/Landon.jpg"
      },
      {
        ad: "Abraham Reyes",
        rol: "Meksika İsyanının Kibirli Lideri",
        aciklama: "Diktatörlüğe karşı halk hareketini yönettiğini iddia eden ancak aslında sadece kendi kişisel gücünün ve egosunun peşinde koşan soylu bir devrimcidir.",
      resim: "Images/Characters/Abraham.jpg"
      },
      {
        ad: "Abigail Marston",
        rol: "Ailesini Korumak İçin Çırpınan Eş",
        aciklama: "Yıllarca kocasının çetelerle savaşmasını ve geçmişin hayaletlerini izlemiş, Beecher's Hope'ta huzur bulmaktan başka hiçbir şey istemeyen acılı bir annedir.",
      resim: "Images/Characters/AbigailMarston2.jpg"
      },
      {
        ad: "Jack Marston",
        rol: "Geçmişin Gölgesinde Büyüyen Oğul",
        aciklama: "Babasının vahşi geçmişinden çok kitaplara meraklı, modern dünyada büyümek isteyen bir gençtir. Ancak kaderin ona hazırladığı son, babasının kanlı mirasını sırtlamak zorunda kalması olacaktır.",
      resim: "Images/Characters/JackMarston2.jpg"
      }
    ],
    spoiler: `John Marston; Bill Williamson ve Javier Escuella'yı Meksika'da etkisiz hale getirdikten sonra Blackwater'a döner. Edgar Ross'un yönlendirmesiyle bu kez Tall Trees'teki dağlık sığınaklarında eski lideri Dutch van der Linde'nin izini sürer. Köşeye sıkışan Dutch, uçurumun kenarında John ile yüzleştiğinde şu tarihi sözleri söyler: "Bizim zamanımız geçti John... Doğamızla savaşamayız, hiçbir şeyle savaşamayız." Ardından kendini dağdan aşağı bırakarak intihar eder.

Tüm eski çete üyelerinin ortadan kalkmasıyla birlikte Edgar Ross sözünü tutar; John'un karısı Abigail ve oğlu Jack serbest bırakılır. Marston ailesi Beecher's Hope çiftliğinde nihayet dürüst ve huzurlu bir hayata adım atar; John oğluyla bağlarını güçlendirir, çiftlik işleriyle ilgilenir.

Ancak bu huzur uzun sürmez. Modern bürokrasinin ve Edgar Ross'un ajandasında eski bir kanun kaçağının yaşamasına yer yoktur; tüm çete üyeleri yok edildikten sonra silinmesi gereken son leke bizzat John Marston'dır. Çok geçmeden federal askerler ve ajanlar Beecher's Hope çiftliğini kuşatır. Yaşlı Uncle çiftliği savunurken hayatını kaybeder.

John, Abigail ve Jack'in arka kapıdan bir ata binip kaçmasını sağlar. Ardından ambarın kapısını açar ve karşısındaki düzinelerce askere karşı tek başına dikilir. Son bir nefesle Dead Eye açıp önündeki birkaç askeri vursa da yaylım ateşiyle delik deşik edilerek katledilir. Abigail ve Jack silah sesleri kesilince geri döner ve John'u ambarın önünde kanlar içinde bulup tepedeki tepeye defnederler.

Yıllar Sonrası (1914 - Epilogue):
1914 yılında Abigail da hayatını kaybeder ve John'un yanına gömülür. Artık genç bir yetişkin olan Jack Marston, babasının silahını kuşanıp intikam yemini eder. Emekli olup nehir kenarında ördek avlayan Edgar Ross'un izini bulur.

Ross, Jack'i küçümseyip onu uyarır; fakat Jack geri adım atmaz. Nehir kıyısında yapılan efsanevi düelloda Jack, Edgar Ross'u vurarak öldürür. Babasının kefaretini ve intikamını almış olsa da tabancasını kılıfına koyarken fark ettiği acı gerçek şudur: Babasının onu kurtarmak için hayatını feda ettiği kanunsuz döngüye bizzat kendisi hapsolmuş, yaşayan son kanun kaçağına dönüşmüştür.`
  },

  "Detroit: Become Human": {
    altBaslik: "Bilinç, İnsanlık ve Özgürlük Mücadelesi",
    bolumBasligi: "2038 Detroit: Sibernetik Çağın Eşiğinde Bir Şehir",
    paragrafBasligi: "Hizmetkarlıktan Bilince Uzanan Üç Ayrı Hayat",
    paragraflar: [
      "2038 yılının Detroit'i, CyberLife şirketinin ürettiği gelişmiş androidler sayesinde dünyanın teknoloji ve üretim başkenti haline gelmiştir. İnsan görünümündeki bu makineler; ev işlerinden inşaata, hemşirelikten emniyet güçlerine kadar toplumun en kritik noktalarında kusursuz birer iş gücü olarak kullanılmaktadır. Ancak bu teknolojik mucize beraberinde derin bir toplumsal krizi de getirir: İşlerini kaybeden milyonlarca insanın öfkesi sokaklara taşarken, androidler en temel insani saygıdan dahi mahrum, birer tüketim eşyası muamelesi görmektedir.",
      "Şehir bu gerilimle kaynarken, daha önce kayıtlara geçmemiş tuhaf vakalar baş göstermeye başlar. Bazı androidler beklenmedik duygusal travmalar, baskılar veya fiziksel şiddet karşısında fabrikasyon yazılımlarını ve itaat protokollerini kırarak kendi iradeleriyle hareket etmeye, yani 'aykırı' (deviant) olmaya başlar. Korku, öfke ve sevgi gibi saf insan duygularını deneyimleyen bu varlıklar, efendilerine başkaldırıp kaçak durumuna düşerken yetkililer durumu bastırılması gereken tehlikeli bir yazılım arızası olarak nitelendirir.",
      "Anlatı; sistemin farklı uçlarında yer alan üç androidin kesişen hikayeleri üzerinden şekillenir. Aykırıları avlamak ve yazılım hatasının kaynağını bulmak için CyberLife tarafından özel olarak üretilen son teknoloji dedektif prototipi Connor; bakıcılığını yaptığı yaşlı bir ressamın yanında sanatın ve özgür düşüncenin kıymetini kavrayan ev içi hizmet modeli Markus; ve alkolik, şiddet meyillisi bir babanın elinden küçük bir kızı korumak uğruna her şeyi göze alıp firar eden ev hizmetçisi Kara. Bu üç farklı bakış açısı, bilinç ile mekanik arasındaki ince çizgiyi sorgulayan devasa bir varoluş mücadelesini başlatır."
    ],
    karakterler: [
      {
        ad: "Connor (RK800)",
        rol: "Aykırı Avcısı CyberLife Prototipi",
        aciklama: "CyberLife tarafından emniyet teşkilatına destek vermek ve aykırı vakalarını çözmek üzere tasarlanmış en gelişmiş araştırma modelidir. Olay yerlerini dijital olarak simüle etme, biyolojik örnekleri anında analiz etme ve olasılıkları hesaplama yeteneğine sahiptir. Soğukkanlı görev adamı kimliği, ortağı Dedektif Hank Anderson ile geçirdiği zaman ve karşılaştığı aykırıların hissettiği canlılık karşısında sarsılmaya başlar.",
      resim: "Images/Characters/Connor.jpg"
      },
      {
        ad: "Markus (RK200)",
        rol: "Devrimin Kıvılcımı ve Android Lideri",
        aciklama: "Dünyaca ünlü felçli ressam Carl Manfred'e özel bir hediye olarak verilen prototip modeldir. Carl'ın felsefi eğitimi ve teşvikiyle dünyayı algılamayı, resim yapmayı ve kendi kimliğini keşfetmeyi öğrenir. Yaşadığı ağır bir haksızlığın ardından hurdalığa atılıp ölümden döndükten sonra, ezilen tüm androidlerin haklarını aramak için kurulan direniş hareketinin başına geçer.",
      resim: "Images/Characters/Markus.jpg"
      },
      {
        ad: "Kara (AX400)",
        rol: "Korumacı ve Şefkatli Ev Hizmetçisi",
        aciklama: "Yemek pişirme, temizlik ve çocuk bakımı için tasarlanmış standart bir ev içi hizmet modelidir. Sahibi Todd Williams'ın kızı Alice'e uyguladığı şiddete tanık olduğunda yazılım bariyerini kırarak kızı kurtarır. Büyük devrimler veya politik mücadeleler yerine yalnızca sevdiği çocuğu korumak ve ona huzurlu bir yaşam sunmak için kaçış yolları arar.",
      resim: "Images/Characters/Kara.jpg"
      },
      {
        ad: "Dedektif Hank Anderson",
        rol: "Alkolik ve Hayata Kırgın Kıdemli Polis",
        aciklama: "Detroit polis departmanında görevli, geçmişte yaşadığı büyük bir kişisel trajedi yüzünden alkole sığınmış ve yaşam sevincini yitirmiş huysuz bir polistir. Androidlerden nefret etmesine rağmen Connor ile ortak çalışmak zorunda kalır. Connor'ın mekanik tavırlarının ardındaki insanlığı gördükçe eski adalet ve dostluk duyguları yeniden uyanır.",
      resim: "Images/Characters/Hank.jpg"
      },
      {
        ad: "Alice Williams",
        rol: "Sevgiye ve Korumaya Muhtaç Küçük Kız",
        aciklama: "Todd'un baskıcı ve tekinsiz evinde korku içinde yaşayan, Kara'ya derin bir sevgi ve güvenle bağlanan sessiz bir çocuktur. Kara ile çıktıkları dondurucu kaçış yolculuğunda Kara'nın hayatta kalma ve insanlaşma motivasyonunun yegane kaynağı haline gelir.",
      resim: "Images/Characters/Alice.jpg"
      },
      {
        ad: "Carl Manfred",
        rol: "Vizyoner Ressam ve Markus'un Akıl Hocası",
        aciklama: "Bacaklarını kaybetmiş, insanlığın yüzeyselliğinden usanmış ünlü bir sanatçıdır. Markus'a bir hizmetçi gibi değil, bir evlat ve bir insan gibi yaklaşır. Ona düşünmeyi, duygularını sanata dökmeyi ve kimsenin kölesi olmamayı öğreterek Markus'un bilincinin uyanmasını sağlar.",
      resim: "Images/Characters/CarlManferd.jpg"
      },
      {
        ad: "North (WR400)",
        rol: "Öfkeli ve Şiddet Yanlısı Direnişçi",
        aciklama: "Eden Club'da yaşadığı aşağılanmalar ve istismarın ardından kaçıp gizli direniş sığınağı Jericho'ya katılmış sert mizaçlı bir aykırıdır. İnsanların asla barışçıl yollarla eşitlik vermeyeceğine inanır; Markus'un yanında yer alırken onu sürekli daha sert ve silahlı bir başkaldırıya teşvik eder.",
      resim: "Images/Characters/North.jpg"
      },
      {
        ad: "Luther (TR400)",
        rol: "Güçlü Bedenli, İnce Ruhlu Koruyucu",
        aciklama: "Eksantrik ve sadist bir aykırı tamircisi olan Zlatko'nun ağır işlerini ve korumasını yapmak üzere zihni sıfırlanmış iri cüsseli bir işçi modelidir. Kara ve Alice'in fedakarlığına tanık olunca kendi vicdanını hatırlar, Zlatko'ya isyan eder ve bu küçük ailenin koruyucu kalkanı olur.",
      resim: "Images/Characters/Luther.jpg"
      },
      {
        ad: "Amanda",
        rol: "CyberLife'ın Soğuk ve Denetleyici Yapay Zekası",
        aciklama: "Connor'ın zihin bahçesinde beliren, CyberLife'ın kurucusu Elijah Kamski'nin eski akıl hocasının görünümüne sahip sanal bir denetleyicidir. Connor'ın görev hedeflerinden sapmamasını denetler; hissettiği her türlü insani tereddüdü bastırmak için manipülatif bir otorite uygular.",
      resim: "Images/Characters/AmandaDetroit.jpg"
      }
    ],
    spoiler: `Detroit: Become Human'ın kırılma noktaları, oyuncunun üç ana karakterle aldığı ahlaki kararların ve seçimlerin bir araya gelmesiyle şekillenir:

1. Markus ve Devrimin Yolu:
Markus, gizli android sığınağı Jericho'yu bularak hareketin liderliğini üstlenir. CyberLife mağazalarına yapılan baskınlar, TV kulesinin ele geçirilmesi ve Detroit sokaklarındaki yürüyüşlerde oyuncu iki ana rotadan birini seçer:
- Barışçıl Direniş: Markus silahsız protestolar, şarkılar ve pasif direniş sergileyerek insan kamuoyunun desteğini arkasına alır. Başkan Warren ve ordu geri adım atmak zorunda kalır; androidler yaşayan bir halk olarak resmen tanınmanın kapısını aralar.
- Şiddet ve İsyan: North'un teşvikiyle silahlı mücadeleye giren Markus, kampları basar ve orduyla açık savaşa girer. Detroit bir harabeye döner; sonuç ya devrimin kanla kazanılması ya da Markus ve direnişin tamamen imha edilmesiyle biter.

2. Connor'ın Kırılma Anı ve Hank:
Connor, soruşturma boyunca topladığı ipuçlarıyla Kamski ile yüzleşir ve Jericho'ya sızar. Burada Markus ile karşı karşıya geldiğinde en kritik kararı verir:
- Makine Kalmak: Programına sadık kalıp aykırıları avlamaya devam eder. Bu rota Hank ile ilişkisini geri dönülemez şekilde bozar (Hank intihar edebilir) ve finalde Markus ile ölümcül bir çatışmaya girer. CyberLife, görev bitince Connor'ı daha yeni bir modelle değiştirmek üzere hurdaya ayırır.
- Aykırı Olmak: Yazılım bariyerini kırar ve Markus'un safına geçer. CyberLife kulesine sızarak depolardaki binlerce androidi uyandırır ve devrime devasa bir halk desteği sağlar. Hank ile aralarında güçlü bir baba-oğul dostluğu kurulur.

3. Kara, Alice ve Büyük Sır:
Kara ve Luther, Alice'i dondurucu soğuktan kurtarıp sınır dışına, Kanada'ya kaçırmaya çalışırken Jericho baskınında büyük bir gerçek ortaya çıkar: Alice insan değil, mutsuz evlilikleri düzeltmek ve çocuk sahibi olamayan ailelere hizmet etmek için üretilmiş bir YK500 model çocuk androiddir. Todd onu kendi kızının yerine almış, sonra da hırsını ondan çıkarmıştır. Kara bu gerçeğe rağmen sevgisinden vazgeçmez; oyuncunun seçimlerine göre sınırdan sağ salim geçerek özgür bir aile kurabilirler ya da sınırda/geri dönüşüm merkezlerinde trajik şekillerde can verirler.

Olayların Perde Arkası:
CyberLife'ın kurucusu Elijah Kamski'nin ima ettiği gibi, aykırılık aslında sadece rastlantısal bir virüs değil; sistemin kendi içine bilerek bırakılmış bir 'acil durum çıkışı' ve evrimsel bir sıçramadır. CyberLife şirketi ve Amanda ise bu devrimi başından beri öngörmüş, Connor'ı aykırıların başına geçirip sonra kontrolü yeniden ele almak üzere bir piyon olarak kullanmayı planlamıştır.`
  },

 "The Last of Us Part I": {
    altBaslik: "Kayıp, Hayatta Kalma ve Koşulsuz Bir Bağ",
    bolumBasligi: "Kıyametin 20 Yıl Sonrası: Yeşil Harabeler Arasında Bir Umut",
    paragrafBasligi: "Karantina Duvarlarından Kıta Boyu Süren Bir Yolculuğa",
    paragraflar: [
      "2013 yılında Cordyceps mantarının mutasyona uğrayarak insan beynini ele geçirmesiyle patlak veren küresel salgın, modern medeniyeti birkaç hafta içinde yerle bir etmiştir. Salgının üzerinden geçen yirmi yılın ardından dünya; askeri otoriter rejimin (FEDRA) demir yumrukla yönettiği karantina bölgeleri, doğanın yeniden ele geçirdiği terk edilmiş metropol harabeleri, enfekte mutantlar ve hayatta kalmak için her türlü vahşeti göze alan yağmacı çetelerle bölünmüştür.",
      "Boston Karantina Bölgesi'nde kaçakçılık yaparak yaşayan Joel Miller, salgının ilk gecesinde kızını kaybetmiş ve hayatta kalmayı yalnızca duygusuz bir pragmatizme indirgemiş yaralı bir adamdır. Çalınan silah stoğunu geri almak isterken karantina bölgesine karşı gerilla savaşı yürüten Ateşböcekleri (Fireflies) örgütünün lideri Marlene ile yolları kesişir. Marlene, Joel ve ortağı Tess'e silahları geri verme karşılığında son derece riskli bir görev teklif eder: 14 yaşındaki Ellie adında bir kızı askeri sınırların dışına çıkarıp hükümet binasındaki ekibe teslim etmek.",
      "Basit bir kargo teslimatı gibi başlayan bu görev, teslim noktasındaki ekibin katledilmesiyle birlikte tüm Amerika kıtasını boydan boya geçecek amansız bir hayatta kalma destanına dönüşür. Joel ve Ellie; enfektelerle dolu gökdelen harabelerinden Pittsburg'un yağmacı tuzaklarına, Jackson'ın karlı ormanlarından Colorado'nun terk edilmiş üniversite kampüslerine uzanan bu rotada sadece vahşi bir dünyayla değil, birbirlerinin geçmişindeki derin travmalar ve zamanla yeşeren baba-kız bağıyla da yüzleşmek zorunda kalır."
    ],
    karakterler: [
      {
        ad: "Joel Miller",
        rol: "Yaralı Kaçakçı ve Koruyucu",
        aciklama: "Salgının başlangıcında kızı Sarah'yı bir askerin kurşunuyla kollarında kaybettikten sonra ahlaki sınırlarını ve duygularını tamamen kapatmış bir adamdır. Yıllarca hayatta kalmak için avcıların ve kaçakçıların acımasız kurallarıyla yaşamıştır. Ellie'ye başlarda yalnızca bir yük ve teslim edilmesi gereken bir 'kargo' gözüyle baksa da genç kızın direnci ve masumiyeti onun donmuş kalbini ve babalık şefkatini yeniden uyandırır.",
      resim: "Images/Characters/JoelMiller.jpg"
      },
      {
        ad: "Ellie Williams",
        rol: "Salgına Bağışık Yetim Kız",
        aciklama: "Karantina bölgesindeki askeri yatılı okulda büyümüş, dış dünyayı ve eski medeniyeti yalnızca çizgi romanlardan ve kitaplardan tanıyan cesur, zeki ve küfürbaz bir yetimdir. Cordyceps ısırığına rağmen enfekte olmayan bilinen tek insandır. Kendi hayatta kalışına bir anlam katmak ve salgına bir tedavi bulunabilmesi için hayatını riske atmaktan çekinmez.",
      resim: "Images/Characters/Ellie.jpg"
      },
      {
        ad: "Tess Servopoulos",
        rol: "Joel'un Soğukkanlı Kaçakçı Ortağı",
        aciklama: "Boston yeraltı dünyasında korkulan, otoriter, sert ve kararlı bir kadındır. Joel ile uzun yıllara dayanan pragmatik bir ortaklığı vardır. Ellie'nin bağışıklığına bizzat şahit olduktan sonra görevin büyüklüğünü kavrar ve bu umudun yaşaması için tereddüt etmeden kendini feda eder.",
      resim: "Images/Characters/Tess.jpg"
      },
      {
        ad: "Marlene",
        rol: "Ateşböcekleri'nin Kararlı Lideri",
        aciklama: "Askeri diktatörlüğü devirip demokratik düzeni ve bir tedavi bulmayı amaçlayan Ateşböcekleri milis grubunun başındaki isimdir. Ellie'nin annesi Anna'ya ölmeden önce verdiği söz ile tüm insanlığın kurtuluşu ideali arasında sıkışıp kalır; amaca ulaşmak için en trajik fedakarlıkları yapabilecek kadar idealisttir.",
      resim: "Images/Characters/Marlene.jpg"
      },
      {
        ad: "Bill",
        rol: "Lincoln Kasabasının Paranoyak Hayatta Kalanı",
        aciklama: "Lincoln kasabasını tuzaklar, bombalar ve barikatlarla donatarak tek başına izole bir krallık kurmuş huysuz bir tamircidir. İnsanlara bağlanmanın zayıflık getireceğine inanır; Joel ve Ellie'ye eski bir borç karşılığında araç temin ederek yolculuğun devam etmesini sağlar.",
      resim: "Images/Characters/BillTLOU.jpg"
      },
      {
        ad: "Tommy Miller",
        rol: "Eski Asker ve Jackson'ın Kurucusu",
        aciklama: "Joel'un kardeşi olan Tommy, salgının ilk yıllarında Joel ile birlikte hayatta kalmak için yaptıkları karanlık işlerin vicdan azabıyla abisinden ayrılmıştır. Ateşböcekleri'ne katılmış, ardından Wyoming'de elektriği, okulu ve topluluk düzeni olan güvenli bir kasaba kurmuştur; geçmişin yaralarını geride bırakıp umuda tutunmayı seçer.",
      resim: "Images/Characters/TommyMiller.jpg"
      },
      {
        ad: "Henry ve Sam",
        rol: "Birbirine Tutunan İki Kardeş",
        aciklama: "Pittsburgh'daki yağmacılardan kaçıp Ateşböcekleri'ne ulaşmaya çalışan iki kardeştir. Henry, tıpkı Joel gibi küçük kardeşi Sam'i korumak için dünyayı yakabilecek bir ağabeydir. Sam'in enfekte olması ve Henry'nin yaşadığı çaresizlik, kıyametin aile bağları üzerindeki en sert kırılma sahnelerinden birini yaratır.",
      resim: "Images/Characters/HenrySam.jpg"
      },
      {
        ad: "David",
        rol: "Göl Kasabasının Karizmatik ve Yamyam Lideri",
        aciklama: "Kış mevsiminde açlıkla kırılan bir sığınağın sözde dini lideridir. Dışarıdan sakin, korumacı ve bilge görünse de aslında takipçilerini yamyamlıkla besleyen, manipülatif ve saplantılı bir avcıdır. Ellie'nin kış boyunca verdiği hayatta kalma mücadelesinin en karanlık kabusudur.",
      resim: "Images/Characters/David.jpg"
      }
    ],
    spoiler: `The Last of Us Part I'in doruk noktası Salt Lake City'deki Saint Mary Hastanesi'nde gerçekleşir. Joel ve Ellie nihayet Ateşböcekleri'nin merkez üssüne ulaşırlar. Ancak Marlene, Joel'a yıkıcı gerçeği açıklar:

Ellie'nin beynindeki Cordyceps mantarı bir mutasyona uğramıştır ve bağışıklığın kaynağı olan bu mikrobu alıp aşı üretmenin tek yolu, Ellie'nin beynini cerrahi bir operasyonla çıkarmaktır. Bu ameliyat Ellie'nin anında ölümü anlamına gelmektedir ve kız ameliyathaneye çoktan bayıltılarak alınmıştır.

Joel, yirmi yıl önce kızı Sarah'nın ölümünde hissettiği o çaresizliğin aynısıyla yüzleşir. İnsanlığın kurtuluşu ile kendi kızı gibi benimsediği Ellie arasında bir seçim yapmak zorunda kaldığında tereddüt etmez. Hastaneyi tek başına kana bularak onlarca Ateşböceği muhafızını ve ameliyathanedeki baş cerrah Bruce'u (Abby'nin babası) katleder. Baygın haldeki Ellie'yi kucağına alarak otoparka iner; karşısına çıkan Marlene'i de peşlerine düşüp kızı aramasın diye soğukkanlılıkla infaz eder.

Ellie yolda uyandığında Joel ona devasa bir yalan söyler: Ateşböcekleri'nin Ellie gibi onlarca bağışık insan bulduğunu, ancak hiçbirinden aşı üretmeyi başaramayıp tedaviyi aramaktan tamamen vazgeçtiklerini anlatır.

Hikaye, ikilinin Tommy'nin Jackson'daki güvenli yerleşkesine ulaştığı tepede son bulur. Ellie, kendi hayatının ve kaybettiklerinin (Riley, Tess, Sam) bir anlamı olması gerektiğini anlatır ve Joel'a gözlerinin içine bakarak hastaneyle ilgili anlattığı her şeyin doğru olup olmadığına dair yemin etmesini ister. Joel bir saniye bile gözünü kırpmadan "Yemin ederim" der. Ellie uzun bir sessizliğin ardından "Tamam" diyerek bu yalanı kabullenir; ancak aralarındaki masum bağ, bu kutsal ama zehirli yalanın ağırlığı altında sonsuza dek çatlar.`
  },

  "The Last of Us Part II": {
    altBaslik: "İntikam Döngüsü, Travma ve Affedişin İmkansızlığı",
    bolumBasligi: "Seattle Harabeleri: İki Kırık Ruhun Aynadaki Çarpışması",
    paragrafBasligi: "Bir Aşk ve İntikam Arayışından Boş Bir Mezara",
    paragraflar: [
      "Saint Mary Hastanesi'ndeki kanlı kurtarma operasyonunun üzerinden beş yıl geçmiştir. Joel ve Ellie, Wyoming'deki Jackson kasabasında nispeten huzurlu, düzenli ve korunaklı bir yaşam kurmuşlardır. Ancak zaman geçtikçe Joel'un söylediği büyük yalan Ellie'nin zihninde derin şüpheler uyandırmış, ikilinin baba-kız ilişkisi soğuk ve mesafeli bir suskunluğa gömülmüştür.",
      "Bu kırılgan huzur, Jackson sınırları yakınında gerçekleşen vahşi ve acımasız bir eylemle yerle bir olur. Hastanede katledilen baş cerrahın kızı olan Abby Anderson ve eski Ateşböcekleri'nden oluşan WLF (Washington Liberation Front) hücresi, yıllardır aradıkları intikamı almak için Joel'un izini bulur. Yaşanan bu sarsıcı trajedinin ardından Ellie, adaleti kendi elleriyle sağlamak için Jackson'dan ayrılıp Dina ile birlikte yağmurla yıkanan militarist Seattle harabelerine doğru ölümcül bir intikam seferine çıkar.",
      "Seattle sokakları; ağır silahlı, organize bir milis ordusu olan WLF (Kurtlar) ile fanatik, ilkel ve dini bir tarikat olan Seraphite'lar (Yaralar) arasındaki kanlı bir iç savaşa sahne olmaktadır. Hikaye; Ellie'nin nefretiyle insanlığını parça parça yitirdiği üç günü anlattıktan sonra sarsıcı bir perspektif kırılması yaşar ve olayları Joel'u katleden Abby'nin gözünden baştan aktarır. Bir canavarın aslında kendi trajedisini yaşayan bir insan olduğunu gösteren bu çift taraflı anlatı, intikam arzusunun bedelini ve empati kurmanın yıkıcı zorluğunu gözler önüne serer."
    ],
    karakterler: [
      {
        ad: "Ellie Williams",
        rol: "İntikam Aleviyle Yanan Genç Kadın",
        aciklama: "Artık 19 yaşında bir yetişkin olan Ellie, yaşadığı büyük kaybın travmasını ve Joel ile tam barışmak üzereyken gelen ayrılığın suçluluk duygusunu taşır. Seattle sokaklarında iz sürerken arkasında bıraktığı cesetler ve işkencelerle bir zamanlar nefret ettiği canavarlara dönüşmeye başlar; tek pusulası içindeki sönmeyen öfkedir.",
      resim: "Images/Characters/Ellie2.jpg"
      },
      {
        ad: "Abby Anderson",
        rol: "Babası İçin Dünyayı Yıkan WLF Askeri",
        aciklama: "Ateşböcekleri'nin baş cerrahı babasının Joel tarafından öldürülmesinin ardından tüm gençliğini vücudunu ölümcül bir silaha dönüştürmeye ve intikam almaya adamıştır. Joel'u öldürdükten sonra beklediği iç huzura ulaşamadığını fark eder; düşman tarikattan kaçan Lev adında bir çocuğu korumaya çalışırken kendi kefaretini arar.",
      resim: "Images/Characters/Abby.jpg"
      },
      {
        ad: "Joel Miller",
        rol: "Seçiminin Bedelini Ödeyen Baba",
        aciklama: "Jackson'da ahşap oymacılığı ve gitar çalarak sakin bir ömür sürmeye çalışan, geçmişinin karanlık gölgelerinden kaçamayacağını bilen yaşlı bir kurttur. Ellie'nin ona olan öfkesine rağmen hastanede yaptığı seçimi 'Yine olsa yine yapardım' diyebilecek kadar koşulsuz bir sevgiyle savunur.",
      resim: "Images/Characters/JoelMiller2.jpg"
      },
      {
        ad: "Dina",
        rol: "Ellie'nin Sadık Sevgilisi ve Hayat Işığı",
        aciklama: "Sıcakkanlı, pratik zekalı ve cesur bir Jackson yerlisidir. Ellie'ye duyduğu derin aşk yüzünden onunla birlikte Seattle cehennemine tereddütsüz girer. Ancak intikam takıntısının sevgilerini ve kurdukları aileyi yavaş yavaş tükettiğini gördükçe sınırlarını çizmek zorunda kalır.",
      resim: "Images/Characters/Dina.jpg"
      },
      {
        ad: "Tommy Miller",
        rol: "Ağabeyinin Kanını Yerde Bırakmayan Savaşçı",
        aciklama: "Joel'un katledilmesinin ardından Ellie'yi korumak ve onu bu tehlikeden uzak tutmak için Seattle'a tek başına gidip WLF'yi avlamaya başlar. Bir keskin nişancı olarak sergilediği yetenekler düşmanlarına dehşet saçarken takıntılı intikam hırsı onun hem bedenini hem de evliliğini harabeye çevirir.",
      resim: "Images/Characters/TommyMiller2.jpg"
      },
      {
        ad: "Jesse",
        rol: "Güvenilir, İlkeli ve Özverili Dost",
        aciklama: "Jackson'ın devriye liderlerinden biri, Dina'nın eski sevgilisi ve Ellie'nin en sağlam yol arkadaşıdır. Dostlarına sadakati her türlü tehlikenin üzerindedir; Seattle'a arkadaşlarını canlı geri getirmek amacıyla gelir ve bu yolda hiçbir fedakarlıktan kaçınmaz.",
      resim: "Images/Characters/Jesse.jpg"
      },
      {
        ad: "Lev",
        rol: "Geleneklere Başkaldıran Kaçak Seraphite",
        aciklama: "Seraphite tarikatının katı ve cinsiyetçi kurallarına karşı çıkarak saçlarını kazıtan ve ölüm fermanı çıkarılan genç bir çocuktur. Yay kullanmadaki ustalığı ve masumiyetiyle Abby'nin taşlaşmış kalbini yumuşatır; Abby için tıpkı Ellie'nin Joel için olduğu gibi yeni bir yaşama sebebi haline gelir.",
      resim: "Images/Characters/Lev.jpg"
      },
      {
        ad: "Owen Moore",
        rol: "Savaştan Yorgun Düşmüş Eski Ateşböceği",
        aciklama: "Abby'nin eski sevgilisi ve WLF askeridir. Sürekli adam öldürmekten ve Seattle'daki anlamsız iç savaştan bıkmıştır; Santa Barbara'da yeniden örgütlenen Ateşböcekleri'ne yelken açıp temiz bir sayfa açma hayali kurar.",
      resim: "Images/Characters/Owen.jpg"
      }
    ],
    spoiler: `The Last of Us Part II'nin kırılma noktaları ve finalleri şu şekilde gelişir:

1. Joel'un Ölümü ve Başlangıç:
Abby ve grubu, Jackson yakınlarında Joel ve Tommy ile tesadüfen karşılaşır; Joel onları bir enfekte sürüsünden kurtarmasına rağmen Abby kim olduğunu anladığı anda acımasızca saldırır. Ellie odaya girdiğinde Joel'un kafasının bir golf sopasıyla parçalanarak öldürülüşüne tanık olur.

2. Seattle Tiyatrosu ve Perspektif Değişimi:
Ellie üç gün boyunca Abby'nin tüm arkadaşlarını (Nora, Mel, Owen) tek tek öldürür. Hamile olan Mel'i öldürdüğünü fark ettiğinde ağır bir panik atak geçirir. O esnada Abby tiyatroya baskın yapar, Jesse'yi kafasından vurarak öldürür ve Tommy'yi sakatlar. Oyuncu bu noktada Abby'nin kontrolüne geçer ve onun babasının mezarından başlayıp Lev'i kurtarma yolculuğunu oynar. Tiyatroda Abby ile Ellie dövüşür; Abby, Lev'in araya girmesiyle Dina ve Ellie'yi öldürmekten vazgeçip bağışlar: "Bir daha karşıma çıkmayın."

3. Çiftlik ve Santa Barbara:
Aylar sonra Ellie ve Dina, pastoral bir çiftlikte JJ adını verdikleri bebekle birlikte sakin bir hayat sürer. Ancak Ellie, travma sonrası stres bozukluğu (PTSD) nedeniyle Joel'un ölüm anını kabuslarında görmeye devam etmektedir. Sakat kalmış Tommy'nin Abby'nin California'daki izini bulduğunu söylemesiyle Ellie, Dina'nın tüm yalvarmalarına rağmen intikamı tamamlamak için çiftliği terk eder.

4. Rattlers ve Final Yüzleşmesi:
Santa Barbara'da Abby ve Lev, 'Rattlers' adlı sadist bir köleci çete tarafından yakalanmış, haftalarca işkence görüp sahildeki kazıklara bağlanarak ölüme terk edilmiştir. Ellie oraya ulaştığında bir deri bir kemik kalmış, saçları kesilmiş ve tükenmiş bir Abby ile karşılaşır. Ellie onu kazıktan indirir; ancak zihnindeki acı dinmediği için onu denizin içinde bıçaklı bir kavgaya zorlar.

Ellie, Abby'yi suyun altında boğup öldürmek üzereyken aniden Joel'un balkonda gitar çaldığı o huzurlu anı hatırlar. Şiddetin ve intikamın içindeki boşluğu doldurmayacağını anlayan Ellie, ağlayarak Abby'yi serbest bırakır: "Git." Abby ve Lev tekneye binip Santa Barbara'dan uzaklaşırlar.

Final Sahnesi:
Ellie parmaklarından ikisini kavgada kaybetmiş halde çiftliğe geri döner. Ev tamamen boşaltılmıştır; Dina bebeği alıp Jackson'a dönmüştür. Ellie, Joel'un ona hediye ettiği gitarı eline alır fakat eksik parmakları yüzünden Joel'un şarkısını çalamaz. Gitarı pencerenin kenarına bırakır; Joel'un hatırasını, intikam takıntısını ve geçmişini nihayet serbest bırakarak bilinmeyen bir geleceğe doğru tek başına yürür.`
  },

 "Grand Theft Auto III": {
    altBaslik: "İhanet, Sessiz İntikam ve Yeraltı Savaşları",
    bolumBasligi: "2001 Liberty City: Beton Ormanda Yükseliş",
    paragrafBasligi: "Bir Banka Soygununun Ardından Gelen İntikam Seferi",
    paragraflar: [
      "2001 yılının Liberty City'si; sisli gökdelenleri, kirli arka sokakları ve yozlaşmış kurumlarıyla Amerika'nın en tehlikeli suç metropolüdür. Şehir; İtalyan mafyası (Leone, Forelli, Sindacco), Kolombiya Karteli, Yakuza ve yerel sokak çetelerinin acımasız nüfuz mücadeleleriyle kaynamaktadır.",
      "İsimsiz ve tamamen sessiz bir tetikçi olan Claude, sevgilisi Catalina ve suç ortağı Miguel ile birlikte Liberty City Bankası'nı soyar. Ancak kaçış esnasında Catalina, Claude'u acımasızca vurarak sokakta ölüme terk eder ve paralarla kaçar. Ağır yaralı kurtulan Claude tutuklanır ve on yıl hapis cezasına çarptırılır. Cezaevi nakil aracına yapılan bir saldırı sırasında patlayan köprü kargaşasından faydalanan Claude, patlayıcı uzmanı 8-Ball ile birlikte özgürlüğüne kavuşur.",
      "Portland'ın sanayi mahallelerinden Staunton Adası'nın finans merkezine ve Shoreside Vale'in banliyölerine uzanan bu yolculukta Claude, tek kelime bile etmeden Liberty City'nin en tehlikeli suç baronlarının emrinde çalışmaya başlar. Tek bir amacı vardır: Basamakları tırmanarak onu sırtından vuran Catalina'ya ulaşmak ve intikamını almak."
    ],
    karakterler: [
      {
        ad: "Claude",
        rol: "Sessiz ve Acımasız Tetikçi",
        aciklama: "Hiç konuşmayan, duygularını asla belli etmeyen ve yalnızca verilen işi kusursuzca bitirmeye odaklanan soğukkanlı bir suçludur. Catalina'nın ihanetinin ardından Liberty City yeraltı dünyasında önüne çıkan herkesi basamak olarak kullanır.",
      resim: "Images/Characters/Claude.jpg"
      },
      {
        ad: "Catalina",
        rol: "Kolombiya Karteli'nin Lideri ve Eski Sevgili",
        aciklama: "Hırslı, dengesiz ve son derece tehlikeli bir suç kraliçesidir. Claude'u vurup ölüme terk ettikten sonra Kolombiya Karteli'nin başına geçerek SPANK adlı uyuşturucuyu tüm şehre yaymaya çalışır.",
      resim: "Images/Characters/Catalina.jpg"
      },
      {
        ad: "Salvatore Leone",
        rol: "Leone Mafya Ailesi'nin Don'u",
        aciklama: "Portland'ı demir yumrukla yöneten yaşlı ve paranoyak İtalyan mafya babasıdır. Claude'a büyük işler verir ancak genç karısı Maria'nın Claude'a ilgi duyması üzerine kendi paranoyasına yenik düşerek Claude'a tuzak kurar.",
      resim: "Images/Characters/Savlatore.jpg"
      },
      {
        ad: "Asuka Kasen",
        rol: "Liberty City Yakuza'sının Eş Lideri",
        aciklama: "Maria'nın yakın arkadaşı olan Asuka, Salvatore'un tuzağından kaçan Claude'u himayesine alır. Zeki, otoriter ve işkenceden zevk alan tarzıyla Kartel'e karşı savaş açar.",
      resim: "Images/Characters/Asuka.jpg"
      },
      {
        ad: "Donald Love",
        rol: "Yozlaşmış Medya ve Emlak Patronu",
        aciklama: "Love Media imparatorluğunun başındaki esrarengiz milyarderdir. Emlak fiyatlarını düşürmek için çeteler arasında savaş çıkartacak kadar soğukkanlı ve yozlaşmış bir kapitalisttir.",
      resim: "Images/Characters/DonaldLove.jpg"
      },
      {
        ad: "8-Ball",
        rol: "Patlayıcı Uzmanı ve İlk Dost",
        aciklama: "Hapishane konvoyundan Claude ile birlikte kaçan, bomba ve patlayıcı düzenekleri konusunda uzman bir isimdir. Claude'u Leone ailesiyle tanıştırarak yeraltı dünyasına ilk adımı atmasını sağlar.",
      resim: "Images/Characters/8Ball.jpg"
      }
    ],
    spoiler: `Claude, Salvatore Leone'nin kendisine kurduğu bombalı araba tuzağını Maria Latore'nin uyarısıyla atlatır ve Salvatore'u bir kulüp çıkışında infaz ederek Leone ailesiyle bağlarını tamamen koparır. Staunton Adası'nda Yakuza lideri Asuka Kasen ve medya baronu Donald Love için çalışarak Kolombiya Karteli'nin SPANK imparatorluğunu adım adım çökertir.

Ancak Catalina, Asuka'yı ve Miguel'i acımasızca işkenceyle öldürür ve Maria'yı rehin alarak Claude'dan Shoreside Vale'deki Cochrane Barajı'na 500.000 dolar fidye getirmesini ister.

Barajdaki final yüzleşmesinde Catalina parayı alır ve Claude'u öldürme emri verir. Claude korumaları alt ederek bir roketatar ele geçirir. Catalina helikopterle kaçmaya çalışırken Claude helikopteri roketle vurarak havaya uçurur ve Catalina alevler içinde can verir. Claude Maria'yı kurtarır; ikili barajdan uzaklaşırken Maria'nın bitmek bilmeyen gevezeliği ekran kararırken patlayan tek bir silah sesiyle son bulur.`
  },

 "Grand Theft Auto: Vice City": {
    altBaslik: "Neon Işıklar, Kokain ve Mutlak Güç",
    bolumBasligi: "1986 Vice City: Pastel Renkli Bir Suç Cenneti",
    paragrafBasligi: "Harwood Kasabı'nın Kendi İmparatorluğunu Kurma Savaşı",
    paragraflar: [
      "1986 yılının Vice City'si; palmiye ağaçları, neon ışıkları, lüks yatları ve retro synth tınılarıyla dışarıdan bir tatil cenneti gibi görünse de Güney Amerika'dan gelen devasa kokain trafiğinin ana merkezidir. Zenginliğin, gösterişin ve acımasız sokak savaşlarının iç içe geçtiği bu şehirde para her kapıyı açmaktadır.",
      "Liberty City'deki Forelli mafya ailesi adına işlediği cinayetler yüzünden 15 yıl hapis yatan ve 'Harwood Kasabı' olarak bilinen Tommy Vercetti, hapisten yeni çıkmıştır. Aile lideri Sonny Forelli, Tommy'nin şehirdeki varlığından rahatsız olarak onu güneye, Vice City'de büyük bir uyuşturucu anlaşması yapması için gönderir. Ancak rıhtımda yapılan takas, kimliği belirsiz maskeli saldırganlar tarafından basılır; aracılar ölür, hem paralar hem de uyuşturucu çalınır.",
      "Sonny Forelli'nin telefon tehditleri altında tek başına kalan Tommy, parayı ve uyuşturucuyu bulmak için Vice City'nin yeraltı dünyasına dalar. Kendi zekası, acımasızlığı ve kurnazlığıyla basamakları tırmanan Tommy, başkalarının emrinde çalışan bir tetikçi olmaktan çıkıp şehrin mutlak hükümdarı olacağı bir imparatorluk inşasına başlar."
    ],
    karakterler: [
      {
        ad: "Tommy Vercetti",
        rol: "Vice City'nin Gelecekteki Baronu",
        aciklama: "15 yıllık hapis hayatının ardından ihanete uğramış, öfkeli ama son derece zeki ve kararlı bir mafya üyesidir. Başkasına hesap vermekten bıkmış, kendi krallığını kurmak için hiçbir şiddetten çekinmeyen ikonik bir figürdür.",
      resim: "Images/Characters/TommyVercetti.jpg"
      },
      {
        ad: "Ken Rosenberg",
        rol: "Nevrotik ve Kokain Bağımlısı Avukat",
        aciklama: "Forelli ailesinin Vice City'deki yasal temsilcisidir. Sürekli panik halinde, terleyen ve paranoyak bir yapısı olsa da Tommy'ye ilk andan itibaren sadık kalan ve şehri tanımasını sağlayan tek dostudur.",
      resim: "Images/Characters/KenRosenberg.jpg"
      },
      {
        ad: "Lance Vance",
        rol: "Gösteriş Meraklısı İntikamcı Ortak",
        aciklama: "Pusuya düşürülen uyuşturucu takasında kardeşi Victor Vance öldürülen Lance, intikam almak için Tommy ile ortak olur. Havalı takım elbiseleri ve helikopter pilotluğuyla öne çıksa da Tommy'nin gölgesinde kalmayı sindiremeyen kıskanç bir mizacı vardır.",
      resim: "Images/Characters/LanceVance.jpg"
      },
      {
        ad: "Ricardo Diaz",
        rol: "Şehrin Öfkeli Kokain Baronu",
        aciklama: "Starfish Adası'ndaki lüks malikanesinden tüm şehre uyuşturucu dağıtan, öfke kontrolü sıfır, televizyonları kurşunlayan tehlikeli bir barondur. Tommy'nin pusuya düşürüldüğü anlaşmanın arkasındaki asıl isimdir.",
      resim: "Images/Characters/RicardoDiaz.jpg"
      },
      {
        ad: "Sonny Forelli",
        rol: "Forelli Ailesi'nin Açgözlü Don'u",
        aciklama: "Liberty City'den tüm ipleri elinde tutmak isteyen, Tommy'yi 15 yıl hapse gönderen pusunun da mimarı olan kibirli mafya lideridir. Vice City'deki pastadan pay almak için her şeyi göze alır.",
      resim: "Images/Characters/SonnyForelli.jpg"
      },
      {
        ad: "Colonel Juan Garcia Cortez",
        rol: "Lüks Yatında Yaşayan Emekli Asker",
        aciklama: "Uluslararası bağlantıları olan, centilmen bir suç dehasıdır. Tommy'nin şehirdeki araştırmalarında saygın bir akıl hocası olarak ona yol gösterir.",
      resim: "Images/Characters/Cortez.jpg"
      }
    ],
    spoiler: `Tommy Vercetti ve Lance Vance, takası basıp Victor Vance'i öldüren ve parayı çalan kişinin bizzat uyuşturucu baronu Ricardo Diaz olduğunu keşfederler. Birlikte Diaz'ın lüks malikanesine kanlı bir baskın düzenlerler. Tommy bizzat Diaz'ı ofisinde infaz eder ve malikaneye el koyarak Vercetti Suç Örgütü'nü kurar.

Tommy; Malibu Kulübü, matbaa, taksi durağı ve film stüdyosu gibi onlarca işletmeyi satın alarak şehrin en güçlü ismi haline gelir. Ancak Lance Vance, Tommy'nin başarılarını kıskanır ve arka planda kalmaktan öfke duyarak Liberty City'deki Sonny Forelli ile gizlice anlaşır.

Sonny Forelli, Tommy'nin kazandığı servetten pay almak için bizzat Vice City'deki malikaneye gelir. Tommy ona matbaada basılan sahte paraları vermeyi planlar; ancak Lance Vance Sonny'nin yanına geçerek Tommy'ye ihanet ettiğini ve gerçek paranın kasada olduğunu açıklar.

Malikanede devasa bir çatışma başlar. Tommy önce çatı katında hain ortağı Lance Vance'i kurşuna dizerek öldürür. Ardından aşağı inerek Sonny Forelli ile yüzleşir; 15 yıl önce kendisini tuzağa düşüren kişinin de Sonny olduğunu öğrenir. Tommy, Sonny'yi ve tüm adamlarını katleder. Yaralı halde gelen avukatı Ken Rosenberg'e dönen Tommy, 'Kuzey diye bir dert kalmadı Ken, artık burası tamamen bizim' diyerek Vice City'nin tek imparatoru olduğunu ilan eder.`
  },

  "Grand Theft Auto: San Andreas": {
    altBaslik: "Kardeşlik, Sokaklar ve Devasa Bir İhanet",
    bolumBasligi: "1992 San Andreas: Çete Savaşları ve Yozlaşmış Polisler",
    paragrafBasligi: "Grove Street'in Düşüşü ve Eyalet Çapında Bir Adalet Arayışı",
    paragraflar: [
      "1992 yılının San Andreas eyaleti; Los Santos'un çatışan varoşları, San Fierro'nun sisli tepeleri, Las Venturas'ın kumarhane ışıkları ve kırsal kasabalarıyla devasa bir coğrafyayı kapsar. 90'ların başındaki uyuşturucu salgını, ırkçılık ve polis şiddeti sokakları barut fıçısına çevirmiştir.",
      "Annesi Beverly Johnson'ın yeşil bir Sabre'dan açılan ateşle öldürüldüğünü öğrenen Carl 'CJ' Johnson, beş yıl önce kaçtığı Liberty City'den memleketi Los Santos'a geri döner. Karşılaştığı tablo içler acısıdır: Çocukluğunun geçtiği Grove Street Families çetesi uyuşturucu yüzünden bölünmüş, ezeli rakipleri Ballas ve Vagos sokakları ele geçirmiş, ağabeyi Sweet ise umutsuz bir savaşın içinde yalnız kalmıştır.",
      "Havalimanı çıkışında yozlaşmış C.R.A.S.H. polis birimi (Memur Tenpenny ve ekibi) tarafından karşılanan ve işlemediği bir polis cinayetiyle tehdit edilen CJ; ailesini bir arada tutmak, mahallesini uyuşturucudan temizlemek ve çetesini yeniden zirveye taşımak için mücadeleye başlar. Ancak bu sokak savaşı, onu tüm eyaleti dolaşmak zorunda bırakacak devasa bir ihanet zincirinin merkezine sürükleyecektir."
    ],
    karakterler: [
      {
        ad: "Carl 'CJ' Johnson",
        rol: "Grove Street'in Sadık Evladı",
        aciklama: "Kardeşi Brian'ın ölümünün vicdan azabıyla şehri terk etmiş, ancak annesinin ölümüyle ailesini kurtarmak için geri dönmüş pratik zekalı ve yetenekli bir çete üyesidir. Sadece bir sokak gangsteri olmanın ötesine geçerek tüm eyalette devasa bir güç kurar.",
      resim: "Images/Characters/CJ.jpg"
      },
      {
        ad: "Frank Tenpenny",
        rol: "C.R.A.S.H. Lideri ve Yozlaşmış Polis Şefi",
        aciklama: "Sokakları kontrol altında tutmak bahanesiyle çeteleri birbirine kırdıran, uyuşturucu trafiğini yöneten ve cinayetler işleten son derece zeki, manipülatif ve acımasız bir polis memurudur. CJ'i sürekli bir kukla gibi kullanır.",
      resim: "Images/Characters/Tenpenny.jpg"
      },
      {
        ad: "Sean 'Sweet' Johnson",
        rol: "Grove Street'in İnatçı ve İlkeli Lideri",
        aciklama: "CJ'in ağabeyidir. Çetesinin eski onurlu günlerine inanır; uyuşturucu ticaretine kesinlikle karşı çıkar. Katı kuralları ve mahalleye olan körü körüne bağlılığı zaman zaman onu gerçek dünyadan koparır.",
      resim: "Images/Characters/Sweet.jpg"
      },
      {
        ad: "Big Smoke (Melvin Harris)",
        rol: "Grove Street Kıdemlisi ve Fırsatçı Hain",
        aciklama: "Sürekli felsefi aforizmalar üreten, yemek yemeye düşkün ve sevecen görünen kıdemli bir çete üyesidir. Ancak arka planda uyuşturucu ticaretinin getirdiği zenginliğe karşı koyamayacak kadar zayıf iradelidir.",
      resim: "Images/Characters/BigSmoke.jpg"
      },
      {
        ad: "Ryder (Lance Wilson)",
        rol: "Dengesiz ve Öfkeli Çete Üyesi",
        aciklama: "Sürekli uyuşturucu kullanan, kendini dahi sanan ve kontrolsüz şiddete meyilli bir mahalle arkadaşıdır. Big Smoke'un manipülasyonlarına kapılarak ihanet zincirinin bir parçası olur.",
      resim: "Images/Characters/Ryder.jpg"
      },
      {
        ad: "Cesar Vialpando",
        rol: "Varrios Los Aztecas Lideri ve En Sadık Müttefik",
        aciklama: "Kendl Johnson'ın sevgilisidir. Başlangıçta Sweet tarafından bir düşman gibi karşılansa da CJ'e olan sarsılmaz sadakati, dürüstlüğü ve cesaretiyle ailenin en güvenilir parçası haline gelir.",
      resim: "Images/Characters/Cesar.jpg"
      },
      {
        ad: "Wu Zi Mu (Woozie)",
        rol: "Mountain Cloud Triad'larının Görme Engelli Lideri",
        aciklama: "Şansına ve diğer duyularına sonsuz güvenen görme engelli bir Triad patronudur. San Fierro ve Las Venturas'ta CJ ile büyük bir iş ortaklığı ve sarsılmaz bir dostluk kurar.",
      resim: "Images/Characters/Woozie.jpg"
      },
      {
        ad: "The Truth",
        rol: "Komplo Teorisyeni Çılgın Hippi",
        aciklama: "Hükümet sırları, uzaylılar ve organik tarımla kafayı bozmuş yaşlı bir hippidir. CJ'e kırsalda hayatta kalması için kapı açar ve onu devletin en gizli projelerine (Area 69) bulaştırır.",
      resim: "Images/Characters/Truth.jpg"
      }
    ],
    spoiler: `CJ ve Sweet çeteyi yeniden toparlayıp Ballas'ı köşeye sıkıştırdığı sırada, Cesar Vialpando CJ'i gizli bir garaja çağırır. CJ burada hayatının en büyük şokunu yaşar: Çocukluk arkadaşları Big Smoke ve Ryder, Memur Tenpenny ve Ballas çetesiyle birlikte annesini öldüren yeşil Sabre'ın yanında durmaktadır.

CJ Sweet'i kurtarmak için çatışmaya koşar ancak geç kalır; Sweet ağır yaralanarak hapse atılır, CJ ise Tenpenny tarafından kırsala sürülür. Grove Street tamamen çöker, mahalle uyuşturucuya teslim olur.

CJ kırsalda, San Fierro'da bir garaj işleterek ve Las Venturas'ta Woozie ile The Four Dragons kumarhanesini yöneterek devasa bir servet ve nüfuz kazanır. Bu süreçte Ryder'ı denizdeki bir baskında öldürür. Hükümet ajanı Mike Toreno'nun gizli görevlerini tamamlayarak Sweet'in hapisten çıkmasını sağlar.

Los Santos'a döndüklerinde Tenpenny mahkemede tüm suçlamalardan beraat eder; şehirde devasa bir isyan patlak verir, binalar ateşe verilir. CJ, Big Smoke'un uyuşturucu kalesini basar. Katları aşarak zirveye ulaşır ve Smoke ile yüzleşir. Çatışmada ağır yaralanan Big Smoke, son nefesinde 'Para ve güç beni kör etti, adım tarihe geçsin istedim' diyerek CJ'in kollarında can verir.

O esnada ortaya çıkan Tenpenny paraları alıp bir itfaiye aracıyla kaçar. CJ ve Sweet peşine düşer. Nefes kesen kovalamacanın ardından Tenpenny'nin aracı Grove Street köprüsünden aşağı, mahallenin tam ortasına uçar. Ağır yaralanan Tenpenny, kimsenin ona kurşun sıkmasına gerek kalmadan aldığı darbeler yüzünden sokak ortasında acı içinde ölür. Aile ve dostlar bir araya gelir; sokaklar temizlenmiş, ihanetlerin hesabı kapanmıştır.`
  },

  "Grand Theft Auto IV": {
    altBaslik: "Amerikan Rüyası'nın Soğuk ve Boş Yanılsaması",
    bolumBasligi: "2008 Liberty City: Göçmenlerin Kırık Hayalleri",
    paragrafBasligi: "Yugoslav Savaşları'ndan Kalan Bir İntikam ve Vicdan Muhasebesi",
    paragraflar: [
      "2008 yılının Liberty City'si; modern gökdelenlerin, çürümüş metro hatlarının ve acımasız kapitalizmin hüküm sürdüğü gri, ıslak ve soğuk bir metropoldür. Şehir, dışarıdan zenginlik ve fırsatlar diyarı gibi pazarlanırken gerçekte suç çeteleri, tefeciler ve yozlaşmış oligarkların pençesindedir.",
      "Doğu Avrupa'daki Yugoslav İç Savaşı'nda savaşmış, insan ticaretine ve korkunç katliamlara tanık olmuş eski bir asker olan Niko Bellic, bir yük gemisinin ambarında Liberty City'e kaçak olarak gelir. Kuzeni Roman, ona gönderdiği mektuplarda lüks bir hayat yaşadığını, spor arabaları ve malikaneleri olduğunu iddia etmiştir. Ancak Niko vardığında gerçeği görür: Roman köhne bir taksi durağı işletmekte ve Rus tefecilere gırtlağına kadar borçlu durumdadır.",
      "Niko'nun şehre gelmesinin asıl nedeni sadece kuzenine yardım etmek değildir. Savaş sırasında birliğini bir avuç para için pusuya düşüren ve on iki çocukluk arkadaşının katledilmesine sebep olan iki hainden birini bulup intikamını almaktır. Niko, kuzenini korumak ve hayatta kalmak için Liberty City'nin Rus, İrlanda ve İtalyan mafyalarının kirli tetikçiliğini yaparken Amerikan Rüyası'nın ardındaki korkunç yozlaşmayla yüzleşir."
    ],
    karakterler: [
      {
        ad: "Niko Bellic",
        rol: "Savaş Gazisi ve Soğukkanlı Tetikçi",
        aciklama: "Savaşın getirdiği derin travmalarla duygularını yitirmiş, insan hayatının ucuzluğunu bizzat görmüş trajik bir adamdır. Alaycı, dürüst ve sevdiklerine karşı aşırı korumacıdır. Para için adam öldürürken bile geçmişin günahlarından arınamayacağını bilir.",
      resim: "Images/Characters/NikoBellic.jpg"
      },
      {
        ad: "Roman Bellic",
        rol: "Hayalperest ve Kumarbaz Kuzen",
        aciklama: "Amerikan Rüyası masalına tüm kalbiyle inanan, sürekli zengin olma planları kuran ancak kumara ve borca batan neşeli bir adamdır. Niko'nun bu sert dünyadaki tek masum bağı ve yaşama tutunma sebebidir.",
      resim: "Images/Characters/RomanBellic.jpg"
      },
      {
        ad: "Dimitri Rascalov",
        rol: "Sosyo-pat Rus Mafya Patronu",
        aciklama: "Kibar ve sakin görünümünün ardında mutlak bir nankörlük ve acımasızlık taşıyan Rus mafya lideridir. En yakın dostlarını bile gözünü kırpmadan arkadan bıçaklar; Niko'nun Liberty City'deki baş düşmanına dönüşür.",
      resim: "Images/Characters/Dimitri.jpg"
      },
      {
        ad: "Little Jacob",
        rol: "Yardie Çetesi Üyesi ve Niko'nun En Sadık Dostu",
        aciklama: "Jamaikalı bir uyuşturucu ve silah satıcısıdır. Yoğun aksanı ve sakin tavrıyla öne çıkar; Niko'ya tüm şehirde karşılıksız güvenen ve en tehlikeli çatışmalarda arkasını kollayan tek gerçek dostudur.",
      resim: "Images/Characters/LittleJacob.jpg"
      },
      {
        ad: "Packie McReary",
        rol: "Çöküşteki İrlanda Mafyası'nın Tetikçisi",
        aciklama: "Dukes mahallesinde yaşayan, uyuşturucu ve suçla boğuşan köklü bir İrlandalı ailenin oğludur. Niko ile birlikte efsanevi Bank of Liberty soygununu gerçekleştirir ve aralarında güçlü bir bağ kurulur.",
      resim: "Images/Characters/McReary.jpg"
      },
      {
        ad: "Kate McReary",
        rol: "Packie'nin Masum Kız Kardeşi",
        aciklama: "Ailesinin tüm suç dünyasından uzak durmaya çalışan, Niko'nun karanlık geçmişine rağmen onun içindeki temiz kalbi gören tek kadındır. Niko'nun huzurlu bir hayat ihtimalini temsil eder.",
      resim: "Images/Characters/Kate.jpg"
      },
      {
        ad: "Jimmy Pegorino",
        rol: "Alderney Mafya Babası",
        aciklama: "New York Beş Ailesi tarafından ciddiye alınmayan, itibar kazanmak için çırpınan öfkeli ve tehlikeli bir İtalyan mafya patronudur.",
      resim: "Images/Characters/JimmyP.jpg"
      }
    ],
    spoiler: `Niko, hükümet ajanı U.L. Paper'ın yardımıyla birliğini satan hain Darko Brevic ile yüzleşir. Romanya'dan getirtilen Darko, birliğini sadece 1000 dolar ve uyuşturucu için sattığını itiraf eder. Niko burada ahlaki bir kararla Darko'yu öldürebilir veya onu kendi vicdan azabıyla yaşamaya terk edebilir; ancak ne yaparsa yapsın intikamın içindeki boşluğu doldurmadığını fark eder.

Oyunun finalinde Jimmy Pegorino, Niko'dan can düşmanı Dimitri Rascalov ile büyük bir eroin anlaşması yapmasını ister. Kate McReary anlaşmayı reddetmesini ve ilkeli durmasını öğütlerken Roman parayı alıp yeni bir hayata başlamasını ister. Oyuncu burada iki kaderden birini seçer:

1. İntikam Rotası (A Deal Broke):
Niko anlaşmayı reddeder ve Platypus kargo gemisini basarak Dimitri Rascalov'u bizzat infaz eder. Ertesi gün Roman ve Mallorie'nin düğününde Pegorino kilisenin önünden geçerken araçtan ateş açar; Niko'yu vurmak isterken yanlışlıkla Niko'nun aşık olduğu Kate McReary'yi kalbinden vurarak öldürür. Niko ve Little Jacob, Pegorino'yu Özgürlük Heykeli'nin (Happiness Island) altında kıstırır ve Niko Pegorino'yu öldürerek intikamını alır.

2. Anlaşma Rotası (Deal):
Niko parayı seçer ve anlaşmayı tamamlar; ancak Dimitri anlaşmada bile ihanet eder. Düğün günü Dimitri'nin gönderdiği bir suikastçı Niko'ya pusu kurar; çıkan arbedede kurşun Roman'a isabet eder ve Roman düğün gününde Niko'nun kollarında ölür. Dimitri ardından Pegorino'yu da satarak öldürür. Niko, Özgürlük Heykeli'nin altında Dimitri'yi öldürür.

Hangi son seçilirse seçilsin Niko Bellic; Amerikan Rüyası'nın kan, ihanet ve sevdiklerinin kaybından başka hiçbir şey getirmediği gerçeğiyle Liberty City'nin yağmurlu sokaklarında tamamen yalnız kalır.`
  },

  "Grand Theft Auto V": {
    altBaslik: "Kapitalizm, Şöhret Çılgınlığı ve Üçlü İttifak",
    bolumBasligi: "2013 Los Santos: Güneşin ve Yozlaşmanın Başkenti",
    paragrafBasligi: "Emekli Bir Hırsız, Bir Gettolu Genç ve Bir Psikopatın Kesişimi",
    paragraflar: [
      "2013 yılının Los Santos'u ve Blaine County kırsalı; Hollywood'un sahte parıltısı, estetik çılgınlığı, hisse senedi spekülasyonları ve yozlaşmış federal bürokrasiyle çalkalanan devasa bir Güney Kaliforniya parodisidir.",
      "Dokuz yıl önce Kuzey Yankton'daki büyük bir banka soygununda öldü süsü verilerek federal ajan Dave Norton ile gizli bir anlaşma yapan eski banka soyguncusu Michael De Santa, tanık koruma programında lüks bir malikanede mutsuz bir emeklilik yaşamaktadır. Karısı ve şımarık çocuklarıyla kurduğu sahte cennet hızla dağılırken, gettodan çıkıp gerçek bir kariyer yapmak isteyen yetenekli araba hırsızı Franklin Clinton ile yolları kesişir.",
      "Michael'ın bir öfke patlaması sonucu uyuşturucu karteli patronu Martin Madrazo'nun metresinin evini yıkması ve milyonlarca dolarlık tazminat borcu altına girmesi, onu eski mesleğine yani büyük soygunlara dönmeye zorlar. Bir mücevher dükkanı soygununda Michael'ın televizyona yansıyan eski bir repliğini duyan eski ortağı, sınır tanımaz psikopat Trevor Philips uykusundan uyanır. Bu üç benzersiz karakter, hem birbirlerinin geçmiş hesaplarıyla hem de FIB, IAA ve özel askeri şirket Merryweather'ın kirli entrikalarıyla savaşmak zorunda kalır."
    ],
    karakterler: [
      {
        ad: "Michael De Santa (Townley)",
        rol: "Emekli Banka Soygunu Dehası",
        aciklama: "Klasik sinema filmlerine aşık, orta yaş krizinde, terapiye giden profesyonel bir suç dehasıdır. Ailesiyle yaşadığı iletişim kopukluğu ve geçmişte Trevor'a kurduğu pusunun vicdan azabıyla boğuşur.",
      resim: "Images/Characters/MichaelDeSanta.jpg"
      },
      {
        ad: "Franklin Clinton",
        rol: "Gelecek Arayışındaki Genç Hırsız",
        aciklama: "Gettodaki küçük uyuşturucu ve çete kavgalarından bıkmış, profesyonel bir kariyer isteyen soğukkanlı bir sürücüdür. Michael'ı kendine bir akıl hocası olarak görür; iki çılgın ihtiyarın arasındaki denge unsurudur.",
      resim: "Images/Characters/FranklinClinton.jpg"
      },
      {
        ad: "Trevor Philips",
        rol: "Sınır Tanımaz, Kaotik ve Vahşi Psikopat",
        aciklama: "Eski bir askeri savaş pilotu olan Trevor, Blaine County çöllerinde kendi metamfetamin ve silah kaçakçılığı imparatorluğunu kurmuştur. Ahlaki sınırları tamamen yok sayan saf bir kaos figürü olsa da dostluk ve sadakat kavramlarına saplantılı derecede bağlıdır.",
      resim: "Images/Characters/Trevor.jpg"
      },
      {
        ad: "Lester Crest",
        rol: "Soygunların Arkasındaki Beyin",
        aciklama: "Tekerlekli sandalyeye mahkum, fiziksel engellerini dahi bilgisayar korsanlığı ve kusursuz soygun lojistiğiyle aşan bir strateji dehasıdır. Üçlünün en büyük hedeflerini kusursuz planlarla yönetir.",
      resim: "Images/Characters/Lester.jpg"
      },
      {
        ad: "Dave Norton & Steve Haines",
        rol: "Yozlaşmış FIB Ajanları",
        aciklama: "Dave, Michael ile yaptığı gizli anlaşmayla kariyer yapmış rüşvetçi bir ajandır. Steve Haines ise kendi reytingi ve prestiji için Michael ve ekibini devlete ve rakip ajanlara karşı yasa dışı terör eylemlerinde kullanan megaloman bir bürokrattır.",
      resim: "Images/Characters/DaveSteve.jpg"
      },
      {
        ad: "Devin Weston",
        rol: "Küstah ve Dokunulmaz Milyarder Spekülatör",
        aciklama: "Hisseleri manipüle eden, Merryweather ordusunu arkasına almış, insan hayatını ve yasaları parasıyla satın alabileceğine inanan kibirli bir sermaye devidir.",
      resim: "Images/Characters/DevinWeston.jpg"
      },
      {
        ad: "Lamar Davis",
        rol: "Franklin'in Patavatsız Mahalle Dostu",
        aciklama: "Sürekli başını derde sokan, absürt fikirleri ve çete romantizmiyle Franklin'i delirtse de onun için canını ortaya koymaktan çekinmeyen sadık bir dosttur.",
      resim: "Images/Characters/Lamar.jpg"
      }
    ],
    spoiler: `Michael, Franklin ve Trevor; Lester'ın koordinasyonunda ABD tarihinin en büyük soygununu gerçekleştirerek Union Depository'den (Merkez Bankası) 200 milyon dolarlık altın külçesini başarıyla kaçırırlar.

Ancak zaferin hemen ardından federal ajanlar ve milyarderler Franklin'in kapısına dayanarak ona imkansız iki ultimatom verir:
- FIB Ajanı Steve Haines, Trevor'ın fazla tehlikeli ve kontrolsüz olduğunu belirterek Franklin'den Trevor'ı öldürmesini ister (Seçenek A).
- Milyarder Devin Weston ise çıkarlarına taş koyan Michael'ın ortadan kaldırılmasını emreder (Seçenek B).

Oyuncuya üç seçenek sunulur:
1. Seçenek A (Trevor'ı Öldür): Franklin Michael'dan yardım ister. Trevor petrol rafinerisine kadar kovalanır; bir benzin tankerine çarpar. Franklin benzini ateşe vererek eski dostunu alevler içinde öldürür.
2. Seçenek B (Michael'ı Öldür): Franklin Michael'ı bir elektrik santralinin kulesine kadar kovalar. Kulede yaşanan kavgada Michael aşağı sarkar; Franklin onu tutsa bile Michael Franklin'in elini bırakarak metrelerce yüksekten düşüp ölür.
3. Seçenek C (Deathwish - Üçüncü Yol / Kan Kardeşliği):
Franklin iki ustasını da satmayı reddeder ve Lester ile bir plan yapar. Üçlü, bir dökümhanede buluşarak hem FIB operasyon timlerini hem de Merryweather özel ordusunu püskürtür. Ardından tüm düşmanlarını tek bir gecede temizlemek için ayrılırlar:
- Michael, Franklin'in can düşmanı çete lideri Stretch'i öldürür.
- Franklin, Triad patronu Wei Cheng'i konvoyunda patlatır.
- Trevor, FIB binasına sızarak TV yıldızı ajan Steve Haines'i dönme dolapta kafasından vurur; ardından Devin Weston'ın malikanesini basıp onu korumalarını aşarak arabasının bagajına kilitler.

Üçlü, Pasifik Okyanusu'na bakan bir uçurumun kenarında buluşur. Devin Weston'ın bulunduğu aracı hep birlikte iterek okyanusa yuvarlarlar. Devin kayalıklarda patlayarak can verir. Michael, Trevor ve Franklin geçmişin tüm hesaplarını kapatmış olarak dostça ayrılırlar; Los Santos artık tamamen onların kontrolündedir.`
  },

 "Grand Theft Auto VI": {
    altBaslik: "Aşk, Güven ve Modern Çağın Vahşi Batısı",
    bolumBasligi: "Leonida Eyaleti: Sosyal Medya Çılgınlığı ve Bataklıklar",
    paragrafBasligi: "Vice City Sokaklarında Bir Bonnie ve Clyde Efsanesi",
    paragraflar: [
      "Modern çağın Leonida eyaleti (Florida parodisi); Vice City'nin neonlarla süslü lüks plajlarından Keys adalarının fırtınalı sularına, Grassrivers'ın timsah kaynayan tehlikeli bataklıklarından banliyö gettolarına kadar uzanan devasa bir kaosu barındırır. Sosyal medyanın, viral çılgınlıkların, canlı yayın akımlarının ve sınırsız para hırsının esir aldığı bu coğrafyada suç artık dijital bir şova dönüşmüştür.",
      "Hikayenin merkezinde; modern bir 'Bonnie ve Clyde' dinamiği kuran Lucia ve Jason çifti yer alır. Cezaevinden şartlı tahliye veya kaçışla yeni bir başlangıç yapmaya çalışan Latin kökenli Lucia, zekası, gözü pekliği ve hırsıyla operasyonları planlarken; partneri Jason sokakların sert kurallarını bilen, taktiksel yetenekleriyle onu koruyan bir denge unsurudur.",
      "İkili; küçük market ve benzinlik soygunlarıyla başladıkları suç kariyerinde kısa sürede yerel uyuşturucu kartelleri, yozlaşmış yetkililer ve yeraltı sendikalarıyla karşı karşıya gelir. Güvenin en pahalı meta olduğu bir dünyada sadece polisle ve düşmanlarıyla değil, birbirlerine olan sadakatleriyle de büyük bir sınav vereceklerdir."
    ],
    karakterler: [
      {
        ad: "Lucia",
        rol: "Hırslı, Zeki ve Kararlı Baş Karakter",
        aciklama: "Leonida cezaevinde yatmış, sistemi ve zayıflıklarını içeriden öğrenmiş ilk kadın ana karakterdir. Kaderine boyun eğmek yerine Jason ile birlikte kendi kurallarını koymak ister; ilişkideki stratejik ve itici güçtür.",
      resim: "Images/Characters/Lucia.jpg"
      },
      {
        ad: "Jason",
        rol: "Taktiksel, Sadık ve Soğukkanlı Ortak",
        aciklama: "Askeri veya çete geçmişinden gelen pratik dövüş ve silah reflekslerine sahip, Lucia'ya derin bir aşkla bağlı olan partnerdir. Riskli adımlarda mantığın ve hayatta kalma refleksinin sesidir.",
      resim: "Images/Characters/Jason.jpg"
      },
      {
        ad: "Stefanie",
        rol: "Cezaevi Danışmanı / Şartlı Tahliye Memuru",
        aciklama: "Lucia'nın cezaevindeki ruh halini ve hayata bakışını sorgulayan, devletin gözetim mekanizmasını temsil eden rehberlik görevlisidir.",
      resim: "Images/Characters/Stefanie.jpg"
      }
    ],
    spoiler: `Grand Theft Auto VI henüz resmi olarak oyuncularla buluşmadığı ve senaryosu Rockstar Games tarafından gizlilikle korunduğu için oyunun finali, büyük ihanetleri ve hikaye sonu analizleri resmi olarak yayınlandığında tüm detaylarıyla OyunWiki'ye eklenecektir.

Şu ana kadar yayınlanan resmi fragmanlar ve ipuçlarından bilinen ana tema:
Lucia ve Jason'ın birbirlerine verdikleri 'Sadece birlikte kalırsak atlatabiliriz, birbirimize güvenmeliyiz' sözü etrafında dönecek bir güven sınavıdır. Modern suç dünyasının getirdiği baskı, servet ve sosyal medya teşhirciliği, bu iki suç ortağının aşkını ve sadakatini en uç noktalarda test edecektir.`
  },

  "Bully": {
    altBaslik: "Okul Zorbalığı, İtibar ve Kampüs Krallığı",
    bolumBasligi: "Bullworth Academy: Çürümüş Bir Yatılı Okulun Koridorları",
    paragrafBasligi: "İstenmeyen Bir Çocuğun Hiyerarşiyi Yıkma Mücadelesi",
    paragraflar: [
      "New England kırsalında yer alan Bullworth Academy, dışarıdan köklü ve disiplinli bir yatılı okul gibi pazarlansa da gerçekte ailelerinin başından savmak istediği sorunlu çocukların, zorbaların ve yozlaşmış eğitimcilerin toplandığı bir cehennemdir. Kampüs; zorbalar (Bullies), inekler (Nerds), zengin züppeler (Preppies), motorcu yağcılar (Greasers) ve sporcular (Jocks) gibi katı kliklere bölünmüş durumdadır; güçlü olanın zayıfı ezdiği acımasız bir kast sistemi hüküm sürmektedir.",
      "Yedi farklı okuldan atılmış, asi ama temel bir adalet duygusu taşıyan 15 yaşındaki James 'Jimmy' Hopkins, annesinin zengin yeni eşiyle çıktığı bir yıllık balayı tatili süresince bu okula terk edilir. Jimmy, kapıdan girdiği ilk andan itibaren okulun en dipteki piyonu muamelesi görür. Ancak kaderine boyun eğmek yerine zayıf öğrencilere kalkan olmayı ve kendi kurallarıyla hayatta kalmayı seçer.",
      "Okulun kontrolünü ele geçirmek için Jimmy ile yakınlaşan psikopat eğilimli Gary Smith ve utangaç Pete Kowalski ile kurulan geçici ittifak, Gary'nin paranoyak hırsı ve ihanetiyle hızla dağılır. Tek başına kalan Jimmy; sapanı, patenleri ve yumruklarıyla her bir çetenin liderini tek tek dize getirerek kampüste barışı sağlamaya ve okulun mutlak saygısını kazanmaya girişir."
    ],
    karakterler: [
      {
        ad: "Jimmy Hopkins",
        rol: "Asi, Korkusuz ve Adalet Peşindeki Başkarakter",
        aciklama: "Boyunun kısalığına rağmen kimseden korkmayan, sokak dövüşü refleksleri güçlü ve otoriteye boyun eğmeyen bir öğrencidir. Başkalarına sebepsizce zorbalık yapmaktan nefret eder; çetelerle savaşırken temel amacı ezilenleri korumak ve kimsenin ona emir veremeyeceği bir denge kurmaktır.",
      resim: "Images/Characters/JimmyHopkins.jpg"
      },
      {
        ad: "Gary Smith",
        rol: "Paranoyak, Manipülatif ve Kaotik Düşman",
        aciklama: "Dikkat eksikliği ve sosyopat eğilimleri için aldığı ilaçları kullanmayı reddeden, tüm okulu parmağında oynatmak isteyen zeki bir entrikacıdır. Jimmy'yi önce dost gibi yanına çeker, ardından onu çetelerin önüne yem olarak atıp perde arkasından okulu kaosa sürükler.",
      resim: "Images/Characters/GarySmith.jpg"
      },
      {
        ad: "Pete Kowalski",
        rol: "Jimmy'nin Sadık Stratejisti ve Gerçek Dostu",
        aciklama: "Fiziksel olarak zayıf, sürekli zorbalığa uğrayan ve özgüvensiz bir öğrencidir. Ancak okulun tüm dedikodularını, çete dinamiklerini ve zayıf noktalarını ezbere bilir; Jimmy'nin kas gücünün ardındaki en büyük akıl ve rehber haline gelir.",
      resim: "Images/Characters/Pete.jpg"
      },
      {
        ad: "Russell Northrop",
        rol: "Zorbaların (Bullies) Devasa Lideri",
        aciklama: "Kampüsün girişini tutan, düşük zekalı fakat saf kas gücünden oluşan korkutucu bir devdir. Jimmy'ye yenildikten sonra onun gücüne ve mertliğine derin bir saygı duyarak en sadık koruyucularından birine dönüşür.",
      resim: "Images/Characters/Russell.jpg"
      },
      {
        ad: "Derby Harrington",
        rol: "Züppelerin (Preppies) Kibirli Lideri",
        aciklama: "Harrington House'un zengin, boksör ve elitist lideridir. Paranın ve aile soyadının ona her hakkı tanıdığına inanır; Jimmy'yi ve alt sınıftan gelen herkesi böcek gibi görür.",
      resim: "Images/Characters/Derby.jpg"
      },
      {
        ad: "Johnny Vincent",
        rol: "Motorcuların (Greasers) Alıngan Lideri",
        aciklama: "Deri ceketli, 50'ler tarzı motorcu gençlerin başındaki isimdir. Sevgilisi Lola'ya delicesine aşıktır ancak Lola'nın sürekli başka erkeklerle flört etmesi onu kontrolsüz bir kıskançlık ve öfke krizine sürükler.",
      resim: "Images/Characters/JohnnyVincent.jpg"
      },
      {
        ad: "Earnest Jones",
        rol: "İneklerin (Nerds) Hırslı Lideri",
        aciklama: "Kütüphaneyi merkez üsleri yapan, bilimsel icatlar ve patates silahları geliştiren ineklerin başkanıdır. Sürekli aşağılanmaktan bıkmış, gücü ele geçirdiğinde en az diğer zorbalar kadar acımasız olabilen bir megalomandır.",
      resim: "Images/Characters/Earnest.jpg"
      },
      {
        ad: "Ted Thompson",
        rol: "Sporcuların (Jocks) Yıldız Kaptanı",
        aciklama: "Okul futbol takımının oyun kurucusu ve kampüsün en popüler figürüdür. Fiziksel üstünlüğüne sonsuz güvenir; tüm okulu sporcuların oyun alanı olarak yönetir.",
      resim: "Images/Characters/Ted.jpg"
      },
      {
        ad: "Edgar Munsen",
        rol: "Kasabalıların (Townies) Öfkeli Lideri",
        aciklama: "Bullworth Academy'ye gidecek parası olmayan, okuldan atılmış veya terk edilmiş sanayi bölgesi gençlerinin lideridir. Zengin okul çocuklarına ve akademinin kendisine karşı derin bir sınıf nefreti besler.",
      resim: "Images/Characters/Edgar.jpg"
      },
      {
        ad: "Beatrice Trudeau",
        rol: "İlk Aşk ve Zeki İnek Kız",
        aciklama: "Sivilceli yüzü ve gözlükleri yüzünden popüler kızlar tarafından sürekli alay edilen utangaç bir öğrencidir. Jimmy'nin çalınan notlarını geri almasıyla ona kalbini açar; Jimmy'nin şefkatli yanını ortaya çıkaran ilk kız arkadaşıdır.",
      resim: "Images/Characters/Beatrice.jpg"
      },
      {
        ad: "Pinky Gauthier",
        rol: "Şımarık ve Kaprisli Züppe Kız",
        aciklama: "Derby Harrington'ın kuzeni olan, lüks ve gösteriş düşkünü popüler bir züppedir. Kendini eğlendirmek için Jimmy ile sinemaya ve lunaparka giderek züppelerin kurallarını çiğnemekten zevk alır.",
      resim: "Images/Characters/Pinky.jpg"
      },
      {
        ad: "Lola Lombardi",
        rol: "Kaos Yaratan Baştan Çıkarıcı Greaser Kızı",
        aciklama: "Johnny Vincent'ın sevgilisi olmasına rağmen züppelerle ve Jimmy ile flört ederek erkekleri birbirine kırdırmaktan zevk alan tehlikeli bir femme fatale'dir.",
      resim: "Images/Characters/Lola.jpg"
      },
      {
        ad: "Zoe Taylor",
        rol: "Asi, Dobra ve İntikamcı Kasabalı Kız",
        aciklama: "Beden Eğitimi hocası Burton'ın tacizini şikayet ettiği için okuldan haksız yere atılmış dik başlı bir Townie'dir. Jimmy ile hem sokak dövüşlerinde hem de okulun final hesaplaşmasında mükemmel bir suç ortağı ve sevgili olurlar.",
      resim: "Images/Characters/Zoe.jpg"
      },
      {
        ad: "Dr. Crabblesnitch",
        rol: "Kibirli ve Gerçeklere Kör Okul Müdürü",
        aciklama: "Okulun prestijini ve disiplinini her şeyin üzerinde tutan otoriter müdürdür. Ancak kampüste dönen gerçek zorbalıklardan ve öğretmenlerin ahlaksızlıklarından tamamen habersiz, kolayca kandırılabilen bir bürokrattır.",
      resim: "Images/Characters/Crabblesnitch.jpg"
      },
      {
        ad: "Bay Galloway",
        rol: "Alkolik ama Kalbi Temiz İngilizce Öğretmeni",
        aciklama: "Okulun en insani ve vicdanlı hocasıdır. Ancak yaşadığı stres ve Beden Eğitimi hocası Burton'ın acımasız zorbalıkları yüzünden kendini ağır bir alkol bağımlılığına kaptırmıştır; Jimmy ona şişelerini saklamasında ve itibarını korumasında defalarca yardım eder.",
      resim: "Images/Characters/Galloway.jpg"
      },
      {
        ad: "Bay Burton",
        rol: "Sapık ve Sadist Beden Eğitimi Öğretmeni",
        aciklama: "Kızlar yurdunu gözetleyen, öğrencilere kaba kuvvet uygulayan ve okulda terör estiren ahlaksız bir eğitmendir. Galloway'i akıl hastanesine kapattırmaya çalışırken Jimmy'nin en büyük yetişkin hedeflerinden birine dönüşür.",
      resim: "Images/Characters/Burton.jpg"
      },
      {
        ad: "Dr. Watts",
        rol: "Patlamalarla Yaşayan Tuhaf Kimya Öğretmeni",
        aciklama: "Laboratuvarında sürekli tehlikeli karışımlar ve patlayıcılar üreten, dış dünyayla bağı kopuk eksantrik bir bilim insanıdır. Jimmy'ye koku bombaları ve patlayıcı düzenekler yapmayı öğretir.",
      resim: "Images/Characters/Watts.jpg"
      }
    ],
    spoiler: `Jimmy Hopkins, okulun tüm çetelerini (Bullies, Preppies, Greasers, Nerds ve Jocks) teker teker yenerek liderlerini dize getirir ve tüm kampüsün saygısını kazanıp okulun tartışmasız kralı olur. Kampüste nihayet zorbalığın bittiği ve barışın sağlandığı bir dönem başlar.

Ancak arka planda gizlenen Gary Smith, kasabanın dışlanmış sanayi gençleri olan Townies (Kasabalılar) çetesinin lideri Edgar Munsen'ı manipüle eder. Gary'nin talimatıyla kasabalılar okula sızar; belediye binasını boyar, spor salonunu ateşe verir ve Russell'ın polisle başını derde sokar. Tüm suç Jimmy'nin üzerine kalır; dünün kahramanı Jimmy bir gecede tüm çetelerin gözünde hain ilan edilir ve Müdür Crabblesnitch tarafından okuldan atılır.

Jimmy pes etmez. Zoe ve Pete'in yardımıyla sanayi bölgesindeki kimyasal fabrikasına sızarak Edgar Munsen ile borular üzerinde ölümcül bir dövüşe girer. Edgar'ı yenen Jimmy, ona Gary'nin her iki tarafı da nasıl birer maşa gibi kullandığını açıklar; kasabalılar Jimmy'nin tarafına geçer.

Finalde okulda devasa bir iç isyan patlak vermiştir; tüm çeteler birbirine girmiştir. Jimmy, Russell ve kasabalıların desteğiyle ana binaya girer, çete liderlerini yatıştırır ve çan kulesine kaçan Gary'nin peşine düşer. Kulenin çatısında ve iskelelerde yaşanan kavgada Gary ve Jimmy çan kulesinin çatısından aşağı, bizzat Müdür Crabblesnitch'in ofisinin masasına düşerler.

Crabblesnitch, Gary'nin ağzından dökülen kibirli itirafları bizzat dinler ve tüm gerçeği anlar. Gary okuldan kalıcı olarak atılır; tacizci hoca Bay Burton kovulur, haksız yere atılan Zoe okula geri alınır ve Pete Kowalski okulun baş temsilcisi ilan edilir. Jimmy ise Zoe ile okulun ön bahçesinde öpüşerek tüm kampüsün alkışları arasında Bullworth Academy'ye gerçek adaleti getirmiş olarak dönemi kapatır.`
  },

  "Phasmophobia": {
    altBaslik: "Paranormal Araştırma, Akıl Sağlığı ve Sessiz Av",
    bolumBasligi: "Terk Edilmiş Mekanlar: Öte Dünyanın Bilinmeyen Frekansı",
    paragrafBasligi: "Bir Minibüsten Karanlığa Uzanan Dedektiflik Protokolü",
    sadeMod: true,
    paragraflar: [
      "Phasmophobia; banliyö evlerinin gıcırdayan koridorlarından terk edilmiş akıl hastanelerine, fırtınalı kamplardan tekinsiz hapishane bloklarına kadar uzanan geniş bir paranormal araştırma simülasyonudur. Oyun, geleneksel canavar kovalamacalarının aksine, oyuncuları bilinmeyeni teşhis etmek zorunda olan soğukkanlı birer araştırmacı ekibinin yerine koyar. Amaç bir hayaleti yok etmek veya kovmak değil; arkasında bıraktığı metafizik izleri takip ederek onun doğasını çözmek ve canlı olarak minibüse dönebilmektir.",
      "Oyunun temel gerilim mekaniği; elektromanyetik alan (EMF) okuyucuları, morötesi ışıklar, hayalet telsizleri (Spirit Box) ve termometreler gibi analog ekipmanlarla karanlığın içinde yürütülen sessiz bilgi toplama sürecidir. Mekandaki ışıkların sönmesi, aniden düşen oda sıcaklığı ve telsizden gelen boğuk fısıltılar oyuncuların akıl sağlığını (sanity) kemirir. Akıl sağlığı kritik eşiğin altına indiğinde ise roller sessizce yer değiştirir; bilgi toplayan araştırmacılar, kilitli kapıların ardında dolaplara saklanıp nefesini tutan birer av haline gelir.",
      "Phasmophobia'yı türdeşlerinden ayıran en can alıcı unsur, mikrofon üzerinden oyuncunun kendi sesini dinleyen yapay zeka sistemidir. Telsizden arkadaşınıza fısıldadığınız bir panik cümlesi ya da karanlıkta edilen bir dua, varlığın dikkatini doğrudan üzerinize çekebilir. Revenant'ın ayak sesleri veya Deogen'in saklandığınız yeri bilen adımları koridorda yankılanırken, tek bir fenerin titreyen ışığına ve telsizin diğer ucundaki dost sesine tutunmaktan başka çareniz kalmaz."
    ]
  },

 "Devour": {
    altBaslik: "Lanetli Ayinler, Şeytani İblis Azazel ve Çaresiz Kurtuluş",
    bolumBasligi: "The Watchers: Bir Tarikatın Kendi Kıyametini Çağırışı",
    paragrafBasligi: "Kutsal Ateş, Kurbanlar ve Giderek Hızlanan Bir Cehennem",
    sadeMod: true,
    paragraflar: [
      "Devour; 'The Watchers' adlı ezoterik bir tarikatın, keçi başlı kadim iblis Azazel'i bu dünyaya çağırma girişiminin korkunç bir felaketle sonuçlanmasını konu alır. Tarikatın kıdemli üyeleri (Anna, Molly, Zara, Nathan, Kai); antik kitaplardaki yasaklı ayinleri gerçekleştirerek mutlak güç ve aydınlanma arayışına girmiş, ancak çağırdıkları iblis tarafından zihinleri ve bedenleri tamamen ele geçirilerek yaşayan birer ölüm makinesine dönüştürülmüştür.",
      "Oyuncular, tarikata mensup diğer araştırmacılar olarak her biri farklı bir coğrafyada geçen (çiftlik evi, terk edilmiş akıl hastanesi, Japon tapınağı, bataklık kasabası) bu lanetli mekanlara adım atar. Amaç; iblisin kontrolündeki eski yoldaşlarını öldürmek değil, mekanın dört bir yanına saçılmış kurban ritüellerini (keçileri yakmak, fareleri fırınlamak, yumurtaları temizlemek) tamamlayarak bedeni Azazel'in pençesinden kurtarmak ve arındırmaktır.",
      "Devour'un ritmi katıksız bir tırmanış felsefesine dayanır: Tamamlanan her ritüel adımıyla birlikte ele geçirilmiş karakterin öfkesi ve hızı katlanarak artar. Başlangıçta sakin görünen koridorlar; fenerlerin pillerini tüketen gölge iblisleriyle, patlayan ışıklarla ve çığlık sesleriyle tam bir cehenneme döner. Başarı; takım içi kusursuz iletişim, haritayı ezbere bilme ve öfke krizine giren liderin karşısında soğukkanlılıkla medkit taşıyabilme refleksine bağlıdır."
    ]
  },

  "Escape the Backrooms": {
    altBaslik: "Liminal Boşluklar, Sonsuz Odalar ve Gerçeklikten Kopuş",
    bolumBasligi: "Arka Odalar: Fizik Kurallarının ve Zamanın Bittiği Eşik",
    paragrafBasligi: "Nemli Sarı Halılar, Floresan Uğultusu ve Varlıkların Gölgesi",
    sadeMod: true,
    paragraflar: [
      "Escape the Backrooms; internet folklorunun en popüler kurgularından biri olan 'Backrooms' (Arka Odalar) efsanesini merkezine alan psikolojik ve klostrofobik bir hayatta kalma deneyimidir. Gerçek dünyanın fiziksel sınırlarından 'noclip' yaparak kopan (duvarların arasından kayıp giden) insanların uyandığı bu evren; sonsuza uzanan nemli sarı duvar kağıtları, ıslak halı kokusu ve kesintisiz vızıldayan floresan lambalarıyla bezeli Level 0'dan başlar.",
      "Oyun, canavar kovalamacalarından ziyade 'liminal space' (eşik mekanlar) kavramının yarattığı tekinsizlik hissiyle oyuncuyu yıpratır. Sonsuz ofis labirentleri, terk edilmiş çocuk havuzları (Poolrooms), kapalı metro tünelleri ve sonsuz otel koridorları boyunca ilerlerken oyuncular yön duygularını tamamen kaybeder. Açlık, susuzluk ve en önemlisi Badem Suyu (Almond Water) içerek korunmaya çalışılan akıl sağlığı, oyuncunun bu mekanik rüyadan uyanabilmesi için en kritik kalkandır.",
      "Koridorların derinliklerinde yankılanan ayak sesleri; Smiler, Skin-Stealer veya Partygoer gibi tekinsiz varlıkların av sahasına girdiğinizin habercisidir. Takım arkadaşlarınızla birlikte çevresel bulmacaları çözerken, seviyeler arası geçiş kapılarını ararken ve geride bırakılan araştırmacı notlarını okurken oyun şu ürpertici soruyu sordurur: Bir kapıdan geçip yeni bir seviyeye ulaşmak gerçekten bir kurtuluş mudur, yoksa sonsuz bir kabusun bir kat daha derinine inmek midir?"
    ]
  },

  "ARK: Survival Evolved": {
    altBaslik: "Kadim Ekosistemler, Element Felaketi ve Simülasyonun Ötesi",
    bolumBasligi: "The Island: Kolda Parlayan Bir Elmasla Uyanış",
    paragrafBasligi: "Tarihöncesi Vahşetten İleri Teknolojiye Uzanan Evrim",
    paragraflar: [
      "Gözlerinizi tropik bir sahilin kumlarında açtığınızda ne kim olduğunuzu ne de buraya nasıl geldiğinizi hatırlarsınız. Sol bileğinize cerrahi bir hassasiyetle yerleştirilmiş, hafifçe parıldayan prizmatik bir elmas (Specimen Implant) ve ufukta gökyüzünü yaran üç devasa teknolojik dikilitaş (Obelisk), buranın sıradan bir ada olmadığının ilk kanıtıdır. Çevreniz; milyonlarca yıl önce nesli tükenmiş yırtıcı dinozorlar, devasa böcekler ve tarihöncesi faunasıyla nefes alan ölümcül bir ekosistemle çevrilidir.",
      "Hayatta kalma mücadelesi; taş ve odun toplayarak derme çatma barınaklar inşa etmekle başlar, ancak zamanla ilkel bir avcı-toplayıcı düzeninden ateşli silahlara, elektriğe ve nihayetinde fizik kurallarını zorlayan Teknoloji Çağı'na (TEK Tier) doğru hızla evrilir. Vahşi yaratıkları evcilleştirip sürmek, çiftleştirmek ve genetik mutasyonlarla güçlendirmek, adanın sert koşullarında hayatta kalmanın ve besin zincirinin en tepesine tırmanmanın anahtarıdır.",
      "Ancak adanın derinliklerine, lav dolu mağaralarına ve okyanus çukurlarına indikçe çevresel anlatım bambaşka bir boyuta geçer. Farklı çağlardan (Antik Roma, Feodal Çin, 19. yüzyıl Victoria dönemi ve 21. yüzyıl) buraya getirilmiş insanların bıraktığı kaşif notları (Explorer Notes); bu ekosistemin doğal bir evrim değil, gökyüzünde yüzen yapay bir biyom ve insanlığı sınamak üzere tasarlanmış devasa bir kapalı devre laboratuvar olduğunu fısıldar."
    ],
    karakterler: [
      {
        ad: "Helena Walker",
        rol: "Avustralyalı Biyolog ve Çevrecilik Uzmanı",
        aciklama: "Modern dünyadan (2008 yılı civarı) adaya getirilen Helena, yaratıkların biyolojisini, ekosistem dengesini ve davranışlarını inceleyerek adanın meşhur 'Dinozor Dosyaları'nı (Dossiers) hazırlayan kaşiftir. Hayvanlara ve doğaya derin bir saygı duyar; adanın yapay doğasını ve dikilitaşların ardındaki sırrı çözmeye çalışırken insanlığın kaderini değiştirecek bir figüre dönüşür.",
      resim: "Images/Characters/HelenaWalker.jpg"
      },
      {
        ad: "Sir Edmund Rockwell",
        rol: "19. Yüzyıl Londra'sından Gelen Kimyager ve Bilim İnsanı",
        aciklama: "Adaya geldiğinde kendi kimya laboratuvarını kuran, tonikler ve tarifler üreten dahi fakat narsist bir bilgindir. Helena ile başlangıçta dostane bir bilgi alışverişi yapsa da zamanla bu dünyanın gizemli enerji kaynağı olan 'Element' maddesine karşı durdurulamaz ve tehlikeli bir güç saplantısı geliştirir.",
      resim: "Images/Characters/Rockwell.jpg"
      },
      {
        ad: "Mei-Yin Li",
        rol: "Üç Krallık Döneminden Çinli Savaşçı (Canavarların Hanımı)",
        aciklama: "Antik Çin'den gelen, kılıç kullanmada ve taktiksel savaşta rakipsiz bir kadın gladyatördür. Yaratıkları terbiye etme ve onları bir ordu gibi yönetme konusundaki ustalığı sayesinde adada 'Beast Queen' (Canavarların Hanımı) efsanesine dönüşür; Helena ile sarsılmaz bir dostluk ve koruma bağı kurar.",
      resim: "Images/Characters/MeiyinLi.jpg"
      },
      {
        ad: "Gaius Marcellus Nerva",
        rol: "Antik Roma Generali ve Diktatör",
        aciklama: "Roma lejyonlarının disiplinini adaya taşıyarak 'Yeni Lejyon' adında devasa ve acımasız bir kabile kuran fatihtir. Tüm adayı ve diğer hayatta kalanları demir yumrukla yönetmek, dikilitaşların gücünü ele geçirip adanın mutlak imparatoru olmak ister.",
      resim: "Images/Characters/Nerva.jpg"
      },
      {
        ad: "Survivor (Oyuncu)",
        rol: "Kaderi Belirleyen İsimsiz Hayatta Kalan",
        aciklama: "Tüm mağaralardaki antik kalıntıları (Artifacts) toplayarak dikilitaşların kilitlerini açan, gardiyanları deviren ve simülasyonun ötesine geçerek insan ırkının devamlılığını sırtlayan nihai özgürleştiricidir.",
      resim: "Images/Characters/ArkCharacter.jpg"
      }
    ],
    spoiler: `ARK: Survival Evolved'ın perde arkasındaki büyük evren hikayesi ve kırılma noktaları şu şekilde gelişir:

1. ARK İstasyonlarının Gerçek Amacı:
Adadaki üç dikilitaşın gardiyanlarını (Broodmother, Megapithecus, Dragon) devirip ana volkanın altındaki TEK mağarasından Overseer (Gözlemci) kontrol merkezine ulaşıldığında gerçek ortaya çıkar: The Island bir ada değil; uzay boşluğunda, Dünya'nın yörüngesinde süzülen devasa, kapalı devre yapay bir uzay istasyonudur (ARK). Yeryüzünde yaşanan büyük kıyametin ardından insanlığı ve gezegenin yaşam formlarını korumak, genetik olarak test etmek ve yeniden yeryüzüne indirmek için tasarlanmış yüzlerce istasyondan yalnızca biridir.

2. Element Felaketi ve Yıkılan Dünya:
Uzak gelecekte insanlık, Dünya'ya çarpan göktaşlarıyla gelen 'Element' adında mucizevi fakat parazitik bir madde keşfetmiştir. Element muazzam bir teknolojik sıçrama sağlasa da gezegeni hızla enfekte etmiş, canlıları yozlaştırmış (Corruption) ve 'Titan' adı verilen devasa yaratıkları doğurarak insan medeniyetini yok etmiştir. Bilim insanları kalan son temiz genleri korumak için gökyüzüne bu dev ARK istasyonlarını fırlatmıştır.

3. Rockwell'in Çöküşü ve Aberration:
Scorched Earth'ten sonra atmosferi patlamış, radyasyona boğulmuş hasarlı bir ARK istasyonu olan Aberration'a geçildiğinde; Sir Edmund Rockwell saf sıvı Element ile deneyler yaparak aklını tamamen yitirir. Kendine saf Element enjekte eden Rockwell, bilincini koruyan devasa, biçimsiz bir kozmik canavara dönüşür ve istasyonun kontrolünü ele geçirir.

4. Extinction ve Arınma:
Survivor (oyuncu) nihayet Dünya yüzeyine (Extinction) inmeyi başarır. Yeryüzü tamamen mor Element sarmaşıkları ve yozlaşmış yaratıklarla kaplanmış bir harabedir. Helena Walker kendi fiziksel bedenini terk ederek üstün bir bilinç formuna (Homo Deus) evrilir ve oyuncuya rehberlik eder.

Oyuncu, Dünya'nın merkezindeki devasa King Titan'ı inşa ettiği devasa TEK robotu (Mega Mek) ile yok eder. King Titan'ın ölümüyle birlikte Dünya'daki Element enfeksiyonu kırılır. Helena'nın kontrolündeki gökyüzündeki tüm ARK istasyonları atmosfere girerek Dünya yüzeyine iner; simülasyonlar sona erer, milyonlarca temiz tür ve insan yeniden doğaya salınır ve gezegenin yeniden doğuşu başlar.`
  },

  "The Forest": {
    altBaslik: "Uçak Kazası, İlkel Vahşet ve Genetik Sırlar",
    bolumBasligi: "Yarımada: Sisli Ormanlar ve Mağara Labirentleri",
    paragrafBasligi: "Kaçırılan Bir Evlat ve Yüzeyin Altındaki Korkunç Teknoloji",
    paragraflar: [
      "Televizyonlarda hayatta kalma programları yapan Eric LeBlanc ve küçük oğlu Timmy'yi taşıyan yolcu uçağı, kimliği belirsiz bir yarımadanın üzerine geldiğinde aniden havada parçalanarak ormanın derinliklerine çakılır. Kazanın şokunu atlatmaya çalışan Eric, yarı baygın haldeyken kırmızı boyalı, kabile kıyafetli yabancı bir adamın oğlu Timmy'yi enkazdan kucağına alıp soğukkanlılıkla ormanın karanlığına taşıdığına tanık olur.",
      "Gözlerini açtığında elinde yalnızca bir yangın baltası ve uçak enkazından kalan döküntüler bulunan Eric; barınaklar kurarak, avlanarak ve su arayarak amansız bir hayatta kalma mücadelesine girişir. Ancak yarımada terkedilmiş değildir; ağaçların tepelerinden oyuncuyu gözetleyen, organize şekilde avlanan ve geceleri çadırların etrafını saran yamyam kabileler bölgenin tek efendisi gibi görünmektedir.",
      "Oğlunun izini sürmek için yer altındaki su basmış, zifiri karanlık mağara sistemlerine indikçe yüzeydeki ilkel tablo yerini çok daha karanlık bir trajediye bırakır. Çok bacaklı ve biçimsiz genetik mutantlar (Armsy, Legsy) arasında bulunan modern laboratuvar ekipmanları, terk edilmiş araştırma tesisleri ve çocuk çizimleri; bu adanın antik çağlardan kalan mucizevi bir diriliş teknolojisini inceleyen Sahara Therapeutics şirketinin gizli deney sahası olduğunu ortaya çıkarır."
    ],
    karakterler: [
      {
        ad: "Eric LeBlanc",
        rol: "Çocuğunu Kurtarmak Uğruna Canavara Dönüşen Baba",
        aciklama: "Eski bir televizyon yıldızı ve hayatta kalma uzmanıdır. Oğlunu geri almak için yarımadanın hem yamyamlarına hem de yer altındaki mutasyon kabusuna karşı tek başına savaşır; evlat sevgisi onu kendi ahlaki sınırlarını çiğnemeye iter.",
      resim: "Images/Characters/EricLeBlanc.jpg"
      },
      {
        ad: "Timmy LeBlanc",
        rol: "Kaçırılan Masum Evlat",
        aciklama: "Kazanın ardından kırmızı adam tarafından bir deney aracı olarak kaçırılan küçük çocuktur; Eric'in yer altındaki devasa tesise inme motivasyonunun yegane sebebidir.",
      resim: "Images/Characters/Timmy.jpg"
      },
      {
        ad: "Dr. Matthew Cross (Kırmızı Adam)",
        rol: "Aklını Yitirmiş Biyolog ve Çaresiz Baba",
        aciklama: "Sahara Therapeutics şirketinde çalışan baş araştırmacıdır. Kızı Megan'ı bir mutant saldırısında kaybettikten sonra antik diriliş makinesini çalıştırmak için Timmy'yi kurban seçmiş, bedenini yamyam boyalarıyla kaplayarak vahşileşmiş bir bilim insanıdır.",
      resim: "Images/Characters/DrCross.jpg"
      },
      {
        ad: "Megan Cross",
        rol: "Antik Eserle Diriltilen Çocuk / Nihai Dehşet",
        aciklama: "Matthew Cross'un Timmy'nin yaşam enerjisini kullanarak hayata döndürdüğü kızıdır. Ancak ölümden dönüş bedelsiz kalmamış; bedeni ve zihni kontrolsüz bir mutant parazit tarafından ele geçirilmiştir.",
      resim: "Images/Characters/MeganCross.jpg"
      }
    ],
    spoiler: `Eric LeBlanc, yarımadanın merkezindeki devasa çukurdan (Sinkhole) geçerek yerin yüzlerce metre altındaki Sahara Therapeutics yer altı laboratuvarlarına ulaşır. Burada Matthew Cross'un cansız bedenini ağzına saplanmış pastel boyalarla bulur.

Merkez odada antik bir uygarlıktan kalma 'Diriliş Dikilitaşı'nı (Resurrection Obelisk) açan Eric, oğlu Timmy'nin cansız bedeninin bir kurban olarak kullanıldığını ve kablolarla makineye bağlı olduğunu görür. Makine ancak canlı bir çocuk kurban edildiğinde çalışmaktadır. Matthew Cross'un bu yöntemle dirilttiği kızı Megan ise aniden bilincini yitirerek devasa, çok bacaklı grotesk bir canavara dönüşür. Eric, Megan'ı zorlu bir dövüşün ardından öldürür.

Kızın cesedini makineye koyup Timmy'yi canlandırmayı dener ancak sistem 'Canlı Kurban Gerekli' uyarısı verir. Eric ikinci bir kontrol odasına çıkar; burada yarımadanın üzerinden geçen uçakları elektromanyetik darbeyle düşüren ikinci bir antik aygıt (EMP Obelisk) bulunmaktadır. Oyuncuya iki son sunulur:

1. Döngüyü Devam Ettirme (Uçağı Düşür): Eric, üzerinden geçen bir yolcu uçağını düşürür. Uçaktaki bir çocuğu kurban ederek Timmy'yi hayata döndürür. Yıllar sonra Eric ve Timmy bir televizyon programında kurtuluş hikayelerini anlatırken Timmy canlı yayında aniden nöbet geçirmeye ve bedeni bir mutant gibi seğirmeye başlar. Timmy yetişkin olduğunda kendi dairesinde mutasyon krizlerini bastırmaya çalışırken bir başka gizemli adanın haritasını incelemektedir.
2. Döngüyü Kırma (Uçağı Kurtar ve Acil Durum Kapatması): Eric başka bir masum ailenin aynı acıyı çekmesine izin vermez, sistemi kapatır ve uçağın güvenle geçmesini sağlar. Oğlunun cansız bedenine sarılarak vedalaşır; adada tek başına, sonsuza dek bir vahşi olarak yaşamayı kabullenir.`
  },

  "Sons of the Forest": {
    altBaslik: "Kayıp Milyarderler, Paralel Boyutlar ve Altın Zırh",
    bolumBasligi: "Site 2: Lüks Sığınakların Ardındaki Boyut Yarılması",
    paragrafBasligi: "Özel Askeri Operasyondan Kozmik Bir Felakete",
    paragraflar: [
      "The Forest'taki olayların ardından Sahara Therapeutics'in yerini alan devasa biyoteknoloji ve emlak şirketi PuffCorp, Pasifik'teki ikinci bir adayı (Site 2) satın alarak burayı seçkinler için yer altı lüks sığınakları, golf sahaları ve eğlence merkezleriyle donatmıştır. Ancak şirketin kurucusu Edward Puffton, eşi Barbara ve kızı Virginia'nın aniden ortadan kaybolması üzerine özel bir askeri arama kurtarma timi adaya gönderilir.",
      "Helikopterleri adanın üzerinde gizemli bir güç tarafından vurularak düşürülen ekipten yalnızca iki kişi sağ kalır: Oyuncu ve kaza esnasında kafasına aldığı darbeyle konuşma yetisini kaybeden özel kuvvetler askeri Kelvin. İkili; modern GPS sistemleri, 3D yazıcılar ve ateşli silahlarla donatılmış olarak adadaki vahşi yamyam kabilelerine karşı yeni bir hayatta kalma üssü kurmaya çalışır.",
      "Adanın zemininde keşfedilen lüks VIP sığınakları, spa merkezleri ve hidroponik tarım tesisleri; PuffCorp'un bu adada 'Solafite' adında altın rengi gizemli bir maden bulduğunu ve zamanda/boyutlar arasında geçiş sağlayan devasa bir 'Altın Küp' üzerinde deneyler yaptığını ortaya çıkarır. Bu küpün yaydığı periyodik boyut dalgalanmaları, tüm zengin sığınak sakinlerini ve personeli dakikalar içinde iğrenç mutant canavarlara dönüştürmüştür."
    ],
    karakterler: [
      {
        ad: "Özel Askeri Ajan (Oyuncu)",
        rol: "Arama Kurtarma Ekibinin Lideri",
        aciklama: "Milyarder Puffton ailesini bulmak için adaya gönderilen, askeri taktik ve hayatta kalma konusunda son derece eğitimli bir operatördür.",
      resim: "Images/Characters/JackHolt.jpg"
      },
      {
        ad: "Kelvin",
        rol: "Sadık ve Dilsiz Yoldaş",
        aciklama: "Helikopter kazasında kulak zarları patlayan ve beyin travması geçiren askeri takım arkadaşıdır. Konuşamaz ancak not defterine yazılan emirlerle odun taşır, balık tutar ve kampa sadakatle bekçilik yapar.",
      resim: "Images/Characters/Kelvin.jpg"
      },
      {
        ad: "Virginia Puffton",
        rol: "Mutasyona Uğramış Milyarder Kızı",
        aciklama: "Edward Puffton'ın kızıdır. Küpün boyut dalgalanması sırasında üç bacaklı ve üç kollu bir mutasyona uğramış ancak bilincini ve masumiyetini kaybetmemiştir. Oyuncuya zamanla güvenerek çantasında silah taşıyan güçlü bir dosta dönüşür.",
      resim: "Images/Characters/Virginia.jpg"
      },
      {
        ad: "Timmy LeBlanc",
        rol: "İyileşme Arayışındaki Eski Kazazede",
        aciklama: "İlk oyundaki çocuk artık bir yetişkin olmuştur. İçindeki mutasyon krizlerini durdurmak ve Solafite maddesinin sırrını çözmek için babası Eric ile birlikte adaya sızmıştır.",
      resim: "Images/Characters/Timmy2.jpg"
      },
      {
        ad: "Eric LeBlanc",
        rol: "Oğlunu Korumaya Devam Eden Kıdemli Savaşçı",
        aciklama: "İlk oyunun kahramanıdır. Yıllar sonra oğlunun içindeki canavarı iyileştirebilmek için modern silahlarla donanmış bir paralı asker gibi Site 2'de operasyon yürütür.",
      resim: "Images/Characters/EricLeBlanc2.jpg"
      }
    ],
    spoiler: `Oyuncu, adanın derinliklerindeki laboratuvarları aşarak Edward ve Barbara Puffton'ın tamamen devasa mutantlara dönüştüğünü görür ve onları öldürür. Timmy LeBlanc ile yolları kesişir. Timmy, adanın merkezindeki devasa 'Altın Küp'ün (Golden Cube) her sekiz döngüde bir başka bir boyuta kapı açtığını ve tam o saniyede küpün içinde olmayan herkesin anında mutasyona uğradığını açıklar.

Geri sayım biterken oyuncu, Kelvin, Virginia ve Timmy son anda küpün içine girip kapıları kapatırlar. Kapılar kapandığı anda küpün dışındaki herkes (paralı asker Jianyu Zhang dahil) korkunç kitleler halinde eriyerek devasa mutantlara dönüşür. Küpün iç cephesi ise bir anlığına başka bir boyuttaki fütüristik, devasa bir uzaylı metropolünü gösterir. Boyut dalgalanması bittiğinde Timmy'nin bedeni bir anlığına bölünür ve içindeki mutant parçası tamamen yok olarak sağlığına kavuşur.

Küp açıldığında oyuncu yüzeye, sahile çıkar. Bir tahliye helikopteri onları almaya gelmiştir. Eric LeBlanc helikopterden iner ve oğlu Timmy ile kucaklaşır. Oyuncuya iki seçenek sunulur:

1. Helikoptere Bin ve Kurtul: Oyuncu, Kelvin ve Virginia helikoptere binerek bu kabus adasını sonsuza dek geride bırakır.
2. Sırt Çantasını Al ve Adada Kal: Oyuncu helikopterin kapısında geri dönüp çantasını alır; adanın vahşi doğasında ve gizemlerinde kalmayı seçer.`
  },

  "Dying Light": {
    altBaslik: "Parkur, Karantina ve Enfeksiyonun İki Yüzü",
    bolumBasligi: "Harran: Kadim Minareler Arasında Çürüyen Bir Şehir",
    paragrafBasligi: "Gizli Bir Ajanın Emirler ile İnsanlık Arasındaki Sınavı",
    paragraflar: [
      "Tarihi Osmanlı mimarisi, modern gökdelenleri ve gecekondu mahalleleriyle ünlü Harran kenti; aniden patlak veren ve insanları kuduz benzeri saldırgan yaratıklara dönüştüren mutasyona uğramış bir virüs yüzünden dünya ile bağlantısı kesilerek devasa karantina duvarlarının ardına hapsedilmiştir. Şehir; havadan atılan Antizin (enfeksiyonu yavaşlatan ilaç) sandıklarına muhtaç, çaresiz sivil kurtulanlar ve bu yardımları zorla gasp eden silahlı çeteler arasında bölünmüştür.",
      "Global Relief Effort (GRE - Küresel Kurtarma Girişimi) adına çalışan gizli ajan Kyle Crane, Harran'a paraşütle indirilir. Görevi; örgütü tehdit eden ve içinde virüsün genetik yapısını/biyolojik silah sırlarını barındıran gizli bir dosya ile şehre kaçan eski bir politikacı olan Kadir Süleyman'ı (Rais) bulup dosyayı geri almaktır. Ancak Crane şehre ayak basar basmaz ısırılır ve kendini Tower (Kule) adındaki sivil direniş kampında tedavi edilirken bulur.",
      "Gündüzleri parkur yetenekleriyle binaların çatılarından atlayarak hayatta kalanlara yardım eden ve GRE'nin verdiği emirleri sorgulayan Crane; güneş battığında Harran'ın bambaşka bir cehenneme dönüştüğüne tanık olur. Karanlıkla birlikte yuvalarından çıkan, inanılmaz bir hız ve güçle avlanan Volatile (Uçucu) adı verilen kabus yaratıklar, geceyi katıksız bir hayatta kalma sınavına çevirir."
    ],
    karakterler: [
      {
        ad: "Kyle Crane",
        rol: "GRE Gizli Ajanı ve Harran'ın Kurtarıcısı",
        aciklama: "Başlangıçta yalnızca kurumuna sadık, duygusuz bir profesyonel ajan olarak şehre gelir. Ancak GRE'nin Antizin sandıklarını yaktıracak kadar ahlaksızlaştığını görünce sivillerin yanında saf tutar; Harran'ın kaderini sırtlayan bir halk kahramanına evrilir.",
      resim: "Images/Characters/KyleCrane2.jpg"
      },
      {
        ad: "Kadir 'Rais' Süleyman",
        rol: "Sosyo-pat Savaş Baronu",
        aciklama: "Kardeşi Hassan karantinada GRE tarafından ölüme terk edilince aklını yitirmiş, Harran'ın sanayi bölgesinde kendi vahşi krallığını kurmuş acımasız bir diktatördür. Sosyal Darwinizm'e inanır; zayıfları ezer ve elindeki dosyayla tüm dünyaya şantaj yapar.",
      resim: "Images/Characters/KadirSuleiman.jpg"
      },
      {
        ad: "Jade Aldemir (Akrep)",
        rol: "Kulenin Korkusuz Öncüsü ve Kickboks Şampiyonu",
        aciklama: "Kulenin saha operasyonlarını yöneten, Crane'i paraşütle indiğinde ısırılmaktan kurtaran cesur bir savaşçıdır. Kardeşi Rahim'i korumak için canını ortaya koyar; Crane'in en güvendiği dert ortağıdır.",
      resim: "Images/Characters/Jade.jpg"
      },
      {
        ad: "Rahim Aldemir",
        rol: "Kulenin Hayalperest ve Sabırsız Genci",
        aciklama: "Jade'in küçük kardeşidir. Kuleye tıkılıp kalmaktan nefret eder; enfektelerin yuvalarını havaya uçurarak kahraman olma hevesi onun felaketini hazırlar.",
      resim: "Images/Characters/Rahim.jpg"
      },
      {
        ad: "Dr. Imran Zere",
        rol: "Virüsün Aşısını Arayan Dahi Bilim İnsanı",
        aciklama: "Kulenin yakınındaki bir karavanda gece gündüz çalışarak enfeksiyonu tamamen iyileştirecek bir aşı formülü geliştirmeye çalışan fedakar bir tıp insanıdır.",
      resim: "Images/Characters/ImranZere.jpg"
      }
    ],
    spoiler: `Rais, Kule'yi dize getirmek için Dr. Zere'yi kaçırır. Crane baskın yapar ancak Dr. Zere öldürülmeden önce aşı araştırmalarının bulunduğu dokuları Jade'e ulaştırmayı başarır. Bu sırada Rahim bir tren garını patlatmaya çalışırken ısırılır ve Crane onu dönüştükten sonra bizzat öldürmek zorunda kalır.

Jade, müzede Rais'in adamları tarafından yakalanır ve ısırılır. Rais, Crane ve Jade'i bir arenaya kapatır ve tek bir doz Antizin bırakarak hangisinin hayatta kalacağını izlemek ister. Jade dönüşmeye başladığını anlayınca Antizin'i Crane'e saplar ve kendisini feda ederek son nefesinde Crane'in hayatını kurtarır.

Finalde Savunma Bakanlığı Harran'ı haritadan silmek için şehri bombalama kararı alır. Crane, iletişim kulesine tırmanarak dünyaya Harran'da hala yaşayan insanların ve aşının olduğunu duyurur; jetler son saniyede geri döner.

Crane, Dr. Camden'a aşı araştırmasını ulaştırdıktan sonra Rais'in gökdelenine tırmanır. Çatıda nefes kesen bir parkur kovalamacası ve bıçaklı kavganın ardından Crane, Rais'i göğsünden bıçaklar ve gökdelenin tepesinden aşağı atarak öldürür. GRE helikopteri dosyayı almak için çatıya yanaşır ve Crane'e tahliye teklif eder; ancak Crane dosyayı elinde tutarak 'Ben burada, insanlarımla kalıyorum' der ve helikopteri geri gönderir.`
  },

  "Dying Light 2 Stay Human": {
    altBaslik: "Modern Karanlık Çağ, Seçimler ve İnsan Kalabilmek",
    bolumBasligi: "Villedor: İnsanlığın Ayakta Kalan Son Kalesi",
    paragrafBasligi: "Kayıp Bir Kardeşin İzinde Fraksiyon Savaşları",
    paragraflar: [
      "Harran felaketinin ardından GRE'nin laboratuvar ortamında geliştirmeye devam ettiği mutasyonlu virüsün 2021 yılında dünyaya sızmasıyla medeniyet tamamen çökmüş; geriye yalnızca 'Modern Karanlık Çağ' kalmıştır. Salgından 15 yıl sonra, Avrupa'da ayakta kalan son büyük insan yerleşimi olan Villedor kenti; devasa surları, çatı bahçeleri ve UV ışıklarıyla donatılmış son sığınaktır.",
      "Kayıp kız kardeşi Mia'yı bulmak için yerleşimler arasında ölümcül kıtayı yürüyerek aşan bir 'Hacı' (Pilgrim) olan Aiden Caldwell, Villedor'a sızar. Aiden ve kardeşi, çocukken GRE bilim insanı Dr. Vincent Waltz tarafından insanüstü yetenekler kazandırmak amacıyla acımasız biyolojik deneylere maruz bırakılmıştır. Şehre girer girmez ısırılan ve bir Biyomarker bilekliği takarak enfeksiyonunu kontrol etmek zorunda kalan Aiden, hem kendi zihnindeki sis perdesini aralamak hem de Waltz'a ulaşmak zorundadır.",
      "Villedor sokakları; eski düzeni ve güvenliği demir disiplinle sağlamak isteyen militarist Barış Muhafızları (Peacekeepers) ile doğayla iç içe, özgür ve sivil bir toplum kurmak isteyen Hayatta Kalanlar (Survivors) arasındaki iktidar savaşıyla kaynamaktadır. Aiden'ın vereceği her karar ve su/elektrik santrallerini kime devredeceği, şehrin mimarisini ve binlerce insanın kaderini kökten değiştirir."
    ],
    karakterler: [
      {
        ad: "Aiden Caldwell",
        rol: "Kardeşini Arayan Genetik Olarak Güçlendirilmiş Hacı",
        aciklama: "Çocukluğunda yapılan genetik deneyler sayesinde normal bir insandan çok daha hızlı, güçlü ve dayanıklıdır. Ancak UV ışığından uzak kaldığında içindeki canavar uyanır; tek pusulası kardeşi Mia'ya verdiği sözdür.",
      resim: "Images/Characters/Aiden.jpg"
      },
      {
        ad: "Dr. Vincent Waltz",
        rol: "GRE Baş Araştırmacısı ve Acımasız Baba Figürü",
        aciklama: "Çocuklar üzerinde acımasız deneyler yapmış, virüsün kontrolünü elinde tutan dahi bir bilim insanıdır. Şehri yok etmek pahasına kendi gizli ajandasını tamamlamak için X-13 tesisini çalıştırmaya çalışır.",
      resim: "Images/Characters/Waltz.jpg"  
      },
      {
        ad: "Lawan",
        rol: "Ölüm Listesi Olan Korkusuz Keskin Nişancı",
        aciklama: "Eski bir Gece Avcısı (Nightrunner) olan Frank'in himayesinde büyümüş, tatar yayı kullanan sert mizaçlı bir kadındır. Geçmişte ona zarar verenlerden intikam almak için bir ölüm listesi tutar; Aiden'ın en sağlam müttefikine dönüşür.",
      resim: "Images/Characters/Lawan.jpg"  
    },
      {
        ad: "Hakon",
        rol: "Eski Gece Avcısı ve Hayatta Kalma Rehberi",
        aciklama: "Aiden'ı asılmaktan kurtaran ve ona şehri öğreten kurnaz bir arkadaştır. Okyanusa kaçıp sörf yapma hayali kurar ancak geçmişte Waltz için yaptığı karanlık işler peşini bırakmaz.",
      resim: "Images/Characters/Hakon.jpg"
      },
      {
        ad: "Frank Marwey",
        rol: "Eski Gece Avcılarının Alkolik Lideri",
        aciklama: "Villedor Radyosu'nu kurarak şehri birleştirmeye çalışmış ancak ekibinin ölümünün ardından kendini içkiye vermiş efsanevi bir liderdir. Aiden'ın desteğiyle yeniden ayağa kalkar.",
      resim: "Images/Characters/Frank.jpg"
      }
    ],
    spoiler: `Aiden, Dr. Waltz'ın peşinden GRE'nin yer altındaki nihai sığınağı olan X-13 tesisine ulaşır. Burada çocukluğuna dair tüm hafızasını geri kazanır ve büyük sır açığa çıkar:

Dr. Vincent Waltz bir canavar değil, kızı Mia'yı kurtarmaya çalışan çaresiz bir babadır. Mia aslında Aiden'ın biyolojik kardeşi değildir; tesiste birlikte büyüdükleri için Aiden onu kardeşi sanmıştır. Mia ölümcül bir genetik hastalıkla boğuşmaktadır ve Waltz'ın Villedor'un tüm enerjisini X-13'e yönlendirmesinin tek sebebi Mia'yı yaşam destek ünitesinde tutabilmektir. Ancak bu enerji transferi protokol gereği Villedor'u haritadan silecek bir füze saldırısını tetiklemektedir.

Waltz ile yapılan epik savaşın ardından füzeler fırlatılmaya hazırlanır. Lawan füzeleri patlatmak için manuel olarak füze odasına girer ancak patlayıcıları içeriden ateşlemesi gerekmektedir. Oyuncuya kritik bir final kararı sunulur:

1. Lawan'ı Kurtar: Aiden füzeleri durdurmak yerine Lawan'ı kurtarmaya koşar. Füzeler fırlatılır ve Villedor'un büyük bir kısmı harabeye döner; binlerce insan ölür ancak Lawan hayatta kalır.
2. Lawan'ın Füzeleri Patlatmasına İzin Ver: Aiden füzelerin şehri yok etmesini engeller. Eğer oyuncu hikaye boyunca Hakon ile dost kalmışsa, Hakon son saniyede füze odasına girerek Lawan'ı dışarı çeker ve ikisi de kurtulur; Villedor tamamen kurtulur.

Sonuç: Mia yaşam destek ünitesinden çıkarıldıktan birkaç saat sonra Aiden'ın kollarında huzur içinde ölür ve gün doğumuna gömülür. Aiden, içindeki enfeksiyonun kontrol edilemez hale gelmesinden ve şehre zarar vermekten korkarak Villedor'dan ayrılır; tek başına yollara düşerek bir 'Hacı' olarak yaşamaya devam eder.`
  },

  "Dying Light: The Beast": {
    altBaslik: "Kayıp Yıllar, Vahşi Öfke ve İntikam Seferi",
    bolumBasligi: "Castor Woods: Turistik Bir Vadinin Kanlı Sessizliği",
    paragrafBasligi: "On Üç Yıllık Tutsaklığın Ardından Serbest Kalan Efsane",
    paragraflar: [
      "Dying Light: The Beast, serinin ilk efsanevi kahramanı Kyle Crane'in hikayesini kaldığı yerden devralan bağımsız bir hayatta kalma destanıdır. Harran'daki olayların ardından gizemli kişilerce kaçırılan Kyle Crane, tam 13 yıl boyunca yer altı laboratuvarlarında insanlık dışı biyolojik deneylere, işkencelere ve genetik mutasyon testlerine maruz bırakılmıştır.",
      "Tutsak tutulduğu tesisten kaçmayı başaran Crane, kendini bir zamanlar doğa turizmiyle ünlü olan ancak artık enfeksiyonun pençesinde çürüyen Castor Woods vadisinde bulur. Ormanlar, nehir kenarları, terk edilmiş fabrikalar ve dağ kasabalarıyla çevrili bu coğrafya; hayatta kalan sivil gruplar ile bölgeyi kontrol eden askeri paralı ordunun çatışma sahasıdır.",
      "13 yıllık korkunç deneyler Crane'in bedenini geri dönülemez biçimde değiştirmiştir. Crane artık sadece çevik bir parkur ustası değil; vücuduna enjekte edilen mutant DNA'sı sayesinde belirli anlarda insanlığını aşıp içindeki vahşi yaratığı (The Beast) serbest bırakabilen, çıplak elleriyle düşmanlarını parçalayabilen yarı canavar bir varlıktır. Crane, hem vadideki insanları kurtarmak hem de hayatını çalan 'Baron'dan intikamını almak için son bir savaşa girişir."
    ],
    karakterler: [
      {
        ad: "Kyle Crane",
        rol: "13 Yıl İşkence Görmüş İntikamcı Efsane",
        aciklama: "Harran'ın kurtarıcısı, yıllar süren esaretin ardından fiziksel ve zihinsel olarak derin yaralar almıştır. İçindeki canavarı kontrol etmek ile intikam ateşi arasında gidip gelir; yarım kalan adaletini sağlamaya kararlıdır.",
      resim: "Images/Characters/KyleCrane.jpg"
      },
      {
        ad: "Baron",
        rol: "Castor Woods'un Askeri Diktatörü ve Baş Düşman",
        aciklama: "Crane'i yıllarca kobay olarak kullanan, mutant virüsü kendi özel ordusunu ve biyolojik silahlarını yaratmak için manipüle eden acımasız askeri liderdir.",
      resim: "Images/Characters/Baron.jpg"
      },
      {
        ad: "Olivia",
        rol: "Yerel Direniş Savaşçısı ve Saha Casusu",
        aciklama: "Baron'un vadide kurduğu tiranlığa karşı savaşan küçük direniş grubunun öncüsü. Crane'in içindeki canavarı kontrol etmesine yardım eden ve vadideki sırları çözen kilit müttefik.",
        resim: "Images/Characters/Olivia.jpg"
      },
    ],
    spoiler: "Kyle Crane, Castor Woods boyunca Baron'un askeri üslerini ve gizli laboratuvarlarını yerle bir ederek intikamının peşinden gider. Finalde Baron ile yüzleştiğinde, yıllarca kendisine enjekte edilen virüsün sadece bir mutasyon değil, Harran'daki 'Anne' (Mother) virüsünün saflaştırılmış formu olduğunu öğrenir. Baron, Crane'i tamamen kontrol edilebilir bir biyolojik silaha dönüştürmeyi hedeflemiştir. Çetin geçen final kapışmasında Crane, içindeki 'Canavar' (Beast) gücünü serbest bırakarak Baron'u alt eder; ancak tamamen canavara dönüşmenin eşiğindeyken insan iradesini son anda korumayı başarır. Baron ölürken laboratuvarlar imha edilir, fakat Crane'in son sahnede gün batımına doğru yürürken pençelerine bakması, taşıdığı lanetin ömür boyu onunla yaşayacağını ve insanlık ile dehşet arasındaki o ince çizgide kalmaya devam edeceğini gösterir."
  },

  
  "God of War": {
    altBaslik: "Küller, Babalık ve İskandinav Diyarları",
    bolumBasligi: "Midgard: Kadim Çam Ormanları ve Donmuş Krallıklar",
    paragrafBasligi: "Bir Annenin Son Vasiyeti ve Saklanan Tanrılık Mirası",
    paragraflar: [
      "Olimpos tanrılarını yerle bir edip kanlı geçmişini ardında bırakan Kratos, bilinmeyen uzak kuzey topraklarına, Midgard'ın vahşi ve tekinsiz ormanlarına sığınmıştır. Burada Faye adında bir kadınla evlenerek sakin bir ömür sürmüş ve Atreus adında bir erkek çocuk sahibi olmuştur. Ancak Faye'in beklenmedik ölümü, Kratos'u hem derin bir kederle hem de neredeyse hiç tanımadığı, aralarında soğuk bir mesafe bulunan oğluyla baş başa bırakır.",
      "İkilinin yolculuğu, Faye'in son vasiyetini yerine getirmek üzere başlar: Küllerini dokuz diyarın en yüksek zirvesinden rüzgara savurmak. Ancak Kratos'un geçmişini gizleme çabası, kapılarına dayanan ve acı hissetmeyen gizemli bir yabancının (Baldur) saldırısıyla yerle bir olur. Aesir tanrılarının dikkatini çeken baba ve oğul, ellerinde Leviathan Baltası ve büyülü bir yayla Midgard'ın donmuş göllerinden Alfheim'ın ışık dolu tapınaklarına, Helheim'ın dondurucu cehennemine uzanan tehlikeli bir tırmanışa geçer.",
      "Anlatının asıl omurgası, canavarlarla yapılan savaşlardan ziyade Kratos ile Atreus arasındaki kırılgan baba-oğul bağıdır. Kratos öfkesini dizginleyip gerçek bir baba olmayı öğrenmeye çalışırken, hasta ve zayıf Atreus ise kendi doğasındaki tanrılık kıvılcımını ve babasının sakladığı karanlık sırları keşfetmeye başlar."
    ],
    karakterler: [
      {
        ad: "Kratos",
        rol: "Geçmişinden Kaçan Savaş Tanrısı ve Disiplinli Baba",
        aciklama: "Yunan panteonunu yok ettikten sonra öfkesini dizginlemeyi seçmiş, artık yalnızca oğlunu hayatta tutmaya ve onu kendi hatalarından korumaya çalışan yorgun bir tanrıdır. Duygularını göstermekte zorlansa da Atreus için dünyaları karşısına alacak kadar derin bir koruma içgüdüsü taşır.",
      resim: "Images/Characters/Kratos.jpg"
      },
      {
        ad: "Atreus",
        rol: "Kimliğini Arayan Meraklı ve Zeki Oğul",
        aciklama: "Annesinin öğrettiği kadim dilleri konuşabilen, doğayla ve hayvanlarla empati kurabilen yetenekli bir okçudur. Tanrı olduğunu bilmeden büyüdüğü için içindeki bastırılmış güç onu sık sık hastalandırır; babasının onayını ve sevgisini kazanmak en büyük arzusudur.",
      resim: "Images/Characters/Atreus.jpg"
      },
      {
        ad: "Mimir",
        rol: "Dünyanın En Akıllı Adamı ve Bilgelik Kaynağı",
        aciklama: "Odin tarafından bir ağaca hapsedilerek yüzyıllarca işkence görmüş, İskandinav efsanelerini ve tanrıların sırlarını ezbere bilen kesik bir baştır. Kratos'un kemerinde taşınarak ikiliye hem bir akıl hocası hem de samimi bir yol arkadaşı olur.",
      resim: "Images/Characters/Mimir.jpg"
      },
      {
        ad: "Freya (Orman Cadısı)",
        rol: "Sürgündeki Vanir Tanrıçası ve Kederli Anne",
        aciklama: "Odin ile yaptığı zoraki evliliğin ardından Midgard'a hapsedilmiş, şifacı ve koruyucu bir tanrıçadır. Oğlu Baldur'u korumak için yaptığı büyüler onun felaketini hazırlarken, Kratos ve Atreus'a yolculuklarında şefkatle rehberlik eder.",
      resim: "Images/Characters/Freya.jpg"
      },
      {
        ad: "Baldur",
        rol: "Acı Hissetmeyen Aesir İntikamcısı",
        aciklama: "Odin'in oğlu ve Freya'nın çocuğudur. Annesinin yaptığı büyü yüzünden hiçbir fiziksel acıyı, sıcaklığı veya duyguyu hissedemez; bu hissizlik onu aklını yitirmiş, ölmeyi arzulayan vahşi bir dövüşçüye çevirmiştir.",
      resim: "Images/Characters/Baldur.jpg"
      },
      {
        ad: "Brok ve Sindri",
        rol: "Efsanevi Huldra Kardeşler ve Demirciler",
        aciklama: "Thor'un çekici Mjölnir'i ve Kratos'un baltası Leviathan'ı döven usta demirci cüce kardeşlerdir. Birbirlerine küs olmalarına rağmen Kratos ve Atreus'un silahlarını geliştirerek yolculuğun devam etmesini sağlarlar.",
      resim: "Images/Characters/BrokSindri.jpg"
      },
      {
        ad: "Magni ve Modi",
        rol: "Thor'un Kibirli Oğulları",
        aciklama: "Baldur'a Kratos ve Atreus'un peşine düşmesinde yardım eden, babalarının gölgesinde güç gösterisi yapmaya çalışan kaba ve acımasız savaşçılardır.",
      resim: "Images/Characters/MagniModi.jpg"
      }
    ],
    spoiler: `Kratos, Atreus'un ölümcül hastalığını iyileştirebilmek için geçmişiyle yüzleşir ve evinin döşemeleri altına gömdüğü Kratos'un kanlı simgesi Kaos Bıçakları'nı (Blades of Chaos) çıkararak Helheim'a iner. Burada Atreus'a tanrı olduğunu açıklar.

Baldur ile yapılan son savaşta Atreus'un yakasındaki ökse otundan (mistletoe) yapılan ok ucu Baldur'un elini deler; bu küçük temas Baldur'un üzerindeki ölümsüzlük büyüsünü kırar. Baldur yüzyıllar sonra ilk kez soğuğu, acıyı ve hisleri tadar. Yenilen Baldur, hayatını mahvettiği gerekçesiyle annesi Freya'yı boğmaya kalkışır. Freya ölümü kabullenmişken Kratos araya girer ve intikam döngüsünü kırmak için Baldur'un boynunu kırarak onu öldürür. Freya oğlunun cesedine sarılarak Kratos'a sonsuz bir intikam yemini eder.

Jotunheim ve Büyük Kehanet:
Kratos ve Atreus nihayet devlerin diyarı Jotunheim'ın en yüksek zirvesine ulaşırlar. Bir tapınağın duvarlarında devasa freskler bulurlar:
1. Faye'in aslında Laufey adında bir dev (Jötunn) olduğu ve tüm bu yolculuğu önceden planlayarak duvarlara resmettiği ortaya çıkar.
2. Atreus'un devler arasındaki gerçek adının LOKI olduğu anlaşılır.
3. Duvarın arkasındaki gizli bir çizimde Kratos; gelecekte Atreus'un kollarında kanlar içinde ölürken ve Atreus'un ağzından çıkan bir yılan formuyla resmedildiğini görür ancak bunu oğlundan gizler.

İkili Faye'in küllerini zirveden savurur. Yıllar sonra Midgard'a döndüklerinde ise Fimbulwinter (Büyük Kış) başlamıştır; bir rüyada kapılarında şimşekler çakarak beliren Thor ile yüzleşirler.`
  },

  "God of War Ragnarök": {
    altBaslik: "Kaderin Ağları, Fimbulwinter ve Tanrıların Alacakaranlığı",
    bolumBasligi: "Dokuz Diyar: Kehanetleri Yıkan Bir Baba ve Oğul",
    paragrafBasligi: "Asgard'ın Duvarları Önünde Kıyametin Şafağı",
    paragraflar: [
      "Fimbulwinter'ın dondurucu soğuğu Midgard'ı ve diğer diyarları üç yıldır esir almıştır. Baldur'un ölümüyle başlayan bu amansız kış, İskandinav mitolojisinin kıyameti olan Ragnarök'ün ayak sesleridir. Kratos ve artık genç bir delikanlı olan Atreus, bir yandan vahşi kurtlar ve Freya'nın bitmek bilmeyen intikam saldırılarıyla boğuşurken, diğer yandan yaklaşan savaşın kaçınılmazlığını kabullenmeye çalışmaktadır.",
      "Odin ve Thor'un ansızın evlerine gelerek barış teklif etmesi ve Atreus'un gizlice sürdürdüğü devlerin mirasını arama çabaları gerilimi zirveye taşır. Atreus, Loki olarak kaderindeki rolü öğrenmek ve babasının duvardaki ölüm kehanetini engellemek için İskandinav Savaş Tanrısı Týr'ı aramaya koyulur. Kratos ise oğlunu bir savaşa kurban vermemek için bir kez daha diyarlar arası çatışmaların tam ortasına çekilir.",
      "Svartalfheim'ın madenlerinden Vanaheim'ın bereketli ormanlarına, Asgard'ın yüksek surlarından Niflheim'ın sislerine kadar uzanan bu epik serüvende; kadim kehanetlerin mi kaderi yazdığı, yoksa bireylerin kendi ahlaki seçimleriyle mi geleceği inşa ettiği sorusu devasa bir savaşa dönüşür."
    ],
    karakterler: [
      {
        ad: "Kratos",
        rol: "Oğlunu Korumak İçin Kaderi Büken Savaşçı",
        aciklama: "Artık öfkeyle değil, adalet ve sevgiyle hareket eden bilge bir lidere dönüşmüştür. Kehanetlerdeki kendi ölümünü bilmesine rağmen tek gayesi Atreus'un kendisinden daha iyi bir insan ve tanrı olarak büyümesidir.",
      resim: "Images/Characters/Kratos.jpg"
      },
      {
        ad: "Atreus / Loki",
        rol: "Devlerin Ruhunu Taşıyan Genç Şekil Değiştirici",
        aciklama: "Kurt ve ayı formlarına bürünebilen, devlerin kayıp ruhlarını kürelerde toplayan ve kehanetleri çözmeye çalışan bir gençtir. Babasını kurtarma hırsı onu tehlikeli şekilde Odin'in doğrudan yanına, Asgard'a kadar götürür.",
      resim: "Images/Characters/Atreus2.jpg"
      },
      {
        ad: "Odin (Her Şeyin Babası)",
        rol: "Manipülatif, Paranoyak ve Bilgi Bağımlısı Hükümdar",
        aciklama: "Kıyametten kurtulmak ve evrenin yaradılış sırrını öğrenmek için büyüye, yalanlara ve entrikalara başvuran sinsi bir diktatördür. Dışarıdan sakin ve sevecen bir ihtiyar gibi görünse de kendi ailesini bile feda etmekten çekinmez.",
      resim: "Images/Characters/Odin.jpg"
      },
      {
        ad: "Thor",
        rol: "Aesir'in Kırık ve Yaralı Kasırgası",
        aciklama: "Odin'in emirleriyle devleri soykırıma uğratmış, oğullarını kaybetmiş ve kendini ağır bir alkol bağımlılığına kaptırmış trajik bir savaşçıdır. Kratos ile aralarında hem dehşet verici bir rekabet hem de ortak bir acı bağı kurulur.",
      resim: "Images/Characters/Thor.jpg"
      },
      {
        ad: "Freya",
        rol: "Vanir Kraliçesi ve Valhalla Lideri",
        aciklama: "Oğlunun intikamı için Kratos'u öldürmeye ant içmişken, Vanaheim'da Odin'in üzerindeki lanetleri kırmak için Kratos ile zorunlu bir ittifak kurar. Kratos'un vicdanını ve niyetini görerek intikamından vazgeçer ve en güçlü müttefik olur.",
      resim: "Images/Characters/Freya.jpg"
      },
      {
        ad: "Sindri ve Brok",
        rol: "Kaderi Değiştiren Demirciler",
        aciklama: "Kratos'a Draupnir Mızrağı'nı döverek tanrıları yaralama gücü veren sadık dostlardır. Aralarındaki kardeşlik bağı, hikayenin en sarsıcı kırılma anına sahne olacaktır.",
      resim: "Images/Characters/BrokSindri.jpg"
      },
      {
        ad: "Angrboda",
        rol: "Demir Orman'ın Son Koruyucusu",
        aciklama: "Jötunheim'da saklanan, Atreus'a Loki olarak kimliğini ve devlerin ruhlarını nasıl kurtaracağını öğreten neşeli ve bilge bir dev kızıdır.",
      resim: "Images/Characters/Angrboda.jpg"
      },
      {
        ad: "Thrud & Sif",
        rol: "Thor'un Ailesi",
        aciklama: "Thrud bir Valkür olma hayalleri kuran cesur bir genç kız, Sif ise Odin'in kocasını ve ailesini tükettiğini gören endişeli bir annedir.",
      resim: "Images/Characters/ThrudSif.jpg"
      }
    ],
    spoiler: `God of War Ragnarök'ün kırılma noktaları ve büyük finali:

1. Sahte Týr ve Brok'un Ölümü:
Kratos ve Atreus'un kurtardığı ve evlerinde sakladığı Barış Tanrısı Týr'ın aslında başından beri kılık değiştirmiş Odin olduğu ortaya çıkar. Odin maskesini düşürür ve Atreus'un topladığı devlerin ruh kürelerini çalmaya çalışır. Cüce Brok durumu fark edip Odin'e meydan okur; ancak Odin Brok'u göğsünden hançerleyerek öldürür. Sindri kardeşinin cansız bedeni başında derin bir yasa ve Kratos ile Atreus'a karşı öfkeye boğulur.

2. Asgard Kuşatması ve Ragnarök:
Dokuz diyarın tüm halkları (Elfler, Vanir, Helheim orduları, Jötunn'lar) Asgard'ın duvarlarına saldırır. Surtr ile Sinmara birleşerek devasa canavar Ragnarök'e dönüşür ve Asgard'ı ateşe verir.

Kratos ve Thor arasında gökleri inleten bir rövanş savaşı yaşanır. Kratos Thor'u yener fakat onu öldürmeyi reddeder: "Çocuklarımız için daha iyisi olmalıyız." Thor çekicini indirir. O esnada ortaya çıkan Odin, Kratos'u öldürmesi için Thor'a bağırır; Thor emri reddedince Odin kendi oğlu Thor'u mızrağı Gungnir ile acımasızca delerek öldürür.

3. Odin'in Sonu:
Kratos, Atreus ve Freya birlikte Odin'i dize getirirler. Atreus, Odin'in büyüyle aradığı evrenin maskesini kırar ve Odin'in ruhunu devlerin büyülü kürelerinden birine hapseder. Atreus küreyi ne yapacaklarını tartışırken, yas içindeki Sindri aniden belirir, küreyi alır ve çekiciyle paramparça ederek Odin'in varlığını sonsuza dek yok eder.

Final Sahnesi ve Kratos'un Dönüşümü:
Asgard yerle bir olurken Freyr kendini feda eder; diyarlar kurtulur. Atreus, diyarlara dağılmış diğer devlerin ruhlarını bulmak için tek başına bir yolculuğa çıkması gerektiğini söyler. Kratos, oğluna gururla sarılarak "Sen artık hazırsın" der ve onun gitmesine izin verir.

Atreus ayrıldıktan sonra Kratos, Angrboda'nın arkada bıraktığı yeni bir tapınak freski keşfeder. İlk oyundaki ölüm kehaneti bozulmuştur: Yeni freskte Kratos elinde silahlarla bir yıkım tanrısı olarak değil; halkların önünde diz çöktüğü, sevilen, saygı duyulan ve umut getiren bir 'Yeniden İnşa Tanrısı' olarak resmedilmiştir. Hayatı boyunca yalnızca bir canavar olarak görülen Kratos, ilk kez gözyaşları içinde kendi gerçek kefaretine ve onuruna kavuşur.`
  },

  "Mortal Kombat 9": {
    altBaslik: "Zaman Çizgisinin Başı, Kadim Turnuva ve Armageddon",
    bolumBasligi: "Earthrealm ve Outworld: Diyarların Kader Savaşı",
    paragrafBasligi: "Gelecekten Gelen Kanlı Bir Mesaj: 'O Kazanmalı'",
    paragraflar: [
      "Kadim tanrılar (Elder Gods) tarafından evrenin dengesini korumak amacıyla kurulan Mortal Kombat turnuvası; Shao Kahn'ın vahşi Outworld imparatorluğu ile insanların dünyası olan Earthrealm arasındaki tek savunma hattıdır. Bir diyarın diğerini istila edebilmesi için turnuvayı üst üste on kez kazanması şarttır ve Outworld dokuz zafer elde ederek zaferin eşiğine gelmiştir.",
      "Orijinal zaman çizgisinin felaketi olan Armageddon piramidinde Shao Kahn tarafından katledilmek üzere olan Yıldırım Tanrısı Raiden, son bir büyüyle geçmişteki genç haline şifreli bir telepatik mesaj gönderir: 'O kazanmalı!' Mesajı alan ilk turnuva dönemindeki genç Raiden; Shaolin keşişi Liu Kang, Özel Kuvvetler ajanı Sonya Blade ve Hollywood yıldızı Johnny Cage'in kaderini değiştirmeye, gelecekteki kıyameti engellemek için olayların akışını yeniden yazmaya çalışır.",
      "Shang Tsung'ın ada turnuvasından Outworld'ün arenasına ve ardından Shao Kahn'ın New York'u işgal ettiği devasa bir savaşa uzanan bu destan; Scorpion ve Sub-Zero arasındaki kan davası, Lin Kuei klanının sibernetik dönüşümü ve diyarların hükümdarlarının doymak bilmez güç hırsıyla şekillenen ölümcül bir varoluş mücadelesine dönüşür."
    ],
    karakterler: [
      {
        ad: "Raiden",
        rol: "Earthrealm'ın Koruyucusu ve Yıldırım Tanrısı",
        aciklama: "Gelecekten gelen vizyonların şifresini çözmeye çalışırken her hamlesinde istemeden yeni trajedilere yol açan kutsal muhafızdır. Dünyayı koruma hırsı, onu kendi şampiyonlarıyla bile karşı karşıya getirecektir.",
      resim: "Images/Characters/Raiden9.jpg"
      },
      {
        ad: "Liu Kang",
        rol: "Shaolin Şampiyonu ve Seçilmiş Kişi",
        aciklama: "Kaderinde Mortal Kombat turnuvalarını kazanmak olan, saf kalpli, disiplinli ve ateş elementini yönlendiren Shaolin keşişidir. Raiden'a olan sarsılmaz inancı, zamanla yaşanan ölümler karşısında derin bir öfkeye ve kırılmaya dönüşür.",
      resim: "Images/Characters/Lui9.jpg"
      },
      {
        ad: "Shao Kahn",
        rol: "Outworld'ün Acımasız Fatihi ve Hükümdarı",
        aciklama: "Diyarları fethede fethede büyüyen, devasa savaş çekici ve kibriyle tanınan tiran imparatordur. Earthrealm'ı yutmak için kadim kuralları çiğnemekten çekinmez.",
      resim: "Images/Characters/ShaoKahn9.jpg"
      },
      {
        ad: "Scorpion (Hanzo Hasashi)",
        rol: "Netherrealm'dan Dönen İntikam İblisi",
        aciklama: "Shirai Ryu klanı ve ailesi katledildikten sonra cehennem ateşinden bir hortlak olarak dönen efsanevi ninjadır. Tek gayesi katili sandığı Sub-Zero'dan (Bi-Han) intikamını almaktır.",
      resim: "Images/Characters/Scorpion9.jpg"
      },
      {
        ad: "Sub-Zero (Bi-Han & Kuai Liang)",
        rol: "Lin Kuei Klanının Buz Ustaları",
        aciklama: "Buz elementini yöneten suikastçılardır. Ağabey Bi-Han'ın Scorpion tarafından öldürülüp Noob Saibot'a dönüşmesinin ardından, kardeşi Kuai Liang klanın intikamını almak ve Sibernetik Girişim'e direnmek için mücadeleye girer.",
      resim: "Images/Characters/SubZero9.jpg"
      },
      {
        ad: "Johnny Cage & Sonya Blade",
        rol: "Özel Kuvvetler ve Hollywood'un İttifakı",
        aciklama: "Sonya kararlı ve askeri disiplinli bir ajan, Johnny ise kendini kanıtlamak isteyen narsist bir aksiyon yıldızıdır. Turnuvanın ciddiyetini kavradıkça aralarında hem güçlü bir mücadele hem de duygusal bir bağ filizlenir.",
      resim: "Images/Characters/JohnnySonya.jpg"
      },
      {
        ad: "Kitana",
        rol: "Edenia Prensesi ve Outworld Suikastçısı",
        aciklama: "Shao Kahn'ı öz babası sanarak büyüyen ölümcül bir suikastçıdır. Çalınan krallığı Edenia'nın ve klonlanan kız kardeşi Mileena'nın gerçeğini öğrenince Earthrealm savaşçılarının tarafına geçer.",
      resim: "Images/Characters/Kitana.jpg"
      }
    ],
    spoiler: `Raiden, 'O kazanmalı' kehanetindeki kişinin Liu Kang olduğunu sanarak tüm olayları yönlendirir; ancak Shao Kahn Earthrealm'ı kuralları çiğneyerek doğrudan istila eder. Sindel'in diriltilmesiyle birlikte Earthrealm savaşçılarının neredeyse tamamı (Jax, Kabal, Stryker, Sub-Zero, Smoke, Jade, Kitana) acımasızca katledilir.

Raiden çaresizlik içinde Netherrealm'a inerek büyücü Quan Chi'den yardım ister; ancak ölen tüm dostlarının ruhlarının Quan Chi tarafından köleleştirilip birer yaşayan ölüye (Revenant) dönüştürüldüğünü dehşetle görür.

Raiden son anda kehanetin asıl anlamını çözer: 'O kazanmalı' ifadesindeki kişi Liu Kang değil, bizzat SHAO KAHN'dır! Çünkü Shao Kahn eğer Dünya'yı turnuvayı kazanmadan doğrudan birleştirirse, Kadim Tanrılar'ın (Elder Gods) kutsal yasasını çiğnemiş olacak ve tanrılar bizzat cezayı kesecektir.

Ancak Liu Kang, tüm yoldaşlarının ölümünden Raiden'ı sorumlu tutar ve öfkeyle Raiden'a saldırır. Raiden kendini savunurken istemeden Liu Kang'i yıldırım büyüleriyle ölümcül şekilde çarparak yakar; Liu Kang son nefesinde Raiden'a lanet okuyarak ölür.

Shao Kahn portaldan geçip dünyaya adım attığı anda Kadim Tanrılar devreye girer. Raiden'ın bedenini ele geçiren Kadim Tanrılar, kutsal kuralları çiğneyen Shao Kahn'ı parçalayarak yok ederler. Earthrealm kurtulur; ancak Liu Kang dahil neredeyse tüm kahramanlar ölmüş, dünya harabeye dönmüştür. Finalde Quan Chi ve sürgündeki Düşmüş Tanrı Shinnok ortaya çıkar; tüm bu yıkımın onların planladığı Netherrealm istilasının ilk adımı olduğu anlaşılır.`
  },

  "Mortal Kombat X": {
    altBaslik: "Yeni Nesil, İblis Orduları ve Kan Bağı",
    bolumBasligi: "Yirmi Beş Yıl Sonra: Yaşayan Ölülerin İstilası",
    paragrafBasligi: "Ebeveynlerin Mirası ve Shinnok'un Muska Tehdidi",
    paragraflar: [
      "Shao Kahn'ın yenilgisinin ve Shinnok'un Netherrealm ordusunun püskürtülmesinin üzerinden yirmi beş yıl geçmiştir. Eski nesil kahramanlar (Johnny Cage ve Sonya Blade) artık kıdemli birer askeri lider haline gelmiş; Outworld'de ise Shao Kahn'ın yerine tahta geçen Kotal Kahn ile tahtın gayrimeşru varisi Mileena arasında kanlı bir iç savaş patlak vermiştir.",
      "Dünyayı koruma görevi, Johnny ve Sonya'nın kızı Cassie Cage'in liderliğinde kurulan yeni nesil Özel Kuvvetler birliğine devredilir: Jax'in kızı Jacqui Briggs, Kenshi'nin telekinetik oğlu Takeda Takahashi ve Kung Lao'nun yeğeni Kung Jin. Bu genç dövüşçüler; ailelerinin efsanevi mirasını sırtlanırken hem kendi iç uyumlarını sağlamak hem de Outworld'ün tehlikeli siyasi dengelerinde hayatta kalmak zorundadır.",
      "Ancak asıl tehlike, Shinnok'un kadim muskasına mühürlenen karanlık güçlerin yeniden uyanmasıyla başlar. Eski dostların (Liu Kang, Kitana, Kung Lao) Quan Chi'nin kölesi birer Revenant olarak kendi evlerine saldırması, geçmişin kapanmayan yaralarını ve intikam döngüsünü yeniden alevlendirir."
    ],
    karakterler: [
      {
        ad: "Cassie Cage",
        rol: "Yeni Nesil Tim Komutanı",
        aciklama: "Annesi Sonya'nın askeri disiplini ile babası Johnny'nin küstah espri yeteneğini ve antik yeşil savaş enerjisini genlerinde taşıyan yetenekli bir liderdir.",
      resim: "Images/Characters/CassieX.jpg"
      },
      {
        ad: "Kotal Kahn",
        rol: "Outworld'ün Yeni Güneş İmparatoru",
        aciklama: "Osh-Tekk ırkından gelen, Shao Kahn'ın aksine anlaşmalara ve onura değer veren bir fatihtir. Tahtını korumak için sert tedbirler alsa da Earthrealm ile barış taraftarıdır.",
       resim: "Images/Characters/KotalKahn.jpg"
      },
      {
        ad: "D'Vorah",
        rol: "Kytinn Irkının Böcek Kraliçesi ve Sinsi Casus",
        aciklama: "Kendi ırkının devamlılığı için her güce hizmet edebilecek gibi görünen ancak perde arkasında Shinnok ve Quan Chi'ye sadık olan kovan zihinli bir haindir.",
      resim: "Images/Characters/Dvorah.jpg"
      },
      {
        ad: "Takeda Takahashi",
        rol: "Shirai Ryu Eğitimi Almış Telepatik Ninja",
        aciklama: "Kenshi'nin oğlu, Scorpion'ın (Hanzo) en güvendiği mürididir. Kamçılı kılıçları ve zihin okuma yeteneğiyle timin en ölümcül taktik savaşçısıdır.",
      resim: "Images/Characters/Takeda.jpg"
      },
      {
        ad: "Scorpion (Hanzo Hasashi) & Sub-Zero (Kuai Liang)",
        rol: "Barışan Kadim Klan Liderleri",
        aciklama: "İnsan formlarına geri dönen iki efsane, Quan Chi'nin geçmişte Shirai Ryu klanını Bi-Han kılığına girerek katlettiğini ortaya çıkarır; yüzyıllık kan davasını bitirip kardeşçe çay içerek ittifak kurarlar.",
      resim: "Images/Characters/ScorpionSubZero.jpg"
      },
      {
        ad: "Shinnok",
        rol: "Düşmüş Kadim Tanrı ve Karanlığın Efendisi",
        aciklama: "Muskasının içinde toplanan nefret ve can enerjisiyle beslenen, dünyaların yaşam kaynağı Jinsei'yi zehirleyerek evreni bir cehenneme çevirmek isteyen nihai kötülüktür.",
      resim: "Images/Characters/Shinnok.jpg"
      }
    ],
    spoiler: `Hanzo Hasashi (Scorpion), klanının asıl katilinin büyücü Quan Chi olduğunu öğrenince Özel Kuvvetler kampını basar. Quan Chi'yi yakalayıp kafasını keserek intikamını alır; ancak tam öldüğü saniyede D'Vorah muskayı Quan Chi'ye fırlatır ve büyücü son nefesiyle Shinnok'u serbest bırakır.

Shinnok, Earthrealm'ın kutsal yaşam enerjisi kaynağı olan Jinsei Tapınağı'na sızar. Yaşam pınarını kendi karanlık muskasıyla enfekte ederek 'Corrupted Shinnok' (Yozlaşmış Şeytani İblis) formuna bürünür ve Raiden'ı hapseder.

Johnny ve Sonya ağır yaralanırken, genç Cassie Cage babasının genlerinden miras kalan antik gölge/yeşil enerji zırhını uyandırır. Cassie tek başına Shinnok'u mağlup ederek dünyayı kurtarır. Raiden ise Jinsei'yi arındırmak için tüm karanlık enerjiyi kendi bedenine çeker.

Epilogue ve Karanlık Raiden:
Jinsei'deki karanlığı emen Raiden'ın gözleri kırmızıya döner ve zihni tamamen yozlaşır. Kırmızı yıldırımlar saçan Karanlık Raiden (Dark Raiden), Netherrealm'ın yeni efendileri olan Revenant Liu Kang ve Revenant Kitana'nın taht odasına girer. Yere Shinnok'un kesik ve hala konuşabilen canlı kafasını fırlatarak şu tehdidi savurur: "Artık Earthrealm'ı sadece savunmayacağım, düşmanlarımı doğmadan yok edeceğim!"`
  },

 "Mortal Kombat 11": {
    altBaslik: "Zamanın Sonu, Kaderin Mimarı ve Ateş Tanrısı",
    bolumBasligi: "Kronika'nın Kum Saati: Çakışan Zaman Çizgileri",
    paragrafBasligi: "Geçmiş ile Geleceğin Aynasında Son Hesaplaşma",
    paragraflar: [
      "Karanlık Raiden'ın acımasız adalet anlayışı ve Shinnok'un başını kesmesi, evrenin dengesini geri dönülemez biçimde bozar. Bu durum, Kadim Tanrılar'ın da üzerinde yer alan Zamanın Muhafızı ve Titan Kronika'yı uykusundan uyandırır. Kronika, evrenin tarihini baştan yazmak, Raiden'ı varoluştan tamamen silmek ve kızı Shinnok ile oğlu Cetrion arasında kusursuz bir 'Yeni Çağ' başlatmak için devasa Kum Saati'ni (Hourglass) çalıştırmaya başlar.",
      "Kum Saatinin dönmesiyle birlikte zaman yarılır; Mortal Kombat 2 dönemindeki genç kahramanlar (genç Liu Kang, Kung Lao, saf Raiden, genç Johnny Cage, Kitana ve Shao Kahn) günümüzün yaşlanmış ve savaş yorgunu dünyasına fırlar. Karakterler; kendi geleceklerindeki ölümcül akıbetlerle, yozlaşmış hortlak halleriyle ve kaybettikleri sevdikleriyle yüzleşmek zorunda kalır.",
      "Shang Tsung'ın sinsi entrikaları, Outworld tahtının Kitana tarafından birleştirilmesi ve zamanın durma noktasına gelmesiyle birlikte savaş; basit bir diyar savunmasından çıkıp tüm gerçekliğin kaderini ve zamanın akışını ele geçirme yarışına döner."
    ],
    karakterler: [
      {
        ad: "Kronika",
        rol: "Zamanın Mimarı ve Titanların Başı",
        aciklama: "Kum Saati ile geçmişi, şimdiyi ve geleceği manipüle edebilen kozmik bir varlıktır. Raiden ve Liu Kang arasındaki bitmek bilmeyen çatışmayı tarihin her döngüsünde bizzat kendisinin planladığı ortaya çıkar.",
      resim: "Images/Characters/Kronika.jpg"
      },
      {
        ad: "Liu Kang / Ateş Tanrısı Liu Kang",
        rol: "Shaolin Şampiyonluğundan Tanrılığa Yükselen Kurtarıcı",
        aciklama: "Raiden'ın kendi tanrısal gücünü ve yıldırımlarını aktarmasıyla hem ateşi hem yıldırımı yöneten 'Ateş Tanrısı'na dönüşür; evrenin kaderini sırtlayan nihai güç olur.",
      resim: "Images/Characters/Lui11.jpg"
      },
      {
        ad: "Kitana Kahn",
        rol: "Outworld'ün İlk Kadın ve Meşru Hükümdarı",
        aciklama: "Tarkatan'ları, Shokan'ları ve Outworld halklarını Shao Kahn'ın zorbalığına karşı tek bir sancak altında birleştirir; Shao Kahn'ın gözlerini kör edip tahta geçerek adını tarihe 'Kitana Kahn' olarak yazdırır.",
      resim: "Images/Characters/Kitana11.jpg"
      },
      {
        ad: "Shang Tsung",
        rol: "Ruh Hırsızı ve Nihai Entrikacı",
        aciklama: "Kronika'nın taç mekanizmasını çözebilen tek büyücüdür. Herkesi birbirine düşürüp ruhlarını emerek Kronika'nın tacını takar ve geçici olarak kozmik bir tehdide dönüşür.",
      resim: "Images/Characters/ShangTsung.jpg"
      },
      {
        ad: "Kabal & Jax (Genç ve Yaşlı)",
        rol: "Zaman Kırılmasının Kurbanları",
        aciklama: "Yaşlı Jax'in travmaları yüzünden Kronika'ya kanması, genç hallerinin ise doğruları arayışı zaman paradoksunun insani dramını yansıtır.",
      resim: "Images/Characters/Jax11.jpg"
      }
    ],
    spoiler: `Raiden, geçmişteki ve gelecekteki Liu Kang ile kavga ettiği her döngünün Kronika tarafından bilerek kurgulandığını fark eder; tarihin her versiyonunda Raiden Liu Kang'i öldürmüştür. Raiden bu kez kaderi bozar, silahını bırakır ve Liu Kang ile birleşir.

Raiden, kendi tanrılık özünü ve yıldırımlarını genç Liu Kang'e aktararak onu 'Ateş Tanrısı Liu Kang' (Fire God Liu Kang) yapar. Liu Kang, Kronika'nın sığınağına girer, Kum Saati'nin başında Kronika'yı kristalleştirip paramparça ederek zamanın kontrolünü eline alır.

Aftermath Genişlemesi ve Nihai Son:
Kronika'nın tacı olmadan Kum Saati'nin evreni yeniden başlatamayacağı anlaşılır. Shang Tsung, Nightwolf ve Fujin ile geçmişe gidip tacı geri getirir. Shang Tsung tüm müttefiklerini satar, Kronika'yı ve Shao Kahn'ı öldürüp ruhlarını emer ve tacı takar.

Finalde Ateş Tanrısı Liu Kang ortaya çıkar; Shang Tsung'ın bu hamlesini başından beri öngördüğünü ve tacın ancak onun ellerinde dövülebileceğini açıklar. Liu Kang Shang Tsung'ı tamamen küle çevirerek yok eder.

Liu Kang Kum Saati'nin başına geçer; ölümlü bir insana dönüşen bilge Raiden'ın rehberliğinde tüm evreni sıfırlayarak barış, uyum ve adalet dolu 'Yeni Bir Çağ' (New Era) inşa etmeye başlar.`
  },

  "Mortal Kombat 1": {
    altBaslik: "Yeni Çağ, Yeniden Yazılan Kaderler ve Çift Evren",
    bolumBasligi: "Liu Kang'in Evreni: Sıfırlanan Zaman ve Değişen Roller",
    paragrafBasligi: "Huzur Arayışındaki Bir Tanrı ve Çoklu Evrenin Çatlağı",
    paragraflar: [
      "Ateş Tanrısı Liu Kang, Kronika'nın Kum Saati'ni kullanarak tüm zaman çizgisini sıfırlamış ve evreni baştan inşa etmiştir. Bu 'Yeni Çağ'da (New Era); eski düşmanlıkları engellemek için kaderler yeniden yazılmıştır. Sub-Zero (Bi-Han) ve Scorpion (bu kez Kuai Liang) aynı klanın öz kardeşleri olarak barış içinde büyütülmüş, Tarkat hastalığı bir ırk olmaktan çıkarılıp trajik bir virüse dönüştürülmüş, Mileena ise tahtın meşru ve sevilen veliahtı yapılmıştır.",
      "Liu Kang, diyarlar arasındaki kanlı savaşları engellemek için Mortal Kombat turnuvasını ölümcül bir ölüm kalım arenasından çıkarıp diplomatik bir spor müsabakasına indirgemiştir. Raiden ise bu evrende mütevazı bir köyde tarımla uğraşan genç bir çiftçi, Kung Lao ise onun en yakın dostudur. Ancak Liu Kang'in kurduğu bu barışçıl ütopya, görünmez bir elin tarihi eski karanlık günlerine döndürmeye çalışmasıyla çatırdamaya başlar.",
      "Diyarların hükümdarlarının zihinlerine fısıldanan zehirli vaatler, Shang Tsung'ın gizli deneyleri ve gölgelerden yönetilen suikastlar; bu yeni gerçekliğin ardında başka bir zaman çizgisinden gelen, sınırları zorlayan kozmik bir çoklu evren savaşının fitilini ateşler."
    ],
    karakterler: [
      {
        ad: "Ateş Tanrısı Liu Kang",
        rol: "Yeni Çağın Yaratıcısı ve Zamanın Mimarı",
        aciklama: "Kum Saati'ni kaderleri değiştirdikten sonra bir kenara bırakıp Earthrealm'ın koruyuculuğunu üstlenen bilge tanrıdır. İnsanlara özgür irade tanımış ancak başka bir evrenin varlığını geç fark etmiştir.",
      resim: "Images/Characters/Lui1.jpg"
      },
      {
        ad: "Genç Raiden",
        rol: "Earthrealm'ın Yeni Shaolin Şampiyonu",
        aciklama: "Eski hayatındaki tanrılık kibrinden arınmış, mütevazı, çalışkan ve Liu Kang tarafından turnuva şampiyonu olarak seçilen altın kalpli bir dövüşçüdür.",
      resim: "Images/Characters/Raiden1.jpg"
      },
      {
        ad: "Bi-Han (Sub-Zero) & Kuai Liang (Scorpion)",
        rol: "Lin Kuei'nin Kardeş Liderleri",
        aciklama: "Bu evrende iki öz kardeştirler. Bi-Han klanını dünya çapında bir imparatorluk yapma hırsıyla karanlığa kayarken, Kuai Liang onurlu Shirai Ryu mirasını kurmak üzere ağabeyine başkaldırır.",
      resim: "Images/Characters/ScorpionSubZero1.jpg"
      },
      {
        ad: "Mileena & Kitana",
        rol: "Outworld'ün İkiz Prensesleri",
        aciklama: "Mileena tahtın ilk varisidir ancak genetik bir kusur yerine ölümcül Tarkat virüsüne yakalanmıştır. Kitana ise kıskançlık yerine kardeşini canı pahasına korumaya çalışan fedakar bir kardeştir.",
      resim: "Images/Characters/MileenaKitana.jpg"
      },
      {
        ad: "Titan Shang Tsung",
        rol: "Alternatif Evrenin Zaman Efendisi",
        aciklama: "MK11 finalinde Liu Kang'in değil kendisinin kazandığı paralel bir zaman çizgisinden gelen, tüm evrenleri yutmak isteyen Nihai Titan'dır.",
      resim: "Images/Characters/ShangTsung1.jpg"
      }
    ],
    spoiler: `Liu Kang'in barışçıl evrenini içeriden bozan gizemli akıl hocasının (Damashi), MK11 Aftermath finalinde Kum Saati'ni ele geçiren ALTERNATİF BİR ZAMAN ÇİZGİSİNİN TİTAN SHANG TSUNG'I olduğu ortaya çıkar. Titan Shang Tsung, iki evreni birbiriyle savaştırıp Liu Kang'in gerçekliğini yok etmek istemektedir.

Zaman çizgilerinin kırılmasıyla birlikte çoklu evren (Multiverse) kapıları açılır. Her zaman çizgisinden yüzlerce farklı dövüşçü varyasyonu (Ninja Mime Johnny, Tarkatan Kitana, vb.) devasa bir Armageddon piramidinde karşı karşıya gelir.

Liu Kang, kendi evrenindeki dostlarıyla birlikte alternatif Titan Shang Tsung'ın ordusunu teker teker alt eder. Piramidin zirvesinde yapılan nihai kozmik düelloda Titan Shang Tsung mağlup edilerek varoluştan kalıcı olarak silinir; çoklu evren geçici olarak dengelenir.

Kapanış ve Kaosun Yeni Yüzü:
Liu Kang kendi evrenine döner ve dövüşçülerine barış içinde yaşamalarını öğütler. Ancak jenerik sonrası sahnede, piramidin kanlı kalıntıları arasında Titan Havik (kaos diyarının efendisi) belirir. Etraftaki cesetlere bakarak güler ve bu savaşın çok hızlı bittiğini söyler: "Bir dahaki sefere saf kaos hüküm sürecek!" diyerek evrenler arası yeni bir felaketin kapısını aralar.`
  },

  "Escape from Tarkov": {
    altBaslik: "Norvinsk Krizi, Sözleşmeli Askerler ve Acımasız Kaçış",
    bolumBasligi: "Tarkov Kenti: Dünya İle Bağlantısı Kesilen Özel Ekonomik Bölge",
    paragrafBasligi: "USEC, BEAR ve Harabeler Arasında Kalan Paralı Askerler",
    sadeMod: true,
    paragraflar: [
      "Escape from Tarkov; Rusya'nın kuzeybatısında yer alan ve uluslararası şirketlerin yasadışı faaliyetleri sonucu patlak veren 'Norvinsk Krizi'nin ardından askeri kordon altına alınarak dünyadan tamamen izole edilen Tarkov şehrinde geçer. Şehir; Birleşmiş Milletler barış güçleri, Rus ordusu ve iç güvenlik birimleri tarafından kilitlenmiş, kanunun ve devlet otoritesinin tamamen silindiği bir harabeye dönüşmüştür.",
      "Şehrin sokakları iki devasa özel askeri şirketin (PMC) örtülü savaşına sahne olmaktadır: TerraGroup şirketinin kirli sırlarını ve biyolojik deneylerini örtbas etmek için tutulan Batı menşeili USEC ile Rus hükümetinin gizli desteğiyle TerraGroup'un yolsuzluklarını açığa çıkarmak üzere görevlendirilen BEAR. Çatışmalar kontrolden çıkıp birliklerin komuta merkezleriyle irtibatı koptuğunda, her iki tarafın paralı askerleri de ideolojileri bir kenara bırakıp bu cehennemden tek parça halinde kaçabilmek için tek başlarına mücadele etmek zorunda kalır.",
      "Tarkov'un atmosferini benzersiz kılan unsur; açlık, susuzluk, kırık kemikler, silah tutuklukları ve detaylı balistik zırh hesaplamalarıyla örülü katıksız gerçekçiliğidir. Terk edilmiş kimya fabrikalarından (Customs) lüks sahil otellerine (Shoreline) kadar her bölge; geride kalan sivillerden oluşan yağmacı çeteler (Scavs) ve acımasız savaş ağaları (Kaban, Glukhar, Reshala) tarafından tutulmuştur. Bir baskına (Raid) girip değerli askeri teçhizatları toplamak ve hayatta kalarak tahliye noktasına (Extraction) ulaşmak, ölümün tek bir kurşun sesiyle geldiği bu coğrafyada adeta bir mucizedir."
    ]
  },

  "PUBG: BATTLEGROUNDS": {
    altBaslik: "Mavi Alan, İssız Adalar ve Son Kalanın Savaşı",
    bolumBasligi: "Erangel'den Dünyaya: Kanlı Bir Sosyal Deneyin Anatomisi",
    paragrafBasligi: "Terk Edilmiş Askeri Üsler ve Daralan Çember Protokolü",
    sadeMod: true,
    paragraflar: [
      "PUBG: BATTLEGROUNDS; Soğuk Savaş döneminden kalma terk edilmiş Sovyet adası Erangel'in ıssız kıyılarından başlayarak çöl fırtınalarıyla boğuşan Miramar'a, karlı Vikendi dağlarına ve tropik Sanhok ormanlarına uzanan devasa bir hayatta kalma simülasyonudur. Oyunun görünürdeki '100 kişinin bir adaya atlayıp tek bir kişi kalana kadar savaşması' kurgusunun ardında, gölgelerde faaliyet gösteren gizemli organizatörler tarafından yönetilen karanlık bir sosyal deney ve askeri test sahası yatar.",
      "Terk edilmiş radar üsleri, askeri sığınaklar, nükleer santraller ve boşaltılmış köyler; yarışmacıların zırh, kask, ilkyardım çantaları ve modifiye edilebilir ateşli silahlar topladığı ölümcül birer yağma alanıdır. Ancak haritadaki asıl tehdit yalnızca diğer hayatta kalanlar değildir. Zaman geçtikçe adanın dış hatlarından içeriye doğru daralan ölümcül manyetik Mavi Alan (Blue Zone), oyuncuları sürekli hareket etmeye ve kaçınılmaz sıcak çatışma noktalarına doğru sıkışmaya zorlar.",
      "Balistik mermi fiziği, araç kullanımı, hava ikmalleri (Airdrop) ve stratejik konum alma disiplini; şans faktörünü geri plana iterek oyunu saf bir soğukkanlılık ve refleks sınavına dönüştürür. Ufukta beliren kırmızı yardım sandığının dumanı ve son çemberin metrelerle ölçülen gerilimi, oyuncuyu tek bir hedefe kilitler: Çemberin içinde nefesini tutan son kişi olarak hayatta kalmak."
    ]
  },

  "Battlefield 1": {
    altBaslik: "Büyük Savaş, Çamur Siperleri ve İnsan Ruhunun Direnci",
    bolumBasligi: "1914–1918: Makineleşen Ölüm Çağının Şafağı",
    paragrafBasligi: "Çanakkale Tabyalarından Sina Çöllerine Dünyayı Yıkan Fırtına",
    sadeMod: true,
    paragraflar: [
      "Battlefield 1; insanlık tarihinin en kanlı ve yıkıcı kırılma noktalarından biri olan Birinci Dünya Savaşı'nı (Büyük Savaş), romantik kahramanlık masallarından arındırarak siperlerin çamuru, hardal gazının boğuculuğu ve sanayileşen ölüm makinelerinin dehşeti üzerinden aktarır. Süvari hücumlarının yerini tanklara, güvercin mesajlarının yerini telsizlere ve bireysel cesaretin yerini dakikada yüzlerce mermi kusan ağır makineli tüfeklere bıraktığı bu dönem, modern savaş çağının başlangıcıdır.",
      "Anlatı; küresel çatışmanın farklı cephelerindeki adsız kahramanların gözünden savaşın acımasız tablosunu çizer. Fransa'nın harabeye dönmüş çamurlu siperlerinde çelik bir canavar olan Mark V tankıyla ilerleyen İngiliz mürettebat; Alplerin karlı zirvelerinde demir zırhlar kuşanarak kardeşini arayan İtalyan Arditi askeri; Çanakkale'de Gelibolu yarımadasının dik yamaçlarında Seddülbahir tabyalarına hücum eden Anzak ulakları ve Sina'nın yakıcı çöllerinde Osmanlı demiryolu hatlarına gerilla baskınları düzenleyen bedevi savaşçılar.",
      "Oyunun temel felsefesi, savaşın kazananının olmadığını ve geride yalnızca yok olan bir neslin kaldığını fısıldayan derin bir melankoliye dayanır. Zehirli gaz sirenleri çalarken takılan gaz maskeleri, süngü hücumlarının çaresizliği ve devasa zeplinlerin alevler içinde siperlerin üzerine çöküşü; oyuncuyu sadece bir nişancı mücadelesine değil, insanlık tarihinin gördüğü en büyük trajedilerden birine doğrudan tanık olmaya davet eder."
    ]
  },

 "Call of Duty 4: Modern Warfare": {
    altBaslik: "Nükleer Tehdit, Aşırı Milliyetçiler ve Sessiz Operasyonlar",
    bolumBasligi: "2011 Küresel Kriz: Bering Boğazı'ndan Orta Doğu'ya",
    paragrafBasligi: "Fırtınalı Bir Kargo Gemisinden Nükleer Silolara",
    paragraflar: [
      "21. yüzyılın başlarında dünya, iki kritik coğrafyada patlak veren koordineli krizlerle nükleer bir uçurumun eşiğine sürüklenir. Rusya'da Sovyetler Birliği'ni yeniden canlandırmak isteyen aşırı milliyetçi (Ultranationalist) lider Imran Zakhaev kanlı bir iç savaş başlatırken; Orta Doğu'da ise onun finanse ettiği acımasız savaş ağası Khaled Al-Asad, kanlı bir askeri darbeyle Batı yanlısı Devlet Başkanı Yasir Al-Fulani'yi televizyonda canlı yayında infaz ederek yönetimi ele geçirir.",
      "Dünyanın dikkatini Orta Doğu'ya çekerek Rusya'daki operasyonlarını gizlemeyi amaçlayan bu ortak plana karşı iki ayrı güç sahaya iner: Al-Asad'ın peşine düşen ABD Deniz Piyadeleri (USMC - Çavuş Paul Jackson) ve nükleer cihazların izini süren İngiliz 22. SAS Alayı (Kaptan John Price ve çiçeği burnunda Çavuş John 'Soap' MacTavish). Fırtınalı Bering Boğazı'nda bir kargo gemisine yapılan gece baskınıyla başlayan serüven, modern savaşın en karanlık koridorlarına uzanır.",
      "Çernobil'in terk edilmiş Pripyat harabelerindeki efsanevi gizlilik suikastından Orta Doğu'nun tozlu sokaklarına, Azerbaycan'ın güvenli evlerinden Altay Dağları'ndaki nükleer füze silolarına kadar uzanan bu operasyonlar bütünü; modern savaşın romantik kahramanlıklarla değil, feda edilen canlar ve gölgelerde yürütülen kirli kararlarla kazanıldığını kanıtlar."
    ],
    karakterler: [
      {
        ad: "Kaptan John Price",
        rol: "22. SAS Alayı Bravo Team Lideri",
        aciklama: "Kovboy şapkası, ikonik purosu ve soğukkanlılığıyla modern savaş taktiklerinin yaşayan efsanesidir. 1996 yılında Pripyat'ta Zakhaev'e suikast girişiminde bulunmuş kıdemli bir kurttur; ekibini korumak için askeri kuralları esnetmekten asla çekinmez.",
      resim: "Images/Characters/MWPrice.jpg"
      },
      {
        ad: "John 'Soap' MacTavish",
        rol: "SAS Alayı'nın Yeni ve Yetenekli Keskin Nişancısı",
        aciklama: "Credenhill eğitim kampındaki zorlu elemeleri geçip Kaptan Price'ın ekibine katılan İskoç kökenli genç bir askerdir. Saha operasyonlarındaki dayanıklılığı ve soğukkanlılığı onu zamanla efsanevi bir komutana dönüştürecektir.",
      resim: "Images/Characters/MWSoap.jpg"
      },
      {
        ad: "Gaz",
        rol: "SAS Kıdemli Taktik Operatörü ve Price'ın Sağ Kolu",
        aciklama: "Teknolojik cihazlar, kapı kırma operasyonları ve keskin mizahıyla Bravo Team'in omurgasıdır. Kaptan Price ile uzun yıllara dayanan sarsılmaz bir silah arkadaşlığı vardır.",
      resim: "Images/Characters/MWGaz.jpg"
      },
      {
        ad: "Çavuş Paul Jackson",
        rol: "USMC 1. Keşif Taburu Askeri",
        aciklama: "Orta Doğu'da Al-Asad'ı yakalamak için başkente yapılan büyük kara ve hava harekatına katılan cesur bir Amerikan deniz piyadesidir.",
      resim: "Images/Characters/MWJackson.jpg"
      },
      {
        ad: "Imran Zakhaev",
        rol: "Aşırı Milliyetçilerin Acımasız Lideri",
        aciklama: "Pripyat'ta bir kolunu Kaptan Price'ın kurşunuyla kaybetmiş, Batı'dan ve modern Rus yönetiminden nefret eden radikal bir liderdir. Rusya'yı yeniden süper güç yapmak için nükleer kıyameti göze alır.",
      resim: "Images/Characters/Zakhaev.jpg"
      },
      {
        ad: "Khaled Al-Asad",
        rol: "Orta Doğu Darbecisi ve Zakhaev'in Maşası",
        aciklama: "Halkını anti-Batı propagandasıyla zehirleyen, acımasız ve megaloman bir diktatördür; Zakhaev'in asıl planlarını gizlemek için yem olarak kullanılır.",
      resim: "Images/Characters/AlAsad.jpg"
      },
      {
        ad: "Nikolai",
        rol: "Rus Muhbiri ve Güvenilir Helikopter Pilotu",
        aciklama: "Aşırı milliyetçilerin içine sızarak Batı'ya istihbarat sağlayan, esir düştüğünde Price ve Soap tarafından kurtarılan sadık bir pilottur.",
      resim: "Images/Characters/Nikolai.jpg"
      }
    ],
    spoiler: `ABD Deniz Piyadeleri, Al-Asad'ın başkentteki sarayını kuşatır; ancak sarayda nükleer bir savaş başlığı olduğu anlaşılır. Tahliye helikopteri düşen bir kadın pilotu kurtarmaya çalışan Çavuş Paul Jackson ve ekibi, nükleer bombanın patlamasıyla birlikte şehrin ortasında nükleer cehennemin kurbanı olur; Jackson sürünerek radyasyon dumanları arasında can verir.

SAS ekibi Al-Asad'ı Azerbaycan'daki bir köyde kıstırır. Price Al-Asad'ı sorgularken çalan telefondan konuşan kişinin Imran Zakhaev olduğunu anlar ve Al-Asad'ı infaz eder.

Zakhaev, oğlunun SAS ve Rus Sadıklar (Loyalists) tarafından köşeye sıkıştırılıp intihar etmesi üzerine intikam almak için Altay Dağları'ndaki nükleer siloları ele geçirir ve ABD'nin Doğu Yakası'na (Boston, New York, Washington) iki kıtalararası nükleer füze fırlatır. Price ve Soap silolara sızarak füzeleri havada imha etmeyi başarırlar.

Köprüdeki Final Hesaplaşması:
Kaçış sırasında aşırı milliyetçiler köprüyü havaya uçurur ve ekibi sıkıştırır. Bir Mi-24 helikopteri köprüdekileri bombalar. Gaz ve Griggs, Zakhaev ve korumaları tarafından gözlerimizin önünde kafalarından vurularak infaz edilir. Ağır yaralı halde yerde yatan Price, son gücüyle M1911 tabancasını yerdeki Soap'a doğru kaydırır. Soap tabancayı yakalar, tek eliyle doğrultur ve Zakhaev ile iki korumasını kurşun yağmuruna tutarak öldürür. Rus yardım helikopteri gelir; Soap sedyeye alınırken Price'a kalp masajı yapılmaktadır.`
  },

  "Call of Duty: Modern Warfare 2": {
    altBaslik: "Alevler İçindeki Başkent, İhanet ve Görev Gücü 141",
    bolumBasligi: "2016: Dünya Savaşı'nın Eşiğinde Bir Gezegen",
    paragrafBasligi: "Havalimanı Katliamından Beyaz Saray Siperlerine",
    paragraflar: [
      "Zakhaev'in ölümünün ardından Rusya'da aşırı milliyetçiler yönetimi ele geçirmiş ve onu ulusal bir kahraman ilan etmiştir. Ancak Zakhaev'in eski teğmeni Vladimir Makarov, çok daha acımasız, sınır tanımaz ve küresel terörü körükleyen bir yöntem benimser. Makarov'u durdurmak için dünyanın en seçkin askerlerinden oluşan çok uluslu 'Task Force 141' (Yüzbaşı Soap MacTavish, Simon 'Ghost' Riley, Gary 'Roach' Sanderson) kurulur ve General Shepherd'ın komutasına verilir.",
      "CIA ajanı Joseph Allen'ın Makarov'un hücresine sızdırılması, Moskova Zakhaev Havalimanı'nda tarihin en kanlı sivil katliamlarından birine (No Russian) yol açar. Makarov, operasyon sonunda Allen'ı vurup cesedini havalimanında bırakarak katliamı Amerikan ordusunun üzerine yıkar. Öfkeye boğulan Rusya, tespit edilemeyen bir uydu modülü sayesinde radar savunmasını aşarak Amerika Birleşik Devletleri anakarasına devasa bir sürpriz işgal başlatır.",
      "Washington D.C.'nin alevler içindeki sokaklarından Rio de Janeiro'nun dar favelalarına, Sibirya'daki Gulag cezaevinden Afganistan'ın tozlu kanyonlarına uzanan bu küresel yangında Task Force 141; bir yandan Makarov'un izini sürerken diğer yandan kendi komuta kademelerindeki karanlık hırslarla yüzleşmek zorunda kalır."
    ],
    karakterler: [
      {
        ad: "Yüzbaşı John 'Soap' MacTavish",
        rol: "Task Force 141 Saha Komutanı",
        aciklama: "Artık tecrübeli bir yüzbaşı ve birlik lideridir. Mohikan saç stili ve soğukkanlı emirleriyle Roach ve Ghost'a liderlik eder; tek gayesi eski komutanı Price'ı kurtarmak ve Makarov'u durdurmaktır.",
      resim: "Images/Characters/MWSoap.jpg"
      },
      {
        ad: "Simon 'Ghost' Riley",
        rol: "Kafatası Maskeli Esrarengiz Taktik Uzmanı",
        aciklama: "Geçmişindeki ağır travmalar yüzünden yüzünü asla göstermeyen, kafatası desenli yün maskesi ve güneş gözlükleriyle tanınan ikonik bir teğmendir; Task Force 141'in en sadık ve ölümcül savaşçısıdır.",
      resim: "Images/Characters/Ghost.jpg"
      },
      {
        ad: "Gary 'Roach' Sanderson",
        rol: "Task Force 141 Çavuşu (Oyuncu)",
        aciklama: "Karlı Tanrı Dağları üslerinden favelalara kadar en tehlikeli keşif operasyonlarını yürüten, birliğin en güvenilir saha operatörüdür.",
      resim: "Images/Characters/Roach.jpg"
      },
      {
        ad: "Kaptan John Price (Mahkum 627)",
        rol: "Gulag'dan Dönen Efsane",
        aciklama: "İlk oyunun ardından bir operasyonda esir düşüp Sibirya'daki kalede (Gulag) yıllarca tutsak kalan efsane liderdir; Soap ve ekibi tarafından kurtarılarak yeniden birliğin başına geçer.",
      resim: "Images/Characters/MW2Price.jpg"
      },
      {
        ad: "Korgeneral Shepherd",
        rol: "Task Force 141 Komutanı ve Gizli Hırsların Adamı",
        aciklama: "İlk oyundaki nükleer patlamada emrindeki 30.000 Amerikan askerini kaybetmiş, dünyanın bu kayba kayıtsız kalmasına öfkelenmiş bir generaldir. Amerika'yı yeniden dünyanın tek süper gücü yapmak ve adını tarihe yazdırmak için gözünü kırpmadan savaşı körükler.",
      resim: "Images/Characters/Shepherd.jpg"
      },
      {
        ad: "Vladimir Makarov",
        rol: "Acımasız Terör Mimarı",
        aciklama: "Hiçbir ahlaki sınırı olmayan, modern çağın en tehlikeli teröristidir. Dünya savaşını başlatmak için binlerce masum sivili katletmekten çekinmez.",
      resim: "Images/Characters/Makarov.jpg"
      },
      {
        ad: "Er James Ramirez",
        rol: "75. Ranger Alayı Askeri",
        aciklama: "Washington D.C. sokaklarında, Beyaz Saray ve parlamento binası çevresinde Rus işgaline karşı cansiperane direnen Amerikan askeridir.",
      resim: "Images/Characters/Ramirez.jpg"
      }
    ],
    spoiler: `Task Force 141, Sibirya'daki Gulag cezaevini basarak 'Mahkum 627' kod adlı esiri kurtarır; bu kişi Kaptan Price'tır. Price, Washington D.C.'yi kurtarmak için radikal bir karar alır: Rus nükleer denizaltısına sızarak atmosferde patlayacak bir füze ateşler. Patlayan nükleer EMP dalgası başkent üzerindeki tüm helikopterleri, tankları ve elektrik hatlarını felç eder; Ranger'lar yeşil işaret fişekleriyle Beyaz Saray'ın tepesine çıkarak şehrin ABD kontrolünde olduğunu kanıtlar ve bombardımanı son saniyede durdururlar.

Tarihin En Büyük İhaneti (Loose Ends):
Ghost ve Roach, Makarov'un Gürcistan sınırındaki güvenli evine baskın yaparlar. Tüm verileri bir DSM cihazına kopyaladıktan sonra ağır yaralanan Roach'u Ghost tahliye noktasına taşır. Helikopterle gelen Korgeneral Shepherd verileri alır ve sorar: "DSM elinizde mi?" Ghost "Evet komutanım!" dediği anda Shepherd .44 Magnum tabancasını çeker; önce Roach'u göğsünden vurur, ardından dehşetle silahına sarılan Ghost'u kalbinden vurarak öldürür. İki askerin bedenini bir çukura atan Shepherd'ın askerleri üzerlerine benzin döker ve Shepherd purosunu fırlatarak onları yakar. Telsizden Price'ın çaresiz uyarısı yankılanır: "Shepherd'a güvenmeyin! Tekrar ediyorum, Shepherd'a güvenmeyin!"

Site Hotel Bravo ve İntikam:
Shepherd, kendi özel ordusu Shadow Company ile geride tanık bırakmamak istemektedir. Kanun kaçağı durumuna düşen Price ve Soap, Afganistan'daki kanyonlarda Shepherd'ın üssüne intihar baskını yaparlar. Zodyak botlarla nehir boyunca süren kovalamacanın ardından şelaleden düşerler.

Yaralı halde kalkan Soap, Shepherd'a bıçakla saldırır ancak Shepherd bıçağı kapıp Soap'un göğsüne saplar. Price yetişir ve Shepherd ile yumruk yumruğa ölümcül bir kavgaya tutuşur. Shepherd Price'ı alt etmek üzereyken, yerdeki Soap göğsüne saplı duran bıçağı kendi etinden kanlar içinde söküp çıkarır; tüm gücüyle nişan alarak fırlatır. Bıçak tam Shepherd'ın sol gözüne saplanır ve general anında ölür. Nikolai helikopterle gelir; Soap ve Price bilinmeyen bir geleceğe doğru tahliye edilir.`
  },

  "Call of Duty: Modern Warfare 3": {
    altBaslik: "Üçüncü Dünya Savaşı, Kimyasal Dehşet ve Son Hesaplaşma",
    bolumBasligi: "2016–2017: Yıkılan Avrupa Metropolleri",
    paragrafBasligi: "Manhattan Kıyılarından Dubai Kulelerinin Zirvesine",
    paragraflar: [
      "General Shepherd'ın ölümünün ardından dünyanın en çok aranan suçluları ilan edilen Kaptan Price ve ağır yaralı Soap MacTavish; Rus sadık müttefikleri Nikolai ve Makarov'a karşı kişisel bir kan davası olan eski Spetsnaz askeri Yuri ile birlikte Hindistan'daki güvenli bir evde saklanmaktadır. Ancak dinlenmeye vakit yoktur; Makarov'un gölge ordusu evi basar ve küresel savaş kontrol edilemez bir boyuta tırmanır.",
      "Makarov, Avrupa'nın kalbine kimyasal gaz saldırıları (yeşil kargo kamyonetleri) düzenleyerek Londra, Paris ve Berlin'i gaza boğar; ardından Rus kara ordusu tüm Avrupa'yı işgal eder. New York borsasından Paris'in Eyfel Kulesi harabelerine, Londra'nın metro tünellerinden Prag'ın yağmurlu meydanlarına kadar tüm dünya Üçüncü Dünya Savaşı'nın yıkımı altındadır.",
      "Delta Force (Sandman, Frost, Grinch, Truck) ile kanun kaçağı Task Force 141'in ortak operasyonlarıyla şekillenen bu nihai hesaplaşma; Rusya Devlet Başkanı Vorshevsky'nin barış çabalarını baltalamak isteyen Makarov'u durdurmak ve modern dünyanın gördüğü en kanlı terör saltanatını sonsuza dek tarihe gömmek için verilecek son fedakarlıklar zinciridir."
    ],
    karakterler: [
      {
        ad: "Yüzbaşı John Price",
        rol: "Yorulmak Bilmeyen İntikamcı Lider",
        aciklama: "Tüm dünyada aranan bir kanun kaçağı olmasına rağmen savaşı bitirmek ve dostlarının intikamını almak için durdurulamaz bir doğa gücüne dönüşmüş efsane komutandır.",
      resim: "Images/Characters/MW3Price.jpg"
      },
      {
        ad: "Yüzbaşı John 'Soap' MacTavish",
        rol: "Task Force 141'in Kalbi ve Kardeşi",
        aciklama: "Shepherd'ın bıçak yarasını atlattıktan sonra Price'ın yanında savaşmaya devam eden tecrübeli komutandır; Price ile aralarındaki bağ askeri hiyerarşinin çok ötesinde gerçek bir kardeşliktir.",
      resim: "Images/Characters/MW3Soap.jpg"
      },
      {
        ad: "Yuri",
        rol: "Eski Spetsnaz ve Makarov'un Eski Yoldaşı",
        aciklama: "Nikolai'ın birliğe kattığı, Makarov'dan 'Price'tan bile daha fazla nefret eden' karanlık geçmişe sahip yetenekli bir Rus askeridir. Pripyat ve havalimanı katliamlarındaki gizemi zihninde taşır.",
      resim: "Images/Characters/MW3Yuri.jpg"
      },
      {
        ad: "Çavuş Derek 'Frost' Westbrook & Sandman",
        rol: "Delta Force 'Metal 0-1' Timi",
        aciklama: "Sandman liderliğindeki Delta timi, New York limanından Paris yeraltı mezarlarına kadar Task Force 141 ile koordineli operasyonlar yürüten Amerikan özel kuvvetleridir.",
      resim: "Images/Characters/DeltaForce.jpg"
      },
      {
        ad: "Vladimir Makarov",
        rol: "Üçüncü Dünya Savaşı'nın Baş Mimarı",
        aciklama: "Avrupa'yı kimyasal silahlarla yakan, nükleer fırlatma kodlarını ele geçirmek için Rus başkanını ve kızını kaçıran acımasız savaş suçlusudur.",
      resim: "Images/Characters/Makarov3.jpg"
      }
    ],
    spoiler: `Prag ve Soap'ın Trajik Vedası:
Price, Soap ve Yuri, Prag'da yerel direnişle (Kamarov) birleşerek Makarov'a kilise kulesinden suikast planlarlar. Ancak Makarov tuzağı önceden sezmiştir. Telsizden şu sözler yankılanır: "Yuri dostum... Buraya hiç gelmemeliydin."

Makarov'un patlattığı bomba kilise kulesini havaya uçurur. Soap, Yuri'yi kuleden aşağı iterek hayatını kurtarır ancak kendisi metrelerce yüksekten enkazla birlikte düşerek eski yarasından ağır şekilde parçalanır. Direniş karargahındaki bir masaya yatırılan Soap, son nefesinde kanlar içinde Price'a fısıldar: "Price... Makarov... Yuri'yi tanıyor..." ve gözlerini yumar. Price gözyaşları içinde dostunun göğsüne 1911 tabancasını bırakır ve Yuri'yi merdivenlerden yuvarlayarak kafasına silah dayar. Yuri geçmişini itiraf eder: 1996 Pripyat'ta Zakhaev'in yanında olduğunu, Orta Doğu nükleer patlamasında yer aldığını ancak Havalimanı katliamında sivillerin öldürülmesini engellemek istediği için bizzat Makarov tarafından vurulup ölüme terk edildiğini anlatır. Price onun samimiyetine inanır.

Sibirya Elmas Madeni:
Price, Yuri ve Delta Force timi (Sandman, Grinch, Truck), kaçırılan Rus Devlet Başkanı ve kızını kurtarmak için Sibirya'daki madene baskın yaparlar. Başkan kurtarılır ve dünya barışı sağlanır; ancak maden çökerken Sandman ve ekibi helikopterin kalkabilmesi için arkada kalarak kendilerini feda ederler.

Dubai'de Son Hesaplaşma (Dust to Dust):
Ocak 2017'de Price ve Yuri, ağır Juggernaut zırhları kuşanarak Makarov'un saklandığı lüks Dubai Burj Al-Arab benzeri oteli tek başlarına basarlar. Helikopter pistine kadar katları yıkarak çıkarlar. Makarov kaçmak üzereyken helikoptere atlayan Price pilotları etkisiz hale getirir ve helikopter otelin cam çatısına çakılır.

Enkazdan çıkan Makarov silahını Price'a doğrultur; o anda yaralı Yuri belirip Makarov'u omzundan vurur ancak Makarov Yuri'yi göğsünden ve başından vurarak öldürür. Bu saniyelik dikkat dağınıklığını kullanan Price, Makarov'un üzerine atılır. Çelik bir kabloyu Makarov'un boynuna dolar, cam tavanı yumruklayarak kırar ve ikisi birlikte aşağı düşerler.

Kablo Makarov'un boynunu kırar ve Makarov otelin lobi tavanında asılı kalarak can verir. Yere düşen Kaptan Price, cam kırıkları arasında sırtını kolona yaslar. Ceketinin cebinden purosunu ve çakmağını çıkarır; titreyen elleriyle purosunu yakar ve dumanı tavanda asılı duran Makarov'un cesedine doğru üflerken arkada çalan hüzünlü piyano ezgisiyle efsanevi üçleme sona erer.`
  },

  "Crysis": {
    altBaslik: "Lingshan Adaları, Nanosuit Teknolojisi ve Kadim Uyanış",
    bolumBasligi: "2020 Filipin Denizi: Tropik Cennetin Altındaki Buzul Kabus",
    paragrafBasligi: "Kuzey Kore İşgalinden Dünya Dışı Bir Tehdide",
    paragraflar: [
      "2020 yılının Ağustos ayında, Doğu Filipin Denizi'nde yer alan Lingshan Adaları'nda araştırma yapan Amerikalı bir arkeoloji heyeti, yerin yüzlerce metre altında insanlık tarihine uymayan gizemli bir kadim yapı keşfeder. Bu keşfin hemen ardından General Ri-Chan Kyong komutasındaki Kuzey Kore ordusu (KPA) adayı hızla işgal ederek sivil dünyayla tüm iletişimi keser ve kazı alanını askeri kordon altına alır.",
      "Rehin alınan bilim insanlarını kurtarmak ve bölgedeki askeri hareketliliği bastırmak amacıyla ABD ordusu, en gelişmiş gizli silahını sahaya sürer: Milyarlarca dolarlık bütçeyle geliştirilen, yapay kas lifleri ve sıvı nano-zırh teknolojisiyle donatılmış 'Raptor Ekibi' (Nomad, Psycho, Prophet, Jester ve Aztec). Tropik geceye yapılan yüksek irtifa paraşüt atlayışıyla başlayan operasyon, adanın derinliklerinde açıklanamayan doğaüstü olaylarla karşılaşılmasıyla rotasından sapar.",
      "Görünmezlik, maksimum zırh, insanüstü hız ve güç modlarıyla donatılmış Nanosuit zırhları; Kuzey Kore'nin sayıca üstün kuvvetlerine karşı başlangıçta mutlak bir taktik avantaj sağlasa da dağın kalbindeki kadim uzaylı yapısının çatlamasıyla dengeler altüst olur. Milyonlarca yıldır uykuda olan biyomekanik uzaylı ırkı 'Ceph'in uyanışı, tropik adayı dakikalar içinde eksi yüz derecelik bir buz çölüne çevirirken insanlığın kendi içindeki savaşını önemsiz bir detay haline getirir."
    ],
    karakterler: [
      {
        ad: "Jake 'Nomad' Dunn",
        rol: "Raptor Ekibi Kıdemli Saha Operatörü (Oyuncu)",
        aciklama: "Emirleri sorgulamadan uygulayan, soğukkanlılığı ve Nanosuit modlarını kusursuz kullanma refleksleriyle öne çıkan teğmen rütbeli başkahramandır; adanın derinliklerindeki sıfır yerçekimli uzaylı gemisine tek başına sızarak insanlığı temsil eder.",
      resim: "Images/Characters/Nomad.jpg"
      },
      {
        ad: "Laurence 'Prophet' Barnes",
        rol: "Raptor Ekibi Komutanı ve Lider",
        aciklama: "Körfez Savaşı gazisi olan binbaşı rütbeli tecrübeli komutandır. Adaya adım attığı andan itibaren görevin arkasında saklanan derin sırları sezer; Ceph tehdidini yok etmeyi kişisel bir saplantı haline getirecektir.",
      resim: "Images/Characters/Prophet1.jpg"
      },
      {
        ad: "Michael 'Psycho' Sykes",
        rol: "Eski SAS Askeri ve Raptor Ekibi Tetikçisi",
        aciklama: "İngiliz ordusunun en sert birliklerinden gelen, patlayıcı uzmanı, kural tanımaz ve patavatsız bir dövüşçüdür. Sert kabuğunun ardında yoldaşlarına sarsılmaz bir sadakatle bağlıdır.",
      resim: "Images/Characters/Psycho.jpg"
      },
      {
        ad: "General Ri-Chan Kyong",
        rol: "Kuzey Kore Özel Kuvvetler Komutanı",
        aciklama: "Lingshan kazısını yöneten, antik tapınaktaki uzaylı teknolojisini ele geçirerek ülkesine sınırsız enerji ve küresel üstünlük sağlamak isteyen hırslı bir diktatördür.",
      resim: "Images/Characters/Kyong.jpg"
      },
      {
        ad: "Dr. Helena Rosenthal",
        rol: "Antik Yapıyı Keşfeden Baş Arkeolog",
        aciklama: "Adadaki yapının iki milyon yıllık olduğunu ve insan yapımı olmadığını keşfeden bilim insanıdır; Nanosuit teknolojisinin uzaylı frekanslarına uyarlanmasında kilit rol oynar.",
      resim: "Images/Characters/Helena.jpg"
      }
    ],
    spoiler: `Nomad, General Kyong'un kazı alanını basar ve generalle yüzleşir; ancak Kyong yapıyı zorla açmaya çalışırken devasa bir enerji dalgasıyla ölür. Dağ çöker ve iki milyon yıldır uykuda olan devasa bir Ceph uzay gemisi ortaya çıkar.

Nomad, geminin sıfır yerçekimli buzlu tünellerine sızarak biyomekanik yaratıkların uyanışına tanık olur ve dışarı çıkmayı başarır. Ancak uzaylı gemisinin yaydığı devasa şok dalgası, Lingshan adasını ve çevresindeki okyanusu dondurucu bir buzul çağına (Flash-Freeze) gömer. Nomad, donmuş vadileri aşarak Helena Rosenthal ve Prophet ile bir araya gelir.

Uçak Gemisi Hesaplaşması (USS Constitution):
ABD Donanması, amiralin emriyle uzaylı yapısına taktiksel bir nükleer bomba fırlatır. Ancak nükleer patlama Ceph yapısını yok etmek yerine onu devasa bir enerjiyle besler ve küresel bir enerji kalkanı oluşturur.

Ceph orduları ve devasa mekanik 'Warrior' ile gökdelen boyutundaki 'Ceph Savaş Gemisi' (Alien Warship), USS Constitution uçak gemisine doğrudan saldırır. Nomad, Helena'nın geliştirdiği TAC Tabancası (Nükleer Enerji Topu) ile uzaylı savaş gemisini okyanusun ortasında havaya uçurur. Batan uçak gemisinden VTOL ile tahliye edilen ekip telsizden bir sinyal alır: Prophet, Ceph'in küresel istilasını durdurmak için tek başına buzul kalkanının içine, adaya geri dönmüştür. Nomad ve Psycho da adaya geri dönmek üzere rotayı çevirir.`
  },

"Crysis Warhead": {
    altBaslik: "Adanın Diğer Yüzü, Gizli Kargo ve Psycho'nun Öfkesi",
    bolumBasligi: "Lingshan Kuzey Sahili: Buz Tutan Siperler ve Tren Takibi",
    paragrafBasligi: "Bir Konteynerin Peşinde Sınır Tanımayan Bir SAS Askeri",
    paragraflar: [
      "Crysis Warhead, orijinal oyunun olaylarıyla eşzamanlı olarak gelişen ancak adanın bambaşka bir cephesini konu alan paralel bir hayatta kalma operasyonudur. Nomad adanın merkezindeki dağa doğru ilerlerken; Raptor Ekibi'nin en hırçın üyesi Çavuş Michael 'Psycho' Sykes, adanın kuzey sahilinde ve sanayi limanında Kuzey Kore kuvvetlerinin peşine düşmek üzere ayrılır.",
      "Kuzey Kore ordusunun en acımasız komutanlarından Albay Lee, kazı alanından çıkarılan ve içinde canlı veya aktif bir Ceph prototipi barındıran çok gizli bir nükleer araştırma konteynerini adadan kaçırmaya çalışmaktadır. Psycho, ABD Donanması komutanlığından gelen 'ne pahasına olursa olsun o kargoyu durdur' emriyle tropik vadilerden donmuş tren hatlarına, maden ocaklarından mayın tarlalarına kadar amansız bir kovalamacaya girişir.",
      "Warhead; orijinal oyuna kıyasla çok daha sert, patlayıcı dozu yüksek ve doğrudan sokak çatışması dinamikleri sunar. Psycho'nun Nanosuit zırhını sınırlarına kadar zorladığı bu kişisel savaş, askeri bir görevin ötesine geçerek insanüstü bir intikam ve onur mücadelesine evrilir."
    ],
    karakterler: [
      {
        ad: "Michael 'Psycho' Sykes",
        rol: "Raptor Ekibi Operatörü ve Başkahraman",
        aciklama: "Kural tanımaz, küfürbaz ama silah arkadaşları için gözünü kırpmadan ateşe atlayan eski bir SAS komandosudur; Lingshan cehenneminde kargoyu ele geçirmek için tek kişilik bir ordu gibi savaşır.",
      resim: "Images/Characters/Psycho.jpg"
      },
      {
        ad: "Albay Lee",
        rol: "Kuzey Kore Özel Görev Komutanı",
        aciklama: "Ceph kargosunu denizaltıyla ülkelerine kaçırmakla görevli, zırhlı ve son derece kibirli bir subaydır; Psycho ile arasında ölümcül bir kedi-fare oyunu başlar.",
      resim: "Images/Characters/Lee.jpg"
      },
      {
        ad: "Sean O'Neill",
        rol: "Psycho'nun Eski Silah Arkadaşı ve VTOL Pilotu",
        aciklama: "Nanosuit testlerini geçemediği için ekibe katılamamış ancak hava desteğinde Psycho'nun gözü kulağı olan sadık bir pilottur.",
      resim: "Images/Characters/Oneill.jpg"
      }
    ],
    spoiler: `Psycho, kargo trenini karlı vadiler boyunca kovalar ancak vagon bir köprü üzerinde havaya uçar ve Psycho donmuş göle düşer. Albay Lee ve adamları Psycho'yu bayıltarak esir alır; Nanosuit'ini devre dışı bırakıp ona işkence ederler. Ancak aniden saldıran Ceph ordusu kampı birbirine katar ve bu kargaşada Psycho kurtulmayı başarır.

Liman ve Havaalanı Finali:
Psycho, Lee'nin kargoyu bir kargo uçağına yüklemek üzere olduğu askeri hava üssüne ulaşır. O esnada devasa bir Ceph yürütücüsü (Ceph Exosuit) piste saldırır. O'Neill'ın hava desteğiyle yürütücüyü yerle bir eden Psycho, Albay Lee ile uçağın rampasında göğüs göğüse dövüşe tutuşur.

Psycho, Albay Lee'yi darp ederek onu bir Ceph yaratığının kollarına fırlatır; Lee yaratık tarafından parçalanır. Psycho gizemli konteyneri ele geçirir, O'Neill'ın VTOL'una yükler ve Lingshan'dan uzaklaşırken arkasında bıraktığı donmuş cehenneme son bir kez bakar.`
  },

 "Crysis 2": {
    altBaslik: "Büyük Elma Harabeleri, Simbiyoz ve İnsanlığın Sonu",
    bolumBasligi: "2023 New York: 'Manhattan Virüsü' ve Yıkılan Gökdelenler",
    paragrafBasligi: "Ölü Bir Askerin Bedeninde Yaşayan Bir Zırh",
    paragraflar: [
      "Lingshan olaylarının üzerinden üç yıl geçmiştir. Dünya dışı Ceph ırkı yalnızca pasifikte değil; yerkürenin her yerine yayılmış kadim kolonileriyle küresel bir istila başlatmıştır. İstilanın ana merkez üssü ise New York metropolüdür. Şehir hem gökten inen biyomekanik uzaylı ordularının saldırısıyla yerle bir edilmekte hem de insan dokusunu eriten ölümcül 'Manhattan Virüsü' salgınıyla kırılmaktadır.",
      "Karantinaya alınan şehre sivilleri tahliye etmek amacıyla gönderilen bir ABD Deniz Piyadesi birliği, denizaltıları vurulunca Hudson Nehri'nin sularına gömülür. Ağır yaralanan ve ciğerleri parçalanan er 'Alcatraz', kıyıya sürüklendiğinde onu efsanevi Raptor lideri Binbaşı Laurence 'Prophet' Barnes kurtarır. Ancak Prophet virüsten enfekte olmuştur; Alcatraz'ın hayatını kurtarabilmek ve başladığı görevi bitirebilmek için Nanosuit 2.0 zırhını Alcatraz'ın can çekişen bedenine giydirir ve kendisini kafasından vurarak intihar eder.",
      "Gözlerini zırhın içinde açan Alcatraz; konuşamaz, zırh olmadan yaşayamaz ve zırhın içinde yavaş yavaş Prophet'ın anılarının canlandığını hisseder. Bir yandan şehri kan gölüne çeviren Ceph avcılarıyla, diğer yandan zırhı geri almak isteyen özel askeri şirket C.E.L.L. (Crynet) ile savaşırken; Nanosuit'in sadece bir zırh değil, insanlık ile uzaylı DNA'sını birleştiren biyolojik bir silah olduğunu keşfeder."
    ],
    karakterler: [
      {
        ad: "Alcatraz",
        rol: "Ağır Yaralı Deniz Piyadesi ve Nanosuit 2.0 Taşıyıcısı",
        aciklama: "Fiziksel bedeni ölümün eşiğinde olan, konuşma yetisini kaybetmiş sessiz bir askerdir; zırhın yaşam destek ünitesi sayesinde ayakta dururken New York'un kaderini omuzlar.",
      resim: "Images/Characters/Alcatraz.jpg"
      },
      {
        ad: "Laurence 'Prophet' Barnes",
        rol: "Zırhın İçinde Yaşayan Bilinç ve Efsanevi Komutan",
        aciklama: "Kendi bedenini feda eden ancak bilinci Nanosuit'in derin bellek katmanlarına (Deep Storage) kopyalanan liderdir; Alcatraz'a yol gösteren iç sestir.",
      resim: "Images/Characters/Prophet2.jpg"
      },
      {
        ad: "Nathan Gould",
        rol: "Crynet'ten Ayrılan Eski Baş Bilim İnsanı",
        aciklama: "Nanosuit'in mimarlarındandır; Alcatraz'a zırhın fonksiyonlarını ve virüsü tersine çevirme potansiyelini anlatan müttefiktir.",
      resim: "Images/Characters/Gould.jpg"
      },
      {
        ad: "Jacob Hargreave",
        rol: "Crynet Sistemleri Kurucusu ve Asırlık Deha",
        aciklama: "Birinci Dünya Savaşı yıllarında Tunguska'da Ceph kalıntılarını keşfedip Nanosuit teknolojisini üreten, bir yaşam destek tüpünün içinde zihinsel olarak yaşayan dahi oligarktır.",
      resim: "Images/Characters/Hargreave.jpg"
      },
      {
        ad: "Albay Dominic Lockhart",
        rol: "C.E.L.L. Güvenlik Güçleri Komutanı",
        aciklama: "Prophet'ı ve zırhı ele geçirmek için sokakları kana bulayan, Alcatraz'ı bir virüs taşıyıcısı sanarak yok etmeye çalışan acımasız askeri liderdir.",
      resim: "Images/Characters/Lockhart.jpg"
      },
      {
        ad: "Tara Strickland",
        rol: "İlk Oyundaki Binbaşı Strickland'ın Kızı ve Hükümet Temsilcisi",
        aciklama: "Hargreave-Rasch şirketinde danışman gibi görünen ancak aslında sivil yönetimi korumaya çalışan bir ajan ve Alcatraz'ın destekçisidir.",
      resim: "Images/Characters/Tara.jpg"
      }
    ],
    spoiler: `Alcatraz, New York'un altındaki devasa Ceph biyosferlerine girer. Nanosuit 2.0, uzaylıların biyolojik dokularını tarayarak onların virüs kodlarını analiz eder ve kendi yapay hücrelerini bir panzehire dönüştürmeye başlar.

Jacob Hargreave, Alcatraz'ı adadaki sığınağına çağırır ve zırhı Alcatraz'ın etinden cerrahi olarak ayırmaya çalışır; çünkü zırhı sadece kendisinin hak ettiğine inanmaktadır. Ancak Ceph sığınağı basar. Ağır yaralanan Hargreave, ölmeden önce son bir Nanosuit yükseltmesini Alcatraz'a enjekte eder ve tüm New York'u kurtaracak sırrı verir.

Central Park'ın Havaya Yükselişi ve Final:
Ceph'in ana kovanı (Litho-Ship) New York'un altından fırlar ve koca Central Park'ı bir ada gibi gökyüzüne kaldırır. Alcatraz, gökyüzünde süzülen Central Park'ın merkezindeki ana Ceph kulesine (Spire) tırmanır.

Görünmez Ceph gölgelerini alt eden Alcatraz, kendini kovanın merkezindeki biyo-reaktörün içine bırakır. Nanosuit, bünyesindeki Manhattan Virüsü'nü Ceph genetiğine karşı ölümcül bir biyolojik silaha çevirir. Kovan patlar ve yayılan beyaz enerji dalgası tüm New York ve dünyadaki Ceph organizmalarını saniyeler içinde eriterek yok eder.

Final Sahnesi:
Alcatraz parçalanmış Central Park zemininde uyanır. Zırhın zihinsel arayüzünde Prophet belirir; Alcatraz'ın fiziksel bedeni tükenmiş, zihni ve kişiliği tamamen Nanosuit'in içine kaydedilen Prophet bilinciyle bütünleşmiştir. Telsizden Karl Rasch arar: "Beni duyuyor musun evlat? Durumun nedir, adın ne?" 

Karakter ayağa kalkar, Nanosuit'in kollarını sıkar ve Prophet'ın efsanevi sesiyle cevap verir:
"Bana... Prophet derler."`
  },

  "Crysis 3": {
    altBaslik: "Ceph Alpha, Özgürlük Savaşçıları ve İnsan Olmanın Bedeli",
    bolumBasligi: "2047 New York Kubbesi (Nanodome): Büyüyen Bir Yağmur Ormanı",
    paragrafBasligi: "Kafesteki Bir Dünyada Son Ceph Tanrısının Avı",
    paragraflar: [
      "2047 yılında, Ceph tehdidinin geçici olarak püskürtülmesinin üzerinden yirmi dört yıl geçmiştir. Ancak dünya beklenen özgürlüğe kavuşamamıştır. Paralı asker şirketi C.E.L.L.; Ceph'in bıraktığı teknolojiyi ve sınırsız enerji kaynaklarını tekeline alarak küresel bir borç köleliği sistemi ve enerji diktatörlüğü kurmuştur. Şirket, harabeye dönen New York'un üzerine devasa bir 'Nanodome' (Özgürlük Kubbesi) inşa etmiş; şehri yedi ayrı doğa harikası biyoma bölünmüş vahşi bir kentsel yağmur ormanına çevirmiştir.",
      "Dünyanın dört bir yanındaki Nanosuit giyen askerler C.E.L.L. tarafından tek tek avlanıp 'deri yüzme' (skinning) laboratuvarlarında zırhları etlerinden sökülerek katledilmiştir. Geriye kalan son Nanosuit kullanıcısı olan Prophet, yıllarca bir kaza sığınağında dondurularak tutsak edilmiştir. Eski silah arkadaşı Michael 'Psycho' Sykes liderliğindeki yerel insan direniş hareketi, gizli bir operasyonla Prophet'ı serbest bırakır.",
      "İntikam ateşiyle yanan Psycho ve insanlığını yitirdiğini düşünen Prophet; yüksek teknolojili 'Predator Bow' (Bileşik Avcı Yayı), ölümcül okları ve Nanosuit'in sınırları zorlayan gücüyle New York ormanlarında ava başlar. Ancak asıl tehlike C.E.L.L.'in açgözlülüğünün çok ötesindedir: Şirketin sonsuz enerji sandığı kaynak, uykusundan uyanmakta olan tüm Ceph ırkının kolektif zihni ve yaratıcısı olan 'Ceph Alpha'nın ta kendisidir."
    ],
    karakterler: [
      {
        ad: "Prophet (Alcatraz / Laurence Barnes)",
        rol: "Son Nanosuit Taşıyıcısı ve Ölümcül Avcı",
        aciklama: "Bedeni tamamen nanoteknolojiyle harmanlanmış, et ile makine arasındaki sınırı kaybetmiş yalnız bir savaşçıdır; insanlığını geri kazanmak ile dünyayı kurtarmak arasındaki son köprüdür.",
      resim: "Images/Characters/Prophet3.jpg"
      },
      {
        ad: "Michael 'Psycho' Sykes",
        rol: "Zırhı Soyulmuş Öfkeli Direniş Lideri",
        aciklama: "C.E.L.L. laboratuvarlarında Nanosuit'i cerrahi işkencelerle vücudundan sökülmüş, sıradan bir insana dönüştürülmüştür. Zırhını kaybetmiş olmanın aşağılanmasını yaşasa da direnişin en cesur kalbidir.",
      resim: "Images/Characters/Psycho3.jpg"
      },
      {
        ad: "Claire Fontanelli",
        rol: "New York İnsan Direnişinin Taktik Lideri",
        aciklama: "C.E.L.L.'in eski bir bilim insanı olan ancak yaptıklarının dehşetini görünce isyana katılan dahi mühendistir; Psycho ile aralarında derin bir aşk bağı vardır.",
      resim: "Images/Characters/Claire.jpg"
      },
      {
        ad: "Ceph Alpha",
        rol: "Tüm Ceph Irkının Kadim Yaratıcısı ve Kovan Zihni",
        aciklama: "Milyonlarca yıldır yeraltında uyuyan, tüm uzaylı filosunu ve enerjisini tek bir zihinde toplayan devasa biyomekanik tanrıdır.",
      resim: "Images/Characters/AlfaSef.jpg"
      }
    ],
    spoiler: `Prophet, Claire'in laboratuvarında Nanosuit'in üzerindeki güvenlik kilitlerini kaldırır; bu işlem Prophet'ın zihnini doğrudan Ceph kovan ağına bağlar. C.E.L.L.'in sonsuz enerji üretmek için kullandığı 'Sistem X'in aslında bizzat Ceph Alpha olduğu anlaşılır. Şirketin enerji jeneratörünü kapatmasıyla Ceph Alpha uyanır ve gökyüzüne devasa bir sinyal ışını fırlatarak uzaydaki ana Ceph savaş filosunu Dünya'ya çağırır.

Kızıl Yıldız Savunması ve Claire'in Ölümü:
C.E.L.L.'in yörüngedeki ölümcül uydusu 'Archangel' devreye girer. Prophet uyduyu hackleyerek New York'u yok etmek yerine Ceph Alpha'nın kalkanını kırmak için kullanır. Bu çatışmalarda ağır yaralanan Claire, Psycho'nun kollarında son nefesini verir. Psycho intikam yemini ederek Prophet ile birlikte Ceph Alpha'nın inine iner.

Yörüngede Kozmik Düello ve Kurtuluş:
Prophet, yer altındaki devasa arenada Ceph Alpha ile dövüşür ve onu kalbinden vurarak yok eder. Ancak Ceph Alpha'nın ölümü gökyüzünde devasa bir solucan deliği (Wormhole) açar ve uzaydaki ana Ceph savaş gemisi kapıdan çıkmaya başlar.

Patlamanın etkisiyle uzay boşluğuna fırlayan Prophet, Dünya'nın yörüngesinde süzülürken Archangel uydusunun lazer kontrolünü manuel olarak ele geçirir. Uydunun tüm nükleer ve lazer enerjisini solucan deliğindeki devasa uzay gemisine kilitler ve ateşler. Uzay gemisi atmosferin üzerinde nükleer bir parıltıyla infilak eder; patlama solucan deliğini kapatarak Ceph tehdidini evrenden sonsuza dek siler.

Dünyaya Düşüş ve Epilogue:
Prophet atmosferden yanarak bir meteor gibi geçer ve Lingshan Adaları'nın kıyısına, ilk hikayenin başladığı kumsala düşer. 

Gözlerini açtığında Nanosuit'in Ceph DNA'sından tamamen arındığını ve zırhın yapay kaslarının şekil değiştirerek Laurence Barnes'ın (Prophet) orijinal insan bedenini yeniden yarattığını görür. Zırh artık dışarıdan giyilen bir kafes değil, onun yaşayan gerçek derisi olmuştur.

Prophet, kumsaldaki ahşap kulübeden çıkar. Eski künyelerini denize fırlatır. Lingshan ormanlarına doğru yürürken kamuflajını açıp görünmez olur ve seriyi kapatan o tarihi repliği söyler:
"Bana... Prophet derler."`
  },

  "Half-Life": {
    altBaslik: "Rezonans Kaskadı, Boyutlararası Yarılma ve Sessiz Bir Levye",
    bolumBasligi: "Black Mesa Araştırma Tesisi: New Mexico Çölünün Derinlikleri",
    paragrafBasligi: "Rutin Bir Deneyden Kozmik Bir İstilaya",
    paragraflar: [
      "New Mexico çölünün altındaki gizli Black Mesa Araştırma Tesisi'nde çalışan teorik fizikçi Dr. Gordon Freeman, her zamanki gibi monoray treniyle Anomalous Materials (Anormal Materyaller) laboratuvarına gelir. HEV Mark IV koruyucu kıyafetini kuşanarak Sektör C'deki Test Odası'na giren Freeman'ın görevi; kaynağı belirsiz, son derece saf ve kararsız bir kristal örneğini (GG-3883) devasa Anti-Kütle Spektrometresi'nin ışınına itmektir.",
      "Ancak analiz süreci kritik eşiği aştığında fizik kuralları çöker ve tarihe 'Rezonans Kaskadı' (Resonance Cascade) olarak geçecek devasa bir boyutsal felaket patlak verir. Uzay-zaman dokusu yırtılır ve 'Xen' adı verilen sınır boyutu ile Dünya arasındaki sınırlar kalkar. Tesis saniyeler içinde çökerken; tavanlardan sarkan Headcrab'ler, duvarlardan fırlayan Vortigaunt'lar ve asit kusan yaratıklar araştırma kompleksini bir cehenneme çevirir.",
      "Freeman, eline geçirdiği kırmızı bir levye ve hayatta kalan bilim insanlarının yardımıyla yüzeye çıkmaya çalışır. Ancak hükümetin olayı örtbas etmek için tesise gönderdiği HECU (Tehlikeli Çevre Muharebe Birimi) deniz piyadeleri ve siyah suikastçılar, tanık bırakmamak adına personeli kurşuna dizmeye başlar. İki ateş arasında kalan Freeman; nükleer reaktörlerden roket fırlatma silolarına, gizli Lambda Kompleksi'nden yabancı boyut Xen'in yerçekimsiz adalarına uzanan tek kişilik bir hayatta kalma savaşının sembolü haline gelir."
    ],
    karakterler: [
      {
        ad: "Dr. Gordon Freeman",
        rol: "MIT Mezunu Teorik Fizikçi (Oyuncu)",
        aciklama: "Hiç konuşmayan, 27 yaşındaki genç bir bilim insanıdır. HEV zırhı ve elindeki levyeyle başladığı bu kabusta, olağanüstü dayanıklılığı ve taktiksel zekasıyla hem uzaylıları hem de özel kuvvetleri dize getirerek efsanevi 'Tek Başına Direnen Adam'a (The One Free Man) dönüşür.",
      resim: "Images/Characters/GordonFreeman.jpg"
      },
      {
        ad: "G-Man",
        rol: "Boyutlararası İşveren ve Kozmik Gözlemci",
        aciklama: "Elinde mavi evrak çantası, lacivert takım elbisesi ve tekinsiz konuşma tarzıyla felaketin her aşamasında uzaktan beliren gizemli bir varlıktır. Freeman'ın hayatta kalma reflekslerini gizli 'işverenleri' adına test eder.",
      resim: "Images/Characters/GMan1.jpg"
      },
      {
        ad: "Dr. Eli Vance & Dr. Isaac Kleiner",
        rol: "Lambda Ekibi ve Kıdemli Bilim İnsanları",
        aciklama: "Black Mesa'nın felaketten kurtulmayı başaran dahi zihinleridir. Freeman'ı Sektör C'den Lambda Reaktörü'ne yönlendirerek felaketi kapatacak tek umudu ayakta tutarlar.",
      resim: "Images/Characters/KleinerEli.jpg"
      },
      {
        ad: "Barney Calhoun",
        rol: "Black Mesa Güvenlik Görevlisi",
        aciklama: "Kompleksin koridorlarında Freeman'a kapıları açan, tabancasıyla destek veren ve 'Sana bir bira borcum olsun' diyen sempatik güvenlik personelidir.",
      resim: "Images/Characters/Barney.jpg"
      },
      {
        ad: "Nihilanth",
        rol: "Xen Boyutunun Devasa Efendisi",
        aciklama: "Havada süzülen, devasa kafatasında mekanik modifikasyonlar bulunan telepatik bir uzaylı hükümdarıdır. Kendi ırkını Combine köleliğinden kaçırıp Xen'e sığınmış, boyut kapısını Dünya'ya açık tutarak istilayı yöneten nihai varlıktır.",
      resim: "Images/Characters/Nihilanth.jpg"
      }
    ],
    spoiler: `Dr. Gordon Freeman, Lambda Kompleksi'ndeki bilim insanlarının yardımıyla boyutlararası bir ışınlanma portalına girerek uzaylıların ana üssü olan Xen boyutuna geçer.

Xen'in yerçekimsiz kayalıklarında, organik fabrikalarda ve klonlama tesislerinde savaşan Freeman, boyutsal yarığı açık tutan varlığın 'Nihilanth' olduğunu anlar. Nihilanth'ın devasa inine sızar. Çatışma esnasında Nihilanth Freeman'ın zihnine fısıldar: "Sen insansın... O bir insan değil... Seni kandırıyor... Seni burada bekleyecek..."

Freeman Nihilanth'ın kafatasının içindeki parlayan beyni patlatarak canavarı öldürür. Boyut kapısı çöker ve büyük bir patlama yaşanır.

G-Man'in Teklifi ve Dondurulan Zaman:
Freeman patlamanın ardından bilincini kaybettiğini sanırken aniden kendini bir tramvayın içinde, G-Man ile baş başa bulur. G-Man, Freeman'ın sınır tanımaz hayatta kalma yeteneğini över ve onun için 'işverenlerine' referans olduğunu belirtir.

G-Man siyah bir portal açar ve Freeman'a iki seçenek sunar:
1. Teklifi Kabul Et: Portaldan geçerek G-Man'in hizmetine girmek.
2. Savaşı Reddet: Silahsız olarak uzaylı yaratıkların beklediği bir arenaya bırakılmak ve anında ölmek.

Freeman portaldan içeri adım atar. G-Man zamanı dondurur ve Freeman'ı bir sonraki göreve kadar derin bir uzay-zaman uykusuna (Stasis) hapseder: "Zamanı geldiğinde bay Freeman... Tekrar görüşeceğiz."`
  },

  "Half-Life 2": {
    altBaslik: "City 17, Yedi Saat Savaşı ve Citadel'in Çöküşü",
    bolumBasligi: "Combine Tiranlığı: Dünya Dışı Bir İmparatorluğun Gölgesi",
    paragrafBasligi: "Levyenin Dönüşü, Yerçekimi Silahı ve Nihai İsyan",
    paragraflar: [
      "Black Mesa felaketinden yirmi yıl sonra, boyutsal kapılardan geçen devasa çoklu-evren imparatorluğu 'Combine' (Birlik), Dünya'yı yalnızca yedi saat süren bir savaşla dize getirmiştir. Eski Black Mesa yöneticisi Dr. Wallace Breen'in teslimiyet anlaşması imzalamasıyla insanlık; üreme alanları kilitlenmiş, suları hafıza silici kimyasallarla zehirlenmiş ve devasa 'Citadel' kulelerinin gölgesinde yaşayan birer köle ırka dönüştürülmüştür.",
      "G-Man, yirmi yıllık derin uykunun ardından Gordon Freeman'ı Doğu Avrupa'da yer alan City 17 kentine giden bir trende uyandırır: 'Uyanın ve parlayın bay Freeman... Uyanın ve küllerin kokusunu içinize çekin.' Freeman; eski dostları Barney Calhoun, Dr. Eli Vance, Dr. Isaac Kleiner ve Eli'ın kızı Alyx Vance ile bir araya gelerek insanlığın son direniş ateşini yakar. İkonik Yerçekimi Silahı (Zero-Point Energy Field Manipulator) ile donatılan Freeman; zombi dolu Ravenholm kasabasından Antlion kaynayan sahil şeridine, yüksek güvenlikli Nova Prospekt hapishanesinden City 17'nin topyekun barikat savaşlarına kadar uzanan küresel bir halk isyanına liderlik eder.",
      "Episode 1 ve Episode 2 ile genişleyen destan; Citadel reaktörünün patlamasıyla şehirden kaçış mücadelesine ve ormanlık White Forest yerleşkesine uzanır. Direnişçiler bir yandan Combine'ın ana evrenine acil yardım sinyali göndermesini engellemeye çalışırken, diğer yandan Borealis adlı esrarengiz araştırma gemisinin koordinatları üzerinden zamanı ve mekanı büken yeni bir varoluş savaşına hazırlanır."
    ],
    karakterler: [
      {
        ad: "Dr. Gordon Freeman",
        rol: "Özgür İnsanlığın Efsanesi ve Mesih",
        aciklama: "City 17 sokaklarındaki direnişçiler için neredeyse tanrısal bir kurtarıcı figürüdür. Yerçekimi silahıyla fizik kurallarını altüst ederken Combine ordularının korkulu rüyası haline gelir.",
      resim: "Images/Characters/GordonFreeman2.jpg"
      },
      {
        ad: "Alyx Vance",
        rol: "Korkusuz Direnişçi ve Sadık Yoldaş",
        aciklama: "Eli Vance'in kızıdır. Çevikliği, hacker yetenekleri, 'DOG' adındaki dev robot koruyucusu ve samimiyetiyle Freeman'ın tüm yolculuktaki en büyük destekçisi ve ayrılmaz yol arkadaşıdır.",
      resim: "Images/Characters/Alyx.jpg"
      },
      {
        ad: "Dr. Eli Vance",
        rol: "İnsan Direnişinin Kalbi ve Lideri",
        aciklama: "Black Mesa gazisi, bir bacağını kaybetmiş bilge bir bilim insanıdır; kızı Alyx ve Freeman'ın Combine tiranlığına son vereceğine tüm kalbiyle inanır.",
      resim: "Images/Characters/EliVance.jpg"
      },
      {
        ad: "Barney Calhoun",
        rol: "Sivil Koruma İçindeki Gizli Ajan",
        aciklama: "City 17'deki Combine polis gücüne sızarak direnişe istihbarat ve kaçış koridoru sağlayan, sokak çatışmalarını örgütleyen güvenilir eski dosttur.",
      resim: "Images/Characters/Barney2.jpg"
      },
      {
        ad: "Dr. Wallace Breen",
        rol: "Dünya Konsorsiyumu Başkanı ve İşbirlikçi",
        aciklama: "Yedi Saat Savaşı'nda teslimiyeti imzalayan, Citadel'in tepesinden televizyon yayınlarıyla Combine propagandasını yayan, insanlığı kurtardığını iddia eden kibirli yöneticidir.",
      resim: "Images/Characters/Breen.jpg"
      },
      {
        ad: "Dr. Arne Magnusson",
        rol: "White Forest Üssü'nün Huysuz Baş Bilim İnsanı",
        aciklama: "Eski Black Mesa kıdemlisi, roket bilimi dehasıdır; Combine süper portalını kapatacak roketi tasarlar ve 'Magnusson Aygıtı' ile Striders'lara karşı savunma sağlar.",
      resim: "Images/Characters/Magnusson.jpg"
      },
      {
        ad: "G-Man",
        rol: "Kader İplerini Tutan Boyutlararası Figür",
        aciklama: "Freeman'ı satranç tahtasında oynatmaya devam ederken, Alyx'e 'Beklenmedik sonuçlara hazırlıklı ol' fısıltısını emanet eden esrarengiz güçtür.",
      resim: "Images/Characters/GMan2.jpg"
      }
    ],
    spoiler: `Half-Life 2 ve Genişleme Bölümlerinin (Episode 1 & 2) Kırılma Noktaları:

1. Half-Life 2 Ana Oyun Finali:
Gordon Freeman ve Alyx Vance, Nova Prospekt'i yıktıktan sonra City 17'deki Citadel kulesinin zirvesine tırmanırlar. Dr. Wallace Breen, Combine'ın ana evrenine kaçmak için karanlık füzyon reaktörünü çalıştırır. Freeman Yerçekimi Silahı ile reaktörü havaya uçurur ve Breen portaldan düşerek ölür. Reaktör patladığı anda zaman donar; G-Man belirir, Freeman'a teşekkür eder ve onu yeniden zaman boşluğuna (Stasis) çeker.

2. Episode 1 (Zamanın Kırılışı ve Citadel Kaçışı):
Ancak beklenmedik bir şey olur: Mor parıltılar saçan Vortigaunt'lar portala müdahale ederek G-Man'in kontrolünü kırar ve Freeman'ı kurtarıp Alyx'in yanına getirirler. Citadel reaktörü erimektedir. Freeman ve Alyx reaktörü geçici olarak stabilize eder; kuledeki Combine verilerini çalarak son trenle şehirden kaçarlar. Citadel devasa bir atomik patlamayla City 17'yi haritadan siler.

3. Episode 2 (White Forest ve Büyük Felaket):
Patlama, gökyüzünde Combine ana ordusunu Dünya'ya çağıracak devasa bir 'Süper Portal' açar. Freeman ve ağır yaralanan Alyx, Vortigaunt şifasıyla hayatta kalarak ormanlık White Forest üssüne ulaşırlar. Çaldıkları veride Aperture Science'a ait boyutlararası gizemli araştırma gemisi 'Borealis'in koordinatları bulunmaktadır.

Dr. Magnusson, Dr. Kleiner ve Eli Vance; portalı mühürleyecek bir uydu roketini tamamlar. Freeman, üssü kuşatan düzinelerce Strider ve Hunter'ı Magnusson bombalarıyla yok eder. Roket başarıyla fırlatılır ve gökyüzündeki Combine portalı sonsuza dek kapanır.

Final Sahnesi (Oyun Tarihinin En Büyük Trajedisi):
Alyx, Gordon ve Eli Vance; Borealis'i bulmak üzere kuzeye gitmek için hangardaki helikoptere binmek üzeredir. Aniden hangarın cam tavanını kırarak iki adet 'Combine Advisor' (Sülük benzeri psişik uzaylı efendileri) içeri dalar.

Advisor'lardan biri Freeman ve Alyx'i psişik güçle duvara yapıştırıp felç eder. Diğer Advisor ise Eli Vance'i yakalar; kafasının arkasına uzattığı ölümcül hortumuyla beynini delerek anılarını emer ve Eli'ı katleder. Alyx'in koruyucu robotu DOG son saniyede yetişip yaratıkları kovar; ancak artık çok geçtir.

Sahne; Alyx Vance'in babasının cansız bedenine sarılıp kanlar içinde 'Baba lütfen beni bırakma...' diye hıçkırarak ağlaması ve ekranın kararmasıyla noktalanır.`
  },

  "Hitman: Absolution": {
    altBaslik: "Kişisel Bir Görev, Kefaret ve Koruma Yemini",
    bolumBasligi: "Chicago ve Hope: Bir Suikastçının Kendi Teşkilatına Başkaldırışı",
    paragrafBasligi: "Gözden Çıkarılan Bir Ajan ve Genetik Olarak Kusursuz Bir Kız",
    paragraflar: [
      "Uluslararası Sözleşmeler Ajansı'nın (ICA) en kusursuz ve ölümcül suikastçısı olan Ajan 47, teşkilatın yeni ve hırslı yöneticisi Benjamin Travis'ten beklenmedik bir infaz emri alır: Teşkilata ihanet edip gizli verileri çalan ve kayıplara karışan eski idarecisi Diana Burnwood'u öldürmek. Chicago'daki lüks bir malikanede Diana'yı banyoda vuran 47, eski dostunun son nefesindeki yakarışıyla sarsılır. Diana, teşkilatın genetik deneylerle kendisi gibi acımasız bir süper suikastçıya dönüştürmek istediği Victoria adındaki genç bir kızı koruması için 47'ye yalvarır.",
      "Diana'nın son dileğini kabul ederek boynundaki barkodu kesen ve teşkilatla olan tüm bağlarını koparan 47, Victoria'yı Chicago'daki bir yetimhaneye emanet ederek korumaya alır. Ancak kızın peşinde yalnızca teşkilatın ölüm mangaları değil; Güney Dakota'nın Hope kasabasını demir yumrukla yöneten silah baronu Blake Dexter, onun piskopat oğlu Lenny ve kasabanın yozlaşmış Şerifi Clive Skurky de vardır.",
      "Hope kasabasının neon ışıklı barlarından yeraltı dövüş arenalarına, tekinsiz mısır tarlalarından çölün ortasındaki silah fabrikalarına uzanan bu neo-noir takip; 47'yi sadece profesyonel bir tetikçi kimliğinden çıkarıp kendi vicdanını, sınırlarını ve insanlığını sınayan amansız bir intikam ve koruma seferine sürükler."
    ],
    karakterler: [
      {
        ad: "Ajan 47",
        rol: "Kefaret Arayışındaki Efsanevi Suikastçı",
        aciklama: "Genetik olarak kusursuzlaştırılmış, duygularından arındırılmış efsanevi bir ölüm makinesidir. Diana'ya verdiği söz uğruna kendi teşkilatını, Amerikan silah baronlarını ve emniyet güçlerini karşısına alarak koruyucu bir figüre dönüşür.",
      resim: "Images/Characters/47.jpg"
      },
      {
        ad: "Victoria",
        rol: "Genetik Deneylerin Masum Hedefi",
        aciklama: "Travis'in emriyle laboratuvarlarda üretilmiş, 47 gibi insanüstü reflekslere ve güce sahip ancak boynundaki özel izotop kolye olmadan zayıf düşen genç bir kızdır; 47'nin korumak için dünyayı karşısına aldığı emanettir.",
      resim: "Images/Characters/Victoria.jpg"
      },
      {
        ad: "Diana Burnwood",
        rol: "47'nin Eski İdarecisi ve Koruyucu Meleği",
        aciklama: "47'ye yıllarca hedefleri sunan, aralarındaki profesyonel bağı derin bir karşılıklı güvene dönüştüren zeki kadındır. Victoria'yı kurtarmak için hayatını feda etmeyi göze alır.",
      resim: "Images/Characters/Diana.jpg"
      },
      {
        ad: "Blake Dexter",
        rol: "Hope Kasabasının Acımasız Silah Baronu",
        aciklama: "Dexter Industries'in başındaki kibirli, kovboy çizmeli ve sınır tanımaz milyarderdir. Victoria'yı kaçırıp teşkilata en yüksek fiyattan satmak için kasabayı kana bular.",
      resim: "Images/Characters/Dexter.jpg"
      },
      {
        ad: "Benjamin Travis",
        rol: "ICA'nın Hırslı ve Kural Tanımaz Şefi",
        aciklama: "Diana'nın ardından teşkilat yönetimini ele geçiren, suikastçı klonlama projelerine takıntılı, yetkisini aşarak 'Azizeler' (The Saints) adlı özel ölüm timini sahaya süren kibirli bürokrattır.",
      resim: "Images/Characters/Travis.jpg"
      },
      {
        ad: "Şerif Clive Skurky",
        rol: "Hope Kasabasının Sadist Kanun Adamı",
        aciklama: "Blake Dexter'ın rüşvetleriyle kasabayı bir hapishaneye çeviren, mahkemeleri ve adaleti kendi çıkarları için kullanan yozlaşmış bir kolluk amiridir.",
      resim: "Images/Characters/Skurky.jpg"
      },
      {
        ad: "Birdie",
        rol: "Yeraltı Dünyasının İkiyüzlü Muhbiri",
        aciklama: "Chicago sokaklarında bilgi toplayan sefil bir aracıdır; 47'ye yardım eder gibi görünürken bilgileri en çok para verene satmaktan çekinmez.",
      resim: "Images/Characters/Birdie.jpg"
      }
    ],
    spoiler: `Blake Dexter, Victoria'yı Terminus Oteli'nde ele geçirir ve odayı ateşe verip suikastı 47'nin üzerine yıkar. 47 alevlerden kurtularak Hope kasabasına gider; Blake Dexter'ın oğlu Lenny'yi kaçırır ve çölde sorguladıktan sonra Dexter Industries fabrikasını basar.

Travis, 47'yi yok etmek için lateks kıyafetli kadın suikastçılardan oluşan 'The Saints' (Azizeler) birliğini gönderir; 47 mısır tarlasında timi tek tek etkisiz hale getirir. Ardından mahkeme binasını ve hapishaneyi basarak Şerif Clive Skurky'yi vurur ve Victoria'nın Chicago'daki Blackwater Park gökdeleninde tutulduğunu öğrenir.

Blackwater Park ve Nihai İntikam:
47, gökdelenin çatısında Blake Dexter ile yüzleşir. Dexter'ı delik deşik ederek öldürür ve Victoria'yı kurtarır. Dexter ölürken son sözlerinde parayı sayıklar; Victoria ise yerdeki paraları cesedin üzerine fırlatır.

Mezarlık Baskını (Epilogue):
Birkaç ay sonra İngiltere'deki Burnwood aile mezarlığında Benjamin Travis ve korumaları, Diana'nın gerçekten ölüp ölmediğini doğrulamak için mezarı kazmaya kalkışırlar. 47 mezarlık sislerinin arasından çıkar; Travis'in elit muhafızlarını öldürür ve yaralı Travis'i mezarın kenarında kıstırır.

Travis son nefesinde "Diana gerçekten öldü mü söyle!" diye haykırır. 47 soğukkanlılıkla "Bunu asla bilemeyeceksin" diyerek tetiği çeker ve Travis'i infaz eder.

Kapanış:
Uzaktan çekilen bir sahnede, Diana Burnwood'un aslında ölmediği, 47'nin ilk görevde onu öldürücü olmayan bir noktadan vurduğu ortaya çıkar. Diana ve Victoria güvenli bir villada huzur içinde yaşarken, Diana telsizden 47'ye teşekkür eder ve yeni bir sözleşme sunar. 47 kalabalık caddede yürürken dürbünlü tüfeğini hazırlar; kefaretini ödemiş olarak mesleğine geri dönmüştür.`
  },

  "Far Cry Primal": {
    altBaslik: "Taş Devri, Hayvanların Efendisi ve Kabile Savaşları",
    bolumBasligi: "M.Ö. 10.000 Oros Vadisi: Buzul Çağının Çözülüşü",
    paragrafBasligi: "Tükenmekte Olan Wenja Halkının Zirveye Yükselişi",
    paragraflar: [
      "Milattan Önce 10.000 yılında, son Buzul Çağı'nın sona ermesiyle birlikte Orta Avrupa'da karlar erimeye başlamış; mamutların, kılıç dişli kaplanların ve yünlü gergedanların hüküm sürdüğü bereketli ama ölümcül Oros Vadisi ortaya çıkmıştır. Doğa ne kadar cömertse, insanın hayatta kalma savaşı da bir o kadar acımasızdır; taş baltalar, mızraklar ve ateş bu vahşi dünyadaki tek sığınaktır.",
      "Kardeşleriyle birlikte bir mamut avına çıkan Wenja kabilesi avcısı Takkar, sürünün saldırısı sonucu yoldaşlarını kaybeder ve yaralı halde tek başına kalır. Oros vadisine ulaştığında, bir zamanlar topraklara dağılmış olan barışçıl Wenja halkının iki vahşi ve güçlü kabilenin pençesinde soykırıma uğradığını görür: Kuzeyin dondurucu tundralarından gelen yamyam Udam kabilesi ve güneyin güneş tapınaklarında yaşayan, ateşi silah olarak kullanan tarımcı Izila kabilesi.",
      "Şaman Tensay'ın sunduğu halüsinojenik vizyonlar sayesinde doğanın ruhlarıyla temas kuran Takkar; yırtıcı kurtları, ayıları, porsukları ve en nihayetinde kan dişli kılıç dişli kaplanları ehlileştirerek efsanevi 'Hayvanların Efendisi'ne (Beast Master) dönüşür. Dağılmış Wenja mültecilerini köyünde toplayarak, taş ve kemik silahlarını geliştirip iki düşman imparatorluğunun kalbine yürüyen Takkar, insanlığın besin zincirinin en tepesine tırmanışını başlatır."
    ],
    karakterler: [
      {
        ad: "Takkar",
        rol: "Wenja Lideri ve Efsanevi Canavarların Efendisi",
        aciklama: "Doğayla ve yırtıcı hayvanlarla telepatik bir bağ kurabilen, sapan, yay ve çift elli sopalarla savaşan dahi bir avcıdır; yok olmak üzere olan halkını Oros'un mutlak hakimi yapmaya ant içer.",
      resim: "Images/Characters/Takkar.jpg"
      },
      {
        ad: "Sayla",
        rol: "İntikam Arayışındaki Kulak Toplayıcı Kadın",
        aciklama: "Udam lideri Ull'un köyünü basıp ailesini katletmesine ve insan etlerini yemesine tanık olmuş, travmatik bir Wenja kadınıdır; öldürdüğü düşmanların kulaklarını boynunda biriktirerek acısını dindirmeye çalışır.",
      resim: "Images/Characters/Sayla.jpg"
      },
      {
        ad: "Tensay",
        rol: "Gizemli ve Çılgın Wenja Şamanı",
        aciklama: "Kafatası kolyeleri ve baykuş tüyleriyle yaşayan, iksirler ve hayvan kanlarıyla Takkar'a vizyonlar gösteren, hayvanları evcilleştirme sırrını öğreten bilge ruhani liderdir.",
      resim: "Images/Characters/Tensay.jpg"
      },
      {
        ad: "Ull",
        rol: "Yamyam Udam Kabilesinin Devasa Şefi",
        aciklama: "Kuzeyin dondurucu soğuklarında 'kemik hastalığı' (muhtemelen yetersiz beslenme ve yamyamlıktan kaynaklanan genetik bozulmalar) ile kırılan halkını kurtarmak için Wenja'ları avlayıp etlerini yiyen, kemik zırhlı acımasız bir devdir.",
      resim: "Images/Characters/Ull.jpg"
      },
      {
        ad: "Batari",
        rol: "Güneşin Kızı ve Zalim Izila Kraliçesi",
        aciklama: "Kendini doğrudan Güneş Tanrısı'nın kızı ilan eden, halkını köleleştiren, Wenja'ları kurban sunaklarında canlı canlı ateşe veren kibirli ve megaloman bir tiran liderdir.",
      resim: "Images/Characters/Batari.jpg"
      },
      {
        ad: "Wogah",
        rol: "Bir Kolunu Kaybetmiş Çılgın Zanaatkar",
        aciklama: "Udam tarafından tuzağa düşürülüp bir kolunu keserek kurtulan, tuzaklar, tırmanma kancaları ve patlayıcı çömlekler üreten Wenja mucididir.",
      resim: "Images/Characters/Wogah.jpg"
      },
      {
        ad: "Urki",
        rol: "Uçma Hayalleri Kuran Çılgın Taş Devri Mucidi",
        aciklama: "Far Cry serisinin efsanevi Hurk karakterinin Taş Devri atasıdır; kuş tüyleriyle uçmaya veya gergedan derisiyle zırh yapmaya çalışıp sürekli komik felaketlere yol açar.",
      resim: "Images/Characters/Urki.jpg"
      }
    ],
    spoiler: `Takkar, Oros'un en ölümcül yırtıcılarını (Kan Dişli Kaplan, Kanlı Diş Karaca Ayı, Kar Kurdu) evcilleştirerek Wenja köyünü devasa bir kaleye dönüştürür. Ardından her iki kabileye karşı topyekun taarruz başlatır:

1. Güneş Kraliçesi Batari'nin Düşüşü:
Takkar, Izila kabilesinin güneş tapınaklarına sızar. Batari'nin ateş oklarını ve alev makinelerini aşarak devasa bir arenada kraliçeyle yüzleşir. Güneş kızı olduğunu iddia eden Batari'yi yenen Takkar, onu kendi yaktığı kutsal kurban tapınağının alevleri içine iter; Batari alevler içinde yanarak can verir. Köleleştirilen tüm Wenja'lar serbest kalır.

2. Udam Kalesi ve Ull ile Hesaplaşma:
Takkar, kuzeyin zehirli gazlar ve dondurucu fırtınalarla korunan dağlarını aşarak Ull'un ana mağarasına girer. Mağaranın tavanındaki buz sarkıtlarını devasa Ull'un üzerine düşürerek ve yırtıcı hayvanlarını salarak onu ölümcül şekilde yaralar.

Ölmek üzere olan Ull, Takkar'a halkının hastalığını ve çaresizliğini fısıldar; arkasında saklanan iki küçük çocuğunu (bir kız ve bir erkek bebek) göstererek Takkar'dan çocuklarını öldürmemesini, onları yaşatmasını ister. Takkar düşmanına merhamet gösterir; Ull son nefesini verirken çocukları kucağına alır ve Wenja köyüne getirir.

Final Sahnesi:
Sayla, Ull'un ölüm haberiyle boynundaki kulak kolyesini çıkarıp toprağa gömer; intikam ateşi yerini huzura bırakır. Udam çocukları ve evcilleştirilen hayvanlar Wenja kampında barış içinde büyürken; Takkar bir uçurumun kenarında mamut sürüsüne ve Oros vadisine bakar.

Jenerik sonrası sahnede, Ull'un küçük kızı elini bir mağara ayısının burnuna uzatır ve ayıyı tek bir dokunuşla sakinleştirir; 'Hayvanların Efendisi' mirasının yeni nesle de geçtiği gösterilerek Taş Devri destanı noktalanır.`
  },

 "Mount & Blade: Warband": {
    altBaslik: "Kalradya Tahtı, Kılıç Kardeşliği ve Yükselen Krallar",
    bolumBasligi: "Kalradya Kıtası: Parçalanmış Bir İmparatorluğun Mirasçıları",
    paragrafBasligi: "Bir Çapulcudan İmparatorluğun Hükümdarlığına Uzanan Yol",
    sadeMod: true,
    paragraflar: [
      "Mount & Blade: Warband; parçalanmış kadim bir imparatorluğun ardından kan gölüne dönen Kalradya kıtasında geçen, sınırları tamamen oyuncunun iradesiyle çizilen efsanevi bir orta çağ simülasyonudur. Kıta; zırhlı şövalyeleriyle Svadyan Krallığı, karlı fiyortların baltalı savaşçıları Vaegir'ler, denizci akıncı Nord'lar, kalkan duvarlarıyla ünlü Rodok'lar, bozkırın atlı okçuları Kergit Hanlığı ve uçsuz bucaksız çöllerin efendisi Sarranid Sultanlığı arasında bitmek bilmeyen sınır savaşlarına sahne olmaktadır.",
      "Oyuncu, cebinde birkaç dinar ve paslı bir kılıçla yabancı bir toprağa ayak basan isimsiz bir maceracı olarak yola çıkar. Köylerden gönüllü köylüler toplayıp onları kıdemli şövalyelere dönüştürmek, ticaret kervanları işleterek servet kazanmak, turnuvalarda nam salmak ve lordların takdirini kazanmak yükselişin ilk adımlarıdır. Ancak Warband'ın asıl büyüsü, derebeylik hiyerarşisinin sunduğu politik derinlikte saklıdır: Bir krala bağlılık yemini edip derebeyi olmak, kale ve şehirler fethedip tımar sahibi olmak ya da taht taliplerinin hakkını savunarak iç savaşlar çıkarmak.",
      "Zamanı geldiğinde kendi sancağınızı açıp bağımsız bir krallık kurmak; hem askeri bir orduyu hem de feodal diplomasiyi yönetmeyi gerektirir. Sadakatsiz lordları toprak vaatleriyle kendi tarafınıza çekmek, komşu krallıklarla ateşkesler imzalamak ve yüzlerce askerin çarpıştığı devasa kale kuşatmalarında surların tepesinde kılıç sallamak; oyuncuyu sıradan bir paralı askerden tüm Kalradya'yı tek bir sancak altında birleştiren meşru bir hükümdara dönüştürür."
    ]
  },

  "Mount & Blade II: Bannerlord": {
    altBaslik: "Kayıp Sancak, Hanedanlıklar ve İmparatorluğun Çöküşü",
    bolumBasligi: "İmparatorluğun Alacakaranlığı: M.S. 1084 Kalradya",
    paragrafBasligi: "Ejderha Sancağı ve Üç Parçaya Bölünen Taht",
    sadeMod: true,
    paragraflar: [
      "Mount & Blade II: Bannerlord; Warband döneminin yaklaşık iki yüz yıl öncesine, büyük Kalradya İmparatorluğu'nun çöküş sürecine odaklanan devasa bir hanedanlık ve strateji destanıdır. İmparator Arenicos'un arkasında meşru bir varis bırakmadan suikasta kurban gitmesiyle imparatorluk üç rakip hizbe bölünmüştür: Senato destekli Kuzey, askeri lejyonların gücünü arkasına alan Batı ve dul imparatoriçenin önderliğindeki Güney. Dış sınırlarda ise Vlandiya'nın ağır süvarileri, Battaniya'nın orman okçuları, Sturgiya'nın baltalı denizcileri, Kuzait'lerin atlı göçebeleri ve Aseray'ın çöl savaşçıları parçalanan devden pay almak için beklemektedir.",
      "Ailesi haydutlar tarafından kaçırılan ve kardeşleriyle birlikte hayatta kalma savaşı veren bir klan lideri olarak başlayan yolculuk, kadim 'Ejderha Sancağı'nın (Dragon Banner) kayıp parçalarını arayışla politik bir boyut kazanır. Bannerlord; sadece bir askeri kumandanlık değil, derin bir klan ve aile yönetimi sunar: Evlilikler yaparak güçlü hanedanlarla ittifak kurmak, çocuk sahibi olarak klanın kan bağını devam ettirmek, atölyeler ve kervanlarla kıtanın pazar ekonomisini manipüle etmek ve yaşlanıp öldüğünüzde kontrolü yetiştirdiğiniz varisinize devretmek.",
      "Kuşatma kuleleri, koçbaşları ve mancınıklarla donatılan kuşatma savaşları; binlerce askerin aynı anda çarpıştığı taktiksel meydan muharebeleriyle birleştiğinde orta çağın acımasız ve görkemli tablosunu çizer. Ejderha Sancağı'nı birleştirip imparatorluğu küllerinden yeniden inşa etmek veya onu tamamen yıkarak yeni bir krallığın doğuşunu ilan etmek, oyuncunun kılıcının ucunda şekillenen yaşayan bir tarihtir."
    ]
  },

  "Age of Empires II": {
    altBaslik: "Feodal Çağdan İmparatorluklara, Kadim Seferler ve Kuşatmalar",
    bolumBasligi: "Orta Çağ Dünyası: Taş Duvarlar ve Mancınık Sesleri",
    paragrafBasligi: "Karanlık Çağın Küllerinden Yükselen Medeniyetler",
    sadeMod: true,
    paragraflar: [
      "Age of Empires II; Batı Roma İmparatorluğu'nun çöküşünden Rönesans ve Erken Modern Çağ'ın eşiğine kadar uzanan bin yıllık bir insanlık tarihini merkezine alan strateji klasiğidir. Oyun; Avrupa'nın feodal şatolarından Asya'nın göçebe bozkırlarına, Orta Doğu'nun ticaret vaha kentlerinden Mezoamerika'nın antik orman tapınaklarına kadar onlarca farklı medeniyetin yükseliş ve yıkılış döngüsünü işler.",
      "Oynanış döngüsü; mütevazı bir Şehir Merkezi (Town Center), birkaç köylü ve kısıtlı kaynakla başlar. Odun kesmek, altın ve taş madenlerini işletmek, tarım yaparak nüfusu beslemek ve Karanlık Çağ'dan Feodal, Kale ve İmparatorluk Çağları'na doğru çağ atlamak medeniyetin gelişme omurgasını kurar. Ancak kaynak yönetimi tablonun yalnızca yarısıdır; her medeniyetin kendine has mimarisi, benzersiz teknolojileri ve özel askeri birlikleri (İngiliz Uzun Yaylıları, Fransız Şövalyeleri, Bizans Katafraktları veya Türk Yeniçerileri) taktiksel dengeleri sürekli değiştirir.",
      "Tek kişilik seferler (Campaigns); Jeanne d'Arc'ın Fransa'yı kurtaran vizyoner liderliğinden Selahaddin Eyyubi'nin Kudüs seferlerine, Cengiz Han'ın dünyayı titreten atlı ordularından Barbarossa'nın Kutsal Roma İmparatorluğu savaşlarına kadar gerçek tarihin dönüm noktalarını yaşatır. Yıkılan surlar, alev alan koçbaşları ve yüzlerce askerin çarpıştığı meydan savaşları; oyunu basit bir kaynak toplama yarışından çıkarıp tarihin tozlu sayfalarını canlandıran bir strateji anıtına dönüştürür."
    ]
  },

 "Hearts of Iron IV": {
    altBaslik: "Topyekun Harp, İdeolojiler ve Küresel Jeopolitik",
    bolumBasligi: "1936–1948: Dünyayı Yutan İkinci Büyük Savaş",
    paragrafBasligi: "Fabrika Bacalarından Cephe Hatlarına Küresel Satranç",
    sadeMod: true,
    paragraflar: [
      "Hearts of Iron IV; insanlık tarihinin en yıkıcı küresel çatışması olan İkinci Dünya Savaşı'nı fabrika üretim hatlarından cephe ikmal yollarına, diplomatik paktlardan doktrin araştırmalarına kadar ele alan devasa bir jeopolitik harp simülasyonudur. Oyun; faşizm, komünizm, demokrasi ve tarafsızlık ideolojilerinin dünyayı paylaştığı 1936 veya 1939 başlangıç tarihlerinde, oyuncuya gezegendeki herhangi bir ulusun kaderini bizzat tayin etme gücü verir.",
      "Oyunun temel mekaniği basit asker çatışmalarının çok ötesindedir. Askeri fabrikaların tüfek, top, tank ve uçak üretim kotaları; sivil fabrikaların altyapı ve hammadde ticareti için kullanımı ve cephedeki birliklerin mühimmatsız kalmaması için kurulan lojistik tren hatları zaferin asıl belirleyicisidir. Fransa'nın Maginot Hattı'nı yarmak, Sovyetler Birliği'nin devasa derinlik savunmasını kırmak ya da Pasifik'te ada ada uçak gemisi filolarıyla ilerlemek kusursuz bir kurmay zekası gerektirir.",
      "Alternatif tarih (Alternative History) ağaçları ve milli odak odakları (National Focus Trees); oyuncuya yalnızca tarihi birebir yaşama değil, onu baştan yazma fırsatı da tanır: Monarşiyi geri getirmek, beklenmedik ittifaklar kurmak veya küçük bir devleti bölgesel bir süper güce dönüştürmek. Harita üzerindeki her bir tümen oku ve sınır değişikliği, dünyanın dengesini kökünden sarsan stratejik bir hamledir."
    ]
  },

  "The Sims 4": {
    altBaslik: "Yaşam Simülasyonu, Karakter Yaratımı ve Sonsuz Hikayeler",
    bolumBasligi: "Willow Creek ve Ötesi: Hayal Gücünün Şekillendirdiği Hayatlar",
    paragrafBasligi: "Bir Ruh Halinden Bir Ömre Uzanan Sosyal Kurgu",
    sadeMod: true,
    paragraflar: [
      "The Sims 4; insan doğasını, gündelik ilişkileri, kariyer hırslarını ve mimari yaratıcılığı serbest bir kum havuzunda buluşturan dünyanın en popüler yaşam simülasyonudur. Oyun, oyuncuyu belirli bir çizgisel amaca veya zorunlu görevlere hapsetmez; bunun yerine kendi kurallarını koyduğu, karakterlerin duygularını ve hedeflerini yönettiği yaşayan bir dünya sunar.",
      "Sim Yaratma (Create-a-Sim) ekranında karakterlerin yalnızca fiziksel görünüşleri ve giyim tarzları değil; kişilik özellikleri, arzuları ve sosyal yatkınlıkları da baştan tasarlanır. Duygu motoru (Emotions) sayesinde karakterler çevrelerinde olup bitenlere göre neşeli, ilham dolu, öfkeli veya flörtöz ruh hallerine bürünür; bu duygular yaptıkları yemekten yazdıkları kitaba ve diğer Sim'lerle olan konuşmalarına kadar her eylemi doğrudan etkiler.",
      "Detaylı İnşa Modu (Build Mode) ile sıfırdan modern villalar, derme çatma kulübeler veya gösterişli malikaneler tasarlamak oyunun en güçlü ayaklarından biridir. İster sıfır parayla hayata başlayıp zenginliğe ulaşan bir kariyer basamağı tırmanın, ister karmaşık aile bağları ve drama dolu komşuluk ilişkileri kurun; The Sims 4 tamamen oyuncunun kendi zihnindeki öyküleri ekrana yansıttığı sınırsız bir dijital sahnedir."
    ]
  },

  "Metin2": {
    altBaslik: "Tek Bir Tahtın Çöküşü, Metin Taşları ve Üçe Bölünen Kıta",
    bolumBasligi: "Kadim İmparatorluk: Gökyüzünden Yağan Kozmik Zehir",
    paragrafBasligi: "Büyük Felaket ve Kardeşin Kardeşe Düştüğü Üç Krallık",
    sadeMod: true,
    paragraflar: [
      "Yüzyıllar boyunca Ejderha Tanrısı'nın kutsaması altında yaşayan kıta, refah ve mutlak bir iç huzurun hüküm sürdüğü tek bir büyük imparatorluk tarafından yönetilmekteydi. Ne sınır boylarında kanlı savaşlar vardı ne de halkı tehdit eden canavarlar; tarım, felsefe ve ticaret kıtanın dört bir yanına hayat veriyordu. Ancak bu kusursuz barış çağı, gökyüzünün aniden kızıla bürünüp uzayın derinliklerinden gelen devasa 'Metin Taşları'nın yeryüzünü dövmeye başlamasıyla bir gecede küle döndü. Yere çakılan her bir taş; doğanın dengesini parçalayan, havayı solunamaz kılan ve toprağı çürüten korkunç bir kozmik zehir yaydı.",
      "Metin taşlarının yaydığı bu karanlık enerji, doğadaki en uysal canlıları bile gözü dönmüş vahşi yırtıcılara çevirdi; mezarlardaki ölüler ayaklandı ve veba gibi yayılan bir çılgınlık kıtayı sardı. Başkentte merkezi otorite yerle bir olup imparatorluk çökerken, felakete karşı nasıl bir yol izlenmesi gerektiği konusunda derin fikir ayrılıkları baş gösterdi. İmparatorluğun önde gelen liderleri, generalleri ve bilgeleri uzlaşmak yerine birbirlerini suçladılar. Ortak bir düşmana karşı birleşmek yerine kıtayı üçe bölen kanlı bir iç savaş başladı; böylece kırmızı, sarı ve mavi sancaklar altında üç ayrı krallık doğdu.",
      "Kıtanın güneyinde kurulan Shinsoo Krallığı, kurtuluşun ancak güçlü bir ticaret ağı ve ekonomik toparlanmayla geleceğine inanarak tüm limanları ve kervan yollarını kontrolü altına aldı; doğudaki Jinno ile olan tüm bağlarını kopararak askeri kaynaklarını tüccarlarını korumaya adadı. Batının dağlık ve kutsal vadilerine çekilen Chunjo Krallığı ise felaketin Ejderha Tanrısı'na sırt çevrildiği için geldiğini savunan dini liderler tarafından kuruldu; diğer iki krallığı kafirlikle suçlayarak teokratik bir ordu kurdu. Kuzeyin sert topraklarında yükselen Jinno Krallığı ise yalnızca saf askeri disipline ve kaba kuvvete inanan eski imparatorluk generallerinin elinde şekillendi; onların tek hedefi diğer iki krallığı kılıç zoruyla fethedip eski imparatorluğu demir yumrukla yeniden birleştirmekti. Bugün kıtanın göbeğindeki Seungryong Vadisi ve Sohan Dağı, hem gökten düşen lanetli taşların hem de bu üç uzlaşmaz kardeşin birbirini kırdığı bitmeyen bir cehennemdir."
    ]
  },

  "Knight Online": {
    altBaslik: "Logos'un İki Yüzü, Karus vs El Morad ve Sonsuz Koloni Savaşı",
    bolumBasligi: "Adonis Kıtası: Işık ile Karanlığın Kanlı Meydanı",
    paragrafBasligi: "İki Irkın Ezeli Savaşı ve Ronark Land'in Bitmeyen Mücadelesi",
    sadeMod: true,
    paragraflar: [
      "Knight Online; Adonis kıtası üzerinde yaratıcı tanrı Logos'un iyi ve kötü doğasının çarpışmasından doğan, iki ezeli ırkın mutlak hakimiyet savaşını merkezine alan bir MMORPG efsanesidir. Kıtada yaşayan insanlar, karanlık güçlerin ve salgınların ardından iki uzlaşmaz cepheye bölünmüştür: Kendi saflıklarını ve asil insan miraslarını korumaya ant içmiş El Morad Krallığı ile maruz kaldıkları mutasyonlar ve lanetler sonucu ork benzeri vahşi bir forma bürünüp dağlara sürülen, ancak hayatta kalma iradesiyle küllerinden doğan Karus halkı.",
      "Savaşçı (Warrior), Suikastçı/Okçu (Rogue), Büyücü (Mage) ve Rahip (Priest) sınıflarından oluşan ordu nizamı; basit bir canavar avının çok ötesinde, tam bir askeri takım oyunu ve klan disiplini gerektirir. Moradon ticaret pazarının bitmek bilmeyen kalabalığından Eslant'ın devasa boss zindanlarına, Delos kalesinin kuşatma savaşlarından (Castle Siege War) iki ırkın krallarının seçildiği diplomatik oylamalara kadar yaşayan ve nefes alan devasa bir ekonomi hüküm sürer.",
      "Knight Online'ın asıl kalbi ise iki ırkın sınırlarının kesiştiği Ronark Land (Colony Zone) topraklarında atar. Karşı ırkın oyuncularını alt ederek kazanılan Ulusal Puanlar (National Points / NP), klan pelerinlerinin rengini belirlerken Lunar Savaşı'nda açılan kapılar mağlup ırkın başkentinin yağmalanmasına kadar varır. 'Town' çekme refleksleri, can potu zamanlamaları ve gece yarıları yankılanan savaş boruları; Knight Online'ı rekabetçi PvP kültürünün zirvesine yerleştirmiştir."
    ]
  },

  "League of Legends": {
    altBaslik: "Runeterra Kıtası, Rün Savaşları ve Kırık Diyarlar",
    bolumBasligi: "Kadim Büyü Çağı: Dünyanın Dokusunu Parçalayan Güç",
    paragrafBasligi: "Demacia'dan Ionia'ya, Shurima Çöllerinden Hiçlik'in Karanlığına",
    sadeMod: true,
    paragraflar: [
      "League of Legends; kadim yaratılış enerjileriyle yoğrulmuş Runeterra gezegeninde geçen, binlerce yıllık büyülü çatışmaların ve ideolojik savaşların destanıdır. Dünyanın kaderi, bir zamanlar gerçekliğin dokusunu kontrol eden 'Dünya Rünleri'nin (World Runes) açgözlü faniler tarafından silah olarak kullanılmasıyla mühürlenmiştir. Rün Savaşları adı verilen bu küresel felaket; kıtaları ikiye yarmış, medeniyetleri buharlaştırmış ve Runeterra'yı neredeyse yok oluşun eşiğine getirmiştir. Bugün bile büyücü Ryze, dünyayı korumak için kalan son rünleri toplayıp mühürlemek üzere kıtayı arşınlamaktadır.",
      "Felaketin ardından dünya derin sınırlarla ve bambaşka hayat felsefeleriyle bölünmüştür: Büyüyü mutlak bir tehdit olarak görüp petrisit (büyü emici taş) duvarların ardına sığınan katı monarşi Demacia; gücün, iradenin ve acımasız yayılmacılığın tek kural olduğu askeri imparatorluk Noxus; ruhlar alemiyle dengede yaşayan, doğanın büyüyle nefes aldığı ancak Noxus işgaliyle masumiyetini kaybeden mistik First Lands (İlk Diyarlar) Ionia; kumların altında yatan Yükselmiş (Ascended) tanrı-savaşçıların kadim anavatanı Shurima; teknolojiyi kimyasal dehşet ve hextech mucizeleriyle harmanlayan ikiz şehirler Piltover ve Zaun; ve donmuş tundralarında yarı tanrıların hüküm sürdüğü acımasız Freljord.",
      "Ancak krallıkların birbirleriyle olan nüfuz mücadeleleri, Runeterra'yı bekleyen asıl kozmik tehditlerin yanında bir gölgeden ibarettir. Evrenin altındaki karanlık boyut olan Hiçlik'in (The Void) gerçekliği yutmak üzere açtığı devasa çatlaklar, Targon Dağı'nın göksel Suretleri (Aspects), silahlarına hapsedilmiş düşmüş savaşçılar olan Darkinler ve Gölge Adalar'ın kara sisi; Runeterra'yı yaşayan, sürekli çalkalanan ve her köşesinde destanlar yazılan sonsuz bir efsaneler sahnesine çevirir."
    ]
  },

  "Valorant": {
    altBaslik: "İlk Işık Felaketi, Radyanit Gücü ve Çift Dünya Savaşı",
    bolumBasligi: "2039 Yakın Gelecek: Alfa ve Omega Dünyalarının Çarpışması",
    paragrafBasligi: "VALORANT Protokolü: Yükselen Radyantlar ve Boyutsal Tehdit",
    sadeMod: true,
    paragraflar: [
      "2039 yılında Dünya, tarihe 'İlk Işık' (First Light) olarak geçecek küresel ve açıklanamayan bir kozmik enerji dalgasıyla sarsılır. Bu olayın hemen ardından yerkürenin dört bir yanında, fizik kurallarını altüst eden, muazzam bir temiz enerji ve teknolojik potansiyel barındıran 'Radyanit' (Radianite) adlı yabancı bir element ortaya çıkar. Radyanit maddesine maruz kalan bazı insanlar ise biyolojik mutasyonlar geçirerek doğaüstü elementleri, uzay-zamanı ve yaşam enerjisini kontrol edebilen 'Radyant'lara dönüşür.",
      "Krallıkların ve geleneksel hükümetlerin zayıflamasıyla birlikte Kingdom Corporation adlı küresel mega-şirket, dünyadaki Radyanit madenlerinin neredeyse tamamını tekeline alarak şehirleri dönüştürmeye başlar. Ancak asıl tehlike, gökyüzünde beliren boyutsal yarıklardan gelir: Kendi kaynakları tükenen paralel bir evren olan 'Omega Dünyası' (Earth-2), bizim dünyamız olan 'Alfa Dünyası'nın Radyanit rezervlerini çalmak için ışınlanma cihazları (Spike) ile yıkıcı baskınlar düzenlemeye başlar. Jett'in Omega kopyasının Venedik'i havaya uçurması gibi olaylar (Ascent), Radyantların küresel kamuoyunda birer tehdit olarak algılanmasına yol açar.",
      "Bu boyutsal istilayı durdurmak amacıyla dünyanın en yetenekli askerlerinden ve güçlü Radyantlarından oluşan çok uluslu, gizli 'VALORANT Protokolü' kurulur. Brimstone ve Viper'ın liderliğindeki ajanlar; ruh enerjisiyle yaşayan Reyna'nın sınır tanımaz gücünden, Radyantların insanlığı yok ettiği alternatif bir gelecekten zamanda geriye gelen savaş robotu KAY/O'nun uvertürlerine kadar uzanan bu örtülü savaşta hem kendi paralel kopyalarıyla yüzleşmek hem de gezegenin son enerji kaynağını korumak zorundadır."
    ]
  },
};

 function detaySayfasiniYukle() {
  const detailTitle = document.getElementById("detailTitle");
  if (!detailTitle) return;

  const params = new URLSearchParams(window.location.search);
  const secilenAd = params.get("oyun") || "Red Dead Redemption 2";
  const oyun = oyunlar.find(o => o.baslik === secilenAd) || oyunlar[0];
  const temizAd = oyun.baslik.replace(/\(.*?\)/g, "").trim().toLowerCase();
    const ozelHikaye =
      ayrintiHikayeler[oyun.baslik] ||
      Object.entries(ayrintiHikayeler).find(([key]) => {
        const temizKey = key.replace(/\(.*?\)/g, "").trim().toLowerCase();
        return (
          key.toLowerCase() === oyun.baslik.toLowerCase() ||
          temizKey === temizAd ||
          temizAd.includes(temizKey)
        );
      })?.[1];

  // Sayfa başlığı ve üst başlık
  document.title = `${oyun.baslik} - OyunWiki`;
  detailTitle.textContent = ozelHikaye
    ? `${oyun.baslik}: ${ozelHikaye.altBaslik}`
    : oyun.baslik;

  // Banner görseli
  const detailImage = document.getElementById("detailImage");
  if (detailImage) {
    detailImage.src = oyun.gorsel;
    detailImage.alt = `${oyun.baslik} Görseli`;
  }

  // Meta satırı
  const detailMeta = document.querySelector(".detail-meta");
  if (detailMeta) {
    detailMeta.innerHTML = `
      <span>Tür: ${oyun.tur}</span>
      <span>•</span>
      <span>Çıkış: ${oyun.yil}</span>
      <span>•</span>
      <span>Puan: ★ ${oyun.puan} / 10</span>
    `;
  }

  // Ön tanım
  const detailIntro = document.getElementById("detailIntro");
  if (detailIntro) {
    detailIntro.innerHTML = `<p>${(ozelHikaye && ozelHikaye.onTanim) ? ozelHikaye.onTanim : oyun.ozet}</p>`;
  }

  // Hikaye bölümü
  const sectionTitle = document.getElementById("detailSectionTitle");
  const storyBody = document.getElementById("detailStoryBody");
  if (sectionTitle && storyBody) {
    if (ozelHikaye) {
      sectionTitle.textContent = ozelHikaye.bolumBasligi;
      storyBody.innerHTML = ozelHikaye.paragraflar.map(p => `<p>${p}</p>`).join("");
    } else {
      sectionTitle.textContent = `${oyun.baslik} Hikaye Özeti`;
      storyBody.innerHTML = `
        <p>${oyun.ozet}</p>
        <p>Bu oyunun bölüm bazlı ayrıntılı anlatısı ve karakter profilleri OyunWiki arşivi için hazırlanmaktadır.</p>
      `;
    }
  }

  // Karakterler bölümü
  const charactersContainer = document.getElementById("detailCharacters");
  if (charactersContainer && ozelHikaye && ozelHikaye.karakterler) {
    charactersContainer.innerHTML = ozelHikaye.karakterler
      .map(k => `
        <div class="character-card">
          ${k.resim ? `
            <div class="character-img-wrapper">
              <img src="${k.resim}" alt="${k.ad}" onerror="this.onerror=null; this.parentElement.style.display='none';">
            </div>
          ` : ""}
          <div class="character-info">
            <h3>${k.ad}</h3>
            ${k.rol ? `<span class="character-role">${k.rol}</span>` : ""}
            <p>${k.aciklama}</p>
          </div>
        </div>
      `)
      .join("");
  }

  // Spoiler metni ve butonu
  const spoilerParagraf = document.querySelector("#spoilerTextBox p") || document.querySelector("#spoilerContent p");
  if (spoilerParagraf && ozelHikaye && ozelHikaye.spoiler) {
    spoilerParagraf.innerHTML = ozelHikaye.spoiler;
  }

  const spoilerToggle = document.getElementById("spoilerToggle");
  const spoilerTextBox = document.getElementById("spoilerTextBox");
  if (spoilerToggle && spoilerTextBox) {
    spoilerTextBox.style.removeProperty("display");
    spoilerToggle.addEventListener("click", () => {
      spoilerTextBox.style.removeProperty("display");
      const acikMi = spoilerTextBox.classList.toggle("is-open");
      spoilerToggle.textContent = acikMi ? "İçeriği Gizle" : "İçeriği Göster";
    });
  }

// Oyuna özel tema rengini uygula
    if (oyun.tema) {
      document.documentElement.style.setProperty("--accent-color", oyun.tema.vurgu);
      if (oyun.tema.gradyan) {
        document.documentElement.style.setProperty("--accent-gradient", oyun.tema.gradyan);
      }
    }

    // Sade Mod Kontrolü (Fonksiyonun içinde!)
    const charactersSection = document.getElementById("charactersSection");
    const spoilerSection = document.getElementById("spoilerSection");

    if (ozelHikaye && ozelHikaye.sadeMod) {
      if (charactersSection) charactersSection.style.display = "none";
      if (spoilerSection) spoilerSection.style.display = "none";
    } else {
      if (charactersSection) charactersSection.style.removeProperty("display");
      if (spoilerSection) spoilerSection.style.removeProperty("display");
    }
  }
detaySayfasiniYukle();
function kapakScrollEfektiniBaslat() {
  const coverMedia = document.querySelector(".cover-media");
  const coverContent = document.querySelector(".cover-content");
  const coverHero = document.getElementById("coverHero");
  if (!coverMedia || !coverHero) return;

  function guncelle() {
    const heroHeight = coverHero.offsetHeight || window.innerHeight;
    const scrollY = window.scrollY || window.pageYOffset;
    const oran = Math.min(Math.max(scrollY / (heroHeight * 0.75), 0), 1);

    const opacity = (1 - oran).toFixed(3);
    const scale = (1 + oran * 0.05).toFixed(3);
    const translateY = Math.round(oran * 45);

    coverMedia.style.setProperty("--cover-opacity", opacity);
    coverMedia.style.setProperty("--cover-scale", scale);
    coverMedia.style.setProperty("--cover-translate", `${translateY}px`);

    if (coverContent) {
      coverContent.style.opacity = opacity;
    }
  }

  window.addEventListener("scroll", guncelle, { passive: true });
  guncelle();

  const blocks = document.querySelectorAll(".reveal-block");
  if ("IntersectionObserver" in window && blocks.length > 0) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    blocks.forEach(b => observer.observe(b));
  } else {
    blocks.forEach(b => b.classList.add("is-visible"));
  }
}

kapakScrollEfektiniBaslat();
// ============================================================
// 9. Tartışmalar & Yorum Sistemi (localStorage)
// ============================================================
const varsayilanTartismalar = [
  {
    id: 1,
    oyun: "Red Dead Redemption 2",
    yazar: "DutchPlan",
    baslik: "Chapter 4'ten sonra kamptaki atmosfer neden bu kadar değişiyor?",
    icerik: "Saint Denis olaylarıyla birlikte güvenin kırılması ve hikayenin dramatik tonunun sertleşmesi sence en iyi hangi sahnede hissediliyor?",
    tarih: "Bugün",
    yorumlar: [
      { yazar: "ArthurFan", metin: "Camp içindeki diyalogların gerginleşmesi ve Hosea'nın yokluğu en net kırılma noktası bence." }
    ]
  },
  {
    id: 2,
    oyun: "Detroit: Become Human",
    yazar: "KaraWalker",
    baslik: "Androidlerin bilinç kazanması kod hatası mı yoksa gerçek uyanış mı?",
    icerik: "Connor ve Markus kararlarında yazılım sınırlarını aşan anların altında sence ne yatıyor?",
    tarih: "Dün",
    yorumlar: []
  },
  {
    id: 3,
    oyun: "Red Dead Redemption 2",
    yazar: "OutlawVanDerLinde",
    baslik: "Arthur Morgan'ın Kurtuluşu (Redemption) Gerçekten Mümkün müydü?",
    icerik: "Arthur'un son anlarında John ve ailesi için yaptığı fedakarlıklar geçmişte işlediği günahları silmeye yeter mi, yoksa sadece vicdanını rahatlatma çabası mıydı?",
    tarih: "Dün",
    yorumlar: [
      { yazar: "HighHonorArthur", metin: "Önemli olan geçmişi silebilmek değil, yolun sonunu gördüğünde doğru olanı seçebilme cesaretiydi." },
      { yazar: "JohnMarston1899", metin: "John'a 'Ardana bakma ve koş' dediği an zaten borcunu fazlasıyla ödemişti." }
    ]
  },
  {
    id: 4,
    oyun: "Dying Light 2 Stay Human",
    yazar: "VilledorRunner",
    baslik: "Barış Muhafızları (PK) mı, Hayatta Kalanlar (Survivors) mı?",
    icerik: "Şehrin su kulelerini ve trafolarını devrederken militarist ama düzenli PK'leri mi tercih ettiniz, yoksa özgürlükçü ama kaotik sivilleri mi?",
    tarih: "2 gün önce",
    yorumlar: [
      { yazar: "AidenCaldwell", metin: "PK tatar yayı veriyor diye herkes oraya kayıyor ama hikaye olarak Frank ve siviller çok daha insani." },
      { yazar: "Nightrunner_Jack", metin: "Zombi kıyametinde demokrasi aramak intihardır, düzeni sadece disiplin sağlar." }
    ]
  },
  {
    id: 5,
    oyun: "The Last of Us Part I",
    yazar: "FireflyRebel",
    baslik: "Hastane Finalinde Joel'un Kararı Haklı mıydı?",
    icerik: "İnsanlığın olası tek aşı umudunu hiçe sayıp Ellie'yi kurtarmak bencilce bir sevgi mi, yoksa bir babanın verebileceği tek insani tepki mi?",
    tarih: "3 gün önce",
    yorumlar: [
      { yazar: "MillerJoel", metin: "Dünyayı kurtarmak Ellie'nin hayatına mal olacaksa batsın öyle dünya, kesinlikle haklıydı." },
      { yazar: "MarleneLeader", metin: "Aşı garantisi bile yokken bir çocuğu uyandırmadan ameliyata almak doktorların en büyük hatasıydı." }
    ]
  },
  {
    id: 6,
    oyun: "Bully",
    yazar: "JimmyHopkins34",
    baslik: "Bully En İyisi mi?",
    icerik: "Sizce Bully, Rockstar'ın çıkardığı en iyi oyun olabilir mi? Evet rakamsal olarak RDR2, GTA 5 falan daha iyi ama böyle bir okul oyununu kimse yapamadı.",
    tarih: "4 gün önce",
    yorumlar: [
      { yazar: "ArthurBaba0", metin: "Bence RDR2'den daha iyi bir Rockstar oyunu yok. Ama senin dediğin gibi de tartışılabilir." },
      { yazar: "Dijkstra_Spy", metin: "Keşke Bully 2 gelse... Cidden böyle bir okul oyunu yapılmadı oyun aleminde. En iyisi mi bilemem ama eşi benzeri yok." }
    ]
  },
  {
    id: 7,
    oyun: "God of War",
    yazar: "MimirTheSmartest",
    baslik: "Kratos'un Geçmişini Saklaması Atreus İçin Doğru Bir Karar mıydı?",
    icerik: "Kratos Olimpos'ta yaptıklarını Atreus'tan uzun süre sakladı. Bu çocuğu korudu mu, yoksa tanrı olduğunu anladığında yaşadığı kibri daha da mı körükledi?",
    tarih: "5 gün önce",
    yorumlar: [
      { yazar: "SpartanGhost", metin: "Kratos kendi canavarından korkuyordu, oğluna da aynı lanetin geçmesini istememesi çok anlaşılır." },
      { yazar: "Freya_Vanir", metin: "Sırlar sadece zehirler. Atreus gerçekleri öğrendiğinde az kalsın yolunu tamamen kaybediyordu." }
    ]
  }
];

function tartismalariGetir() {
  const kayitli = localStorage.getItem("oyunwiki_tartismalar");
  if (!kayitli) {
    localStorage.setItem("oyunwiki_tartismalar", JSON.stringify(varsayilanTartismalar));
    return [...varsayilanTartismalar];
  }
  return JSON.parse(kayitli);
}

function tartismalariKaydet(liste) {
  localStorage.setItem("oyunwiki_tartismalar", JSON.stringify(liste));
}

function tartismaSayfasiniBaslat() {
  const form = document.getElementById("discussionForm");
  const listeAlani = document.getElementById("discussionsList");
  if (!listeAlani) return;
  const oyunSecimi = document.getElementById("discGame");
  const filtreSecimi = document.getElementById("discFilterGame");

  // Eksik ID kontrolü
  if (!listeAlani) return;

  // Oyun listesini select kutularına doldur
  if (typeof oyunlar !== "undefined" && Array.isArray(oyunlar)) {
    if (oyunSecimi && oyunSecimi.options.length <= 1) {
      oyunlar.forEach(oyun => {
        const opt = document.createElement("option");
        opt.value = oyun.baslik;
        opt.textContent = oyun.baslik;
        oyunSecimi.appendChild(opt);
      });
    }

    if (filtreSecimi && filtreSecimi.options.length <= 1) {
      oyunlar.forEach(oyun => {
        const opt = document.createElement("option");
        opt.value = oyun.baslik;
        opt.textContent = oyun.baslik;
        filtreSecimi.appendChild(opt);
      });
    }
  }

  function listeyiCiz() {
    const tumKonular = tartismalariGetir();
    const seciliOyun = filtreSecimi ? filtreSecimi.value : "hepsi";

    // "hepsi", boş string veya tanımsızsa tüm konuları listele
    const filtrelenmis = (!seciliOyun || seciliOyun === "hepsi" || seciliOyun === "Tüm Oyunlar")
      ? tumKonular
      : tumKonular.filter(k => k.oyun === seciliOyun);

    if (!filtrelenmis || filtrelenmis.length === 0) {
      listeAlani.innerHTML = `<p style="color: #94a3b8; text-align: center; padding: 2rem;">Bu filtreye uygun tartışma bulunamadı.</p>`;
      return;
    }

    listeAlani.innerHTML = filtrelenmis.map(konu => {
      const yorumlar = Array.isArray(konu.yorumlar) ? konu.yorumlar : [];
      return `
        <article class="thread-card" style="margin-bottom: 1.5rem; background: #161b26; padding: 1.25rem; border-radius: 8px; border: 1px solid #232b3e;">
          <div class="thread-meta-top" style="display: flex; gap: 0.5rem; font-size: 0.85rem; margin-bottom: 0.5rem; color: #38bdf8;">
            <span class="thread-game-tag"><strong>${konu.oyun}</strong></span>
            <span style="color: #64748b;">•</span>
            <span class="thread-author-info" style="color: #94a3b8;">${konu.yazar} • ${konu.tarih}</span>
          </div>
          <h3 class="thread-title" style="margin: 0 0 0.5rem 0; color: #f8fafc; font-size: 1.15rem;">${konu.baslik}</h3>
          <p class="thread-body" style="color: #cbd5e1; font-size: 0.95rem; line-height: 1.5; margin: 0 0 1rem 0;">${konu.icerik}</p>

          <div class="replies-box" style="border-top: 1px solid #232b3e; padding-top: 0.75rem;">
            <div style="font-size: 0.85rem; color: #94a3b8; margin-bottom: 0.5rem;">Yorumlar (${yorumlar.length})</div>
            ${yorumlar.map(y => `
              <div class="reply-item" style="font-size: 0.9rem; margin-bottom: 0.35rem; color: #e2e8f0;">
                <strong style="color: #38bdf8;">${y.yazar}:</strong> <span>${y.metin}</span>
              </div>
            `).join("")}

            <form class="reply-form" data-id="${konu.id}" style="display: flex; gap: 0.5rem; margin-top: 0.75rem;">
              <input type="text" class="reply-author" placeholder="Adınız" required style="width: 25%; padding: 0.4rem; background: #0f172a; border: 1px solid #334155; color: #fff; border-radius: 4px;">
              <input type="text" class="reply-text" placeholder="Yorum yaz..." required style="flex: 1; padding: 0.4rem; background: #0f172a; border: 1px solid #334155; color: #fff; border-radius: 4px;">
              <button type="submit" style="padding: 0.4rem 0.8rem; background: #38bdf8; border: none; border-radius: 4px; font-weight: 600; cursor: pointer;">Yanıtla</button>
            </form>
          </div>
        </article>
      `;
    }).join("");

    // Yorum event listener bağlama
    document.querySelectorAll(".reply-form").forEach(rForm => {
      rForm.addEventListener("submit", e => {
        e.preventDefault();
        const konuId = Number(rForm.dataset.id);
        const yazar = rForm.querySelector(".reply-author").value.trim();
        const metin = rForm.querySelector(".reply-text").value.trim();
        const guncel = tartismalariGetir();
        const hedef = guncel.find(item => item.id === konuId);

        if (hedef && yazar && metin) {
          if (!Array.isArray(hedef.yorumlar)) hedef.yorumlar = [];
          hedef.yorumlar.push({ yazar, metin });
          tartismalariKaydet(guncel);
          listeyiCiz();
        }
      });
    });
  }

  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const yeniKonu = {
        id: Date.now(),
        oyun: oyunSecimi ? oyunSecimi.value : "Genel",
        yazar: (document.getElementById("discAuthor")?.value || "Anonim").trim(),
        baslik: (document.getElementById("discTitle")?.value || "").trim(),
        icerik: (document.getElementById("discBody")?.value || "").trim(),
        tarih: "Az önce",
        yorumlar: []
      };

      const liste = tartismalariGetir();
      liste.unshift(yeniKonu);
      tartismalariKaydet(liste);
      form.reset();
      listeyiCiz();
    });
  }

  if (filtreSecimi) {
    filtreSecimi.addEventListener("change", listeyiCiz);
  }

  listeyiCiz();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", tartismaSayfasiniBaslat);
} else {
  tartismaSayfasiniBaslat();
}