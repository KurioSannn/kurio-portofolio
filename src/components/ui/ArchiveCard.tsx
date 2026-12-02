import React from "react";
import Image from "next/image";
import Link from "next/link";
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
  const innerContent = (
    <div className="flex flex-col h-full p-5 sm:p-6">
      {coverUrl && (
        <div
          className={`relative w-full mb-4 overflow-hidden rounded-[18px] bg-slate-100 border border-slate-900/[0.08] ${
            featured ? "h-64 sm:h-80" : "h-64 sm:h-80"
          }`}
        >
          <Image
            src={coverUrl}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            loading={featured ? "eager" : "lazy"}
            unoptimized
            className="object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
        </div>
      )}

      <div className="flex items-center justify-between text-micro mb-2">
        <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#0066cc]">
          {category || "Karya"}
        </span>
        {year && <span className="text-xs font-medium text-slate-500">{year}</span>}
      </div>

      <h3 className="text-h3 font-display text-[#0b1220] group-hover:text-[#0066cc] transition-colors">
        {title}
      </h3>

      <p className="mt-2 text-small text-slate-600 line-clamp-3 leading-relaxed">
        {description}
      </p>

      {technologies.length > 0 && (
        <div className="mt-auto pt-4 flex flex-wrap gap-1.5 border-t border-slate-900/[0.07]">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 text-[11px] font-medium text-slate-700 rounded-full bg-slate-100/90 border border-slate-900/[0.07]"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <FantasyFrame
      glow={featured}
      className={`group h-full ios-surface-solid ios-card-hover ${className}`}
    >
      {href ? (
        <Link
          href={href}
          onClick={onSelect}
          className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0066cc] rounded-[26px]"
        >
          {innerContent}
        </Link>
      ) : (
        <div onClick={onSelect} className="h-full">
          {innerContent}
        </div>
      )}
    </FantasyFrame>
  );
}
