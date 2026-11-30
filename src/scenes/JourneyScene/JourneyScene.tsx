"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { SceneProps } from "@/types/scene";
import { SceneTitle, FantasyFrame, DecorativeDivider, GameButton } from "@/components/ui";
import { journeyAnimation } from "./animation";
import styles from "./JourneyScene.module.css";

type JourneySceneProps = SceneProps & { embedded?: boolean };

type JourneyCategory = "all" | "milestone" | "works" | "education" | "organization";

interface JourneyWaypoint {
  id: string;
  waypointNumber: string;
  period: string;
  role: string;
  organization: string;
  category: JourneyCategory;
  categoryLabel: string;
  categoryColor: string;
  summary: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
}

const WAYPOINTS: JourneyWaypoint[] = [
  {
    id: "wp-5",
    waypointNumber: "WAYPOINT V",
    period: "2024 — PRESENT",
    role: "Lead Visual Artist & Commission Director",
    organization: "Kurio Creative Studio",
    category: "milestone",
    categoryLabel: "MILESTONE • STUDIO",
    categoryColor: "var(--color-accent-gold)",
    summary:
      "Mendirikan dan mengembangkan Kurio Studio sebagai entitas komisi ilustrasi & desain grafis independen. Memproduksi lebih dari 50+ karya visual karakter anime, key visuals, dan branding komersial untuk klien lokal dan internasional.",
    highlights: [
      "50+ Client Visual Works Delivered",
      "Anime Character Splash Art Specialization",
      "Direct Web Commission Pipeline",
    ],
    image: "/images/kurio/PORTO.webp",
    imageAlt: "Kurio Studio Portfolio Showcase",
  },
  {
    id: "wp-4",
    waypointNumber: "WAYPOINT IV",
    period: "2023 — 2024",
    role: "Visual Designer & Character Artist",
    organization: "Grinbuds & Donyard Creative Merchandise",
    category: "works",
    categoryLabel: "CREATIVE WORK • BRANDING",
    categoryColor: "#ff3ace",
    summary:
      "Merancang konsep karakter maskot Grinbuds dan identitas visual Donyard. Mengembangkan set karakter orisinal, packaging merchandise, dan materi promosi digital dengan konsistensi visual tinggi.",
    highlights: [
      "Mascot Design & Character Expression Sheets",
      "Merchandise Package Layouts",
      "Promotional Key Visuals",
    ],
    image: "/images/kurio/grinbuds.webp",
    imageAlt: "Grinbuds Mascot Design",
  },
  {
    id: "wp-3",
    waypointNumber: "WAYPOINT III",
    period: "2022 — 2023",
    role: "Concept Artist & Lead Illustrator",
    organization: "Nusatales Visual Project",
    category: "works",
    categoryLabel: "CREATIVE WORK • STORYTELLING",
    categoryColor: "var(--color-element-anemo)",
    summary:
      "Merancang aset visual cerita dan ilustrasi latar belakang untuk proyek Nusatales. Mengintegrasikan elemen folklor nusantara ke dalam estetika anime modern dengan atmosfer pencahayaan yang mendalam.",
    highlights: [
      "Full Environmental Background Art",
      "Character Concept & Costume Design",
      "Narrative Scene Composition",
    ],
    image: "/images/kurio/nusatales.webp",
    imageAlt: "Nusatales Visual Novel Storyboard",
  },
  {
    id: "wp-2",
    waypointNumber: "WAYPOINT II",
    period: "2021 — 2023",
    role: "Undergraduate Studies in Visual Media",
    organization: "Universitas Pembangunan Nasional 'Veteran'",
    category: "education",
    categoryLabel: "EDUCATION • ACADEMIC RECORD",
    categoryColor: "var(--color-element-geo)",
    summary:
      "Menempuh pendidikan akademis dengan fokus pada Desain Grafis, Teori Warna, Komposisi Visual, dan Multimedia Digital. Mengasah disiplin teknis dalam perancangan layout dan software industri kreatif.",
    highlights: [
      "Design Thinking & Visual Communication",
      "Digital Typography & Composition",
      "Multimedia Project Capstone",
    ],
    image: "/images/kurio/myupn.webp",
    imageAlt: "Academic Journey at UPN Veteran",
  },
  {
    id: "wp-1",
    waypointNumber: "WAYPOINT I",
    period: "2020 — 2022",
    role: "Digital Art Contributor & Community Showcase",
    organization: "GoPaint Creative Collective",
    category: "organization",
    categoryLabel: "COMMUNITY • ART COLLECTIVE",
    categoryColor: "#f97316",
    summary:
      "Aktif berpartisipasi dalam pameran seni digital kolektif, workshop ilustrasi, dan kompetisi desain online. Membangun fondasi teknik pewarnaan digital sel-shading dan soft-shading menggunakan Ibis Paint X.",
    highlights: [
      "Digital Illustration Showcase",
      "Community Speedpaint Finalist",
      "Ibis Paint X Mastery Workshops",
    ],
    image: "/images/kurio/gopaint.webp",
    imageAlt: "GoPaint Digital Art Exhibition",
  },
];

const FILTER_OPTIONS: { id: JourneyCategory; label: string }[] = [
  { id: "all", label: "All Waypoints (5)" },
  { id: "milestone", label: "Milestones" },
  { id: "works", label: "Creative Works" },
  { id: "education", label: "Education" },
  { id: "organization", label: "Community" },
];

export function JourneyScene({ isActive, onNavigate, embedded = false }: JourneySceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedFilter, setSelectedFilter] = useState<JourneyCategory>("all");

  useEffect(() => {
    if (isActive && containerRef.current) {
      journeyAnimation.enter(containerRef.current);
    }
  }, [isActive, selectedFilter]);

  const filteredWaypoints =
    selectedFilter === "all"
      ? WAYPOINTS
      : WAYPOINTS.filter((wp) => wp.category === selectedFilter);

  return (
    <div ref={containerRef} className={styles.container + (embedded ? " " + styles.embedded : "")}>
      <section className={styles.chapterHero} aria-label="Expedition route entrance">
        <div className={styles.heroCopy}>
          <span className={styles.heroEyebrow}>BALAI JEJAK · PENGALAMAN KURIO</span>
          <SceneTitle
            align="left"
            chapter="CHAPTER III • EXPEDITION ROUTE"
            title="The Journey"
            subtitle="Follow the moments that shaped Kurio, from the first community showcase to an independent creative studio."
            className={styles.heroTitle}
          />
          <div className={styles.heroActions}>
            <GameButton
              variant="primary"
              size="md"
              onClick={() => document.getElementById("journey-route")?.scrollIntoView({ behavior: "smooth" })}
            >
              Trace the route ↓
            </GameButton>
            {!embedded && <GameButton variant="secondary" size="md" onClick={() => onNavigate?.("home")}>
              ← Keluar Balai Jejak
            </GameButton>}
          </div>
        </div>
        <div className={`${styles.heroMarker} kenney-border-tab`} aria-hidden="true">
          <span>01 / 05</span>
          <span>BALAI JEJAK</span>
        </div>
      </section>

      <div id="journey-route" className={styles.routeContent}>
        <div className={styles.routeHeading}>
          <span>THE ROUTE</span>
          <p>Choose a trail or follow every waypoint.</p>
        </div>
        <DecorativeDivider motif="crystal" size="sm" useKenneyAsset={true} />

      {/* Interactive Category Filter Pills */}
      <div className={styles.filterBar}>
        <span className="text-micro font-display text-[var(--color-accent-gold)] uppercase tracking-widest mr-2 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-accent-gold)]" />
          Filter Route:
        </span>
        {FILTER_OPTIONS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setSelectedFilter(f.id)}
            className={`${styles.filterPill} ${
              selectedFilter === f.id ? styles.filterPillActive : ""
            }`}
          >
            <span className="relative z-[1]">{f.label}</span>
          </button>
        ))}
      </div>

      {/* Waypoint Timeline Map Track */}
      <div className={styles.timeline}>
        {/* Continuous Celestial Starlight Route Line */}
        <div className={styles.timelineLine} />

        {filteredWaypoints.map((wp, idx) => {
          const isLeft = idx % 2 === 0;

          return (
            <div
              key={wp.id}
              data-animate="journey-node"
              className={`${styles.timelineItem} ${
                isLeft ? styles.timelineItemLeft : styles.timelineItemRight
              }`}
            >
              {/* Luminous Diamond Waypoint Node */}
              <div className={styles.nodeDiamond} />

              {/* Waypoint Card Frame */}
              <FantasyFrame model="scroll" useKenneyBorder={false} corners={false} innerStroke={false} className={styles.waypointFrame}>
                {/* Header Row: Waypoint badge & Period */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--color-border-subtle)] mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-micro font-display text-[var(--color-text-muted)] tracking-wider">
                      {wp.waypointNumber}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded-[var(--radius-subtle)] text-micro font-display uppercase tracking-widest border"
                      style={{
                        borderColor: wp.categoryColor,
                        color: wp.categoryColor,
                        backgroundColor: "rgba(13, 22, 36, 0.8)",
                      }}
                    >
                      {wp.categoryLabel}
                    </span>
                  </div>

                  <span className="text-micro font-display text-[var(--color-accent-gold)] tracking-widest uppercase font-semibold">
                    {wp.period}
                  </span>
                </div>

                {/* Role Title & Organization */}
                <h3 className="text-h3 font-display text-[var(--color-text-primary)] font-semibold mb-1">
                  {wp.role}
                </h3>
                <div className="text-small font-display text-[var(--color-accent-gold-light)] mb-3 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-accent-gold)]" />
                  <span>{wp.organization}</span>
                </div>

                {/* Optional Attached Artwork Thumbnail */}
                {wp.image && (
                  <div className="relative w-full h-40 my-3 rounded-[var(--radius-panel)] overflow-hidden border border-[var(--color-border-subtle)] bg-[#0b101c] group">
                    <Image
                      src={wp.image}
                      alt={wp.imageAlt || wp.role}
                      width={480}
                      height={200}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b101c]/80 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-2 left-3 text-micro font-display text-white/90 tracking-wider">
                      ✦ {wp.imageAlt}
                    </div>
                  </div>
                )}

                {/* Narrative Summary */}
                <p className="text-small text-[var(--color-text-secondary)] leading-relaxed mb-4">
                  {wp.summary}
                </p>

                {/* Highlights Bullet Tags */}
                <div className="flex flex-wrap gap-2 pt-3 border-t border-[var(--color-border-subtle)]">
                  {wp.highlights.map((h) => (
                    <span
                      key={h}
                      className="px-2.5 py-1 text-micro rounded-[var(--radius-subtle)] bg-[#0e192a]/80 border border-[var(--color-border-subtle)] text-[var(--color-text-muted)]"
                    >
                      ✦ {h}
                    </span>
                  ))}
                </div>
              </FantasyFrame>
            </div>
          );
        })}
      </div>

      {/* Footer Navigation CTA */}
      <div className="mt-12 text-center flex flex-col items-center gap-4">
        <DecorativeDivider motif="crystal" size="lg" useKenneyAsset={true} />

        <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
          <GameButton
            variant="secondary"
            size="md"
            onClick={() => onNavigate?.("profile")}
          >
            ← Review Character Dossier
          </GameButton>

          <GameButton
            variant="primary"
            size="md"
            onClick={() => onNavigate?.("works")}
            rightIcon={<span>✦</span>}
          >
            Enter Masterpiece Vault →
          </GameButton>
        </div>
      </div>
      </div>
    </div>
  );
}
