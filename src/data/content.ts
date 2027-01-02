export interface ReleaseAsset {
  id: 'installer' | 'portable';
  name: string;
  fileName: string;
  href: string;
  sizeBytes: number;
  sizeLabel: string;
  sha256: string;
  badge: string;
  summary: string;
  details: string[];
  ctaLabel: string;
}

export interface ReleaseInfo {
  version: string;
  releaseDate: string;
  repoUrl: string;
  releasesUrl: string;
  checksumHref: string;
  assets: ReleaseAsset[];
}

export interface TourSlide {
  id: string;
  index: string;
  tabTitle: string;
  shortDesc: string;
  headline: string;
  image: string;
  imageAlt: string;
  caption: string;
  highlights: string[];
}

export interface ThemeSwatch {
  id: string;
  name: string;
  tone: string;
  brand: string;
  soft: string;
  canvas: string;
  ink: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/* Updated with exact measured bytes & SHA-256 from v1.1.1 Windows release */
export const RELEASE_INFO: ReleaseInfo = {
  version: '1.1.1',
  releaseDate: '2026',
  repoUrl: 'https://github.com/vian-azis/SakuToko',
  releasesUrl: 'https://github.com/vian-azis/SakuToko/releases/tag/v1.1.1',
  checksumHref: './downloads/SHA256SUMS.txt',
  assets: [
    {
      id: 'installer',
      name: 'Installer Windows (Direkomendasikan)',
      fileName: 'SakuToko_Setup_x64.exe',
      href: './downloads/SakuToko_Setup_x64.exe',
      sizeBytes: 7120646,
      sizeLabel: '6,8 MB',
      sha256: 'b1bd2543f8cd4a64e3adc124ce00f6fcede57c4e921bc2351940609e8e890791',
      badge: 'Komputer Kasir Tetap',
      summary:
        'Pasang sekali di komputer atau laptop Windows kasir. Ikon aplikasi otomatis muncul di layar utama (Desktop) dan Start Menu.',
      details: [
        'Cocok untuk Windows 10 dan Windows 11 (64-bit)',
        'Data toko disimpan terpisah di folder pengguna agar aman saat pembaruan',
        'Bisa langsung memulihkan file backup (.zip) dari PC lama saat persiapan awal',
      ],
      ctaLabel: 'Unduh SakuToko_Setup_x64.exe',
    },
    {
      id: 'portable',
      name: 'Mode Portable (Tanpa Install)',
      fileName: 'SakuToko_Portable_x64.zip',
      href: './downloads/SakuToko_Portable_x64.zip',
      sizeBytes: 6791512,
      sizeLabel: '6,5 MB',
      sha256: 'ef619657b5723e41e5f062f99f4cbfff55b91a71ba953a85c6b1782df779b506',
      badge: 'Flashdisk / Pindah PC',
      summary:
        'Cukup ekstrak ke satu folder atau flashdisk lalu klik dua kali sakutoko.exe. Tidak perlu proses instalasi.',
      details: [
        'Seluruh data penjualan, foto barang, dan cadangan tersimpan rapi di folder data aplikasi',
        'Mudah dipindah ke komputer lain hanya dengan menyalin satu folder',
        'HP petugas tetap bisa langsung tersambung lewat WiFi toko',
      ],
      ctaLabel: 'Unduh SakuToko_Portable_x64.zip',
    },
  ],
};

export const TOUR_SLIDES: TourSlide[] = [
  {
    id: 'pos',
    index: '01',
    tabTitle: 'Kasir Harian',
    shortDesc: 'Transaksi cepat lewat klik, keyboard, atau barcode.',
    headline: 'Layar kasir bersih dengan keranjang ringkas dan tombol bayar yang jelas',
    image: './screenshots/ss-pos-desktop.webp',
    imageAlt: 'Tampilan layar Kasir SakuToko dengan daftar barang dan keranjang aktif Rp 138.000',
    caption: 'Layar Kasir di komputer utama dalam mode terang tema Sage Hijau (tampilan bawaan).',
    highlights: [
      'Cari barang lewat nama, kode barang, barcode, atau kategori tanpa takut salah ketik.',
      'Ubah satuan langsung di keranjang (Pcs, Pouch, Kg, Liter, Lusin, Dus) dan tahan nota sementara (F4).',
      'Dukung bayar Tunai, QRIS toko langsung tampil di layar, pilihan rekening Transfer toko, bayar campuran, hingga Tutup Toko 1 klik.',
    ],
  },
  {
    id: 'dashboard',
    index: '02',
    tabTitle: 'Beranda Toko',
    shortDesc: 'Pantau omzet, laba bersih, stok menipis, dan kasbon hari ini.',
    headline: 'Semua angka penting pemilik toko tersusun rapi dalam satu halaman',
    image: './screenshots/ss-dashboard.webp',
    imageAlt: 'Tampilan Beranda SakuToko menampilkan omzet Rp 810.500, laba bersih Rp 83.500, grafik penjualan per jam, dan kotak Perlu Diurus',
    caption: 'Beranda Hari Ini dengan grafik penjualan per jam dan daftar tugas Perlu Diurus.',
    highlights: [
      'Pantau omzet, jumlah nota, laba kotor, dan laba bersih hari ini, 7 hari, 30 hari, atau bulan ini.',
      'Kotak Perlu Diurus langsung menyorot stok menipis, kasbon belum lunas, dan barang dekat kedaluwarsa dengan tautan langsung.',
      'Tombol pintas Buka Kasir (F8), Tambah Barang, Catat Pengeluaran, dan Sambung HP siap dipakai dari halaman utama.',
    ],
  },
  {
    id: 'products',
    index: '03',
    tabTitle: 'Daftar Barang & Stok',
    shortDesc: 'Kelola ribuan barang, input cepat banyak barang, dan cetak label.',
    headline: 'Daftar barang rapi lengkap dengan harga modal, harga jual, untung, dan lokasi rak',
    image: './screenshots/ss-products.webp',
    imageAlt: 'Tampilan Daftar Barang SakuToko menampilkan kode barang, rak, harga modal, harga jual, persentase untung, stok, dan tombol aksi',
    caption: 'Daftar Barang dengan kolom harga modal, harga jual, untung, stok, dan aksi cetak label barcode.',
    highlights: [
      'Tambah barang cukup isi 5 kolom utama, atau pakai Input Cepat Banyak Barang untuk mengisi puluhan barang sekaligus di hari pertama.',
      'Persentase untung terhitung otomatis saat mengisi harga modal dan harga jual, dilengkapi tombol Sesuaikan Stok saat ubah barang.',
      'Mendukung impor data dari Excel (.xlsx/.csv) dan cetak stiker label barcode sendiri.',
    ],
  },
  {
    id: 'reports',
    index: '04',
    tabTitle: 'Laporan & 5 Tema Warna',
    shortDesc: 'Laba rugi bersih, export Excel, dan 5 pilihan tema lembut.',
    headline: 'Laporan laba rugi nyata dengan 5 pilihan warna yang tenang di mata',
    image: './screenshots/ss-reports-rose.webp',
    imageAlt: 'Tampilan Laporan Laba Rugi SakuToko dalam tema warna Dusty Rose menampilkan omzet Rp 910.600 dan laba bersih Rp 96.800',
    caption: 'Halaman Laporan Laba Rugi dalam tema Dusty Rose (salah satu dari 5 warna tema di Pengaturan).',
    highlights: [
      'Rincian omzet bersih dikurangi harga modal dan biaya operasional harian dari menu Kas & Pengeluaran hingga ketemu laba bersih.',
      'Cetak langsung ke PDF atau unduh file Excel (.xlsx) untuk pembukuan bulanan toko.',
      'Ganti warna tema kapan saja di menu Pengaturan: Sage Hijau, Dusty Rose, Ocean Slate, Warm Clay, atau Soft Plum.',
    ],
  },
  {
    id: 'wifi',
    index: '05',
    tabTitle: 'Sambung HP lewat QR',
    shortDesc: 'Scan sekali di WiFi toko, tanpa install aplikasi HP.',
    headline: 'Hubungkan HP petugas dalam hitungan detik memakai kode QR langsung di halaman',
    image: './screenshots/ss-wifi-qr.webp',
    imageAlt: 'Halaman Kasir HP (WiFi) SakuToko menampilkan kode QR langsung, kode sambung 6 digit, dan daftar HP terhubung',
    caption: 'Tampilan dua kolom Kasir HP (WiFi) dengan kode QR sekali pakai dan daftar HP terhubung.',
    highlights: [
      'Pilih peran tiap HP: Kasir HP Penuh, Hanya Scanner, Scanner & Cek Stok, atau Cek Stok Fisik.',
      'Berjalan sepenuhnya di jaringan WiFi lokal toko sehingga tetap lancar walau internet mati.',
      'Jika HP hilang atau petugas berhenti, cabut akses langsung dari daftar HP Terhubung di komputer kasir.',
    ],
  },
];

export const THEME_SWATCHES: ThemeSwatch[] = [
  {
    id: 'sage',
    name: 'Sage Hijau',
    tone: 'Bawaan, tenang dan bersih untuk pemakaian seharian',
    brand: '#2b6b53',
    soft: '#eaf4ef',
    canvas: '#f6f7f5',
    ink: '#14221c',
  },
  {
    id: 'rose',
    name: 'Dusty Rose',
    tone: 'Merah muda lembut, cocok untuk toko kecantikan atau butik',
    brand: '#a94466',
    soft: '#f9edf1',
    canvas: '#faf6f7',
    ink: '#26161c',
  },
  {
    id: 'ocean',
    name: 'Ocean Slate',
    tone: 'Biru batu tegas untuk toko grosir, bangunan, atau apotek',
    brand: '#255b7c',
    soft: '#ebf3f8',
    canvas: '#f4f7f9',
    ink: '#13202a',
  },
  {
    id: 'clay',
    name: 'Warm Clay',
    tone: 'Terakota hangat untuk toko bahan kue, sembako, atau kopi',
    brand: '#a54b2a',
    soft: '#faf0eb',
    canvas: '#f9f6f2',
    ink: '#241a15',
  },
  {
    id: 'plum',
    name: 'Soft Plum',
    tone: 'Ungu kalem modern dengan kontras teks tinggi',
    brand: '#604d8c',
    soft: '#f1eef8',
    canvas: '#f7f6fa',
    ink: '#1b1726',
  },
];

export const CAPABILITY_GROUPS = [
  {
    title: 'Kasir dan Pelayanan',
    items: [
      {
        label: 'Multi-satuan dan harga grosir',
        detail: 'Jual barang per Pcs, Lusin, Kg, atau Dus lengkap dengan potongan grosir otomatis saat beli banyak.',
      },
      {
        label: 'Pembayaran lengkap dan kasbon',
        detail: 'Terima Tunai, QRIS toko, Transfer ke rekening toko, bayar campuran, atau catat kasbon pelanggan lengkap dengan kwitansi WhatsApp.',
      },
      {
        label: 'Layar pembeli dan struk WhatsApp',
        detail: 'Tampilkan total belanja, QRIS toko, dan rekening transfer di monitor kedua atau tablet, lalu kirim struk rapi ke WhatsApp pembeli.',
      },
      {
        label: 'Cetak thermal 58mm/80mm dan nota A4',
        detail: 'Dukung cetak struk langsung ke printer thermal Windows, kode QR di struk, buka laci kasir, serta nota grosir A4.',
      },
    ],
  },
  {
    title: 'Stok dan Pembukuan',
    items: [
      {
        label: 'Kartu stok dan cek stok fisik',
        detail: 'Setiap penjualan, kulakan, retur, dan cek stok fisik mencatat stok sebelum dan sesudah tanpa bisa dihapus diam-diam.',
      },
      {
        label: 'Saran belanja otomatis per suplier',
        detail: 'Barang yang menipis dikelompokkan per suplier dan bisa langsung diunduh menjadi daftar pesanan Excel.',
      },
      {
        label: 'Impor dan ekspor Excel',
        detail: 'Pindahkan daftar ribuan barang lama memakai template Excel resmi lengkap dengan pratinjau baris bermasalah.',
      },
      {
        label: 'Kas & Pengeluaran hingga laba bersih',
        detail: 'Catat biaya listrik, plastik, ongkir, atau gaji di menu khusus Kas & Pengeluaran agar laporan laba rugi bulanan akurat.',
      },
    ],
  },
  {
    title: 'Kenyamanan dan Keamanan',
    items: [
      {
        label: 'Cepat di laptop kasir biasa',
        detail: 'Cepat dibuka, tulisan tetap tajam tanpa internet, dan tetap ringan di laptop Windows RAM 4 GB.',
      },
      {
        label: 'Hak akses dan PIN per petugas',
        detail: 'Kasir masuk cepat dengan PIN 6 digit. Harga modal, laporan laba, dan diskon besar tetap terlindungi oleh PIN Pemilik.',
      },
      {
        label: 'Backup otomatis harian dan pindah PC',
        detail: 'Mencadangkan data setiap hari ke file .zip, dan bisa langsung dipulihkan saat pindah ke komputer baru.',
      },
      {
        label: 'Tahan mati lampu dan data tetap utuh',
        detail: 'Data penjualan langsung tersimpan rapi di komputer dan keutuhannya diperiksa otomatis setiap kali aplikasi dibuka.',
      },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'offline',
    question: 'Apakah SakuToko butuh internet agar bisa dipakai berjualan?',
    answer:
      'Tidak. Seluruh transaksi kasir, manajemen stok, laporan, cetak struk, hingga sambungan HP petugas lewat WiFi toko berjalan sepenuhnya di jaringan lokal tanpa kuota internet.',
  },
  {
    id: 'power-outage',
    question: 'Bagaimana jika komputer kasir tiba-tiba mati lampu saat ramai?',
    answer:
      'Transaksi yang sudah selesai langsung tersimpan di komputer. Saat komputer dinyalakan lagi, SakuToko memeriksa kondisi data secara otomatis dan menyiapkan cadangan harian (.zip) di folder data toko.',
  },
  {
    id: 'mobile-setup',
    question: 'Apakah petugas perlu mengunduh aplikasi di Play Store untuk pakai HP?',
    answer:
      'Tidak perlu. Pastikan HP dan komputer kasir terhubung ke WiFi toko yang sama, lalu buka menu Kasir HP (WiFi) di komputer dan pindai QR Code memakai kamera HP. Tampilan Kasir HP langsung terbuka di browser HP.',
  },
  {
    id: 'hardware',
    question: 'Printer struk dan scanner barcode jenis apa yang bisa digunakan?',
    answer:
      'SakuToko mendukung printer struk thermal 58mm dan 80mm (cetak langsung USB maupun cetak standar Windows), printer A4 untuk nota grosir, laci kasir otomatis, scanner barcode USB atau Bluetooth, serta kamera HP.',
  },
  {
    id: 'license',
    question: 'Apakah SakuToko benar-benar gratis dan tanpa biaya bulanan?',
    answer:
      'Ya. SakuToko gratis dipakai untuk toko Anda tanpa biaya bulanan, dan kode sumbernya terbuka di GitHub (lisensi MIT).',
  },
];
