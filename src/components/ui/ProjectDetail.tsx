"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CaretLeft, CaretRight, CornersOut } from "@phosphor-icons/react";
import { AmbientLiquidBackdrop } from "@/components/fx";
import { type ProjectRecord } from "@/data/projects";
import { getProjectDestination } from "@/lib/projectLinks";
import { AsistenKurioMascot } from "./AsistenKurioMascot";
import { DetailPageNav } from "./DetailPageNav";
import { EventModal } from "./EventModal";
import styles from "./ProjectDetail.module.css";

const SECTIONS = ["Ringkasan", "Pendekatan", "Proses", "Informasi"] as const;

function DetailBlock({ title, children }: { title: string; children: ReactNode }) {
  return <section className={styles.block}><h2>{title}</h2>{children}</section>;
}

export function ProjectDetail({ project }: { project: ProjectRecord }) {
  const [section, setSection] = useState(0);
  const [mobileView, setMobileView] = useState<"visual" | "details">("visual");
  const [imageIndex, setImageIndex] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);
  const id = useId();
  const destination = getProjectDestination(project.slug);
  const images = [...new Map([
    { url: project.coverImage, caption: project.title },
    ...project.gallery,
  ].map((image) => [image.url, image])).values()];
  const image = images[imageIndex];
  const selectImage = (step: number) => setImageIndex((imageIndex + step + images.length) % images.length);

  const handleSectionKeys = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % SECTIONS.length;
    else if (event.key === "ArrowLeft") next = (index + SECTIONS.length - 1) % SECTIONS.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = SECTIONS.length - 1;
    else return;
    event.preventDefault();
    setSection(next);
    event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  };

  return (
    <div className={`experience-shell ${styles.page}`}>
      <AmbientLiquidBackdrop />
      <DetailPageNav />
      <main className={styles.main}>
        <header className={`bento-tile ${styles.header}`}>
          <div className={styles.heading}>
            <span className="studio-eyebrow">{project.category} / {project.year}</span>
            <h1>{project.title}</h1>
          </div>
          <Link href={destination.external ? destination.href : "/#contact"} className={`bento-chip-btn bento-chip-btn-primary ${styles.headerAction}`}>
            {destination.external ? destination.label : "Diskusikan Proyek"}<ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </header>

        <div className={styles.mobileSwitch} role="group" aria-label="Tampilan proyek">
          <button type="button" aria-pressed={mobileView === "visual"} onClick={() => setMobileView("visual")}>Visual</button>
          <button type="button" aria-pressed={mobileView === "details"} onClick={() => setMobileView("details")}>Rincian</button>
        </div>

        <div className={styles.workspace} data-mobile-view={mobileView}>
          <figure className={`bento-tile ${styles.visualCard}`} aria-label="Visual proyek">
            <button className={styles.art} type="button" onClick={() => setPreviewOpen(true)} aria-label={`Perbesar ${image.caption}`}>
              <Image src={image.url} alt={image.caption} fill loading="eager" unoptimized={image.url.endsWith(".svg")} sizes="(max-width: 767px) 94vw, 660px" />
              <span className={styles.enlarge}><CornersOut size={14} aria-hidden="true" /> Perbesar</span>
            </button>
            <figcaption className={styles.caption}>
              <div><strong>{image.caption}</strong><span>{project.category}</span></div>
              {images.length > 1 && <div className={styles.galleryControls}>
                <button type="button" className="studio-icon-button" aria-label="Cuplikan sebelumnya" onClick={() => selectImage(-1)}><CaretLeft size={16} aria-hidden="true" /></button>
                <span aria-live="polite">{imageIndex + 1} / {images.length}</span>
                <button type="button" className="studio-icon-button" aria-label="Cuplikan berikutnya" onClick={() => selectImage(1)}><CaretRight size={16} aria-hidden="true" /></button>
              </div>}
            </figcaption>
          </figure>

          <article className={`bento-tile ${styles.infoCard}`}>
            <div className={styles.tabs} role="tablist" aria-label="Rincian proyek">
              {SECTIONS.map((label, index) => <button key={label} id={`${id}-tab-${index}`} type="button" role="tab" aria-selected={section === index} aria-controls={`${id}-panel-${index}`} tabIndex={section === index ? 0 : -1} onClick={() => setSection(index)} onKeyDown={(event) => handleSectionKeys(event, index)}>{label}</button>)}
            </div>
            <div className={styles.panels}>
              <div className={styles.panel} id={`${id}-panel-0`} role="tabpanel" aria-labelledby={`${id}-tab-0`} tabIndex={0} hidden={section !== 0}>
                <DetailBlock title="Tentang Proyek"><p>{project.overview}</p></DetailBlock>
                <DetailBlock title="Hasil dan Dampak"><p>{project.outcome}</p></DetailBlock>
                <div className={styles.chips} aria-label="Perangkat dan teknologi">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
              </div>
              <div className={styles.panel} id={`${id}-panel-1`} role="tabpanel" aria-labelledby={`${id}-tab-1`} tabIndex={0} hidden={section !== 1}>
                <DetailBlock title="Tantangan"><p>{project.problem}</p></DetailBlock>
                <DetailBlock title="Pendekatan Solusi"><p>{project.solution}</p></DetailBlock>
              </div>
              <div className={styles.panel} id={`${id}-panel-2`} role="tabpanel" aria-labelledby={`${id}-tab-2`} tabIndex={0} hidden={section !== 2}>
                <DetailBlock title="Alur Pengerjaan"><ol className={styles.process}>{project.process.map((step, index) => <li key={step}><span>{String(index + 1).padStart(2, "0")}</span><p>{step}</p></li>)}</ol></DetailBlock>
              </div>
              <div className={styles.panel} id={`${id}-panel-3`} role="tabpanel" aria-labelledby={`${id}-tab-3`} tabIndex={0} hidden={section !== 3}>
                <dl className={styles.facts}>
                  <div><dt>Klien atau Asal Proyek</dt><dd>{project.client}</dd></div>
                  <div><dt>Peran</dt><dd>{project.role}</dd></div>
                  <div><dt>Tahun</dt><dd>{project.year}</dd></div>
                </dl>
                <DetailBlock title="Hasil Kerja"><ul className={styles.deliverables}>{project.deliverables.map((item) => <li key={item}>{item}</li>)}</ul></DetailBlock>
                <div className={styles.links}>
                  {project.externalLinks?.map((link) => <a key={link.url} href={link.url} className="bento-chip-btn">{link.label}<ArrowUpRight size={13} aria-hidden="true" /></a>)}
                  <Link href="/#contact" className="bento-chip-btn bento-chip-btn-primary">Diskusikan Proyek<ArrowUpRight size={13} aria-hidden="true" /></Link>
                </div>
              </div>
            </div>
          </article>
        </div>
      </main>
      <AsistenKurioMascot />
      <EventModal isOpen={previewOpen} onClose={() => setPreviewOpen(false)} title={project.title} subtitle={image.caption} confirmText="Tutup Pratinjau" onConfirm={() => setPreviewOpen(false)}>
        <div className={styles.preview}><Image src={image.url} alt={image.caption} fill loading="eager" unoptimized={image.url.endsWith(".svg")} sizes="(max-width: 767px) 90vw, 640px" /></div>
      </EventModal>
    </div>
  );
}
