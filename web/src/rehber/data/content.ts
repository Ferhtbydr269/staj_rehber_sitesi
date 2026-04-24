export const intro = {
  title: 'Ege ve Güney Marmara Bilişim Altyapısı Staj Rehberi',
  subtitle:
    'İzmir–Manisa–Bursa hattındaki veri merkezi, hosting, bulut ve kurumsal IT ekosistemini; firma profilleri, başvuru kanalları ve teknik hazırlık başlıklarıyla tek sayfada toplar.',
  highlights: [
    'İzmir: Hosting / ISP ekosistemi ve büyük trafik operasyonları',
    'Bursa: Tier 3, felaket kurtarma odaklı endüstriyel veri merkezi operasyonları',
    'Manisa: Sanayi IT + gömülü / üretim teknolojileriyle iç içe altyapı dünyası',
  ],
}

export const prep = {
  title: 'Teknik Hazırlık ve Başvuru Stratejisi (3. Sınıf)',
  criticalAreas: [
    {
      title: 'Ağ temelleri (Networking)',
      points: [
        'TCP/IP, OSI katmanları, subnetting, switching',
        'Bir sunucunun internete çıkışını IP seviyesinde anlatabilme',
      ],
    },
    {
      title: 'Linux işletim sistemi',
      points: [
        'CLI rahatlığı, dosya sistemi yönetimi',
        'Temel ağ komutları: ifconfig/ip, ping, traceroute',
      ],
    },
    {
      title: 'Sanallaştırma ve bulut',
      points: ['VMware / KVM temel kavrayış', 'Docker / Kubernetes hakkında temel fikir'],
    },
    {
      title: 'Güvenlik farkındalığı',
      points: ['Firewall, VPN', 'SSH, SSL/TLS ve temel güvenlik protokolleri'],
    },
  ],
  professionalTips: [
    {
      title: 'CV özelleştirme',
      points: [
        'Hosting ağırlıklı firmalarda web sunucuları (Nginx/Apache) ve Linux pratiklerini öne çıkar.',
        'Kolokasyon/DC operasyon firmalarında networking projelerini ve izleme araçlarını vurgula.',
      ],
    },
    {
      title: 'LinkedIn kullanımı',
      points: [
        'Bölgedeki sistem mühendislerini/IT yöneticilerini takip et.',
        'Teknik içerik ve ilanları düzenli izle; mesaj atarken net hedef/rol belirt.',
      ],
    },
    {
      title: 'Portfolyo',
      points: [
        'Sadece yazılım projeleri değil: home-lab (Raspberry Pi), network topoloji tasarımları, izleme dashboard’ları da çok değerli.',
      ],
    },
  ],
  perspective: [
    'İzmir: Bulut bilişim & internet servis sağlayıcılığına yakınlaşma',
    'Bursa: Veri merkezi operasyonları & endüstriyel IT’de derinleşme',
    'Manisa: Gömülü sistemler & Industry 4.0 üretim bilişimi',
  ],
}

export type TimelineItem = {
  window: string
  who: string
  note: string
}

export const timeline: TimelineItem[] = [
  { window: 'Ocak – Mart', who: 'Oyak Renault (Summership)', note: 'Program bazlı; ilan dönemleri bu aralıkta açılabilir.' },
  { window: 'Şubat – Mart', who: 'KoçSistem (NewChapter)', note: 'Mentor eşliğinde gerçek projeler; ağ/Linux/DB temeli önemli.' },
  { window: 'Mart – Nisan', who: 'Bosch Bursa (Smart Start)', note: 'Bosch kariyer sitesi veya Kariyer.net üzerinden.' },
  { window: 'Bahar ayları', who: 'Turkcell (GNÇYTNK Stay)', note: 'Teknik yetkinlik testleri uygulanır (rapor ifadesi).' },
  { window: 'Nisan sonu (genelde)', who: 'Tofaş', note: 'First Drive / Uzun Dönem Staj; ilan takvimi yıla göre değişebilir.' },
  { window: '20 Nisan – 20 Mayıs', who: 'Cenuta', note: 'Başvurular kariyer sayfası formu üzerinden.' },
  { window: 'Mayıs’a kadar', who: 'Türk Telekom (İzmir Bölge Md.)', note: 'E‑posta ile başvuru; 3. sınıf + iyi İngilizce şartı vurgulanır.' },
]

export type Source = { n: number; title: string; url: string }

export const sources: Source[] = [
  { n: 1, title: 'Izmir Data Centers - datacentermap', url: 'https://www.datacentermap.com/turkey/izmir/' },
  { n: 3, title: 'PlusLayer Ticari Bilgiler', url: 'https://www.pluslayer.com/ticari-bilgiler.php' },
  { n: 4, title: 'Alastyr', url: 'https://www.alastyr.com/' },
  { n: 5, title: 'Cenuta iletişim', url: 'https://www.cenuta.com/iletisim' },
  { n: 6, title: 'Inetmar iletişim', url: 'https://www.inetmar.com/iletisim/' },
  { n: 8, title: 'Teknopark İzmir firma listesi', url: 'https://teknoparkizmir.com.tr/tr/firmalar-liste/' },
  { n: 10, title: 'İzmir Bilimpark aktif firmalar', url: 'https://izmirbilimpark.com.tr/aktif-firmalar/' },
  { n: 11, title: 'PenDC', url: 'https://www.pendc.com/' },
  { n: 12, title: 'DGN Teknoloji', url: 'https://www.dgnteknoloji.com/gizlilik' },
  { n: 13, title: 'Medyabim', url: 'https://www.medyabim.com.tr/hakkimizda-bilmek-istedikleriniz.html' },
  { n: 21, title: 'Bosch Türkiye - Öğrenciler & Mezunlar', url: 'https://www.bosch.com.tr/kariyer/oegrenciler-ve-mezunlar/' },
  { n: 22, title: 'Vestel Kariyer', url: 'https://www.vestelkariyer.com/' },
  { n: 23, title: 'MOSB firma arşivi', url: 'https://www.mosb.org.tr/firmalar/' },
  { n: 25, title: 'Manisa Teknokent AR‑GE firmaları', url: 'https://manisateknokent.com.tr/argefirmalari' },
  { n: 26, title: 'Turkcell Kariyer', url: 'https://kariyerim.turkcell.com.tr/' },
  { n: 28, title: 'Türk Telekom Kariyer', url: 'https://www.turktelekomkariyer.com.tr/start' },
  { n: 30, title: 'Vodafone Discover (Youthall)', url: 'https://www.youthall.com/en/vodafone/discover-graduate-program-2026_13/' },
]

