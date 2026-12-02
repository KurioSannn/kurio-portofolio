"use client";

import React, { useRef, useEffect, useState, useMemo } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import { SceneProps } from "@/types/scene";
import {
  SceneTitle,
  FantasyFrame,
  GameButton,
  DecorativeDivider,
} from "@/components/ui";
import { galleryAnimation } from "./animation";
import styles from "./GalleryScene.module.css";

interface GalleryArtwork {
  id: string;
  title: string;
  year: string;
  category: "masterpiece" | "character" | "branding" | "design";
  categoryLabel: string;
  tools: string;
  image: string;
  aspectRatio: "portrait" | "landscape" | "square";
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
    aspectRatio: "portrait",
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
    aspectRatio: "portrait",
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
    aspectRatio: "portrait",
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
    aspectRatio: "portrait",
    description:
      "Dokumentasi resmi kreator di balik Kurio Studio dalam pengerjaan proyek gim dan ilustrasi.",
  },
  {
    id: "art-design",
    title: "Desain Komersial dan Tipografi",
    year: "2024",
    category: "design",
    categoryLabel: "Desain Komersial",
    tools: "Photoshop / Illustrator / Figma",
    image: "/images/kurio/design.webp",
    aspectRatio: "portrait",
    description:
      "Koleksi perancangan grafis komersial meliputi poster acara, logo visual, dan penataan tipografi display modern.",
  },
  {
    id: "art-nusatales",
    title: "Nusatales: Cerita Rakyat Nusantara",
    year: "2023",
    category: "masterpiece",
    categoryLabel: "Narasi Visual",
    tools: "Ibis Paint X / Figma",
    image: "/images/kurio/nusatales.webp",
    aspectRatio: "landscape",
    description:
      "Aset visual cerita visual novel yang memadukan keindahan budaya tradisional kepulauan nusantara dengan estetika anime kontemporer.",
  },
  {
    id: "art-grinbuds",
    title: "Grinbuds: Maskot dan Ekspresi",
    year: "2023",
    category: "branding",
    categoryLabel: "Merek dan Maskot",
    tools: "Ibis Paint X / Illustrator",
    image: "/images/kurio/grinbuds.webp",
    aspectRatio: "square",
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
    aspectRatio: "square",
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
    aspectRatio: "landscape",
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
    aspectRatio: "square",
    description:
      "Vektor garis tebal pop-art untuk aplikasi produk kreatif sablon, bordir, dan grafis streetwear independen.",
  },
];

type CategoryFilter = "all" | "masterpiece" | "character" | "branding" | "design";

export function GalleryScene({ isActive, onNavigate }: SceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    breakpoints: { "(min-width: 640px)": { active: false } },
  });
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (isActive && containerRef.current) {
      galleryAnimation.enter(containerRef.current);
    }
  }, [isActive, selectedCategory]);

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

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setCarouselIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    emblaApi?.scrollTo(0, true);
  }, [emblaApi, selectedCategory]);

  return (
    <div ref={containerRef} className={styles.container}>
      <div className={`${styles.heroCard} ios-glass-elevated`}>
        <div className={styles.heroCopy}>
          <SceneTitle
            align="left"
            chapter="04 Galeri Ilustrasi"
            title="Arsip Ilustrasi"
            subtitle="Jelajahi koleksi karakter anime orisinal, dunia fantasi, maskot merek, dan eksplorasi grafis komersial karya Kurio."
          />
          <div className={styles.heroActions}>
            <GameButton
              variant="primary"
              size="md"
              onClick={() => document.getElementById("gallery-collection")?.scrollIntoView({ behavior: "smooth" })}
            >
              Jelajahi Galeri ↓
            </GameButton>
            <GameButton variant="secondary" size="md" onClick={() => onNavigate?.("home")}>
              ← Kembali ke Beranda
            </GameButton>
          </div>
        </div>
        <div className={styles.heroStatCard}>
          <strong>10 Karya</strong>
          <span>Ketuk untuk perbesar</span>
        </div>
      </div>

      <div id="gallery-collection" className={styles.collectionContent}>
        <div className={styles.filterBar}>
          <span className="text-xs font-semibold text-[#0066cc] mr-1">Kategori:</span>
          {[
            { id: "all", label: "Semua (10)" },
            { id: "masterpiece", label: "Ilustrasi Penuh" },
            { id: "character", label: "Seni Karakter" },
            { id: "branding", label: "Merek dan Maskot" },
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

        <div className={styles.galleryViewport} ref={emblaRef}>
          <div className={styles.galleryGrid}>
            {filteredItems.map((art, idx) => (
              <button
                key={art.id}
                type="button"
                data-animate="gallery-item"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Buka ${art.title}`}
                className={`${styles.artworkButton} ${
                  idx === 0 && selectedCategory === "all" ? styles.featuredArtwork : ""
                } group`}
              >
                <FantasyFrame className={`${styles.artworkFrame} ios-surface-solid ios-card-hover`}>
                  <div className={styles.artworkImage}>
                    <Image
                      src={art.image}
                      alt={art.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain object-center transition-transform duration-500 ease-out"
                      loading="lazy"
                    />
                  </div>

                  <div className={styles.artworkMeta}>
                    <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 mb-1">
                      <span>{art.categoryLabel}</span>
                      <span>{art.year}</span>
                    </div>

                    <h3 className="text-h3 font-display text-[#0b1220] group-hover:text-[#0066cc] transition-colors line-clamp-1">
                      {art.title}
                    </h3>

                    <div className="mt-3 pt-2.5 border-t border-slate-900/[0.08] flex items-center justify-between text-xs font-semibold text-[#0066cc]">
                      <span>Periksa Detail</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                    </div>
                  </div>
                </FantasyFrame>
              </button>
            ))}
          </div>
        </div>

        <div className={styles.galleryCarouselControls} aria-label="Navigasi karya di layar kecil">
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            disabled={carouselIndex === 0}
            aria-label="Karya sebelumnya"
          >
            ←
          </button>
          <span>
            {carouselIndex + 1} / {filteredItems.length}
          </span>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            disabled={carouselIndex >= filteredItems.length - 1}
            aria-label="Karya berikutnya"
          >
            →
          </button>
        </div>

        <Lightbox
          open={lightboxIndex !== null}
          close={() => setLightboxIndex(null)}
          index={lightboxIndex ?? 0}
          slides={slides}
          plugins={[Zoom]}
          className="kurio-lightbox"
          labels={{ Close: "Tutup", Next: "Karya berikutnya", Previous: "Karya sebelumnya", "Zoom in": "Perbesar", "Zoom out": "Perkecil" }}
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

        <div className="mt-12 text-center flex flex-col items-center gap-4">
          <DecorativeDivider size="lg" />

          <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
            <GameButton variant="secondary" size="md" onClick={() => onNavigate?.("works")}>
              ← Karya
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
    </div>
  );
}
