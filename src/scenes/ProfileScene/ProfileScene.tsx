"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Code, GameController, PaintBrush, Sparkle, Trophy } from "@phosphor-icons/react";
import { SceneProps } from "@/types/scene";
import { EventModal } from "@/components/ui";
import { StudioBento } from "@/components/ui/StudioBento";
import { CREATOR_CONTACT, CV_PATH } from "@/data/creator";
import { PROJECTS_DATA } from "@/data/projects";
import styles from "./ProfileScene.module.css";

const PROFILE_CHANNELS = CREATOR_CONTACT.filter((channel) => channel.id !== "email-studio");
const SHORT_CHANNEL_LABELS: Partial<Record<(typeof PROFILE_CHANNELS)[number]["id"], string>> = {
  "email-cv": "Surel",
  "instagram-studio": "IG Studio",
};

const FEATURED_WORKS = [
  { slug: "genbi-hub", name: "GenBI-Hub", category: "Web & CMS", cover: "/images/projects/genbi-hub.svg" },
  { slug: "clara", name: "CLARA", category: "AI Kontrak", cover: "/images/projects/clara.svg" },
  { slug: "unmei", name: "Unmei", category: "Ilustrasi", cover: "/images/kurio/unmei.webp" },
] as const;

const ACHIEVEMENTS = [
  {
    title: "GenBI Bank Indonesia 2026",
    detail: "Penerima Beasiswa & Arsitek GenBI-Hub CMS",
  },
  {
    title: "GSA 2026 Top 100",
    detail: "Google Student Ambassador Indonesia",
  },
  {
    title: "Kepala Departemen Media Kreatif",
    detail: "Veteran Robotika UPN \"Veteran\" Jawa Timur",
  },
  {
    title: "CLARA, Best Innovation Product",
    detail: "Hackathon ExplorAItion oleh Komdigi dan Ngalup.co",
  },
] as const;

const DISCIPLINES = [
  { title: "Gim Godot 4", sub: "RPG & Simulasi 3D", icon: GameController },
  { title: "Web & AI", sub: "Next.js & Python", icon: Code },
  { title: "UI/UX & Seni", sub: "Glass & Ilustrasi", icon: PaintBrush },
] as const;

export function ProfileScene({ onNavigate }: Pick<SceneProps, "onNavigate">) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className="bento-shell">
      <header className="bento-tile bento-strip-header">
        <div className="bento-strip-title-group">
          <h1>Mengenal Kurio Studio</h1>
          <p className="hidden lg:inline">
            Desain UI/UX, pengembangan web, AI, dan gim Godot 4.
          </p>
        </div>
      </header>

      <div className={styles.bentoGrid}>
        <div className={styles.leftCol}>
          <article className="bento-tile bento-tile-accent p-3.5 flex flex-col gap-2.5">
            <div>
              <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-[var(--color-border-subtle)]">
                <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--color-accent-interactive)]">
                  Identitas &amp; Studio
                </span>
                <span className="text-[11px] font-medium text-[var(--color-text-muted)]">
                  Magetan (63319) &amp; Surabaya
                </span>
              </div>

              <div className="flex items-start gap-3.5">
                <div className={styles.portraitMedia}>
                  <Image
                    src="/images/kurio/PORTO.webp"
                    alt="Potret Cleo Firman Ferdinand"
                    fill
                    sizes="88px"
                    className="object-contain object-center"
                    loading="eager"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <span className={styles.sparkleTag}>Kurio</span>
                  <h2 className="mt-1.5 text-[18px] font-bold leading-tight tracking-tight text-[var(--color-text-primary)]">
                    Cleo Firman Ferdinand
                  </h2>
                  <p className="mt-1 text-[12px] font-semibold text-[var(--color-accent-interactive)] leading-snug">
                    UI/UX Designer &amp; Web Developer, Godot 4 Game Dev &amp; AI Engineer
                  </p>
                </div>
              </div>

              <dl className={styles.profileFacts}>
                <div>
                  <dt>Pendidikan</dt>
                  <dd>S-1 Informatika</dd>
                  <dd>UPN &ldquo;Veteran&rdquo; Jawa Timur</dd>
                  <dd>2024 - Sekarang</dd>
                </div>
                <div>
                  <dt>Pengakuan</dt>
                  <dd>GenBI Bank Indonesia 2026</dd>
                  <dd>GSA 2026 Top 100</dd>
                </div>
              </dl>
            </div>

            <div className={styles.quickChannels} role="group" aria-label="Kanal kontak">
              {PROFILE_CHANNELS.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.url}
                  target={channel.url.startsWith("https:") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className={styles.contactChip}
                  title={channel.label + ": " + channel.value}
                >
                  {SHORT_CHANNEL_LABELS[channel.id] ?? channel.label}
                </a>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a href={CV_PATH} download className="bento-chip-btn bento-chip-btn-primary">
                Unduh CV
              </a>
              <button type="button" onClick={() => setModalOpen(true)} className="bento-chip-btn">
                Alur Komisi
              </button>
            </div>
          </article>

          <article className="bento-tile p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--color-accent-interactive)]">
                Disiplin &amp; Pintasan
              </span>
              <span className="text-[11px] text-[var(--color-text-muted)]">3 Pilar Aktif</span>
            </div>

            <div className={styles.disciplinesGrid}>
              {DISCIPLINES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="p-2 rounded-[13px] bg-[var(--color-bg-subpanel)] border border-[var(--color-border-subtle)]"
                  >
                    <Icon size={16} className="text-[var(--color-accent-interactive)] mb-1" aria-hidden="true" />
                    <strong className="block text-[11.5px] font-semibold text-[var(--color-text-primary)] leading-tight">
                      {item.title}
                    </strong>
                    <span className="block text-[10px] text-[var(--color-text-muted)] leading-tight mt-0.5">
                      {item.sub}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className={styles.statsGrid}>
              <button
                type="button"
                onClick={() => onNavigate?.("works")}
                className="p-2 rounded-[13px] bg-[var(--color-google-blue-tint)] border border-[var(--color-google-blue-border)] hover:border-[var(--color-accent-interactive)] text-left cursor-pointer transition-colors"
              >
                <strong className="block text-[15px] font-bold text-[var(--color-accent-interactive)] leading-none">
                  {PROJECTS_DATA.length}
                </strong>
                <span className="block text-[10.5px] font-semibold text-[var(--color-text-primary)] mt-1">
                  Karya →
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate?.("journey")}
                className="p-2 rounded-[13px] bg-[var(--color-bg-subpanel)] border border-[var(--color-border-subtle)] hover:border-[var(--color-border-bold)] text-left cursor-pointer transition-colors"
              >
                <strong className="block text-[15px] font-bold text-[var(--color-text-primary)] leading-none">
                  6
                </strong>
                <span className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mt-1">
                  Babak →
                </span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate?.("contact")}
                className="p-2 rounded-[13px] bg-[var(--color-bg-subpanel)] border border-[var(--color-border-subtle)] hover:border-[var(--color-border-bold)] text-left cursor-pointer transition-colors"
              >
                <strong className="block text-[15px] font-bold text-[var(--color-text-primary)] leading-none">
                  24j
                </strong>
                <span className="block text-[10.5px] font-semibold text-[var(--color-text-secondary)] mt-1">
                  Hubungi →
                </span>
              </button>
            </div>
          </article>
        </div>

        <div className={styles.rightCol}>
          <div className={styles.rightUpperSplit}>
            <article className="bento-tile p-3.5 flex flex-col gap-2.5">
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                <h2 className="studio-eyebrow">
                  <Sparkle size={14} weight="fill" aria-hidden="true" /> Filosofi Karya
                </h2>
                <span className="text-[11px] font-medium text-[var(--color-text-muted)]">Rekayasa &amp; Seni</span>
              </div>

              <p className="text-[17px] font-bold leading-snug tracking-tight text-[var(--color-text-primary)]">
                &ldquo;Menyatukan rekayasa perangkat lunak, kecerdasan buatan, dan rasa seni visual&rdquo;
              </p>

              <p className="text-[12.5px] text-[var(--color-text-secondary)] leading-relaxed">
                Mengembangkan <em>ARCANA</em> dan <em>E-Library &amp; LMS</em> di BUMN PTPN I Regional 5.
                Pengalaman lainnya mencakup dukungan IT di PT Mijiale Sukses Indonesia serta pengembangan <em>Kurio Studio</em> dan gim <em>Dear, Tomorrow.</em>
              </p>

              <ul className={styles.featuredWorks} aria-label="Karya pilihan">
                {FEATURED_WORKS.map((work) => (
                  <li key={work.slug}>
                    <Link href={"/works/" + work.slug} className={styles.featuredWork}>
                      <div className={styles.featuredMedia}>
                        <Image
                          src={work.cover}
                          alt=""
                          fill
                          sizes="(max-width: 1023px) 32vw, 125px"
                          unoptimized={work.cover.endsWith(".svg")}
                          className="object-cover"
                        />
                      </div>
                      <div className={styles.featuredCaption}>
                        <strong>{work.name}</strong>
                        <span>{work.category}</span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </article>

            <article className="bento-tile p-3.5 flex flex-col gap-2.5">
              <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                <h2 className="studio-eyebrow">
                  <Trophy size={14} weight="fill" aria-hidden="true" /> Sorotan &amp; Pencapaian
                </h2>
                <span className="text-[11px] font-medium text-[var(--color-text-muted)]">2026</span>
              </div>

              <ul className={styles.achievementsList}>
                {ACHIEVEMENTS.map((item) => (
                  <li key={item.title} className={styles.achievement}>
                    <strong className="block text-[12px] font-semibold text-[var(--color-text-primary)] leading-tight">
                      {item.title}
                    </strong>
                    <span className="block text-[11px] text-[var(--color-text-secondary)] leading-tight mt-0.5">
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <StudioBento ctaLabel="Buka Karya" ctaScene="works" onNavigate={onNavigate} />
        </div>
      </div>

      <EventModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        category="Panduan Komisi & Kolaborasi"
        title="Ketentuan dan Alur Kolaborasi"
        subtitle="Cleo Firman Ferdinand (Kurio) Studio"
        confirmText="Hubungi melalui WhatsApp"
        onConfirm={() => {
          window.open("https://wa.me/6285646458409", "_blank", "noopener,noreferrer");
          setModalOpen(false);
        }}
      >
        <div className="space-y-4 text-small text-[var(--color-text-secondary)] leading-relaxed">
          <div className="p-4 rounded-[18px] bg-[var(--color-bg-subpanel)] border border-[var(--color-border-subtle)]">
            <h5 className="font-semibold text-[var(--color-accent-interactive)] text-small mb-2">
              Tahapan Produksi
            </h5>
            <ol className="list-decimal list-inside space-y-1.5 text-small text-[var(--color-text-primary)]">
              <li><strong>Arahan dan Konsep:</strong> Penyerahan referensi, kebutuhan teknis, dan tujuan proyek.</li>
              <li><strong>Sketsa atau Purwarupa:</strong> Validasi komposisi visual maupun arsitektur alur pengguna.</li>
              <li><strong>Implementasi &amp; Iterasi:</strong> Pembangunan kode produksi atau pewarnaan detail berlapis.</li>
              <li><strong>Serah Terima Akhir:</strong> Penyerahan repositori teruji atau berkas desain resolusi tinggi.</li>
            </ol>
          </div>

          <div>
            <h5 className="font-semibold text-[var(--color-text-primary)] text-small mb-1">
              Saluran Kontak Langsung
            </h5>
            <p>
              Hubungi langsung melalui <strong className="text-[var(--color-text-primary)]">WhatsApp (+62 856-4645-8409)</strong>, lihat kode sumber di <strong className="text-[var(--color-text-primary)]">GitHub @KurioSannn</strong>, atau kirim pesan ke <strong className="text-[var(--color-text-primary)]">Instagram @kurio_sannn</strong>.
            </p>
          </div>
        </div>
      </EventModal>
    </div>
  );
}
