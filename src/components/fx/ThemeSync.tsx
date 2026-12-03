"use client";

import { useEffect } from "react";
import { applyThemeToDocument, useExperienceStore } from "@/stores";

/**
 * Menyelaraskan atribut tema aktif ke elemen root
 * tanpa memicu hydration mismatch di Next.js.
 */
export function ThemeSync() {
  useEffect(() => {
    applyThemeToDocument(useExperienceStore.getState().theme);
  }, []);

  return null;
}
