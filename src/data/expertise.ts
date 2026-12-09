import type { ExpertiseCategory } from "@/types/portfolio";

export const EXPERTISE_CATEGORIES: ExpertiseCategory[] = [
  {
    id: "leadership-management",
    icon: "users",
    title: {
      id: "Kepemimpinan & Manajemen",
      en: "Leadership & Management",
    },
    summary: {
      id: "Memimpin perusahaan dan tim lintas divisi melalui perencanaan strategis, manajemen operasional, dan pengembangan bisnis.",
      en: "Leading organizations and cross-functional teams through strategic planning, operational management, and business development.",
    },
    skills: [
      { id: "Perencanaan Strategis", en: "Strategic Planning" },
      { id: "Kepemimpinan Tim", en: "Team Leadership" },
      { id: "Pengembangan Bisnis", en: "Business Development" },
      { id: "Manajemen Operasional", en: "Operational Management" },
      { id: "Manajemen Proyek", en: "Project Management" },
    ],
  },
  {
    id: "technology-it",
    icon: "cpu",
    title: {
      id: "Teknologi & IT",
      en: "Technology & IT",
    },
    summary: {
      id: "Mengelola sistem informasi, pengembangan aplikasi, administrasi jaringan, infrastruktur IT, hingga troubleshooting teknis.",
      en: "Managing information systems, software development, network administration, IT infrastructure, and technical troubleshooting.",
    },
    skills: [
      { id: "Manajemen Teknologi Informasi", en: "Information Technology Management" },
      { id: "Pengembangan Sistem", en: "System Development" },
      { id: "Administrasi Jaringan", en: "Network Administration" },
      { id: "Troubleshooting Teknis", en: "Technical Troubleshooting" },
      { id: "Infrastruktur IT", en: "IT Infrastructure" },
    ],
  },
  {
    id: "business-communication",
    icon: "briefcase",
    title: {
      id: "Bisnis & Komunikasi",
      en: "Business & Communication",
    },
    summary: {
      id: "Menjaga hubungan baik dengan klien, komunikasi bisnis yang efektif, pemecahan masalah, dan pengambilan keputusan yang tepat.",
      en: "Sustaining strong client relationships, clear business communication, structured problem solving, and sound decision making.",
    },
    skills: [
      { id: "Customer Relationship Management", en: "Customer Relationship Management" },
      { id: "Komunikasi Bisnis", en: "Business Communication" },
      { id: "Pemecahan Masalah", en: "Problem Solving" },
      { id: "Pengambilan Keputusan", en: "Decision Making" },
      { id: "Client Relationship Management", en: "Client Relationship Management" },
    ],
  },
  {
    id: "quality-product",
    icon: "shieldCheck",
    title: {
      id: "Kualitas & Produk Digital",
      en: "Quality & Digital Product",
    },
    summary: {
      id: "Mengawal kualitas produk digital melalui pengujian sistem, evaluasi berkala, pengalaman pengguna, dan penyelarasan kebutuhan pasar.",
      en: "Safeguarding digital product quality through structured testing, system evaluation, user experience, and market alignment.",
    },
    skills: [
      { id: "Quality Assurance & Pengujian Software", en: "Quality Assurance & Software Testing" },
      { id: "Pengembangan Produk Digital", en: "Digital Product Development" },
      { id: "Pengalaman Pengguna (UX)", en: "User Experience (UX)" },
      { id: "Evaluasi & Pemeliharaan Sistem", en: "System Evaluation & Maintenance" },
    ],
  },
];
