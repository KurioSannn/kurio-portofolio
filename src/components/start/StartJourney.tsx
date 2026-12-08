"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react";
import { useExperienceStore, useHydratedStore } from "@/stores";
import { DEFAULT_THEME } from "@/types/scene";
import { KURIO_K_SVG_PATH } from "@/lib/kurioMark";
import type { StartExperienceProps } from "./StartExperience";
import { LAST_CHAPTER, START_CHAPTERS } from "./startChapters";
import { useJourneyTimeline } from "./useJourneyTimeline";
import styles from "./StartExperience.module.css";

const StoryParticleField = dynamic(() => import("./StoryParticleField").then((module) => module.StoryParticleField), {
  ssr: false,
  loading: () => (
    <div className={styles.field} aria-hidden="true">
      <svg className={styles.fallbackMark} viewBox="0 0 86 93">
        <path d={KURIO_K_SVG_PATH} fill="currentColor" />
      </svg>
    </div>
  ),
});

const QUERY = "(prefers-reduced-motion: reduce)";
function subscribe(onChange: () => void) { const media = matchMedia(QUERY); media.addEventListener("change", onChange); return () => media.removeEventListener("change", onChange); }
const snapshot = () => matchMedia(QUERY).matches;
const serverSnapshot = () => true;

export function StartJourney({ entry, onEnter, onPrepareHome }: Omit<StartExperienceProps, "fallbackFocusRef">) {
  const reduced = useExperienceStore((state) => state.reducedMotion);
  const systemReduced = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const minimal = reduced || systemReduced;
  const theme = useHydratedStore((state) => state.theme, DEFAULT_THEME);
  const rootRef = useRef<HTMLDivElement>(null);
  const { active, incoming, timeline, go } = useJourneyTimeline(rootRef, minimal, !entry);
  const enter = active === LAST_CHAPTER;
  useEffect(() => {
    rootRef.current?.querySelector<HTMLElement>("[data-story-active] h2")?.focus({ preventScroll: true });
  }, [active]);
  useEffect(() => {
    if (enter) onPrepareHome();
  }, [enter, onPrepareHome]);

  const advance = () => {
    if (incoming !== null || entry) return;
    if (enter) onEnter(minimal);
    else go(active + 1);
  };

  return <div ref={rootRef} className={styles.journey} data-chapter={active + 1} data-reduced-motion={minimal}>
    <StoryParticleField entry={entry} timeline={timeline} reducedMotion={minimal} theme={theme} />
    <div className={styles.scrollport} data-story-scrollport="" data-lenis-prevent="">
      {START_CHAPTERS.map((item, index) => {
        const isActive = index === active;
        const arrives = index === incoming;
        const visible = isActive || arrives;
        const isFinal = index === LAST_CHAPTER;
        const motion = arrives ? "incoming" : isActive && incoming !== null ? "outgoing" : undefined;
        return <section
          key={item.id}
          className={styles.storySection}
          data-story-section={item.id}
          data-story-active={isActive ? "" : undefined}
          data-index={index}
          data-motion={motion}
          hidden={!visible}
          inert={!isActive}
          aria-labelledby={`story-heading-${item.id}`}
        >
          <div className={styles.sectionContent}>
            {index === 1 && <figure className={styles.portrait}>
              <Image src="/images/kurio/PORTO.webp" alt="Potret Cleo Firman Ferdinand" width={300} height={450} sizes="(max-width: 767px) 80px, 126px" />
            </figure>}
            <article className={styles.chapter}>
              <h2 id={`story-heading-${item.id}`} tabIndex={-1}>{item.title}</h2>
              {item.text && <p className={styles.description}>{item.text}</p>}
              {visible && (
                <div className={styles.actions}>
                  <button className={styles.primary} type="button" disabled={Boolean(entry)} onClick={advance}>
                    {isFinal ? "Ayo kita mulai" : index === 0 ? "Mulai" : "Lanjut"}
                    {isFinal ? <ArrowUpRight size={17} aria-hidden="true" /> : <ArrowDown size={17} aria-hidden="true" />}
                  </button>
                </div>
              )}
            </article>
          </div>
        </section>;
      })}
    </div>
  </div>;
}
