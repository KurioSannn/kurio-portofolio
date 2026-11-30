"use client";

import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { SceneProps } from "@/types/scene";
import {
  SceneTitle,
  FantasyFrame,
  GameButton,
  DecorativeDivider,
  EventModal,
} from "@/components/ui";
import { profileAnimation } from "./animation";
import styles from "./ProfileScene.module.css";

type ProfileSceneProps = SceneProps & { embedded?: boolean };

export function ProfileScene({ isActive, onNavigate, embedded = false }: ProfileSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (isActive && containerRef.current) {
      profileAnimation.enter(containerRef.current);
    }
  }, [isActive]);

  return (
    <div ref={containerRef} className={styles.container + (embedded ? " " + styles.embedded : "")}>
      {!embedded && <div className={styles.roomHeader}>
        <span className={styles.roomTag}>RUMAH KURIO · PROFIL</span>
        <button
          type="button"
          className={styles.leaveButton}
          onClick={() => onNavigate?.("home")}
        >
          ← Keluar rumah
        </button>
      </div>}
      {/* Chapter Title Banner */}
      <SceneTitle
        align="left"
        chapter="CHAPTER II • THE CREATOR"
        title="Meet the Maker"
        subtitle="Cleo Firman Ferdinand creates games, characters, and visual worlds where code and illustration meet."
      />

      <div className={styles.profileLayout}>
        {/* =========================================================
            LEFT COLUMN: CHARACTER PORTRAIT CARD (KURIO DOSSIER)
        ========================================================= */}
        <div data-animate="profile-card" className={styles.portraitShell}>
          <FantasyFrame
            model="grand"
            glow={false}
            useKenneyBorder={true}
            className={`${styles.portraitCard} bg-[#173640]/95 shadow-[0_16px_38px_rgba(5,18,28,.27)]`}
          >
            {/* Header Rarity & Elemental Tag */}
            <div className="w-full flex items-center justify-between pb-3 border-b border-[var(--color-border-subtle)]">
              <div className="flex items-center gap-1.5">
                <span className="text-small text-[var(--color-element-geo)]">✦✦✦✦✦</span>
                <span className="text-micro font-display text-[#fef08a] font-semibold tracking-wider">
                  5★ CREATOR
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-[var(--radius-subtle)] bg-[#0d1624] border border-[#ff3ace]/40 text-micro font-display text-[#ff8a00] tracking-widest uppercase">
                CHROMA &bull; ANIME
              </span>
            </div>

            {/* Actual Character Artwork Portrait */}
            <div className="relative w-full max-w-[280px] h-[340px] my-4 rounded-[var(--radius-card)] overflow-hidden border-2 border-[var(--color-accent-gold)] shadow-[0_0_24px_rgba(255,166,0,0.35)] group bg-[#0e1628]">
              <Image
                src="/images/portfolio/creator-portrait.png"
                alt="Original pink-haired character supplied by the creator"
                width={280}
                height={340}
                className="w-full h-full object-contain object-top transition-transform duration-500 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e1324] via-transparent to-transparent opacity-60 pointer-events-none" />
              <div className="absolute bottom-2 left-2 right-2 flex justify-center">
                <span className="px-3 py-1 rounded-full bg-[#0c1424]/90 border border-[var(--color-accent-gold)]/60 text-micro font-display text-[var(--color-accent-gold)] tracking-widest uppercase backdrop-blur-sm">
                  KURIO &bull; く男
                </span>
              </div>
            </div>

            {/* Character Identity & Titles */}
            <h3 className="text-h2 font-display text-[var(--color-text-primary)] font-semibold mt-1">
              Cleo Firman Ferdinand
            </h3>
            <p className="text-small font-display text-[var(--color-accent-gold)] tracking-wider mt-0.5 uppercase">
              Game Maker &amp; Visual Storyteller
            </p>

            {/* RPG Spec Sheet */}
            <div className="w-full mt-5 pt-4 border-t border-[var(--color-border-subtle)] space-y-2 text-small text-left">
              <div className="flex justify-between items-center">
                <span className="text-[var(--color-text-muted)]">Affiliation:</span>
                <span className="text-[var(--color-text-primary)] font-medium">Kurio Studio</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[var(--color-text-muted)]">Specialties:</span>
                <span className="text-[var(--color-text-primary)] font-medium">Games &amp; Visual Art</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[var(--color-text-muted)]">Current World:</span>
                <span className="text-[var(--color-text-primary)] font-medium">Destiny Realms</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[var(--color-text-muted)]">Location:</span>
                <span className="text-[var(--color-text-secondary)]">Indonesia</span>
              </div>
            </div>

            {/* Social Channels Row */}
            <div className="w-full grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-[var(--color-border-subtle)]">
              <a
                href="https://www.instagram.com/kurio_sannn?igsh=bjh5c2Z0NGV0bzRs"
                target="_blank"
                rel="noopener noreferrer"
                className="py-1.5 px-2 rounded-[var(--radius-subtle)] bg-[#131d30] hover:bg-[#ff3ace]/20 border border-[var(--color-border-subtle)] hover:border-[#ff3ace] text-micro font-display text-[var(--color-text-secondary)] hover:text-[#ff3ace] text-center transition-all"
                title="Instagram @kurio_sannn"
              >
                Instagram
              </a>
              <a
                href="https://wa.me/6285646458409"
                target="_blank"
                rel="noopener noreferrer"
                className="py-1.5 px-2 rounded-[var(--radius-subtle)] bg-[#131d30] hover:bg-[#22c55e]/20 border border-[var(--color-border-subtle)] hover:border-[#22c55e] text-micro font-display text-[var(--color-text-secondary)] hover:text-[#22c55e] text-center transition-all"
                title="WhatsApp Direct"
              >
                WhatsApp
              </a>
              <a
                href="mailto:cleopasker@gmail.com"
                className="py-1.5 px-2 rounded-[var(--radius-subtle)] bg-[#131d30] hover:bg-[#ffa600]/20 border border-[var(--color-border-subtle)] hover:border-[#ffa600] text-micro font-display text-[var(--color-text-secondary)] hover:text-[#ffa600] text-center transition-all"
                title="Email Inquiry"
              >
                Email
              </a>
            </div>

            {/* Action CTAs */}
            <div className="w-full space-y-2 mt-5">
              <GameButton
                variant="primary"
                size="md"
                className="w-full"
                onClick={() => setModalOpen(true)}
                rightIcon={<span>✦</span>}
              >
                Commission Codex
              </GameButton>

              <GameButton
                variant="secondary"
                size="md"
                className="w-full"
                onClick={() => onNavigate?.("works")}
              >
                Inspect Artwork Vault
              </GameButton>
            </div>
          </FantasyFrame>
        </div>

        {/* =========================================================
            RIGHT COLUMN: CHRONICLE, CONSTELLATIONS & MASTERPIECES
        ========================================================= */}
        <div className={styles.detailsPanel}>
          {/* 1. CHRONICLE BIOGRAPHY */}
          <div data-animate="profile-card">
            <FantasyFrame model="scroll" useKenneyBorder={false} corners={false} innerStroke={false} className="rounded-2xl border border-[#dfcfa8]/20 p-6 sm:p-7 bg-[#142f3b]/95 backdrop-blur-md">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-micro font-display text-[var(--color-accent-gold)] tracking-widest uppercase">
                  <span className="w-2 h-2 rotate-45 bg-[var(--color-accent-gold)]" />
                  <span>TRAVELER&apos;S CHRONICLE</span>
                </div>
                <span className="text-micro font-display text-[#ff8a00] uppercase tracking-wider">
                  Origin Story
                </span>
              </div>

              <h4 className="text-h3 font-display text-[var(--color-text-primary)] mb-3 font-semibold">
                &ldquo;Membangun dunia yang bisa dijelajahi&rdquo;
              </h4>

              <p className="text-body text-[var(--color-text-secondary)] leading-relaxed mb-4">
                Saya <strong>Cleo Firman Ferdinand (Kurio)</strong>. Saya menggabungkan pengembangan game, ilustrasi karakter, dan desain visual untuk membangun pengalaman yang punya cerita dan tempat untuk dijelajahi.
              </p>

              <p className="text-body text-[var(--color-text-secondary)] leading-relaxed">
                Destiny Realms adalah salah satu dunia yang saya kembangkan di Godot. Di luar game, saya juga membuat ilustrasi, identitas visual, dan karya desain yang berangkat dari karakter serta atmosfer yang kuat.
              </p>

              <div className="mt-5 pt-4 border-t border-[var(--color-border-subtle)] flex flex-wrap gap-2">
                <span className={styles.sparkleTag}>✦ Character Design</span>
                <span className={styles.sparkleTag}>✦ Game Development</span>
                <span className={styles.sparkleTag}>✦ Visual Branding</span>
                <span className={styles.sparkleTag}>✦ Anime Key Visual</span>
                <span className={styles.sparkleTag}>✦ Commercial Art</span>
              </div>
            </FantasyFrame>
          </div>

          {/* 2. PROFICIENCY CONSTELLATIONS (NON-PERCENTAGE CLUSTERS) */}
          <div data-animate="profile-card">
            <FantasyFrame model="card" useKenneyBorder={false} corners={false} innerStroke={false} className="rounded-2xl border border-[#dfcfa8]/20 p-6 sm:p-7 bg-[#142f3b]/95 backdrop-blur-md">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-micro font-display text-[var(--color-accent-gold)] tracking-widest uppercase">
                  <span className="w-2 h-2 rotate-45 bg-[var(--color-accent-gold)]" />
                  <span>PROFICIENCY CONSTELLATIONS</span>
                </div>
                <span className="text-micro text-[var(--color-text-muted)] uppercase tracking-wider">
                  Core Competency Matrix
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Cluster 1: Illustration */}
                <div className="p-4 rounded-[var(--radius-panel)] bg-[#0d1624]/80 border border-[#ffa600]/30 hover:border-[#ffa600] transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-micro text-[#ffa600]">✦</span>
                    <h5 className="text-small font-display text-[#ffa600] font-semibold uppercase tracking-wider">
                      Illustration
                    </h5>
                  </div>
                  <ul className="text-small text-[var(--color-text-secondary)] space-y-1.5 leading-relaxed">
                    <li>&bull; Character Splash Art</li>
                    <li>&bull; Dynamic Poses &amp; Anatomy</li>
                    <li>&bull; Dramatic Lighting &amp; FX</li>
                    <li>&bull; Expressive Anime Aesthetics</li>
                  </ul>
                </div>

                {/* Cluster 2: Graphic Design */}
                <div className="p-4 rounded-[var(--radius-panel)] bg-[#0d1624]/80 border border-[#ff3ace]/30 hover:border-[#ff3ace] transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-micro text-[#ff3ace]">✦</span>
                    <h5 className="text-small font-display text-[#ff3ace] font-semibold uppercase tracking-wider">
                      Graphic Design
                    </h5>
                  </div>
                  <ul className="text-small text-[var(--color-text-secondary)] space-y-1.5 leading-relaxed">
                    <li>&bull; Brand Identity &amp; Logos</li>
                    <li>&bull; Event Posters &amp; Banners</li>
                    <li>&bull; Typography Composition</li>
                    <li>&bull; Merchandise &amp; Print Assets</li>
                  </ul>
                </div>

                {/* Cluster 3: Creative Tools */}
                <div className="p-4 rounded-[var(--radius-panel)] bg-[#0d1624]/80 border border-[#2dd4bf]/30 hover:border-[#2dd4bf] transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-micro text-[#2dd4bf]">✦</span>
                    <h5 className="text-small font-display text-[#2dd4bf] font-semibold uppercase tracking-wider">
                      Digital Arsenal
                    </h5>
                  </div>
                  <ul className="text-small text-[var(--color-text-secondary)] space-y-1.5 leading-relaxed">
                    <li>&bull; Ibis Paint X (Mastery)</li>
                    <li>&bull; Clip Studio Paint</li>
                    <li>&bull; Adobe Photoshop</li>
                    <li>&bull; Godot 4 &amp; GDScript</li>
                  </ul>
                </div>
              </div>
            </FantasyFrame>
          </div>

          {/* 3. FEATURED MASTERPIECE SHOWCASE TEASER */}
          <div data-animate="profile-card">
            <FantasyFrame model="gothic" useKenneyBorder={false} corners={false} innerStroke={false} className="rounded-2xl border border-[#dfcfa8]/20 p-6 bg-[#142f3b]/95 backdrop-blur-md">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-micro font-display text-[var(--color-accent-gold)] tracking-widest uppercase">
                  <span className="w-2 h-2 rotate-45 bg-[var(--color-accent-gold)]" />
                  <span>MASTERPIECE CHRONICLES &bull; PREVIEW</span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate?.("works")}
                  className="text-micro font-display text-[var(--color-accent-gold)] hover:underline cursor-pointer"
                >
                  VIEW ALL IN VAULT ✦
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Artwork 1: Takashi */}
                <div
                  onClick={() => onNavigate?.("works")}
                  className="group relative rounded-[var(--radius-panel)] overflow-hidden border border-[var(--color-border-subtle)] hover:border-[var(--color-accent-gold)] transition-all cursor-pointer bg-[#0c1322]"
                >
                  <div className="h-44 overflow-hidden">
                    <Image
                      src="/images/kurio/takashi.webp"
                      alt="Takashi Character Artwork"
                      width={380}
                      height={180}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3 bg-[#0c1424]">
                    <div className="text-micro text-[var(--color-accent-gold)] font-display uppercase tracking-wider">
                      CHARACTER ART &bull; KEY VISUAL
                    </div>
                    <div className="text-small font-display text-[var(--color-text-primary)] font-semibold mt-0.5">
                      Takashi &bull; Original Character
                    </div>
                  </div>
                </div>

                {/* Artwork 2: Unmei */}
                <div
                  onClick={() => onNavigate?.("works")}
                  className="group relative rounded-[var(--radius-panel)] overflow-hidden border border-[var(--color-border-subtle)] hover:border-[var(--color-accent-gold)] transition-all cursor-pointer bg-[#0c1322]"
                >
                  <div className="h-44 overflow-hidden">
                    <Image
                      src="/images/kurio/unmei.webp"
                      alt="Unmei Full Illustration Artwork"
                      width={380}
                      height={180}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-3 bg-[#0c1424]">
                    <div className="text-micro text-[#ff3ace] font-display uppercase tracking-wider">
                      FULL ILLUSTRATION &bull; MASTERPIECE
                    </div>
                    <div className="text-small font-display text-[var(--color-text-primary)] font-semibold mt-0.5">
                      Unmei &bull; Destiny Across the Stars
                    </div>
                  </div>
                </div>
              </div>
            </FantasyFrame>
          </div>
        </div>
      </div>

      <DecorativeDivider motif="diamond" size="lg" useKenneyAsset={true} className="mt-8" />

      {/* =========================================================
          COMMISSION CODEX MODAL (KENNEY GRAND FRAME)
      ========================================================= */}
      <EventModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        category="COMMISSION CODEX • GUIDELINES"
        title="Commission Terms & Production Pipeline"
        subtitle="Cleo Firman Ferdinand (Kurio) Creative Studio Guidelines"
        confirmText="Open WhatsApp Chat"
        onConfirm={() => {
          window.open("https://wa.me/6285646458409", "_blank");
          setModalOpen(false);
        }}
      >
        <div className="space-y-4 text-small text-[var(--color-text-secondary)] leading-relaxed">
          <div className="p-3.5 rounded-[var(--radius-panel)] bg-[#0d1626] border border-[var(--color-accent-gold)]/40">
            <h5 className="font-display text-[var(--color-accent-gold)] text-small uppercase tracking-wider font-semibold mb-1">
              ✦ Production Workflow
            </h5>
            <ol className="list-decimal list-inside space-y-1 text-micro text-[var(--color-text-primary)]">
              <li><strong>Briefing &amp; Concept:</strong> Penyerahan referensi karakter, pose, dan suasana.</li>
              <li><strong>Rough Sketch Draft:</strong> 1–2 opsi sketsa kasar untuk validasi komposisi awal.</li>
              <li><strong>Lineart &amp; Base Color:</strong> Pengecekan skema warna sebelum tahap shading.</li>
              <li><strong>Final Render &amp; Delivery:</strong> File resolusi tinggi (PNG/JPG/PSD) via cloud drive.</li>
            </ol>
          </div>

          <div>
            <h5 className="font-display text-[var(--color-text-primary)] text-small uppercase tracking-wider font-semibold mb-1">
              ✦ Direct Contact Channels
            </h5>
            <p>
              Hubungi langsung melalui <strong>WhatsApp (+62 856-4645-8409)</strong> atau kirim direct message di <strong>Instagram @kurio_sannn</strong> untuk konfirmasi ketersediaan slot dan estimasi waktu pengerjaan.
            </p>
          </div>
        </div>
      </EventModal>
    </div>
  );
}
