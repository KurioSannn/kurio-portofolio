"use client";

import React, { useRef, useEffect, useState } from "react";
import { SceneProps } from "@/types/scene";
import { SceneTitle, ArchiveCard, DecorativeDivider, GameButton } from "@/components/ui";
import { PROJECTS_DATA, ProjectRecord } from "@/data/projects";
import { worksAnimation } from "./animation";
import styles from "./WorksScene.module.css";

const FILTER_TABS = [
  { id: "ALL", label: "All Works" },
  { id: "GAME", label: "Games" },
  { id: "FEATURED", label: "Featured ★" },
  { id: "ILLUSTRATION", label: "Character Art" },
  { id: "BRANDING", label: "Branding / Mascot" },
  { id: "STORYTELLING", label: "Story Worlds" },
  { id: "GRAPHIC DESIGN", label: "Graphic Design" },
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
      {/* Chapter Title Banner */}
      <SceneTitle
        align="left"
        chapter="CHAPTER IV • THE ARCHIVE"
        title="Worlds & Works"
        subtitle="Games, characters, and visual stories I have brought to life. Start with Destiny Realms, then explore the art and design behind my other projects."
      />

      {/* Category Filter Pills */}
      <div className="mt-8 flex flex-wrap gap-2 items-center">
        <span className="text-micro font-display text-[var(--color-accent-gold)] uppercase tracking-widest mr-2 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-accent-gold)]" />
          Filter Vault:
        </span>
        {FILTER_TABS.map((tab) => {
          const isActiveTab = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`
                min-h-10 rounded-full px-4 py-2 text-xs font-sans font-semibold transition-colors duration-200 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#f0d391]
                ${
                  isActiveTab
                    ? "bg-[#e9cc8b] text-[#18353a] border border-[#e9cc8b]"
                    : "text-[#e9e9df] hover:text-white hover:bg-[#31505a] border border-[#decfa9]/25 bg-[#17343e]"
                }
              `}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Works Grid */}
      <div className={styles.worksGrid}>
        {filteredProjects.map((proj) => (
          <div key={proj.slug} data-animate="work-card" className={proj.slug === "destiny-realms" ? styles.featuredProject : undefined}>
            <ArchiveCard
              title={proj.title}
              category={proj.categoryTag}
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

      {/* Navigation Footer */}
      <div className="mt-12 text-center flex flex-col items-center gap-4">
        <DecorativeDivider motif="star" size="lg" useKenneyAsset={true} />

        <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
          <GameButton
            variant="secondary"
            size="md"
            onClick={() => onNavigate?.("journey")}
          >
            ← Back to Expedition Route
          </GameButton>

          <GameButton
            variant="primary"
            size="md"
            onClick={() => onNavigate?.("contact")}
            rightIcon={<span>✦</span>}
          >
            Get in Touch →
          </GameButton>
        </div>
      </div>
    </div>
  );
}
