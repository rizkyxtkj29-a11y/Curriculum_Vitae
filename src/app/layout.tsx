import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { SITE_CONFIG } from "@/data/site";
import { PreferencesProvider } from "@/hooks/usePortfolioPreferences";
import { PortfolioShell } from "@/components/PortfolioShell";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: SITE_CONFIG.seo.title.en,
  description: SITE_CONFIG.seo.description.en,
  keywords: [
    "Rizky Ramadhani Septyantoro Putro",
    "Technology Leader",
    "Chief Technology Officer",
    "Digital Product Development",
    "Business Operations",
    "System Architecture",
    "Indonesia",
  ],
  authors: [{ name: SITE_CONFIG.fullName }],
  creator: SITE_CONFIG.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.fullName,
    title: SITE_CONFIG.seo.title.en,
    description: SITE_CONFIG.seo.description.en,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.seo.title.en,
    description: SITE_CONFIG.seo.description.en,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const PREFERENCE_INIT_SCRIPT = `
(function () {
  try {
    var theme = localStorage.getItem('rizky_portfolio_theme');
    var resolvedTheme = (theme === 'light' || theme === 'dark') ? theme : 'dark';
    var root = document.documentElement;
    root.setAttribute('data-theme', resolvedTheme);
    if (resolvedTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    var locale = localStorage.getItem('rizky_portfolio_locale');
    if (locale === 'id' || locale === 'en') {
      root.lang = locale;
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${inter.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREFERENCE_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <PreferencesProvider>
          <PortfolioShell>{children}</PortfolioShell>
        </PreferencesProvider>
      </body>
    </html>
  );
}
