"use client";

import React, { useRef, useEffect, useState } from "react";
import { SceneProps } from "@/types/scene";
import { SceneTitle, ArchiveCard, DecorativeDivider, GameButton } from "@/components/ui";
import { PROJECTS_DATA, ProjectRecord } from "@/data/projects";
import { worksAnimation } from "./animation";
import { SquircleCarousel } from "@/components/fx/SquircleCarousel";
import styles from "./WorksScene.module.css";

const FILTER_TABS = [
  { id: "ALL", label: "Semua Karya" },
  { id: "GAME", label: "Gim" },
  { id: "FEATURED", label: "Unggulan" },
  { id: "ILLUSTRATION", label: "Karakter" },
  { id: "MASTERPIECE", label: "Ilustrasi Penuh" },
  { id: "BRANDING", label: "Merek dan Maskot" },
  { id: "MERCHANDISE", label: "Produk Kreatif" },
  { id: "STORYTELLING", label: "Dunia Cerita" },
  { id: "GRAPHIC DESIGN", label: "Desain Grafis" },
];

export function WorksScene({ isActive, onNavigate }: SceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState("ALL");

  useEffect(() => {
    if (isActive && containerRef.current) {
      worksAnimation.enter(containerRef.current);
    }
  }, [isActive, activeTab]);

  const filteredProjects: ProjectRecord[] =
    activeTab === "ALL"
      ? PROJECTS_DATA
      : activeTab === "FEATURED"
      ? PROJECTS_DATA.filter((p) => p.featured)
      : PROJECTS_DATA.filter(
          (p) =>
            p.categoryTag.toUpperCase() === activeTab ||
            p.category.toUpperCase().includes(activeTab)
        );

  return (
    <div ref={containerRef} className={styles.container}>
      <SceneTitle
        align="left"
        chapter="03 Karya Pilihan"
        title="Dunia dan Karya"
        subtitle="Gim, karakter, dan kisah visual yang pernah dikembangkan. Mulai dari Destiny Realms hingga studi kasus ilustrasi dan desain."
      />

      <SquircleCarousel />
      <div className="mt-7 flex flex-wrap gap-2 items-center">
        <span className="text-xs font-semibold text-[#0066cc] mr-1">Kategori:</span>
        {FILTER_TABS.map((tab) => {
          const isActiveTab = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              aria-pressed={isActiveTab}
              className={`
                min-h-9 rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer border
                focus-visible:outline-2 focus-visible:outline-[#0066cc] focus-visible:outline-offset-2
                ${
                  isActiveTab
                    ? "bg-[#0b1220] text-white border-[#0b1220] shadow-[0_8px_20px_-4px_rgba(11,18,32,0.28)]"
                    : "bg-white/90 text-slate-600 border-slate-900/10 hover:text-[#0b1220] hover:border-[#0066cc]/30 hover:bg-white"
                }
              `}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className={styles.worksGrid}>
        {filteredProjects.map((proj) => (
          <div
            key={proj.slug}
            data-animate="work-card"
            className={proj.slug === "destiny-realms" && activeTab === "ALL" ? styles.featuredProject : undefined}
          >
            <ArchiveCard
              title={proj.title}
              category={proj.category}
              year={proj.year}
              description={proj.overview}
              technologies={proj.technologies}
              featured={proj.featured}
              coverUrl={proj.coverImage}
              href={`/works/${proj.slug}`}
            />
          </div>
        ))}
      </div>

      <div className="mt-12 text-center flex flex-col items-center gap-4">
        <DecorativeDivider size="lg" />

        <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
          <GameButton variant="secondary" size="md" onClick={() => onNavigate?.("journey")}>
            ← Perjalanan
          </GameButton>

          <GameButton
            variant="primary"
            size="md"
            onClick={() => onNavigate?.("contact")}
            rightIcon={<span>→</span>}
          >
            Hubungi Kurio
          </GameButton>
        </div>
      </div>
    </div>
  );
}
