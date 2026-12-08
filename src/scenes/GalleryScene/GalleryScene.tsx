"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import styles from "./GalleryScene.module.css";

interface GalleryArtwork {
  id: string;
  title: string;
  year: string;
  category: "masterpiece" | "character" | "branding" | "design";
  categoryLabel: string;
  tools: string;
  image: string;
  bentoSpan?: "tall" | "wide";
  description: string;
}

const GALLERY_ITEMS: GalleryArtwork[] = [
  {
    id: "art-unmei",
    title: "Unmei: Takdir di Cakrawala Astral",
    year: "2024",
    category: "masterpiece",
    categoryLabel: "Ilustrasi Penuh",
    tools: "Ibis Paint X / Photoshop",
    image: "/images/kurio/unmei.webp",
    bentoSpan: "tall",
    description:
      "Karya ilustrasi skala penuh berlatar langit malam kosmik dan reruntuhan kristal purba dengan pencahayaan sinematik mendalam.",
  },
  {
    id: "art-takashi",
    title: "Takashi: Pengembara Angin Merah",
    year: "2024",
    category: "character",
    categoryLabel: "Seni Karakter",
    tools: "Ibis Paint X / Clip Studio",
    image: "/images/kurio/takashi.webp",
    description:
      "Desain karakter anime orisinal petualang bernuansa Jepang modern dengan gestur aksi dinamis dan palet warna merah-emas yang berani.",
  },
  {
    id: "art-kurio",
    title: "Persona Kurio: Perajin Api Langit",
    year: "2024",
    category: "character",
    categoryLabel: "Seni Karakter",
    tools: "Ibis Paint X / Clip Studio",
    image: "/images/kurio/kurioSannn.webp",
    description:
      "Ilustrasi karakter persona Kurio sebagai kreator visual berbalut jubah hangat dan tata cahaya lembut.",
  },
  {
    id: "art-porto",
    title: "Potret Kreator Kurio Studio",
    year: "2024",
    category: "masterpiece",
    categoryLabel: "Potret Studio",
    tools: "Clip Studio / Photoshop",
    image: "/images/kurio/PORTO.webp",
    description:
      "Dokumentasi resmi kreator di balik Kurio Studio dalam pengerjaan proyek gim dan ilustrasi.",
  },
  {
    id: "art-nusatales",
    title: "Nusatales: Cerita Rakyat Nusantara",
    year: "2023",
    category: "masterpiece",
    categoryLabel: "Narasi Visual",
    tools: "Ibis Paint X / Figma",
    image: "/images/kurio/nusatales.webp",
    bentoSpan: "wide",
    description:
      "Aset visual cerita visual novel yang memadukan keindahan budaya tradisional kepulauan nusantara dengan estetika anime kontemporer.",
  },
  {
    id: "art-design",
    title: "Desain Komersial dan Tipografi",
    year: "2024",
    category: "design",
    categoryLabel: "Desain Komersial",
    tools: "Photoshop / Illustrator / Figma",
    image: "/images/kurio/design.webp",
    description:
      "Koleksi perancangan grafis komersial meliputi poster acara, logo visual, dan penataan tipografi display modern.",
  },
  {
    id: "art-grinbuds",
    title: "Grinbuds: Maskot dan Ekspresi",
    year: "2023",
    category: "branding",
    categoryLabel: "Merek dan Maskot",
    tools: "Ibis Paint X / Illustrator",
    image: "/images/kurio/grinbuds.webp",
    description:
      "Perancangan karakter maskot ceria dan lembar model ekspresi yang serbaguna untuk kemasan produk, stiker, dan apparel.",
  },
  {
    id: "art-myupn",
    title: "Perjalanan Akademis di UPN",
    year: "2023",
    category: "design",
    categoryLabel: "Studi Akademis",
    tools: "Desain Grafis / Tipografi",
    image: "/images/kurio/myupn.webp",
    description:
      "Karya dokumentasi visual dan perancangan media komunikasi visual selama menempuh studi sarjana desain grafis dan multimedia.",
  },
  {
    id: "art-gopaint",
    title: "Pameran Seni Digital GoPaint",
    year: "2022",
    category: "character",
    categoryLabel: "Seni Komunitas",
    tools: "Ibis Paint X",
    image: "/images/kurio/gopaint.webp",
    description:
      "Karya partisipasi speedpaint challenge dan pameran komunitas seni digital yang mengeksplorasi teknik sel-shading.",
  },
  {
    id: "art-donyard",
    title: "Donyard: Koleksi Seni Pop",
    year: "2024",
    category: "branding",
    categoryLabel: "Seni Produk Kreatif",
    tools: "Illustrator / Separasi Warna",
    image: "/images/kurio/donyard.webp",
    description:
      "Vektor garis tebal pop-art untuk aplikasi produk kreatif sablon, bordir, dan grafis streetwear independen.",
  },
];

type CategoryFilter = "all" | "masterpiece" | "character" | "branding" | "design";

export function GalleryScene() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(
    () =>
      selectedCategory === "all"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === selectedCategory),
    [selectedCategory]
  );

  const slides = useMemo(
    () => filteredItems.map((item) => ({ src: item.image, alt: item.title })),
    [filteredItems]
  );

  return (
    <div className="bento-shell">
      <header className="bento-tile bento-strip-header">
        <div className="bento-strip-title-group">
          <h1>Arsip Ilustrasi</h1>
        </div>
      </header>

      <div className={`bento-tile ${styles.filterStrip}`}>
        <div className={styles.filterBar} role="group" aria-label="Filter kategori galeri">
          {[
            { id: "all", label: `Semua (${GALLERY_ITEMS.length})` },
            { id: "masterpiece", label: "Ilustrasi Penuh" },
            { id: "character", label: "Seni Karakter" },
            { id: "branding", label: "Merek & Maskot" },
            { id: "design", label: "Desain Komersial" },
          ].map((f) => {
            const isSelected = selectedCategory === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(f.id as CategoryFilter);
                  setLightboxIndex(null);
                }}
                aria-pressed={isSelected}
                className={`${styles.filterPill} ${isSelected ? styles.filterPillActive : ""}`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.galleryGrid}>
        {filteredItems.map((art, idx) => {
          const spanClass =
            selectedCategory === "all"
              ? art.bentoSpan === "tall"
                ? styles.spanTall
                : art.bentoSpan === "wide"
                  ? styles.spanWide
                  : ""
              : "";

          return (
            <button
              key={art.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Buka ${art.title}`}
              className={`${styles.artworkButton} ${spanClass} group`}
            >
              <div className={`bento-tile bento-tile-interactive ${styles.artworkCard}`}>
                <div className={styles.artworkImage}>
                  <Image
                    src={art.image}
                    alt={art.title}
                    fill
                    sizes={
                      spanClass === styles.spanWide
                        ? "(max-width: 639px) calc(100vw - 24px), (max-width: 1023px) calc(100vw - 40px), (max-width: 1180px) 50vw, 565px"
                        : "(max-width: 639px) calc(100vw - 24px), (max-width: 1023px) 50vw, (max-width: 1180px) 25vw, 280px"
                    }
                    className="object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    loading={idx < 2 ? "eager" : "lazy"}
                  />
                </div>

                <div className={styles.artworkMeta}>
                  <div className="flex items-center justify-between text-[10.5px] font-medium text-[var(--color-text-muted)]">
                    <span className="text-[var(--color-accent-interactive)] font-semibold truncate">
                      {art.categoryLabel}
                    </span>
                    <span>{art.year}</span>
                  </div>

                  <h2 className="mt-0.5 text-[13.5px] font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-interactive)] transition-colors line-clamp-1">
                    {art.title}
                  </h2>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <Lightbox
        open={lightboxIndex !== null}
        close={() => setLightboxIndex(null)}
        index={lightboxIndex ?? 0}
        slides={slides}
        plugins={[Zoom]}
        className="kurio-lightbox"
        labels={{
          Close: "Tutup",
          Next: "Karya berikutnya",
          Previous: "Karya sebelumnya",
          "Zoom in": "Perbesar",
          "Zoom out": "Perkecil",
        }}
        on={{
          view: ({ index }) =>
            setLightboxIndex((current) => (current === null ? null : index)),
        }}
        render={{
          slideFooter: ({ slide }) => {
            const art = filteredItems.find((item) => item.image === slide.src);
            return art ? (
              <div className="kurio-lightbox-caption">
                <div>
                  <small>
                    {art.categoryLabel} {art.year} {art.tools}
                  </small>
                  <strong>{art.title}</strong>
                  <p>{art.description}</p>
                </div>
                <a
                  href="https://wa.me/6285646458409"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Tanya Komisi ↗
                </a>
              </div>
            ) : null;
          },
        }}
      />
    </div>
  );
}
