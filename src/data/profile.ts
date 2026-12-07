import heroStudioImg from '../assets/images/dina_hero_studio_1794974797206.jpg';

export function resolveAssetUrl(src: string): string {
  if (!src.startsWith('/assets/') && !src.startsWith('/src/assets/')) {
    return src;
  }
  const base = import.meta.env.BASE_URL || '/';
  if (base === '/') {
    return src;
  }
  return `${base.replace(/\/+$/, '')}${src}`;
}

export interface ShowcaseGalleryImage {
  src: string;
  alt: string;
  label?: string;
}

export interface ShowcaseItem {
  id: string;
  category: 'dkv' | 'skill' | 'hobby';
  categoryLabel: string;
  title: string;
  subtitle: string;
  description: string;
  meta: string[];
  image: string;
  imageAlt: string;
  gallery?: ShowcaseGalleryImage[];
  span: 'wide' | 'standard';
}

export interface DkvExperience {
  index: string;
  title: string;
  tool: string;
  summary: string;
}

export interface NicknameNote {
  id: string;
  sender: string;
  nickname: string;
  message: string;
  createdAt: string;
}

export const HERO_IMAGE = {
  src: heroStudioImg,
  alt: 'Foto profil Dina Ma’rifah mengenakan seragam DKV',
};

export const IDENTITY_FACTS = [
  {
    label: 'Tanggal Lahir',
    value: '26 Mei 2011',
    detail: 'Sekarang berumur 15 tahun',
  },
  {
    label: 'Sekolah & Jurusan',
    value: 'SMK 4 PPU',
    detail: 'Kelas 10 DKV (Desain Komunikasi Visual)',
  },
  {
    label: 'Tinggi Badan',
    value: '145 cm',
    detail: 'Mungil, aktif, dan kebal ejekan',
  },
  {
    label: 'Keluarga',
    value: 'Anak Tunggal',
    detail: 'Keluarga sangat harmonis bersama Ayah & Ibu · Jl. Pondo Uma RT 04',
  },
];

export const CONTACT_INFO = {
  instagram: {
    username: 'din_15fah',
    handle: '@din_15fah',
    url: 'https://instagram.com/din_15fah',
  },
  phone: {
    display: '0757787684969',
    href: 'tel:0757787684969',
  },
};

export interface BiodataRow {
  label: string;
  value: string;
  href?: string;
  isExternal?: boolean;
}

export const BIODATA_ROWS: BiodataRow[] = [
  {label: 'Nama Lengkap', value: "Dina Ma'rifah"},
  {label: 'Nama Panggilan', value: 'Dina / Ifah (suka dipanggil dengan nama khusus)'},
  {label: 'Tanggal Lahir', value: '26 Mei 2011'},
  {label: 'Umur', value: '15 Tahun'},
  {label: 'Alamat', value: 'Jl. Pondo Uma RT 04'},
  {label: 'Sekolah', value: 'SMK 4 PPU'},
  {label: 'Kelas / Jurusan', value: '10 DKV (Desain Komunikasi Visual)'},
  {label: 'Tinggi Badan', value: '145 cm'},
  {label: 'Status Keluarga', value: 'Anak tunggal (keluarga sangat harmonis bersama Ayah & Ibu)'},
  {label: 'Kepribadian', value: 'Ceria, jail, aktif, dan friendly'},
  {label: 'Hobi', value: 'Menggambar dan bermain basket'},
  {label: 'Kemampuan', value: 'Menggambar, Photoshop, dan Edit Video'},
  {
    label: 'Pengalaman di DKV',
    value:
      'Membuat poster, membuat ID card, membuat logo, membuat robot di CorelDRAW, dan membuat personal branding di Canva',
  },
  {label: 'Makanan & Minuman Favorit', value: 'Sushi dan Matcha'},
  {label: 'Warna Favorit', value: 'Pink, Biru, Hitam, dan Putih'},
  {label: 'Hewan Favorit', value: 'Kucing'},
  {label: 'Aktivitas Waktu Senggang', value: 'Menghabiskan waktu di kamar atau main keluar bersama teman'},
  {
    label: 'Instagram',
    value: '@din_15fah',
    href: 'https://instagram.com/din_15fah',
    isExternal: true,
  },
  {
    label: 'Nomor Telepon',
    value: '0757787684969',
    href: 'tel:0757787684969',
  },
];

export function formatBiodataText(): string {
  const lines = BIODATA_ROWS.map((row) => `${row.label}: ${row.value}`);
  return `BIODATA DIRI\n${'='.repeat(24)}\n${lines.join('\n')}`;
}

export const DKV_EXPERIENCES: DkvExperience[] = [
  {
    index: '01',
    title: 'Membuat Poster',
    tool: 'Layout & Tipografi',
    summary: 'Merancang poster tugas guru dengan hirarki teks dan visual yang jelas dan menarik.',
  },
  {
    index: '02',
    title: 'Membuat ID Card',
    tool: 'Tata Letak Identitas',
    summary: 'Mendesain kartu identitas siswa dan lanyard dengan komposisi informasi yang rapi.',
  },
  {
    index: '03',
    title: 'Membuat Logo',
    tool: 'Identitas Visual',
    summary: 'Mengeksplorasi bentuk simbol sederhana dan monogram DM yang mudah dikenali.',
  },
  {
    index: '04',
    title: 'Membuat Robot di CorelDRAW',
    tool: 'CorelDRAW Vektor',
    summary: 'Menyusun karakter robot dari bentuk geometris dan kurva Bezier yang rapi.',
  },
  {
    index: '05',
    title: 'Personal Branding di Canva',
    tool: 'Canva',
    summary: 'Mengemas profil diri, palet warna, dan kartu identitas kreatif secara konsisten.',
  },
];

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'photoshop-logo',
    category: 'skill',
    categoryLabel: 'Keahlian · Adobe Photoshop',
    title: 'Logo “DINA MA’RIFAH” di Photoshop',
    subtitle: 'Monogram DM & tipografi nama DINA MA’RIFAH dalam kanvas Adobe Photoshop',
    description:
      'Logo pribadi bertuliskan DINA MA’RIFAH dengan monogram geometris DM yang memadukan warna favorit Pink, Biru, Hitam, dan Putih. Disusun per layer di Adobe Photoshop agar mudah dipakai untuk watermark karya, poster, dan personal branding.',
    meta: ['Adobe Photoshop', 'Logo DM', 'Pink · Biru · Hitam · Putih'],
    image: '/src/assets/images/dina_photoshop_logo_1794975965288.jpg',
    imageAlt: 'Monitor menampilkan workspace Adobe Photoshop dengan desain logo monogram DM bertuliskan DINA MA’RIFAH berwarna pink, biru, hitam, dan putih',
    span: 'wide',
  },
  {
    id: 'coreldraw-robot',
    category: 'dkv',
    categoryLabel: 'Tugas 10 DKV',
    title: 'Membuat Robot di CorelDRAW',
    subtitle: 'Eksplorasi ilustrasi vektor geometris dari tugas guru DKV',
    description:
      'Salah satu tugas seru selama belajar di kelas 10 DKV SMK 4 PPU adalah membuat karakter robot menggunakan CorelDRAW. Lewat tugas ini saya melatih ketelitian menyusun kurva Bezier, simetri bentuk, serta pewarnaan vektor yang bersih.',
    meta: ['CorelDRAW', 'Vektor Robot', 'Tugas DKV'],
    image: '/assets/aistudio/Tugas_1_membuat_robot_tugas_bu_Dita_e584f84b.jpg',
    imageAlt: 'Hasil ekspor karya karakter robot pink buatan Dina Ma’rifah di CorelDRAW',
    gallery: [
      {
        src: '/assets/aistudio/Tugas_1_membuat_robot_tugas_bu_Dita_e584f84b.jpg',
        alt: 'Hasil ekspor karya karakter robot pink Tugas 1 Ibu Dita buatan Dina Ma’rifah di CorelDRAW',
        label: 'Hasil Karya CorelDRAW',
      },
      {
        src: '/src/assets/images/dkv_coreldraw_robot_1794975223463.jpg',
        alt: 'Ilustrasi vektor robot geometris berwarna pink, biru, hitam, dan putih bergaya CorelDRAW',
        label: 'Ilustrasi Vektor',
      },
    ],
    span: 'standard',
  },
  {
    id: 'dkv-membuat-poster',
    category: 'dkv',
    categoryLabel: 'Tugas 10 DKV',
    title: 'Membuat Poster',
    subtitle: 'Poster Jaga Sportivitas Bola Besar & Bhinneka Tunggal Ika',
    description:
      'Kumpulan hasil karya poster yang memadukan ilustrasi, komposisi warna, dan tipografi informatif—meliputi poster sportivitas permainan bola besar dan poster keberagaman Bhinneka Tunggal Ika.',
    meta: ['Membuat Poster', 'Ilustrasi & Tipografi', '10 DKV'],
    image: '/assets/aistudio/WhatsApp_Image_2026-11-18_at_14.41.08_ac222c18.jpeg',
    imageAlt: 'Poster Jaga Sportivitas dalam Permainan Bola Besar',
    gallery: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-11-18_at_14.41.08_ac222c18.jpeg',
        alt: 'Poster Jaga Sportivitas dalam Permainan Bola Besar',
        label: 'Jaga Sportivitas',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-11-18_at_15.18.07_a9369942.jpeg',
        alt: 'Poster Bhinneka Tunggal Ika tentang keberagaman, kerja sama, toleransi, dan gotong royong',
        label: 'Bhinneka Tunggal Ika',
      },
    ],
    span: 'wide',
  },
  {
    id: 'poster-logo-canva',
    category: 'dkv',
    categoryLabel: 'Tugas 10 DKV',
    title: 'ID Card, Logo & Branding Canva',
    subtitle: 'Rangkaian tugas desain komunikasi visual bersama guru di sekolah',
    description:
      'Selama di jurusan DKV, saya sudah mengerjakan berbagai macam tugas dari guru seperti mendesain ID card beserta lanyard, membuat logo identitas DM, hingga menyusun materi personal branding menggunakan Canva agar tampilan visual lebih terarah dan rapi.',
    meta: ['ID Card', 'Logo', 'Personal Branding Canva'],
    image: '/src/assets/images/dkv_dina_idcard_1794976922208.jpg',
    imageAlt: 'Koleksi tugas DKV milik Dina Ma’rifah: ID card SMK 4 PPU 10 DKV bertali pink biru, poster nama, monogram DM, dan kartu personal branding',
    span: 'standard',
  },
  {
    id: 'tugas-bahasa-indonesia',
    category: 'dkv',
    categoryLabel: 'Tugas Bahasa Indonesia',
    title: 'Teks Deskripsi: Dua Boneka Beruang',
    subtitle: 'Tugas mata pelajaran Bahasa Indonesia mendeskripsikan benda secara rinci',
    description:
      'Tugas Bahasa Indonesia kelas 10 DKV berupa penulisan teks deskripsi objek dua boneka beruang (putih dan kuning) lengkap dengan detail warna, aksesori, latar, serta kesan benda.',
    meta: ['Bahasa Indonesia', 'Teks Deskripsi', '10 DKV'],
    image: '/assets/aistudio/WhatsApp_Image_2026-11-11_at_07.43.53_6600091a.jpeg',
    imageAlt: 'Tugas Bahasa Indonesia teks deskripsi dua boneka beruang karya Dina Ma’rifah',
    span: 'standard',
  },
  {
    id: 'tugas-sejarah',
    category: 'dkv',
    categoryLabel: 'Tugas Sejarah',
    title: 'Ratu Kalinyamat: Sang Ratu Pemberani dari Jepara',
    subtitle: 'Tugas mata pelajaran Sejarah tentang keteladanan tokoh pemimpin Nusantara',
    description:
      'Tugas Sejarah kelas 10 DKV yang merangkum profil singkat, kisah hidup, prestasi melawan penjajah Portugis, refleksi diri, serta nilai kepemimpinan Ratu Kalinyamat dari Kesultanan Jepara.',
    meta: ['Sejarah', 'Ratu Kalinyamat', '10 DKV'],
    image: '/assets/aistudio/WhatsApp_Image_2026-11-18_at_15.16.32_35e0e756.jpeg',
    imageAlt: 'Tugas Sejarah Ratu Kalinyamat Sang Ratu Pemberani dari Jepara karya Dina Ma’rifah',
    span: 'standard',
  },
  {
    id: 'ddk1-sketsa-jaga-barang',
    category: 'dkv',
    categoryLabel: 'Tugas DDK 1 · 10 DKV',
    title: 'DDK 1: Sketsa Jaga Barang',
    subtitle: 'Dua sketsa poster manual bertema "Jaga Barang dengan Baik"',
    description:
      'Tugas mata pelajaran DDK 1 (Dasar-Dasar Desain Komunikasi Visual) berupa dua sketsa gambar tangan bertema "Jaga Barang dengan Baik"—mengajak merawat barang agar tetap awet, tidak rusak, dan bisa digunakan lebih lama.',
    meta: ['DDK 1', 'Sketsa Manual', '10 DKV'],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_14.29.54__1__dcfed854.jpeg',
    imageAlt: 'Sketsa manual DDK 1 bertuliskan Jaga Barang dengan Baik oleh Dina Ma’rifah',
    gallery: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_14.29.54__1__dcfed854.jpeg',
        alt: 'Sketsa 1 DDK 1: Jaga Barang dengan Baik — Rawat barang agar tetep awet dan tidak rusak',
        label: 'Sketsa 1 · Rawat Barang',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_14.29.54_6e98e488.jpeg',
        alt: 'Sketsa 2 DDK 1 (Poster 1): Jaga Barang dengan Baik — Rawat barang agar tetap awet dan bisa digunakan lebih lama',
        label: 'Sketsa 2 · Poster 1',
      },
    ],
    span: 'wide',
  },
  {
    id: 'ddk1-mind-mapping',
    category: 'dkv',
    categoryLabel: 'Mind Mapping DDK 1 · 10 DKV',
    title: 'Mind Mapping DDK 1: Membuat Poster',
    subtitle: 'Peta konsep perancangan poster: himbauan, larangan, elemen lucu, warna & gambar',
    description:
      'Tugas Mind Mapping DDK 1 untuk merancang konsep poster menjaga barang—memetakan poin himbauan, larangan, elemen visual lucu (emoji, bunga, gambar barang), pilihan warna (pink, biru, hitam, merah, kuning emas), serta ide ilustrasi poster.',
    meta: ['Mind Mapping', 'DDK 1', '10 DKV'],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_14.38.59_7bcc59ec.jpeg',
    imageAlt: 'Mind Mapping DDK 1 Membuat Poster karya Dina Ma’rifah',
    span: 'standard',
  },
  {
    id: 'ddk2-poster-menjaga-barang',
    category: 'dkv',
    categoryLabel: 'Tugas DDK 2 · 10 DKV',
    title: 'DDK 2: Poster Menjaga Barang',
    subtitle: 'Poster Cara Menjaga Barang Milik Bersama & Yuk Jaga Fasilitas Umum!',
    description:
      'Tugas mata pelajaran DDK 2 berupa dua poster digital tentang kepedulian menjaga barang bersama dan fasilitas umum: infografis "Cara Menjaga Barang Milik Bersama" di sekolah serta poster "Yuk Jaga Fasilitas Umum! Jangan Dirusak Sembarangan".',
    meta: ['DDK 2', 'Poster Menjaga Barang', '10 DKV'],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_14.30.10_2cb23ba8.jpeg',
    imageAlt: 'Poster DDK 2 Cara Menjaga Barang Milik Bersama karya Dina Ma’rifah',
    gallery: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_14.30.10_2cb23ba8.jpeg',
        alt: 'Poster Cara Menjaga Barang Milik Bersama — Contoh sikap peduli fasilitas sekolah',
        label: 'Cara Menjaga Barang Milik Bersama',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_14.36.29_0482d3e2.jpeg',
        alt: 'Poster Yuk Jaga Fasilitas Umum! Jangan Dirusak Sembarangan',
        label: 'Yuk Jaga Fasilitas Umum!',
      },
    ],
    span: 'standard',
  },
  {
    id: 'ipas-pot-botol',
    category: 'dkv',
    categoryLabel: 'Tugas IPAS · Cara Pembuatan Karya',
    title: 'Cara Pembuatan Karya: Botol Menjadi Pot Botol',
    subtitle: 'Daur ulang botol plastik bekas menjadi pot bunga hias dengan kawat bulu',
    description:
      'Proyek IPAS mengubah sampah botol plastik menjadi karya pot bunga hias. Alat dan bahan meliputi botol plastik bekas, kawat bulu, kawat besi, lem tembak, cat biru & hijau, kardus, dan gunting—disusun langkah demi langkah dari memotong botol, mengecat, melilit kawat bulu, membuat bunga, hingga merangkai pot bunga.',
    meta: ['IPAS', 'Daur Ulang Botol', 'Pot Bunga Hias'],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_16.20.30_2a27f1aa.jpeg',
    imageAlt: 'Slide IPAS cara pembuatan karya mengubah botol plastik menjadi pot bunga hias karya Dina Ma’rifah',
    span: 'wide',
  },
  {
    id: 'drawing-photoshop',
    category: 'skill',
    categoryLabel: 'Keahlian',
    title: 'Menggambar & Ilustrasi Digital',
    subtitle: 'Menuangkan ide visual lewat sketsa manual dan kanvas digital',
    description:
      'Menggambar adalah cara utama saya bercerita. Dari sketsa karakter di buku gambar sampai komposisi visual, pewarnaan, dan olah layer di Adobe Photoshop—semuanya paling seru dikerjakan di kamar sambil ditemani playlist favorit.',
    meta: ['Menggambar', 'Adobe Photoshop', '10 DKV'],
    image: '/src/assets/images/dina_drawing_art_1794974797710.jpg',
    imageAlt: 'Meja gambar dengan tablet grafis menampilkan ilustrasi warna pink, biru, hitam, dan putih',
    span: 'standard',
  },
  {
    id: 'video-editing',
    category: 'skill',
    categoryLabel: 'Keahlian',
    title: 'Edit Video & Ritme Visual',
    subtitle: 'Merangkai klip sederhana jadi cerita yang hidup',
    description:
      'Selain gambar diam, saya juga suka mengedit video. Mengatur potongan klip agar pas dengan ketukan musik, menyusun transisi yang rapi, dan menjaga warna tetap selaras jadi latihan penting buat mengasah kepekaan visual anak DKV.',
    meta: ['Edit Video', 'Timeline & Color', 'Kreatif'],
    image: '/src/assets/images/dina_video_edit_1794974798975.jpg',
    imageAlt: 'Meja kerja dengan monitor yang menampilkan timeline penyuntingan video',
    span: 'standard',
  },
  {
    id: 'basketball',
    category: 'hobby',
    categoryLabel: 'Hobi & Aktivitas',
    title: 'Bermain Basket',
    subtitle: 'Tinggi 145 cm bukan halangan untuk lincah di lapangan',
    description:
      'Banyak yang bilang saya mungil dan sering bercanda memanggil "anak kecil" atau "si pendek". Justru di lapangan basket, gerak cepat dan semangat main bareng teman-teman bikin waktu senggang di luar kamar terasa seru.',
    meta: ['Olahraga', 'Basket', 'Aktif & Friendly'],
    image: '/src/assets/images/dina_basketball_court_1794974797728.jpg',
    imageAlt: 'Ring basket luar ruangan dengan bola basket di atas garis lapangan dan langit biru cerah',
    span: 'standard',
  },
  {
    id: 'sushi-matcha-cat',
    category: 'hobby',
    categoryLabel: 'Dunia Favorit',
    title: 'Sushi, Matcha & Kucing',
    subtitle: 'Trio pengisi energi terbaik setelah sekolah atau menggambar',
    description:
      'Kalau ditanya hal paling bikin senang di luar kelas: seporsi sushi, segelas matcha, dan bermain dengan kucing. Waktu senggang biasanya saya habiskan bersantai di kamar atau main keluar bareng teman-teman.',
    meta: ['Sushi', 'Matcha', 'Kucing'],
    image: '/src/assets/images/dina_sushi_matcha_cat_1794974798216.jpg',
    imageAlt: 'Sajian sushi di piring hitam, segelas matcha dingin, dan seekor kucing mengintip dari tepi meja',
    span: 'standard',
  },
];

export type WorkToolFilter =
  | 'all'
  | 'ddk'
  | 'mindmap-ddk1'
  | 'ddk2'
  | 'coreldraw'
  | 'photoshop'
  | 'canva'
  | 'tipografi'
  | 'tugas'
  | 'pot-botol'
  | 'ilustrasi';

export interface PortfolioWork extends ShowcaseItem {
  workNumber: string;
  toolFilter: Exclude<WorkToolFilter, 'all'>;
  contextLabel: string;
}

export const PORTFOLIO_WORKS: PortfolioWork[] = [
  {
    id: 'karya-robot-bu-dita',
    workNumber: '01',
    toolFilter: 'coreldraw',
    contextLabel: 'Tugas 1 · Ibu Dita',
    category: 'dkv',
    categoryLabel: 'Hasil Karya · CorelDRAW',
    title: 'Membuat Robot di CorelDRAW',
    subtitle: 'Tugas 1 Ibu Dita — karakter robot pink di kelas 10 DKV',
    description:
      'Karya vektor karakter robot bernuansa pink dan toska yang dibuat untuk memenuhi Tugas 1 dari Ibu Dita di kelas 10 DKV SMK 4 PPU.',
    meta: ['CorelDRAW', 'Tugas 1 Bu Dita', '10 DKV SMK 4 PPU'],
    image: '/assets/aistudio/Tugas_1_membuat_robot_tugas_bu_Dita_e584f84b.jpg',
    imageAlt: 'Hasil ekspor karya karakter robot pink Tugas 1 Ibu Dita buatan Dina Ma’rifah di CorelDRAW',
    span: 'standard',
  },
  {
    id: 'karya-membuat-poster',
    workNumber: '02',
    toolFilter: 'canva',
    contextLabel: 'Karya Poster · 10 DKV',
    category: 'dkv',
    categoryLabel: 'Hasil Karya · Membuat Poster',
    title: 'Membuat Poster',
    subtitle: 'Poster Jaga Sportivitas Bola Besar & Bhinneka Tunggal Ika',
    description:
      'Koleksi poster kreatif yang memadukan ilustrasi, warna, dan tipografi informatif—meliputi poster sportivitas permainan bola besar dan poster keberagaman Bhinneka Tunggal Ika.',
    meta: ['Membuat Poster', 'Ilustrasi & Tipografi', '10 DKV'],
    image: '/assets/aistudio/WhatsApp_Image_2026-11-18_at_14.41.08_ac222c18.jpeg',
    imageAlt: 'Poster Jaga Sportivitas dalam Permainan Bola Besar',
    gallery: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-11-18_at_14.41.08_ac222c18.jpeg',
        alt: 'Poster Jaga Sportivitas dalam Permainan Bola Besar',
        label: 'Jaga Sportivitas',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-11-18_at_15.18.07_a9369942.jpeg',
        alt: 'Poster Bhinneka Tunggal Ika tentang keberagaman, kerja sama, toleransi, dan gotong royong',
        label: 'Bhinneka Tunggal Ika',
      },
    ],
    span: 'wide',
  },
  {
    id: 'karya-tugas-tipografi',
    workNumber: '03',
    toolFilter: 'tipografi',
    contextLabel: 'Tugas Tipografi · Hand Lettering',
    category: 'dkv',
    categoryLabel: 'Hasil Karya · Tugas Tipografi',
    title: 'Tugas Tipografi (Alphabet & Script Balon)',
    subtitle: 'Latihan menggambar huruf manual Font Alphabet (Serif) dan Script Balon A–Z',
    description:
      'Tugas tipografi kelas 10 DKV SMK 4 PPU karya Dina Ma’rifah berupa praktik menggambar konstruksi huruf A–Z secara manual di atas kertas—meliputi gaya Font Alphabet klasik dengan serif tegas dan gaya Script Balon berkarakter ceria.',
    meta: ['Tipografi', 'Font Alphabet', 'Script Balon'],
    image: '/assets/aistudio/WhatsApp_Image_2026-11-18_at_14.49.27__1__a6efa446.jpeg',
    imageAlt: 'Tugas tipografi Font Alphabet huruf A sampai Z karya Dina Ma’rifah',
    gallery: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-11-18_at_14.49.27__1__a6efa446.jpeg',
        alt: 'Tugas tipografi Font Alphabet huruf A sampai Z karya Dina Ma’rifah',
        label: 'Font Alphabet (Serif)',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-11-18_at_14.49.45_bdcde7d3.jpeg',
        alt: 'Tugas tipografi Script Balon huruf A sampai Z karya Dina Ma’rifah',
        label: 'Script Balon',
      },
    ],
    span: 'standard',
  },
  {
    id: 'karya-tugas-bahasa-indonesia',
    workNumber: '04',
    toolFilter: 'tugas',
    contextLabel: 'Tugas Bahasa Indonesia · Teks Deskripsi',
    category: 'dkv',
    categoryLabel: 'Hasil Karya · Bahasa Indonesia',
    title: 'Tugas Bahasa Indonesia (Teks Deskripsi)',
    subtitle: 'Deskripsi rinci objek dua boneka beruang putih dan kuning',
    description:
      'Tugas mata pelajaran Bahasa Indonesia yang mendeskripsikan dua boneka beruang (teddy bear) secara lengkap mulai dari ciri fisik, aksesori topi dan pita, latar kamar, hingga kesan benda.',
    meta: ['Bahasa Indonesia', 'Teks Deskripsi', '10 DKV'],
    image: '/assets/aistudio/WhatsApp_Image_2026-11-11_at_07.43.53_6600091a.jpeg',
    imageAlt: 'Tugas Bahasa Indonesia teks deskripsi dua boneka beruang karya Dina Ma’rifah',
    span: 'standard',
  },
  {
    id: 'karya-tugas-sejarah',
    workNumber: '05',
    toolFilter: 'tugas',
    contextLabel: 'Tugas Sejarah · Tokoh Nusantara',
    category: 'dkv',
    categoryLabel: 'Hasil Karya · Tugas Sejarah',
    title: 'Tugas Sejarah (Ratu Kalinyamat)',
    subtitle: 'Materi tugas sejarah Sang Ratu Pemberani dari Jepara',
    description:
      'Tugas mata pelajaran Sejarah yang menyajikan profil singkat, kisah hidup, prestasi melawan penjajah Portugis, refleksi diri, serta nilai teladan Ratu Kalinyamat dari Kesultanan Jepara.',
    meta: ['Sejarah', 'Ratu Kalinyamat', '10 DKV'],
    image: '/assets/aistudio/WhatsApp_Image_2026-11-18_at_15.16.32_35e0e756.jpeg',
    imageAlt: 'Tugas Sejarah Ratu Kalinyamat Sang Ratu Pemberani dari Jepara karya Dina Ma’rifah',
    span: 'standard',
  },
  {
    id: 'karya-logo-photoshop',
    workNumber: '06',
    toolFilter: 'photoshop',
    contextLabel: 'Identitas Pribadi · Adobe Photoshop',
    category: 'skill',
    categoryLabel: 'Hasil Karya · Adobe Photoshop',
    title: 'Logo Nama “DINA MA’RIFAH” & Monogram DM',
    subtitle: 'Desain identitas visual dengan 4 warna favorit di Photoshop',
    description:
      'Logo monogram geometris DM dan wordmark DINA MA’RIFAH yang disusun rapi per layer di Adobe Photoshop menggunakan kombinasi warna favorit Pink, Biru, Hitam, dan Putih.',
    meta: ['Adobe Photoshop', 'Monogram DM', 'Watermark & Branding'],
    image: '/src/assets/images/dina_photoshop_logo_1794975965288.jpg',
    imageAlt: 'Desain logo monogram DM bertuliskan DINA MA’RIFAH di workspace Adobe Photoshop',
    span: 'wide',
  },
  {
    id: 'karya-idcard-canva',
    workNumber: '07',
    toolFilter: 'canva',
    contextLabel: 'Proyek Identitas · Canva & DKV',
    category: 'dkv',
    categoryLabel: 'Hasil Karya · Canva & Desain DKV',
    title: 'ID Card & Personal Branding Canva',
    subtitle: 'Set identitas siswa SMK 4 PPU lengkap dengan lanyard dan kartu branding',
    description:
      'Hasil pengerjaan tugas sekolah mencakup desain ID card beserta lanyard bertema pink-biru serta kartu personal branding yang disusun di Canva.',
    meta: ['Canva', 'ID Card & Lanyard', 'Personal Branding'],
    image: '/src/assets/images/dkv_dina_idcard_1794976922208.jpg',
    imageAlt: 'Hasil karya ID card 10 DKV SMK 4 PPU dan kartu personal branding milik Dina Ma’rifah',
    span: 'standard',
  },
  {
    id: 'karya-ilustrasi-digital',
    workNumber: '08',
    toolFilter: 'ilustrasi',
    contextLabel: 'Karya Mandiri · Menggambar',
    category: 'skill',
    categoryLabel: 'Hasil Karya · Ilustrasi',
    title: 'Ilustrasi Karakter & Sketsa Digital',
    subtitle: 'Eksplorasi warna dan karakter dari waktu senggang di kamar',
    description:
      'Kumpulan sketsa dan ilustrasi digital yang dikerjakan saat waktu luang dengan gaya garis bersih dan palet warna cerah.',
    meta: ['Menggambar', 'Ilustrasi Digital', 'Pen Tablet'],
    image: '/src/assets/images/dina_drawing_art_1794974797710.jpg',
    imageAlt: 'Karya ilustrasi digital di tablet gambar berwarna pink, biru, hitam, dan putih',
    span: 'standard',
  },
  {
    id: 'karya-edit-video',
    workNumber: '09',
    toolFilter: 'ilustrasi',
    contextLabel: 'Karya Audio-Visual · Edit Video',
    category: 'skill',
    categoryLabel: 'Hasil Karya · Edit Video',
    title: 'Suntingan Video & Ritme Musik',
    subtitle: 'Komposisi klip pendek dengan transisi halus dan color grading rapi',
    description:
      'Proyek penyuntingan video singkat yang memadukan potongan visual ritmis, sinkronisasi audio, dan penyesuaian warna.',
    meta: ['Edit Video', 'Color Grading', 'Timeline'],
    image: '/src/assets/images/dina_video_edit_1794974798975.jpg',
    imageAlt: 'Tampilan timeline penyuntingan video di layar monitor kerja',
    span: 'wide',
  },
  {
    id: 'karya-ddk1-sketsa-jaga-barang',
    workNumber: '10',
    toolFilter: 'ddk',
    contextLabel: 'DDK 1 · Sketsa Manual',
    category: 'dkv',
    categoryLabel: 'Hasil Karya · DDK 1',
    title: 'DDK 1: Sketsa Jaga Barang',
    subtitle: 'Sketsa manual "Jaga Barang dengan Baik" — Rawat barang agar tetap awet',
    description:
      'Dua sketsa gambar tangan untuk tugas DDK 1 (Dasar-Dasar Desain Komunikasi Visual) di kelas 10 DKV SMK 4 PPU yang menyampaikan pesan merawat barang agar tetap awet, tidak rusak, dan bisa digunakan lebih lama.',
    meta: ['DDK 1', 'Sketsa Jaga Barang', '10 DKV'],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_14.29.54__1__dcfed854.jpeg',
    imageAlt: 'Sketsa manual DDK 1 bertuliskan Jaga Barang dengan Baik oleh Dina Ma’rifah',
    gallery: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_14.29.54__1__dcfed854.jpeg',
        alt: 'Sketsa 1 DDK 1: Jaga Barang dengan Baik — Rawat barang agar tetep awet dan tidak rusak',
        label: 'Sketsa 1 · Rawat Barang',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_14.29.54_6e98e488.jpeg',
        alt: 'Sketsa 2 DDK 1 (Poster 1): Jaga Barang dengan Baik — Rawat barang agar tetap awet dan bisa digunakan lebih lama',
        label: 'Sketsa 2 · Poster 1',
      },
    ],
    span: 'standard',
  },
  {
    id: 'karya-ddk1-mind-mapping',
    workNumber: '11',
    toolFilter: 'mindmap-ddk1',
    contextLabel: 'Mind Mapping DDK 1 · Konsep Poster',
    category: 'dkv',
    categoryLabel: 'Hasil Karya · Mind Mapping DDK 1',
    title: 'Mind Mapping DDK 1: Membuat Poster',
    subtitle: 'Peta konsep perancangan poster: himbauan, larangan, warna & ilustrasi',
    description:
      'Mind Mapping DDK 1 kelas 10 DKV SMK 4 PPU yang merangkum konsep pembuatan poster mulai dari himbauan, larangan, elemen lucu, kombinasi warna favorit, hingga daftar ilustrasi yang akan ditampilkan.',
    meta: ['Mind Mapping', 'DDK 1', '10 DKV'],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_14.38.59_7bcc59ec.jpeg',
    imageAlt: 'Mind Mapping DDK 1 Membuat Poster karya Dina Ma’rifah',
    span: 'standard',
  },
  {
    id: 'karya-ddk2-poster-menjaga-barang',
    workNumber: '12',
    toolFilter: 'ddk2',
    contextLabel: 'DDK 2 · Poster Menjaga Barang',
    category: 'dkv',
    categoryLabel: 'Hasil Karya · DDK 2',
    title: 'DDK 2: Poster Menjaga Barang',
    subtitle: 'Poster Cara Menjaga Barang Milik Bersama & Yuk Jaga Fasilitas Umum!',
    description:
      'Karya poster digital untuk segmen DDK 2 kelas 10 DKV SMK 4 PPU yang mengajak menjaga fasilitas sekolah dan fasilitas umum melalui infografis "Cara Menjaga Barang Milik Bersama" dan poster "Yuk Jaga Fasilitas Umum!".',
    meta: ['DDK 2', 'Poster Menjaga Barang', '10 DKV'],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_14.30.10_2cb23ba8.jpeg',
    imageAlt: 'Poster DDK 2 Cara Menjaga Barang Milik Bersama karya Dina Ma’rifah',
    gallery: [
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_14.30.10_2cb23ba8.jpeg',
        alt: 'Poster Cara Menjaga Barang Milik Bersama — Contoh sikap peduli fasilitas sekolah',
        label: 'Cara Menjaga Barang Milik Bersama',
      },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_14.36.29_0482d3e2.jpeg',
        alt: 'Poster Yuk Jaga Fasilitas Umum! Jangan Dirusak Sembarangan',
        label: 'Yuk Jaga Fasilitas Umum!',
      },
    ],
    span: 'standard',
  },
  {
    id: 'karya-pot-botol',
    workNumber: '13',
    toolFilter: 'pot-botol',
    contextLabel: 'Cara Pembuatan Karya · IPAS',
    category: 'dkv',
    categoryLabel: 'Hasil Karya · Cara Pembuatan Pot Botol',
    title: 'Cara Pembuatan Karya: Botol Menjadi Pot Botol',
    subtitle: 'Langkah daur ulang botol plastik bekas menjadi pot bunga hias (IPAS)',
    description:
      'Dokumentasi lengkap alat, bahan, dan tahapan pengerjaan karya IPAS mengubah botol plastik bekas menjadi pot bunga hias: pemotongan botol, pengecatan pot dan alas kardus, pelilitan kawat bulu dengan lem tembak, pembuatan kelopak bunga dan daun, hingga pemasangan rangkaian bunga ke pot botol.',
    meta: ['IPAS', 'Pot Botol', 'Daur Ulang Kreatif'],
    image: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_16.20.30_2a27f1aa.jpeg',
    imageAlt: 'Slide IPAS cara pembuatan karya mengubah botol plastik menjadi pot bunga hias karya Dina Ma’rifah',
    span: 'wide',
  },
];

export const SUGGESTED_NICKNAMES = [
  'Dina',
  'Ifah',
  'Si Pendek 145',
  'Anak Kecil',
  'Dina DKV',
  'Kapten Matcha',
];

export const INITIAL_NOTES: NicknameNote[] = [
  {
    id: 'note-1',
    sender: 'Teman Sekelas 10 DKV',
    nickname: 'Ifah',
    message: 'Semangat terus ngerjain tugas DKV-nya, Fah! Jangan lupa istirahat habis nge-Photoshop.',
    createdAt: 'Hari ini',
  },
  {
    id: 'note-2',
    sender: 'Tim Basket Sekolah',
    nickname: 'Si Pendek 145',
    message: 'Walau paling mungil di lapangan, larinya paling lincah dan paling rame bikin ketawa.',
    createdAt: 'Kemarin',
  },
  {
    id: 'note-3',
    sender: 'Sahabat Hangout',
    nickname: 'Anak Kecil',
    message: 'Kapan kita main keluar lagi? Nanti mampir beli sushi sama es matcha bareng ya!',
    createdAt: '2 hari lalu',
  },
];
