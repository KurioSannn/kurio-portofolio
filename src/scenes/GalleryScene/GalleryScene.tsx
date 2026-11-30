"use client";

import React, { useRef, useEffect, useState, useMemo } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import { SceneProps } from "@/types/scene";
import { useExperienceStore } from "@/stores";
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
    title: "Unmei: Destiny Across the Astral Horizon",
    year: "2024",
    category: "masterpiece",
    categoryLabel: "FULL MASTERPIECE",
    tools: "Ibis Paint X • Photoshop",
    image: "/images/kurio/unmei.webp",
    aspectRatio: "landscape",
    description:
      "Karya ilustrasi skala penuh berlatar langit malam kosmik dan reruntuhan kristal purba dengan pencahayaan sinematik mendalam.",
  },
  {
    id: "art-takashi",
    title: "Takashi: The Crimson Wind Wanderer",
    year: "2024",
    category: "character",
    categoryLabel: "CHARACTER ART",
    tools: "Ibis Paint X • Clip Studio",
    image: "/images/kurio/takashi.webp",
    aspectRatio: "portrait",
    description:
      "Desain karakter anime orisinal petualang bernuansa Jepang modern dengan gestur aksi dinamis dan palet warna merah-emas yang berani.",
  },
  {
    id: "art-kurio",
    title: "Kurio Avatar: Artisan of Celestial Flame",
    year: "2024",
    category: "character",
    categoryLabel: "CHARACTER ART",
    tools: "Ibis Paint X • Clip Studio",
    image: "/images/kurio/kurioSannn.webp",
    aspectRatio: "portrait",
    description:
      "Ilustrasi karakter persona Kurio sebagai kreator visual 5★ berbalut jubah magis dan tata cahaya starlight lembut.",
  },
  {
    id: "art-porto",
    title: "Kurio Studio Visual Compendium",
    year: "2024",
    category: "masterpiece",
    categoryLabel: "STUDIO SHOWCASE",
    tools: "Clip Studio • Photoshop",
    image: "/images/kurio/PORTO.webp",
    aspectRatio: "landscape",
    description:
      "Kompilasi master portofolio yang menampilkan keanekaragaman pose, ekspresi karakter anime, dan tata letak komposisi premium.",
  },
  {
    id: "art-design",
    title: "Commercial Visual & Typography Showcase",
    year: "2024",
    category: "design",
    categoryLabel: "COMMERCIAL DESIGN",
    tools: "Photoshop • Illustrator • Figma",
    image: "/images/kurio/design.webp",
    aspectRatio: "portrait",
    description:
      "Koleksi perancangan grafis komersial meliputi poster acara, logo visual, dan penataan tipografi display Swiss modern berdaya baca tinggi.",
  },
  {
    id: "art-nusatales",
    title: "Nusatales: Tropical Folklore Story World",
    year: "2023",
    category: "masterpiece",
    categoryLabel: "STORYTELLING",
    tools: "Ibis Paint X • Figma",
    image: "/images/kurio/nusatales.webp",
    aspectRatio: "landscape",
    description:
      "Aset visual cerita visual novel yang memadukan keindahan budaya tradisional kepulauan nusantara dengan estetika anime kontemporer.",
  },
  {
    id: "art-grinbuds",
    title: "Grinbuds Mascot & Expression Matrix",
    year: "2023",
    category: "branding",
    categoryLabel: "BRANDING / MASCOT",
    tools: "Ibis Paint X • Illustrator",
    image: "/images/kurio/grinbuds.webp",
    aspectRatio: "square",
    description:
      "Perancangan karakter maskot ceria dan lembar model ekspresi yang serbaguna untuk kemasan produk, stiker, dan apparel.",
  },
  {
    id: "art-myupn",
    title: "Akademia Visualis: UPN Media Journey",
    year: "2023",
    category: "design",
    categoryLabel: "ACADEMIC STUDY",
    tools: "Graphic Design • Typography",
    image: "/images/kurio/myupn.webp",
    aspectRatio: "square",
    description:
      "Karya dokumentasi visual dan perancangan media komunikasi visual selama menempuh studi sarjana desain grafis & multimedia.",
  },
  {
    id: "art-gopaint",
    title: "GoPaint Digital Collective Exhibition",
    year: "2022",
    category: "character",
    categoryLabel: "COMMUNITY ART",
    tools: "Ibis Paint X (Mastery)",
    image: "/images/kurio/gopaint.webp",
    aspectRatio: "landscape",
    description:
      "Karya partisipasi speedpaint challenge dan pameran komunitas seni digital yang mengeksplorasi teknik pencahayaan lembut sel-shading.",
  },
  {
    id: "art-donyard",
    title: "Donyard Pop-Art Merchandising Line",
    year: "2024",
    category: "branding",
    categoryLabel: "MERCHANDISE ART",
    tools: "Illustrator • Color Separation",
    image: "/images/kurio/donyard.webp",
    aspectRatio: "square",
    description:
      "Vektor garis tebal pop-art untuk aplikasi merchandise sablon, bordir, dan grafis streetwear independen.",
  },
];

type CategoryFilter = "all" | "masterpiece" | "character" | "branding" | "design";

interface GallerySceneProps extends SceneProps {
  embedded?: boolean;
}

export function GalleryScene({ isActive, onNavigate, embedded = false }: GallerySceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    breakpoints: { "(min-width: 640px)": { active: false } },
  });
  const [carouselIndex, setCarouselIndex] = useState(0);
  const worldGallerySelection = useExperienceStore((state) => state.worldGallerySelection);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(() => {
    if (!embedded || !worldGallerySelection) return null;
    const index = GALLERY_ITEMS.findIndex((item) => item.id === worldGallerySelection);
    return index >= 0 ? index : null;
  });

  useEffect(() => {
    if (isActive && containerRef.current) {
      galleryAnimation.enter(containerRef.current);
    }
  }, [isActive, selectedCategory]);

  const filteredItems = useMemo(() => selectedCategory === "all"
    ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === selectedCategory), [selectedCategory]);
  const slides = useMemo(() => filteredItems.map((item) => ({ src: item.image, alt: item.title })), [filteredItems]);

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
    <div ref={containerRef} className={styles.container + (embedded ? " " + styles.embedded : "")}>
      <section className={styles.chapterHero} aria-label="Visual codex entrance">
        <div className={styles.heroCopy}>
          <span className={styles.heroEyebrow}>Stories caught in color</span>
          <SceneTitle
            align="left"
            chapter="CHAPTER V • VISUAL CODEX"
            title="Illustrated Realms"
            subtitle="Step into Kurio's gallery of characters, worlds, and visual experiments."
            className={styles.heroTitle}
          />
          <div className={styles.heroActions}>
            <GameButton
              variant="primary"
              size="md"
              onClick={() => document.getElementById("gallery-collection")?.scrollIntoView({ behavior: "smooth" })}
            >
              Explore the gallery ↓
            </GameButton>
            <GameButton variant="secondary" size="md" onClick={() => onNavigate?.("home")}>
              Return to world
            </GameButton>
          </div>
        </div>
        <div className={`${styles.heroMarker} kenney-border-tab`} aria-hidden="true">ARTWORK ARCHIVE / 10 ENTRIES</div>
      </section>

      <div id="gallery-collection" className={styles.collectionContent}>
        <div className={styles.collectionHeading}>
          <span>THE COLLECTION</span>
          <p>Select a piece to open its full view.</p>
        </div>
        <DecorativeDivider motif="diamond" size="sm" useKenneyAsset={true} />

      {/* Filter Tabs */}
      <div className={styles.filterBar}>
        <span className="text-micro font-display text-[var(--color-accent-gold)] uppercase tracking-widest mr-2 flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-accent-gold)]" />
          Codex Category:
        </span>
        {[
          { id: "all", label: "All Codex (10)" },
          { id: "masterpiece", label: "Full Masterpiece" },
          { id: "character", label: "Character Art" },
          { id: "branding", label: "Branding / Mascot" },
          { id: "design", label: "Commercial Design" },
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
              className={`${styles.filterPill} ${isSelected ? styles.filterPillActive : ""}`}
            >
              <span className="relative z-[1]">{f.label}</span>
            </button>
          );
        })}
      </div>

      {/* Gallery Grid */}
      <div className={styles.galleryViewport} ref={emblaRef}>
      <div className={styles.galleryGrid}>
        {filteredItems.map((art, idx) => (
          <button
            key={art.id}
            type="button"
            data-animate="gallery-item"
            onClick={() => setLightboxIndex(idx)}
            aria-label={`Open ${art.title}`}
            className={`${styles.artworkButton} ${idx === 0 && selectedCategory === "all" ? styles.featuredArtwork : ""} group`}
          >
            <FantasyFrame
              model="card"
              useKenneyBorder={false}
              corners={false}
              innerStroke={false}
              glow={false}
              className={styles.artworkFrame}
            >
              {/* Artwork Thumbnail Plate */}
              <div className={styles.artworkImage}>
                <Image
                  src={art.image}
                  alt={art.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e1628] via-transparent to-transparent opacity-60" />
                <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-[#0d1624]/85 border border-[var(--color-border-subtle)] text-[10px] font-display text-[var(--color-accent-gold)] tracking-widest uppercase backdrop-blur-sm">
                  {art.categoryLabel}
                </div>
              </div>

              {/* Card Meta Content */}
              <div className={styles.artworkMeta}>
                <div className="flex items-center justify-between text-micro font-display text-[var(--color-text-muted)] tracking-widest uppercase mb-1">
                  <span>{art.tools}</span>
                  <span>{art.year}</span>
                </div>

                <h3 className="text-h3 font-display text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-gold)] transition-colors line-clamp-1 font-semibold">
                  {art.title}
                </h3>

                <div className="mt-3 pt-2.5 border-t border-[var(--color-border-subtle)] flex items-center justify-between text-micro font-display text-[var(--color-accent-gold)]">
                  <span>OPEN ARTWORK</span>
                  <span className="group-hover:translate-x-1 transition-transform">✦</span>
                </div>
              </div>
            </FantasyFrame>
          </button>
        ))}
      </div>
      </div>
      <div className={styles.galleryCarouselControls} aria-label="Navigasi karya di layar kecil">
        <button type="button" onClick={() => emblaApi?.scrollPrev()} disabled={carouselIndex === 0}
          aria-label="Karya sebelumnya">←</button>
        <span>{carouselIndex + 1} / {filteredItems.length}</span>
        <button type="button" onClick={() => emblaApi?.scrollNext()}
          disabled={carouselIndex >= filteredItems.length - 1} aria-label="Karya berikutnya">→</button>
      </div>

      <Lightbox
        open={lightboxIndex !== null}
        close={() => setLightboxIndex(null)}
        index={lightboxIndex ?? 0}
        slides={slides}
        plugins={[Zoom]}
        className="kurio-lightbox"
        on={{ view: ({ index }) => setLightboxIndex((current) => current === null ? null : index) }}
        render={{
          slideFooter: ({ slide }) => {
            const art = filteredItems.find((item) => item.image === slide.src);
            return art ? <div className="kurio-lightbox-caption">
              <div><small>{art.categoryLabel} · {art.year} · {art.tools}</small><strong>{art.title}</strong><p>{art.description}</p></div>
              <a href="https://wa.me/6285646458409" target="_blank" rel="noopener noreferrer">Commission Inquiry ↗</a>
            </div> : null;
          },
        }}
      />
      {/* Footer Divider & Scene Navigation */}
      <div className="mt-12 text-center flex flex-col items-center gap-4">
        <DecorativeDivider motif="diamond" size="lg" useKenneyAsset={true} />

        <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
          <GameButton
            variant="secondary"
            size="md"
            onClick={() => onNavigate?.("works")}
          >
            ← View Works Archive Vault
          </GameButton>

          <GameButton
            variant="primary"
            size="md"
            onClick={() => onNavigate?.("contact")}
            rightIcon={<span>✦</span>}
          >
            Send Word to Kurio (Contact) →
          </GameButton>
        </div>
      </div>
      </div>
    </div>
  );
}
