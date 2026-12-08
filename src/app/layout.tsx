import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "../styles/liquid-studio.css";
import { AmbientLiquidBackdrop } from "@/components/fx/AmbientLiquidBackdrop";
import { GlassOptics } from "@/components/fx/GlassOptics";
import { ViewportAtmosphere } from "@/components/fx/ProgressiveBlur";
import { ThemeSync } from "@/components/fx/ThemeSync";
import { DEFAULT_THEME, EXPERIENCE_STORAGE_KEY, THEME_MODES, THEME_STORAGE_KEY } from "@/types/scene";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const portfolioTitle = "Portofolio | Cleo Firman Ferdinand";
const portfolioDescription =
  "Kumpulan karya pengembangan web, kecerdasan buatan, gim, desain antarmuka, dan ilustrasi oleh Cleo Firman Ferdinand.";
const portfolioImage = {
  url: "/images/portofolio-preview-whatsapp-v2.jpg",
  width: 1917,
  height: 970,
  alt: "Tampilan beranda portofolio Cleo Firman Ferdinand",
  type: "image/jpeg",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.kuriosannn.my.id"),
  title: portfolioTitle,
  description: portfolioDescription,
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Portofolio Cleo Firman Ferdinand",
    url: "/",
    title: portfolioTitle,
    description: portfolioDescription,
    images: [portfolioImage],
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioTitle,
    description: portfolioDescription,
    images: [{ url: portfolioImage.url, alt: portfolioImage.alt }],
  },
};

const THEME_INIT_SCRIPT = `
(function() {
  var modes = ${JSON.stringify(THEME_MODES)};
  var fallback = ${JSON.stringify(DEFAULT_THEME)};
  var mode;
  try {
    mode = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
    if (!modes.includes(mode)) {
      var persisted = JSON.parse(localStorage.getItem(${JSON.stringify(EXPERIENCE_STORAGE_KEY)}) || "null");
      mode = persisted && persisted.state && persisted.state.theme;
    }
  } catch {
    mode = fallback;
  }
  var theme = modes.includes(mode) ? mode : fallback;
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme === "kosmik" ? "dark" : "light";
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-theme={DEFAULT_THEME}
      suppressHydrationWarning
      className={`${inter.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
        <ThemeSync />
        <AmbientLiquidBackdrop />
        <GlassOptics />
        <ViewportAtmosphere />
        {children}
      </body>
    </html>
  );
}
