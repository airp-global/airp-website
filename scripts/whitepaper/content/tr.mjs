export default {
  lang: 'tr',
  file: 'AIRP-Global-Whitepaper-TR.pdf',
  version: 'Sürüm 3.0', date: 'Aralık 2026',
  header: 'AIRP Global — Whitepaper',
  cover: {
    kicker: 'WHITEPAPER · SÜRÜM 3.0',
    title: ['', 'Küresel', 'Havalimanı Ekonomisine Güç Veriyoruz'],
    lead: 'Havalimanı ticareti için kurumsal düzeyde blokzincir altyapısı: BNB Smart Chain üzerinde sorunsuz ödemeler, birleşik sadakat ve zincir üstü mutabakat.',
    facts: [['Ağ', 'BSC (BEP-20)'], ['Toplam arz', '1,000,000,000 AIRP'], ['Ön satış', '1 Ocak 2027']],
  },
  contents: 'İçindekiler',
  official: 'Bu whitepaper’ın tek resmî sürümü www.airpglobal.com adresinde yayımlanır',
  monthLabel: 'TGE’den itibaren ay',

  summary: {
    title: 'Yönetici Özeti',
    lead: 'AIRP Global, havalimanı ekonomisinde ödeme, sadakat ve mutabakat için tek bir zincir üstü katman kuruyor. Proje, BNB Smart Chain üzerinde BEP-20 standardında bir fayda tokenidir.',
    body: [
      'Havalimanı ticareti birbirinden kopuk sistemlerle işliyor. Her işletme kendi ödeme terminallerini kullanıyor, her sadakat programı kendi içine kapalı ve her sınır ötesi mutabakat birden fazla aracıdan geçiyor. AIRP bu parçalı yapının yerine yolcuların, işletmelerin ve havalimanlarının ortak kullanabileceği tek bir protokol getiriyor.',
      'Protokol dört katmandan oluşur: ödeme altyapısı, ödül katmanı, mutabakat motoru ve kullanıcı cüzdanı. AIRP tokeni bu katmanları birbirine bağlayan mutabakat varlığı ve teşvik birimidir.',
    ],
    snapshot: 'Proje Özeti',
    facts: [
      ['Sektör', 'Havalimanı ticaret altyapısı'], ['Ağ', 'BNB Smart Chain (BEP-20)'],
      ['Toplam arz', '1,000,000,000 AIRP — sabit'], ['Ana modüller', 'Ödeme · Ödül · Mutabakat · Cüzdan'],
      ['İlk odak', 'Havalimanı çevresindeki işletmeler'], ['Ön satış', '1 Ocak 2027 · 00:00 UTC+3'],
    ],
    kpis: [['$0.005', 'Ön satış fiyatı'], ['$0.008', 'Listeleme fiyatı'], ['150M', 'Ön satış tahsisi'], ['<3s', 'İşlem hızı'], ['50+', 'Hedeflenen havalimanı']],
  },

  market: {
    title: 'Pazar Fırsatı',
    lead: 'Havalimanı ticareti büyük, küresel ve yapısal olarak parçalı bir pazar.',
    stats: [['$220B+', 'Havalimanı perakende pazarı', 'Küresel yıllık gelir'], ['4.8B', 'Yıllık yolcu', 'Küresel hava yolcusu']],
    gapsTitle: 'Yapısal boşluklar',
    gaps: [
      ['Parçalı ödemeler', 'İşletmeler farklı para birimlerini ve yöntemleri kabul etmek için birden fazla ödeme terminali kullanıyor. Bu da işletme maliyetini artırıyor ve her işlemi yavaşlatıyor.'],
      ['Kopuk sadakat programları', 'Sadakat programları birbirinden bağımsız çalışıyor. Yolcular havayolu, mağaza ve hizmet sağlayıcılardan kazandıkları ödülleri birleştiremiyor.'],
      ['Mutabakat sürtünmesi', 'Sınır ötesi mutabakat birden fazla aracıdan geçiyor. İşletmeler paralarına geç ulaşıyor ve ek maliyete katlanıyor.'],
      ['Sınırlı birlikte çalışabilirlik', 'Veri alışverişi için ortak bir standart yok. Bu yüzden ekosistem genelinde entegre hizmetler kurmak zor.'],
    ],
  },

  architecture: {
    title: 'Çözüm Mimarisi',
    lead: 'Dört katman, tek protokol. AIRP ödemeyi, sadakati ve mutabakatı tek bir zincir üstü altyapıda birleştirir.',
    layers: [
      ['Ödeme Altyapısı', 'İşlem katmanı', 'Havalimanı işletmelerinde 3 saniyenin altında zincir üstü işlem. AIRP, BNB, USDT ve USDC kabul edilir.'],
      ['Ödül Katmanı', 'Teşvik katmanı', 'Programlanabilir sadakat ödülleri, işlem onaylandığı anda akıllı sözleşme ile dağıtılır.'],
      ['Mutabakat Motoru', 'Uzlaştırma katmanı', 'Gerçek zamanlı zincir üstü mutabakat: 2–5 günlük banka takası yerine aynı blokta kesinlik.'],
      ['Kullanıcı Cüzdanı', 'Arayüz katmanı', 'Tüm entegre işletmelerdeki bakiye, ödül ve işlem geçmişi tek bir panelde.'],
    ],
    forTitle: 'Kime hizmet eder',
    for: [
      ['Yolcular', 'Tek cüzdan, entegre sadakat, sorunsuz ödeme.'],
      ['İşletmeler', 'Zincir üstü mutabakat, daha düşük ücret, daha kolay uzlaştırma.'],
      ['Havalimanları', 'Entegre bir ticaret katmanı, daha verimli perakende, ölçeklenebilir altyapı.'],
    ],
    compareTitle: 'AIRP ve geleneksel sistemler',
    compareHead: ['Özellik', 'AIRP Global', 'Geleneksel sistem'],
    compare: [
      ['Mutabakat hızı', '< 3 saniye', '2–5 iş günü'],
      ['İşlem ücreti', 'İşlem başına < $0.01', '%2,5 – %4,5'],
      ['Sadakat programları', 'İşletmeler arasında birleşik', 'Kopuk, uyumsuz'],
      ['Şeffaflık', 'Zincir üstü, herkese açık', 'Kapalı, merkezî'],
      ['Aracılar', 'Yok (doğrudan sözleşmeye)', '3–5 aracı banka'],
    ],
  },

  utility: {
    title: 'Token Kullanımı',
    lead: 'AIRP ekosistemin ekonomik motorudur: işletmelerin mutabakat yaptığı varlık, ödüllerin ödendiği birim ve katılımcıları ortak hedefte buluşturan stake aracı.',
    cols: [
      ['İşlem ve mutabakat', ['İşletme mutabakat varlığı', 'İşletmeler arası likidite', 'Zincir üstü işlem', 'Daha az aracı']],
      ['Teşvik ve staking', ['Sadakat ödülü dağıtımı', 'İşletme teşvik kampanyaları', 'Topluluk staking’i', 'Erken ekosistem aktivasyonu']],
      ['Büyüme ve uyum', ['Ağ genişleme teşvikleri', 'Stratejik ortaklıklar', 'Gelecekteki yönetişim çerçevesi', 'Altyapının ölçeklenmesi']],
    ],
    mechTitle: 'Kullanım mekanizması',
    mech: 'AIRP talebi; işletme mutabakat akışlarına, kullanıcı işlemlerine ve staking katılımına bağlıdır. Ekosistemdeki işlem hacmi büyüdükçe tokenin kullanımı da büyür. Sabit arz sınırı kıtlığı destekler; satılmayan ön satış tokenleri yakılır.',
  },

  tokenomics: {
    title: 'Tokenomics',
    lead: '1 milyar AIRP, kalıcı olarak sabit. Dağılım akıllı sözleşmeyle güvence altındadır ve şeffaf vesting takvimleriyle serbest bırakılır.',
    supplyLabel: 'Toplam arz — üst sınır',
    supplyNote: 'Bir daha asla ek basım yapılmaz. Akıllı sözleşmeyle güvence altında.',
    head: ['Kategori', 'Pay', 'Miktar'],
    items: ['Ön Satış', 'Ekosistem Geliştirme', 'Likidite', 'Pazarlama ve Ortaklıklar', 'Ekip (vesting’li)', 'Staking Ödülleri', 'Stratejik Rezerv'],
    total: 'Toplam',
  },

  presale: {
    title: 'Ön Satış Yapısı',
    lead: 'Ön satış, erken destekçilere $0.008 fiyatla yapılacak halka açık listelemeden önce AIRP’yi $0.005 fiyatla alma imkânı verir. Toplam arzın %15’i ile sınırlıdır.',
    head: ['Parametre', 'Detay'],
    rows: [
      ['Ağ', 'BSC (BEP-20)'], ['Başlangıç', '1 Ocak 2027 · 00:00 UTC+3'], ['Süre', '30 gün ya da tahsis tükenene kadar'],
      ['Tahsis', '150,000,000 AIRP (arzın %15’i)'], ['Ön satış fiyatı', '$0.005'], ['Listeleme fiyatı', '$0.008 (PancakeSwap)'],
      ['Hedef', '$750,000'], ['Minimum / maksimum', 'Cüzdan başına $50 / $5,000'], ['Kabul edilenler', 'BNB · USDT (BEP-20) · USDC (BEP-20)'],
      ['Token teslimi', 'TGE’de %25 + 4 ayda doğrusal %75'], ['Satılmayan tokenler', 'TGE’de kalıcı olarak yakılır'],
    ],
    stepsTitle: 'Nasıl katılınır',
    steps: [
      ['Cüzdanını bağla', 'BNB Smart Chain üzerinde MetaMask, Trust Wallet ya da herhangi bir WalletConnect v2 cüzdanı.'],
      ['Ödeme yöntemini seç', 'BNB, USDT ya da USDC. $50 ile $5,000 arasında bir tutar gir.'],
      ['İşlemi onayla', 'Cüzdanında onayla. Tokenler otomatik olarak vesting sözleşmesine kilitlenir.'],
      ['TGE’de talep et', 'TGE’de %25 açılır. Kalan %75 dört ay boyunca aylık olarak açılır.'],
    ],
    notice: 'Ön satış sözleşme adresi lansmanda yalnızca airpglobal.com üzerinden yayımlanacaktır. 1 Ocak 2027’den önce fon göndermeyin ve yalnızca kaybetmeyi göze alabileceğiniz tutarla katılın.',
  },

  vesting: {
    title: 'Vesting Takvimi',
    lead: 'Kilit açılışları zamana yayılır. Böylece her grup ağın uzun vadeli başarısıyla aynı hedefte kalır ve tek bir açılış piyasayı sarsamaz.',
    rows: [
      ['Ön Satış', 'TGE’de %25 + 4 ayda doğrusal %75'],
      ['Ekosistem', '24 ay doğrusal vesting'],
      ['Likidite', 'Üçüncü taraf kilitleyicide 12 ay kilit, ardından kademeli açılış'],
      ['Pazarlama', '12 ay doğrusal vesting'],
      ['Ekip', '6 ay bekleme (cliff) + 18 ay doğrusal vesting'],
      ['Staking', '36 ay doğrusal dağıtım'],
      ['Rezerv', 'Yalnızca çoklu imzalı yönetişim oylamasıyla açılır'],
    ],
    legend: ['Doğrusal açılış', 'Kilitli / bekleme', 'TGE’de açılır', 'Yönetişim kontrolünde'],
    enforceTitle: 'Akıllı sözleşmeyle güvence altında',
    enforce: 'Tüm vesting takvimleri, denetlenmiş ve kanıtlanmış yapılar üzerine kurulu değiştirilemez akıllı sözleşmelerle uygulanır. Hiçbir manuel müdahale bir açılışı hızlandıramaz ve her vesting sözleşmesi zincir üstünde herkes tarafından doğrulanabilir.',
    chartNote: 'Takvim, Token Oluşturma Etkinliği’nden (TGE) itibaren gösterilmiştir.',
  },

  treasury: {
    title: 'Hazine Politikası',
    lead: 'Hazine kurumsal uygulamaları izler: yayımlanmış bir dağılım politikası, çoklu imza kontrolü ve zincir üstü görünürlük.',
    fundsTitle: 'Fonların kullanımı',
    funds: [['Geliştirme', 30], ['Likidite', 20], ['Güvenlik', 15], ['Ortaklıklar', 15], ['Operasyon', 10], ['Topluluk', 10]],
    controlsTitle: 'Yönetişim kontrolleri',
    controls: [
      'Bağımsız imzacılarla 3/5 çoklu imza şartı — tek bir kontrol noktası yok',
      'Büyük transferlerde 48 saatlik gecikme; topluluğa inceleme süresi tanır',
      'Aylık hazine raporları ve üç ayda bir denetim',
      'Her tahsisin zincir üstünde gerçek zamanlı takibi',
      'Acil durum rezervi yalnızca çoklu imzalı yönetişim oylamasıyla yeniden dengelenebilir',
    ],
  },

  technical: {
    title: 'Teknik Mimari',
    lead: 'AIRP, güvenliği ve ölçeklenebilirliği temel ilke kabul eden, kendini kanıtlamış bir altyapı üzerine kurulur.',
    flow: ['Kullanıcı cüzdanı', 'Ön satış sözleşmesi', 'Talep ve vesting', 'Hazine', 'Likidite havuzu'],
    blocks: [
      ['Temel altyapı', ['BNB Smart Chain üzerinde (BEP-20)', 'Düşük işlem ücreti', 'Yüksek işlem kapasitesi', 'EVM uyumluluğu']],
      ['Token standardı ve arz', ['BEP-20 uyumlu sözleşme', 'Sabit arz: 1,000,000,000 AIRP', 'Dağıtımdan sonra basım fonksiyonu yok', 'Gizli enflasyon yok']],
      ['Akıllı sözleşme çerçevesi', ['Solidity ^0.8.x', 'Denetlenmiş OpenZeppelin kütüphaneleri', 'ReentrancyGuard ve SafeERC20', 'Durdurulabilir yapı, sahiplik çoklu imzada']],
      ['Ön satış ve vesting mantığı', ['Üst sınır zincir üstünde uygulanır', 'Sözleşmeyle otomatik tahsis', 'TGE’de %25, 4 ayda %75', 'Vesting’e bağlı talep modülü']],
      ['Likidite mimarisi', ['İlk likidite USDT ile eşleştirilir', 'Üçüncü taraf kilitleyicide kilitli', 'En az 12 ay LP kilidi', 'Kademeli likidite genişlemesi']],
      ['Doğrulanabilirlik', ['Tüm fonksiyonlar BscScan’de doğrulanabilir', 'Sözleşme adresi TGE’de yayımlanır', 'Hazine hareketleri zincir üstünde görünür', 'Herkese açık denetim raporu']],
    ],
  },

  deployment: {
    title: 'Yaygınlaştırma Stratejisi',
    lead: 'Dağıtım, işlem yoğunluğunun en yüksek olduğu yerden başlar: havalimanının içindeki ve çevresindeki işletmeler.',
    stages: [
      ['Aşama 1', 'Havalimanı bölgelerindeki perakende ile yiyecek-içecek işletmeleri.'],
      ['Aşama 2', 'Havalimanı hizmet sağlayıcılarına çoklu işletme genişlemesi.'],
      ['Aşama 3', 'Daha geniş ekosistemle entegrasyon: havalimanı otoriteleri, ödeme geçitleri ve işletme SDK’sı.'],
    ],
    focusTitle: 'Birincil hedef segment',
    focus: 'Havalimanı çevresindeki işletmeler yoğun trafikli ve sık işlem gören ortamlardır. Protokolü başlatmak ve ilk likidite ve işlem merkezini kurmak için en doğru yer burasıdır.',
  },

  roadmap: {
    title: 'Yol Haritası',
    lead: 'Akıllı sözleşme temelinden küresel havalimanı ticaret altyapısına uzanan aşamalı bir yol.',
    phases: [
      ['1. Çeyrek 2027', 'Devam ediyor', 'Aşama 1 · Temel ve Ön Satış', ['Akıllı sözleşmenin tamamlanması', 'Güvenlik denetiminin başlatılması', 'Topluluk oluşturma ve beyaz liste', 'Halka açık ön satış — 1 Ocak 2027', 'Token Oluşturma Etkinliği (TGE)']],
      ['2. Çeyrek 2027', 'Yaklaşıyor', 'Aşama 2 · Lansman', ['PancakeSwap listelemesi', 'Staking platformu lansmanı', 'Stratejik ortaklıkların başlatılması', 'İlk havalimanı pilot programı']],
      ['3. Çeyrek 2027', 'Planlandı', 'Aşama 3 · Büyüme', ['Canlı havalimanı operasyonlarının başlaması', 'Tier-2 CEX listeleme başvuruları', 'Performans ve kullanıcı deneyimi iyileştirmeleri', 'B2B havalimanı ortaklıklarının genişlemesi', 'Mobil uygulama beta sürümü']],
      ['4. Çeyrek 2027', 'Vizyon', 'Aşama 4 · Küresel', ['İkinci lokasyon pilotu (uluslararası)', 'Tier-1 CEX listeleme hazırlığı', 'Yönetişimin merkeziyetsizleşmesi (DAO)', 'Zincirler arası köprü', '50+ havalimanı ağı hedefi']],
    ],
    note: 'Takvimler mevcut planlamaya dayalı tahminlerdir; piyasa koşullarına ve ortaklık görüşmelerine göre değişebilir.',
  },

  governance: {
    title: 'Yönetişim',
    lead: 'Ekosistem olgunlaştıkça kontrol, aşamalı olarak çekirdek ekipten topluluğa geçer.',
    now: ['Mevcut yapı', 'Lansman döneminde kararları, erken topluluk üyelerinin ve danışmanların görüşlerini alarak çekirdek ekip verir. Bu, en kritik dönemde hızlı karar almayı sağlar.'],
    next: ['Gelecekteki çerçeve', 'Ekosistem olgunlaştıkça yönetişim merkeziyetsiz bir modele (DAO) geçer. Token sahipleri protokol değişikliklerini, hazine tahsislerini ve stratejik kararları önerir ve oylar.'],
    paramsTitle: 'Önerilen yönetişim parametreleri',
    head: ['Parametre', 'Önerilen değer'],
    params: [['Öneri eşiği', 'Dolaşımdaki arzın %0,5’i'], ['Yeter sayı', 'Dolaşımdaki arzın %10’u'], ['Oylama süresi', '7 gün'], ['Uygulama gecikmesi', 'Onaydan sonra 48 saat']],
    note: 'Tüm parametreler öneri niteliğindedir ve tam merkeziyetsizleşmeden önce topluluk tartışmasıyla değişebilir.',
  },

  security: {
    title: 'Güvenlik ve Riskler',
    lead: 'Güvenlik her katmanın tasarımına dahildir. Riskleri anlamak, sorumlu katılımın bir parçasıdır.',
    checks: [
      ['3/5 çoklu imza', 'Her hazine işlemi 5 bağımsız imzacıdan 3’ünün onayını gerektirir.'],
      ['48 saat zaman kilidi', 'Büyük transferler, topluluk inceleyebilsin diye gecikmeli yapılır.'],
      ['Harici güvenlik denetimi', 'Devam ediyor; herhangi bir CEX listelemesinden önce tamamlanıp herkese açık yayımlanacak.'],
      ['OpenZeppelin kütüphaneleri', 'Tüm fonksiyonlarda ReentrancyGuard ve SafeERC20 içeren denetlenmiş sözleşmeler.'],
      ['Acil durdurma', 'Bir açık tespit edilirse devreye giren, varlıklara el koymayan devre kesici.'],
      ['Zincir üstünde doğrulanabilir', 'Her sözleşme fonksiyonu BscScan’de anlık olarak doğrulanabilir.'],
    ],
    matrixTitle: 'Risk matrisi',
    matrixHead: ['Risk', 'Olasılık', 'Etki', 'Önlem'],
    levels: { high: 'Yüksek', medium: 'Orta' },
    matrix: [
      ['Akıllı sözleşme riski', 'medium', 'high', 'CEX listelemesinden önce harici denetim, denetlenmiş kütüphaneler'],
      ['Piyasa oynaklığı', 'high', 'high', 'Çeşitlendirilmiş likidite, kademeli açılışlar'],
      ['Düzenleyici belirsizlik', 'medium', 'medium', 'Hukuki uyum, yetki alanı analizi'],
      ['Teknolojinin benimsenmesi', 'medium', 'medium', 'Aşamalı dağıtım, işletme teşvikleri'],
    ],
    statementTitle: 'Risk beyanı',
    statement: [
      'Kripto piyasaları çok oynaktır; tokenin değeri önemli ölçüde değişebilir.',
      'Akıllı sözleşmeler denetimlere rağmen keşfedilmemiş açıklar içerebilir.',
      'Düzenleyici değişiklikler bazı ülkelerde projeyi etkileyebilir.',
      'Benimsenme planlanandan uzun sürebilir.',
      'Likidite, özellikle ilk işlem döneminde sınırlı olabilir.',
      'Ağ yoğunluğu işlemleri geciktirebilir.',
      'Özel anahtarın kaybı, fonların geri dönülmez şekilde kaybı demektir.',
      'Yönetişim kararları protokol parametrelerini veya hazine tahsislerini değiştirebilir.',
    ],
    warning: 'AIRP erken aşamada bir projedir ve hedeflerine ulaşamayabilir. Katılımcılar paranın tamamını kaybetme ihtimalini göz önünde bulundurmalı ve yalnızca kaybetmeyi göze alabilecekleri tutarla katılmalıdır.',
  },

  legal: {
    title: 'Yasal Uyarı',
    items: [
      ['Yatırım tavsiyesi değildir', 'Bu whitepaper yalnızca bilgilendirme amaçlıdır. Finansal, yatırım, alım-satım ya da başka herhangi bir türde tavsiye değildir.'],
      ['Teklif veya davet değildir', 'Bu belge herhangi bir token ya da menkul kıymet için satış teklifi veya alım teklifi daveti değildir.'],
      ['Tokenin niteliği', 'AIRP, ekosisteme katılım için bir fayda tokenidir. Hiçbir kuruluşta hisse, sahiplik, kâr hakkı ya da varlıklar üzerinde herhangi bir talep hakkı temsil etmez.'],
      ['Garanti yoktur', 'Token değeri, likiditesi ya da herhangi bir borsada listelenmesi garanti edilmez. Katılımcılar katkılarının tamamını veya bir kısmını kaybedebilir.'],
      ['İleriye dönük beyanlar', 'Bu belge risk ve belirsizlik içeren ileriye dönük beyanlar içerir. Gerçek sonuçlar önemli ölçüde farklı olabilir.'],
      ['Teknoloji riski', 'Blokzincir teknolojisi ve akıllı sözleşmeler; kodlama hataları, güvenlik açıkları, ağ yoğunluğu ve protokol değişiklikleri dahil doğal riskler taşır.'],
      ['Mevzuata uyum', 'Katılımcılar kendi ülkelerindeki yasalara uymaktan kendileri sorumludur.'],
      ['Yetki alanı kısıtlamaları', 'Katılım, Amerika Birleşik Devletleri ve yaptırım uygulanan bölgeler dahil ancak bunlarla sınırlı olmamak üzere bazı ülkelerde kısıtlanabilir.'],
    ],
  },

  channels: {
    title: 'Resmî Kanallar',
    lead: 'Tüm resmî iletişim yalnızca aşağıdaki kanallardan yapılır. Her duyuruyu bu kanallardan doğrulayın.',
    list: [['Web sitesi', 'www.airpglobal.com'], ['X', 'x.com/airpglobal'], ['Telegram', 't.me/airpglobal'], ['E-posta', 'contact@airpglobal.com']],
    contract: ['Akıllı sözleşme adresi', 'Token Oluşturma Etkinliği’nde yalnızca airpglobal.com ve yukarıdaki doğrulanmış kanallarda yayımlanır.'],
    warning: ['Güvenlik uyarısı', 'AIRP Global, resmî duyurular dışında hiçbir airdrop, çekiliş ya da doğrudan cüzdan talebi yapmaz. Özel anahtarınızı veya kurtarma ifadenizi asla kimseyle paylaşmayın.'],
  },

  closing: { title: ['', 'Küresel', 'Havalimanı Ekonomisine Güç Veriyoruz'] },
};
