import type { NavItem, SocialLinkItem } from "@/types/portfolio";

export const SITE_CONFIG = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://rizkyramadhani.dev",
  brandLogo: "RIZKY RAMADHANI.",
  fullName: "Rizky Ramadhani Septyantoro Putro",
  emails: ["rizky@kerjawan.com", "rizky@kantorkita.co.id"] as const,
  phoneDisplay: "+62 882-2690-6311",
  seo: {
    title: {
      en: "Rizky Ramadhani Septyantoro Putro | Technology Leader, IT Professional & Business Owner",
      id: "Rizky Ramadhani Septyantoro Putro | Pemimpin Teknologi, Profesional IT & Pemilik Bisnis",
    },
    description: {
      en: "Portfolio of Rizky Ramadhani Septyantoro Putro, an IT professional with over 7 years of experience from Field Technician and Customer Specialist to CTO and Owner of CV Kerjawan Innovate Technologia.",
      id: "Portofolio Rizky Ramadhani Septyantoro Putro, profesional IT dengan pengalaman lebih dari 7 tahun mulai dari Teknisi On-Site, Customer Specialist, CTO, hingga Owner CV Kerjawan Innovate Technologia.",
    },
  },
  location: {
    id: "Sleman, Yogyakarta, Indonesia",
    en: "Sleman, Yogyakarta, Indonesia",
  },
  address: "Murangan VII RT 05 RW 23, Triharjo, Sleman, Yogyakarta",
  locationUrl: "https://maps.app.goo.gl/FqUZhsNnPRBw6UiL8",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: "home", href: "/#home", label: { id: "Beranda", en: "Home" } },
  { id: "about", href: "/#about", label: { id: "Tentang", en: "About" } },
  { id: "experience", href: "/#experience", label: { id: "Pengalaman", en: "Experience" } },
  { id: "expertise", href: "/#expertise", label: { id: "Keahlian", en: "Expertise" } },
  { id: "projects", href: "/#projects", label: { id: "Proyek", en: "Projects" } },
  { id: "education", href: "/#education", label: { id: "Pendidikan", en: "Education" } },
  { id: "contact", href: "/#contact", label: { id: "Kontak", en: "Contact" } },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: "email",
    label: "Email",
    href: "mailto:rizky@kerjawan.com",
    displayValue: "rizky@kerjawan.com",
    isPlaceholder: false,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rizky-putro-a62a51279",
    displayValue: "linkedin.com/in/rizky-putro-a62a51279",
    isPlaceholder: false,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    href: "https://wa.me/6288226906311",
    displayValue: "+62 882-2690-6311",
    isPlaceholder: false,
  },
];
