import type { PortfolioData } from '../lib/types';

/**
 * Data lokal lengkap. Website langsung jalan dengan data ini selama
 * PUBLIC_SANITY_PROJECT_ID belum diisi. Setelah Sanity terhubung dan
 * konten di panel sudah diisi, data dari Sanity yang dipakai.
 */
export const fallbackData: PortfolioData = {
  settings: {
    name: 'Maximillian Mikhael Prabowo',
    headline: 'Software Engineer',
    roles: [
      'Software Engineer',
      'Web Developer',
      'Game Developer',
      'Mobile Developer',
    ],
    tagline:
      'Saya suka membangun sesuatu dari nol — dari konsep, coding, testing, sampai siap dipakai. Familiar dengan web, mobile, backend, database, dan game.',
    about:
      'Saya belajar dengan pendekatan hands-on: mencoba, gagal, debug, lalu coba lagi sampai jalan. Sekarang saya sedang PKL di PT Afresto Sistem Indonesia mengerjakan website e-commerce Katho, dan di luar itu saya juga membuat game. Saya terbuka untuk kolaborasi — proyek web, game, atau sekadar ngobrol soal coding.',
    location: 'Semarang, Jawa Tengah',
    education: 'SMK — Rekayasa Perangkat Lunak (RPL)',
    statusBadge: 'Terbuka untuk kolaborasi',
    statusDetail: 'PKL di PT Afresto Sistem Indonesia',
    email: 'maximillianmikhael7@gmail.com',
    photoUrl:
      'https://elstarlight.github.io/Portofolio/assets/images/profile.jpg',
    photoAlt: 'Foto profil Maximillian Mikhael Prabowo',
    marqueeSpeed: 48,
    // cvUrl sengaja kosong: tombol Unduh CV tampil setelah CV diupload di panel.
  },

  projects: [
    {
      slug: 'katho-ecommerce',
      title: 'Katho — Website E-Commerce',
      category: 'web',
      featured: true,
      order: 1,
      yearLabel: 'PKL',
      statusLabel: 'Pengembangan selama PKL',
      summary:
        'Website toko online lengkap dengan panel owner/admin, katalog dan varian produk, pembayaran Midtrans, pengiriman dan resi Biteship, login Google, 2FA, dan pengamanan akun.',
      problem:
        'Toko membutuhkan website sendiri sebagai kanal penjualan dan branding di luar marketplace, lengkap dengan pengelolaan katalog, pembayaran, dan pengiriman yang rapi untuk owner maupun admin.',
      role: 'Pengembangan web full-stack selama PKL di PT Afresto Sistem Indonesia: merancang dan membangun fitur toko, panel owner/admin, integrasi pembayaran dan pengiriman, serta keamanan akun.',
      process:
        'Dibangun bertahap per fitur dengan pengujian otomatis di tiap tahap: katalog dan varian produk ala marketplace, checkout dengan Midtrans, ongkir dan resi otomatis Biteship, login Google, verifikasi dua langkah (2FA) untuk staf, sampai audit dan perbaikan keamanan.',
      result:
        'Satu aplikasi e-commerce utuh dari sisi pelanggan sampai panel pengelolaan, dengan alur pembayaran dan pengiriman yang terhubung ke layanan sungguhan dan fondasi keamanan yang serius untuk ukuran toko online.',
      technologies: ['Laravel', 'PHP', 'PostgreSQL', 'Tailwind CSS', 'REST API'],
      accent: '#4ade80',
    },
    {
      slug: 'blightfall-z',
      title: 'Blightfall-Z',
      category: 'game',
      featured: true,
      order: 2,
      yearLabel: 'Game Jam',
      statusLabel: 'Rilis di itch.io',
      summary:
        'Game 2D top-down zombie wave survival co-op multiplayer di Unity, lengkap dengan voice chat dan sistem revive antar pemain.',
      problem:
        'Membuat game survival co-op yang seru dimainkan bareng dalam waktu pengembangan game jam yang terbatas, tanpa mengorbankan rasa bermainnya.',
      role: 'Game Director, Programmer, Technical Artist, dan Audio.',
      process:
        'Merancang loop permainan gelombang zombie, memprogram gameplay dan multiplayer, mengurus tampilan teknis, serta membuat dan memasang audio. Fitur voice chat dan revive ditambahkan supaya kerja sama antar pemain benar-benar terasa.',
      result:
        'Game co-op yang bisa dimainkan dan dirilis publik di itch.io, sekaligus jadi fondasi untuk dikembangkan lebih lanjut dengan art style baru.',
      technologies: ['Unity', 'C#', 'Audio Production'],
      link: 'https://maximillian-mikhael.itch.io/blightfall-z',
      linkLabel: 'Mainkan di itch.io',
      accent: '#a3e635',
    },
    {
      slug: 'keturon',
      title: 'Keturon',
      category: 'game',
      featured: false,
      order: 3,
      yearLabel: 'Proyek Akhir SMK',
      statusLabel: 'Game Director',
      summary:
        'Game horror 3D yang dikembangkan bersama tim sebagai proyek akhir SMK.',
      problem:
        'Mewujudkan game horror 3D yang utuh sebagai proyek akhir sekolah, dengan tim yang harus berbagi peran secara jelas.',
      role: 'Game Director, sekaligus programming, produksi dan implementasi audio, UI/UX design, dan quality assurance.',
      process:
        'Mengarahkan visi game, memprogram mekanik, membuat audio, merancang antarmuka, dan menguji kualitasnya bersama tim sampai siap dipresentasikan.',
      result:
        'Game horror 3D selesai dan terbit di itch.io sebagai bukti kerja tim dari konsep sampai rilis.',
      technologies: ['Unity', 'C#', 'Audio Production', 'UI/UX', 'Quality Assurance'],
      link: 'https://dvonne-thales.itch.io/keturon-malam-jumat-kliwon',
      linkLabel: 'Lihat di itch.io',
      accent: '#f472b6',
    },
    {
      slug: 'platform-belajar-bahasa',
      title: 'Platform Belajar Bahasa Bertema Duolingo',
      category: 'web',
      featured: false,
      order: 4,
      yearLabel: 'Coding Camp DBS Foundation',
      statusLabel: 'Ketua Project + Backend',
      summary:
        'Platform belajar bahasa bertema Duolingo sebagai proyek akhir Coding Camp powered by DBS Foundation.',
      problem:
        'Membangun platform belajar bahasa yang utuh dalam tim, dengan modul-modul yang harus terintegrasi rapi di akhir program.',
      role: 'Ketua project sekaligus backend developer: desain database, pembuatan API, dan koordinasi progres serta integrasi modul tim.',
      process:
        'Membagi pekerjaan tim, merancang struktur data, membangun API dengan Node.js dan Express.js, lalu mengintegrasikan modul semua anggota menjadi satu aplikasi.',
      result:
        'Proyek akhir Coding Camp selesai sebagai tim, dan saya lulus sebagai Full-Stack Web Developer.',
      technologies: ['JavaScript', 'Node.js', 'Express.js', 'SQL', 'GitHub'],
      accent: '#38bdf8',
    },
    {
      slug: 'aplikasi-manajemen-keuangan',
      title: 'KeuanganKu — Aplikasi Manajemen Keuangan Pribadi',
      category: 'mobile',
      featured: false,
      order: 5,
      yearLabel: '2026 · v6.2',
      statusLabel: 'Rilis Android · Offline',
      summary:
        'Aplikasi Android untuk mencatat pemasukan dan pengeluaran, mengelola dompet, anggaran, target tabungan, serta utang/piutang — lengkap dengan statistik dan skor kesehatan keuangan, sepenuhnya offline tanpa akun.',
      problem:
        'Mengelola keuangan pribadi sering terasa ribet, sementara banyak aplikasi meminta akun dan mengirim data keuangan ke server pihak ketiga. KeuanganKu dibuat supaya pencatatan tetap lengkap, tetapi data sepenuhnya tinggal di perangkat pengguna.',
      role: 'Solo: merancang produk, struktur database lokal, antarmuka Material 3, fitur keuangan, keamanan PIN/biometrik, sampai menyiapkan APK rilis v6.2.',
      process:
        'Dibangun dengan Flutter dan SQLite: transaksi berkategori/tag/foto struk, dompet tunai-bank-e-wallet dan transfer antar dompet, anggaran per kategori dengan saran 50/30/20, target tabungan, transaksi berulang, utang/piutang bercicilan, kalender, statistik, prediksi saldo, tracker aset, kalkulator patungan/zakat/cicilan, tantangan nabung, ekspor PDF/CSV, serta backup JSON.',
      result:
        'Aplikasi Android v6.2 yang berfungsi penuh tanpa internet dan tanpa login. Beranda menampilkan saldo semua dompet, arus bulan berjalan, skor kesehatan keuangan 0–100, insight otomatis, template transaksi 1-tap, dan pengingat; keamanan dijaga PIN, biometrik, dan opsi sembunyikan saldo.',
      technologies: ['Flutter', 'Dart', 'SQLite', 'Material 3', 'Android'],
      downloadLabel: 'Unduh APK v6.2 (26 MB)',
      downloadSizeLabel: 'APK universal · 26 MB',
      downloadNote:
        'Android · berfungsi penuh offline, tanpa akun; data tersimpan lokal di perangkat. APK dibagikan di luar Play Store, jadi Android akan menampilkan peringatan aplikasi tidak dikenal saat instalasi — izinkan instalasi dari aplikasi yang membuka file, lalu lanjutkan.',
      coverUrl: '/images/projects/keuanganku/hero.webp',
      coverLargeUrl: '/images/projects/keuanganku/hero.webp',
      coverThumbUrl: '/images/projects/keuanganku/hero-thumb.webp',
      coverNavUrl: '/images/projects/keuanganku/hero-thumb.webp',
      coverAlt: 'Mockup KeuanganKu menampilkan beranda, statistik, dan mode gelap',
      gallery: [
        {
          url: '/images/projects/keuanganku/hero.webp',
          thumbUrl: '/images/projects/keuanganku/hero-thumb.webp',
          alt: 'Banner KeuanganKu dengan tiga layar aplikasi',
          caption: 'Beranda, statistik, dan mode gelap',
        },
        {
          url: '/images/projects/keuanganku/mockup.webp',
          thumbUrl: '/images/projects/keuanganku/mockup.webp',
          alt: 'Mockup beranda KeuanganKu dengan saldo dan dompet',
          caption: 'Beranda: saldo, template 1-tap, dan dompet',
        },
        {
          url: '/images/projects/keuanganku/terang-gelap.webp',
          thumbUrl: '/images/projects/keuanganku/terang-gelap.webp',
          alt: 'Perbandingan mode terang dan gelap KeuanganKu',
          caption: 'Mode terang dan gelap',
        },
        {
          url: '/images/projects/keuanganku/og.webp',
          thumbUrl: '/images/projects/keuanganku/og.webp',
          alt: 'Poster KeuanganKu — Aplikasi Manajemen Keuangan Pribadi',
          caption: 'Kelola dompet, pengeluaran, anggaran, dan tabungan',
        },
      ],
      accent: '#0f766e',
    },
    {
      slug: 'film-listing-application',
      title: 'Film Listing Application',
      category: 'mobile',
      featured: false,
      order: 6,
      yearLabel: 'Tim 3 Orang',
      statusLabel: 'Kolaborasi tim',
      summary:
        'Aplikasi mobile daftar film yang mengambil data dari REST API pihak ketiga, dikerjakan bersama dua rekan tim.',
      problem:
        'Menampilkan data film dari API eksternal ke aplikasi mobile yang enak dipakai, sambil belajar kerja tim dengan GitHub.',
      role: 'Anggota tim: berbagi tugas perencanaan, pengembangan, pengujian API dengan Postman, dan integrasi kode lewat GitHub.',
      process:
        'Menguji endpoint API di Postman, membangun tampilan daftar film di Flutter, dan menggabungkan kode tim secara bertahap.',
      result:
        'Aplikasi daftar film berbasis API yang selesai sebagai hasil kolaborasi tiga orang.',
      technologies: ['Flutter', 'Dart', 'Postman', 'GitHub'],
      accent: '#fb7185',
    },
    {
      slug: 'admin-panel-website',
      title: 'Admin Panel Website',
      category: 'web',
      featured: false,
      order: 7,
      yearLabel: 'Solo',
      statusLabel: 'Proyek pembelajaran Laravel',
      summary:
        'Dashboard admin untuk pengelolaan data CRUD dengan layout responsif, dibangun saat mempelajari Laravel.',
      problem:
        'Memahami pola kerja Laravel secara menyeluruh: routing, database, autentikasi dasar, dan tampilan dashboard yang rapi.',
      role: 'Solo: membangun seluruh dashboard dari struktur database sampai antarmuka.',
      process:
        'Fokus pada kode yang bersih dan mudah dibaca, struktur database yang jelas, dan layout responsif dengan Tailwind CSS.',
      result:
        'Fondasi Laravel yang kuat — bekal yang kemudian kepakai langsung saat mengerjakan Katho.',
      technologies: ['Laravel', 'Tailwind CSS', 'MySQL'],
      accent: '#818cf8',
    },
    {
      slug: 'solusi-ai-sdgs',
      title: 'Solusi AI untuk Tantangan UN SDGs',
      category: 'ai',
      featured: false,
      order: 8,
      yearLabel: 'Codeavour 5.0',
      statusLabel: 'Finalis Codeavour 5.0',
      summary:
        'Solusi berbasis AI dan robotik untuk tantangan Tujuan Pembangunan Berkelanjutan (SDGs) PBB, dikerjakan bersama tim di kompetisi internasional Codeavour 5.0.',
      problem:
        'Merancang solusi teknologi yang menjawab masalah nyata dari target SDGs, dalam format kompetisi coding dan AI internasional.',
      role: 'Anggota tim: ikut merancang solusi dan memecahkan masalah teknis selama kompetisi.',
      process:
        'Brainstorming masalah SDGs yang bisa dijawab dengan AI/robotik, membangun prototipe, dan mempresentasikannya di hadapan juri.',
      result:
        'Menjadi finalis Codeavour 5.0 — pengalaman kompetisi internasional pertama yang membuka jalan ke proyek-proyek berikutnya.',
      technologies: ['Artificial Intelligence', 'Robotics', 'Problem Solving'],
      accent: '#2dd4bf',
    },
  ],

  skillGroups: [
    {
      title: 'Web Development',
      description:
        'Membangun aplikasi web dari antarmuka sampai server: struktur HTML, styling, interaktivitas JavaScript, dan backend Laravel.',
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'PHP', 'Laravel', 'Tailwind CSS'],
      order: 1,
    },
    {
      title: 'Backend & Database',
      description:
        'Merancang struktur database dan aliran data, serta menghubungkan aplikasi ke REST API pihak ketiga.',
      skills: ['Node.js', 'Express.js', 'PostgreSQL', 'MySQL', 'REST API', 'Database Design'],
      order: 2,
    },
    {
      title: 'Mobile Development',
      description:
        'Membangun aplikasi Android dari nol, dari database lokal sampai antarmuka sehari-hari.',
      skills: ['Flutter', 'Dart', 'Java', 'Android Studio', 'SQLite'],
      order: 3,
    },
    {
      title: 'Game Development',
      description:
        'Membuat mekanik gameplay 2D dan 3D, mengarahkan visi game, dan mengurus audio.',
      skills: ['Unity', 'C#', 'GDScript'],
      order: 4,
    },
    {
      title: 'Tools & Cara Kerja',
      description:
        'Version control untuk kolaborasi, desain antarmuka, dan belajar dengan praktik langsung: coba, gagal, debug, ulangi.',
      skills: ['Git', 'GitHub', 'Figma'],
      order: 5,
    },
  ],

  certificates: [
    {
      title: 'Sertifikat Fullstack Web Developer',
      issuer: 'Dicoding x DBS Foundation — Coding Camp 2026',
      yearLabel: '2026',
      description:
        'Lulus penuh jalur Full-Stack Web Developer, termasuk capstone platform belajar bahasa sebagai ketua project.',
      order: 1,
    },
    {
      title: 'Sertifikat Game Jam Grafika Gametastic 2026',
      issuer: 'SMK Negeri 11 Semarang × BPPMPV KPTK × Gamecomm Indonesia',
      yearLabel: '2026',
      description:
        'Peserta Game Jam Competition Grafika Gametastic 2026 di Semarang, 13–15 September 2026.',
      order: 2,
      titleEn: 'Grafika Gametastic 2026 Game Jam Certificate',
      issuerEn: 'SMK Negeri 11 Semarang × BPPMPV KPTK × Gamecomm Indonesia',
      descriptionEn:
        'Participant in the Grafika Gametastic 2026 Game Jam Competition in Semarang, September 13–15, 2026.',
    },
    {
      title: 'Sertifikat Kelas Dicoding',
      issuer: 'Dicoding Indonesia',
      yearLabel: '2026',
      description:
        'Sembilan sertifikat kelulusan kelas Dicoding, dari dasar pemrograman web, JavaScript, front-end, back-end, React, sampai cloud dan Gen AI di AWS.',
      order: 3,
      titleEn: 'Dicoding Course Certificates',
      issuerEn: 'Dicoding Indonesia',
      descriptionEn:
        'Nine Dicoding course completion certificates, from web programming fundamentals, JavaScript, front-end, and back-end to React, cloud, and Gen AI on AWS.',
    },
    {
      title: 'Sertifikat ITCC 2023',
      issuer: 'Himpunan Mahasiswa Teknologi Informasi — Universitas Udayana',
      yearLabel: '2023',
      description:
        'Peserta Kids Game Programming Competition (Intermediate) di Information Technology Creative Competition 2023.',
      order: 2,
    },
    {
      title: 'Sertifikat Codeavour 5.0',
      issuer: 'Stempeddia & Kodekiddo',
      yearLabel: 'Codeavour 5.0',
      description:
        'Finalis kompetisi coding dan AI internasional Codeavour 5.0 bersama tim, dengan solusi untuk tantangan UN SDGs.',
      order: 3,
    },
    {
      title: 'Juara 2 Gecofest Coding Adventure',
      issuer: 'Unika Soegijapranata',
      yearLabel: '2023',
      description:
        'Juara 2 kompetisi Gecofest “Coding Adventure” di Universitas Katolik Soegijapranata.',
      order: 4,
    },
  ],

  timeline: [
    {
      period: '2023',
      title: 'Mulai ikut kompetisi',
      description:
        'Juara 2 Gecofest Coding Adventure dan ikut ITCC 2023 di bidang game programming — awal berani tampil dengan karya sendiri.',
      order: 1,
    },
    {
      period: 'Codeavour 5.0',
      title: 'Finalis kompetisi internasional',
      description:
        'Bersama tim membuat solusi AI untuk tantangan UN SDGs dan menjadi finalis Codeavour 5.0.',
      order: 2,
    },
    {
      period: 'Proyek Akhir SMK',
      title: 'Keturon — Game Director',
      description:
        'Mengarahkan tim membuat game horror 3D Keturon sebagai proyek akhir SMK, sekaligus memegang programming, audio, UI/UX, dan QA.',
      order: 3,
    },
    {
      period: '2026',
      title: 'Coding Camp DBS Foundation',
      description:
        'Lulus jalur Full-Stack Web Developer di Dicoding x DBS Foundation; capstone-nya memimpin tim membuat platform belajar bahasa.',
      order: 4,
    },
    {
      period: 'Sekarang',
      title: 'PKL di PT Afresto Sistem Indonesia',
      description:
        'Membangun website e-commerce Katho: panel owner/admin, pembayaran Midtrans, pengiriman Biteship, dan keamanan akun.',
      order: 5,
    },
    {
      period: 'Sekarang',
      title: 'Blightfall-Z & terbuka kolaborasi',
      description:
        'Merilis game co-op Blightfall-Z di itch.io dan membuka diri untuk kolaborasi proyek web maupun game berikutnya.',
      order: 6,
    },
  ],

  socials: [
    { label: 'GitHub', url: 'https://github.com/Elstarlight', order: 1 },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/maximillian-mikhael-4bb92b312/',
      order: 2,
    },
    {
      label: 'Instagram',
      url: 'https://www.instagram.com/maximillianmikhael510',
      order: 3,
    },
    { label: 'itch.io', url: 'https://maximillian-mikhael.itch.io/', order: 4 },
    { label: 'WhatsApp', url: 'https://wa.me/6288227727595', order: 5 },
  ],
};

/**
 * Versi Inggris data lokal. Dipakai halaman /en/ selama field Inggris
 * di panel masih kosong; begitu field *En di panel diisi, itu yang menang.
 */
const englishFallback = {
  "certificates": {
    "Sertifikat Fullstack Web Developer": {
      "descriptionEn": "Fully graduated from the Full-Stack Web Developer track, including the language learning platform capstone as project lead.",
      "issuerEn": "Dicoding x DBS Foundation — Coding Camp 2026",
      "titleEn": "Fullstack Web Developer Certificate"
    },
    "Sertifikat ITCC 2023": {
      "descriptionEn": "Participant in the Kids Game Programming Competition (Intermediate) at the Information Technology Creative Competition 2023.",
      "issuerEn": "Information Technology Student Association — Udayana University",
      "titleEn": "ITCC 2023 Certificate"
    },
    "Sertifikat Codeavour 5.0": {
      "descriptionEn": "Finalist in the international Codeavour 5.0 coding and AI competition with my team, with a solution for the UN SDGs challenge.",
      "issuerEn": "Stempeddia & Kodekiddo",
      "titleEn": "Codeavour 5.0 Certificate"
    },
    "Juara 2 Gecofest Coding Adventure": {
      "descriptionEn": "2nd place in the Gecofest “Coding Adventure” competition at Soegijapranata Catholic University.",
      "issuerEn": "Soegijapranata Catholic University",
      "titleEn": "2nd Place — Gecofest Coding Adventure"
    }
  },
  "projects": {
    "admin-panel-website": {
      "problemEn": "Understanding how Laravel works end to end: routing, databases, basic authentication, and a tidy dashboard interface.",
      "processEn": "Focused on clean, readable code, a clear database structure, and a responsive layout with Tailwind CSS.",
      "resultEn": "A strong Laravel foundation — directly useful later when building Katho.",
      "roleEn": "Solo: built the whole dashboard from database structure to interface.",
      "statusLabelEn": "Laravel learning project",
      "summaryEn": "An admin dashboard for CRUD data management with a responsive layout, built while learning Laravel.",
      "titleEn": "Admin Panel Website",
      "yearLabelEn": "Solo"
    },
    "aplikasi-manajemen-keuangan": {
      "downloadLabelEn": "Download APK v6.2 (26 MB)",
      "downloadNoteEn": "Android · works fully offline with no account; data stays locally on the device. The APK is distributed outside the Play Store, so Android will show an unknown-app warning during installation — allow installs from the app opening the file, then continue.",
      "problemEn": "Managing personal finances often feels tedious, while many apps require an account and send financial data to third-party servers. KeuanganKu keeps the tracking complete while all data stays on the user's device.",
      "processEn": "Built with Flutter and SQLite: transactions with categories, tags, and receipt photos; cash, bank, and e-wallet wallets with transfers; per-category budgets with 50/30/20 guidance; savings goals; recurring transactions; debts and receivables with installments; a transaction calendar; statistics; balance forecasts; an asset tracker; bill-splitting, zakat, and installment calculators; a savings challenge; PDF/CSV export; and JSON backup.",
      "resultEn": "An Android v6.2 app that works fully offline with no login. The home screen shows total wallet balance, monthly cash flow, a 0–100 financial health score, automatic insights, one-tap transaction templates, and reminders; security uses a PIN, biometrics, and a hide-balance option.",
      "roleEn": "Solo: designed the product, local database structure, Material 3 interface, finance features, and PIN/biometric security, through to preparing the v6.2 release APK.",
      "statusLabelEn": "Android release · Offline",
      "summaryEn": "An Android app for tracking income and expenses and managing wallets, budgets, savings goals, and debts/receivables — complete with statistics and a financial health score, fully offline with no account.",
      "titleEn": "KeuanganKu — Personal Finance Management App",
      "yearLabelEn": "2026 · v6.2"
    },
    "blightfall-z": {
      "linkLabelEn": "Play on itch.io",
      "problemEn": "Making a co-op survival game that is fun to play together within a limited game-jam development window, without sacrificing how it feels to play.",
      "processEn": "Designed the zombie wave gameplay loop, programmed gameplay and multiplayer, handled technical art, and created and implemented the audio. Voice chat and revive features were added so teamwork truly matters.",
      "resultEn": "A playable co-op game released publicly on itch.io, and a foundation to develop further with a new art style.",
      "roleEn": "Game Director, Programmer, Technical Artist, and Audio.",
      "statusLabelEn": "Released on itch.io",
      "summaryEn": "A 2D top-down co-op multiplayer zombie wave survival game in Unity, complete with voice chat and a player revive system.",
      "titleEn": "Blightfall-Z",
      "yearLabelEn": "Game Jam"
    },
    "film-listing-application": {
      "problemEn": "Displaying film data from an external API in a pleasant mobile app, while learning teamwork with GitHub.",
      "processEn": "Tested API endpoints in Postman, built the film list interface in Flutter, and merged the team's code step by step.",
      "resultEn": "An API-based film listing app completed as a three-person collaboration.",
      "roleEn": "Team member: shared planning, development, API testing with Postman, and code integration through GitHub.",
      "statusLabelEn": "Team collaboration",
      "summaryEn": "A mobile film listing app that pulls data from a third-party REST API, built with two teammates.",
      "titleEn": "Film Listing Application",
      "yearLabelEn": "Team of 3"
    },
    "katho-ecommerce": {
      "problemEn": "The store needed its own website as a sales and branding channel beyond marketplaces, with tidy catalog, payment, and shipping management for both owner and admins.",
      "processEn": "Built feature by feature with automated tests at every stage: marketplace-style catalog and product variants, Midtrans checkout, automatic Biteship shipping rates and tracking numbers, Google sign-in, two-factor authentication (2FA) for staff, and a security audit with fixes.",
      "resultEn": "One complete e-commerce application from the customer side to the management panel, with payment and shipping flows connected to real services and a serious security foundation for an online store.",
      "roleEn": "Full-stack web development during my internship at PT Afresto Sistem Indonesia: designing and building store features, owner/admin panels, payment and shipping integrations, and account security.",
      "statusLabelEn": "Built during my internship",
      "summaryEn": "A complete online store website with owner/admin panels, product catalog and variants, Midtrans payments, Biteship shipping and tracking, Google sign-in, 2FA, and account security.",
      "titleEn": "Katho — E-Commerce Website",
      "yearLabelEn": "Internship"
    },
    "keturon": {
      "linkLabelEn": "View on itch.io",
      "problemEn": "Delivering a complete 3D horror game as a final school project, with a team that needed clearly shared roles.",
      "processEn": "Directed the game's vision, programmed mechanics, created audio, designed the interface, and tested quality with the team until it was ready to present.",
      "resultEn": "A finished 3D horror game published on itch.io — proof of teamwork from concept to release.",
      "roleEn": "Game Director, plus programming, audio production and implementation, UI/UX design, and quality assurance.",
      "statusLabelEn": "Game Director",
      "summaryEn": "A 3D horror game developed with a team as our final vocational school project.",
      "titleEn": "Keturon",
      "yearLabelEn": "Final School Project"
    },
    "platform-belajar-bahasa": {
      "problemEn": "Building a complete language learning platform as a team, with modules that had to integrate neatly by the end of the program.",
      "processEn": "Divided the team's work, designed the data structure, built APIs with Node.js and Express.js, then integrated every member's module into one application.",
      "resultEn": "The Coding Camp final project was completed as a team, and I graduated as a Full-Stack Web Developer.",
      "roleEn": "Project lead and backend developer: database design, API development, and coordinating team progress and module integration.",
      "statusLabelEn": "Project Lead + Backend",
      "summaryEn": "A Duolingo-themed language learning platform built as the final project of Coding Camp powered by DBS Foundation.",
      "titleEn": "Duolingo-Themed Language Learning Platform",
      "yearLabelEn": "Coding Camp DBS Foundation"
    },
    "solusi-ai-sdgs": {
      "problemEn": "Designing a technology solution that answers a real problem from the SDGs targets, in an international coding and AI competition format.",
      "processEn": "Brainstormed SDGs problems that AI/robotics could answer, built a prototype, and presented it to the judges.",
      "resultEn": "Became a Codeavour 5.0 finalist — a first international competition experience that opened the door to later projects.",
      "roleEn": "Team member: helped design the solution and solve technical problems during the competition.",
      "statusLabelEn": "Codeavour 5.0 Finalist",
      "summaryEn": "An AI and robotics solution for the United Nations Sustainable Development Goals (SDGs) challenge, built with a team at the international Codeavour 5.0 competition.",
      "titleEn": "AI Solution for the UN SDGs Challenge",
      "yearLabelEn": "Codeavour 5.0"
    }
  },
  "settings": {
    "aboutEn": "I learn hands-on: try, fail, debug, then try again until it works. I am currently doing an internship (PKL) at PT Afresto Sistem Indonesia, building the Katho e-commerce website, and I also make games on the side. I am open to collaboration — web projects, games, or just a chat about coding.",
    "educationEn": "Vocational High School — Software Engineering (RPL)",
    "headlineEn": "Software Engineer",
    "locationEn": "Semarang, Central Java, Indonesia",
    "rolesEn": [
      "Software Engineer",
      "Web Developer",
      "Game Developer",
      "Mobile Developer"
    ],
    "statusBadgeEn": "Open to collaboration",
    "statusDetailEn": "Intern (PKL) at PT Afresto Sistem Indonesia",
    "taglineEn": "I love building things from scratch — from concept and coding to testing and shipping. I work across web, mobile, backend, databases, and games."
  },
  "skillGroups": {
    "Web Development": {
      "descriptionEn": "Building web applications from interface to server: HTML structure, styling, JavaScript interactivity, and Laravel backends.",
      "titleEn": "Web Development"
    },
    "Backend & Database": {
      "descriptionEn": "Designing database structures and data flows, and connecting applications to third-party REST APIs.",
      "titleEn": "Backend & Database"
    },
    "Mobile Development": {
      "descriptionEn": "Building Android apps from scratch, from local databases to everyday interfaces.",
      "titleEn": "Mobile Development"
    },
    "Game Development": {
      "descriptionEn": "Creating 2D and 3D gameplay mechanics, directing a game's vision, and handling audio.",
      "titleEn": "Game Development"
    },
    "Tools & Cara Kerja": {
      "descriptionEn": "Version control for collaboration, interface design, and learning by doing: try, fail, debug, repeat.",
      "titleEn": "Tools & Workflow"
    }
  },
  "timeline": {
    "Mulai ikut kompetisi": {
      "descriptionEn": "2nd place at Gecofest Coding Adventure and joined ITCC 2023 in game programming — my first steps presenting my own work.",
      "periodEn": "2023",
      "titleEn": "Started competing"
    },
    "Finalis kompetisi internasional": {
      "descriptionEn": "Built an AI solution for the UN SDGs challenge with my team and became a Codeavour 5.0 finalist.",
      "periodEn": "Codeavour 5.0",
      "titleEn": "International competition finalist"
    },
    "Keturon — Game Director": {
      "descriptionEn": "Directed the team building the 3D horror game Keturon as our final school project, while handling programming, audio, UI/UX, and QA.",
      "periodEn": "Final School Project",
      "titleEn": "Keturon — Game Director"
    },
    "Coding Camp DBS Foundation": {
      "descriptionEn": "Graduated from the Full-Stack Web Developer track at Dicoding x DBS Foundation; the capstone was leading a team to build a language learning platform.",
      "periodEn": "2026",
      "titleEn": "Coding Camp DBS Foundation"
    },
    "PKL di PT Afresto Sistem Indonesia": {
      "descriptionEn": "Building the Katho e-commerce website: owner/admin panels, Midtrans payments, Biteship shipping, and account security.",
      "periodEn": "Now",
      "titleEn": "Internship at PT Afresto Sistem Indonesia"
    },
    "Blightfall-Z & terbuka kolaborasi": {
      "descriptionEn": "Released the co-op game Blightfall-Z on itch.io and opened up to collaborating on the next web or game project.",
      "periodEn": "Now",
      "titleEn": "Blightfall-Z & open to collaboration"
    }
  }
} as const;

Object.assign(fallbackData.settings, englishFallback.settings);
for (const project of fallbackData.projects) {
  Object.assign(project, englishFallback.projects[project.slug as keyof typeof englishFallback.projects] ?? {});
}
for (const group of fallbackData.skillGroups) {
  Object.assign(group, englishFallback.skillGroups[group.title as keyof typeof englishFallback.skillGroups] ?? {});
}
for (const cert of fallbackData.certificates) {
  Object.assign(cert, englishFallback.certificates[cert.title as keyof typeof englishFallback.certificates] ?? {});
}
for (const item of fallbackData.timeline) {
  Object.assign(item, englishFallback.timeline[item.title as keyof typeof englishFallback.timeline] ?? {});
}
