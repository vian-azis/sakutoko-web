import { useEffect, useState } from 'react';
import {
  CAPABILITY_GROUPS,
  FAQ_ITEMS,
  RELEASE_INFO,
  THEME_SWATCHES,
  TOUR_SLIDES,
} from './data/content';
import { LogoMark } from './components/LogoMark';
import {
  IconCheck,
  IconChevron,
  IconClose,
  IconCopy,
  IconDownload,
  IconExpand,
  IconMoon,
  IconSun,
} from './components/Icons';
import { Lightbox, type LightboxImage } from './components/Lightbox';

const NAV_LINKS = [
  { href: '#tampilan', label: 'Tampilan' },
  { href: '#kasir-hp', label: 'Kasir HP' },
  { href: '#fitur', label: 'Kemampuan' },
  { href: '#unduh', label: 'Unduh' },
  { href: '#panduan', label: 'Tanya Jawab' },
];

type ChecksumState =
  | { status: 'loading' }
  | { status: 'ready'; hashes: Record<string, string> }
  | { status: 'error'; hashes: Record<string, string> };

function parseSha256Sums(text: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    const parts = line.split(/\s+/);
    if (parts.length >= 2 && /^[a-f0-9]{64}$/i.test(parts[0])) {
      out[parts[parts.length - 1]] = parts[0].toLowerCase();
    }
  }
  return out;
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activeSlideId, setActiveSlideId] = useState(TOUR_SLIDES[0].id);
  const [activeThemePreview, setActiveThemePreview] = useState(THEME_SWATCHES[0]);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [checksumState, setChecksumState] = useState<ChecksumState>({ status: 'loading' });

  const activeSlide = TOUR_SLIDES.find((s) => s.id === activeSlideId) ?? TOUR_SLIDES[0];
  const primaryAsset = RELEASE_INFO.assets[0];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute('content', isDark ? 'dark' : 'light');
    try {
      localStorage.setItem('sakutoko-web-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [isDark]);

  useEffect(() => {
    if (!mobileNavOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileNavOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileNavOpen]);

  useEffect(() => {
    let active = true;
    const fallbackHashes: Record<string, string> = {};
    for (const asset of RELEASE_INFO.assets) {
      if (asset.sha256) fallbackHashes[asset.fileName] = asset.sha256;
    }

    fetch(RELEASE_INFO.checksumHref, { cache: 'no-cache' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((text) => {
        if (!active) return;
        const parsed = parseSha256Sums(text);
        if (Object.keys(parsed).length > 0) {
          setChecksumState({ status: 'ready', hashes: parsed });
        } else {
          setChecksumState({ status: 'error', hashes: fallbackHashes });
        }
      })
      .catch(() => {
        if (!active) return;
        setChecksumState({ status: 'error', hashes: fallbackHashes });
      });

    return () => {
      active = false;
    };
  }, []);

  async function copyText(id: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2200);
    } catch {
      // Fallback for older browsers without async clipboard permissions
      const area = document.createElement('textarea');
      area.value = value;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2200);
    }
  }

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[var(--canvas)] text-[var(--ink)]">
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-[var(--brand)] focus:text-[var(--brand-ink)] focus:font-semibold"
      >
        Langsung ke konten utama
      </a>

      {/* Compact Sticky Navigation Header */}
      <header className="sticky top-0 z-40 bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 min-h-[44px] pr-2 text-[var(--ink)] no-underline"
          >
            <LogoMark size={32} />
            <span className="text-lg font-extrabold tracking-tight">
              Saku<span className="text-[var(--brand)]">Toko</span>
            </span>
          </a>

          <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3.5 py-2 min-h-[44px] inline-flex items-center whitespace-nowrap text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] rounded-lg hover:bg-[var(--surface-muted)] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? 'Ganti ke tampilan terang' : 'Ganti ke tampilan gelap'}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3 rounded-lg border border-[var(--border)] bg-[var(--surface-muted)] text-[var(--ink)] text-xs font-semibold hover:bg-[var(--surface-hover)] cursor-pointer transition-colors"
            >
              {isDark ? <IconSun className="w-4 h-4" /> : <IconMoon className="w-4 h-4" />}
              <span className="hidden sm:inline">{isDark ? 'Terang' : 'Gelap'}</span>
            </button>

            <a
              href="#unduh"
              className="hidden sm:inline-flex items-center gap-2 min-h-[44px] px-4 rounded-lg bg-[var(--brand)] text-[var(--brand-ink)] text-sm font-semibold hover:bg-[var(--brand-hover)] transition-colors"
            >
              <IconDownload className="w-4 h-4" />
              <span>Unduh</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-expanded={mobileNavOpen}
              aria-controls="mobile-nav-menu"
              className="lg:hidden inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] text-sm font-semibold hover:bg-[var(--surface-muted)] cursor-pointer"
            >
              {mobileNavOpen ? (
                <>
                  <IconClose className="w-4 h-4" />
                  <span>Tutup</span>
                </>
              ) : (
                <span>Menu</span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Navigation Drawer */}
        {mobileNavOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label="Navigasi seluler"
            className="lg:hidden border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3 space-y-1"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileNavOpen(false)}
                className="flex items-center min-h-[46px] px-3 rounded-lg text-base font-medium text-[var(--ink)] hover:bg-[var(--surface-muted)]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 border-t border-[var(--border)]">
              <a
                href={primaryAsset.href}
                download={primaryAsset.fileName}
                onClick={() => setMobileNavOpen(false)}
                className="flex items-center justify-center gap-2 min-h-[48px] w-full rounded-lg bg-[var(--brand)] text-[var(--brand-ink)] text-sm font-semibold"
              >
                <IconDownload className="w-4 h-4" />
                <span>Unduh untuk Windows ({primaryAsset.sizeLabel})</span>
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="konten-utama" className="flex-1">
        {/* SECTION 1: Asymmetric Split Hero */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <h1 className="headline-hero font-extrabold text-[var(--ink)]">
                Kasir desktop ringan dan kasir HP lewat WiFi toko, tanpa internet.
              </h1>

              <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed">
                SakuToko mencatat penjualan, stok barang, kasbon pelanggan, dan laba rugi langsung
                di komputer Windows Anda. Petugas toko juga cukup pindai QR dari HP untuk bantu
                melayani pembeli sambil berjalan di rak.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={primaryAsset.href}
                  download={primaryAsset.fileName}
                  className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3 rounded-xl bg-[var(--brand)] text-[var(--brand-ink)] text-sm sm:text-base font-bold whitespace-nowrap hover:bg-[var(--brand-hover)] transition-colors"
                >
                  <IconDownload className="w-5 h-5 shrink-0" />
                  <span>Unduh Windows (.exe)</span>
                </a>
                <a
                  href="#tampilan"
                  className="inline-flex items-center justify-center min-h-[50px] px-5 py-3 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] text-sm sm:text-base font-semibold whitespace-nowrap hover:bg-[var(--surface-muted)] transition-colors"
                >
                  Lihat Tampilan
                </a>
              </div>

              <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 pt-4 border-t border-[var(--border)] text-xs sm:text-sm">
                <div>
                  <dt className="text-[var(--ink-muted)]">Sistem</dt>
                  <dd className="font-semibold text-[var(--ink)]">Windows 10 / 11 64-bit</dd>
                </div>
                <div>
                  <dt className="text-[var(--ink-muted)]">Ukuran Installer</dt>
                  <dd className="font-semibold text-[var(--ink)]">{primaryAsset.sizeLabel}</dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-[var(--ink-muted)]">Biaya &amp; Lisensi</dt>
                  <dd className="font-semibold text-[var(--ink)]">Gratis (MIT Open Source)</dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <figure className="rounded-xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden screenshot-frame">
                <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b border-[var(--border)] bg-[var(--surface-muted)]">
                  <div className="flex items-center gap-2 min-w-0">
                    <LogoMark size={18} />
                    <span className="text-xs font-semibold text-[var(--ink)] truncate">
                      SakuToko - Kasir (Toko Maju Jaya)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        src: './screenshots/ss-pos-desktop.webp',
                        alt: TOUR_SLIDES[0].imageAlt,
                        title: 'Kasir SakuToko',
                        caption: TOUR_SLIDES[0].caption,
                      })
                    }
                    className="inline-flex items-center gap-1.5 min-h-[44px] px-3 rounded-md border border-[var(--border)] bg-[var(--surface)] text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-hover)] cursor-pointer transition-colors shrink-0"
                  >
                    <IconExpand className="w-3.5 h-3.5" />
                    <span>Perbesar</span>
                  </button>
                </div>

                <img
                  src="./screenshots/ss-pos-desktop.webp"
                  alt={TOUR_SLIDES[0].imageAlt}
                  width={1280}
                  height={800}
                  className="block w-full h-auto cursor-zoom-in"
                  onClick={() =>
                    setLightbox({
                      src: './screenshots/ss-pos-desktop.webp',
                      alt: TOUR_SLIDES[0].imageAlt,
                      title: 'Kasir SakuToko',
                      caption: TOUR_SLIDES[0].caption,
                    })
                  }
                />
                <figcaption className="px-4 py-2.5 text-xs text-[var(--ink-muted)] border-t border-[var(--border)] bg-[var(--surface)]">
                  Tangkapan layar asli SakuToko v{RELEASE_INFO.version} dalam mode terang bawaan.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* SECTION 2: Interactive Tabbed Product Tour with Real Screenshots */}
        <section
          id="tampilan"
          className="border-t border-[var(--border)] bg-[var(--surface)] py-14 sm:py-20"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8 sm:mb-10">
              <h2 className="headline-section font-extrabold text-[var(--ink)]">
                Kenali setiap layar sebelum Anda memasangnya
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[var(--ink-muted)]">
                Pilih bagian di bawah untuk melihat tangkapan layar asli SakuToko dari meja kasir,
                ringkasan omzet, katalog barang, hingga laporan keuangan.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              {/* Chapter selector: horizontal scroll on small screens, vertical ledger list on lg */}
              <div
                role="tablist"
                aria-label="Bagian tampilan SakuToko"
                className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0"
              >
                {TOUR_SLIDES.map((slide) => {
                  const selected = slide.id === activeSlide.id;
                  return (
                    <button
                      key={slide.id}
                      id={`tab-${slide.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`panel-${slide.id}`}
                      onClick={() => setActiveSlideId(slide.id)}
                      className={
                        selected
                          ? 'shrink-0 w-[230px] lg:w-full text-left p-3.5 sm:p-4 rounded-xl border border-[var(--brand)] bg-[var(--brand-soft)] text-[var(--ink)] cursor-pointer transition-colors'
                          : 'shrink-0 w-[230px] lg:w-full text-left p-3.5 sm:p-4 rounded-xl border border-[var(--border)] bg-[var(--canvas)] text-[var(--ink)] hover:bg-[var(--surface-muted)] cursor-pointer transition-colors'
                      }
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span
                          className={
                            selected
                              ? 'text-xs font-bold font-mono-code text-[var(--brand)]'
                              : 'text-xs font-semibold font-mono-code text-[var(--ink-muted)]'
                          }
                        >
                          {slide.index}
                        </span>
                        <span className="text-sm sm:text-base font-bold text-[var(--ink)]">
                          {slide.tabTitle}
                        </span>
                      </div>
                      <p className="mt-1 text-xs sm:text-sm text-[var(--ink-muted)] leading-snug">
                        {slide.shortDesc}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Active Screenshot Stage */}
              <div
                id={`panel-${activeSlide.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${activeSlide.id}`}
                className="lg:col-span-8 space-y-5"
              >
                <div className="rounded-xl border border-[var(--border)] bg-[var(--canvas)] overflow-hidden screenshot-frame">
                  <div className="flex items-center justify-between gap-3 px-4 py-2.5 border-b border-[var(--border)] bg-[var(--surface-muted)]">
                    <span className="text-xs sm:text-sm font-semibold text-[var(--ink)] truncate">
                      {activeSlide.index} · {activeSlide.tabTitle}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          src: activeSlide.image,
                          alt: activeSlide.imageAlt,
                          title: activeSlide.tabTitle,
                          caption: activeSlide.caption,
                        })
                      }
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-md border border-[var(--border)] bg-[var(--surface)] text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-hover)] cursor-pointer shrink-0"
                    >
                      <IconExpand className="w-3.5 h-3.5" />
                      <span>Lihat Penuh</span>
                    </button>
                  </div>
                  <img
                    src={activeSlide.image}
                    alt={activeSlide.imageAlt}
                    width={1280}
                    height={800}
                    loading="lazy"
                    className="block w-full h-auto cursor-zoom-in"
                    onClick={() =>
                      setLightbox({
                        src: activeSlide.image,
                        alt: activeSlide.imageAlt,
                        title: activeSlide.tabTitle,
                        caption: activeSlide.caption,
                      })
                    }
                  />
                </div>

                <div className="rounded-xl border border-[var(--border)] bg-[var(--canvas)] p-4 sm:p-6">
                  <h3 className="text-lg sm:text-xl font-bold text-[var(--ink)]">
                    {activeSlide.headline}
                  </h3>
                  <ul className="mt-3.5 space-y-2.5 text-sm sm:text-base text-[var(--ink-muted)]">
                    {activeSlide.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-1 text-[var(--brand)] shrink-0">
                          <IconCheck className="w-4 h-4" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: Deep-Sage Contrasting Band - Desktop + HP WiFi Pairing */}
        <section
          id="kasir-hp"
          className="bg-[var(--band-bg)] text-[var(--band-ink)] py-14 sm:py-20"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h2 className="headline-section font-extrabold text-[var(--band-ink)]">
                    Layani pembeli sambil jalan di rak pakai HP, langsung terhubung ke komputer kasir
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-[var(--band-muted)] leading-relaxed">
                  Saat toko sedang ramai, petugas tidak harus antre di depan satu komputer. Pindai
                  QR Code dari SakuToko desktop lewat kamera HP, masuk memakai PIN petugas
                  masing-masing, lalu bantu pilihkan barang ke keranjang langsung di dekat pembeli.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="rounded-xl bg-[var(--band-surface)] border border-[var(--band-border)] p-4 sm:p-5">
                    <h3 className="text-sm sm:text-base font-bold text-[var(--band-ink)]">
                      Di Komputer Utama
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-[var(--band-muted)]">
                      <li>Server lokal menyala otomatis saat SakuToko dibuka.</li>
                      <li>Atur izin tiap HP: hanya scanner, cek stok, cek stok fisik, atau kasir HP penuh.</li>
                      <li>Terima keranjang kiriman petugas HP secara langsung di layar Kasir.</li>
                    </ul>
                  </div>

                  <div className="rounded-xl bg-[var(--band-surface)] border border-[var(--band-border)] p-4 sm:p-5">
                    <h3 className="text-sm sm:text-base font-bold text-[var(--band-ink)]">
                      Di HP Petugas
                    </h3>
                    <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-[var(--band-muted)]">
                      <li>Tanpa install aplikasi Play Store, cukup buka dari browser HP.</li>
                      <li>Masuk dengan PIN petugas sendiri agar penjualan tercatat per nama.</li>
                      <li>Keranjang mengambang di bawah layar siap dikirim ke kasir atau langsung dibayar dan cetak struk.</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col items-center">
                <div className="w-full max-w-[285px] rounded-[30px] p-2.5 bg-[#0e1714] border border-[var(--band-border)] screenshot-frame">
                  <img
                    src="./screenshots/ss-mobile-pos.webp"
                    alt="Tampilan Kasir HP SakuToko pada layar ponsel menampilkan daftar barang dan keranjang mengambang 3 barang Rp 138.000"
                    width={390}
                    height={844}
                    loading="lazy"
                    className="block w-full h-auto rounded-[22px] cursor-zoom-in"
                    onClick={() =>
                      setLightbox({
                        src: './screenshots/ss-mobile-pos.webp',
                        alt: 'Tampilan Kasir HP SakuToko pada layar ponsel menampilkan daftar barang dan keranjang mengambang 3 barang Rp 138.000',
                        title: 'Tampilan Kasir di HP Petugas',
                        caption: 'Terhubung langsung ke server lokal komputer kasir lewat WiFi toko.',
                        isPortrait: true,
                      })
                    }
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: './screenshots/ss-mobile-pos.webp',
                      alt: 'Tampilan Kasir HP SakuToko pada layar ponsel menampilkan daftar barang dan keranjang mengambang 3 barang Rp 138.000',
                      title: 'Tampilan Kasir di HP Petugas',
                      caption: 'Terhubung langsung ke server lokal komputer kasir lewat WiFi toko.',
                      isPortrait: true,
                    })
                  }
                  className="mt-3.5 inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-lg border border-[var(--band-border)] bg-[var(--band-surface)] text-xs sm:text-sm font-semibold text-[var(--band-ink)] hover:opacity-90 cursor-pointer"
                >
                  <IconExpand className="w-4 h-4" />
                  <span>Perbesar Tampilan HP</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: Editorial Ruled Specification Ledger + Interactive 5-Theme Preview */}
        <section id="fitur" className="py-14 sm:py-20 bg-[var(--canvas)]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="headline-section font-extrabold text-[var(--ink)]">
                Dirancang untuk pekerjaan toko sehari-hari
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[var(--ink-muted)]">
                Tanpa menu membingungkan dan tanpa istilah teknis rumit. Fokus pada hal yang
                benar-benar dipakai kasir dan pemilik toko dari buka sampai tutup.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              {CAPABILITY_GROUPS.map((group) => (
                <div key={group.title} className="border-t-2 border-[var(--ink)] pt-4">
                  <h3 className="text-lg font-extrabold text-[var(--ink)] mb-4">{group.title}</h3>
                  <dl className="divide-y divide-[var(--border)]">
                    {group.items.map((item) => (
                      <div key={item.label} className="py-3.5 first:pt-0">
                        <dt className="text-sm sm:text-base font-bold text-[var(--ink)]">
                          {item.label}
                        </dt>
                        <dd className="mt-1 text-sm text-[var(--ink-muted)] leading-relaxed">
                          {item.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>

            {/* Interactive 5-Theme Strip (mirrors the real 5 soft palettes inside SakuToko) */}
            <div className="mt-12 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-6 space-y-3">
                  <h3 className="text-lg sm:text-xl font-bold text-[var(--ink)]">
                    5 pilihan warna lembut untuk kenyamanan mata
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)]">
                    SakuToko terbuka dalam mode terang Sage Hijau secara bawaan, dan Anda bisa
                    mengganti warna tema atau mode gelap kapan saja di menu Pengaturan.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1" role="group" aria-label="Pilih contoh warna tema SakuToko">
                    {THEME_SWATCHES.map((swatch) => {
                      const active = swatch.id === activeThemePreview.id;
                      return (
                        <button
                          key={swatch.id}
                          type="button"
                          onClick={() => setActiveThemePreview(swatch)}
                          aria-pressed={active}
                          className={
                            active
                              ? 'inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-lg border-2 border-[var(--ink)] bg-[var(--surface-muted)] text-xs sm:text-sm font-bold text-[var(--ink)] cursor-pointer'
                              : 'inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-xs sm:text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-muted)] cursor-pointer'
                          }
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-full shrink-0"
                            style={{ backgroundColor: swatch.brand }}
                            aria-hidden="true"
                          />
                          <span>{swatch.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <div
                    className="rounded-xl border border-[var(--border-strong)] p-4 sm:p-5 transition-colors shadow-xs"
                    style={{
                      backgroundColor: activeThemePreview.canvas,
                      color: activeThemePreview.ink,
                    }}
                  >
                    <div
                      className="flex items-center justify-between gap-3 pb-3 border-b"
                      style={{ borderColor: `${activeThemePreview.brand}26` }}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-7 h-7 rounded-lg inline-flex items-center justify-center text-white text-xs font-extrabold"
                          style={{ backgroundColor: activeThemePreview.brand }}
                          aria-hidden="true"
                        >
                          ST
                        </span>
                        <span className="text-sm font-extrabold">{activeThemePreview.name}</span>
                      </div>
                      <span
                        className="px-2.5 py-1 rounded-md text-xs font-bold"
                        style={{
                          backgroundColor: activeThemePreview.soft,
                          color: activeThemePreview.brand,
                        }}
                      >
                        Shift Aktif
                      </span>
                    </div>
                    <p className="mt-3 text-sm" style={{ color: activeThemePreview.ink }}>
                      {activeThemePreview.tone}.
                    </p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-mono-code opacity-80">
                        Warna utama: {activeThemePreview.brand.toUpperCase()}
                      </span>
                      <span
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold"
                        style={{
                          backgroundColor: activeThemePreview.soft,
                          color: activeThemePreview.brand,
                        }}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: activeThemePreview.brand }}
                          aria-hidden="true"
                        />
                        <span>Pratinjau Warna Aksen</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: Direct Download Hub (Files served directly from ./downloads/) */}
        <section
          id="unduh"
          className="border-t border-[var(--border)] bg-[var(--surface)] py-14 sm:py-20"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8 sm:mb-10">
              <h2 className="headline-section font-extrabold text-[var(--ink)]">
                Unduh SakuToko v{RELEASE_INFO.version}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[var(--ink-muted)]">
                Berkas installer dan portable di bawah tersimpan langsung di halaman ini dan cocok
                dengan rilis GitHub resmi. Pilih salah satu sesuai kebiasaan komputer toko Anda.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {RELEASE_INFO.assets.map((asset, idx) => {
                const isPrimary = idx === 0;
                const liveHash =
                  checksumState.status === 'loading'
                    ? null
                    : checksumState.hashes[asset.fileName] || asset.sha256 || null;
                return (
                  <article
                    key={asset.id}
                    className={
                      isPrimary
                        ? 'lg:col-span-7 rounded-2xl border-2 border-[var(--brand)] bg-[var(--canvas)] p-6 sm:p-7 flex flex-col justify-between gap-6'
                        : 'lg:col-span-5 rounded-2xl border border-[var(--border)] bg-[var(--canvas)] p-6 sm:p-7 flex flex-col justify-between gap-6'
                    }
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold uppercase tracking-wide text-[var(--brand)]">
                          {asset.badge}
                        </span>
                        <span className="text-xs font-mono-code font-semibold text-[var(--ink-muted)]">
                          {asset.sizeLabel} · Windows x64
                        </span>
                      </div>

                      <div>
                        <h3 className="text-xl font-extrabold text-[var(--ink)]">{asset.name}</h3>
                        <p className="mt-2 text-sm sm:text-base text-[var(--ink-muted)]">
                          {asset.summary}
                        </p>
                      </div>

                      <ul className="space-y-2 text-sm text-[var(--ink)]">
                        {asset.details.map((line) => (
                          <li key={line} className="flex items-start gap-2.5">
                            <span className="mt-1 text-[var(--brand)] shrink-0">
                              <IconCheck className="w-4 h-4" />
                            </span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-[var(--border)]">
                      <a
                        href={asset.href}
                        download={asset.fileName}
                        className={
                          isPrimary
                            ? 'inline-flex items-center justify-center gap-2.5 w-full min-h-[50px] px-5 py-3 rounded-xl bg-[var(--brand)] text-[var(--brand-ink)] text-sm sm:text-base font-bold hover:bg-[var(--brand-hover)] transition-colors'
                            : 'inline-flex items-center justify-center gap-2.5 w-full min-h-[50px] px-5 py-3 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] text-sm sm:text-base font-bold hover:bg-[var(--surface-muted)] transition-colors'
                        }
                      >
                        <IconDownload className="w-5 h-5 shrink-0" />
                        <span>{asset.ctaLabel}</span>
                      </a>

                      <div className="flex items-center justify-between gap-2 text-xs text-[var(--ink-muted)]">
                        <span className="font-mono-code truncate">
                          SHA-256:{' '}
                          {checksumState.status === 'loading'
                            ? 'Memuat...'
                            : liveHash
                              ? `${liveHash.slice(0, 16)}...${liveHash.slice(-8)}`
                              : 'Lihat SHA256SUMS.txt'}
                        </span>
                        {liveHash && (
                          <button
                            type="button"
                            onClick={() => copyText(asset.id, liveHash)}
                            className="inline-flex items-center gap-1 min-h-[44px] px-3 rounded-md border border-[var(--border)] bg-[var(--surface)] text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-muted)] cursor-pointer shrink-0"
                          >
                            {copiedId === asset.id ? (
                              <>
                                <IconCheck className="w-3.5 h-3.5 text-[var(--brand)]" />
                                <span>Tersalin</span>
                              </>
                            ) : (
                              <>
                                <IconCopy className="w-3.5 h-3.5" />
                                <span>Salin Hash</span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* SmartScreen & Verification Row */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-5">
                <h3 className="text-sm sm:text-base font-extrabold text-[var(--ink)]">
                  Catatan Windows SmartScreen saat pertama kali membuka installer
                </h3>
                <p className="mt-1.5 text-sm text-[var(--ink)] leading-relaxed">
                  Karena rilis komunitas SakuToko belum memakai sertifikat komersial berbayar,
                  Windows dapat menampilkan layar &ldquo;Windows protected your PC&rdquo;. Setelah
                  memastikan unduhan berasal dari halaman ini, klik{' '}
                  <strong>More info</strong> (Informasi selengkapnya) lalu pilih{' '}
                  <strong>Run anyway</strong> (Tetap jalankan).
                </p>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-[var(--border)] bg-[var(--canvas)] p-5 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[var(--ink)]">
                    Verifikasi Keaslian File (Opsional)
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[var(--ink-muted)]">
                    Anda dapat mencocokkan kode SHA-256 berkas unduhan dengan daftar checksum resmi.
                  </p>
                  <div className="mt-2.5">
                    <a
                      href={RELEASE_INFO.checksumHref}
                      download="SHA256SUMS.txt"
                      className="inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-xs sm:text-sm font-mono-code font-semibold text-[var(--brand)] hover:bg-[var(--surface-muted)] transition-colors"
                    >
                      <IconDownload className="w-4 h-4 shrink-0" />
                      <span>Unduh SHA256SUMS.txt</span>
                    </a>
                  </div>
                  {checksumState.status === 'error' && (
                    <p className="mt-1.5 text-xs text-[var(--accent)]">
                      Checksum otomatis tidak termuat dari jaringan; gunakan tautan SHA256SUMS.txt di atas.
                    </p>
                  )}
                </div>

                <details className="rounded-lg border border-[var(--border)] bg-[var(--surface)]">
                  <summary className="flex items-center justify-between gap-2 min-h-[44px] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[var(--ink)] cursor-pointer select-none list-none hover:bg-[var(--surface-muted)] rounded-lg">
                    <span>Cara cek lewat PowerShell (lanjutan)</span>
                    <IconChevron className="w-4 h-4 text-[var(--ink-muted)] shrink-0" />
                  </summary>
                  <div className="px-3 pb-3 pt-1 flex items-center justify-between gap-2 border-t border-[var(--border)]">
                    <code className="text-xs font-mono-code text-[var(--ink)] overflow-x-auto whitespace-nowrap">
                      Get-FileHash .\SakuToko_Setup_x64.exe -Algorithm SHA256
                    </code>
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          'ps-cmd',
                          'Get-FileHash .\\SakuToko_Setup_x64.exe -Algorithm SHA256'
                        )
                      }
                      className="inline-flex items-center gap-1 min-h-[44px] px-3 rounded-md border border-[var(--border)] bg-[var(--surface-muted)] text-xs font-semibold text-[var(--ink)] hover:bg-[var(--surface-hover)] cursor-pointer shrink-0"
                    >
                      {copiedId === 'ps-cmd' ? (
                        <>
                          <IconCheck className="w-3.5 h-3.5 text-[var(--brand)]" />
                          <span>Tersalin</span>
                        </>
                      ) : (
                        <>
                          <IconCopy className="w-3.5 h-3.5" />
                          <span>Salin</span>
                        </>
                      )}
                    </button>
                  </div>
                </details>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: Practical Store-Owner FAQ Accordion */}
        <section id="panduan" className="border-t border-[var(--border)] bg-[var(--canvas)] py-14 sm:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h2 className="headline-section font-extrabold text-[var(--ink)]">
                Pertanyaan yang sering muncul sebelum memakai
              </h2>
            </div>

            <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="w-full min-h-[56px] py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-base sm:text-lg font-bold text-[var(--ink)]">
                        {item.question}
                      </span>
                      <span
                        className={
                          isOpen
                            ? 'text-[var(--brand)] shrink-0 rotate-180 transition-transform'
                            : 'text-[var(--ink-muted)] shrink-0 transition-transform'
                        }
                      >
                        <IconChevron className="w-5 h-5" />
                      </span>
                    </button>
                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="pb-5 pr-8 text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Compact Honest Footer */}
      <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <LogoMark size={28} />
            <div className="text-sm">
              <p className="font-bold text-[var(--ink)]">SakuToko v{RELEASE_INFO.version}</p>
              <p className="text-xs text-[var(--ink-muted)]">
                Lisensi MIT · Aplikasi kasir desktop dan HP WiFi offline untuk toko di Indonesia.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
            <a
              href={RELEASE_INFO.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] inline-flex items-center text-[var(--ink-muted)] hover:text-[var(--brand)]"
            >
              Kode Sumber (GitHub)
            </a>
            <a
              href={RELEASE_INFO.releasesUrl}
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] inline-flex items-center text-[var(--ink-muted)] hover:text-[var(--brand)]"
            >
              Rilis v{RELEASE_INFO.version}
            </a>
            <a
              href="#top"
              className="min-h-[44px] inline-flex items-center text-[var(--ink-muted)] hover:text-[var(--brand)]"
            >
              Kembali ke Atas
            </a>
          </div>
        </div>
      </footer>

      <Lightbox image={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
