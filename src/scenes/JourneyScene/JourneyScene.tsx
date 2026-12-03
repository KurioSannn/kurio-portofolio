"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CaretLeft, CaretRight, VideoCamera } from "@phosphor-icons/react";
import styles from "./JourneyScene.module.css";

type JourneyCategory = "all" | "work" | "milestone" | "education" | "organization";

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
  stack: string[];
  works?: { slug: string; label: string }[];
  media?: { src: string; alt: string };
}

const WAYPOINTS: JourneyWaypoint[] = [
  {
    id: "ptpn",
    waypointNumber: "06",
    period: "2026 - Sekarang",
    role: "Fullstack Developer Intern",
    organization: "BUMN PT Perkebunan Nusantara I Regional 5, Surabaya",
    category: "work",
    categoryLabel: "Magang",
    summary:
      "Mengembangkan ARCANA untuk otomatisasi pencatatan dan distribusi kebun secara real-time. Membangun E-Library & LMS yang menghubungkan koleksi perpustakaan digital dengan alur pembelajaran ala Google Classroom.",
    highlights: ["Pencatatan kebun", "Distribusi real-time", "Perpustakaan dan LMS"],
    stack: ["Pengembangan Fullstack", "Sistem Web"],
    works: [
      { slug: "arcana-ptpn", label: "ARCANA" },
      { slug: "elibrary-lms", label: "E-Library & LMS" },
    ],
    media: { src: "/images/projects/arcana-ptpn.svg", alt: "Poster studi kasus ARCANA PTPN" },
  },
  {
    id: "mijiale",
    waypointNumber: "05",
    period: "2026 - Sekarang",
    role: "IT Support Technician",
    organization: "PT Mijiale Sukses Indonesia, remote, Mojokerto",
    category: "work",
    categoryLabel: "Pekerjaan",
    summary:
      "Mengonfigurasi akses remote CCTV untuk mendukung pemantauan lintas negara dari China. Menangani troubleshooting jaringan, DDNS, port forwarding, dan konektivitas Hikvision untuk menjaga akses CCTV tetap stabil.",
    highlights: ["Akses CCTV dari China", "Troubleshooting jaringan", "Konektivitas Hikvision"],
    stack: ["Hikvision", "DDNS", "Port forwarding"],
  },
  {
    id: "veteran-robotika",
    waypointNumber: "04",
    period: "2026 - Sekarang",
    role: "Kepala Departemen Media Kreatif",
    organization: "Veteran Robotika, UPN \"Veteran\" Jawa Timur",
    category: "organization",
    categoryLabel: "Organisasi",
    summary: "Mengawasi dan memelihara situs web resmi Veteran Robotics sebagai bagian dari kepemimpinan Departemen Media Kreatif.",
    highlights: ["Kepemimpinan media kreatif", "Pemeliharaan situs resmi"],
    stack: ["Web", "Media Kreatif"],
  },
  {
    id: "kompetisi",
    waypointNumber: "03",
    period: "2026",
    role: "Penghargaan Hackathon dan Desain Web",
    organization: "ExplorAItion (Komdigi x Ngalup.co) & HMIF Tour X IT Days",
    category: "milestone",
    categoryLabel: "Kompetisi",
    summary:
      "CLARA meraih Best Innovation Product di Hackathon ExplorAItion. PACUL meraih Juara 1 Lomba Web Design HMIF Tour X IT Days di Universitas Nurtanio Bandung.",
    highlights: ["CLARA: Best Innovation Product", "PACUL: Juara 1 Web Design"],
    stack: ["Next.js", "TypeScript", "UI/UX"],
    works: [
      { slug: "clara", label: "CLARA" },
      { slug: "pacul", label: "PACUL" },
    ],
    media: { src: "/images/projects/clara.svg", alt: "Poster studi kasus CLARA" },
  },
  {
    id: "seleksi-dan-beasiswa",
    waypointNumber: "02",
    period: "2026",
    role: "PMW, INBIS, GenBI & GSA",
    organization: "UPN \"Veteran\" Jawa Timur, Bank Indonesia, Google Student Ambassador",
    category: "milestone",
    categoryLabel: "Seleksi & Beasiswa",
    summary:
      "NusaTales dan LINGOLAND lolos seleksi PMW dan INBIS UPNVJT. Menerima Beasiswa GenBI Bank Indonesia 2026, mengembangkan COMPRO GENBI, dan masuk GSA 2026 Top 100.",
    highlights: ["Lolos PMW & INBIS UPNVJT", "Beasiswa GenBI BI 2026", "GSA 2026 Top 100"],
    stack: ["UI/UX", "Frontend", "CMS"],
    works: [
      { slug: "nusatales", label: "NusaTales" },
      { slug: "lingoland", label: "LINGOLAND" },
      { slug: "genbi-hub", label: "COMPRO GENBI" },
    ],
    media: { src: "/images/projects/genbi-hub.svg", alt: "Poster portal dan CMS COMPRO GENBI" },
  },
  {
    id: "informatika",
    waypointNumber: "01",
    period: "2024 - Sekarang",
    role: "Mahasiswa S-1 Informatika",
    organization: "UPN \"Veteran\" Jawa Timur",
    category: "education",
    categoryLabel: "Pendidikan",
    summary:
      "Menempuh studi Informatika sambil mengembangkan keterampilan desain UI/UX, Web & AI, dan pembuatan gim. Proyek pribadi meliputi Kurio Studio Toolkit dan Dear, Tomorrow., gim 3D cozy berbasis Godot Engine tentang keseharian anak SMA dengan nuansa budaya Indonesia dan Jepang.",
    highlights: ["S-1 Informatika", "Kurio Studio Toolkit", "Dear, Tomorrow."],
    stack: ["Figma", "TypeScript", "Godot 4"],
    works: [
      { slug: "kurio-studio", label: "Kurio Studio Toolkit" },
      { slug: "dear-tomorrow", label: "Dear, Tomorrow." },
    ],
    media: { src: "/images/projects/dear-tomorrow.svg", alt: "Poster gim 3D Dear, Tomorrow." },
  },
];

const FILTER_OPTIONS: { id: JourneyCategory; label: string }[] = [
  { id: "all", label: `Semua (${WAYPOINTS.length})` },
  { id: "work", label: "Karier" },
  { id: "milestone", label: "Prestasi" },
  { id: "education", label: "Pendidikan" },
  { id: "organization", label: "Organisasi" },
];

export function JourneyScene() {
  const [selectedFilter, setSelectedFilter] = useState<JourneyCategory>("all");
  const [selectedId, setSelectedId] = useState<string>(WAYPOINTS[0].id);

  const filteredWaypoints = useMemo(
    () =>
      selectedFilter === "all"
        ? WAYPOINTS
        : WAYPOINTS.filter((wp) => wp.category === selectedFilter),
    [selectedFilter]
  );

  const activeIndex = Math.max(
    0,
    filteredWaypoints.findIndex((wp) => wp.id === selectedId)
  );
  const activeWp = filteredWaypoints[activeIndex] ?? WAYPOINTS[0];

  const handleFilterChange = (category: JourneyCategory) => {
    setSelectedFilter(category);
    const list = category === "all" ? WAYPOINTS : WAYPOINTS.filter((wp) => wp.category === category);
    if (list[0]) {
      setSelectedId(list[0].id);
    }
  };

  const stepChapter = (delta: number) => {
    if (filteredWaypoints.length === 0) return;
    const nextIdx = (activeIndex + delta + filteredWaypoints.length) % filteredWaypoints.length;
    setSelectedId(filteredWaypoints[nextIdx].id);
  };

  return (
    <div className="bento-shell">
      <header className="bento-tile bento-strip-header">
        <div className="bento-strip-title-group">
          <h1>Jejak Perjalanan</h1>
          <p>Pendidikan, pengalaman kerja, dan pencapaian.</p>
        </div>
      </header>

      <div className={styles.bentoGrid}>
        <section
          className="bento-tile p-3.5 flex flex-col justify-between gap-3"
          aria-label={`Indeks ${WAYPOINTS.length} Babak Perjalanan`}
        >
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className={styles.filterBar} role="group" aria-label="Filter kategori babak">
                {FILTER_OPTIONS.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => handleFilterChange(f.id)}
                    aria-pressed={selectedFilter === f.id}
                    className={`${styles.filterPill} ${
                      selectedFilter === f.id ? styles.filterPillActive : ""
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.chapterList}>
              {filteredWaypoints.map((wp) => {
                const selected = wp.id === activeWp.id;
                return (
                  <button
                    key={wp.id}
                    type="button"
                    onClick={() => setSelectedId(wp.id)}
                    aria-pressed={selected}
                    className={`${styles.chapterBtn} ${selected ? styles.chapterBtnActive : ""}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[11px] font-bold text-[var(--color-accent-interactive)] shrink-0">
                          #{wp.waypointNumber}
                        </span>
                        <span className="text-[11px] font-medium text-[var(--color-text-muted)] truncate">
                          {wp.categoryLabel}
                        </span>
                      </div>
                      <span className="text-[11px] font-semibold text-[var(--color-accent-interactive)] shrink-0">
                        {wp.period}
                      </span>
                    </div>

                    <div className="mt-0.5 text-[13px] font-bold text-[var(--color-text-primary)] line-clamp-1">
                      {wp.role}
                    </div>
                    <div className="text-[11px] text-[var(--color-text-secondary)] line-clamp-1">
                      {wp.organization}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--color-border-subtle)]">
            <button
              type="button"
              onClick={() => stepChapter(-1)}
              className="bento-chip-btn"
              aria-label="Babak sebelumnya"
            >
              <CaretLeft size={14} weight="bold" aria-hidden="true" /> Sebelumnya
            </button>
            <span className="text-[11.5px] font-semibold text-[var(--color-text-muted)] tabular-nums">
              Babak {activeWp.waypointNumber} / {String(WAYPOINTS.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => stepChapter(1)}
              className="bento-chip-btn"
              aria-label="Babak berikutnya"
            >
              Berikutnya <CaretRight size={14} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </section>

        <article
          className="bento-tile bento-tile-accent p-4 flex flex-col justify-between gap-3"
          aria-live="polite"
        >
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--color-border-subtle)]">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full bg-[var(--color-cta-bg)] text-[var(--color-cta-text)] text-[11px] font-bold">
                  Babak #{activeWp.waypointNumber}
                </span>
                <span className="text-[11.5px] font-bold uppercase tracking-[0.06em] text-[var(--color-accent-interactive)]">
                  {activeWp.categoryLabel}
                </span>
              </div>
              <span className="text-[12px] font-semibold text-[var(--color-accent-interactive)]">
                {activeWp.period}
              </span>
            </div>

            {activeWp.media ? (
              <div className={styles.spotlightMedia}>
                <Image
                  src={activeWp.media.src}
                  alt={activeWp.media.alt}
                  fill
                  unoptimized={activeWp.media.src.endsWith(".svg")}
                  sizes="(max-width: 1024px) 100vw, 630px"
                  className="object-contain object-center p-1"
                  loading="eager"
                />
              </div>
            ) : activeWp.id === "mijiale" && (
              <div className={styles.spotlightMedia}>
                <VideoCamera size={56} weight="duotone" aria-hidden="true" />
              </div>
            )}

            <div>
              <h2 className="text-[19px] sm:text-[21px] font-bold leading-snug tracking-tight text-[var(--color-text-primary)]">
                {activeWp.role}
              </h2>
              <p className="text-[12.5px] font-semibold text-[var(--color-accent-interactive)] mt-0.5">
                {activeWp.organization}
              </p>
              <p className="mt-2 text-[13px] text-[var(--color-text-secondary)] leading-relaxed">
                {activeWp.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
              {activeWp.highlights.map((item) => (
                <div
                  key={item}
                  className="px-2.5 py-2 rounded-[12px] bg-[var(--color-bg-subpanel)] border border-[var(--color-border-subtle)] text-[11.5px] font-semibold text-[var(--color-text-primary)] leading-snug"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[var(--color-border-subtle)]">
            <div className="flex flex-wrap gap-1.5">
              {activeWp.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-0.5 text-[11px] font-medium rounded-full bg-[var(--color-bg-chip)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {activeWp.works && (
              <div className="flex flex-wrap gap-1.5">
                {activeWp.works.map(({ slug, label }) => (
                  <Link href={`/works/${slug}`} className="bento-chip-btn" key={slug}>
                    {label} <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
