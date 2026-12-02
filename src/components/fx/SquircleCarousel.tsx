"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { CaretLeft, CaretRight, CornersOut } from "@phosphor-icons/react";
import { EventModal } from "@/components/ui/EventModal";
import type { SceneId } from "@/types/scene";

const WORKS = [
  { id: "destiny-realms", title: "Destiny Realms", category: "Pengembangan gim", image: "/images/portfolio/destiny-realms-menu.png", description: "Sebuah dunia fantasi, dibangun dengan Godot. Jelajahi Werdonia, cerita orisinal, dan pertarungan taktis.", fit: "contain" },
  { id: "unmei", title: "Unmei", category: "Ilustrasi sinematik", image: "/images/kurio/unmei.webp", description: "Karakter dan langit kosmik bertemu dalam satu cerita tentang cahaya, ruang, dan emosi.", fit: "contain" },
  { id: "takashi", title: "Takashi", category: "Desain karakter", image: "/images/kurio/takashi.webp", description: "Gestur yang dinamis, siluet yang kuat, dan warna berani untuk seorang pengembara orisinal.", fit: "contain" },
  { id: "nusatales", title: "Nusatales", category: "Narasi visual", image: "/images/kurio/nusatales.webp", description: "Membawa cerita rakyat Nusantara ke dunia visual dengan karakter dan suasana yang hangat.", fit: "contain" },
  { id: "grinbuds", title: "Grinbuds", category: "Merek dan maskot", image: "/images/kurio/grinbuds.webp", description: "Kepribadian yang ceria, dirancang untuk hidup di berbagai bentuk produk dan komunikasi merek.", fit: "contain" },
] as const;

export interface SquircleCarouselProps {
  reducedMotion?: boolean;
  onNavigate?: (scene: SceneId) => void;
}

/**
 * Squircle artwork with the perspective, offset and swipe model adapted from
 * educlopez/smoothui coverflow-carousel (MIT). No autoplay or moving UI text.
 */
export function SquircleCarousel({ reducedMotion = false }: SquircleCarouselProps) {
  const [active, setActive] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const systemReduced = useReducedMotion();
  const minimal = reducedMotion || systemReduced;
  const dragged = useRef(false);
  const router = useRouter();
  const total = WORKS.length;
  const item = WORKS[active];
  const go = (index: number) => setActive((index + total) % total);

  return (
    <section className="studio-showcase" aria-label="Etalase karya pilihan" aria-roledescription="karusel">
      <header className="studio-showcase-header">
        <div><span className="studio-eyebrow">Etalase pilihan</span><h2>Setiap karya, sebuah dunia.</h2></div>
        <span className="studio-showcase-count">Geser untuk menjelajah <span>{String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span></span>
      </header>
      <motion.div
        className="studio-coverflow"
        tabIndex={0}
        role="group"
        aria-label="Gunakan panah kiri dan kanan untuk memilih karya"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault(); go(active + (event.key === "ArrowLeft" ? -1 : 1));
          }
          if (event.key === "Home" || event.key === "End") {
            event.preventDefault(); setActive(event.key === "Home" ? 0 : total - 1);
          }
        }}
        drag={minimal ? false : "x"}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.08}
        onDragStart={() => { dragged.current = true; }}
        onDragEnd={(_event, info) => {
          if (info.offset.x < -45 || info.velocity.x < -450) go(active + 1);
          if (info.offset.x > 45 || info.velocity.x > 450) go(active - 1);
          requestAnimationFrame(() => { dragged.current = false; });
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
              animate={{ x: offset * 272, z: minimal ? 0 : -Math.abs(offset) * 100, rotateY: minimal ? 0 : offset * -22, scale: selected ? 1 : 0.84, opacity: selected ? 1 : 0.56 }}
              transition={minimal ? { duration: 0 } : { type: "spring", stiffness: 230, damping: 29, mass: 0.85 }}
              tabIndex={selected ? 0 : -1}
              onClick={() => { if (!dragged.current) { if (selected) setPreviewOpen(true); else setActive(index); } }}
              aria-label={selected ? `Pratinjau ${work.title}` : `Pilih ${work.title}`}
            >
              <Image src={work.image} alt={work.title} fill loading={selected ? "eager" : "lazy"} sizes="(max-width: 640px) 260px, 320px" className="object-contain" draggable={false} />
              <span aria-hidden="true" className="studio-squircle-rim" />
            </motion.button>
          );
        })}
      </motion.div>
      <div className="studio-showcase-caption" aria-live="polite" aria-atomic="true">
        <span className="studio-eyebrow">{item.category}</span>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
      <div className="studio-showcase-controls">
        <button className="studio-icon-button liquid-glass" type="button" onClick={() => go(active - 1)} aria-label="Karya sebelumnya"><CaretLeft size={20} aria-hidden="true" /></button>
        <div className="studio-showcase-pages" aria-label="Pilih karya">
          {WORKS.map((work, index) => (
            <button key={work.id} type="button" aria-label={work.title} aria-pressed={index === active} onClick={() => setActive(index)}>{String(index + 1).padStart(2, "0")}</button>
          ))}
        </div>
        <button className="studio-icon-button liquid-glass" type="button" onClick={() => go(active + 1)} aria-label="Karya berikutnya"><CaretRight size={20} aria-hidden="true" /></button>
      </div>
      <button className="studio-preview-button liquid-glass" type="button" onClick={() => setPreviewOpen(true)}><CornersOut size={17} aria-hidden="true" /> Pratinjau karya</button>
      <EventModal
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        title={item.title}
        category={item.category}
        subtitle={item.description}
        confirmText="Buka studi kasus"
        onConfirm={() => { setPreviewOpen(false); router.push(`/works/${item.id}`); }}
      >
        <div className="studio-preview-art" data-kind={item.id === "destiny-realms" ? "landscape" : "portrait"}><Image src={item.image} alt={item.title} fill sizes="(max-width: 640px) 90vw, 640px" className="object-contain" /></div>
      </EventModal>
    </section>
  );
}
