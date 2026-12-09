import type { ProjectItem } from "@/types/portfolio";

/**
 * Daftar Proyek Pilihan.
 * `ownershipType` memisahkan secara tegas:
 * - "company": Produk perusahaan tempat berkontribusi
 * - "led": Proyek/platform yang dipimpin dalam peran kepemimpinan teknologi
 * - "owned": Produk milik sendiri (tambahkan di sini jika tersedia)
 */
export const PROJECTS_DATA: ProjectItem[] = [
  {
    slug: "kantor-kita",
    name: "KANTOR KITA",
    websiteUrl: "https://kantorkita.co.id/",
    category: {
      id: "Aplikasi HR / SaaS",
      en: "HR Technology / SaaS",
    },
    ownershipType: "led",
    ownershipLabel: {
      id: "Proyek yang Dipimpin • Lingkup Perusahaan",
      en: "Led Initiative • Company Context",
    },
    affiliation: {
      id: "Kepemimpinan Teknologi & Operasional Produk",
      en: "Technology Leadership & Product Operations",
    },
    thumbnail: {
      src: "/images/projects/kantor-kita.jpg",
      alt: {
        id: "Tampilan dashboard HRIS dan absensi platform Kantor Kita",
        en: "Kantor Kita HRIS and attendance platform dashboard screenshot",
      },
      isPlaceholder: false,
    },
    shortDescription: {
      id: "Platform digital untuk membantu perusahaan mencatat absensi dan mengelola data karyawan secara praktis.",
      en: "A SaaS-based digital platform designed for integrated employee attendance and workforce management.",
    },
    roleAndContribution: {
      id: "Ikut memimpin arah teknologi, pengembangan fitur produk, serta menjaga operasional sistem agar berjalan stabil setiap hari.",
      en: "Contributed across technology leadership, product development, and system operations to maintain dependable workforce management workflows.",
    },
    contributionAreas: {
      id: [
        "Kepemimpinan Teknologi",
        "Pengembangan Produk",
        "Operasional Sistem",
      ],
      en: [
        "Technology Leadership",
        "Product Development",
        "System Operations",
      ],
    },
    techStack: {
      id: [
        "Aplikasi Web",
        "Sistem SaaS",
        "Database",
        "Pengujian Sistem (QA)",
        "Operasional Sistem",
      ],
      en: [
        "Web Platform",
        "SaaS Architecture",
        "Database Systems",
        "Quality Assurance",
        "System Operations",
      ],
    },
    caseStudy: {
      overview: {
        id: "Kantor Kita adalah platform HR berbasis online (SaaS) yang membantu perusahaan mengatur absensi dan administrasi karyawan dalam satu sistem.",
        en: "Kantor Kita is an HR Technology / SaaS platform built to help organizations centralize employee attendance tracking and workforce administration.",
      },
      scopeAndContext: {
        id: "Dalam kerja HR sehari-hari, perusahaan butuh catatan kehadiran yang rapi dan data karyawan yang mudah diakses. Fokus keterlibatan saya adalah menerjemahkan kebutuhan operasional tersebut menjadi fitur produk yang stabil dan mudah digunakan.",
        en: "In modern HR operations, accurate attendance tracking and organized employee workflows form an essential operational backbone. Involvement centered on translating HR operational needs into reliable product capabilities.",
      },
      leadershipAndArchitecture: {
        id: "Kontribusi mencakup menentukan prioritas pengembangan teknologi, mengoordinasikan tim dalam membangun fitur, menjaga kualitas sistem sebelum dirilis, dan memastikan sistem berjalan lancar setiap hari.",
        en: "Contributions encompassed guiding technical priorities, coordinating product feature delivery, safeguarding software quality standards, and maintaining day-to-day system operations.",
      },
      keyCapabilities: {
        id: [
          "Pencatatan absensi karyawan secara digital dan teratur",
          "Pengelolaan data dan administrasi karyawan berbasis online",
          "Pengawasan operasional sistem agar layanan tetap stabil",
          "Pengembangan fitur yang disesuaikan dengan kebutuhan bisnis klien",
        ],
        en: [
          "Structured digital employee attendance management",
          "SaaS-based employee records and administrative workflows",
          "System operations coordination for dependable service continuity",
          "Alignment between product engineering and business requirements",
        ],
      },
      ownershipClarification: {
        id: "Catatan: Kantor Kita adalah produk milik perusahaan terkait. Informasi di halaman ini menjelaskan peran saya dalam memimpin pengembangan teknologi, produk, dan operasional sistemnya.",
        en: "Ownership Clarification: Kantor Kita is a product of its respective organization. Listed details reflect professional contributions in technology leadership, product development, and system operations.",
      },
    },
  },
  {
    slug: "kerjawan",
    name: "KERJAWAN",
    websiteUrl: "https://kerjawan.com/",
    category: {
      id: "Aplikasi HR / SaaS",
      en: "HR Technology / SaaS",
    },
    ownershipType: "owned",
    ownershipLabel: {
      id: "Milik Sendiri • CV Kerjawan Innovate Technologia",
      en: "Owned Product • CV Kerjawan Innovate Technologia",
    },
    affiliation: {
      id: "Kepemilikan Pribadi — CV Kerjawan Innovate Technologia (NIB & Aset Usaha)",
      en: "Personally Owned — CV Kerjawan Innovate Technologia (NIB & Business Assets)",
    },
    thumbnail: {
      src: "/images/projects/kerjawan.jpg",
      alt: {
        id: "Tampilan dashboard HRIS dan presensi platform Kerjawan",
        en: "Kerjawan HRIS and attendance platform dashboard screenshot",
      },
      isPlaceholder: false,
    },
    shortDescription: {
      id: "Solusi digital milik pribadi untuk memudahkan pencatatan kehadiran dan pengelolaan karyawan bagi perusahaan modern.",
      en: "An independently owned digital solution engineered to streamline employee attendance and modern workforce administration.",
    },
    roleAndContribution: {
      id: "Pemilik penuh produk dan aset usaha (termasuk legalitas CV, NIB, dan kelengkapan usaha), sekaligus memimpin strategi produk, arsitektur sistem, dan pengembangan bisnisnya.",
      en: "Full product and business entity owner (including CV, NIB, and brand assets), leading product strategy, system architecture, and business development.",
    },
    contributionAreas: {
      id: [
        "Strategi Produk",
        "Arsitektur Sistem",
        "Pengembangan Bisnis",
      ],
      en: [
        "Product Strategy",
        "System Architecture",
        "Business Development",
      ],
    },
    techStack: {
      id: [
        "Arsitektur Sistem",
        "Teknologi Web",
        "Database",
        "Strategi Produk",
        "Operasional Bisnis",
      ],
      en: [
        "System Architecture",
        "Web Technology",
        "Database Management",
        "Product Strategy",
        "Business Operations",
      ],
    },
    caseStudy: {
      overview: {
        id: "Kerjawan adalah aplikasi yang dirancang untuk menyederhanakan urusan absensi dan manajemen karyawan sehari-hari.",
        en: "Kerjawan provides a digital workforce solution focused on simplifying daily employee attendance and HR administration.",
      },
      scopeAndContext: {
        id: "Tantangan utama pada aplikasi HR adalah menyediakan fitur yang lengkap tapi tetap simpel bagi admin HR maupun karyawan. Di sini, fokus saya adalah menjaga keseimbangan antara kelengkapan fungsi dan kemudahan pemakaian.",
        en: "A primary challenge in workforce platforms is balancing operational breadth with straightforward usability for both HR administrators and employees.",
      },
      leadershipAndArchitecture: {
        id: "Keterlibatan mencakup menentukan arah pengembangan produk, menyusun struktur arsitektur sistem yang rapi, serta menyelaraskan fitur dengan strategi pertumbuhan bisnis.",
        en: "Involvement spanned defining product direction, establishing modular system architecture foundations, and supporting business development alignment.",
      },
      keyCapabilities: {
        id: [
          "Struktur sistem yang mendukung pencatatan absensi dan data karyawan",
          "Strategi produk yang terhubung langsung dengan kebutuhan operasional kantor",
          "Penyederhanaan alur kerja admin HR agar lebih hemat waktu",
          "Kerja sama erat antara tim teknis dan tim bisnis",
        ],
        en: [
          "System architecture supporting attendance and employee management",
          "Product strategy aligned with practical business operations",
          "Workflow optimization for streamlined HR administration",
          "Cross-functional collaboration across engineering and business teams",
        ],
      },
      ownershipClarification: {
        id: "Catatan Kepemilikan: Kerjawan (kerjawan.com) berada di bawah CV Kerjawan Innovate Technologia beserta seluruh aset digital dan legalitas badan usahanya (CV, NIB, dan dokumen usaha terkait) yang merupakan milik pribadi Rizky Ramadhani Septyantoro Putro.",
        en: "Ownership Status: Kerjawan (kerjawan.com) operates under CV Kerjawan Innovate Technologia, with all digital assets and registered business entity documentation (CV, NIB, and supporting licenses) personally owned by Rizky Ramadhani Septyantoro Putro.",
      },
    },
  },
  {
    slug: "dokumenkita",
    name: "DOKUMENKITA",
    websiteUrl: "https://dokumenkita.com/",
    category: {
      id: "Pengelolaan Dokumen Digital",
      en: "Digital Document Management",
    },
    ownershipType: "company",
    ownershipLabel: {
      id: "Proyek Perusahaan • Inovasi Produk",
      en: "Company Product • Digital Innovation",
    },
    affiliation: {
      id: "Pengembangan Produk & Inovasi Digital",
      en: "Product Development & Digital Innovation",
    },
    thumbnail: {
      src: "/images/projects/dokumenkita.png",
      alt: {
        id: "Tampilan dashboard pengelolaan dokumen digital DokumenKita",
        en: "DokumenKita digital document management dashboard screenshot",
      },
      isPlaceholder: false,
    },
    shortDescription: {
      id: "Produk digital untuk membantu menyimpan, merapikan, dan mengelola alur dokumen secara online.",
      en: "A digital product focused on structured document management, organization, and modern digital workflows.",
    },
    roleAndContribution: {
      id: "Berperan dalam pengembangan produk dan inovasi digital agar pengelolaan dokumen jadi lebih tertata dan mudah diakses.",
      en: "Involved in product development and digital innovation initiatives to deliver structured, efficient document management experiences.",
    },
    contributionAreas: {
      id: [
        "Pengembangan Produk",
        "Inovasi Digital",
        "Pengalaman Pengguna",
      ],
      en: [
        "Product Development",
        "Digital Innovation",
        "User Experience Alignment",
      ],
    },
    techStack: {
      id: [
        "Teknologi Web",
        "Alur Dokumen Digital",
        "Pengembangan Produk",
        "Pengujian Kualitas",
        "Desain UX",
      ],
      en: [
        "Web Technology",
        "Document Workflow",
        "Product Development",
        "Quality Assurance",
        "UX Design",
      ],
    },
    caseStudy: {
      overview: {
        id: "DokumenKita adalah produk digital yang membantu tim dan organisasi mengelola dokumen kerja dengan lebih rapi, aman, dan mudah ditemukan.",
        en: "DokumenKita is a digital product designed to help organizations structure, access, and manage documents cleanly within modern digital workflows.",
      },
      scopeAndContext: {
        id: "Beralih dari arsip manual ke sistem digital membutuhkan tata letak informasi yang jelas supaya dokumen tidak tercecer dan alur persetujuan berjalan lancar.",
        en: "Transitioning from fragmented manual files to digital document workflows requires clear information hierarchy, accessibility, and dependable workflow design.",
      },
      leadershipAndArchitecture: {
        id: "Kontribusi berfokus pada pengembangan konsep produk, perbaikan kenyamanan tampilan bagi pengguna, serta penerapan ide-ide inovasi digital untuk kebutuhan administrasi modern.",
        en: "Contributions focused on product evolution, user experience refinement, and practical digital innovation tailored to modern administrative needs.",
      },
      keyCapabilities: {
        id: [
          "Penyimpanan dan pengelompokan dokumen secara digital",
          "Alur kerja administrasi dokumen yang lebih ringkas",
          "Fokus pada kemudahan pemakaian dan keandalan produk",
          "Inovasi digital untuk mempercepat pekerjaan tim",
        ],
        en: [
          "Structured digital document organization and lifecycle support",
          "Streamlined document administration workflows",
          "Emphasis on usability and consistent product quality",
          "Digital innovation aligned with operational efficiency",
        ],
      },
      ownershipClarification: {
        id: "Catatan: DokumenKita adalah produk milik perusahaan terkait. Halaman ini tidak mengklaim kepemilikan produk, melainkan menjelaskan kontribusi dalam pengembangan dan inovasi produknya.",
        en: "Ownership Clarification: DokumenKita is a company product. No sole personal ownership is claimed; details reflect professional contributions to product development and digital innovation.",
      },
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS_DATA.find((project) => project.slug === slug);
}
