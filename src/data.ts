/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import { CorporateValue, ServiceItem, StakeholderImpact, FeedbackItem } from './types';

export const COMPANY_PROFILE = {
  name: "PT Anugrah Adhi Santhy",
  shortName: "AAS Energy",
  foundedYear: 2001,
  yearsOfExperience: 25, // Formally over two decades (2001 to 2026 is 25 years)
  facilityId: "SPBU 74.929.47",
  location: "Sorowako, Luwu Timur, Sulawesi Selatan",
  email: "mursidinrm14@gmail.com",
  phone: "081952215980",
  address: "Jl. Soemantri Bojonegoro, Kel. Magani, Kec. Nuha, Kab. Luwu Timur, Sulawesi Selatan 92983",
  tagline: "Mitra Energi Tepercaya, Mendorong Kemajuan Sorowako",
  aboutShort: "PT Anugrah Adhi Santhy adalah perusahaan ritel energi tepercaya yang telah mengelola SPBU 74.929.47 Sorowako selama lebih dari 24 tahun. Kami berkomitmen untuk terus menghadirkan energi berkualitas tinggi, peremajaan fasilitas modern, dan pelayanan prima guna menyokong pertumbuhan ekonomi lokal.",
  aboutLong: "Didirikan dengan integritas tinggi, PT Anugrah Adhi Santhy berdiri sebagai garda depan penyediaan bahan bakar berkualitas tinggi di Sorowako, Kabupaten Luwu Timur. Sejak tahun 2001, kami dipercaya mengelola stasiun pengisian energi vital yang menyokong kehidupan publik serta denyut nadi transportasi daerah. Menjawab perkembangan zaman, kami merancang berbagai program peningkatan berkelanjutan untuk menyediakan pelayanan prima, fasilitas pendukung yang bersih, sistem pelayanan digital, serta standar keselamatan (K3) terbaik demi kepuasan dan kenyamanan seluruh pelanggan kami.",
  revitalizationTitle: "Program Modernisasi Layanan & Fasilitas SPBU",
  revitalizationIntroduction: "Sebuah program strategis peningkatan fasilitas fisik dan otomasi digital secara komprehensif guna memberikan kemudahan bertransaksi serta kenyamanan publik bagi warga Sorowako."
};

export const corporateValues: CorporateValue[] = [
  {
    id: "integritas",
    title: "Integritas",
    englishTitle: "Integrity",
    iconName: "ShieldCheck",
    description: "Menjunjung kejujuran, transparansi, dan kepatuhan penuh regulasi dalam mengelola modal kerja, laporan keuangan, serta akuntabilitas operasional.",
    longDescription: "Bagi kami, kepercayaan adalah mata uang utama. Kami menjalankan bisnis dengan standar etika tertinggi, memastikan kepatuhan hukum 100%, akurasi takaran BBM, transparansi neraca keuangan, serta kemandirian profesional yang mengukuhkan posisi kami sebagai mitra ritel tepercaya selama puluhan tahun."
  },
  {
    id: "kualitas",
    title: "Kualitas",
    englishTitle: "Quality",
    iconName: "Award",
    description: "Komitmen mematuhi standar ketat program 'SPBU Pasti Pas' Pertamina guna mengawal kesempurnaan takaran, kebersihan produk, serta keandalan layanan.",
    longDescription: "Setiap tetes BBM dan pelayanan kami diaudit secara berkala untuk memenuhi standar ketat Pertamina Pasti Pas. Kami memastikan tidak ada kontaminasi air atau zat asing dalam tandon penyimpanan, memelihara kalibrasi mesin dispenser secara akurat, dan menjamin produk yang masuk ke tangki kendaraan pelanggan berada dalam kondisi terbaik."
  },
  {
    id: "pelayanan-prima",
    title: "Pelayanan Prima",
    englishTitle: "Service Excellence",
    iconName: "HeartHandshake",
    description: "Mengutamakan kepuasan, keamanan, dan kenyamanan pelanggan lewat responsivitas tinggi serta keramahan berkendara di area SPBU.",
    longDescription: "Memposisikan pelanggan sebagai bagian penting keluarga besar perusahaan. Kami melatih staf dispenser kami untuk menyambut dengan senyuman standar 3S (Senyum, Sapa, Salam), bekerja dengan cekatan, ramah, terlatih menangani keluhan, serta siap memberikan pertolongan darurat teknis ringan di lapangan bila diperlukan."
  },
  {
    id: "inovasi",
    title: "Inovasi",
    englishTitle: "Innovation",
    iconName: "Zap",
    description: "Beradaptasi dengan pasar dinamis melalui digitalisasi transaksi, efisiensi operasional terkomputerisasi, dan kesiapan infrastruktur masa depan.",
    longDescription: "Inovasi memandu langkah kami dalam meremajakan SPBU. Mulai dari implementasi sistem pembayaran cashless (MyPertamina, QRIS, Kartu Kredit), efisiensi logistik tangki pintar berbasis IoT, hingga persiapan infrastruktur pengisian stasiun ramah lingkungan modern yang mengantisipasi era elektrifikasi (EV Charging Station)."
  },
  {
    id: "kemitraan",
    title: "Kemitraan",
    englishTitle: "Partnership",
    iconName: "Users",
    description: "Membina relasi simbiosis mutualisme jangka panjang dengan Pertamina, aparatur pemerintah, serta seluruh lapisan warga Luwu Timur.",
    longDescription: "Kemitraan sejati tumbuh dari saling menghormati dan memberi manfaat bersama. Kami tidak sekadar mengelola stasiun pengisian energi; kami membangun pilar kesejahteraan lokal yang mendukung program kepedulian sosial kemasyarakat agar kemakmuran dinikmati merata oleh seluruh lapisan masyarakat lingkar bisnis kami."
  }
];

export const servicesData: ServiceItem[] = [
  {
    id: "bbm-berkualitas",
    title: "Pelayanan BBM Berkualitas Tinggi",
    iconName: "Fuel",
    description: "Distribusi bahan bakar resmi standar Pertamina seperti Pertalite, Pertamax, Dexlite, dan Bio Solar.",
    longDescription: "Kami menjamin ketersediaan energi yang stabil, pasokan lancar, pengiriman terjadwal, serta kualitas material BBM yang bersih tanpa endapan atau kontaminasi air demi perlindungan prima mesin kendaraan warga dan armada operasional industri.",
    availability: "Tersedia 24/7 (Non-stop untuk kebutuhan utama)",
    features: ["Pertalite & Pertamax untuk mesin bertenaga bersih", "Dexlite untuk performa diesel modern yang responsif", "Bio Solar untuk kebutuhan angkutan umum & logistik penting", "Sistem takaran presisi tera berkala dinas metrologi"]
  },
  {
    id: "bbm-subsidi",
    title: "Pelayanan BBM Subsidi Tepat Sasaran",
    iconName: "BadgeCheck",
    description: "Penjualan BBM Bersubsidi yang tertib sesuai anjuran regulator untuk usaha mikro, nelayan, dan sektor pertanian.",
    longDescription: "Melayani pendistribusian BBM bersubsidi dengan kontrol tertib dan transparan. Penggunaan rekomendasi surat jerigen dikawal ketat, memastikan pasokan benar-benar dinikmati oleh pelaku usaha kecil lokal, sektor pertanian mandiri, dan komunitas yang membutuhkan.",
    availability: "Sesuai regulasi kuota & jadwal yang ditetapkan",
    features: ["Validasi digital surat rekomendasi instansi daerah", "Pembatasan kuota ketat menjaga keadilan hak subsidi", "Pencatatan real-time guna akuntabilitas audit Pertamina", "Jalur khusus pelayanan jerigen usaha mikro berizin"]
  },
  {
    id: "pangkalan-lpg",
    title: "Pangkalan LPG 3Kg & Bright Gas Resmi",
    iconName: "Container",
    description: "Distribusi gas melon subsidi 3Kg amanah & gas premium Bright Gas sesuai Harga Eceran Tertinggi (HET).",
    longDescription: "Berfungsi sebagai pangkalan resmi yang menjamin keaslian tabung, berat netto yang pas sesuai takaran gas, serta penjualan harga eceran tertinggi (HET) yang diatur pemerintah demi mencegah spekulasi harga yang memberatkan ekonomi keluarga prasejahtera.",
    availability: "Setiap hari kerja dari pukul 08:00 - 17:00 WITA",
    features: ["Jaminan berat isi penuh tanpa bocor tabung", "Harga bersih di stasiun sesuai ketetapan HET resmi Luwu Timur", "Stok terjaga baik dengan rotasi tabung yang aman dan tertib", "Penyediaan dispenser Bright Gas 5.5Kg & 12Kg untuk rumah tangga mandiri"]
  }
];

export const stakeholderImpacts: StakeholderImpact[] = [
  {
    id: "rekanan",
    target: "MITRA KERJA & PELANGGAN",
    badge: "Keandalan Operasional",
    iconName: "Building2",
    title: "Sinergi Standar Profesional",
    benefits: [
      "Peningkatan nilai estetika dan kerapian tata ruang SPBU lewat program peremajaan kawasan yang tertata rapi dan bersih.",
      "Kepatuhan standar K3 (Keselamatan, Kesehatan Kerja) berkelas tinggi menyamai standar operasi industri energi modern.",
      "Dukungan penuh terhadap keandalan suplai bahan bakar bersih guna menjamin kelancaran transportasi logistik lokal.",
      "Kemitraan berlisensi resmi Pertamina yang dikelola secara profesional, berpengalaman selama puluhan tahun."
    ]
  },
  {
    id: "karyawan",
    target: "KARYAWAN & TENAGA KERJA",
    badge: "Ujung Tombak Kesejahteraan",
    iconName: "Users2",
    title: "Kesejahteraan & Pengembangan Profesional",
    benefits: [
      "Keberlanjutan mata pencaharian bagi puluhan karyawan lokal asli Sorowako yang menggantungkan hidup di bawah naungan SPBU.",
      "Penyediaan upah layak, tunjangan kesehatan, serta kepesertaan BPJS Ketenagakerjaan sepenuhnya yang dijamin oleh PT AAS.",
      "Pelatihan berkala berbasis hospitality tinggi dan penanganan darurat keselamatan (K3) serta pemadaman api bersertifikat.",
      "Penciptaan lingkungan kerja yang inklusif, suportif, dan adil bagi seluruh jajaran staf operasional stasiun."
    ]
  },
  {
    id: "masyarakat",
    target: "MASYARAKAT SOROWAKO",
    badge: "Konsumen & Komunitas Lokal",
    iconName: "Compass",
    title: "Fasilitas Publik Modern & Pusat Layanan Bersih",
    benefits: [
      "Akses mudah ke area stasiun pengisian yang bersih, aman, berlantai antrean tertib, sejuk, dan tidak kumuh.",
      "Fasilitas sanitasi toilet bersih representatif ramah disabilitas dan mushola yang representatif secara gratis.",
      "Ketersediaan produk penunjang ritel modern untuk kemudahan perjalanan jarak jauh masyarakat umum.",
      "Penyaluran dukungan sosial berkelanjutan dalam kegiatan kepemudaan, keagamaan, dan bakti kemasyarakatan di Sorowako."
    ]
  }
];

export const initialFeedback: FeedbackItem[] = [
  {
    id: "1",
    name: "Aris Munandar, S.T.",
    role: "Pengusaha UMKM Kuliner Sorowako",
    organization: "Sektor Jerigen Penerima BBM Subsidi",
    message: "Sebagai pelaku usaha UMKM di Sorowako, pelayanan dari PT Anugrah Adhi Santhy sangat profesional dan rapi. Dengan adanya jalur khusus yang teratur, kami mendapatkan pasokan bahan bakar dengan lancar tanpa mengganggu antrean kendaraan roda dua dan empat.",
    timestamp: "2026-06-03"
  },
  {
    id: "2",
    name: "Hj. Ratna Aminah",
    role: "Ibu Rumah Tangga",
    organization: "Komunitas Nuha Peduli",
    message: "Sangat bersyukur pangkalan LPG 3Kg di dekat SPBU selalu menjual seharga HET resmi, tabung gas terjaga kualitasnya dan anti-bocor. Pelayanan ramah penjaga di stasiun membuat kami merasa aman dan nyaman saat membeli kebutuhan gas rumah tangga.",
    timestamp: "2026-06-05"
  },
  {
    id: "3",
    name: "M. Faisal",
    role: "Pengawas K3 / Safety Agent",
    organization: "Sorowako Hijau Berseri",
    message: "SPBU 74.929.47 adalah urat nadi transportasi kita di sini. Rencana PT AAS meningkatkan keandalan fasilitas toilet modern gratis, rest area yang representatif, serta modernisasi sistem keselamatan K3 di SPBU sangat diacungi jempol. Ini bukti kepedulian nyata perusahaan bagi kenyamanan Sorowako.",
    timestamp: "2026-06-07"
  }
];
