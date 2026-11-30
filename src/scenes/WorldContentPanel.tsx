"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import styles from "./WorldContentPanel.module.css";

type WorldPanelScene = "profile" | "journey" | "works" | "gallery" | "contact";

interface WorldContentPanelProps {
  scene: WorldPanelScene;
  onClose: () => void;
  children: ReactNode;
}

const PANEL_COPY: Record<WorldPanelScene, { place: string; title: string; chapter: string }> = {
  profile: { place: "RUMAH KURIO", title: "Profil Kurio", chapter: "CATATAN KARAKTER" },
  journey: { place: "BALAI JEJAK", title: "Pengalaman Kurio", chapter: "CATATAN PERJALANAN" },
  works: { place: "ARSIP KARYA", title: "Karya Kurio", chapter: "KUMPULAN PROYEK" },
  gallery: { place: "PAVILIUN GALERI", title: "Galeri Kurio", chapter: "KARYA VISUAL" },
  contact: { place: "OBSERVATORIUM PESAN", title: "Hubungi Kurio", chapter: "AKHIR PERJALANAN" },
};

const FOCUSABLE = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";

export function WorldContentPanel({ scene, onClose, children }: WorldContentPanelProps) {
  const panelRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const copy = PANEL_COPY[scene];

  useEffect(() => {
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      const nestedDialog = panelRef.current?.querySelector<HTMLElement>("[role='dialog'][aria-modal='true']");
      const galleryLightbox = document.querySelector<HTMLElement>(".kurio-lightbox");
      if (event.key === "Escape") {
        if (nestedDialog || galleryLightbox) return;
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || galleryLightbox) return;

      const focusScope = nestedDialog ?? panelRef.current;
      const focusable = Array.from(focusScope?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])
        .filter((element) => element.getClientRects().length > 0);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <div className={styles.overlay}>
      <button
        type="button"
        className={styles.backdrop}
        tabIndex={-1}
        aria-label="Tutup catatan dan kembali ke peta"
        onClick={onClose}
      />
      <section
        ref={panelRef}
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="world-panel-title"
        aria-describedby="world-panel-place"
      >
        <header className={styles.header}>
          <span className={styles.sigil} aria-hidden="true">✦</span>
          <div className={styles.heading}>
            <span id="world-panel-place">{copy.place} · {copy.chapter}</span>
            <h2 id="world-panel-title">{copy.title}</h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            className={styles.close}
            onClick={onClose}
          >
            <span aria-hidden="true">←</span> Kembali ke peta
          </button>
        </header>
        <div className={styles.content}>{children}</div>
      </section>
    </div>
  );
}
