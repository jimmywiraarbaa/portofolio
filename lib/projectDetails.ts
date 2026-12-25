export interface LocalizedText {
  id: string;
  en: string;
}

export interface ProjectDetailContent {
  role: LocalizedText;
  status: LocalizedText;
  overview: LocalizedText;
  highlights: {
    id: string[];
    en: string[];
  };
}

export const PROJECT_DETAILS: Record<string, ProjectDetailContent> = {
  'padang-dcc': {
    role: {
      id: 'Full-Stack Developer',
      en: 'Full-Stack Developer',
    },
    status: {
      id: 'Live — Sistem Pemerintah Kota Padang',
      en: 'Live — Padang City Government System',
    },
    overview: {
      id: 'Dashboard terpusat untuk membantu Pemerintah Kota Padang mengendalikan pelaksanaan pembangunan daerah secara akurat. Sistem menyatukan data kegiatan, kontrak, progres fisik, dan keuangan dari berbagai perangkat daerah ke dalam satu database terintegrasi lengkap dengan audit trail.',
      en: 'A centralized dashboard helping the Padang City Government monitor and control regional development accurately. It unifies activities, contracts, physical progress, and financial realization across agencies inside a single integrated database with full audit trails.',
    },
    highlights: {
      id: [
        'Monitoring Realisasi Fisik & Keuangan (RFK) per kegiatan dan perangkat daerah.',
        'Sistem peringatan dini (red flag) dengan parameter deviasi yang dapat dikonfigurasi.',
        'Pemetaan lokasi paket pekerjaan, sisa waktu kontrak, dan pelacakan tindak lanjut rapat.',
        'Arsitektur backend modular Go (Gin & GORM) dengan PostgreSQL dan frontend React + TypeScript.',
      ],
      en: [
        'Physical & Financial Realization (RFK) monitoring per activity and agency.',
        'Early-warning red flag alerts with configurable deviation thresholds.',
        'Work package mapping, contract timeline tracking, and meeting follow-up management.',
        'Modular Go (Gin & GORM) backend with PostgreSQL paired with a React + TypeScript dashboard.',
      ],
    },
  },
  'r5m-panel': {
    role: {
      id: 'Full-Stack Developer',
      en: 'Full-Stack Developer',
    },
    status: {
      id: 'Production — Digunakan Harian',
      en: 'Production — Daily Operational Use',
    },
    overview: {
      id: 'Aplikasi web operasional untuk mengelola bisnis armada dan logistik PT Erlimaem dari hulu ke hilir. Menggantikan pencatatan manual agar tim operasional, gudang, dan keuangan bekerja dengan data yang sinkron secara real-time.',
      en: 'An operational web application managing PT Erlimaem’s fleet and logistics end-to-end. It replaces manual spreadsheets so operations, warehouse, and finance teams work from a single real-time source of truth.',
    },
    highlights: {
      id: [
        'Manajemen delivery order, kontrak pelanggan, serta penugasan armada dan pengemudi.',
        'Pencatatan stok gudang, jadwal perawatan kendaraan (maintenance), dan riwayat operasional.',
        'Otomasi rekapitulasi dan laporan keuangan harian hingga bulanan.',
        'Dibangun dengan Laravel, Inertia.js, React, TypeScript, dan MySQL.',
      ],
      en: [
        'Delivery order, customer contract, fleet, and driver assignment management.',
        'Warehouse inventory tracking, vehicle maintenance schedules, and operational history.',
        'Automated daily-to-monthly financial summaries and reporting.',
        'Built with Laravel, Inertia.js, React, TypeScript, and MySQL.',
      ],
    },
  },
  'lbs-panel': {
    role: {
      id: 'Full-Stack Developer',
      en: 'Full-Stack Developer',
    },
    status: {
      id: 'Production — Online',
      en: 'Production — Online',
    },
    overview: {
      id: 'Sistem manajemen logistik dan administrasi pengiriman untuk Lestari Buana Sakti. Dirancang agar proses penerimaan kontrak, pengelolaan gudang, data karyawan, hingga penerbitan dokumen penagihan berjalan cepat dan rapi.',
      en: 'A logistics and delivery administration system for Lestari Buana Sakti. Designed to streamline inbound contracts, warehouse operations, employee records, and billing document generation.',
    },
    highlights: {
      id: [
        'Pengelolaan kontrak masuk dan alur delivery order yang terstruktur.',
        'Manajemen stok gudang dan data karyawan dalam satu panel terpadu.',
        'Penerbitan kwitansi dan invoice PDF otomatis siap cetak/kirim.',
        'Arsitektur full-stack Laravel, Inertia.js, React, TypeScript, dan MySQL.',
      ],
      en: [
        'Structured inbound contract and delivery order workflow management.',
        'Integrated warehouse stock and employee administration panel.',
        'Automated PDF receipt and invoice generation ready for print or sharing.',
        'Full-stack architecture with Laravel, Inertia.js, React, TypeScript, and MySQL.',
      ],
    },
  },
  'tp-pkk-padang': {
    role: {
      id: 'Full-Stack Developer',
      en: 'Full-Stack Developer',
    },
    status: {
      id: 'Live — Website Publik',
      en: 'Live — Public Website',
    },
    overview: {
      id: 'Portal informasi resmi TP-PKK Kota Padang yang dirancang bersih, ringan, dan mudah dikelola. Memudahkan publik mengakses berita, agenda, dan dokumentasi kegiatan organisasi dengan tampilan responsif di berbagai perangkat.',
      en: 'The official information portal of TP-PKK Kota Padang, built to be clean, lightweight, and easy to manage. It enables citizens to explore news, schedules, and activity documentation across all devices.',
    },
    highlights: {
      id: [
        'Publikasi berita, galeri kegiatan, dan informasi program kerja TP-PKK.',
        'Panel admin sederhana bagi pengelola konten untuk update informasi harian.',
        'Tampilan editorial bersih dan responsif di desktop maupun perangkat mobile.',
        'Dibangun dengan Laravel, React, dan MySQL.',
      ],
      en: [
        'Publishing of news, activity galleries, and TP-PKK program information.',
        'Simple admin panel enabling editors to update daily content efficiently.',
        'Clean, responsive editorial layout optimized for desktop and mobile.',
        'Built with Laravel, React, and MySQL.',
      ],
    },
  },
  'tracking-app-satpol-pp': {
    role: {
      id: 'Full-Stack & Mobile Developer',
      en: 'Full-Stack & Mobile Developer',
    },
    status: {
      id: 'Internal Pemerintah Kota Padang',
      en: 'Padang City Government Internal System',
    },
    overview: {
      id: 'Ekosistem web dan aplikasi mobile internal untuk mendukung pengawasan aktivitas petugas lapangan Satpol PP Kota Padang. Memungkinkan pelaporan tugas dan pemantauan pergerakan petugas secara terkoordinasi dari pusat komando.',
      en: 'An internal web and mobile ecosystem supporting field officer supervision for Satpol PP Kota Padang. It enables coordinated task reporting and field activity monitoring from a central dashboard.',
    },
    highlights: {
      id: [
        'Aplikasi mobile Flutter untuk pelaporan aktivitas petugas langsung dari lapangan.',
        'Dashboard web Next.js untuk pemantauan dan rekapitulasi laporan secara terpusat.',
        'Backend API Golang yang cepat dan andal dengan penyimpanan PostgreSQL.',
        'Alur data terstruktur guna mendukung evaluasi operasional harian.',
      ],
      en: [
        'Flutter mobile app for real-time field activity reporting by officers.',
        'Next.js web dashboard for centralized monitoring and report summaries.',
        'Fast, reliable Golang backend API backed by PostgreSQL.',
        'Structured data pipeline supporting daily operational evaluations.',
      ],
    },
  },
  'simpeg-padang': {
    role: {
      id: 'Backend / Full-Stack Developer',
      en: 'Backend / Full-Stack Developer',
    },
    status: {
      id: 'Internal Pemerintah Kota Padang',
      en: 'Padang City Government Internal System',
    },
    overview: {
      id: 'Sistem Informasi Manajemen Pegawai (SIMPEG) Pemerintah Kota Padang untuk mengelola siklus administrasi ASN secara digital. Terintegrasi langsung dengan layanan nasional agar proses verifikasi dan persetujuan dokumen kepegawaian lebih efisien.',
      en: 'Civil Servant Management System (SIMPEG) for the Padang City Government digitizing the full employee administration lifecycle. Directly integrated with national services to speed up document verification and approvals.',
    },
    highlights: {
      id: [
        'Integrasi data kepegawaian dengan SIASN BKN.',
        'Dukungan tanda tangan elektronik resmi melalui e-Sign BSrE.',
        'Service engine workflow untuk memproses pengajuan dan persetujuan berjenjang.',
        'Autentikasi terpusat menggunakan Keycloak dengan stack Laravel, Livewire, dan MySQL.',
      ],
      en: [
        'Personnel data integration with SIASN BKN.',
        'Official digital signature support powered by e-Sign BSrE.',
        'Workflow service engine handling multi-level submissions and approvals.',
        'Centralized Keycloak SSO built on Laravel, Livewire, and MySQL.',
      ],
    },
  },
  'padang-mobile': {
    role: {
      id: 'Full-Stack & Mobile Developer',
      en: 'Full-Stack & Mobile Developer',
    },
    status: {
      id: 'Publik — Play Store & App Store',
      en: 'Public — Play Store & App Store',
    },
    overview: {
      id: 'Superapp resmi Pemerintah Kota Padang yang menyatukan berbagai layanan publik, informasi kota, dan integrasi sistem pemerintahan dalam satu aplikasi mobile yang mudah diakses oleh masyarakat.',
      en: 'The official superapp of the Padang City Government consolidating public services, city news, and government system integrations into one accessible mobile experience for residents.',
    },
    highlights: {
      id: [
        'Tersedia untuk masyarakat luas di Google Play Store dan Apple App Store.',
        'Menyatukan akses berita resmi, pengumuman, dan layanan publik Kota Padang.',
        'Terintegrasi dengan berbagai layanan dan modul backend internal pemerintah.',
        'Dikembangkan dengan Flutter, Golang, Laravel, dan MySQL.',
      ],
      en: [
        'Published publicly on both Google Play Store and Apple App Store.',
        'Unifies official news, announcements, and public services for Padang residents.',
        'Integrates with multiple internal government backend modules.',
        'Engineered with Flutter, Golang, Laravel, and MySQL.',
      ],
    },
  },
  'smart-surau': {
    role: {
      id: 'Backend / AI & Mobile Developer',
      en: 'Backend / AI & Mobile Developer',
    },
    status: {
      id: 'Add-on Ekosistem Padang Mobile',
      en: 'Padang Mobile Ecosystem Add-on',
    },
    overview: {
      id: 'Modul IoT dan AI untuk mendukung program Smart Surau Kota Padang melalui presensi wajah otomatis di surau/masjid serta fitur presensi sholat siswa yang terhubung sebagai add-on di Padang Mobile.',
      en: 'An IoT and AI module supporting Padang City’s Smart Surau program via automated face-recognition attendance at mosques and a student prayer attendance add-on inside Padang Mobile.',
    },
    highlights: {
      id: [
        'Presensi wajah real-time menggunakan InsightFace untuk akurasi pengenalan tinggi.',
        'Pencarian dan pencocokan vektor wajah cepat dengan PostgreSQL + pgvector.',
        'Antarmuka web IoT untuk perangkat di lokasi dan fitur mobile untuk siswa.',
        'Dibangun dengan Golang, Python, Flutter, PostgreSQL, dan pgvector.',
      ],
      en: [
        'Real-time face recognition powered by InsightFace for high accuracy.',
        'Fast facial vector indexing and matching using PostgreSQL + pgvector.',
        'On-site IoT web interface paired with a mobile attendance feature for students.',
        'Built with Golang, Python, Flutter, PostgreSQL, and pgvector.',
      ],
    },
  },
  rembug: {
    role: {
      id: 'Full-Stack Developer',
      en: 'Full-Stack Developer',
    },
    status: {
      id: 'Internal Pemerintah — Lulus Audit VAPT',
      en: 'Government Internal — VAPT Audited',
    },
    overview: {
      id: 'Platform video conference internal Pemerintah Kota Padang sebagai sarana rapat daring yang aman dan mandiri. Dibangun untuk menjaga kedaulatan data instansi sekaligus menghadirkan pengalaman rapat yang modern.',
      en: 'An internal video conferencing platform for the Padang City Government enabling secure, self-hosted online meetings. Built to preserve data sovereignty while delivering a modern collaboration experience.',
    },
    highlights: {
      id: [
        'Fitur lengkap: room/meeting, live chat, recording rapat, dan virtual background.',
        'Lulus uji keamanan resmi VAPT (Vulnerability Assessment and Penetration Testing).',
        'Streaming audio/video real-time berbasis LiveKit dengan Redis dan Docker.',
        'Antarmuka modern Next.js + React didukung backend Golang berkinerja tinggi.',
      ],
      en: [
        'Full meeting suite: rooms, live chat, session recording, and virtual backgrounds.',
        'Passed official VAPT (Vulnerability Assessment and Penetration Testing) audit.',
        'Real-time audio/video infrastructure powered by LiveKit, Redis, and Docker.',
        'Modern Next.js + React interface backed by a high-performance Golang service.',
      ],
    },
  },
};
