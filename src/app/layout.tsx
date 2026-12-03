import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "../styles/liquid-studio.css";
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

export const metadata: Metadata = {
  title: "Kurio Studio | Portofolio Cleo Firman Ferdinand",
  description:
    "Portofolio Liquid Glass dengan tema Matahari, Biru, dan Kosmik milik Cleo Firman Ferdinand (Kurio): pengembang gim Godot 4, Web/AI Engineer, UI/UX, dan ilustrator.",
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
        <GlassOptics />
        <ViewportAtmosphere />
        {children}
      </body>
    </html>
  );
}
