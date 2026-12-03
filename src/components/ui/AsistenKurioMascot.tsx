"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowUpRight, PaperPlaneTilt, Sparkle, X } from "@phosphor-icons/react";
import { useReducedMotion } from "motion/react";
import { useExperienceStore, useHydratedStore } from "@/stores";
import type { AssistantAction } from "@/lib/kurioAssistant";
import type { SceneId } from "@/types/scene";

const PRESET_QUESTIONS = [
  "Apa itu GenBI-Hub?",
  "Ceritakan tentang SILATARA",
  "Tech stack utama Kurio?",
  "Alur komisi dan kolaborasi?",
] as const;

export interface AsistenKurioMascotProps {
  onNavigate?: (scene: SceneId) => void;
}

/**
 * Maskot 3D biru kobalt interaktif "Asisten Kurio" dengan mata pelacak kursor,
 * gelembung sapaan iOS Liquid Glass, dan panel tanya jawab berbasis data real proyek.
 */
export function AsistenKurioMascot({ onNavigate }: AsistenKurioMascotProps) {
  const router = useRouter();
  const uid = useId();
  const systemReduced = useReducedMotion();
  const reducedMotion = useExperienceStore((s) => s.reducedMotion) || Boolean(systemReduced);
  const theme = useHydratedStore((s) => s.theme, "light");

  const currentScene = useExperienceStore((s) => s.currentScene);
  const assistantOpen = useExperienceStore((s) => s.assistantOpen);
  const assistantMessages = useExperienceStore((s) => s.assistantMessages);
  const openAssistant = useExperienceStore((s) => s.openAssistant);
  const closeAssistant = useExperienceStore((s) => s.closeAssistant);
  const setScene = useExperienceStore((s) => s.setScene);

  const [bubbleDismissed, setBubbleDismissed] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const mascotBtnRef = useRef<HTMLButtonElement>(null);
  const pupilsRef = useRef<SVGGElement>(null);
  const pupilHighlightsRef = useRef<SVGGElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleNavigateTarget = (action: AssistantAction) => {
    closeAssistant();
    if (action.href) {
      if (/^https?:\/\//.test(action.href)) window.location.assign(action.href);
      else router.push(action.href);
      return;
    }
    if (action.scene) {
      if (onNavigate) {
        onNavigate(action.scene);
      } else {
        setScene(action.scene);
        router.push(`/#${action.scene}`);
      }
    }
  };

  const submitQuestion = (rawText: string) => {
    const clean = rawText.trim();
    if (!clean) return;
    openAssistant(clean);
    setInputValue("");
  };

  useEffect(() => {
    if (assistantOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  }, [assistantMessages.length, assistantOpen, reducedMotion]);

  useEffect(() => {
    if (typeof window === "undefined" || reducedMotion) return;

    const btn = mascotBtnRef.current;
    const pupils = pupilsRef.current;
    const highlights = pupilHighlightsRef.current;
    if (!btn || !pupils || !highlights) return;

    let frame: number | null = null;
    let pointerX = 0;
    let pointerY = 0;
    let pupilTransform = "";
    let highlightTransform = "";

    const updatePupils = () => {
      frame = null;
      const rect = btn.getBoundingClientRect();
      const dx = pointerX - (rect.left + rect.width / 2);
      const dy = pointerY - (rect.top + rect.height / 2);
      const scale = 2.6 / Math.max(220, Math.hypot(dx, dy));
      const ox = dx * scale;
      const oy = dy * scale;
      const nextPupilTransform = `translate3d(${(1 + ox).toFixed(2)}px, ${oy.toFixed(2)}px, 0)`;
      const nextHighlightTransform = `translate3d(${(1 + ox * 0.85).toFixed(2)}px, ${(oy * 0.85).toFixed(2)}px, 0)`;

      if (nextPupilTransform !== pupilTransform) {
        pupilTransform = nextPupilTransform;
        pupils.style.transform = pupilTransform;
      }
      if (nextHighlightTransform !== highlightTransform) {
        highlightTransform = nextHighlightTransform;
        highlights.style.transform = highlightTransform;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (frame === null) frame = window.requestAnimationFrame(updatePupils);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      if (frame !== null) window.cancelAnimationFrame(frame);
      pupils.style.transform = "";
      highlights.style.transform = "";
    };
  }, [reducedMotion]);

  const isKosmik = theme === "kosmik";
  const compactHomeLauncher = currentScene === "home" && Boolean(onNavigate);

  return (
    <div className={`fixed right-3 bottom-[82px] md:right-6 md:bottom-6 z-[55] flex flex-col items-end pointer-events-none ${
      compactHomeLauncher ? "max-sm:right-2 max-sm:bottom-[calc(67px_+_max(10px,env(safe-area-inset-bottom)))]" : ""
    }`}>
      {assistantOpen && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label="Panel Tanya Asisten Kurio"
          className="pointer-events-auto mb-3 w-[min(calc(100vw-24px),380px)] max-h-[min(74svh,560px)] flex flex-col rounded-[26px] ios-glass-elevated overflow-hidden shadow-2xl"
        >
          <div className="flex items-center justify-between gap-3 px-4 py-3.5 border-b border-[var(--color-border-subtle)]">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex w-7 h-7 rounded-full items-center justify-center bg-[#1d6cf5] text-white shadow-[0_6px_16px_rgba(29,108,245,0.38)] shrink-0">
                <Sparkle size={14} weight="fill" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="text-xs font-bold tracking-tight text-[var(--color-text-primary)] truncate">
                  Asisten Kurio
                </h2>
                <p className="text-[11px] text-[var(--color-text-muted)] truncate">
                  Panduan karya, stack, dan kolaborasi
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={closeAssistant}
              aria-label="Tutup Asisten Kurio"
              className="w-7 h-7 rounded-full inline-flex items-center justify-center bg-[var(--color-bg-chip)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] border border-[var(--color-border-subtle)] transition-colors cursor-pointer shrink-0"
            >
              <X size={14} weight="bold" aria-hidden="true" />
            </button>
          </div>

          <div
            data-lenis-prevent=""
            className="flex-1 overflow-y-auto px-4 py-3 space-y-3 text-[13px] leading-relaxed"
          >
            {assistantMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[90%] rounded-[18px] px-3.5 py-2.5 ${
                    msg.sender === "user"
                      ? "bg-[#1d6cf5] text-white rounded-br-[6px] shadow-sm"
                      : "bg-[var(--color-bg-subpanel)] text-[var(--color-text-primary)] border border-[var(--color-border-subtle)] rounded-bl-[6px]"
                  }`}
                >
                  {msg.text}
                </div>

                {msg.actions && msg.actions.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {msg.actions.map((action) => (
                      <button
                        key={action.label}
                        type="button"
                        onClick={() => handleNavigateTarget(action)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-[var(--color-google-blue-tint)] border border-[var(--color-google-blue-border)] text-[var(--color-accent-interactive)] hover:bg-[var(--color-google-blue-tint-strong)] transition-colors cursor-pointer"
                      >
                        <span>{action.label}</span>
                        {action.href ? (
                          <ArrowUpRight size={12} weight="bold" aria-hidden="true" />
                        ) : (
                          <ArrowRight size={12} weight="bold" aria-hidden="true" />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="px-3.5 pt-2 pb-1.5 border-t border-[var(--color-border-subtle)] flex flex-wrap gap-1.5">
            {PRESET_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => submitQuestion(q)}
                className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[var(--color-bg-chip)] hover:bg-[var(--color-google-blue-tint)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent-interactive)] border border-[var(--color-border-subtle)] transition-colors cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              submitQuestion(inputValue);
            }}
            className="p-3 pt-1.5 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Tanya karya atau stack..."
              aria-label="Tulis pertanyaan untuk Asisten Kurio"
              className="flex-1 min-w-0 h-10 px-3.5 rounded-full bg-[var(--color-bg-subpanel)] border border-[var(--color-border-medium)] text-[13px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-border-bold)]"
            />
            <button
              type="submit"
              aria-label="Kirim pertanyaan"
              className="h-10 px-3.5 rounded-full inline-flex items-center justify-center gap-1.5 bg-[var(--color-cta-bg)] hover:bg-[var(--color-cta-hover-bg)] text-[var(--color-cta-text)] hover:text-[var(--color-cta-hover-text)] text-xs font-semibold transition-colors cursor-pointer shrink-0"
            >
              <span>Tanya</span>
              <PaperPlaneTilt size={13} weight="fill" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      <div className="relative flex flex-col items-end pointer-events-auto">
        {compactHomeLauncher && !assistantOpen && !bubbleDismissed && (
          <div
            className="hidden md:block mb-2.5 mr-2 max-w-[288px] rounded-[22px] rounded-br-[6px] p-3.5 pr-9 ios-glass-elevated relative shadow-lg cursor-pointer transition-transform hover:-translate-y-0.5"
            onClick={() => openAssistant()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openAssistant();
              }
            }}
            aria-label="Buka panel Asisten Kurio"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setBubbleDismissed(true);
              }}
              aria-label="Tutup sapaan Asisten Kurio"
              className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full inline-flex items-center justify-center bg-[var(--color-bg-chip)] hover:bg-[var(--color-google-blue-tint)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] border border-[var(--color-border-subtle)] transition-colors cursor-pointer"
            >
              <X size={12} weight="bold" aria-hidden="true" />
            </button>

            <div className="text-[11px] font-bold text-[var(--color-accent-interactive)] mb-1">
              Asisten Kurio
            </div>
            <p className="text-[12.5px] font-medium leading-[1.45] text-[var(--color-text-primary)]">
              Bingung mulai dari mana? Tanya soal karya atau stack Kurio di sini.
            </p>
          </div>
        )}

        <button
          ref={mascotBtnRef}
          type="button"
          onClick={() => (assistantOpen ? closeAssistant() : openAssistant())}
          aria-expanded={assistantOpen}
          aria-label={assistantOpen ? "Tutup Asisten Kurio" : "Tanya Asisten Kurio"}
          className={`group relative w-12 h-12 md:w-[72px] md:h-[72px] flex items-center justify-center rounded-full border-0 bg-transparent cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--color-google-blue)] focus-visible:outline-offset-2 transition-transform duration-300 hover:scale-105 active:scale-95 ${
            reducedMotion ? "" : "animate-[kurio-mascot-float_4.2s_ease-in-out_infinite]"
          } ${compactHomeLauncher ? "max-sm:size-9 max-sm:animate-none" : ""}`}
        >
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-1 rounded-full blur-lg transition-opacity duration-300 group-hover:opacity-95 ${
              compactHomeLauncher ? "max-sm:blur-[4px]" : ""
            }`}
            style={{
              background: isKosmik
                ? "radial-gradient(circle, rgba(37, 99, 235, 0.55), rgba(59, 130, 246, 0.2) 60%, transparent 78%)"
                : "radial-gradient(circle, rgba(29, 108, 245, 0.36), rgba(96, 165, 250, 0.16) 60%, transparent 78%)",
            }}
          />

          <svg
            viewBox="0 0 100 100"
            className={`relative z-[1] w-full h-full drop-shadow-[0_12px_22px_rgba(14,63,169,0.42)] ${
              compactHomeLauncher ? "max-sm:drop-shadow-[0_3px_6px_rgba(14,63,169,0.28)]" : ""
            }`}
            aria-hidden="true"
          >
            <defs>
              <radialGradient id={`${uid}-body`} cx="34%" cy="28%" r="72%">
                <stop offset="0%" stopColor="#72b9ff" />
                <stop offset="34%" stopColor="#2879ff" />
                <stop offset="76%" stopColor="#1352d1" />
                <stop offset="100%" stopColor="#0a2e82" />
              </radialGradient>
              <radialGradient id={`${uid}-rim`} cx="75%" cy="82%" r="55%">
                <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0" />
              </radialGradient>
              <linearGradient id={`${uid}-gloss`} x1="20%" y1="10%" x2="65%" y2="55%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.72" />
                <stop offset="55%" stopColor="#dbeafe" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>

            <path
              d="M 48 11 C 63 9, 86 24, 90 42 C 94 60, 82 77, 65 86 C 48 95, 25 91, 15 76 C 5 61, 8 39, 20 25 C 30 14, 37 12, 48 11 Z"
              fill={`url(#${uid}-body)`}
            />
            <path
              d="M 48 11 C 63 9, 86 24, 90 42 C 94 60, 82 77, 65 86 C 48 95, 25 91, 15 76 C 5 61, 8 39, 20 25 C 30 14, 37 12, 48 11 Z"
              fill={`url(#${uid}-rim)`}
            />

            <ellipse
              cx="38"
              cy="24"
              rx="18"
              ry="8.5"
              transform="rotate(-22 38 24)"
              fill={`url(#${uid}-gloss)`}
            />

            <g>
              <ellipse
                cx="42.5"
                cy="47.5"
                rx="6.2"
                ry="8.2"
                transform="rotate(-6 42.5 47.5)"
                fill="#ffffff"
              />
              <ellipse
                cx="55.5"
                cy="46.8"
                rx="6.0"
                ry="8.0"
                transform="rotate(-4 55.5 46.8)"
                fill="#ffffff"
              />
              <g ref={pupilsRef}>
                <circle cx="41.5" cy="47.5" r="3.4" fill="#081633" />
                <circle cx="54.5" cy="46.8" r="3.3" fill="#081633" />
              </g>
              <g ref={pupilHighlightsRef}>
                <circle cx="40.3" cy="45.8" r="1.15" fill="#ffffff" />
                <circle cx="53.3" cy="45.1" r="1.1" fill="#ffffff" />
              </g>
            </g>
          </svg>
        </button>
      </div>

      <style jsx global>{`
        @keyframes kurio-mascot-float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-6px) rotate(-1.5deg);
          }
        }
      `}</style>
    </div>
  );
}
