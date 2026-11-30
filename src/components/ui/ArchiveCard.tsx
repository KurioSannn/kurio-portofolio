import React from "react";
import Image from "next/image";
import { FantasyFrame } from "./FantasyFrame";

export interface ArchiveCardProps {
  title: string;
  category?: string;
  year?: string;
  description: string;
  technologies?: string[];
  href?: string;
  coverUrl?: string;
  featured?: boolean;
  onSelect?: () => void;
  className?: string;
}

export function ArchiveCard({
  title,
  category,
  year,
  description,
  technologies = [],
  href,
  coverUrl,
  featured = false,
  onSelect,
  className = "",
}: ArchiveCardProps) {
  const CardWrapper = href ? "a" : "div";

  return (
    <FantasyFrame
      model={featured ? "grand" : "card"}
      useKenneyBorder={false}
      corners={false}
      innerStroke={false}
      glow={false}
      className={`group overflow-hidden rounded-2xl border border-[#dfcfa8]/20 bg-[#142f3b]/95 shadow-[0_14px_35px_rgba(5,18,28,.22)] transition-all duration-[var(--duration-card)] ease-[var(--ease-ui-hover)] hover:-translate-y-1 hover:border-[#dfcfa8]/45 ${className}`}
    >
      <CardWrapper
        href={href}
        onClick={onSelect}
        className="block h-full p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent-gold)] sm:p-6"
      >
        {/* Cover image placeholder or media container if available */}
        {coverUrl && (
          <div className={`relative w-full mb-4 overflow-hidden rounded-[var(--radius-panel)] bg-[var(--color-bg-primary)] ${featured ? "h-56 sm:h-64" : "h-44"}`}>
            <Image
              src={coverUrl}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              unoptimized
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 opacity-85 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-surface)] via-transparent to-transparent opacity-60" />
          </div>
        )}

        {/* Card Header Metadata */}
        <div className="flex items-center justify-between text-micro text-[var(--color-accent-gold)] tracking-widest uppercase mb-2 font-display">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-accent-gold)] opacity-80" />
            <span>{category || "ARCHIVE RECORD"}</span>
          </span>
          {year && <span className="opacity-75">{year}</span>}
        </div>

        {/* Title */}
        <h3 className="text-h3 font-display text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-gold)] transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="mt-2 text-small text-[var(--color-text-secondary)] line-clamp-3 leading-relaxed">
          {description}
        </p>

        {/* Tech tags */}
        {technologies.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-[var(--color-border-subtle)]">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 text-micro font-sans text-[var(--color-text-muted)] rounded-[var(--radius-subtle)] bg-[var(--color-bg-primary)]/80 border border-[var(--color-border-subtle)]"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Action Prompt */}
        <div className="mt-4 flex items-center justify-between text-micro font-display text-[var(--color-accent-gold)] tracking-wider">
          <span className="opacity-70 group-hover:opacity-100 transition-opacity">
            ACCESS RECORD
          </span>
          <span className="transform group-hover:translate-x-1 transition-transform">
            ✦
          </span>
        </div>
      </CardWrapper>
    </FantasyFrame>
  );
}
