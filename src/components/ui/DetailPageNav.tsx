"use client";

import React from "react";
import Link from "next/link";
import { ThemeSwitcher } from "./ThemeSwitcher";

export function DetailPageNav() {
  return (
    <div className="detail-nav-wrap">
      <nav
        aria-label="Navigasi studi kasus"
        className="flex items-center justify-between gap-3 px-4 sm:px-5 py-2.5 rounded-full ios-glass-elevated"
      >
        <Link
          href="/#works"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-accent-interactive)] hover:text-[var(--color-text-primary)] transition-colors shrink-0"
        >
          <span>←</span>
          <span className="hidden xs:inline sm:inline">Kembali ke Karya</span>
          <span className="sm:hidden">Karya</span>
        </Link>

        <Link href="/#home" aria-label="Beranda Kurio" className="shrink-0">
          <span
            className="block h-5 sm:h-6 aspect-[408/108] bg-[var(--color-text-primary)] transition-colors"
            style={{
              WebkitMask: "url(/images/kurio/logokk.webp) center / contain no-repeat",
              mask: "url(/images/kurio/logokk.webp) center / contain no-repeat",
            }}
            role="img"
            aria-label="Kurio"
          />
        </Link>

        <ThemeSwitcher />
      </nav>
    </div>
  );
}
