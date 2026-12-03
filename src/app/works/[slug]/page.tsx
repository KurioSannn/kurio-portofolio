import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, PROJECTS_DATA } from "@/data/projects";
import { FantasyFrame, DecorativeDivider, AsistenKurioMascot } from "@/components/ui";
import { DetailPageNav } from "@/components/ui/DetailPageNav";
import { AmbientLiquidBackdrop } from "@/components/fx";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS_DATA.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Proyek Tidak Ditemukan | Kurio Studio" };

  return {
    title: `${project.title} | Kurio Studio`,
    description: project.overview,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }
  const isGameProject = project.categoryTag === "GAME";
  const isTechProject = project.categoryTag === "WEB" || project.categoryTag === "AI";

  return (
    <div className="experience-shell min-h-screen relative overflow-x-hidden text-[var(--color-text-primary)]">
      <AmbientLiquidBackdrop />

      <DetailPageNav />

      <div className="relative z-[1] max-w-5xl mx-auto py-8 px-4 sm:px-8 pb-24">
        <header className="mb-8">
          <FantasyFrame glow={true} className="p-6 sm:p-9 ios-surface-solid">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--color-border-subtle)] mb-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-accent-interactive)]">
                {project.category} {project.year}
              </span>
              <span className="text-xs font-medium text-[var(--color-text-muted)]">
                Cleo Firman Ferdinand (Kurio)
              </span>
            </div>

            <h1 className="text-h1 font-display text-[var(--color-text-primary)] mb-2">
              {project.title}
            </h1>
            <p className="text-body-lg text-[var(--color-text-secondary)] mb-6">
              {project.subtitle}
            </p>

            <div className="detail-art">
              <Image
                src={project.coverImage}
                alt={project.title}
                fill
                loading="eager"
                unoptimized={project.coverImage.endsWith(".svg")}
                sizes="(max-width: 1024px) 94vw, 960px"
                className="object-contain"
              />
            </div>
            <div className="detail-art-caption">
              <strong>
                {isGameProject
                  ? "Cuplikan dunia dan antarmuka gim"
                  : isTechProject
                  ? "Antarmuka produk dan arsitektur sistem"
                  : "Visual lengkap proyek"}
              </strong>
              <span>{project.category}</span>
            </div>
          </FantasyFrame>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          <div className="lg:col-span-2 space-y-5">
            <FantasyFrame className="p-6 sm:p-7 ios-surface-solid">
              <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-accent-interactive)] mb-3">
                Ringkasan Proyek
              </span>
              <p className="text-body text-[var(--color-text-secondary)] leading-relaxed">
                {project.overview}
              </p>
            </FantasyFrame>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FantasyFrame className="p-5 ios-surface-solid">
                <h3 className="text-small font-semibold text-[var(--color-text-primary)] mb-2">
                  Tantangan Kreatif
                </h3>
                <p className="text-small text-[var(--color-text-secondary)] leading-relaxed">
                  {project.problem}
                </p>
              </FantasyFrame>

              <FantasyFrame className="p-5 ios-surface-solid">
                <h3 className="text-small font-semibold text-[var(--color-accent-interactive)] mb-2">
                  Pendekatan Solusi
                </h3>
                <p className="text-small text-[var(--color-text-secondary)] leading-relaxed">
                  {project.solution}
                </p>
              </FantasyFrame>
            </div>

            <FantasyFrame className="p-6 ios-surface-solid">
              <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-accent-interactive)] mb-4">
                Alur Produksi
              </span>
              <ol className="space-y-3 text-small text-[var(--color-text-secondary)]">
                {project.process.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--color-cta-bg)] text-[var(--color-cta-text)] text-xs flex items-center justify-center font-bold">
                      {idx + 1}
                    </span>
                    <span className="pt-0.5 leading-relaxed text-[var(--color-text-secondary)]">{step}</span>
                  </li>
                ))}
              </ol>
            </FantasyFrame>

            <FantasyFrame className="p-6 ios-surface-solid">
              <span className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-accent-interactive)] mb-3">
                Hasil dan Dampak
              </span>
              <p className="text-body text-[var(--color-text-secondary)] leading-relaxed">
                {project.outcome}
              </p>
            </FantasyFrame>
          </div>

          <div className="space-y-6">
            <FantasyFrame glow={true} className="p-6 ios-surface-solid">
              <div className="text-xs font-bold text-[var(--color-accent-interactive)] uppercase tracking-wider mb-4 pb-3 border-b border-[var(--color-border-subtle)]">
                Lembar Spesifikasi
              </div>

              <div className="space-y-3.5 text-small">
                <div>
                  <div className="text-xs text-[var(--color-text-muted)]">Klien atau Asal Proyek</div>
                  <div className="font-semibold text-[var(--color-text-primary)] mt-0.5">{project.client}</div>
                </div>

                <div>
                  <div className="text-xs text-[var(--color-text-muted)]">Peran</div>
                  <div className="font-semibold text-[var(--color-text-primary)] mt-0.5">{project.role}</div>
                </div>

                <div>
                  <div className="text-xs text-[var(--color-text-muted)]">Tahun</div>
                  <div className="font-semibold text-[var(--color-accent-interactive)] mt-0.5">{project.year}</div>
                </div>

                <div>
                  <div className="text-xs text-[var(--color-text-muted)] mb-1.5">Perangkat dan Teknologi</div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-[var(--color-bg-chip)] border border-[var(--color-border-subtle)] text-[var(--color-text-secondary)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[var(--color-border-subtle)]">
                  <div className="text-xs text-[var(--color-text-muted)] mb-1.5">Hasil Kerja</div>
                  <ul className="text-xs text-[var(--color-text-secondary)] space-y-1">
                    {project.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {project.externalLinks && (
                <div className="mt-6 pt-4 border-t border-[var(--color-border-subtle)] space-y-2">
                  {project.externalLinks.map((l) => (
                    <a
                      key={l.label}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full py-2.5 px-4 text-center rounded-full bg-[var(--color-cta-bg)] hover:bg-[var(--color-cta-hover-bg)] text-xs font-semibold text-[var(--color-cta-text)] hover:text-[var(--color-cta-hover-text)] transition-colors"
                    >
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </FantasyFrame>
          </div>
        </div>

        <section className="mb-10">
          <div className="mb-4">
            <h2 className="text-h3 font-display text-[var(--color-text-primary)]">
              Galeri Cuplikan Proyek
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {project.gallery.map((item, idx) => (
              <FantasyFrame key={idx} className="p-3 overflow-hidden ios-surface-solid ios-card-hover">
                <div className="detail-gallery-art relative w-full rounded-[16px] overflow-hidden bg-[var(--color-bg-media)]">
                  <Image
                    src={item.url}
                    alt={item.caption}
                    loading="eager"
                    unoptimized={item.url.endsWith(".svg")}
                    fill
                    sizes="(max-width: 640px) 90vw, 480px"
                    className="object-contain"
                  />
                </div>
                <div className="pt-2.5 text-center text-xs font-medium text-[var(--color-text-secondary)]">
                  {item.caption}
                </div>
              </FantasyFrame>
            ))}
          </div>
        </section>

        <footer className="pt-6 text-center flex flex-col items-center gap-4">
          <DecorativeDivider size="lg" />

          <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
            <Link
              href="/#works"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--color-border-medium)] bg-[var(--color-bg-solid-card)] px-7 py-2.5 text-sm font-semibold text-[var(--color-text-primary)] hover:border-[var(--color-border-bold)] hover:text-[var(--color-accent-interactive)] transition-colors"
            >
              ← Kembali ke Karya
            </Link>
            <Link
              href="/#contact"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--color-cta-bg)] hover:bg-[var(--color-cta-hover-bg)] px-7 py-2.5 text-sm font-semibold text-[var(--color-cta-text)] hover:text-[var(--color-cta-hover-text)] shadow-[var(--shadow-blue-cta)] transition-colors"
            >
              Diskusikan Proyek →
            </Link>
          </div>
        </footer>
      </div>

      <AsistenKurioMascot />
    </div>
  );
}
