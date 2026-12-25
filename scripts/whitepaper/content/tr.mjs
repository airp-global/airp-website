export default {
  lang: 'tr',
  file: 'AIRP-Global-Whitepaper-TR.pdf',
  version: 'Sürüm 3.1', date: 'Aralık 2026',
  header: 'AIRP Global — Whitepaper',
  cover: {
    kicker: 'WHITEPAPER · SÜRÜM 3.1',
    title: ['', 'Küresel', 'Havalimanı Ekonomisine Güç Veriyoruz'],
    lead: 'Havalimanı ticareti için kurumsal düzeyde blokzincir altyapısı: BNB Smart Chain üzerinde sorunsuz ödemeler, birleşik sadakat ve zincir üstü mutabakat.',
    facts: [['Ağ', 'BSC (BEP-20)'], ['Toplam arz', '1,000,000,000 AIRP'], ['Ön satış', '1 Ocak 2027']],
  },
  contents: 'İçindekiler',
  official: 'Bu whitepaper’ın tek resmî sürümü www.airpglobal.com adresinde yayımlanır',
  monthLabel: 'TGE’den itibaren ay',

  terms: {
    title: 'Satış Şartları',
    lead: 'AIRP ön satışının temel koşulları tek sayfada. Satın almadan önce lütfen okuyun.',
    items: [
      ['Fiyat ve limitler', 'AIRP başına $0.005, cüzdan başına $50 – $5,000; BNB Smart Chain üzerinde BNB ya da USDT ile. 1 Ocak 2027’den itibaren 30 gün ya da tükenene kadar.'],
      ['Ödemeler nereye gider', 'Ödemeler satın alma anında doğrudan proje cüzdanına aktarılır. Emanet hesabında tutulmaz.'],
      ['İade yoktur', 'Alımlar kesindir. TGE ertelense bile ödemeler iade edilmez.'],
      ['Denetim durumu', 'Sözleşmeler henüz bağımsız denetimden geçmedi. CEX listelemesinden önce denetim planlanıyor ve rapor yayımlanacak.'],
      ['TGE tarihi', '31 Mart 2027 için planlanıyor. Ekip erteleyebilir, ancak sözleşme talepleri en geç 30 Haziran 2027’de açar.'],
      ['Token teslimi', '%25’i TGE’de talep edilebilir. Kalan %75, 30 günde bir dört eşit parçada açılır.'],
      ['Tokenleriniz', 'Satıştaki 150,000,000 AIRP’nin tamamı baştan sözleşmededir. Ekip bunları çekemez ve talepleri durduramaz.'],
      ['Ekip', 'Ekip şu anda anonimdir. CEX listelemesiyle birlikte kendini tanıtmayı planlıyor.'],
      ['Fiyat riski', '$0.008 listeleme fiyatı bir plandır, garanti değildir. AIRP değerinin tamamını kaybedebilir.'],
      ['Kapalı bölgeler', 'Satış; Kore Cumhuriyeti, Amerika Birleşik Devletleri, yaptırım uygulanan bölgeler ve izin verilmeyen diğer yerlerde yaşayanlara kapalıdır.'],
    ],
    more: 'Whitepaper’ın tamamı (PDF)',
  },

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
    kpis: [['$0.005', 'Ön satış fiyatı'], ['$0.008', 'Planlanan listeleme fiyatı'], ['150M', 'Ön satış tahsisi'], ['<3s', 'İşlem hızı'], ['50+', 'Hedeflenen havalimanı']],
  },

  market: {
    title: 'Pazar Fırsatı',
    lead: 'Havalimanı ticareti büyük, küresel ve yapısal olarak parçalı bir pazar.',
    stats: [['$94B', 'Gümrüksüz ve seyahat perakendesi', 'Küresel pazar, 2025 tahmini [1]'], ['4.89B', 'Hava yolcusu', 'Dünya geneli, 2024 [2]']],
    sources: '[1] Mordor Intelligence, Duty Free and Travel Retail Market (2025 tahmini, 94,24 milyar USD). Tahminler, kullanılan tanıma göre çok değişir. [2] Cyprus Mail, 31 Ocak 2025, 2024 küresel hava yolculuğu haberi.',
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
      ['Ödeme Altyapısı', 'İşlem katmanı', 'Havalimanı işletmelerinde 3 saniyenin altında zincir üstü işlem. AIRP, BNB, USDT kabul edilir.'],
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
    exampleTitle: 'Örnek: havalimanında 100 dolarlık alışveriş',
    exampleHead: ['', 'Kartla ödeme', 'AIRP (hedef)'],
    example: [['İşletmenin ödediği ücret', '$2.50 – $4.50', '$0.01’den az ağ ücreti'], ['Paranın işletmeye ulaşması', '2–5 iş günü', 'saniyeler içinde'], ['Sadakat ödülü', 'yalnızca o mağazanın programında', 'tüm işletmelerde kullanılabilir']],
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
    lead: 'Ön satış, erken destekçilere $0.008 fiyatla planlanan halka açık listelemeden önce AIRP’yi $0.005 fiyatla alma imkânı verir. Toplam arzın %15’i ile sınırlıdır.',
    head: ['Parametre', 'Detay'],
    rows: [
      ['Ağ', 'BSC (BEP-20)'], ['Başlangıç', '1 Ocak 2027 · 00:00 UTC+3'], ['Süre', '30 gün ya da tahsis tükenene kadar'],
      ['Tahsis', '150,000,000 AIRP (arzın %15’i)'], ['Ön satış fiyatı', '$0.005'], ['Planlanan listeleme fiyatı', '$0.008 (PancakeSwap)'],
      ['Hedef', '$750,000'], ['Minimum / maksimum', 'Cüzdan başına $50 / $5,000'], ['Kabul edilenler', 'BNB · USDT (BEP-20)'],
      ['Planlanan TGE', '31 Mart 2027'], ['Token teslimi', 'TGE’de %25 + aylık 4 parça (%18,75)'], ['Satılmayan tokenler', 'Satış bitince kalıcı olarak yakılır'],
    ],
    stepsTitle: 'Nasıl katılınır',
    steps: [
      ['Cüzdanını bağla', 'BNB Smart Chain üzerinde MetaMask, Trust Wallet ya da tarayıcısı olan başka bir cüzdan.'],
      ['Ödeme yöntemini seç', 'BNB ya da USDT. $50 ile $5,000 arasında bir tutar gir.'],
      ['İşlemi onayla', 'Cüzdanında onayla. Tokenler otomatik olarak vesting sözleşmesine kilitlenir.'],
      ['TGE’de talep et', 'TGE’de %25 açılır. Kalan %75 aylık dört eşit parçada açılır.'],
    ],
    notice: 'Ön satış sözleşme adresi lansmanda yalnızca airpglobal.com üzerinden yayımlanacaktır. 1 Ocak 2027’den önce fon göndermeyin ve yalnızca kaybetmeyi göze alabileceğiniz tutarla katılın.',
  },

  vesting: {
    title: 'Vesting Takvimi',
    lead: 'Kilit açılışları zamana yayılır. Böylece her grup ağın uzun vadeli başarısıyla aynı hedefte kalır ve tek bir açılış piyasayı sarsamaz.',
    rows: [
      ['Ön Satış', 'TGE’de %25 + aylık 4 parça (%18,75)'],
      ['Ekosistem', '24 ay doğrusal vesting'],
      ['Likidite', 'Üçüncü taraf kilitleyicide 12 ay kilit, ardından kademeli açılış'],
      ['Pazarlama', '12 ay doğrusal vesting'],
      ['Ekip', '6 ay bekleme (cliff) + 18 ay doğrusal vesting'],
      ['Staking', '36 ay doğrusal dağıtım'],
      ['Rezerv', 'Proje rezervinde tutulur; topluluk yönetişimine devri planlanıyor'],
    ],
    legend: ['Doğrusal açılış', 'Kilitli / bekleme', 'Belirli tarihte açılır', 'Proje rezervi'],
    enforceTitle: 'Akıllı sözleşmeyle güvence altında',
    enforce: 'Ön satış vesting’i ön satış sözleşmesinin içindedir. Ekosistem, pazarlama, ekip ve staking payları, aynı TGE’den sayan ayrı vesting sözleşmeleri kullanır. Hiçbir açılış hızlandırılamaz ve her sözleşme BscScan’de okunabilir.',
    chartNote: 'Takvim, Token Oluşturma Etkinliği’nden (TGE) itibaren gösterilmiştir.',
  },

  liquidity: {
    title: 'Likidite ve Dolaşım',
    lead: 'Başlangıçta ne kadar AIRP’nin işlem gördüğü ve bu miktarın nasıl arttığı, toplam arz kadar önemlidir.',
    launchTitle: 'PancakeSwap’ta planlanan açılış havuzu',
    launch: 'Toplanan fonun %20’si açılıştaki AIRP/USDT havuzu için ayrılmıştır. 200M’lik likidite payının kalanı 12 ay kilitli kalır, sonra yeni havuzlar ve listelemeler için kademeli olarak açılır.',
    head: ['Hedefin satılan kısmı', 'Toplanan', 'Havuzdaki USDT', 'Havuzdaki AIRP'],
    scen: [['25%', '$187,500', '$37,500', '4,687,500'], ['50%', '$375,000', '$75,000', '9,375,000'], ['100%', '$750,000', '$150,000', '18,750,000']],
    circTitle: 'Tahmini dolaşımdaki arz (milyon AIRP)',
    circNote: 'Ön satışın tamamen satıldığı, ayların TGE’den sayıldığı ve 18,75M AIRP’lik açılış havuzunun dolaşımda olduğu varsayılmıştır. Açılış tarihi kesin olmayan 181,25M likidite tokeni ve 50M rezerv dahil değildir.',
    whyTitle: 'Alıcılar için anlamı',
    why: 'Açılış havuzu küçük olduğu için büyük işlemler fiyatı iki yönde de sert oynatabilir. $0.008 planlanan açılış fiyatıdır, taban fiyat değildir.',
  },

  treasury: {
    title: 'Hazine Politikası',
    lead: 'Hazine, yayımlanmış bir bütçe ve herkese açık bir cüzdanla çalışır; böylece plan ile zincir üstünde olanı herkes karşılaştırabilir.',
    fundsTitle: 'Fonların kullanımı',
    funds: [['Geliştirme', 30], ['Likidite', 20], ['Güvenlik', 15], ['Ortaklıklar', 15], ['Operasyon', 10], ['Topluluk', 10]],
    controlsTitle: 'Yönetişim kontrolleri',
    controls: [
      'Ön satış ödemeleri doğrudan proje cüzdanına gider; cüzdan adresi ön satış sözleşmesinde herkese açıktır',
      'Bu cüzdanın her hareketini herkes BscScan’de görebilir',
      'Yukarıdaki bütçe bir plandır ve proje geliştikçe değişebilir',
      'Ekip, ekosistem, pazarlama ve staking tokenleri vesting sözleşmeleriyle açılır',
      'Ortak (çoklu imzalı) kontrol ve topluluk yönetişimi sonraki aşamalar için planlanıyor',
    ],
  },

  technical: {
    title: 'Teknik Mimari',
    lead: 'AIRP, güvenliği ve ölçeklenebilirliği temel ilke kabul eden, kendini kanıtlamış bir altyapı üzerine kurulur.',
    flow: ['Kullanıcı cüzdanı', 'Ön satış sözleşmesi', 'Talep ve vesting', 'Hazine', 'Likidite havuzu'],
    blocks: [
      ['Temel altyapı', ['BNB Smart Chain üzerinde (BEP-20)', 'Düşük işlem ücreti', 'Yüksek işlem kapasitesi', 'EVM uyumluluğu']],
      ['Token standardı ve arz', ['BEP-20 uyumlu sözleşme', 'Sabit arz: 1,000,000,000 AIRP', 'Dağıtımdan sonra basım fonksiyonu yok', 'Gizli enflasyon yok']],
      ['Akıllı sözleşme çerçevesi', ['Solidity ^0.8.x', 'OpenZeppelin kütüphaneleri', 'ReentrancyGuard ve SafeERC20', 'Yalnızca yeni alımlar durdurulabilir']],
      ['Ön satış ve vesting mantığı', ['Üst sınır zincir üstünde uygulanır', 'Sözleşmeyle otomatik tahsis', 'TGE’de %25, sonra 4 x %18,75', 'Vesting’e bağlı talep modülü']],
      ['Likidite mimarisi', ['İlk likidite USDT ile eşleştirilir', 'Üçüncü taraf kilitleyicide kilitli', 'En az 12 ay LP kilidi', 'Kademeli likidite genişlemesi']],
      ['Doğrulanabilirlik', ['Tüm fonksiyonlar BscScan’de doğrulanabilir', 'Adres, ön satış açılınca yayımlanır', 'Hazine hareketleri zincir üstünde görünür', 'Denetim raporu tamamlanınca yayımlanır']],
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
      ['Tokenler baştan kilitli', 'Satıştaki 150M AIRP ilk alımdan önce sözleşmede olmalıdır. Kimse geri çekemez.'],
      ['Son talep tarihi', 'Sözleşme, talepleri en geç 30 Haziran 2027’de açar.'],
      ['Bağımsız denetim', 'CEX listelemesinden önce planlanıyor; rapor yayımlanacak.'],
      ['OpenZeppelin kütüphaneleri', 'ReentrancyGuard ve SafeERC20 ile yaygın kullanılan yapı taşları.'],
      ['Acil durdurma', 'Sorun bulunursa yeni alımlar durdurulabilir. Talepler durdurulamaz.'],
      ['Zincir üstünde doğrulanabilir', 'Kaynak kod BscScan’de doğrulanır, herkes okuyabilir.'],
    ],
    matrixTitle: 'Risk matrisi',
    matrixHead: ['Risk', 'Olasılık', 'Etki', 'Önlem'],
    levels: { high: 'Yüksek', medium: 'Orta' },
    matrix: [
      ['Akıllı sözleşme riski', 'medium', 'high', 'Otomatik testler, yaygın kütüphaneler, CEX öncesi planlanan denetim'],
      ['Piyasa oynaklığı', 'high', 'high', 'Çeşitlendirilmiş likidite, kademeli açılışlar'],
      ['Düzenleyici belirsizlik', 'medium', 'medium', 'Hukuki uyum, yetki alanı analizi'],
      ['Teknolojinin benimsenmesi', 'medium', 'medium', 'Aşamalı dağıtım, işletme teşvikleri'],
    ],
    statementTitle: 'Risk beyanı',
    statement: [
      'Kripto piyasaları çok oynaktır; tokenin değeri önemli ölçüde değişebilir.',
      'Sözleşmeler henüz bağımsız denetimden geçmedi ve keşfedilmemiş açıklar içerebilir.',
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
      ['Yetki alanı kısıtlamaları', 'Katılım, Kore Cumhuriyeti, Amerika Birleşik Devletleri ve yaptırım uygulanan bölgeler dahil ancak bunlarla sınırlı olmamak üzere bazı ülkelerde kısıtlanabilir.'],
    ],
  },

  channels: {
    title: 'Resmî Kanallar',
    lead: 'Tüm resmî iletişim yalnızca aşağıdaki kanallardan yapılır. Her duyuruyu bu kanallardan doğrulayın.',
    list: [['Web sitesi', 'www.airpglobal.com'], ['X', 'x.com/airpglobal'], ['Telegram', 't.me/airpglobal'], ['E-posta', 'contact@airpglobal.com']],
    contract: ['Akıllı sözleşme adresi', 'Ön satış açıldığında yalnızca airpglobal.com ve yukarıdaki doğrulanmış kanallarda yayımlanır.'],
    warning: ['Güvenlik uyarısı', 'AIRP Global, resmî duyurular dışında hiçbir airdrop, çekiliş ya da doğrudan cüzdan talebi yapmaz. Özel anahtarınızı veya kurtarma ifadenizi asla kimseyle paylaşmayın.'],
  },

  closing: { title: ['', 'Küresel', 'Havalimanı Ekonomisine Güç Veriyoruz'] },
};
