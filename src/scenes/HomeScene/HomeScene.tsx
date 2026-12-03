"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, DownloadSimple, Sparkle, X } from "@phosphor-icons/react";
import { SceneProps } from "@/types/scene";
import { KurioBlackHole3D, type OrbitTechSelection } from "@/components/three/KurioBlackHole3D";
import { getProjectBySlug, PROJECTS_DATA } from "@/data/projects";
import { buildAssistantReply, type AssistantAction } from "@/lib/kurioAssistant";
import { useExperienceStore, useHydratedStore } from "@/stores";
import styles from "./HomeScene.module.css";

interface HeroAnswerState {
  question: string;
  projectTitle?: string;
  answer: string;
  actions: AssistantAction[];
}

const ORBIT_PROJECTS = {
  godot: { slug: "destiny-realms" },
  react: { slug: "kurio-studio" },
  nextjs: { slug: "genbi-hub" },
  typescript: { slug: "fafa-perceptual" },
  threejs: { slug: "silatara" },
  tailwind: { slug: "kurionime" },
  figma: { slug: "nusatales" },
  vite: { slug: "lingoland" },
  javascript: { slug: "pacul", detail: "TensorFlow.js membantu pengguna mengklasifikasikan material daur ulang langsung di browser." },
  python: { slug: "kurio-brain" },
  laravel: { slug: "nearasa" },
  php: { slug: "nearasa" },
  supabase: { slug: "nobnob-ai" },
  postgresql: { slug: "lingoland", detail: "Basis data PostgreSQL diakses melalui Supabase dalam pengalaman belajar bahasa 3D." },
  git: { slug: "nusantara-itcas", detail: "Kode sumber simulator dan riwayat rilis dikelola di repositori Git." },
  vercel: { slug: "pacul", detail: "Marketplace daur ulang dengan dasbor tiga peran dan peta penjemputan dirilis di Vercel." },
} satisfies Record<OrbitTechSelection["id"], { slug: string; detail?: string }>;

const PROMPT_SAMPLES = [
  "Tunjukkan karya gim Godot 4 terbaikmu",
  "Apa proyek GenBI-Hub dan SILATARA?",
  "Apa saja tech stack utama Kurio",
  "Saya ingin mengajak kolaborasi proyek",
] as const;

const HERO_SHORTCUT = "inline-flex min-h-8 items-center gap-1.5 rounded-full border border-[var(--color-border-subtle)] bg-[var(--glass-bg-regular)] px-3 py-1 text-xs font-semibold text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-google-blue-border)] hover:text-[var(--color-accent-interactive)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent-interactive)]";

function HeroPromptBar({
  reducedMotion,
  onSubmit,
}: {
  reducedMotion: boolean;
  onSubmit: (question: string) => void;
}) {
  const [promptInput, setPromptInput] = useState("");
  const [isInputFocused, setIsInputFocused] = useState(false);
  const typewriterLayerRef = useRef<HTMLSpanElement>(null);
  const caretRef = useRef<HTMLSpanElement>(null);
  const typewriterRef = useRef({ sampleIndex: 0, charCount: 0, deleting: false });
  const isActive = isInputFocused || promptInput.length > 0;

  useEffect(() => {
    if (isActive) return;

    const layer = typewriterLayerRef.current;
    const caret = caretRef.current;
    if (!layer || !caret) return;

    const samples = Array.from(layer.querySelectorAll<HTMLSpanElement>("[data-prompt-sample]"));
    const typewriter = typewriterRef.current;
    let widths: number[][] = [];
    let timerId: number | undefined;

    // Keep the text geometry fixed and reveal it with a clip while moving the caret.
    const paint = () => {
      const sampleIndex = reducedMotion ? 0 : typewriter.sampleIndex;
      const sampleWidths = widths[sampleIndex];
      const fullWidth = sampleWidths[sampleWidths.length - 1];
      const visibleWidth = reducedMotion ? fullWidth : sampleWidths[typewriter.charCount];
      samples[sampleIndex].style.clipPath = `inset(0 ${Math.max(0, fullWidth - visibleWidth)}px 0 0)`;
      caret.style.transform = `translate3d(${visibleWidth}px, 0, 0)`;
    };

    const measureSamples = () => {
      const range = document.createRange();
      widths = samples.map((sample) => {
        const text = sample.firstChild;
        if (!text) return [0];

        const prefixWidths = [0];
        const textLength = text.textContent?.length ?? 0;
        range.setStart(text, 0);
        for (let index = 1; index <= textLength; index++) {
          range.setEnd(text, index);
          prefixWidths.push(range.getBoundingClientRect().width);
        }
        return prefixWidths;
      });
      paint();
    };

    const schedule = () => {
      const fullLength = PROMPT_SAMPLES[typewriter.sampleIndex].length;
      let delayMs = 50;
      if (typewriter.deleting) {
        delayMs = typewriter.charCount === 0 ? 260 : 24;
      } else if (typewriter.charCount === fullLength) {
        delayMs = 1500;
      }

      timerId = window.setTimeout(() => {
        if (typewriter.deleting) {
          if (typewriter.charCount > 0) {
            typewriter.charCount--;
          } else {
            typewriter.sampleIndex = (typewriter.sampleIndex + 1) % PROMPT_SAMPLES.length;
            typewriter.deleting = false;
          }
        } else if (typewriter.charCount < fullLength) {
          typewriter.charCount++;
        } else {
          typewriter.deleting = true;
        }
        paint();
        schedule();
      }, delayMs);
    };

    for (const sample of samples) sample.style.clipPath = "inset(0 100% 0 0)";
    measureSamples();
    const observer = new ResizeObserver(measureSamples);
    for (const sample of samples) observer.observe(sample);

    if (!reducedMotion) schedule();

    return () => {
      window.clearTimeout(timerId);
      observer.disconnect();
    };
  }, [isActive, reducedMotion]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const sampleIndex = reducedMotion ? 0 : typewriterRef.current.sampleIndex;
    onSubmit(promptInput.trim() || PROMPT_SAMPLES[sampleIndex]);
    setPromptInput("");
  };

  const handleBlurCapture = (event: React.FocusEvent<HTMLFormElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsInputFocused(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      onBlurCapture={handleBlurCapture}
      className="w-full max-w-[560px] mt-3.5 sm:mt-5"
    >
      <div className="hero-prompt-bar" data-active-mode={isActive ? "true" : "false"}>
        <span aria-hidden="true" className="hero-prompt-dot" />

        <div className="hero-prompt-field">
          <input
            type="text"
            value={promptInput}
            onFocus={() => setIsInputFocused(true)}
            onChange={(event) => setPromptInput(event.target.value)}
            spellCheck={false}
            autoComplete="off"
            aria-label="Tanya Asisten Kurio atau cari karya"
            className="hero-prompt-input"
          />
          <span
            aria-hidden="true"
            className="hero-prompt-typewriter"
            style={{ visibility: isActive ? "hidden" : undefined }}
          >
            <span ref={typewriterLayerRef} className="inline-grid shrink-0 items-center">
              {PROMPT_SAMPLES.map((sample) => (
                <span
                  key={sample}
                  data-prompt-sample
                  className="[grid-area:1/1] justify-self-start"
                  style={{ clipPath: "inset(0 100% 0 0)" }}
                >
                  {sample}
                </span>
              ))}
              <span
                ref={caretRef}
                className="hero-prompt-caret [grid-area:1/1] justify-self-start"
                data-static={reducedMotion ? "true" : "false"}
              />
            </span>
          </span>
        </div>

        <button type="submit" className="hero-prompt-submit">
          <span>{isActive ? "KIRIM" : "TANYA"}</span>
          <span aria-hidden="true">↵</span>
        </button>
      </div>
    </form>
  );
}

export interface HomeSceneProps extends SceneProps {
  onBlackHoleReady?: () => void;
}

export function HomeScene({ onNavigate, onBlackHoleReady }: HomeSceneProps) {
  const heroAnchorRef = useRef<HTMLDivElement>(null);

  const reducedMotion = useExperienceStore((s) => s.reducedMotion);
  const theme = useHydratedStore((s) => s.theme, "light");

  const [heroAnswer, setHeroAnswer] = useState<HeroAnswerState | null>(null);

  useEffect(() => {
    if (!heroAnswer) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setHeroAnswer(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [heroAnswer]);

  const handleOrbitTechSelect = useCallback((item: OrbitTechSelection) => {
    const match = ORBIT_PROJECTS[item.id];
    const project = getProjectBySlug(match.slug);
    if (!project) return;

    setHeroAnswer({
      question: item.name,
      projectTitle: project.title,
      answer: "detail" in match ? match.detail : project.subtitle,
      actions: [{ label: "Buka Karya", href: `/works/${project.slug}` }],
    });
  }, []);

  const handleHeroPromptSubmit = (question: string) => {
    const reply = buildAssistantReply(question);
    setHeroAnswer({
      question,
      answer: reply.text,
      actions: reply.actions,
    });
  };

  return (
    <section
      className={styles.heroStage}
      aria-label="Beranda Kurio Studio"
    >
      <div className={styles.heroClouds} aria-hidden="true" />

      {/* Full-Viewport 100vw x 100dvh 3D Black Hole + K Monogram + 16 Stack Dual Orbit */}
      <KurioBlackHole3D
        theme={theme}
        reducedMotion={reducedMotion}
        className={styles.heroBlackHoleCanvas}
        onReady={onBlackHoleReady}
        onTechSelect={handleOrbitTechSelect}
        orbitExclusionRef={heroAnchorRef}
      />

      {/* Foreground anchor for the headline, answers, and prompt */}
      <div className={styles.heroForeground}>
        <div
          ref={heroAnchorRef}
          className={`${styles.heroAnchorBox} md:mb-[clamp(2.5rem,7dvh,5.5rem)]`}
          data-animate="hero-anchor"
        >
          {heroAnswer ? (
            <div
              role="region"
              aria-live="polite"
              aria-label="Kartu jawaban cepat Kurio Studio"
              className={`${styles.heroAnswerCard} ios-glass-elevated`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="inline-flex w-6 h-6 rounded-full items-center justify-center bg-[var(--color-accent-interactive)] text-white shrink-0">
                    <Sparkle size={12} weight="fill" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-[var(--color-accent-interactive)]">
                      {heroAnswer.projectTitle ? "Teknologi dalam karya" : "Jawaban Studio"}
                    </div>
                    <p className="text-xs font-semibold text-[var(--color-text-secondary)] truncate">
                      {heroAnswer.question}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setHeroAnswer(null)}
                  aria-label="Tutup kartu jawaban"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-bg-chip)] hover:bg-[var(--color-google-blue-tint)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors shrink-0 cursor-pointer"
                >
                  <X size={14} weight="bold" aria-hidden="true" />
                </button>
              </div>

              <div className={`${styles.heroAnswerScroll} mt-3 pr-1`}>
                {heroAnswer.projectTitle && (
                  <h2 className={styles.heroProjectTitle}>{heroAnswer.projectTitle}</h2>
                )}
                <p className="text-sm sm:text-[15px] text-[var(--color-text-primary)] leading-relaxed">
                  {heroAnswer.answer}
                </p>
              </div>

              {heroAnswer.actions.length > 0 && (
                <div className="mt-3.5 pt-3 border-t border-[var(--color-border-subtle)] flex flex-wrap gap-2">
                  {heroAnswer.actions.map((action) =>
                    action.href ? (
                      <Link
                        key={action.label}
                        href={action.href}
                        className="inline-flex items-center gap-1.5 min-h-8 px-3 py-1 rounded-full bg-[var(--color-google-blue-tint)] border border-[var(--color-google-blue-border)] text-xs font-semibold text-[var(--color-accent-interactive)] hover:opacity-85 transition-opacity"
                      >
                        <span>{action.label}</span>
                        <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                      </Link>
                    ) : (
                      <button
                        key={action.label}
                        type="button"
                        onClick={() => action.scene && onNavigate?.(action.scene)}
                        className="inline-flex items-center gap-1.5 min-h-8 px-3 py-1 rounded-full bg-[var(--color-bg-chip)] hover:bg-[var(--color-google-blue-tint)] border border-[var(--color-border-subtle)] hover:border-[var(--color-google-blue-border)] text-xs font-semibold text-[var(--color-text-primary)] hover:text-[var(--color-accent-interactive)] transition-colors cursor-pointer"
                      >
                        <span>{action.label}</span>
                        <ArrowRight size={13} weight="bold" aria-hidden="true" />
                      </button>
                    )
                  )}
                </div>
              )}
            </div>
          ) : (
            <>
              <p className="mb-3 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-[var(--color-border-subtle)] bg-[var(--glass-bg-regular)] px-3 py-1.5 text-xs text-[var(--color-text-secondary)]">
                <span
                  aria-hidden="true"
                  className={`size-1.5 shrink-0 rounded-full bg-[var(--color-accent-interactive)] ${reducedMotion ? "" : "motion-safe:animate-pulse"}`}
                />
                <span className="font-semibold text-[var(--color-text-primary)]">Kurio Studio</span>
                <span aria-hidden="true">|</span>
                <span>Godot 4, Web/AI &amp; UI/UX</span>
              </p>
              <div className={styles.heroTitleFrame}>
                <span className={styles.heroTitleCadLine} aria-hidden="true" />
                <h1 className="font-display text-[var(--color-text-primary)]">
                  Membangun dunia. Menghidupkan imajinasi.
                </h1>
              </div>

              <p className="mt-2.5 sm:mt-4 text-sm sm:text-body-lg text-[var(--color-text-secondary)] max-reading-line leading-relaxed">
                Saya <strong className="font-semibold text-[var(--color-text-primary)]">Cleo Firman Ferdinand</strong>{" "}
                atau <strong className="font-semibold text-[var(--color-accent-interactive)]">Kurio</strong>, Game Dev
                Godot 4, Web dan AI Engineer, desainer UI/UX, serta ilustrator yang menyatukan cerita, kode,
                dan sistem visual modern.
              </p>
            </>
          )}

          <HeroPromptBar reducedMotion={reducedMotion} onSubmit={handleHeroPromptSubmit} />
          <nav aria-label="Pintasan Beranda" className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-3 sm:gap-2">
            <button
              type="button"
              onClick={() => onNavigate?.("works")}
              className={`${HERO_SHORTCUT} cursor-pointer`}
            >
              Lihat {PROJECTS_DATA.length} Karya
              <ArrowRight size={13} weight="bold" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.("profile")}
              className={`${HERO_SHORTCUT} cursor-pointer`}
            >
              Profil &amp; Stack
            </button>
            <a href="/files/CV-Cleo-Firman-Ferdinand.pdf" download className={HERO_SHORTCUT}>
              <DownloadSimple size={13} weight="bold" aria-hidden="true" />
              Unduh CV (PDF)
            </a>
          </nav>
        </div>
      </div>
    </section>
  );
}
