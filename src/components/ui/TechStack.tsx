"use client";

import { useState } from "react";
import Image from "next/image";
import { useHydratedStore } from "@/stores";

type TechCategory = "all" | "web" | "ai" | "game" | "design" | "infra";

interface ToolItem {
  name: string;
  lightFile: string;
  kosmikFile: string;
  field: string;
  category: Exclude<TechCategory, "all">;
  categoryLabel: string;
  invertKosmik?: boolean;
}

const TOOLS: readonly ToolItem[] = [
  { name: "Godot 4", lightFile: "godot-engine-default.svg", kosmikFile: "godot-engine-default.svg", field: "Gim 2D dan 3D interaktif", category: "game", categoryLabel: "Gim & 3D" },
  { name: "React", lightFile: "react-light.svg", kosmikFile: "react-dark.svg", field: "Antarmuka komponen modern", category: "web", categoryLabel: "Web" },
  { name: "Next.js", lightFile: "next-js-default.svg", kosmikFile: "next-js-default.svg", field: "Arsitektur web App Router", category: "web", categoryLabel: "Web", invertKosmik: true },
  { name: "TypeScript", lightFile: "typescript-default.svg", kosmikFile: "typescript-default.svg", field: "Sistem tipe aman ketat", category: "web", categoryLabel: "Web" },
  { name: "JavaScript", lightFile: "javascript-default.svg", kosmikFile: "javascript-default.svg", field: "Logika web dinamis", category: "web", categoryLabel: "Web" },
  { name: "Three.js", lightFile: "three-js-light.svg", kosmikFile: "three-js-dark.svg", field: "Grafika shader WebGL 3D", category: "game", categoryLabel: "Gim & 3D" },
  { name: "Tailwind CSS", lightFile: "tailwind-css-default.svg", kosmikFile: "tailwind-css-default.svg", field: "Sistem visual responsif", category: "web", categoryLabel: "Web" },
  { name: "Python", lightFile: "python-default.svg", kosmikFile: "python-default.svg", field: "Otomasi dan sistem AI lokal", category: "ai", categoryLabel: "AI & Data" },
  { name: "Laravel", lightFile: "laravel-default.svg", kosmikFile: "laravel-default.svg", field: "Layanan backend PHP", category: "web", categoryLabel: "Web" },
  { name: "PHP", lightFile: "php-light.svg", kosmikFile: "php-dark.svg", field: "Fondasi server aplikasi", category: "web", categoryLabel: "Web" },
  { name: "Supabase", lightFile: "supabase-default.svg", kosmikFile: "supabase-default.svg", field: "Basis data awan realtime", category: "ai", categoryLabel: "AI & Data" },
  { name: "PostgreSQL", lightFile: "postgresql-default.svg", kosmikFile: "postgresql-default.svg", field: "Basis data relasional", category: "ai", categoryLabel: "AI & Data" },
  { name: "Git", lightFile: "git-default.svg", kosmikFile: "git-default.svg", field: "Kontrol versi terdistribusi", category: "infra", categoryLabel: "Infra" },
  { name: "GitHub", lightFile: "github-light.svg", kosmikFile: "github-dark.svg", field: "Kolaborasi kode terbuka", category: "infra", categoryLabel: "Infra" },
  { name: "Vite", lightFile: "vite-default.svg", kosmikFile: "vite-default.svg", field: "Perkakas rakit super cepat", category: "web", categoryLabel: "Web" },
  { name: "Figma", lightFile: "figma-default.svg", kosmikFile: "figma-default.svg", field: "Perancangan UI dan UX", category: "design", categoryLabel: "Desain" },
  { name: "Canva", lightFile: "canva-default.svg", kosmikFile: "canva-default.svg", field: "Aset visual dan kampanye", category: "design", categoryLabel: "Desain" },
  { name: "VS Code", lightFile: "visual-studio-code-default.svg", kosmikFile: "visual-studio-code-default.svg", field: "Editor rekayasa utama", category: "web", categoryLabel: "Web" },
  { name: "Vercel", lightFile: "vercel-light.svg", kosmikFile: "vercel-dark.svg", field: "Rilis produksi global", category: "infra", categoryLabel: "Infra" },

  { name: "HTML", lightFile: "html5-default.svg", kosmikFile: "html5-default.svg", field: "Struktur semantik halaman web", category: "web", categoryLabel: "Web" },
  { name: "CSS", lightFile: "css3-default.svg", kosmikFile: "css3-default.svg", field: "Tata letak dan gaya antarmuka", category: "web", categoryLabel: "Web" },
  { name: "MySQL", lightFile: "mysql-default.svg", kosmikFile: "mysql-default.svg", field: "Basis data relasional aplikasi web", category: "ai", categoryLabel: "AI & Data" },
  { name: "Firebase", lightFile: "firebase-default.svg", kosmikFile: "firebase-default.svg", field: "Autentikasi dan basis data awan", category: "ai", categoryLabel: "AI & Data" },
  { name: "Docker", lightFile: "docker-default.svg", kosmikFile: "docker-default.svg", field: "Kontainer untuk rilis konsisten", category: "infra", categoryLabel: "Infra" },
  { name: "VPS", lightFile: "vps-default.svg", kosmikFile: "vps-default.svg", field: "Hosting dan konfigurasi server mandiri", category: "infra", categoryLabel: "Infra" },
  { name: "ownCloud", lightFile: "owncloud-default.svg", kosmikFile: "owncloud-default.svg", field: "Penyimpanan awan pribadi", category: "infra", categoryLabel: "Infra" },
];
export const TECH_TOOL_COUNT = TOOLS.length;

const TECH_FILTERS: readonly { id: TechCategory; label: string }[] = [
  { id: "all", label: `Semua (${TECH_TOOL_COUNT})` },
  { id: "web", label: "Web" },
  { id: "ai", label: "AI & Data" },
  { id: "game", label: "Gim & 3D" },
  { id: "design", label: "Desain" },
  { id: "infra", label: "Infra" },
];

export interface TechStackProps {
  compact?: boolean;
}

export function TechStack({ compact = false }: TechStackProps) {
  const theme = useHydratedStore((s) => s.theme, "light");
  const isKosmik = theme === "kosmik";
  const [filter, setFilter] = useState<TechCategory>("all");
  const [selectedName, setSelectedName] = useState<string>(TOOLS[0].name);

  const visibleTools = filter === "all" ? TOOLS : TOOLS.filter((t) => t.category === filter);
  const activeTool = visibleTools.find((t) => t.name === selectedName) ?? visibleTools[0] ?? TOOLS[0];

  return (
    <div className="grid min-w-0 content-start gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter perangkat teknologi">
          {TECH_FILTERS.map((f) => {
            const pressed = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={pressed}
                onClick={() => {
                  setFilter(f.id);
                  const first = f.id === "all" ? TOOLS[0] : TOOLS.find((t) => t.category === f.id);
                  if (first) setSelectedName(first.name);
                }}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border cursor-pointer transition-colors ${
                  pressed
                    ? "bg-[var(--color-cta-bg)] text-[var(--color-cta-text)] border-[var(--color-cta-bg)]"
                    : "bg-[var(--color-bg-subpanel)] text-[var(--color-text-secondary)] border-[var(--color-border-subtle)] hover:border-[var(--color-border-bold)] hover:text-[var(--color-text-primary)]"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <div className="inline-flex max-w-full flex-wrap items-center gap-x-1.5 gap-y-0.5 px-2.5 py-1 rounded-full bg-[var(--color-google-blue-tint)] border border-[var(--color-google-blue-border)] text-[11px]">
          <strong className="font-semibold text-[var(--color-accent-interactive)]">{activeTool.name}</strong>
          <span className="text-[var(--color-text-secondary)]">{activeTool.field}</span>
        </div>
      </div>

      <ul
        className={`studio-tools ${compact ? "studio-tools-compact" : ""}`}
        aria-label={`${TECH_TOOL_COUNT} perangkat dan teknologi Kurio`}
      >
        {visibleTools.map((tool) => {
          const isSelected = activeTool.name === tool.name;
          return (
            <li key={tool.name}>
              <button
                type="button"
                aria-pressed={isSelected}
                onMouseEnter={() => setSelectedName(tool.name)}
                onClick={() => setSelectedName(tool.name)}
                className="studio-tools-card"
                title={`${tool.name}: ${tool.field}`}
              >
                <Image
                  src={`/images/tech/${isKosmik ? tool.kosmikFile : tool.lightFile}`}
                  alt=""
                  width={22}
                  height={22}
                  loading="eager"
                  data-tech-invert={tool.invertKosmik ? "kosmik" : undefined}
                />
                <strong>{tool.name}</strong>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
