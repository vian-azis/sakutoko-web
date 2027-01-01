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

/* Updated automatically with exact measured bytes & SHA-256 once Windows build finishes */
export const RELEASE_INFO: ReleaseInfo = {
  version: '1.0.1',
  releaseDate: '2027',
  repoUrl: 'https://github.com/vian-azis/SakuToko',
  releasesUrl: 'https://github.com/vian-azis/SakuToko/releases/tag/v1.0.1',
  checksumHref: './downloads/SHA256SUMS.txt',
  assets: [
    {
      id: 'installer',
      name: 'Installer Windows (Direkomendasikan)',
      fileName: 'SakuToko_Setup_x64.exe',
      href: './downloads/SakuToko_Setup_x64.exe',
      sizeBytes: 6488375,
      sizeLabel: '6,2 MB',
      sha256: '83c46d94c602d84d1675c12783fd3af23073f6167cc215eeb63593631928bc07',
      badge: 'Komputer Kasir Tetap',
      summary:
        'Pasang sekali di komputer atau laptop Windows kasir. Shortcut otomatis dibuat di Desktop dan Start Menu.',
      details: [
        'Cocok untuk Windows 10 dan Windows 11 (64-bit)',
        'Data toko disimpan terpisah di folder pengguna agar aman saat update',
        'Otomatis memindahkan data lama jika sebelumnya memakai TokoLoka',
      ],
      ctaLabel: 'Unduh SakuToko_Setup_x64.exe',
    },
    {
      id: 'portable',
      name: 'Mode Portable (Tanpa Install)',
      fileName: 'SakuToko_Portable_x64.zip',
      href: './downloads/SakuToko_Portable_x64.zip',
      sizeBytes: 5943205,
      sizeLabel: '5,7 MB',
      sha256: '4d138ad5312543663bc78e660485d1682f8cee9dc3a857d32a2b5be6c2bccda3',
      badge: 'Flashdisk / Pindah PC',
      summary:
        'Cukup ekstrak ke satu folder atau flashdisk lalu klik dua kali sakutoko.exe. Tidak perlu proses instalasi.',
      details: [
        'Seluruh database, foto produk, dan backup tersimpan di subfolder ./data/',
        'Mudah dipindah ke komputer lain hanya dengan menyalin satu folder',
        'Sudah termasuk server WiFi lokal agar HP petugas tetap bisa tersambung',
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
    headline: 'Layar kasir bersih dengan keranjang dan tombol bayar yang besar',
    image: './screenshots/ss-pos-desktop.webp',
    imageAlt: 'Tampilan layar Kasir POS SakuToko dengan daftar produk dan keranjang aktif Rp 51.000',
    caption: 'Kasir POS di komputer utama dalam mode terang tema Sage (tampilan bawaan).',
    highlights: [
      'Cari barang lewat nama, SKU, barcode, atau kategori tanpa takut salah ketik.',
      'Ubah satuan langsung di keranjang (Pcs, Kg, Botol, Lusin, Dus) dan tahan nota sementara (F4).',
      'Status Shift Aktif dan WiFi HP terlihat jelas di bilah atas tanpa menutupi area transaksi.',
    ],
  },
  {
    id: 'dashboard',
    index: '02',
    tabTitle: 'Ringkasan Toko',
    shortDesc: 'Pantau omzet, stok menipis, dan kasbon hari ini.',
    headline: 'Semua angka penting pemilik toko tersusun dalam satu halaman',
    image: './screenshots/ss-dashboard.webp',
    imageAlt: 'Tampilan Ringkasan Toko SakuToko menampilkan omzet Rp 1.804.200, grafik tren harian, dan peringatan stok',
    caption: 'Ringkasan 7 hari dengan grafik tren penjualan dan kotak Perlu Diurus.',
    highlights: [
      'Lihat omzet, jumlah nota, rata-rata belanja, dan perbandingan periode sebelumnya.',
      'Kotak Perlu Diurus langsung menyorot stok menipis, kasbon belum lunas, dan barang dekat kedaluwarsa.',
      'Ringkasan metode bayar (Tunai, QRIS, Transfer), performa petugas, dan jam ramai toko.',
    ],
  },
  {
    id: 'products',
    index: '03',
    tabTitle: 'Daftar Barang & Stok',
    shortDesc: 'Kelola ribuan barang, harga grosir, dan import Excel.',
    headline: 'Katalog barang rapi lengkap dengan HPP, margin, dan lokasi rak',
    image: './screenshots/ss-products.webp',
    imageAlt: 'Tampilan Daftar Barang SakuToko menampilkan SKU, barcode, rak, harga beli, harga jual, margin, dan stok',
    caption: 'Daftar barang dengan filter kategori, stok menipis, dan tombol Import Excel.',
    highlights: [
      'Persentase margin keuntungan dihitung otomatis saat Anda mengisi harga beli dan harga jual.',
      'Stok yang sudah di bawah batas minimum langsung ditandai warna oranye agar cepat dipesan ulang.',
      'Mendukung import massal dari Excel (.xlsx/.csv) dan cetak stiker label barcode sendiri.',
    ],
  },
  {
    id: 'reports',
    index: '04',
    tabTitle: 'Laporan & 5 Tema Warna',
    shortDesc: 'Laba rugi bersih, export Excel/PDF, dan tema lembut.',
    headline: 'Laporan laba rugi nyata dengan 5 pilihan warna yang tenang di mata',
    image: './screenshots/ss-reports-rose.webp',
    imageAlt: 'Tampilan Laporan Analitik Laba Rugi SakuToko dalam tema warna Dusty Rose',
    caption: 'Halaman Laporan & Analitik dalam tema Dusty Rose (salah satu dari 5 tema warna lembut).',
    highlights: [
      'Rincian penjualan bersih dikurangi HPP dan biaya operasional harian hingga ketemu laba bersih.',
      'Cetak langsung ke PDF atau unduh berkas Excel (.xlsx) untuk catatan bulanan pemilik toko.',
      'Ganti warna tema kapan saja dari bilah kiri: Sage, Dusty Rose, Ocean Slate, Warm Clay, atau Soft Plum.',
    ],
  },
  {
    id: 'wifi',
    index: '05',
    tabTitle: 'Sambung HP lewat QR',
    shortDesc: 'Scan sekali di WiFi toko, tanpa install aplikasi HP.',
    headline: 'Hubungkan HP petugas dalam hitungan detik memakai kode QR',
    image: './screenshots/ss-wifi-qr.webp',
    imageAlt: 'Jendela Scan QR Code di SakuToko dengan preset Kasir Mobile Penuh dan kode 6 digit',
    caption: 'Kode QR dan kode 6-digit sekali pakai yang berlaku 5 menit untuk keamanan toko.',
    highlights: [
      'Pilih hak akses tiap HP: hanya scanner barcode, cek stok, stock opname, atau kasir mobile penuh.',
      'Berjalan sepenuhnya di jaringan WiFi lokal toko sehingga tetap lancar walau internet mati.',
      'Jika HP hilang atau petugas berhenti, cabut akses langsung dari komputer kasir.',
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
        label: 'Pembayaran campuran dan kasbon',
        detail: 'Terima Tunai, QRIS toko, Transfer, atau catat kasbon pelanggan lengkap dengan batas kredit.',
      },
      {
        label: 'Layar pembeli dan struk WhatsApp',
        detail: 'Tampilkan total belanja di monitor kedua atau tablet, dan kirim struk rapi langsung ke WhatsApp pembeli.',
      },
      {
        label: 'Cetak thermal 58mm/80mm dan faktur A4',
        detail: 'Dukung cetak struk langsung ke printer thermal USB/Bluetooth, buka laci kasir, serta faktur grosir A4.',
      },
    ],
  },
  {
    title: 'Stok dan Pembukuan',
    items: [
      {
        label: 'Kartu stok yang tercatat rapi',
        detail: 'Setiap penjualan, pembelian, retur, dan opname mencatat stok sebelum dan sesudah tanpa bisa dihapus diam-diam.',
      },
      {
        label: 'Saran restock otomatis per suplier',
        detail: 'Barang yang menipis dikelompokkan per suplier dan bisa langsung diunduh menjadi draft pesanan Excel.',
      },
      {
        label: 'Import dan export Excel',
        detail: 'Pindahkan daftar ribuan produk lama memakai template Excel resmi lengkap dengan pengecekan baris bermasalah.',
      },
      {
        label: 'Buku kas dan laba rugi bersih',
        detail: 'Catat biaya listrik, plastik, atau gaji harian agar laporan laba rugi bulanan mencerminkan hasil bersih sebenarnya.',
      },
    ],
  },
  {
    title: 'Kenyamanan dan Keamanan',
    items: [
      {
        label: 'Cepat di laptop kasir biasa',
        detail: 'Dibangun native sehingga cepat dibuka dan hemat RAM, tetap nyaman di komputer Windows RAM 4 GB.',
      },
      {
        label: 'Hak akses per petugas',
        detail: 'Kasir masuk dengan akun atau PIN sendiri. Harga beli (HPP) dan laporan laba hanya terlihat oleh Pemilik atau Manajer.',
      },
      {
        label: 'Backup otomatis harian',
        detail: 'Mencadangkan data setiap hari dalam arsip .zip terverifikasi dan membuat salinan pengaman sebelum restore.',
      },
      {
        label: 'Tahan mati lampu dan auto-pemulihan',
        detail: 'Database memakai pencatatan aman dan otomatis mengecek keutuhan berkas setiap kali aplikasi dijalankan.',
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
      'Transaksi yang sudah selesai langsung tersimpan aman di database lokal. Saat komputer dinyalakan lagi, SakuToko memeriksa kondisi berkas secara otomatis dan juga menyiapkan backup harian .zip di folder data toko.',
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
      'SakuToko mendukung printer thermal 58mm dan 80mm (ESC/POS maupun cetak standar Windows), printer A4 untuk faktur grosir, laci kasir RJ11, scanner barcode USB/Bluetooth, serta kamera HP sebagai scanner nirkabel.',
  },
  {
    id: 'license',
    question: 'Apakah SakuToko benar-benar gratis dan tanpa biaya bulanan?',
    answer:
      'Ya. SakuToko dirilis dengan lisensi open-source MIT. Anda bisa mengunduh, memakai untuk toko sendiri tanpa biaya langganan, dan melihat seluruh kode sumbernya langsung di GitHub.',
  },
];
