export type City = 'İzmir' | 'Bursa' | 'Manisa' | 'Çoklu'

export type CompanyCategory =
  | 'Veri Merkezi / Hosting'
  | 'Teknopark (Ağ & Bulut & Yazılım)'
  | 'Endüstriyel Veri Merkezi'
  | 'Sanayi (Kurumsal IT)'
  | 'Telekom Operatörü'
  | 'Sistem Entegratörü'
  | 'Siber Güvenlik / Danışmanlık'

export type Contact = {
  kind: 'email' | 'phone' | 'web'
  value: string
  label?: string
}

export type Company = {
  id: string
  name: string
  city: City
  location?: string
  category: CompanyCategory
  focus: string[]
  scaleOrNotes?: string[]
  contacts: Contact[]
  internshipNotes?: string[]
}

export const companies: Company[] = [
  {
    id: 'pluslayer',
    name: 'PlusLayer',
    city: 'İzmir',
    location: 'Konak (Anba İş Merkezi)',
    category: 'Veri Merkezi / Hosting',
    focus: ['Web barındırma altyapısı', 'Trafik yönetimi', 'Yük dengeleme', 'Ağ topolojileri', '7/24 teknik destek'],
    scaleOrNotes: ['200.000+ web sitesi altyapısı'],
    contacts: [
      { kind: 'email', value: 'info@pluslayer.com' },
      { kind: 'phone', value: '0(850) 302 33 66' },
      { kind: 'web', value: 'https://www.pluslayer.com/' },
    ],
    internshipNotes: ['Temel Linux ve ağ protokollerine merak/altyapı ilgisi beklenir.'],
  },
  {
    id: 'alastyr',
    name: 'Alastyr',
    city: 'İzmir',
    location: 'Bornova (MTK Sitesi)',
    category: 'Veri Merkezi / Hosting',
    focus: ['Kabin kiralama (colocation)', 'Sunucu yönetimi', 'Sanallaştırma (VMware/KVM)', 'Teknik destek'],
    scaleOrNotes: ['75.000+ web sitesi', 'Şehir merkezine yakın, ulaşım avantajı'],
    contacts: [
      { kind: 'email', value: 'ik@alastyr.com', label: 'İK' },
      { kind: 'email', value: 'destek@alastyr.com', label: 'Destek' },
      { kind: 'web', value: 'https://www.alastyr.com/' },
    ],
    internshipNotes: ['CV, `ik@alastyr.com` adresine iletilerek başvuru yapılır.'],
  },
  {
    id: 'cenuta',
    name: 'Cenuta',
    city: 'İzmir',
    location: 'Karşıyaka / Bornova',
    category: 'Veri Merkezi / Hosting',
    focus: ['Network ve sistem destek', 'Ürün geliştirme', 'AR-GE'],
    scaleOrNotes: ['Daha yapılandırılmış staj süreci'],
    contacts: [
      { kind: 'email', value: 'destek@cenuta.com' },
      { kind: 'web', value: 'https://www.cenuta.com/kariyer' },
    ],
    internshipNotes: ['Staj başvuruları her yıl 20 Nisan – 20 Mayıs aralığında kabul edilir.'],
  },
  {
    id: 'inetmar',
    name: 'Inetmar',
    city: 'İzmir',
    location: 'Konak (Mansuroğlu)',
    category: 'Veri Merkezi / Hosting',
    focus: ['Web barındırma', 'Sunucu yönetimi'],
    scaleOrNotes: ['1500+ sunucu', '50.000+ web sitesi barındırma'],
    contacts: [
      { kind: 'email', value: 'destek@inetmar.com' },
      { kind: 'phone', value: '0850 455 35 01' },
      { kind: 'web', value: 'https://www.inetmar.com/' },
    ],
  },
  {
    id: 'netdirekt',
    name: 'Netdirekt',
    city: 'İzmir',
    location: 'Işıkkent (Bornova)',
    category: 'Veri Merkezi / Hosting',
    focus: ['CDN', 'Akış/Streaming', 'DNS servisleri', 'Colocation'],
    contacts: [{ kind: 'web', value: 'https://www.netdirekt.com.tr/' }, { kind: 'email', value: 'info@netdirekt.com.tr' }],
  },
  {
    id: 'hostegon',
    name: 'Hostegon',
    city: 'İzmir',
    location: 'Çiğli',
    category: 'Veri Merkezi / Hosting',
    focus: ['Bulut hosting', 'VPS', 'Sunucu kiralama'],
    contacts: [{ kind: 'web', value: 'https://www.hostegon.com/' }, { kind: 'email', value: 'info@hostegon.com' }],
  },
  {
    id: 'websahibi',
    name: 'Websahibi',
    city: 'İzmir',
    location: 'Seferihisar',
    category: 'Veri Merkezi / Hosting',
    focus: ['Veri merkezi operasyonları'],
    scaleOrNotes: ['Doğu kıyısı odaklı operasyon notu (rapor ifadesi)'],
    contacts: [{ kind: 'email', value: 'info@websahibi.com' }],
  },
  {
    id: 'olfe',
    name: 'OLFE',
    city: 'İzmir',
    location: 'Bornova (Egemenlik)',
    category: 'Veri Merkezi / Hosting',
    focus: ['Operatör bağımsız (carrier-neutral) kolokasyon', 'Veri merkezi işletimi'],
    contacts: [{ kind: 'email', value: 'info@olfe.com.tr' }, { kind: 'web', value: 'https://www.olfe.com.tr/' }],
  },

  // Teknopark İzmir / Bilimpark
  {
    id: 'argela',
    name: 'Argela',
    city: 'İzmir',
    location: 'Teknopark İzmir',
    category: 'Teknopark (Ağ & Bulut & Yazılım)',
    focus: ['5G', 'Network Slicing', 'SDN', 'Network monitoring'],
    contacts: [{ kind: 'web', value: 'https://www.argela.com.tr/' }, { kind: 'email', value: 'info@argela.com.tr' }],
  },
  {
    id: 'airties',
    name: 'Airties',
    city: 'İzmir',
    location: 'Teknopark İzmir',
    category: 'Teknopark (Ağ & Bulut & Yazılım)',
    focus: ['Bulut tabanlı akıllı Wi‑Fi', 'Gömülü yazılım', 'Büyük ölçekli bulut operasyonları'],
    scaleOrNotes: ['25+ milyon evin Wi‑Fi trafiğini yöneten sistemler (rapor ifadesi)'],
    contacts: [{ kind: 'web', value: 'https://www.airties.com/' }, { kind: 'email', value: 'airtieshr@airties.com', label: 'İK' }],
  },
  {
    id: 'veriport',
    name: 'Veriport',
    city: 'İzmir',
    location: 'Teknopark İzmir',
    category: 'Teknopark (Ağ & Bulut & Yazılım)',
    focus: ['İş zekası (BI)', 'IT çözümleri', 'Danışmanlık'],
    contacts: [{ kind: 'web', value: 'https://www.veriport.com.tr/' }],
  },
  {
    id: 'borda',
    name: 'Borda Teknoloji',
    city: 'İzmir',
    location: 'Teknopark İzmir',
    category: 'Teknopark (Ağ & Bulut & Yazılım)',
    focus: ['IoT donanım & yazılım', 'Veri analitiği'],
    contacts: [{ kind: 'web', value: 'https://www.bordatech.com/' }, { kind: 'email', value: 'info@bordatech.com' }],
  },
  {
    id: 'datagen',
    name: 'Datagen',
    city: 'İzmir',
    location: 'İzmir Bilimpark',
    category: 'Teknopark (Ağ & Bulut & Yazılım)',
    focus: ['Yazılım', 'Veri yönetimi'],
    contacts: [{ kind: 'web', value: 'https://www.datagen.com.tr/' }, { kind: 'email', value: 'bilgi@datagen.com.tr' }],
  },
  {
    id: 'veriteknik',
    name: 'VeriTeknik',
    city: 'İzmir',
    location: 'İzmir Bilimpark',
    category: 'Teknopark (Ağ & Bulut & Yazılım)',
    focus: ['Yazılım', 'Bilişim altyapısı'],
    contacts: [{ kind: 'web', value: 'https://www.veriteknik.com/' }, { kind: 'email', value: 'iletisim@veriteknik.com' }],
  },

  // Bursa veri merkezi firmaları
  {
    id: 'pendc',
    name: 'PenDC',
    city: 'Bursa',
    location: 'Osmangazi (Ovaakça)',
    category: 'Endüstriyel Veri Merkezi',
    focus: ['Tier 3 işletim', 'Operatör bağımsız (carrier-neutral)', 'NOC/SOC 7/24 izleme', 'Fiziksel güvenlik'],
    scaleOrNotes: ['5.800 m² tesis', 'Turkcell/Vodafone gibi operatörlerle yedekli fiber bağlantı'],
    contacts: [{ kind: 'web', value: 'https://www.pendc.com/' }, { kind: 'email', value: 'info@pendc.com' }, { kind: 'phone', value: '0224 322 00 00' }],
    internshipNotes: ['Siber güvenlikten fiziksel ağ kurulumuna uzanan geniş operasyon alanı.'],
  },
  {
    id: 'dgn',
    name: 'DGN Teknoloji',
    city: 'Bursa',
    location: 'Osmangazi (Demirtaş)',
    category: 'Endüstriyel Veri Merkezi',
    focus: ['Carrier Class veri merkezi', 'Yüksek kullanılabilirlik'],
    scaleOrNotes: ['Hızlı DNS tepki süreleri vurgusu (rapor ifadesi)'],
    contacts: [{ kind: 'email', value: 'bilgi@dgn.net.tr' }, { kind: 'phone', value: '0224 322 21 20' }, { kind: 'web', value: 'https://www.dgnteknoloji.com/' }],
    internshipNotes: ['CV, `bilgi@dgn.net.tr` adresine iletilerek başvuru yapılabilir.'],
  },
  {
    id: 'serverplus',
    name: 'ServerPlus',
    city: 'Bursa',
    location: 'Nilüfer',
    category: 'Endüstriyel Veri Merkezi',
    focus: ['Donanım müdahale desteği', 'Bölgesel veri merkezi hizmetleri'],
    contacts: [{ kind: 'web', value: 'https://www.serverplus.com.tr/' }, { kind: 'email', value: 'info@serverplus.com.tr' }],
  },
  {
    id: 'medyabim',
    name: 'Medyabim',
    city: 'Bursa',
    location: 'Osmangazi',
    category: 'Endüstriyel Veri Merkezi',
    focus: ['Linux temelli sistem çözümleri'],
    scaleOrNotes: ['RIPE LIR statüsü (rapor ifadesi)'],
    contacts: [{ kind: 'web', value: 'https://www.medyabim.com.tr/' }],
  },
  {
    id: 'vital',
    name: 'Vital Datacenter',
    city: 'Bursa',
    location: 'Nilüfer (NİLTİM)',
    category: 'Endüstriyel Veri Merkezi',
    focus: ['Kolokasyon', 'Dedicated sunucu', 'Teknik destek'],
    contacts: [{ kind: 'web', value: 'https://www.vital.com.tr/' }],
  },
  {
    id: 'sevinc-bilisim',
    name: 'Sevinc Bilişim',
    city: 'Bursa',
    location: 'Osmangazi',
    category: 'Endüstriyel Veri Merkezi',
    focus: ['Kesintisiz internet hizmetleri', 'Yazılım teknolojileri'],
    contacts: [{ kind: 'web', value: 'https://www.sevincbilisim.com/' }],
  },

  // Bursa sanayi devleri (IT)
  {
    id: 'oyak-renault',
    name: 'Oyak Renault',
    city: 'Bursa',
    category: 'Sanayi (Kurumsal IT)',
    focus: ['.NET', 'Java', 'SQL', 'Modern web (Angular/React)'],
    internshipNotes: [
      'Haftada en az 3,5 gün fiziksel veya hibrit katılım beklentisi (rapor ifadesi).',
      '“Summership” programı kapsamında başvurular genelde Ocak–Mart ayları.',
    ],
    contacts: [{ kind: 'web', value: 'https://www.renault.com.tr/renault-kesfet/oyak-renault.html' }],
  },
  {
    id: 'tofas',
    name: 'Tofaş',
    city: 'Bursa',
    category: 'Sanayi (Kurumsal IT)',
    focus: ['Endüstriyel veri analitiği', 'Sistem yönetimi', 'Kurumsal IT operasyonları'],
    internshipNotes: ['“First Drive” ve “Uzun Dönem Staj” programları; başvurular genellikle Nisan sonuna kadar devam eder (rapor ifadesi).'],
    contacts: [{ kind: 'web', value: 'https://www.kockariyerim.com/' }],
  },
  {
    id: 'bosch-bursa',
    name: 'Bosch Bursa',
    city: 'Bursa',
    category: 'Sanayi (Kurumsal IT)',
    focus: ['Production IT', 'Altyapı desteği'],
    internshipNotes: ['“Smart Start” programı; başvurular Mart–Nisan aylarında (Bosch kariyer sitesi veya Kariyer.net).'],
    contacts: [{ kind: 'web', value: 'https://www.bosch.com.tr/kariyer/oegrenciler-ve-mezunlar/' }],
  },

  // Manisa (MOSB + Teknokent)
  {
    id: 'vestel',
    name: 'Vestel',
    city: 'Manisa',
    location: 'Manisa OSB',
    category: 'Sanayi (Kurumsal IT)',
    focus: ['IT sistem yönetimi', 'Storage', 'Sanallaştırma', 'Siber güvenlik', 'AR‑GE'],
    internshipNotes: ['“Vestel Teknoloji Akademisi” eğitimleri; adaylar “KariyerinVsen” altında değerlendirilir (rapor ifadesi).'],
    contacts: [{ kind: 'web', value: 'https://www.vestelkariyer.com/' }],
  },
  {
    id: 'de-ka',
    name: 'De‑Ka Elektroteknik',
    city: 'Manisa',
    location: 'Manisa OSB',
    category: 'Sanayi (Kurumsal IT)',
    focus: ['Elektroteknik sistemler', 'Altyapı'],
    contacts: [{ kind: 'web', value: 'https://www.dekaelektroteknik.com/' }],
  },
  {
    id: 'dedem',
    name: 'Dedem Otomasyon',
    city: 'Manisa',
    location: 'Manisa OSB',
    category: 'Sanayi (Kurumsal IT)',
    focus: ['Endüstriyel otomasyon', 'Bilişim entegrasyonu'],
    contacts: [{ kind: 'web', value: 'https://www.dedem.com/' }],
  },
  {
    id: 'mavinet',
    name: 'MaviNet Bilişim',
    city: 'Manisa',
    location: 'Manisa Merkez',
    category: 'Veri Merkezi / Hosting',
    focus: ['Kurumsal ağ çözümleri', 'Altyapısız internet'],
    contacts: [{ kind: 'web', value: 'https://mavinetbilisim.com.tr/' }],
  },
  {
    id: 'siber-ninja',
    name: 'Siber Ninja',
    city: 'Manisa',
    category: 'Siber Güvenlik / Danışmanlık',
    focus: ['Siber güvenlik hizmetleri', 'Danışmanlık', 'Ağ güvenliği', 'Sızma testleri (pentest)'],
    contacts: [{ kind: 'web', value: 'https://manisateknokent.com.tr/argefirmalari' }],
  },
  {
    id: 'arestech',
    name: 'Arestech',
    city: 'Manisa',
    category: 'Siber Güvenlik / Danışmanlık',
    focus: ['Yazılım ve bilişim teknolojileri danışmanlığı'],
    contacts: [{ kind: 'web', value: 'https://manisateknokent.com.tr/argefirmalari' }],
  },
  {
    id: 'geliver',
    name: 'Geliver',
    city: 'Manisa',
    category: 'Siber Güvenlik / Danışmanlık',
    focus: ['Lojistik bilişimi', 'Altyapı yönetimi'],
    contacts: [{ kind: 'web', value: 'https://manisateknokent.com.tr/argefirmalari' }],
  },
  {
    id: 'teknolab',
    name: 'Teknolab',
    city: 'Manisa',
    category: 'Siber Güvenlik / Danışmanlık',
    focus: ['Bilgi sistemleri', 'Teknolojik altyapı çözümleri'],
    contacts: [{ kind: 'web', value: 'https://manisateknokent.com.tr/argefirmalari' }],
  },

  // Ulusal devler (çoklu lokasyon)
  {
    id: 'turkcell-dc',
    name: 'Turkcell (Veri Merkezi / GNÇYTNK Stay)',
    city: 'Çoklu',
    location: 'İzmir Menderes (İTOB OSB) + Türkiye geneli',
    category: 'Telekom Operatörü',
    focus: ['Veri merkezi operasyonları', 'Kurumsal altyapı', 'Siber güvenlik', 'Bulut'],
    scaleOrNotes: ['İzmir Menderes’te 14.500 m² tesis; “9 şiddetindeki depreme dayanıklı” tasarım vurgusu (rapor ifadesi)'],
    internshipNotes: ['“GNÇYTNK Stay” programı; başvurular genelde bahar aylarında; teknik yetkinlik testleri uygulanır (rapor ifadesi).'],
    contacts: [{ kind: 'web', value: 'https://kariyerim.turkcell.com.tr/' }],
  },
  {
    id: 'turk-telekom',
    name: 'Türk Telekom (Bölge Müdürlükleri)',
    city: 'Çoklu',
    location: 'İzmir & Bursa bölge müdürlükleri',
    category: 'Telekom Operatörü',
    focus: ['Teknik birimler', 'Saha/altyapı operasyonları'],
    internshipNotes: ['İzmir Bölge Müdürlüğü teknik birimleri başvuruları Mayıs ayına kadar e‑posta ile kabul eder (rapor ifadesi).', 'Temel şart: 3. sınıf + iyi İngilizce (rapor ifadesi).'],
    contacts: [{ kind: 'email', value: 'izmirbolge.ik.egitim@turktelekom.com.tr' }, { kind: 'web', value: 'https://www.turktelekomkariyer.com.tr/' }],
  },
  {
    id: 'vodafone',
    name: 'Vodafone (Discover Genç Yetenek)',
    city: 'Çoklu',
    location: 'İzmir & Manisa dahil saha operasyonları (rapor ifadesi)',
    category: 'Telekom Operatörü',
    focus: ['Siber güvenlik', 'Bulut teknolojileri', 'Rotasyon'],
    internshipNotes: ['“Discover Genç Yetenek” programı ile farklı alanlarda rotasyon imkanı (rapor ifadesi).'],
    contacts: [{ kind: 'web', value: 'https://www.youthall.com/en/vodafone/discover-graduate-program-2026_13/' }],
  },
  {
    id: 'kocsistem',
    name: 'KoçSistem',
    city: 'Çoklu',
    location: 'İzmir & Bursa ofisleri (rapor ifadesi)',
    category: 'Sistem Entegratörü',
    focus: ['Sistem entegrasyonu', 'Veri merkezi & sistem yönetimi operasyonları', 'Kurumsal IT desteği'],
    internshipNotes: [
      '“NewChapter” staj programı; başvurular genelde Şubat–Mart aylarında.',
      'Teknik beklenti: ağ yönetimi, Linux/Unix, temel veritabanı bilgisi.',
    ],
    contacts: [{ kind: 'web', value: 'https://www.kocsistem.com.tr/' }],
  },
]

