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
      title: 'Aplikasi Manajemen Keuangan Pribadi',
      category: 'mobile',
      featured: false,
      order: 5,
      yearLabel: 'Solo',
      statusLabel: 'Proyek pribadi',
      summary:
        'Aplikasi pencatat pemasukan dan pengeluaran untuk mengelola anggaran pribadi, dari pencatatan transaksi sampai ringkasan keuangan.',
      problem:
        'Mencatat keuangan pribadi secara manual itu ribet dan gampang lupa; dibutuhkan aplikasi sederhana yang datanya tersimpan aman di perangkat.',
      role: 'Solo: merancang struktur database dan antarmuka sendiri, dari awal sampai jadi.',
      process:
        'Mendesain skema SQLite untuk transaksi dan kategori, lalu membangun antarmuka Flutter untuk pencatatan dan ringkasannya.',
      result:
        'Aplikasi mobile utuh yang berjalan offline dengan database lokal.',
      technologies: ['Flutter', 'Dart', 'SQLite'],
      accent: '#fbbf24',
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
