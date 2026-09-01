import { Medicine, Category, Promo, PharmacyService, Article, PharmacyInfo, StaffMember, ActivityLog, AdminNotification } from '../types/pharmacy';

export const initialCategories: Category[] = [
  {
    id: 'cat-1',
    name: 'Obat Bebas',
    slug: 'obat-bebas',
    description: 'Obat yang dapat dibeli tanpa resep dokter (Logo Lingkaran Hijau).',
    iconName: 'Pill'
  },
  {
    id: 'cat-2',
    name: 'Obat Bebas Terbatas',
    slug: 'obat-bebas-terbatas',
    description: 'Obat yang dapat dibeli tanpa resep dengan tanda peringatan khusus (Logo Lingkaran Biru).',
    iconName: 'ShieldAlert'
  },
  {
    id: 'cat-3',
    name: 'Obat Keras & Resep',
    slug: 'obat-keras-resep',
    description: 'Obat yang memerlukan resep dokter atau konsultasi apoteker (Logo Lingkaran Merah K).',
    iconName: 'FileText'
  },
  {
    id: 'cat-4',
    name: 'Vitamin & Suplemen',
    slug: 'vitamin-suplemen',
    description: 'Suplemen daya tahan tubuh, multivitamin anak & dewasa, dan mineral.',
    iconName: 'HeartPulse'
  },
  {
    id: 'cat-5',
    name: 'Alat Kesehatan',
    slug: 'alat-kesehatan',
    description: 'Tensimeter, termometer digital, oximeter, masker medis, dan alat bantu.',
    iconName: 'Activity'
  },
  {
    id: 'cat-6',
    name: 'Perawatan Bayi & Anak',
    slug: 'perawatan-bayi',
    description: 'Minyak telon, balsem anak, vitamin nafsu makan, dan perlengkapan higienitas bayi.',
    iconName: 'Baby'
  },
  {
    id: 'cat-7',
    name: 'Kosmetik Farmasi',
    slug: 'kosmetik-farmasi',
    description: 'Dermakosmetik, pembersih wajah dermatologis, pelembap hipoalergenik.',
    iconName: 'Sparkles'
  },
  {
    id: 'cat-8',
    name: 'P3K & Antiseptik',
    slug: 'p3k',
    description: 'Perban, plester luka, obat luka cair, cairan antiseptik, dan kasa steril.',
    iconName: 'Cross'
  }
];

export const initialMedicines: Medicine[] = [
  {
    id: 'med-1',
    name: 'Paracetamol 500mg (Strip 10 Kaplet)',
    genericName: 'Paracetamol / Acetaminophen',
    category: 'Obat Bebas',
    dosage: '500 mg',
    unit: 'Strip @ 10 Kaplet',
    price: 8500,
    stockStatus: 'tersedia',
    stockCount: 145,
    requiresPrescription: false,
    bpomNumber: 'DBL9504309804A1',
    description: 'Obat penurun demam dan pereda nyeri ringan hingga sedang seperti sakit kepala, sakit gigi, dan nyeri otot.',
    composition: 'Tiap kaplet mengandung Paracetamol 500 mg.',
    indication: 'Meringankan rasa sakit pada sakit kepala, sakit gigi, dan menurunkan demam.',
    dosageInstruction: 'Dewasa: 1-2 kaplet, 3-4 kali sehari. Anak 6-12 tahun: 1/2 - 1 kaplet, 3-4 kali sehari sesudah makan.',
    sideEffects: 'Jarang terjadi, penggunaan jangka panjang dosis besar dapat menyebabkan kerusakan fungsi hati.',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
    isActive: true,
    isFeatured: true,
    updatedAt: '2026-08-28'
  },
  {
    id: 'med-2',
    name: 'Blackmores Multivitamin & Minerals 60 Tablet',
    genericName: 'Multivitamin Complex + Bioflavonoids',
    category: 'Vitamin & Suplemen',
    dosage: 'Tablet Salut Selaput',
    unit: 'Botol @ 60 Tablet',
    price: 185000,
    stockStatus: 'tersedia',
    stockCount: 42,
    requiresPrescription: false,
    bpomNumber: 'SI164507181',
    description: 'Suplemen multivitamin lengkap mengandung nutrisi esensial untuk menjaga stamina dan memelihara daya tahan tubuh harian.',
    composition: 'Vitamin A, B Complex (B1, B2, B3, B5, B6, B12), C, D3, E, Zinc, Kalsium, Asam Folat, dan Magnesium.',
    indication: 'Membantu memelihara kesehatan tubuh dan memenuhi kebutuhan vitamin serta mineral harian.',
    dosageInstruction: 'Dewasa: 1 tablet sehari setelah sarapan atau makan pagi.',
    sideEffects: 'Aman jika dikonsumsi sesuai aturan. Konsultasikan jika memiliki riwayat gangguan ginjal.',
    image: 'https://images.unsplash.com/photo-1550572017-ed200f5e6343?auto=format&fit=crop&w=600&q=80',
    isActive: true,
    isFeatured: true,
    updatedAt: '2026-08-27'
  },
  {
    id: 'med-3',
    name: 'Amoxicillin Trihydrate 500mg',
    genericName: 'Amoxicillin Trihydrate',
    category: 'Obat Keras & Resep',
    dosage: '500 mg',
    unit: 'Strip @ 10 Kapsul',
    price: null,
    stockStatus: 'tersedia',
    stockCount: 90,
    requiresPrescription: true,
    bpomNumber: 'GKL9802311201A1',
    description: 'Antibiotik spektrum luas turunan penisilin untuk mengatasi infeksi bakteri pada saluran pernapasan, saluran kemih, dan kulit.',
    composition: 'Tiap kapsul mengandung Amoxicillin Trihydrate setara Amoxicillin anhidrat 500 mg.',
    indication: 'Infeksi bakteri saluran napas atas & bawah, otitis media, infeksi saluran kemih genital, dan infeksi kulit.',
    dosageInstruction: 'Wajib sesuai resep dokter. Dewasa: 250-500 mg tiap 8 jam. Harus dihabiskan untuk mencegah resistensi antibiotik.',
    sideEffects: 'Mual, ruam kulit, diare ringan. Segera hentikan bila timbul reaksi alergi berat.',
    image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=600&q=80',
    isActive: true,
    isFeatured: false,
    updatedAt: '2026-08-25'
  },
  {
    id: 'med-4',
    name: 'Tensimeter Digital Omron HEM-7120',
    genericName: 'Automatic Blood Pressure Monitor',
    category: 'Alat Kesehatan',
    dosage: 'Unit Alat Medis',
    unit: '1 Set (Mesin + Manset + Baterai)',
    price: 495000,
    stockStatus: 'tersedia',
    stockCount: 18,
    requiresPrescription: false,
    bpomNumber: 'AKL20501614050',
    description: 'Alat ukur tekanan darah digital otomatis dengan teknologi IntelliSense untuk pengukuran akurat dan nyaman di rumah.',
    composition: 'Unit monitor, manset standar (lingkar lengan 22-32 cm), 4 baterai AA, buku panduan & kartu garansi resmi 5 tahun.',
    indication: 'Pemantauan tekanan darah dan detak jantung mandiri untuk deteksi dini hipertensi.',
    dosageInstruction: 'Pasang manset 1-2 cm di atas siku lengan kiri, tekan tombol start saat posisi duduk rileks tanpa berbicara.',
    sideEffects: 'Tidak ada.',
    image: 'https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?auto=format&fit=crop&w=600&q=80',
    isActive: true,
    isFeatured: true,
    updatedAt: '2026-08-29'
  },
  {
    id: 'med-5',
    name: 'Cetirizine HCl 10mg (Strip 10 Tablet)',
    genericName: 'Cetirizine Hydrochloride',
    category: 'Obat Bebas Terbatas',
    dosage: '10 mg',
    unit: 'Strip @ 10 Tablet',
    price: 9500,
    stockStatus: 'tersedia',
    stockCount: 88,
    requiresPrescription: false,
    bpomNumber: 'DTL0934008910A1',
    description: 'Antihistamin generasi kedua untuk mengatasi gejala rinitis alergi (bersin, hidung gatal/berair), biduran, dan gatal kulit.',
    composition: 'Tiap tablet mengandung Cetirizine HCl 10 mg.',
    indication: 'Pengobatan rinitis alergi menahun, rinitis alergi musiman, dan urtikaria idiopatik kronis.',
    dosageInstruction: 'Dewasa dan anak usia > 12 tahun: 1 tablet (10 mg) sekali sehari pada malam hari.',
    sideEffects: 'Mengantuk ringan pada sebagian orang, mulut kering, pusing.',
    image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=600&q=80',
    isActive: true,
    isFeatured: false,
    updatedAt: '2026-08-20'
  },
  {
    id: 'med-6',
    name: 'Minyak Telon Plus Doodle 100ml',
    genericName: 'Oleum Cajuputi + Oleum Anisi + Lavender',
    category: 'Perawatan Bayi & Anak',
    dosage: 'Cairan Obat Luar 100 ml',
    unit: 'Botol @ 100 ml',
    price: 38000,
    stockStatus: 'tersedia',
    stockCount: 55,
    requiresPrescription: false,
    bpomNumber: 'TR185611011',
    description: 'Minyak telon formulasi lembut dengan aroma green tea khas, menghangatkan tubuh bayi sekaligus melindungi dari gigitan nyamuk hingga 8 jam.',
    composition: 'Oleum Cajuputi 47%, Oleum Anisi 8%, Oleum Cocos 43%, Essential Green Tea Oil 2%.',
    indication: 'Mencegah perut kembung, memberikan kehangatan, dan melindungi kulit bayi dari gigitan serangga.',
    dosageInstruction: 'Usapkan merata pada dada, perut, pinggang, dan telapak kaki bayi sehabis mandi atau saat cuaca dingin.',
    sideEffects: 'Hanya untuk pemakaian luar. Hentikan jika terjadi iritasi kemerahan.',
    image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=600&q=80',
    isActive: true,
    isFeatured: false,
    updatedAt: '2026-08-26'
  },
  {
    id: 'med-7',
    name: 'Betadine Antiseptic Solution 60ml',
    genericName: 'Povidone Iodine 10%',
    category: 'P3K & Antiseptik',
    dosage: 'Cairan 60 ml',
    unit: 'Botol @ 60 ml',
    price: 28500,
    stockStatus: 'tersedia',
    stockCount: 64,
    requiresPrescription: false,
    bpomNumber: 'DKL7813700641A1',
    description: 'Antiseptik luka serbaguna untuk mencegah dan mengatasi infeksi pada luka lecet, luka potong, luka gores, dan luka bakar ringan.',
    composition: 'Povidone Iodine 10% setara dengan Iodine 1%.',
    indication: 'Pertolongan pertama pencegahan infeksi pada luka terbuka dan sterilisasi area kulit sebelum tindakan medis kecil.',
    dosageInstruction: 'Bersihkan luka terlebih dahulu, lalu oleskan atau teteskan Betadine pada area luka secukupnya, dapat ditutup kasa steril.',
    sideEffects: 'Jarang terjadi, reaksi alergi iodium lokal pada kulit sensitif.',
    image: 'https://images.unsplash.com/photo-1603555501671-8f96b3fce8b4?auto=format&fit=crop&w=600&q=80',
    isActive: true,
    isFeatured: false,
    updatedAt: '2026-08-24'
  },
  {
    id: 'med-8',
    name: 'Omeprazole 20mg (Kapsul Pelepasan Lambat)',
    genericName: 'Omeprazole',
    category: 'Obat Keras & Resep',
    dosage: '20 mg',
    unit: 'Strip @ 10 Kapsul',
    price: null,
    stockStatus: 'stok_terbatas',
    stockCount: 9,
    requiresPrescription: true,
    bpomNumber: 'GKL0802339501A1',
    description: 'Penghambat pompa proton (PPI) yang bekerja menurunkan produksi asam lambung berlebih pada tukak lambung dan GERD.',
    composition: 'Tiap kapsul mengandung Omeprazole enteric coated pellets 20 mg.',
    indication: 'Tukak lambung, tukak duodenum, refluks esofagitis, dan sindrom Zollinger-Ellison.',
    dosageInstruction: 'Sesuai resep dokter. Biasanya 1 kapsul (20 mg) sehari sekali, diminum pagi hari sebelum makan ditelan utuh.',
    sideEffects: 'Sakit kepala, diare, konstipasi ringan, perut kembung.',
    image: 'https://images.unsplash.com/photo-1576073719676-aa955fc6b5a9?auto=format&fit=crop&w=600&q=80',
    isActive: true,
    isFeatured: false,
    updatedAt: '2026-08-28'
  },
  {
    id: 'med-9',
    name: 'Redoxon Double Action Effervescent Rasa Jeruk',
    genericName: 'Vitamin C 1000mg + Zinc 10mg',
    category: 'Vitamin & Suplemen',
    dosage: 'Tablet Larut Air (Effervescent)',
    unit: 'Tube @ 10 Tablet',
    price: 49500,
    stockStatus: 'tersedia',
    stockCount: 78,
    requiresPrescription: false,
    bpomNumber: 'SD071531651',
    description: 'Kombinasi optimal Vitamin C dosis tinggi dan Zinc untuk perlindungan ganda sistem imun saat cuaca tidak menentu atau tubuh terasa lelah.',
    composition: 'Vitamin C 1000 mg, Zinc 10 mg.',
    indication: 'Membantu memelihara daya tahan tubuh dan mempercepat masa pemulihan setelah sakit.',
    dosageInstruction: 'Dewasa: 1 tablet effervescent dilarutkan ke dalam segelas air (200 ml) diminum sekali sehari sesudah makan.',
    sideEffects: 'Penggunaan berlebihan dapat memicu rasa perih di lambung pada penderita gastritis kronis.',
    image: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&w=600&q=80',
    isActive: true,
    isFeatured: true,
    updatedAt: '2026-08-29'
  },
  {
    id: 'med-10',
    name: 'Termometer Digital Fleksibel Microlife MT-200',
    genericName: 'Digital Clinical Thermometer',
    category: 'Alat Kesehatan',
    dosage: '10 Detik Fast Read',
    unit: '1 Pcs + Case Pelindung',
    price: 78000,
    stockStatus: 'tersedia',
    stockCount: 30,
    requiresPrescription: false,
    bpomNumber: 'AKL20901021285',
    description: 'Termometer digital dengan ujung probe fleksibel lembut, waterproof, dan hasil pengukuran akurat cepat dalam 10 detik.',
    composition: 'Unit termometer digital tahan air, layar LCD dengan backlight, bebas merkuri.',
    indication: 'Pengukuran suhu tubuh oral, rektal, atau ketiak untuk bayi, anak, dan dewasa.',
    dosageInstruction: 'Nyalakan alat, letakkan ujung sensor pada ketiak atau rongga mulut, tunggu hingga terdengar bunyi bip sinyal selesai.',
    sideEffects: 'Tidak ada.',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80',
    isActive: true,
    isFeatured: false,
    updatedAt: '2026-08-22'
  },
  {
    id: 'med-11',
    name: 'Hansaplast Plester Luka Standar (Amplop 10 Lembar)',
    genericName: 'Sterile Wound Plaster',
    category: 'P3K & Antiseptik',
    dosage: 'Ukuran Standar 19x65 mm',
    unit: 'Amplop @ 10 Plester',
    price: 6500,
    stockStatus: 'tersedia',
    stockCount: 180,
    requiresPrescription: false,
    bpomNumber: 'AKL10902120011',
    description: 'Plester penutup luka elastis dengan bantalan steril anti-lengket yang melindungi luka dari kotoran dan bakteri.',
    composition: 'Bantalan luka dengan Silver Technology antiseptik, perekat hipoalergenik yang breathable.',
    indication: 'Menutup dan melindungi luka kecil seperti goresan, lecet, atau sayatan pisau.',
    dosageInstruction: 'Bersihkan luka dan keringkan area sekitar, tempelkan plester tanpa ditarik berlebihan. Ganti minimal 1x sehari.',
    sideEffects: 'Tidak ada.',
    image: 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=600&q=80',
    isActive: true,
    isFeatured: false,
    updatedAt: '2026-08-21'
  },
  {
    id: 'med-12',
    name: 'Cetaphil Gentle Skin Cleanser 125ml',
    genericName: 'Dermatological Gentle Cleanser',
    category: 'Kosmetik Farmasi',
    dosage: 'Pembersih Lembut 125 ml',
    unit: 'Botol @ 125 ml',
    price: 115000,
    stockStatus: 'habis',
    stockCount: 0,
    requiresPrescription: false,
    bpomNumber: 'NC14211200001',
    description: 'Formula lembut bebas sabun dan pewangi buatan, direkomendasikan dokter kulit untuk kulit sensitif, kering, atau eksim.',
    composition: 'Water, Cetyl Alcohol, Propylene Glycol, Sodium Lauryl Sulfate, Stearyl Alcohol, Methylparaben.',
    indication: 'Membersihkan kotoran dan sisa makeup tanpa mengikis kelembapan alami skin barrier.',
    dosageInstruction: 'Gunakan dengan atau tanpa air. Usapkan merata pada wajah, pijat lembut, lalu bilas bersih atau seka dengan handuk lembut.',
    sideEffects: 'Hipoalergenik, sangat ramah untuk kulit rentan iritasi.',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80',
    isActive: true,
    isFeatured: false,
    updatedAt: '2026-08-29'
  }
];

export const initialPromos: Promo[] = [
  {
    id: 'promo-1',
    title: 'Paket Siaga Imun Keluarga',
    subtitle: 'Diskon 20% untuk semua pembelian Multivitamin & Suplemen Daya Tahan Tubuh.',
    discountText: 'Hemat s/d 20%',
    bannerImage: 'https://images.unsplash.com/photo-1577401239170-897942555fb3?auto=format&fit=crop&w=1000&q=80',
    startDate: '2026-08-01',
    endDate: '2026-09-15',
    isActive: true,
    targetCategory: 'Vitamin & Suplemen',
    code: 'IMUNSEHAT20',
    terms: 'Berlaku untuk pembelian langsung di apotek maupun pesan antar via WhatsApp.'
  },
  {
    id: 'promo-2',
    title: 'Cek Gula Darah & Kolesterol Hemat',
    subtitle: 'Paket pemeriksaan tekanan darah + gula darah sewaktu hanya Rp 15.000 setiap hari Sabtu & Minggu.',
    discountText: 'Spesial Akhir Pekan',
    bannerImage: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=1000&q=80',
    startDate: '2026-08-15',
    endDate: '2026-09-30',
    isActive: true,
    targetCategory: 'Alat Kesehatan',
    code: 'CEKWEEKEND',
    terms: 'Dilayani langsung oleh Apoteker / Tenaga Teknis Kefarmasian jaga.'
  },
  {
    id: 'promo-3',
    title: 'Gratis Antar Obat Radius 5 KM',
    subtitle: 'Belanja minimal Rp 50.000, obat kami antarkan langsung ke rumah Anda tanpa biaya kirim.',
    discountText: 'Free Delivery',
    bannerImage: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1000&q=80',
    startDate: '2026-08-01',
    endDate: '2026-12-31',
    isActive: true,
    code: 'ANTARGRATIS',
    terms: 'Berlaku untuk area sekitar lingkungan apotek dalam jarak maksimal 5 kilometer.'
  }
];

export const initialServices: PharmacyService[] = [
  {
    id: 'serv-1',
    name: 'Konsultasi Apoteker Bebas Biaya',
    shortDescription: 'Konsultasi aturan pakai obat, interaksi obat, dan rekomendasi swamedikasi langsung dengan Apoteker berlisensi.',
    fullDescription: 'Dapatkan penjelasan profesional mengenai cara minum obat yang benar, efek samping yang perlu diwaspadai, penyimpanan obat, serta pemilihan obat bebas untuk keluhan ringan sehari-hari. Pelayanan ini 100% gratis untuk seluruh warga.',
    iconName: 'UserCheck',
    isFree: true,
    feeEstimate: 'Gratis',
    displayOrder: 1,
    isActive: true
  },
  {
    id: 'serv-2',
    name: 'Cek Tekanan Darah, Gula & Kolesterol',
    shortDescription: 'Pemeriksaan cepat dan akurat tekanan darah, gula darah sewaktu, asam urat, dan profil kolesterol.',
    fullDescription: 'Layanan pemeriksaan kesehatan rutin berkala menggunakan alat medis digital terkalibrasi resmi. Dilengkapi kartu catatan monitoring kesehatan pribadi untuk konsultasi dokter keluarga Anda.',
    iconName: 'Activity',
    isFree: false,
    feeEstimate: 'Mulai Rp 5.000',
    displayOrder: 2,
    isActive: true
  },
  {
    id: 'serv-3',
    name: 'Layanan Antar Obat ke Rumah',
    shortDescription: 'Pengiriman obat cepat dan higienis langsung ke depan pintu rumah Anda di area lingkungan sekitar.',
    fullDescription: 'Tidak sempat keluar rumah saat sedang sakit? Cukup kirimkan foto resep atau daftar obat via WhatsApp kami, tim kurir apotek kami akan mengantarkan dengan kemasan aman dan petunjuk konsumsi lengkap.',
    iconName: 'Truck',
    isFree: false,
    feeEstimate: 'Gratis s/d 5 KM (Min. Rp 50rb)',
    displayOrder: 3,
    isActive: true
  },
  {
    id: 'serv-4',
    name: 'Pelayanan Resep & Racik Obat',
    shortDescription: 'Penebusan resep dokter umum dan spesialis dengan standar Good Pharmacy Practice (GPP) yang higienis.',
    fullDescription: 'Fasilitas ruang racik bersih bersertifikasi untuk pembuatan puyer anak, kapsul racikan khusus, sirup suspensi, dan salep dermatologis sesuai resep dokter Anda dengan ketelitian dosis maksimal.',
    iconName: 'FlaskConical',
    isFree: false,
    feeEstimate: 'Sesuai Resep',
    displayOrder: 4,
    isActive: true
  },
  {
    id: 'serv-5',
    name: 'Pelayanan Peserta BPJS & Asuransi',
    shortDescription: 'Menerima koordinasi obat kronis (PRB) dan kerja sama asuransi kesehatan swasta rekanan.',
    fullDescription: 'Membantu pasien penyakit kronis (Hipertensi, Diabetes Mellitus, Jantung) dalam pengambilan obat rutin bulanan dengan panduan kepatuhan minum obat secara teratur.',
    iconName: 'ShieldCheck',
    isFree: true,
    feeEstimate: 'Sesuai Rekanan',
    displayOrder: 5,
    isActive: true
  },
  {
    id: 'serv-6',
    name: 'Penyediaan & Pengisian Kotak P3K',
    shortDescription: 'Paket P3K standar Kemenaker untuk kantor, sekolah, rumah ibadah, dan kendaraan pribadi.',
    fullDescription: 'Kami melayani perakitan paket kotak P3K lengkap sesuai regulasi kesehatan kerja serta layanan audit berkala untuk mengganti obat yang telah mendekati masa kedaluwarsa.',
    iconName: 'BriefcaseMedical',
    isFree: false,
    feeEstimate: 'Kustom Paket',
    displayOrder: 6,
    isActive: true
  }
];

export const initialArticles: Article[] = [
  {
    id: 'art-1',
    title: 'Panduan Membaca Label Obat & Arti Warna Lingkaran pada Kemasan',
    slug: 'panduan-membaca-label-obat-dan-logo',
    category: 'Panduan Obat',
    excerpt: 'Ketahui perbedaan penting antara logo lingkaran Hijau, Biru, Merah dengan huruf K, dan Narkotika agar Anda aman mengonsumsi obat.',
    content: `
Mengonsumsi obat dengan aman dimulai dari pemahaman terhadap tanda peringatan pada kemasan. Badan Pengawas Obat dan Makanan (BPOM) Republik Indonesia menetapkan tanda visual berupa lingkaran warna untuk membedakan tingkat keamanan obat.

### 1. Lingkaran Hijau Garis Tepi Hitam (Obat Bebas)
Obat ini dapat dibeli secara bebas di apotek, toko obat berizin, maupun swalayan tanpa resep dokter. Contohnya adalah Paracetamol untuk demam atau Vitamin C. Meskipun bebas, tetap baca aturan pakai dan dosis maksimal harian.

### 2. Lingkaran Biru Garis Tepi Hitam (Obat Bebas Terbatas)
Obat yang sebenarnya tergolong obat keras namun dalam jumlah dan konsentrasi tertentu masih boleh dibeli tanpa resep dokter di apotek resmi. Selalu disertai salah satu dari tanda peringatan P.No 1 sampai P.No 6 (contoh: "Awas! Obat Keras. Bacalah aturan memakainya"). Contoh: Cetirizine tablet, obat batuk dekstrometorfan.

### 3. Lingkaran Merah dengan Huruf 'K' Hitam (Obat Keras)
Obat ini HANYA boleh diperoleh dan ditebus dengan resep dokter resmi di apotek, atau melalui konsultasi langsung dengan Apoteker untuk daftar Obat Wajib Apotek (OWA). Contohnya meliputi semua jenis antibiotik (Amoxicillin, Ciprofloxacin), obat antihipertensi, obat penurun asam lambung dosis tinggi (Omeprazole), dan antidiabetes.

### 4. Lingkaran Merah dengan Palang Medis (Narkotika & Psikotropika)
Obat dengan pengawasan sangat ketat karena memiliki potensi ketergantungan fisik dan psikis. Hanya dapat diserahkan dengan resep asli dokter bernomor SIP aktif.

**Tips Aman dari Apoteker Kami:**
Selalu cek KLIK sebelum membeli obat:
- **K**: Kemasan dalam kondisi baik
- **L**: Label dibaca dengan teliti
- **I**: Izin edar BPOM terverifikasi
- **K**: Kedaluwarsa belum terlewati
    `,
    coverImage: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1000&q=80',
    author: 'Apt. Siti Rahma, S.Farm',
    authorRole: 'Apoteker Penanggung Jawab',
    publishedAt: '2026-08-25',
    readTimeMinutes: 4,
    isPublished: true,
    tags: ['Edukasi Obat', 'BPOM', 'Tips Apoteker']
  },
  {
    id: 'art-2',
    title: 'Mengapa Antibiotik Wajib Dihabiskan Walaupun Tubuh Sudah Merasa Enak?',
    slug: 'mengapa-antibiotik-wajib-dihabiskan',
    category: 'Info Penyakit',
    excerpt: 'Menghentikan antibiotik sebelum waktunya menjadi penyebab utama bakteri menjadi kebal (resistensi antibiotik) yang berbahaya.',
    content: `
Banyak orang merasa telah sembuh di hari kedua atau ketiga setelah meminum antibiotik, lalu memutuskan untuk menghentikan pengobatan dengan alasan "daripada kebanyakan kimia". Padahal, kebiasaan ini sangat berbahaya bagi kesehatan Anda dan masyarakat luas.

### Apa yang Terjadi Saat Anda Berhenti Minum Antibiotik Terlalu Dini?
Ketika Anda meminum antibiotik, bakteri yang paling lemah akan mati lebih dulu dalam 24-48 jam pertama. Hal ini menyebabkan gejala seperti demam, batuk, atau nyeri mereda dengan cepat.

Namun, bakteri yang lebih kuat dan tahan masih bertahan hidup di dalam tubuh. Jika pengobatan dihentikan sebelum semua bakteri tuntas tereliminasi:
1. Bakteri yang tersisa akan bermutasi dan mempelajari cara melawan antibiotik tersebut.
2. Bakteri yang bermutasi akan berkembang biak kembali, menyebabkan infeksi kambuh.
3. Kali ini, antibiotik yang sama tidak akan mempan lagi (terjadi **Resistensi Antibiotik**).

### Aturan Emas Penggunaan Antibiotik:
- Hanya minum antibiotik jika diresepkan dokter untuk infeksi bakteri (Flu dan batuk biasa akibat virus TIDAK membutuhkan antibiotik).
- Habiskan seluruh obat sesuai durasi hari yang ditentukan dokter dan apoteker.
- Jangan pernah membagikan antibiotik sisa kepada keluarga atau teman yang memiliki keluhan serupa.
    `,
    coverImage: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=1000&q=80',
    author: 'Apt. Budi Santoso, M.Farm',
    authorRole: 'Apoteker Pendamping',
    publishedAt: '2026-08-18',
    readTimeMinutes: 5,
    isPublished: true,
    tags: ['Antibiotik', 'Resistensi Bakteri', 'Kesehatan Keluarga']
  },
  {
    id: 'art-3',
    title: 'Tips Menjaga Tekanan Darah Stabil untuk Lansia di Rumah',
    slug: 'tips-menjaga-tekanan-darah-stabil-lansia',
    category: 'Tips Kesehatan',
    excerpt: 'Langkah sederhana pengaturan pola makan rendah garam, aktivitas fisik ringan, dan tips rutin memantau tensi secara mandiri.',
    content: `
Hipertensi sering disebut sebagai *the silent killer* karena kerap tidak menimbulkan gejala yang nyata hingga terjadi komplikasi serius seperti stroke atau serangan jantung. Bagi keluarga yang memiliki orang tua lanjut usia di rumah, berikut panduan praktis menjaga kestabilan tekanan darah.

### 1. Batasi Asupan Natrium / Garam Dapur
Batasi konsumsi garam maksimal 1 sendok teh (5 gram) per hari untuk seluruh masakan. Hindari makanan kaleng, mie instan, makanan yang diawetkan, dan penyedap rasa berlebih.

### 2. Jadwalkan Pengukuran Tekanan Darah di Waktu yang Sama
Lakukan pengecekan tensi di rumah setiap pagi hari sekitar 1 jam setelah bangun tidur (sebelum minum obat tensi) dan malam hari sebelum tidur. Catat hasilnya di buku kontrol kesehatan.

### 3. Jaga Kepatuhan Minum Obat Antihipertensi
Obat hipertensi bekerja mengontrol tekanan darah setiap hari, bukan sekadar diminum saat kepala terasa pusing atau tengkuk kaku. Minumlah obat pada jam yang sama setiap harinya.

Apotek Sehat Bersama menyediakan layanan cek tensi gratis bagi warga lansia setiap hari kerja. Silakan mampir dan berkonsultasi dengan apoteker kami!
    `,
    coverImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80',
    author: 'Apt. Siti Rahma, S.Farm',
    authorRole: 'Apoteker Penanggung Jawab',
    publishedAt: '2026-08-10',
    readTimeMinutes: 3,
    isPublished: true,
    tags: ['Hipertensi', 'Kesehatan Lansia', 'Pola Hidup Sehat']
  }
];

export const initialPharmacyInfo: PharmacyInfo = {
  name: 'Apotek Sehat Bersama',
  tagline: 'Apotek Terpercaya di Lingkungan Anda — Melayani dengan Hati, Ramah & Terjamin Asli',
  siaNumber: '503/042/SIA/DPMPTSP/2023',
  sipaNumber: '19881014/SIPA_32.73/2022/2019',
  address: 'Jl. Kesehatan Raya No. 128, RT 03 / RW 07, Kel. Sukamaju, Kec. Cibeunying Kidul',
  districtCity: 'Kota Bandung, Jawa Barat',
  postalCode: '40124',
  phone: '(022) 723-8899',
  whatsappNumber: '6281234567890',
  email: 'apotek.sehatbersama@gmail.com',
  googleMapsUrl: 'https://maps.google.com/?q=-6.9034443,107.6186851',
  googleMapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15843.518687352347!2d107.6186851!3d-6.9034443!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwNTQnMTIuNCJTIDEwN8KwMzcnMDcuMyJF!5e0!3m2!1sid!2sid!4v1620000000000',
  aboutText: 'Apotek Sehat Bersama berdiri sejak tahun 2014 dengan komitmen menghadirkan layanan kefarmasian yang ramah, terjangkau, dan berorientasi pada keselamatan pasien di lingkungan masyarakat. Kami menjamin 100% keaslian obat langsung dari distributor resmi bersertifikat CDOB (Cara Distribusi Obat yang Baik) serta menyediakan ruang konsultasi edukatif bebas biaya bersama Apoteker kami.',
  establishedYear: '2014',
  operatingHours: [
    { day: 'Senin', open: '08:00', close: '22:00', isClosed: false },
    { day: 'Selasa', open: '08:00', close: '22:00', isClosed: false },
    { day: 'Rabu', open: '08:00', close: '22:00', isClosed: false },
    { day: 'Kamis', open: '08:00', close: '22:00', isClosed: false },
    { day: 'Jumat', open: '08:00', close: '22:00', isClosed: false },
    { day: 'Sabtu', open: '08:00', close: '22:00', isClosed: false },
    { day: 'Minggu', open: '09:00', close: '21:00', isClosed: false },
  ],
  socialMedia: {
    instagram: '@apotek.sehatbersama',
    facebook: 'Apotek Sehat Bersama Official',
    tiktok: '@sehatbersama.pharmacy'
  },
  pharmacists: [
    {
      id: 'ph-1',
      name: 'Apt. Siti Rahma, S.Farm',
      title: 'Apoteker Penanggung Jawab Apotek (APA)',
      sipa: '19881014/SIPA_32.73/2022/2019',
      photo: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80',
      role: 'Penanggung Jawab Teknis & Pelayanan Informasi Obat (PIO)',
      bio: 'Lulusan Farmasi Universitas Padjadjaran dengan pengalaman lebih dari 12 tahun di bidang farmasi komunitas dan konseling pasien kronis.'
    },
    {
      id: 'ph-2',
      name: 'Apt. Budi Santoso, M.Farm',
      title: 'Apoteker Pendamping',
      sipa: '19920315/SIPA_32.73/2023/1045',
      photo: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=500&q=80',
      role: 'Spesialis Peracikan Resep & Edukasi Swamedikasi',
      bio: 'Fokus pada standardisasi Good Pharmacy Practice, peracikan obat steril dermatologis, dan penyuluhan kesehatan lansia.'
    }
  ]
};

export const initialStaff: StaffMember[] = [
  {
    id: 'staff-1',
    name: 'Apt. Siti Rahma, S.Farm',
    email: 'sitirahma@apoteksehat.id',
    role: 'Owner',
    status: 'Active',
    lastLogin: 'Hari ini, 10:15 WIB',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'staff-2',
    name: 'Bambang Irawan, A.Md.Farm',
    email: 'bambang.farm@apoteksehat.id',
    role: 'Staff',
    status: 'Active',
    lastLogin: 'Kemarin, 16:45 WIB',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'staff-3',
    name: 'Dewi Lestari, A.Md.Farm',
    email: 'dewi.lestari@apoteksehat.id',
    role: 'Staff',
    status: 'Active',
    lastLogin: '2 hari lalu',
    avatar: 'https://images.unsplash.com/photo-1594824813501-4835848e02d6?auto=format&fit=crop&w=200&q=80'
  }
];

export const initialActivityLogs: ActivityLog[] = [
  {
    id: 'log-1',
    action: 'Memperbarui stok Paracetamol 500mg (+50 kaplet)',
    user: 'Apt. Siti Rahma (Owner)',
    timestamp: '15 menit yang lalu',
    type: 'stock'
  },
  {
    id: 'log-2',
    action: 'Mengaktifkan promo "Paket Siaga Imun Keluarga"',
    user: 'Apt. Siti Rahma (Owner)',
    timestamp: '2 jam yang lalu',
    type: 'promo'
  },
  {
    id: 'log-3',
    action: 'Menambahkan artikel edukasi baru "Panduan Membaca Label Obat"',
    user: 'Apt. Siti Rahma (Owner)',
    timestamp: 'Kemarin, 14:30 WIB',
    type: 'article'
  },
  {
    id: 'log-4',
    action: 'Memperbarui status stok Omeprazole 20mg menjadi "Stok Terbatas"',
    user: 'Bambang Irawan (Staff)',
    timestamp: '2 hari yang lalu',
    type: 'stock'
  },
  {
    id: 'log-5',
    action: 'Menyesuaikan jam operasional hari Minggu',
    user: 'Apt. Siti Rahma (Owner)',
    timestamp: '3 hari yang lalu',
    type: 'settings'
  }
];

export const initialNotifications: AdminNotification[] = [
  {
    id: 'notif-1',
    title: 'Peringatan Stok Menipis!',
    message: 'Omeprazole 20mg tersisa 9 unit dan Cetaphil Gentle Cleanser telah habis. Segera lakukan restock ke PBF rekanan.',
    type: 'warning',
    timestamp: '10 menit yang lalu',
    read: false,
    linkTab: 'obat'
  },
  {
    id: 'notif-2',
    title: 'Promo Imun Aktif',
    message: 'Promo Paket Siaga Imun Keluarga mendapatkan 28 klik inquiries via WhatsApp minggu ini.',
    type: 'success',
    timestamp: '1 jam yang lalu',
    read: false,
    linkTab: 'promo'
  },
  {
    id: 'notif-3',
    title: 'Reminder Jadwal SIPA',
    message: 'Masa berlaku SIPA Apt. Siti Rahma diperbarui otomatis hingga tahun 2027.',
    type: 'info',
    timestamp: 'Kemarin',
    read: true,
    linkTab: 'info'
  }
];
