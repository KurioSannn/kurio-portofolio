"use client";

import { useEffect, useId, useRef } from "react";
import type { KeyboardEvent, RefObject } from "react";
import { createPortal } from "react-dom";
import { AmbientLiquidBackdrop } from "@/components/fx/AmbientLiquidBackdrop";
import { StartJourney } from "./StartJourney";
import styles from "./StartExperience.module.css";

export interface HomeEntry {
  startedAt: number;
  duration: number;
  revealing: boolean;
}

export interface StartExperienceProps {
  entry: HomeEntry | null;
  onEnter: (minimal: boolean) => void;
  onPrepareHome: () => void;
  fallbackFocusRef?: RefObject<HTMLElement | null>;
}

export function StartExperience({ entry, onEnter, onPrepareHome, fallbackFocusRef }: StartExperienceProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const trapFocus = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab") return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const controls = [...dialog.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')]
      .filter((element) => element.getClientRects().length > 0 && !element.closest("[inert]"));
    const first = controls[0], last = controls[controls.length - 1];
    if (!first || !last) { event.preventDefault(); return; }
    if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
      event.preventDefault(); first.focus();
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const active = document.activeElement;
    const trigger = active instanceof HTMLElement && active !== document.body ? active : fallbackFocusRef?.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.dataset.startExperience = "open";
    const preventDismiss = (event: Event) => event.preventDefault();
    dialog.addEventListener("cancel", preventDismiss);
    dialog.showModal();
    dialog.querySelector<HTMLElement>("[data-story-section]:not([hidden]) h2")?.focus({ preventScroll: true });
    return () => {
      dialog.removeEventListener("cancel", preventDismiss);
      dialog.close();
      document.body.style.overflow = previousOverflow;
      delete document.documentElement.dataset.startExperience;
      trigger?.focus({ preventScroll: true });
    };
  }, [fallbackFocusRef]);

  return createPortal(
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-modal="true"
      aria-labelledby={titleId}
      aria-busy={Boolean(entry)}
      closedby="none"
      onKeyDown={trapFocus}
      data-lenis-prevent=""
      data-entering={entry ? "true" : undefined}
      data-revealing={entry?.revealing ? "true" : undefined}
      data-quiet-entry={entry?.duration === 0 ? "true" : undefined}
    >
      <div className={styles.shell}>
        <div className={styles.homeAtmosphere}><AmbientLiquidBackdrop /></div>
        <h1 id={titleId} className="sr-only">Jelajahi dunia Kurio</h1>
        <header className={styles.header}>
          <span className={styles.wordmark} role="img" aria-label="Kurio" />
        </header>
        <StartJourney entry={entry} onEnter={onEnter} onPrepareHome={onPrepareHome} />
      </div>
    </dialog>,
    document.body,
  );
}
