import type { EducationItem } from "@/types/portfolio";

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: "universitas-terbuka",
    institution: "Universitas Terbuka Yogyakarta",
    program: {
      id: "S1 Sistem Informasi",
      en: "Bachelor of Information Systems (S1)",
    },
    faculty: {
      id: "Fakultas Sains dan Teknologi",
      en: "Faculty of Science and Technology",
    },
    status: {
      id: "Telah menyelesaikan Capstone Project dan sedang menunggu kelulusan sesuai informasi terakhir",
      en: "Completed Capstone Project and currently awaiting graduation as of latest update",
    },
    description: {
      id: "Memperdalam ilmu sistem informasi, pengelolaan proyek teknologi, perancangan software, dan cara menghubungkan teknologi dengan kebutuhan bisnis.",
      en: "Strengthening academic foundations in information systems, technology governance, software engineering, and enterprise systems integration.",
    },
    periodLabel: {
      id: "2023 – Sekarang",
      en: "2023 – Present",
    },
    isActiveFocus: true,
  },
  {
    id: "smkn-1-seyegan",
    institution: "SMK Negeri 1 Seyegan",
    program: {
      id: "Teknik Komputer dan Jaringan (TKJ)",
      en: "Computer and Network Engineering (TKJ)",
    },
    status: {
      id: "Lulusan Pendidikan Kejuruan",
      en: "Vocational High School Graduate",
    },
    description: {
      id: "Mempelajari dasar jaringan komputer, perangkat keras, administrasi sistem, dan troubleshooting teknis sebagai pijakan awal berkarier di bidang IT.",
      en: "Built early technical fluency in computer networking, hardware systems, administration, and troubleshooting as the foundation of an IT career.",
    },
    periodLabel: {
      id: "2015 – 2018",
      en: "2015 – 2018",
    },
    isActiveFocus: false,
  },
];
