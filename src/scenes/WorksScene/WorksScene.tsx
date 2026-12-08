"use client";

import React, { useState, useMemo } from "react";
import { ArchiveCard } from "@/components/ui";
import { PROJECTS_DATA, ProjectRecord } from "@/data/projects";
import { SquircleCarousel } from "@/components/fx/SquircleCarousel";
import { getProjectDestination } from "@/lib/projectLinks";
import styles from "./WorksScene.module.css";

const FILTER_TABS = [
  { id: "ALL", label: "Semua Karya" },
  { id: "FEATURED", label: "Unggulan" },
  { id: "WEB", label: "Aplikasi Web" },
  { id: "AI", label: "AI & Sistem" },
  { id: "GAME", label: "Gim" },
  { id: "ILLUSTRATION", label: "Karakter" },
  { id: "MASTERPIECE", label: "Ilustrasi Penuh" },
  { id: "BRANDING", label: "Merek & Maskot" },
  { id: "MERCHANDISE", label: "Produk Kreatif" },
  { id: "STORYTELLING", label: "Dunia Cerita" },
  { id: "GRAPHIC DESIGN", label: "Desain Grafis" },
] as const;

function matchesFilterTab(project: ProjectRecord, tabId: string): boolean {
  if (tabId === "ALL") return true;
  if (tabId === "FEATURED") return project.featured;
  return project.categoryTag.toUpperCase() === tabId;
}

export function WorksScene() {
  const [activeTab, setActiveTab] = useState("ALL");

  const tabCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const tab of FILTER_TABS) {
      counts[tab.id] = PROJECTS_DATA.filter((p) => matchesFilterTab(p, tab.id)).length;
    }
    return counts;
  }, []);

  const filteredProjects: ProjectRecord[] = useMemo(
    () => PROJECTS_DATA.filter((p) => matchesFilterTab(p, activeTab)),
    [activeTab]
  );

  return (
    <div className="bento-shell">
      <header className="bento-tile bento-strip-header">
        <div className="bento-strip-title-group">
          <h1>Dunia dan Karya</h1>
        </div>
      </header>

      <SquircleCarousel />

      <div className={`bento-tile ${styles.filterStrip}`}>
        <div className={styles.filterPills} role="group" aria-label="Filter kategori karya">
          {FILTER_TABS.map((tab) => {
            const isActiveTab = activeTab === tab.id;
            const count = tabCounts[tab.id] ?? 0;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                aria-pressed={isActiveTab}
                className={`min-h-[28px] rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors cursor-pointer border focus-visible:outline-2 focus-visible:outline-[var(--color-google-blue)] focus-visible:outline-offset-2 ${
                  isActiveTab
                    ? "bg-[var(--color-cta-bg)] text-[var(--color-cta-text)] border-[var(--color-cta-bg)]"
                    : "bg-[var(--color-bg-subpanel)] text-[var(--color-text-secondary)] border-[var(--color-border-subtle)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-border-bold)]"
                }`}
              >
                {tab.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.worksGrid}>
        {filteredProjects.map((proj, index) => {
          const isFeaturedWide = proj.slug === "destiny-realms" && activeTab === "ALL";
          return (
            <div
              key={proj.slug}
              className={isFeaturedWide ? styles.featuredProject : undefined}
            >
              <ArchiveCard
                className={styles.projectCard}
                title={proj.title}
                category={proj.category}
                year={proj.year}
                description={proj.overview}
                technologies={proj.technologies}
                featured={proj.featured}
                eager={index < 2}
                wideLayout={isFeaturedWide}
                coverUrl={proj.coverImage}
                href={getProjectDestination(proj.slug).href}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
