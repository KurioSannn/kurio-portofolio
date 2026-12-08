import React from "react";
import Image from "next/image";
import Link from "next/link";

export interface ArchiveCardProps {
  title: string;
  category?: string;
  year?: string;
  description: string;
  technologies?: string[];
  href?: string;
  coverUrl?: string;
  featured?: boolean;
  eager?: boolean;
  wideLayout?: boolean;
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
  eager = false,
  wideLayout = false,
  onSelect,
  className = "",
}: ArchiveCardProps) {
  const visibleTechs = technologies.slice(0, wideLayout ? 5 : 3);
  const extraCount = Math.max(0, technologies.length - visibleTechs.length);

  const innerContent = (
    <div
      className={
        wideLayout
          ? "grid grid-cols-1 md:grid-cols-[1.12fr_1fr] gap-3.5 h-full p-3.5 items-stretch"
          : "flex flex-col h-full p-3.5"
      }
    >
      {coverUrl && (
        <div
          className={`relative w-full overflow-hidden rounded-[13px] bg-[var(--color-bg-media)] border border-[var(--color-border-subtle)] ${
            wideLayout ? "aspect-[16/10] md:aspect-auto md:min-h-[210px]" : "aspect-[16/10] mb-2.5"
          }`}
        >
          <Image
            src={coverUrl}
            alt=""
            fill
            sizes={
              wideLayout
                ? "(max-width: 767px) calc(100vw - 54px), (max-width: 1023px) 50vw, 385px"
                : "(max-width: 767px) calc(100vw - 54px), (max-width: 1023px) 50vw, (max-width: 1180px) 33vw, 345px"
            }
            loading={eager ? "eager" : "lazy"}
            unoptimized={coverUrl.endsWith(".svg")}
            className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </div>
      )}

      <div className="flex flex-col flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 text-micro mb-1">
          <span className="text-[10.5px] font-bold uppercase tracking-[0.07em] text-[var(--color-accent-interactive)] truncate">
            {category || "Karya"}
          </span>
          {year && (
            <span className="text-[11px] font-medium text-[var(--color-text-muted)] shrink-0">
              {year}
            </span>
          )}
        </div>

        <h3 className="text-[16px] font-bold leading-snug tracking-tight text-[var(--color-text-primary)] group-hover:text-[var(--color-accent-interactive)] transition-colors line-clamp-1">
          {title}
        </h3>

        <p
          className={`mt-1 text-[12.5px] text-[var(--color-text-secondary)] leading-relaxed ${
            wideLayout ? "line-clamp-4" : "line-clamp-2"
          }`}
        >
          {description}
        </p>

        {visibleTechs.length > 0 && (
          <div className="mt-auto pt-2.5 flex flex-wrap items-center gap-1 border-t border-[var(--color-border-subtle)]">
            {visibleTechs.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 text-[10.5px] font-medium text-[var(--color-text-secondary)] rounded-full bg-[var(--color-bg-chip)] border border-[var(--color-border-subtle)]"
              >
                {tech}
              </span>
            ))}
            {extraCount > 0 && (
              <span className="px-2 py-0.5 text-[10.5px] font-semibold text-[var(--color-accent-interactive)] rounded-full bg-[var(--color-google-blue-tint)] border border-[var(--color-google-blue-border)]">
                +{extraCount}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <article
      className={`bento-tile bento-tile-interactive ${featured ? "bento-tile-accent" : ""} group h-full overflow-hidden ${className}`}
    >
      {href ? (
        <Link
          href={href}
          onClick={onSelect}
          className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-google-blue)] rounded-[inherit]"
        >
          {innerContent}
        </Link>
      ) : (
        <div onClick={onSelect} className="h-full">
          {innerContent}
        </div>
      )}
    </article>
  );
}
