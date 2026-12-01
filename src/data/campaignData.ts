export type PillarCategory = 'semua' | 'rumah' | 'kantor' | 'surya';

export interface CampaignMetric {
  value: string;
  label: string;
  context: string;
}

export interface ActionPillar {
  id: string;
  number: string;
  category: Exclude<PillarCategory, 'semua'>;
  categoryLabel: string;
  title: string;
  summary: string;
  impactStat: string;
  span: 'wide' | 'narrow';
  image?: string;
  imageAlt?: string;
  visualType?: 'ac-curve' | 'standby-watts';
  actionTips: string[];
  chatPrompt: string;
}

export interface CaseStudy {
  id: string;
  organization: string;
  location: string;
  timeframe: string;
  headlineMetric: string;
  secondaryMetric: string;
  description: string;
  image?: string;
  imageAlt?: string;
  breakdown: { label: string; before: string; after: string }[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization: string;
  outcome: string;
}

export interface TariffTier {
  id: string;
  label: string;
  ratePerKwh: number;
  desc: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_energi_bijak_1796115303814.jpg';

export const CAMPAIGN_METRICS: CampaignMetric[] = [
  {
    value: '18,4%',
    label: 'Rata-rata penurunan tagihan listrik',
    context: 'Rumah tangga peserta dalam 3 bulan pertama',
  },
  {
    value: '1,42 Juta kWh',
    label: 'Total energi listrik terhemat',
    context: 'Akumulasi 48.200+ peserta ikrar aktif',
  },
  {
    value: '1.136 Ton CO₂',
    label: 'Emisi karbon berhasil dicegah',
    context: 'Periode kampanye Januari–Desember 2026',
  },
  {
    value: '34 Provinsi',
    label: 'Jangkauan komunitas & sekolah',
    context: 'Gerakan warga, kampus, dan perkantoran',
  },
];

export const PILLAR_FILTERS: { id: PillarCategory; label: string }[] = [
  { id: 'semua', label: 'Semua Pilar' },
  { id: 'rumah', label: 'Rumah Tangga' },
  { id: 'kantor', label: 'Kantor & Sekolah' },
  { id: 'surya', label: 'Energi Bersih' },
];

export const ACTION_PILLARS: ActionPillar[] = [
  {
    id: 'pencahayaan-led',
    number: '01.',
    category: 'rumah',
    categoryLabel: 'Rumah Tangga · Pencahayaan',
    title: 'Optimalkan Cahaya Alami & Beralih ke LED',
    summary:
      'Membuka tirai pada pagi hingga sore hari dan mengganti seluruh lampu pijar atau CFL lama dengan lampu LED berlabel hemat energi memangkas konsumsi penerangan hingga 75% tanpa mengurangi kenyamanan ruang.',
    impactStat: 'Hemat 75% daya penerangan · Umur pakai hingga 15.000 jam',
    span: 'wide',
    image: '/src/assets/images/pilar_pencahayaan_led_1796115304806.jpg',
    imageAlt:
      'Ruang keluarga modern dengan pencahayaan alami melalui kisi kayu vertikal dan lampu LED hangat yang efisien',
    actionTips: [
      'Ganti lampu pijar 60W ke LED 8W dengan lumen setara.',
      'Matikan lampu ruang kerja dan lorong saat intensitas cahaya matahari mencukupi.',
      'Gunakan warna dinding cerah untuk memantulkan cahaya alami lebih merata.',
    ],
    chatPrompt:
      'Berapa perkiraan penghematan bulanan jika saya mengganti 10 lampu rumah tangga lama ke lampu LED 9 Watt?',
  },
  {
    id: 'suhu-ac-25',
    number: '02.',
    category: 'kantor',
    categoryLabel: 'Kantor & Sekolah · Pendinginan',
    title: 'Atur Suhu Pendingin Ruangan di 25°C',
    summary:
      'Setiap penurunan 1°C di bawah 25°C memaksa kompresor AC bekerja sekitar 6–8% lebih berat. Menjaga suhu ideal 25°C bersama pembersihan filter rutin memberi kesejukan stabil dengan tagihan terkendali.',
    impactStat: 'Turunkan beban AC hingga 20% per bulan',
    span: 'narrow',
    visualType: 'ac-curve',
    actionTips: [
      'Setel suhu AC di 25°C dan aktifkan mode timer sebelum tidur atau pulang kantor.',
      'Bersihkan saringan udara setiap 2 bulan agar aliran udara lancar.',
      'Tutup celah pintu dan jendela saat AC menyala.',
    ],
    chatPrompt:
      'Bagaimana cara paling efektif menghemat listrik AC di iklim tropis Indonesia tanpa membuat ruangan terasa gerah?',
  },
  {
    id: 'daya-siaga',
    number: '03.',
    category: 'rumah',
    categoryLabel: 'Rumah Tangga · Perangkat Elektronik',
    title: 'Putus Daya Siaga (Vampire Power)',
    summary:
      'Televisi, pengisi daya ponsel, penanak nasi, dan set-top box yang tetap tertancap saat tidak digunakan terus menyedot listrik secara diam-diam sepanjang malam.',
    impactStat: 'Pangkas 8–10% pemborosan listrik bulanan',
    span: 'narrow',
    visualType: 'standby-watts',
    actionTips: [
      'Gunakan stop kontak dengan sakelar pemutus individu di meja kerja dan ruang TV.',
      'Cabut charger segera setelah baterai perangkat terisi penuh.',
      'Atur komputer ke mode tidur otomatis setelah 10 menit tidak aktif.',
    ],
    chatPrompt:
      'Perangkat rumah tangga apa saja yang paling banyak memakan listrik dalam mode standby dan bagaimana cara mengatasinya?',
  },
  {
    id: 'energi-surya',
    number: '04.',
    category: 'surya',
    categoryLabel: 'Energi Bersih · Kemandirian',
    title: 'Transisi Bertahap ke Energi Surya Atap',
    summary:
      'Indonesia menerima penyinaran matahari melimpah sepanjang tahun. Memanfaatkan panel surya atap untuk rumah, balai warga, atau sekolah mengurangi ketergantungan pada pembangkit fosil secara permanen.',
    impactStat: 'Reduksi emisi 1,2–1,6 Ton CO₂ per kWp setiap tahun',
    span: 'wide',
    image: '/src/assets/images/pilar_surya_komunitas_1796115305859.jpg',
    imageAlt:
      'Panel surya monokristalin terpasang rapi di atap gedung komunitas modern yang dikelilingi pepohonan hijau',
    actionTips: [
      'Mulai dari lampu taman dan penerangan teras bertenaga surya mandiri.',
      'Audit kapasitas atap dan beban siang hari sebelum memasang sistem PLTS atap.',
      'Libatkan komunitas RT/RW atau sekolah untuk pengadaan panel surya bersama.',
    ],
    chatPrompt:
      'Apa saja langkah awal dan estimasi biaya memasang panel surya atap skala rumah tangga 1.300–2.200 VA di Indonesia?',
  },
];

export const TARIFF_TIERS: TariffTier[] = [
  { id: '900', label: '900 VA', ratePerKwh: 1352, desc: 'Rumah Tangga R-1M' },
  { id: '1300', label: '1.300 VA', ratePerKwh: 1445, desc: 'Rumah Tangga R-1' },
  { id: '2200', label: '2.200 VA', ratePerKwh: 1445, desc: 'Rumah Tangga R-1' },
  { id: '3500', label: '3.500+ VA', ratePerKwh: 1700, desc: 'Rumah Tangga R-2/R-3' },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'sdn-menteng',
    organization: 'SDN 04 Menteng Hijau',
    location: 'Jakarta Pusat',
    timeframe: 'Evaluasi 4 Bulan · 2026',
    headlineMetric: '-32% Konsumsi Listrik',
    secondaryMetric: 'Hemat Rp 4,8 Juta / Triwulan',
    description:
      'Mengganti 114 lampu neon kelas ke LED 12W, membuka ventilasi silang saat pelajaran pagi, serta menunjuk "Duta Energi Kelas" yang memastikan kipas dan proyektor mati saat jam istirahat.',
    image: '/src/assets/images/studi_kasus_sekolah_1796115304308.jpg',
    imageAlt:
      'Koridor sekolah ramah lingkungan dengan kanopi panel surya, ventilasi kayu alami, dan tanaman tropis',
    breakdown: [
      { label: 'Beban bulanan', before: '3.420 kWh', after: '2.325 kWh' },
      { label: 'Emisi dicegah', before: '—', after: '876 kg CO₂ / bulan' },
    ],
  },
  {
    id: 'graha-nusantara',
    organization: 'Gedung Perkantoran Graha Nusantara',
    location: 'Bandung, Jawa Barat',
    timeframe: 'Audit Tahunan · 2026',
    headlineMetric: '-24% Beban Puncak Siang',
    secondaryMetric: '18,6 Ton CO₂ Dicegah / Tahun',
    description:
      'Menerapkan zonasi pencahayaan otomatis di area koridor, menetapkan standar suhu chiller lantai kerja di 25°C, dan menjadwalkan pemutusan daya komputer kantor setelah pukul 19.00 WIB.',
    breakdown: [
      { label: 'Intensitas energi', before: '218 kWh/m²', after: '165 kWh/m²' },
      { label: 'Penghematan biaya', before: '—', after: 'Rp 39,2 Juta / tahun' },
      { label: 'Karyawan terlibat', before: '—', after: '320 orang di 6 lantai' },
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'ratna-sari',
    quote:
      'Sebelumnya tagihan listrik rumah kami selalu di atas Rp 680 ribu per bulan. Setelah menyetel AC 25°C, mengganti 12 lampu ke LED, dan memakai sakelar pemutus di ruang keluarga, tagihan stabil di Rp 515 ribu dalam dua bulan berturut-turut.',
    name: 'Ratna Sari',
    role: 'Ketua RW 07 Sukmajaya',
    organization: 'Komunitas Warga Depok',
    outcome: 'Hemat Rp 165.000/bulan · 42 KK ikut gerakan',
  },
  {
    id: 'hendra-wijaya',
    quote:
      'Audit sederhana dari panduan Energi Bijak menunjukkan 11% listrik kantor terbuang dari perangkat standby di akhir pekan. Perubahan prosedur mematikan panel non-esensial langsung menurunkan tagihan tanpa investasi alat mahal.',
    name: 'Hendra Wijaya',
    role: 'Manajer Fasilitas',
    organization: 'PT Karya Mandiri, Surabaya',
    outcome: 'Turun 14,5% pemakaian kWh kuartal pertama',
  },
];

export const PLEDGE_COMMITMENTS = [
  'Menyetel suhu AC minimal 25°C dan mematikan saat ruangan kosong',
  'Mengganti lampu pijar/lama secara bertahap dengan lampu LED hemat daya',
  'Mencabut pengisi daya & perangkat elektronik yang tidak dipakai',
  'Memanfaatkan pencahayaan serta ventilasi alami di siang hari',
];

export const CHATBOT_STARTER_PROMPTS = [
  'Bagaimana cara paling cepat menurunkan tagihan listrik rumah 1.300 VA?',
  'Berapa banyak listrik yang boros dari TV dan charger yang tetap dicolok?',
  'Kenapa suhu AC 25°C paling disarankan untuk hemat energi?',
  'Apakah pasang panel surya atap cocok untuk rumah tangga di Indonesia?',
];
