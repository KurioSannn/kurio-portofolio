import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "../styles/liquid-studio.css";
import { GlassOptics } from "@/components/fx/GlassOptics";
import { ViewportAtmosphere } from "@/components/fx/ProgressiveBlur";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Kurio Studio | Portofolio Cleo Firman Ferdinand",
  description:
    "Portofolio Light Apple Liquid Glass milik Cleo Firman Ferdinand (Kurio): pengembangan gim di Godot, ilustrasi karakter, desain merek, dan karya digital interaktif.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-[var(--color-bg-primary)] text-[var(--color-text-primary)]">
        <GlassOptics />
        <ViewportAtmosphere />
        {children}
      </body>
    </html>
  );
}
