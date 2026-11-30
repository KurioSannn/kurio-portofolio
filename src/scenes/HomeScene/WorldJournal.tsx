"use client";

import { useEffect } from "react";
import Image from "next/image";
import { Drawer } from "@base-ui/react/drawer";
import type { SceneId } from "@/types/scene";
import type { WorldMapId, WorldProgress } from "@/stores/useExperienceStore";
import { WORLD_MAPS } from "./world";
import { getAreaObjectives, getJourneyProgress, JOURNAL_AREAS } from "./worldStory";
import styles from "./WorldJournal.module.css";

interface WorldJournalProps {
  currentMap: WorldMapId;
  progress: WorldProgress;
  reducedMotion: boolean;
  onToggleMotion: () => void;
  audioVolume: number;
  onVolumeChange: (volume: number) => void;
  onNavigate: (scene: SceneId) => void;
  onClose: () => void;
}

export function WorldJournal({ currentMap, progress, reducedMotion, onToggleMotion, audioVolume, onVolumeChange, onNavigate, onClose }: WorldJournalProps) {
  const journey = getJourneyProgress(progress);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "j" && !(event.target instanceof HTMLInputElement)) {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return <Drawer.Root open onOpenChange={(nextOpen) => { if (!nextOpen) onClose(); }} swipeDirection="down">
    <Drawer.Portal>
    <Drawer.Backdrop className={styles.backdrop} />
    <Drawer.Viewport className={styles.overlay}>
    <Drawer.Popup className={styles.panel}>
    <Drawer.Content className={styles.drawerContent}>
      <span className={styles.handle} aria-hidden="true" />
      <header className={styles.header}>
        <div>
          <span>CATATAN PERJALANAN · DUNIA KURIO</span>
          <Drawer.Title id="journal-title">Jurnal Penjelajah</Drawer.Title>
          <Drawer.Description>{journey.completed} dari {journey.total} tujuan utama selesai</Drawer.Description>
        </div>
        <Drawer.Close className={styles.close}>Tutup <kbd>J</kbd></Drawer.Close>
      </header>
      <div className={styles.content}>
        <p className={styles.help}>Ikuti gerbang untuk menjelajah. Tombol konten di bawah membuka isi portofolio langsung kapan saja.</p>
        <div className={styles.areaList}>
          {JOURNAL_AREAS.map((area) => {
            const objectives = getAreaObjectives(progress, area.id);
            const done = objectives.every((objective) => objective.done);
            return <article key={area.id} className={styles.areaCard + (currentMap === area.id ? " " + styles.current : "")}>
              <div className={styles.preview}>
                <Image src={WORLD_MAPS[area.id].previewImage} alt="" fill sizes="(max-width: 700px) 120px, 180px" style={{ imageRendering: "pixelated" }} />
              </div>
              <div className={styles.areaCopy}>
                <div className={styles.areaHeading}><h3>{area.chapter}</h3><span>{done ? "SELESAI" : currentMap === area.id ? "LOKASI KINI" : "TERBUKA"}</span></div>
                <p>{area.description}</p>
                <ul>{objectives.map((objective) => <li key={objective.label} className={objective.done ? styles.done : ""}>
                  <span aria-hidden="true">{objective.done ? "✓" : "○"}</span>{objective.label}
                </li>)}</ul>
                <div className={styles.quickLinks}>{area.links.map((link) => <button key={link.scene} type="button"
                  onClick={() => onNavigate(link.scene)}>
                  Buka {link.label} <span aria-hidden="true">↗</span>
                </button>)}</div>
              </div>
            </article>;
          })}
        </div>
        <div className={styles.settings}>
          <span>AKSESIBILITAS</span>
          <button type="button" aria-pressed={reducedMotion} onClick={onToggleMotion}>
            Gerakan lembut: {reducedMotion ? "aktif" : "nonaktif"}
          </button>
          <label className={styles.volume}>Volume suara <input type="range" min="0" max="100" value={Math.round(audioVolume * 100)}
            onChange={(event) => onVolumeChange(Number(event.target.value) / 100)} aria-label="Volume suara dunia" />
            <output>{Math.round(audioVolume * 100)}%</output>
          </label>
        </div>
      </div>
    </Drawer.Content>
    </Drawer.Popup>
    </Drawer.Viewport>
    </Drawer.Portal>
  </Drawer.Root>;
}
