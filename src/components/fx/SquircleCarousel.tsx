"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, CaretLeft, CaretRight, CornersOut } from "@phosphor-icons/react";
import { EventModal } from "@/components/ui/EventModal";
import { getProjectBySlug } from "@/data/projects";
import { getProjectDestination } from "@/lib/projectLinks";
import type { SceneId } from "@/types/scene";

const PROJECT_SPOTLIGHTS = ["clara", "arcana-ptpn", "elibrary-lms"].flatMap((slug) => {
  const project = getProjectBySlug(slug);
  return project ? [{
    id: project.slug,
    title: project.title,
    category: project.category,
    image: project.coverImage,
    description: project.subtitle,
    landscape: true,
  }] : [];
});

const WORKS = [
  {
    id: "destiny-realms",
    title: "Destiny Realms",
    category: "Pengembangan Gim",
    image: "/images/portfolio/destiny-realms-menu.webp",
    description: "Dunia fantasi orisinal di Godot 4 dengan cerita prolog Werdonia dan pertarungan giliran.",
    landscape: true,
  },
  {
    id: "dear-tomorrow",
    title: "Dear, Tomorrow",
    category: "Pengembangan Gim 3D",
    image: "/images/projects/dear-tomorrow.svg",
    description: "Gim cozy 3D life simulation dan narrative RPG berlatar desa SumurSembilan di Godot 4.7.",
    landscape: true,
  },
  {
    id: "kurio-studio",
    title: "Kurio Studio",
    category: "Aplikasi Web",
    image: "/images/projects/kurio-studio.svg",
    description: "Toolkit web kreatif langsung di browser untuk konversi, kompresi, dan penataan aset plus AI.",
    landscape: true,
  },
  {
    id: "genbi-hub",
    title: "GenBI-Hub",
    category: "Aplikasi Web & CMS",
    image: "/images/projects/genbi-hub.svg",
    description: "Portal resmi dan CMS GenBI UPN \"Veteran\" Jawa Timur berbasis Next.js 15, React 19, dan Prisma.",
    landscape: true,
  },
  ...PROJECT_SPOTLIGHTS,
  {
    id: "silatara",
    title: "SILATARA",
    category: "Kecerdasan Buatan & Budaya",
    image: "/images/projects/silatara.svg",
    description: "Akademi pencak silat Nusantara dengan kamera deteksi skeleton Web Worker MediaPipe.",
    landscape: true,
  },
  {
    id: "lingoland",
    title: "Lingoland",
    category: "Gim Edukasi 3D Web",
    image: "/images/projects/lingoland.svg",
    description: "Dunia virtual 3D latihan speaking bahasa Inggris bersama avatar, Mini Home, dan Social Plaza Supabase.",
    landscape: true,
  },
  {
    id: "unmei",
    title: "Unmei",
    category: "Ilustrasi Sinematik",
    image: "/images/kurio/unmei.webp",
    description: "Karakter dan langit kosmik bertemu dalam satu cerita tentang cahaya, ruang, dan emosi.",
    landscape: false,
  },
  {
    id: "takashi",
    title: "Takashi",
    category: "Desain Karakter",
    image: "/images/kurio/takashi.webp",
    description: "Gestur dinamis, siluet kuat, dan warna berani untuk sosok pengembara orisinal.",
    landscape: false,
  },
] as const;

export interface SquircleCarouselProps {
  reducedMotion?: boolean;
  onNavigate?: (scene: SceneId) => void;
}

export function SquircleCarousel({ reducedMotion = false }: SquircleCarouselProps) {
  const [active, setActive] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const systemReduced = useReducedMotion();
  const minimal = reducedMotion || systemReduced;
  const dragged = useRef(false);
  const router = useRouter();
  const total = WORKS.length;
  const item = WORKS[active];
  const destination = getProjectDestination(item.id);
  const go = (index: number) => setActive((index + total) % total);

  return (
    <section className="studio-showcase" aria-label="Etalase karya pilihan" aria-roledescription="karusel">
      <motion.div
        className="studio-coverflow"
        tabIndex={0}
        role="group"
        aria-label="Gunakan panah kiri dan kanan untuk memilih karya"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            go(active + (event.key === "ArrowLeft" ? -1 : 1));
          }
          if (event.key === "Home" || event.key === "End") {
            event.preventDefault();
            setActive(event.key === "Home" ? 0 : total - 1);
          }
        }}
        drag={minimal ? false : "x"}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.08}
        onDragStart={() => {
          dragged.current = true;
        }}
        onDragEnd={(_event, info) => {
          if (info.offset.x < -45 || info.velocity.x < -450) go(active + 1);
          if (info.offset.x > 45 || info.velocity.x > 450) go(active - 1);
          requestAnimationFrame(() => {
            dragged.current = false;
          });
        }}
      >
        {WORKS.map((work, index) => {
          let offset = index - active;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;
          if (Math.abs(offset) > 1) return null;
          const selected = offset === 0;
          return (
            <motion.button
              key={work.id}
              type="button"
              className={`studio-coverflow-item ${selected ? "is-selected" : ""}`}
              style={{ zIndex: selected ? 3 : 1 }}
              initial={false}
              animate={{
                x: offset * 156,
                z: minimal ? 0 : -Math.abs(offset) * 70,
                rotateY: minimal ? 0 : offset * -20,
                scale: selected ? 1 : 0.8,
                opacity: selected ? 1 : 0.56,
              }}
              transition={minimal ? { duration: 0 } : { type: "spring", stiffness: 240, damping: 28, mass: 0.85 }}
              tabIndex={selected ? 0 : -1}
              onClick={() => {
                if (!dragged.current) {
                  if (selected) setPreviewOpen(true);
                  else setActive(index);
                }
              }}
              aria-label={selected ? `Pratinjau ${work.title}` : `Pilih ${work.title}`}
            >
              <Image
                src={work.image}
                alt={work.title}
                fill
                loading="eager"
                unoptimized={work.image.endsWith(".svg")}
                sizes="(max-width: 640px) 140px, 160px"
                className="object-contain"
                draggable={false}
              />
              <span aria-hidden="true" className="studio-squircle-rim" />
            </motion.button>
          );
        })}
      </motion.div>

      <div className="studio-showcase-meta">
        <div className="studio-showcase-top">
          <span className="studio-eyebrow">Etalase Pilihan</span>
          <span className="studio-showcase-count">
            {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>

        <div className="studio-showcase-caption" aria-live="polite" aria-atomic="true">
          <span className="text-[11px] font-semibold text-[var(--color-accent-interactive)]">
            {item.category}
          </span>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>

        <div className="studio-showcase-controls">
          <div className="studio-showcase-navgroup">
            <button
              className="studio-icon-button liquid-glass"
              type="button"
              onClick={() => go(active - 1)}
              aria-label="Karya sebelumnya"
            >
              <CaretLeft size={16} aria-hidden="true" />
            </button>
            <div className="studio-showcase-pages" aria-label="Pilih karya">
              {WORKS.map((work, index) => (
                <button
                  key={work.id}
                  type="button"
                  aria-label={work.title}
                  aria-pressed={index === active}
                  onClick={() => setActive(index)}
                >
                  {String(index + 1).padStart(2, "0")}
                </button>
              ))}
            </div>
            <button
              className="studio-icon-button liquid-glass"
              type="button"
              onClick={() => go(active + 1)}
              aria-label="Karya berikutnya"
            >
              <CaretRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              className="studio-preview-button"
              type="button"
              onClick={() => setPreviewOpen(true)}
            >
              <CornersOut size={14} aria-hidden="true" /> Pratinjau
            </button>
            <Link
              href={destination.href}
              className="bento-chip-btn bento-chip-btn-primary"
            >
              {destination.label} <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <EventModal
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title={item.title}
        category={item.category}
        subtitle={item.description}
        confirmText={destination.label}
        onConfirm={() => {
          setPreviewOpen(false);
          if (destination.external) window.location.assign(destination.href);
          else router.push(destination.href);
        }}
      >
        <div className="studio-preview-art" data-kind={item.landscape ? "landscape" : "portrait"}>
          <Image
            src={item.image}
            alt={item.title}
            fill
            unoptimized={item.image.endsWith(".svg")}
            sizes="(max-width: 640px) 90vw, 640px"
            className="object-contain"
          />
        </div>
      </EventModal>
    </section>
  );
}
