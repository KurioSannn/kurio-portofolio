import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, PROJECTS_DATA } from "@/data/projects";
import {
  FantasyFrame,
  DecorativeDivider,
  ViewportBorders,
} from "@/components/ui";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROJECTS_DATA.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Artifact Not Found • Kurio Archive" };

  return {
    title: `${project.title} • Cleo Firman Ferdinand (Kurio)`,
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

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-[radial-gradient(ellipse_at_top,_#182844_0%,_#0d1424_75%)] text-[var(--color-text-primary)]">
      {/* Screen Corners Framing */}
      <ViewportBorders />

      <div className="relative z-[1] max-w-5xl mx-auto py-8 px-4 sm:px-8">
        {/* Navigation Breadcrumb Bar */}
        <nav className="flex items-center justify-between pb-4 border-b border-[var(--color-border-subtle)] mb-8">
          <Link
            href="/#works"
            className="flex items-center gap-2 text-micro font-display text-[var(--color-accent-gold)] hover:text-[var(--color-accent-gold-light)] transition-colors uppercase tracking-widest"
          >
            <span>←</span>
            <span>Return to the Realm</span>
          </Link>

          <span className="text-micro font-display text-[var(--color-text-muted)] tracking-widest uppercase">
            PROJECT RECORD &bull; {project.categoryTag}
          </span>
        </nav>

        {/* =========================================================
            SECTION 1: HERO SHOWCASE
        ========================================================= */}
        <header className="mb-10">
          <FantasyFrame
            model="grand"
            glow={true}
            useKenneyBorder={true}
            className="p-6 sm:p-9 bg-gradient-to-b from-[#181d3d]/95 via-[#161730]/95 to-[#0e1224]/95 shadow-[0_0_40px_rgba(255,166,0,0.25)]"
          >
            {/* Project chapter and category */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--color-border-subtle)] mb-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-[var(--radius-subtle)] bg-[#0d1624] border border-[var(--color-accent-gold)] text-micro font-display text-[var(--color-accent-gold-light)] tracking-widest uppercase font-semibold">
                  {project.categoryTag} &bull; {project.year}
                </span>
              </div>
              <span className="text-micro font-display text-[var(--color-text-muted)] tracking-wider">
                BY CLEO FIRMAN FERDINAND (KURIO)
              </span>
            </div>

            {/* Titles */}
            <h1 className="text-h1 font-display text-[var(--color-text-primary)] font-semibold mb-2">
              {project.title}
            </h1>
            <p className="text-body font-display text-[var(--color-accent-gold-light)] tracking-wide mb-6">
              {project.subtitle}
            </p>

            {/* Hero Main Artwork Showcase Window */}
            <div className="relative w-full h-[320px] sm:h-[460px] rounded-[var(--radius-panel)] overflow-hidden border-2 border-[var(--color-accent-gold)] shadow-[0_0_30px_rgba(0,0,0,0.6)] group bg-[#090e1a]">
              <Image
                src={project.coverImage}
                alt={project.title}
                fill
                priority
                className="object-cover object-top transition-transform duration-700 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e1224]/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-micro font-display text-white/90">
                <span>{isGameProject ? "In-game world & interface" : "Project visual record"}</span>
                <span>{project.category}</span>
              </div>
            </div>
          </FantasyFrame>
        </header>

        {/* =========================================================
            SECTION 2: OVERVIEW, DETAILS & RPG SPEC SHEET
        ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Main Content Column (Overview, Problem, Solution, Process) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Overview Card */}
            <FantasyFrame model="scroll" className="p-6 sm:p-7 bg-[#0f172a]/90 backdrop-blur-md">
              <div className="flex items-center gap-2 text-micro font-display text-[var(--color-accent-gold)] tracking-widest uppercase mb-2">
                <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-accent-gold)]" />
                <span>OVERVIEW &bull; ARTIFACT CONTEXT</span>
              </div>
              <p className="text-body text-[var(--color-text-secondary)] leading-relaxed">
                {project.overview}
              </p>
            </FantasyFrame>

            {/* Problem & Solution Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FantasyFrame model="card" className="p-5 bg-[#0f172a]/90">
                <h3 className="text-small font-display text-[#f87171] uppercase tracking-wider font-semibold mb-2 flex items-center gap-1.5">
                  <span>✦</span>
                  <span>Creative Challenge</span>
                </h3>
                <p className="text-small text-[var(--color-text-secondary)] leading-relaxed">
                  {project.problem}
                </p>
              </FantasyFrame>

              <FantasyFrame model="card" className="p-5 bg-[#0f172a]/90">
                <h3 className="text-small font-display text-[#2dd4bf] uppercase tracking-wider font-semibold mb-2 flex items-center gap-1.5">
                  <span>✦</span>
                  <span>Artistic Solution</span>
                </h3>
                <p className="text-small text-[var(--color-text-secondary)] leading-relaxed">
                  {project.solution}
                </p>
              </FantasyFrame>
            </div>

            {/* Production Process Pipeline */}
            <FantasyFrame model="primary" className="p-6 bg-[#0f172a]/90">
              <div className="flex items-center gap-2 text-micro font-display text-[var(--color-accent-gold)] tracking-widest uppercase mb-3">
                <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-accent-gold)]" />
                <span>PRODUCTION PIPELINE &bull; STEP BY STEP</span>
              </div>
              <ol className="space-y-2.5 text-small text-[var(--color-text-secondary)]">
                {project.process.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#1b263b] border border-[var(--color-accent-gold)] text-[var(--color-accent-gold)] text-micro font-display flex items-center justify-center font-bold">
                      {idx + 1}
                    </span>
                    <span className="pt-0.5 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </FantasyFrame>

            {/* Outcome & Impact */}
            <FantasyFrame model="gothic" className="p-6 bg-[#0f172a]/90">
              <div className="flex items-center gap-2 text-micro font-display text-[var(--color-accent-gold)] tracking-widest uppercase mb-2">
                <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-accent-gold)]" />
                <span>OUTCOME &bull; IMPACT &bull; COMMUNITY RECEPTION</span>
              </div>
              <p className="text-body text-[var(--color-text-secondary)] leading-relaxed">
                {project.outcome}
              </p>
            </FantasyFrame>
          </div>

          {/* Sidebar Column: RPG Spec Sheet & Deliverables */}
          <div className="space-y-6">
            <FantasyFrame model="card" glow={true} className="p-6 bg-[#11192e]/95 border border-[var(--color-accent-gold)]/40">
              <div className="text-micro font-display text-[var(--color-accent-gold)] tracking-widest uppercase mb-3 pb-2 border-b border-[var(--color-border-subtle)]">
                SPECIFICATION SHEET
              </div>

              <div className="space-y-3 text-small">
                <div>
                  <div className="text-micro text-[var(--color-text-muted)] uppercase">Client / Origin:</div>
                  <div className="font-display text-[var(--color-text-primary)] font-medium mt-0.5">{project.client}</div>
                </div>

                <div>
                  <div className="text-micro text-[var(--color-text-muted)] uppercase">Role:</div>
                  <div className="font-display text-[var(--color-text-primary)] font-medium mt-0.5">{project.role}</div>
                </div>

                <div>
                  <div className="text-micro text-[var(--color-text-muted)] uppercase">Year / Timeline:</div>
                  <div className="font-display text-[var(--color-accent-gold-light)] font-medium mt-0.5">{project.year}</div>
                </div>

                <div>
                  <div className="text-micro text-[var(--color-text-muted)] uppercase">Creative Arsenal (Tools):</div>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {project.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 text-micro rounded-[var(--radius-subtle)] bg-[#0c1424] border border-[var(--color-border-subtle)] text-[var(--color-accent-teal)]"
                      >
                        ✦ {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[var(--color-border-subtle)]">
                  <div className="text-micro text-[var(--color-text-muted)] uppercase mb-1.5">Deliverables:</div>
                  <ul className="text-micro text-[var(--color-text-secondary)] space-y-1">
                    {project.deliverables.map((d) => (
                      <li key={d}>&bull; {d}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* External CTAs */}
              {project.externalLinks && (
                <div className="mt-6 pt-4 border-t border-[var(--color-border-subtle)] space-y-2">
                  {project.externalLinks.map((l) => (
                    <a
                      key={l.label}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block w-full py-2 px-3 text-center rounded-[var(--radius-subtle)] bg-[#ffa600]/15 hover:bg-[#ffa600]/30 border border-[#ffa600]/50 text-micro font-display text-[var(--color-accent-gold-light)] hover:text-white transition-all uppercase tracking-wider font-semibold"
                    >
                      {l.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </FantasyFrame>
          </div>
        </div>

        {/* =========================================================
            SECTION 3: GALLERY ARTIFACTS
        ========================================================= */}
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rotate-45 bg-[var(--color-accent-gold)]" />
            <h2 className="text-h3 font-display text-[var(--color-text-primary)] font-semibold uppercase tracking-wider">
              Artifact Gallery Showcase
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {project.gallery.map((item, idx) => (
              <FantasyFrame key={idx} model="card" className="p-3 bg-[#0c1424] overflow-hidden">
                <div className="relative w-full h-64 rounded-[var(--radius-subtle)] overflow-hidden bg-[#090d17]">
                  <Image
                    src={item.url}
                    alt={item.caption}
                    fill
                    className="object-cover object-center hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="pt-2 text-center text-micro font-display text-[var(--color-accent-gold)] tracking-wider">
                  {item.caption}
                </div>
              </FantasyFrame>
            ))}
          </div>
        </section>

        {/* =========================================================
            SECTION 4: FOOTER ACTIONS & RETURN TO VAULT
        ========================================================= */}
        <footer className="pt-8 border-t border-[var(--color-border-subtle)] text-center flex flex-col items-center gap-4">
          <DecorativeDivider motif="star" size="lg" useKenneyAsset={true} />

          <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
            <Link href="/#works" className="relative inline-flex min-h-11 items-center justify-center rounded-[10px] border border-[#decfa9]/45 bg-[#21454e] px-7 py-3 text-sm font-sans font-semibold text-[#fff3df] transition-colors hover:bg-[#2f5960]">
              ← Return to Archive
            </Link>
            <Link href="/#contact" className="relative inline-flex min-h-11 items-center justify-center rounded-[10px] border border-[#f0d391] bg-[#f0d391] px-7 py-3 text-sm font-sans font-semibold text-[#24433f] transition-colors hover:bg-[#ffe1a3]">
              {isGameProject ? "Talk About This World" : "Discuss a Project"}
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
