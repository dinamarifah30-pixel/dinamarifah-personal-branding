import {FormEvent, useEffect, useRef, useState} from 'react';
import {ArrowUpRight, Check, Copy, Download, Instagram, Maximize2, Phone, Printer, RotateCcw, Send} from 'lucide-react';
import {
  BIODATA_ROWS,
  CONTACT_INFO,
  DKV_EXPERIENCES,
  HERO_IMAGE,
  IDENTITY_FACTS,
  INITIAL_NOTES,
  NicknameNote,
  PORTFOLIO_WORKS,
  SHOWCASE_ITEMS,
  ShowcaseItem,
  SUGGESTED_NICKNAMES,
  WorkToolFilter,
  formatBiodataText,
} from './data/profile';
import {ResilientImage} from './components/ResilientImage';
import {LightboxModal} from './components/LightboxModal';
import {DinaLogoMark, DinaLogoStudio} from './components/DinaLogoStudio';

type SurfaceMode = 'white' | 'black';
type AccentTone = 'pink' | 'blue';
type FilterCategory = 'all' | 'dkv' | 'skill' | 'hobby';

const NOTES_STORAGE_KEY = 'dina_marifah_nickname_notes_v1';

const MARQUEE_WORDS = [
  'Poster',
  'ID Card',
  'Logo',
  'Robot CorelDRAW',
  'Personal Branding Canva',
  'Menggambar',
  'Adobe Photoshop',
  'Edit Video',
  'Bermain Basket',
  'Sushi',
  'Matcha',
  'Kucing',
  'Pink · Biru · Hitam · Putih',
];

export default function App() {
  const [surfaceMode, setSurfaceMode] = useState<SurfaceMode>('white');
  const [accentTone, setAccentTone] = useState<AccentTone>('pink');
  const [filter, setFilter] = useState<FilterCategory>('all');
  const [workFilter, setWorkFilter] = useState<WorkToolFilter>('all');
  const [activeLightbox, setActiveLightbox] = useState<ShowcaseItem | null>(null);
  const [biodataCopied, setBiodataCopied] = useState(false);
  const [phoneCopied, setPhoneCopied] = useState(false);

  const [notes, setNotes] = useState<NicknameNote[]>(() => {
    try {
      const saved = localStorage.getItem(NOTES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback to starter notes if localStorage is unavailable
    }
    return INITIAL_NOTES;
  });

  const [senderInput, setSenderInput] = useState('');
  const [nicknameInput, setNicknameInput] = useState('Ifah');
  const [messageInput, setMessageInput] = useState('');
  const [formFeedback, setFormFeedback] = useState('');

  const nicknameFieldRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (surfaceMode === 'black') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [surfaceMode]);

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage quota errors
    }
  }, [notes]);

  const filteredItems =
    filter === 'all'
      ? SHOWCASE_ITEMS
      : SHOWCASE_ITEMS.filter((item) => item.category === filter);

  const filteredWorks =
    workFilter === 'all'
      ? PORTFOLIO_WORKS
      : workFilter === 'ddk'
        ? PORTFOLIO_WORKS.filter(
            (work) => work.toolFilter === 'ddk' || work.toolFilter === 'mindmap-ddk1',
          )
        : workFilter === 'tugas'
          ? PORTFOLIO_WORKS.filter(
              (work) => work.toolFilter === 'tugas' || work.toolFilter === 'pot-botol',
            )
          : PORTFOLIO_WORKS.filter((work) => work.toolFilter === workFilter);

  const accentBg =
    accentTone === 'pink'
      ? 'bg-pink-600 hover:bg-pink-700 text-white'
      : 'bg-blue-600 hover:bg-blue-700 text-white';

  const accentText =
    accentTone === 'pink'
      ? 'text-pink-600 dark:text-pink-400'
      : 'text-blue-600 dark:text-blue-400';

  const accentBorderFocus =
    accentTone === 'pink'
      ? 'focus:border-pink-600 dark:focus:border-pink-400'
      : 'focus:border-blue-600 dark:focus:border-blue-400';

  const handleScrollToGreet = () => {
    const section = document.getElementById('panggilan');
    if (section) {
      section.scrollIntoView({behavior: 'smooth'});
      window.setTimeout(() => {
        nicknameFieldRef.current?.focus();
      }, 350);
    }
  };

  const handleSubmitNote = (e: FormEvent) => {
    e.preventDefault();
    const cleanSender = senderInput.trim() || 'Teman Baru';
    const cleanNickname = nicknameInput.trim() || 'Dina';
    const cleanMessage = messageInput.trim();

    if (!cleanMessage) {
      setFormFeedback('Tulis pesan singkat dulu sebelum mengirim sapaan.');
      return;
    }

    const newNote: NicknameNote = {
      id: `note-${Date.now()}`,
      sender: cleanSender,
      nickname: cleanNickname,
      message: cleanMessage,
      createdAt: 'Baru saja',
    };

    setNotes((prev) => [newNote, ...prev]);
    setMessageInput('');
    setFormFeedback(`Sapaan untuk "${cleanNickname}" berhasil ditambahkan.`);
  };

  const handleResetNotes = () => {
    setNotes(INITIAL_NOTES);
    setFormFeedback('Daftar sapaan dikembalikan ke catatan awal.');
  };

  const handleCopyBiodata = async () => {
    try {
      await navigator.clipboard.writeText(formatBiodataText());
      setBiodataCopied(true);
      window.setTimeout(() => setBiodataCopied(false), 2500);
    } catch {
      setBiodataCopied(false);
    }
  };

  const handlePrintBiodata = () => {
    window.print();
  };

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.phone.display);
      setPhoneCopied(true);
      window.setTimeout(() => setPhoneCopied(false), 2500);
    } catch {
      setPhoneCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A0A0C] text-zinc-900 dark:text-zinc-100 transition-colors duration-200 selection:bg-pink-600 selection:text-white">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#0A0A0C]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 sm:px-8 h-16">
          {/* Zone 1: Single-line Brand wordmark */}
          <a
            href="#beranda"
            className="font-display text-lg font-bold tracking-tight text-zinc-950 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900 dark:focus-visible:outline-white"
          >
            Dina Ma’rifah
          </a>

          {/* Zone 2: Single-line nav links */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-zinc-600 dark:text-zinc-300"
          >
            <a
              href="#tentang"
              className="hover:text-zinc-950 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Tentang
            </a>
            <a
              href="#karya"
              className="hover:text-zinc-950 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Keahlian & Hobi
            </a>
            <a
              href="#hasil-karya"
              className="hover:text-zinc-950 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Hasil Karya
            </a>
            <a
              href="#panggilan"
              className="hover:text-zinc-950 dark:hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Panggilan
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handleScrollToGreet}
              className={`px-4 py-2 min-h-[40px] rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-white ${accentBg}`}
            >
              Sapa Dina
            </button>
          </div>
        </div>
      </header>

      <main id="beranda">
        {/* Hero Split Section */}
        <section className="mx-auto max-w-6xl px-4 sm:px-8 pt-10 pb-12 lg:pt-16 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Left Column: Typographic Hierarchy */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8 py-2">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                  <span className={`font-semibold ${accentText}`}>SMK 4 PPU</span>
                  <span aria-hidden="true">·</span>
                  <span>Kelas 10 DKV</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">Lahir 26 Mei 2011</span>
                </div>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-zinc-950 dark:text-white [text-wrap:balance]">
                  Halo, aku Dina Ma’rifah — biasa dipanggil Dina atau Ifah.
                </h1>

                <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-600 dark:text-zinc-300">
                  Siswi kelas 10 Desain Komunikasi Visual di SMK 4 PPU yang berumur 15 tahun.
                  Anak tunggal yang tinggal dalam keluarga yang sangat harmonis bersama Ayah dan
                  Ibu, dikenal ceria, sedikit jail, aktif, dan friendly ke semua teman.
                </p>

                <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Dengan tinggi badan 145 cm, saya sering dipanggil “anak kecil” atau “si pendek”.
                  Tapi saya tidak pernah sakit hati—malahan senang sekali kalau ada yang memanggil
                  dengan nama panggilan khusus.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex flex-wrap items-center gap-5">
                  <a
                    href="#tentang"
                    className={`inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${accentBg}`}
                  >
                    Kenal Lebih Dekat
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#karya"
                    className="inline-flex items-center gap-1.5 px-2 py-2 min-h-[44px] text-sm font-semibold text-zinc-800 dark:text-zinc-200 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                  >
                    Lihat Karya & Hobi
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 border-t border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
                  <a
                    href={CONTACT_INFO.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    <Instagram className={`w-4 h-4 shrink-0 ${accentText}`} />
                    <span>Instagram: {CONTACT_INFO.instagram.handle}</span>
                  </a>
                  <a
                    href={CONTACT_INFO.phone.href}
                    className="inline-flex items-center gap-2 font-medium font-mono-tabular hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    <Phone className={`w-4 h-4 shrink-0 ${accentText}`} />
                    <span>{CONTACT_INFO.phone.display}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Matching Height Visual Container */}
            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[380px] lg:min-h-[480px] overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900">
                <ResilientImage
                  src={HERO_IMAGE.src}
                  alt={HERO_IMAGE.alt}
                  fallbackTitle="Dina Ma’rifah · 10 DKV"
                  className="h-full w-full object-cover object-top"
                />
                <a
                  href={HERO_IMAGE.src}
                  download="foto-dina-marifah.jpg"
                  title="Simpan foto ini"
                  className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-lg bg-black/65 px-3 py-2 text-xs font-semibold text-white backdrop-blur-xs hover:bg-black/85 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Simpan Foto</span>
                </a>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 flex items-end justify-between gap-4">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-zinc-200 font-mono-tabular">
                      Dina / Ifah · 26 Mei 2011 · 15 Thn · 145 cm
                    </p>
                    <p className="text-sm font-medium text-white">
                      Siswi 10 DKV SMK 4 PPU — hobi menggambar, basket, dan ditemani kucing serta
                      segelas matcha.
                    </p>
                  </div>
                  <DinaLogoMark variant="dark" className="h-12 w-auto shrink-0 hidden sm:block" />
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Identity Strip Directly Below Hero Split */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-y border-zinc-200 dark:border-zinc-800 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 dark:divide-zinc-800">
            {IDENTITY_FACTS.map((fact) => (
              <div key={fact.label} className="px-4 py-5 sm:px-6 first:pl-0 last:pr-0">
                <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  {fact.label}
                </p>
                <p className="mt-1 font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-white font-mono-tabular">
                  {fact.value}
                </p>
                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{fact.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Subtle Animated Marquee Section Divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 py-3"
        >
          <div className="flex w-max animate-marquee gap-8 text-xs sm:text-sm font-medium text-zinc-500 dark:text-zinc-400">
            {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, index) => (
              <span key={`${word}-${index}`} className="inline-flex items-center gap-8 whitespace-nowrap">
                <span>{word}</span>
                <span>·</span>
              </span>
            ))}
          </div>
        </div>

        {/* Section 1: Tentang Diri & Palet 4 Warna Favorit */}
        <section id="tentang" className="mx-auto max-w-6xl px-4 sm:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Story & Personality */}
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-3">
                <p className={`text-xs font-semibold ${accentText}`}>01. Profil & Cerita Diri</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white [text-wrap:balance]">
                  Mungil 145 cm, anak tunggal yang ramai cerita.
                </h2>
              </div>

              <div className="space-y-8 divide-y divide-zinc-200 dark:divide-zinc-800">
                <div className="pt-2 space-y-2">
                  <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                    Keluarga & Waktu Senggang
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                    Saya lahir pada 26 Mei 2011 dan tinggal bertiga bersama Ayah dan Ibu di Jl.
                    Pondo Uma RT 04 dalam keluarga yang sangat harmonis, karena saya anak tunggal
                    tanpa saudara. Kalau ada waktu luang setelah tugas SMK 4 PPU, biasanya saya
                    habiskan di kamar untuk menggambar atau mengedit, atau pergi main keluar bareng
                    teman-teman.
                  </p>
                </div>

                <div className="pt-6 space-y-2">
                  <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                    Ceria, Jail, Aktif, dan Friendly
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                    Banyak teman bilang saya orangnya gampang akrab, suka bercanda, sedikit jail,
                    tapi selalu bikin suasana jadi hidup.
                  </p>
                </div>

                <div className="pt-6 space-y-2">
                  <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                    Soal Tinggi 145 cm & Panggilan Khusus
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                    Karena badan saya kecil dengan tinggi 145 cm, saya sering diledek sebagai
                    “anak kecil” atau “si pendek”. Buat saya itu bukan hal yang menyakitkan—justru
                    saya merasa akrab dan suka kalau ada yang punya nama panggilan khusus untuk
                    saya.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive 4 Favorite Colors Studio */}
            <aside
              id="warna"
              className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-6 sm:p-8 space-y-6"
            >
              <div className="space-y-2">
                <p className={`text-xs font-semibold ${accentText}`}>Palet Pribadi</p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                  4 Warna Favorit Dina
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  Pink, Biru, Hitam, dan Putih adalah empat warna kesukaan saya. Coba klik warna
                  di bawah untuk mengganti suasana halaman ini.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="mb-2.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    Pilih Warna Kanvas (Putih / Hitam)
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setSurfaceMode('white')}
                      className={`flex items-center justify-between px-4 py-3 min-h-[44px] rounded-xl border text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        surfaceMode === 'white'
                          ? 'border-zinc-950 bg-white text-zinc-950 shadow-xs'
                          : 'border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span className="h-4 w-4 rounded-sm border border-zinc-300 bg-white" />
                        <span>Putih</span>
                      </span>
                      {surfaceMode === 'white' && <Check className="h-4 w-4" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSurfaceMode('black')}
                      className={`flex items-center justify-between px-4 py-3 min-h-[44px] rounded-xl border text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        surfaceMode === 'black'
                          ? 'border-white bg-zinc-950 text-white shadow-xs'
                          : 'border-zinc-200 dark:border-zinc-800 bg-zinc-900 text-zinc-100 hover:border-zinc-600'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span className="h-4 w-4 rounded-sm border border-zinc-600 bg-black" />
                        <span>Hitam</span>
                      </span>
                      {surfaceMode === 'black' && <Check className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <p className="mb-2.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    Pilih Warna Aksen (Pink / Biru)
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAccentTone('pink')}
                      className={`flex items-center justify-between px-4 py-3 min-h-[44px] rounded-xl border text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        accentTone === 'pink'
                          ? 'border-pink-600 bg-pink-600 text-white'
                          : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-pink-400'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span className="h-4 w-4 rounded-sm bg-pink-400 border border-white/40" />
                        <span>Pink</span>
                      </span>
                      {accentTone === 'pink' && <Check className="h-4 w-4" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setAccentTone('blue')}
                      className={`flex items-center justify-between px-4 py-3 min-h-[44px] rounded-xl border text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        accentTone === 'blue'
                          ? 'border-blue-600 bg-blue-600 text-white'
                          : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-blue-400'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <span className="h-4 w-4 rounded-sm bg-blue-400 border border-white/40" />
                        <span>Biru</span>
                      </span>
                      {accentTone === 'blue' && <Check className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                Kombinasi aktif:{' '}
                <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                  Kanvas {surfaceMode === 'white' ? 'Putih' : 'Hitam'} · Aksen{' '}
                  {accentTone === 'pink' ? 'Pink' : 'Biru'}
                </span>
              </div>
            </aside>
          </div>
        </section>

        {/* Section 2: Media-First Bento Grid (Skills, Hobbies, Favorites) */}
        <section
          id="karya"
          className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/60"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-8 py-16 lg:py-24 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <p className={`text-xs font-semibold ${accentText}`}>
                  02. Keahlian, Hobi & Dunia Favorit
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white [text-wrap:balance]">
                  Dari kanvas Photoshop hingga lapangan basket.
                </h2>
              </div>

              {/* Segmented Filter Controls */}
              <div
                role="group"
                aria-label="Filter kategori karya dan hobi"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-zinc-200/80 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 self-start"
              >
                <button
                  type="button"
                  onClick={() => setFilter('all')}
                  className={`px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === 'all'
                      ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  Semua
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('dkv')}
                  className={`px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === 'dkv'
                      ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  Tugas DKV
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('skill')}
                  className={`px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === 'skill'
                      ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  Keahlian
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('hobby')}
                  className={`px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === 'hobby'
                      ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  Hobi & Favorit
                </button>
              </div>
            </div>

            {/* Structured Biodata Diri Sheet */}
            <div
              id="biodata"
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 overflow-hidden"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 px-6 py-5">
                <div className="space-y-1">
                  <p className={`text-xs font-semibold ${accentText}`}>Lembar Identitas Lengkap</p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    Biodata Diri — Dina Ma’rifah
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 print:hidden">
                  <button
                    type="button"
                    onClick={handleCopyBiodata}
                    className={`inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${accentBg}`}
                  >
                    {biodataCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Biodata Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Salin Biodata</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handlePrintBiodata}
                    className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Cetak Biodata</span>
                  </button>
                </div>
              </div>

              <dl className="grid grid-cols-1 md:grid-cols-2">
                {BIODATA_ROWS.map((row, idx) => (
                  <div
                    key={row.label}
                    className={`px-6 py-4 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 border-zinc-200 dark:border-zinc-800 ${
                      idx === 0 ? '' : 'border-t'
                    } ${idx === 1 ? 'md:border-t-0' : ''} ${
                      idx % 2 === 1 ? 'md:border-l' : ''
                    }`}
                  >
                    <dt className="sm:w-44 shrink-0 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                      {row.label}
                    </dt>
                    <dd className="text-sm font-medium text-zinc-900 dark:text-zinc-100 leading-relaxed">
                      {row.href ? (
                        <a
                          href={row.href}
                          target={row.isExternal ? '_blank' : undefined}
                          rel={row.isExternal ? 'noopener noreferrer' : undefined}
                          className={`inline-flex items-center gap-1.5 underline underline-offset-4 decoration-zinc-300 dark:decoration-zinc-700 hover:decoration-current transition-colors ${accentText}`}
                        >
                          <span>{row.value}</span>
                          {row.isExternal && <ArrowUpRight className="h-3.5 w-3.5" />}
                        </a>
                      ) : (
                        row.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* 5-Column DKV Classroom Experience Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-zinc-200 dark:border-zinc-800 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200 dark:divide-zinc-800 bg-white dark:bg-zinc-950 rounded-2xl overflow-hidden">
              {DKV_EXPERIENCES.map((exp) => (
                <div key={exp.index} className="p-5 sm:p-6 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className={`font-mono-tabular font-semibold ${accentText}`}>
                      {exp.index}
                    </span>
                    <span>{exp.tool}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-zinc-950 dark:text-white">
                    {exp.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {exp.summary}
                  </p>
                </div>
              ))}
            </div>

            {/* Logo Studio DINA MA'RIFAH */}
            <DinaLogoStudio accentColor={accentTone} />

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredItems.map((item) => {
                const isWide =
                  filter === 'all'
                    ? item.span === 'wide'
                    : filter === 'dkv'
                      ? item.id === 'dkv-membuat-poster'
                      : false;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveLightbox(item)}
                    className={`group text-left overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-white flex flex-col ${
                      isWide ? 'md:col-span-2' : 'md:col-span-1'
                    }`}
                  >
                    <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                      {item.gallery && item.gallery.length > 1 ? (
                        <div
                          className={`grid h-full w-full gap-0.5 bg-zinc-200 dark:bg-zinc-800 ${
                            item.gallery.length >= 3 ? 'grid-cols-3' : 'grid-cols-2'
                          }`}
                        >
                          {item.gallery.slice(0, 3).map((img) => (
                            <ResilientImage
                              key={img.src}
                              src={img.src}
                              alt={img.alt}
                              fallbackTitle={item.title}
                              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                          ))}
                        </div>
                      ) : (
                        <ResilientImage
                          src={item.image}
                          alt={item.imageAlt}
                          fallbackTitle={item.title}
                          className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      )}
                      <span className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-black/65 text-white opacity-90 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 gap-4">
                      <div className="space-y-2">
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          {item.categoryLabel}
                          <span aria-hidden="true"> · </span>
                          {item.meta.join(' · ')}
                        </p>
                        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">
                          {item.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                          {item.subtitle}
                        </p>
                      </div>

                      <div
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${accentText}`}
                      >
                        <span>Baca cerita lengkap</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: Segmen Hasil Karya */}
        <section
          id="hasil-karya"
          className="border-t border-zinc-200 dark:border-zinc-800 mx-auto max-w-6xl px-4 sm:px-8 py-16 lg:py-24 space-y-10"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className={`text-xs font-semibold ${accentText}`}>
                03. Portofolio Tugas & Kreativitas
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white [text-wrap:balance]">
                Hasil Karya Dina Ma’rifah
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                Koleksi hasil karya dari tugas kelas 10 DKV SMK 4 PPU hingga proyek pribadi di
                CorelDRAW, Adobe Photoshop, Canva, menggambar, dan edit video.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter hasil karya berdasarkan software"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-zinc-200/80 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 self-start"
            >
              {(
                [
                  {id: 'all', label: 'Semua Karya'},
                  {id: 'ddk', label: 'DDK 1'},
                  {id: 'mindmap-ddk1', label: 'Mind Mapping DDK 1'},
                  {id: 'ddk2', label: 'DDK 2'},
                  {id: 'coreldraw', label: 'CorelDRAW'},
                  {id: 'photoshop', label: 'Photoshop'},
                  {id: 'canva', label: 'Canva'},
                  {id: 'tipografi', label: 'Tipografi'},
                  {id: 'tugas', label: 'Tugas Mapel'},
                  {id: 'pot-botol', label: 'Cara Pembuatan Pot Botol'},
                  {id: 'ilustrasi', label: 'Ilustrasi & Video'},
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setWorkFilter(tab.id)}
                  className={`px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    workFilter === tab.id
                      ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWorks.map((work) => {
              const isWide = workFilter === 'all' && work.span === 'wide';
              return (
              <button
                key={work.id}
                type="button"
                onClick={() => setActiveLightbox(work)}
                className={`group text-left overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-white flex flex-col ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
                  {work.gallery && work.gallery.length > 1 ? (
                    <div
                      className={`grid h-full w-full gap-0.5 bg-zinc-200 dark:bg-zinc-800 ${
                        work.gallery.length >= 3 ? 'grid-cols-3' : 'grid-cols-2'
                      }`}
                    >
                      {work.gallery.slice(0, 3).map((img) => (
                        <ResilientImage
                          key={img.src}
                          src={img.src}
                          alt={img.alt}
                          fallbackTitle={work.title}
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ))}
                    </div>
                  ) : (
                    <ResilientImage
                      src={work.image}
                      alt={work.imageAlt}
                      fallbackTitle={work.title}
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  )}
                  <span className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-black/65 text-white opacity-90 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className={`font-mono-tabular font-semibold ${accentText}`}>
                        Karya {work.workNumber}
                      </span>
                      <span className="truncate">{work.contextLabel}</span>
                    </div>
                    <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-zinc-950 dark:text-white">
                      {work.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                      {work.subtitle}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-zinc-100 dark:border-zinc-900 flex items-center justify-between gap-2">
                    <span className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                      {work.meta.slice(0, 2).join(' · ')}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${accentText}`}
                    >
                      <span>Lihat Karya</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </button>
              );
            })}
          </div>
        </section>

        {/* Section 4: Pojok Panggilan Khusus & Sapaan Teman */}
        <section
          id="panggilan"
          className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950/60"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-8 py-16 lg:py-24 space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left: Form */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-3">
                  <p className={`text-xs font-semibold ${accentText}`}>
                    04. Pojok Panggilan Khusus
                  </p>
                <h2 className="font-display text-3xl font-bold tracking-tight text-zinc-950 dark:text-white [text-wrap:balance]">
                  Mau panggil Dina pakai nama khusus apa?
                </h2>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  Dari Dina, Ifah, sampai julukan akrab seperti “Si Pendek” atau “Anak Kecil”—pilih
                  atau tulis nama panggilan versimu lalu tinggalkan sapaan hangat.
                </p>
              </div>

              <form onSubmit={handleSubmitNote} className="space-y-4">
                <div>
                  <label
                    htmlFor="sender-name"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                  >
                    Namamu
                  </label>
                  <input
                    id="sender-name"
                    type="text"
                    value={senderInput}
                    onChange={(e) => setSenderInput(e.target.value)}
                    placeholder="Contoh: Raka 10 DKV"
                    maxLength={40}
                    className={`w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 transition-colors focus:outline-none ${accentBorderFocus}`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="special-nickname"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                  >
                    Panggilan Khusus untuk Dina
                  </label>
                  <input
                    ref={nicknameFieldRef}
                    id="special-nickname"
                    type="text"
                    value={nicknameInput}
                    onChange={(e) => setNicknameInput(e.target.value)}
                    placeholder="Tulis panggilan khusus..."
                    maxLength={28}
                    className={`w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 transition-colors focus:outline-none ${accentBorderFocus}`}
                  />

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {SUGGESTED_NICKNAMES.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setNicknameInput(preset)}
                        className={`px-3 py-1.5 min-h-[34px] rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          nicknameInput === preset
                            ? 'border-zinc-950 dark:border-white bg-zinc-950 dark:bg-white text-white dark:text-zinc-950'
                            : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400'
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="greeting-message"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                  >
                    Pesan Singkat
                  </label>
                  <textarea
                    id="greeting-message"
                    rows={3}
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    placeholder="Tulis pesan seru, ajakan main basket, atau traktiran matcha..."
                    maxLength={200}
                    className={`w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-950 dark:text-white placeholder:text-zinc-400 transition-colors focus:outline-none ${accentBorderFocus}`}
                  />
                </div>

                {formFeedback && (
                  <p className={`text-xs font-medium ${accentText}`} role="status">
                    {formFeedback}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className={`inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${accentBg}`}
                  >
                    <Send className="w-4 h-4" />
                    Kirim Sapaan
                  </button>
                  <button
                    type="button"
                    onClick={handleResetNotes}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-lg border border-zinc-200 dark:border-zinc-800 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset Catatan
                  </button>
                </div>
              </form>

              {/* Direct Social Media & Phone Contact Cards */}
              <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  Media Sosial & Kontak Langsung
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={CONTACT_INFO.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3.5 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                        <Instagram className={`h-4 w-4 ${accentText}`} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                          Instagram
                        </p>
                        <p className="text-sm font-semibold text-zinc-950 dark:text-white truncate">
                          {CONTACT_INFO.instagram.handle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white transition-colors" />
                  </a>

                  <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3.5">
                    <a href={CONTACT_INFO.phone.href} className="flex items-center gap-3 min-w-0">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
                        <Phone className={`h-4 w-4 ${accentText}`} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                          Telepon
                        </p>
                        <p className="text-sm font-semibold font-mono-tabular text-zinc-950 dark:text-white truncate">
                          {CONTACT_INFO.phone.display}
                        </p>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      aria-label="Salin nomor telepon"
                      title={phoneCopied ? 'Nomor tersalin' : 'Salin nomor telepon'}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
                    >
                      {phoneCopied ? (
                        <Check className={`h-3.5 w-3.5 ${accentText}`} />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Live Greeting Wall */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
                <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-white">
                  Dinding Sapaan untuk Dina / Ifah
                </h3>
                <span className="text-xs text-zinc-500 dark:text-zinc-400 font-mono-tabular">
                  {notes.length} catatan
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {notes.map((note) => (
                  <article
                    key={note.id}
                    className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <p className={`text-xs font-semibold ${accentText}`}>
                        Panggilan: “{note.nickname}”
                      </p>
                      <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                        {note.message}
                      </p>
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 pt-3 border-t border-zinc-100 dark:border-zinc-900">
                      {note.sender}
                      <span aria-hidden="true"> · </span>
                      {note.createdAt}
                    </p>
                  </article>
                ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-10">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-4 sm:px-8 text-xs text-zinc-500 dark:text-zinc-400">
          <div className="space-y-1">
            <p>
              Dina Ma’rifah (Dina / Ifah)
              <span aria-hidden="true"> · </span>
              SMK 4 PPU · Kelas 10 DKV
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={CONTACT_INFO.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <Instagram className="h-3.5 w-3.5" />
                <span>{CONTACT_INFO.instagram.handle}</span>
              </a>
              <a
                href={CONTACT_INFO.phone.href}
                className="inline-flex items-center gap-1.5 font-mono-tabular hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{CONTACT_INFO.phone.display}</span>
              </a>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#beranda" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
              Kembali ke Atas
            </a>
            <a href="#karya" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
              Keahlian & Hobi
            </a>
            <a href="#hasil-karya" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
              Hasil Karya
            </a>
            <a href="#panggilan" className="hover:text-zinc-950 dark:hover:text-white transition-colors">
              Pojok Panggilan
            </a>
          </div>
        </div>
      </footer>

      <LightboxModal
        item={activeLightbox}
        onClose={() => setActiveLightbox(null)}
        accentColor={accentTone}
      />
    </div>
  );
}
