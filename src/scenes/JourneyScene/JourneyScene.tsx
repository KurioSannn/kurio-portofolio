"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { SceneProps } from "@/types/scene";
import { SceneTitle, FantasyFrame, DecorativeDivider, GameButton } from "@/components/ui";
import { journeyAnimation } from "./animation";
import styles from "./JourneyScene.module.css";

type JourneyCategory = "all" | "milestone" | "works" | "education" | "organization";

interface JourneyWaypoint {
  id: string;
  waypointNumber: string;
  period: string;
  role: string;
  organization: string;
  category: JourneyCategory;
  categoryLabel: string;
  summary: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
}

const WAYPOINTS: JourneyWaypoint[] = [
  {
    id: "wp-5",
    waypointNumber: "05",
    period: "2024 sampai Sekarang",
    role: "Pengarah Seni dan Komisi Ilustrasi",
    organization: "Kurio Creative Studio",
    category: "milestone",
    categoryLabel: "Tonggak Studio",
    summary:
      "Mendirikan dan mengembangkan Kurio Studio sebagai entitas komisi ilustrasi dan desain grafis independen. Memproduksi lebih dari 50 karya visual karakter anime, key visual, dan identitas merek komersial untuk klien lokal dan internasional.",
    highlights: [
      "50+ Karya Visual Klien Selesai",
      "Spesialisasi Ilustrasi Karakter Anime",
      "Alur Komisi Web Langsung",
    ],
    image: "/images/kurio/PORTO.webp",
    imageAlt: "Potret Kurio Studio",
  },
  {
    id: "wp-4",
    waypointNumber: "04",
    period: "2023 sampai 2024",
    role: "Perancang Visual dan Seniman Karakter",
    organization: "Grinbuds dan Donyard",
    category: "works",
    categoryLabel: "Karya Merek",
    summary:
      "Merancang konsep karakter maskot Grinbuds dan identitas visual Donyard. Mengembangkan set karakter orisinal, kemasan produk kreatif, dan materi promosi digital dengan konsistensi visual tinggi.",
    highlights: [
      "Desain Maskot dan Lembar Ekspresi",
      "Tata Letak Kemasan Produk Kreatif",
      "Visual Utama Promosi",
    ],
    image: "/images/kurio/grinbuds.webp",
    imageAlt: "Desain Maskot Grinbuds",
  },
  {
    id: "wp-3",
    waypointNumber: "03",
    period: "2022 sampai 2023",
    role: "Perancang Konsep dan Ilustrator Utama",
    organization: "Proyek Visual Nusatales",
    category: "works",
    categoryLabel: "Karya Cerita",
    summary:
      "Merancang aset visual cerita dan ilustrasi latar belakang untuk proyek Nusatales. Mengintegrasikan elemen folklor nusantara ke dalam estetika anime modern dengan atmosfer pencahayaan yang mendalam.",
    highlights: [
      "Seni Latar Lingkungan Penuh",
      "Konsep Karakter dan Kostum",
      "Komposisi Adegan Naratif",
    ],
    image: "/images/kurio/nusatales.webp",
    imageAlt: "Visual Cerita Nusatales",
  },
  {
    id: "wp-2",
    waypointNumber: "02",
    period: "2021 sampai 2023",
    role: "Studi Sarjana Media Visual",
    organization: "Universitas Pembangunan Nasional Veteran",
    category: "education",
    categoryLabel: "Pendidikan",
    summary:
      "Menempuh pendidikan akademis dengan fokus pada Desain Grafis, Teori Warna, Komposisi Visual, dan Multimedia Digital. Mengasah disiplin teknis dalam perancangan layout dan perangkat lunak industri kreatif.",
    highlights: [
      "Pemikiran Desain dan Komunikasi Visual",
      "Tipografi Digital dan Komposisi",
      "Proyek Multimedia Terpadu",
    ],
    image: "/images/kurio/myupn.webp",
    imageAlt: "Perjalanan Akademis di UPN Veteran",
  },
  {
    id: "wp-1",
    waypointNumber: "01",
    period: "2020 sampai 2022",
    role: "Kontributor Seni Digital dan Pameran Komunitas",
    organization: "Kolektif Kreatif GoPaint",
    category: "organization",
    categoryLabel: "Komunitas Seni",
    summary:
      "Aktif berpartisipasi dalam pameran seni digital kolektif, lokakarya ilustrasi, dan kompetisi desain daring. Membangun fondasi teknik pewarnaan digital sel-shading dan soft-shading menggunakan Ibis Paint X.",
    highlights: [
      "Pameran Ilustrasi Digital",
      "Finalis Speedpaint Komunitas",
      "Lokakarya Ibis Paint X",
    ],
    image: "/images/kurio/gopaint.webp",
    imageAlt: "Pameran Seni Digital GoPaint",
  },
];

const FILTER_OPTIONS: { id: JourneyCategory; label: string }[] = [
  { id: "all", label: "Semua (5)" },
  { id: "milestone", label: "Studio" },
  { id: "works", label: "Karya Kreatif" },
  { id: "education", label: "Pendidikan" },
  { id: "organization", label: "Komunitas" },
];

export function JourneyScene({ isActive, onNavigate }: SceneProps) {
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
    <div ref={containerRef} className={styles.container}>
      <div className={`${styles.heroCard} ios-glass-elevated`}>
        <div className={styles.heroCopy}>
          <SceneTitle
            align="left"
            chapter="02 Pengalaman"
            title="Jejak Perjalanan"
            subtitle="Ikuti tonggak kreatif yang membentuk Kurio, dari pameran komunitas digital hingga memimpin studio kreatif independen."
          />
          <div className={styles.heroActions}>
            <GameButton
              variant="primary"
              size="md"
              onClick={() => document.getElementById("journey-route")?.scrollIntoView({ behavior: "smooth" })}
            >
              Lihat Linimasa ↓
            </GameButton>
            <GameButton variant="secondary" size="md" onClick={() => onNavigate?.("home")}>
              ← Kembali ke Beranda
            </GameButton>
          </div>
        </div>
        <div className={styles.heroStatCard}>
          <strong>2020 hingga 2026</strong>
          <span>5 Babak Kreatif</span>
        </div>
      </div>

      <div id="journey-route" className={styles.routeContent}>
        <div className={styles.filterBar}>
          <span className="text-xs font-semibold text-[#0066cc] mr-1">Kategori:</span>
          {FILTER_OPTIONS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setSelectedFilter(f.id)}
              aria-pressed={selectedFilter === f.id}
              className={`${styles.filterPill} ${
                selectedFilter === f.id ? styles.filterPillActive : ""
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className={styles.timeline}>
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
                <div className={styles.nodeDot} />

                <FantasyFrame className={`${styles.waypointFrame} ios-surface-solid ios-card-hover`}>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-900/[0.08] mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-500">
                        #{wp.waypointNumber}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-[0.06em] text-[#0066cc]">
                        {wp.categoryLabel}
                      </span>
                    </div>

                    <span className="text-xs font-semibold text-[#0066cc]">
                      {wp.period}
                    </span>
                  </div>

                  <h3 className="text-h3 font-display text-[#0b1220] mb-1">
                    {wp.role}
                  </h3>
                  <div className="text-small font-semibold text-slate-700 mb-3">
                    {wp.organization}
                  </div>

                  {wp.image && (
                    <div className="relative w-full h-44 my-3 rounded-[16px] overflow-hidden border border-slate-900/[0.08] bg-slate-100 group">
                      <Image
                        src={wp.image}
                        alt={wp.imageAlt || wp.role}
                        width={480}
                        height={200}
                        className="w-full h-full object-contain object-center transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                  )}

                  <p className="text-small text-slate-600 leading-relaxed mb-4">
                    {wp.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-900/[0.08]">
                    {wp.highlights.map((h) => (
                      <span
                        key={h}
                        className="px-2.5 py-1 text-[11px] font-medium rounded-full bg-slate-100 border border-slate-900/[0.07] text-slate-700"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </FantasyFrame>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center flex flex-col items-center gap-4">
          <DecorativeDivider size="lg" />

          <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
            <GameButton variant="secondary" size="md" onClick={() => onNavigate?.("profile")}>
              ← Profil
            </GameButton>

            <GameButton
              variant="primary"
              size="md"
              onClick={() => onNavigate?.("works")}
              rightIcon={<span>→</span>}
            >
              Jelajahi Karya
            </GameButton>
          </div>
        </div>
      </div>
    </div>
  );
}
