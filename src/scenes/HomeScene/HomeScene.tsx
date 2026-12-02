"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import NumberFlow from "@number-flow/react";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { SceneProps } from "@/types/scene";
import { GameButton } from "@/components/ui";
import { StudioBento } from "@/components/ui/StudioBento";
import { KurioLogo3D } from "@/components/three/KurioLogo3D";
import { Magnetic, SquircleCarousel, TextEffect, TiltedCard } from "@/components/fx";
import { useExperienceStore } from "@/stores";
import { homeAnimation } from "./animation";
import styles from "./HomeScene.module.css";

const HERO_TARGETS = {
  works: 50,
  years: 6,
  studies: 7,
};

export function HomeScene({ isActive, onNavigate }: SceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);
  const setReducedMotion = useExperienceStore((s) => s.setReducedMotion);

  useEffect(() => {
    if (isActive && containerRef.current) {
      homeAnimation.enter(containerRef.current);
    }
  }, [isActive]);

  const worksCount = HERO_TARGETS.works;
  const yearsCount = HERO_TARGETS.years;
  const studiesCount = HERO_TARGETS.studies;

  return (
    <div ref={containerRef} className={styles.container}>
      {/* =====================================================================
          HERO STAGE: OPEN BOXLESS EDITORIAL CANVAS + FLOATING FROSTED CTAs + 3D K
      ===================================================================== */}
      <section className={styles.heroStage} aria-label="Ikhtisar Kurio Studio">
        <div className={styles.heroClouds} aria-hidden="true" />

        <div className={styles.heroGrid}>
          <div data-animate="bento" className={styles.heroCopy}>
            <div className="w-full flex flex-wrap items-center justify-between gap-3 mb-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0066cc]">
                Kurio Studio
              </span>

              <button
                type="button"
                onClick={() => setReducedMotion(!reducedMotion)}
                className="px-3.5 py-1 rounded-full bg-white/75 backdrop-blur-md border border-white/95 shadow-[0_6px_18px_rgba(37,99,235,0.08)] text-[11px] font-semibold text-slate-600 hover:text-[#0b1220] transition-colors cursor-pointer"
                aria-pressed={reducedMotion}
              >
                {reducedMotion ? "Gerak Minimal" : "Gerak Halus"}
              </button>
            </div>

            <TextEffect
              as="h1"
              reducedMotion={reducedMotion}
              className="text-display-xl font-display text-[#0b1220]"
            >
              Membangun dunia. Menghidupkan imajinasi.
            </TextEffect>

            <p className="mt-5 text-body-lg text-slate-700 max-reading-line leading-relaxed">
              Saya <strong className="font-semibold text-[#0b1220]">Cleo Firman Ferdinand</strong>{" "}
              atau <strong className="font-semibold text-[#0066cc]">Kurio</strong>, pengembang gim
              di Godot, ilustrator karakter orisinal, serta kreator web interaktif yang memadukan
              cerita dan sistem visual modern.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Magnetic reducedMotion={reducedMotion}>
                <GameButton
                  variant="primary"
                  size="lg"
                  onClick={() => onNavigate?.("works")}
                  rightIcon={<ArrowRight size={16} weight="bold" aria-hidden="true" />}
                >
                  Lihat Karya
                </GameButton>
              </Magnetic>

              <Magnetic reducedMotion={reducedMotion} strength={0.18}>
                <button
                  type="button"
                  onClick={() => onNavigate?.("profile")}
                  className="inline-flex items-center justify-center min-h-12 px-6 py-3 rounded-full bg-white/72 hover:bg-white/90 backdrop-blur-xl border border-white/95 text-sm font-semibold text-[#0b1220] shadow-[inset_0_1px_0_#ffffff,0_12px_32px_rgba(37,99,235,0.14),0_0_0_1px_rgba(15,35,85,0.06)] transition-all cursor-pointer active:scale-[0.98]"
                >
                  Tentang Kurio
                </button>
              </Magnetic>

              <GameButton
                variant="minimal"
                size="md"
                onClick={() => onNavigate?.("contact")}
              >
                Hubungi Kurio
              </GameButton>
            </div>

            <div className={styles.heroMetrics}>
              <div className={styles.heroMetricItem}>
                <span className={styles.heroMetricValue}>
                  <NumberFlow value={worksCount} suffix="+" />
                </span>
                <span className={styles.heroMetricLabel}>Karya Visual Selesai</span>
              </div>

              <div className={styles.heroMetricItem}>
                <span className={styles.heroMetricValue}>
                  <NumberFlow value={yearsCount} suffix=" Thn" />
                </span>
                <span className={styles.heroMetricLabel}>Eksplorasi Kreatif</span>
              </div>

              <div className={styles.heroMetricItem}>
                <span className={styles.heroMetricValue}>
                  <NumberFlow value={studiesCount} />
                </span>
                <span className={styles.heroMetricLabel}>Studi Kasus Terkurasi</span>
              </div>
            </div>
          </div>

          <div data-animate="bento" className={styles.heroVisual}>
            <KurioLogo3D reducedMotion={reducedMotion} className="w-full max-w-[460px]" />
          </div>
        </div>
      </section>

      {/* =====================================================================
          INTERACTIVE iOS SQUIRCLE LIQUID-GLASS CAROUSEL (ADAM PERLIS INSPIRED)
      ===================================================================== */}
      <div data-animate="bento"><StudioBento onNavigate={onNavigate} /></div>
      <div data-animate="bento" className="mt-6">
        <SquircleCarousel reducedMotion={reducedMotion} onNavigate={onNavigate} />
      </div>

      {/* =====================================================================
          SHOWCASE 1: DESTINY REALMS (FROSTED GLASS OVER SKY BLUE BLOOM)
      ===================================================================== */}
      <section className={`${styles.sectionBlock} ${styles.cloudBloom}`} aria-label="Sorotan Destiny Realms">
        <div className={styles.cloudBloomBackdrop} aria-hidden="true" />

        <TiltedCard
          maxTilt={1.2}
          reducedMotion={reducedMotion}
          data-animate="bento"
          className={styles.showcaseCard}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0066cc]">
                Sorotan Gim Godot 4
              </span>
              <h2 className="mt-1.5 text-h1 font-display text-[#0b1220]">
                Destiny Realms
              </h2>
              <p className="mt-2 text-body text-slate-600 max-reading-line">
                Dunia fantasi orisinal yang dikembangkan di Godot dengan eksplorasi wilayah
                Werdonia, narasi prolog, serta sistem pertarungan taktis.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/works/destiny-realms"
                className="inline-flex items-center gap-2 min-h-11 px-5 py-2.5 rounded-full bg-[#0b1220] hover:bg-[#0066cc] text-sm font-semibold text-white shadow-[0_10px_24px_-6px_rgba(11,18,32,0.28)] transition-colors"
              >
                <span>Buka Studi Kasus</span>
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </Link>

              <GameButton
                variant="secondary"
                size="md"
                onClick={() => onNavigate?.("works")}
              >
                Semua Karya
              </GameButton>
            </div>
          </div>

          <div className={styles.dualVideoGrid}>
            <Link
              href="/works/destiny-realms"
              className="group block rounded-[22px] overflow-hidden border border-slate-900/[0.08] bg-white shadow-[0_14px_34px_-12px_rgba(15,35,85,0.1)] hover:border-[#0066cc]/30 transition-all"
            >
              <div className="relative w-full aspect-video overflow-hidden bg-slate-900">
                <Image
                  src="/images/portfolio/destiny-realms-menu.png"
                  alt="Layar pembuka gim Destiny Realms"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="px-4 py-3.5 flex items-center justify-between gap-3 bg-white border-t border-slate-900/[0.07]">
                <div>
                  <h3 className="text-small font-semibold text-[#0b1220] group-hover:text-[#0066cc] transition-colors">
                    Gerbang Pembuka
                  </h3>
                  <p className="text-xs text-slate-600">
                    Antarmuka layar utama dan identitas visual awal
                  </p>
                </div>
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" className="text-slate-400 group-hover:text-[#0066cc] shrink-0" />
              </div>
            </Link>

            <Link
              href="/works/destiny-realms"
              className="group block rounded-[22px] overflow-hidden border border-slate-900/[0.08] bg-white shadow-[0_14px_34px_-12px_rgba(15,35,85,0.1)] hover:border-[#0066cc]/30 transition-all"
            >
              <div className="relative w-full aspect-video overflow-hidden bg-slate-900">
                <Image
                  src="/images/portfolio/destiny-realms-werdonia.png"
                  alt="Eksplorasi wilayah Werdonia di dalam gim Destiny Realms"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="px-4 py-3.5 flex items-center justify-between gap-3 bg-white border-t border-slate-900/[0.07]">
                <div>
                  <h3 className="text-small font-semibold text-[#0b1220] group-hover:text-[#0066cc] transition-colors">
                    Eksplorasi Werdonia
                  </h3>
                  <p className="text-xs text-slate-600">
                    Cuplikan langsung eksplorasi area pinggiran kota
                  </p>
                </div>
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" className="text-slate-400 group-hover:text-[#0066cc] shrink-0" />
              </div>
            </Link>
          </div>
        </TiltedCard>
      </section>

      {/* =====================================================================
          SHOWCASE 2: ILUSTRASI & KARAKTER UNGGULAN (UNMEI TRUE 3:4 PORTRAIT)
      ===================================================================== */}
      <section className={styles.sectionBlock} aria-label="Ilustrasi dan Karakter Unggulan">
        <TiltedCard
          maxTilt={1.2}
          reducedMotion={reducedMotion}
          data-animate="bento"
          className={`${styles.showcaseCard} ios-surface-solid`}
        >
          <div className={styles.illustrationSplit}>
            <Link
              href="/works/unmei"
              className="group block w-full max-w-[420px] mx-auto rounded-[24px] overflow-hidden border border-slate-900/[0.09] bg-white shadow-[0_22px_54px_-14px_rgba(15,35,85,0.16)]"
            >
              <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#1e1214]">
                <Image
                  src="/images/kurio/unmei.webp"
                  alt="Ilustrasi lengkap Unmei karya Kurio"
                  fill
                  sizes="(max-width: 960px) 100vw, 420px"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="px-4 py-3.5 bg-white/95 border-t border-slate-900/[0.07] flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-[#0b1220] group-hover:text-[#0066cc] transition-colors">
                    Unmei
                  </p>
                  <p className="text-xs text-slate-600">Ilustrasi Penuh Dunia Kosmik</p>
                </div>
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" className="text-slate-400 group-hover:text-[#0066cc] shrink-0" />
              </div>
            </Link>

            <div className="flex flex-col justify-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0066cc]">
                Ilustrasi dan Karakter
              </span>
              <h2 className="mt-2 text-h1 font-display text-[#0b1220]">
                Pencahayaan Sinematik dan Karakter Orisinal
              </h2>
              <p className="mt-3 text-body text-slate-600 leading-relaxed max-reading-line">
                Mulai dari ilustrasi skala penuh seperti Unmei hingga desain karakter berenergi
                tinggi seperti Takashi dan proyek cerita Nusatales, setiap karya dibangun dengan
                kedalaman atmosfer, komposisi gerak, serta warna yang ekspresif.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <Link
                  href="/works/takashi"
                  className="group flex items-center gap-3.5 p-3 rounded-[18px] bg-[#f8fbff] border border-slate-900/[0.08] hover:border-[#0066cc]/35 hover:bg-white transition-all"
                >
                  <div className="relative w-16 h-16 shrink-0 rounded-[12px] overflow-hidden bg-white border border-slate-900/[0.08]">
                    <Image
                      src="/images/kurio/takashi.webp"
                      alt="Ilustrasi karakter Takashi"
                      fill
                      sizes="64px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-small font-semibold text-[#0b1220] truncate group-hover:text-[#0066cc] transition-colors">
                      Takashi
                    </h3>
                    <p className="text-xs text-slate-600 truncate">
                      Desain Karakter Anime Orisinal
                    </p>
                  </div>
                </Link>

                <Link
                  href="/works/nusatales"
                  className="group flex items-center gap-3.5 p-3 rounded-[18px] bg-[#f8fbff] border border-slate-900/[0.08] hover:border-[#0066cc]/35 hover:bg-white transition-all"
                >
                  <div className="relative w-16 h-16 shrink-0 rounded-[12px] overflow-hidden bg-[#fff9ec] border border-slate-900/[0.08]">
                    <Image
                      src="/images/kurio/nusatales.webp"
                      alt="Visual cerita Nusatales"
                      fill
                      sizes="64px"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-small font-semibold text-[#0b1220] truncate group-hover:text-[#0066cc] transition-colors">
                      Nusatales
                    </h3>
                    <p className="text-xs text-slate-600 truncate">
                      Narasi Visual Folklor Nusantara
                    </p>
                  </div>
                </Link>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <GameButton
                  variant="primary"
                  size="md"
                  onClick={() => onNavigate?.("gallery")}
                  rightIcon={<ArrowRight size={16} weight="bold" aria-hidden="true" />}
                >
                  Jelajahi Galeri
                </GameButton>

                <Link
                  href="/works/unmei"
                  className="inline-flex items-center gap-1.5 min-h-11 px-5 py-2.5 rounded-full border border-slate-900/12 bg-white hover:border-[#0066cc]/40 text-sm font-semibold text-[#0b1220] hover:text-[#0066cc] transition-colors"
                >
                  <span>Studi Kasus Unmei</span>
                  <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </TiltedCard>
      </section>

      {/* =====================================================================
          SHOWCASE 3: PROFIL PEMBUAT RINGKAS (FROSTED GLASS + READABLE CAPTIONS)
      ===================================================================== */}
      <section className={`${styles.sectionBlock} ${styles.cloudBloom}`} aria-label="Profil Pembuat">
        <div className={styles.cloudBloomBackdrop} aria-hidden="true" />

        <TiltedCard
          maxTilt={1.2}
          reducedMotion={reducedMotion}
          data-animate="bento"
          className={styles.showcaseCard}
        >
          <div className={styles.creatorSplit}>
            <div className={styles.portraitPairGrid}>
              <div className="flex flex-col rounded-[22px] overflow-hidden border border-slate-900/[0.09] bg-white shadow-[0_14px_34px_-12px_rgba(15,35,85,0.12)]">
                <div className="relative w-full aspect-[3/4] overflow-hidden bg-slate-100">
                  <Image
                    src="/images/kurio/PORTO.webp"
                    alt="Potret studio Cleo Firman Ferdinand"
                    fill
                    sizes="(max-width: 640px) 46vw, 240px"
                    className="object-contain object-center"
                  />
                </div>
                <div className="px-3.5 py-2.5 bg-white/95 border-t border-slate-900/[0.07]">
                  <span className="block text-xs font-semibold text-[#0b1220]">Cleo Firman</span>
                  <span className="block text-[11px] text-slate-500">Foto Studio</span>
                </div>
              </div>

              <div className="flex flex-col rounded-[22px] overflow-hidden border border-slate-900/[0.09] bg-white shadow-[0_14px_34px_-12px_rgba(15,35,85,0.12)]">
                <div className="relative w-full aspect-[3/4] overflow-hidden bg-[radial-gradient(circle_at_50%_38%,rgba(147,197,253,0.45),#eff6ff_76%)]">
                  <Image
                    src="/images/kurio/kurioSannn.webp"
                    alt="Ilustrasi persona Kurio"
                    fill
                    sizes="(max-width: 640px) 46vw, 240px"
                    className="object-contain object-bottom pt-2"
                  />
                </div>
                <div className="px-3.5 py-2.5 bg-white/95 border-t border-slate-900/[0.07]">
                  <span className="block text-xs font-semibold text-[#0066cc]">Persona Kurio</span>
                  <span className="block text-[11px] text-slate-500">Ilustrasi Karakter</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#0066cc]">
                Profil Pembuat
              </span>

              <h2 className="mt-2 text-h1 font-display text-[#0b1220]">
                Cleo Firman Ferdinand
              </h2>
              <p className="mt-1 text-small font-semibold text-[#0066cc]">
                Pendiri Kurio Studio, Pengembang Gim dan Ilustrator
              </p>

              <p className="mt-4 text-body text-slate-600 leading-relaxed max-reading-line">
                Berbasis di Indonesia, saya merancang proyek gim indie seperti Destiny Realms dan
                Dear, Tomorrow di Godot sembari mengerjakan ilustrasi karakter anime, identitas
                maskot merek, serta sistem desain visual untuk klien komersial.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {["Godot 4", "GDScript", "Clip Studio Paint", "Ibis Paint X", "Photoshop", "Figma"].map(
                  (tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1 rounded-full bg-white/80 border border-slate-900/[0.08] text-xs font-medium text-slate-700"
                    >
                      {tool}
                    </span>
                  )
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <GameButton
                  variant="primary"
                  size="md"
                  onClick={() => onNavigate?.("profile")}
                  rightIcon={<ArrowRight size={16} weight="bold" aria-hidden="true" />}
                >
                  Profil Lengkap
                </GameButton>

                <GameButton
                  variant="secondary"
                  size="md"
                  onClick={() => onNavigate?.("journey")}
                >
                  Lihat Perjalanan
                </GameButton>

                <GameButton
                  variant="minimal"
                  size="md"
                  onClick={() => onNavigate?.("contact")}
                >
                  Mulai Kolaborasi
                </GameButton>
              </div>
            </div>
          </div>
        </TiltedCard>
      </section>
    </div>
  );
}
