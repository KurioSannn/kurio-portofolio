"use client";

import React, { useEffect } from "react";
import { FantasyFrame } from "./FantasyFrame";
import { GameButton } from "./GameButton";
import { DecorativeDivider } from "./DecorativeDivider";

export interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  category?: string;
  confirmText?: string;
  onConfirm?: () => void;
  children: React.ReactNode;
}

export function EventModal({
  isOpen,
  onClose,
  title,
  subtitle,
  category = "CHRONICLE ENTRY",
  confirmText = "Acknowledge",
  onConfirm,
  children,
}: EventModalProps) {
  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop with atmospheric blur */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#0a101c]/80 backdrop-blur-md transition-opacity duration-300"
      />

      {/* Modal Dialog Content Frame (Kenney Grand Frame Model 028) */}
      <div className="relative z-[1] w-full max-w-xl max-h-[90vh] overflow-y-auto">
        <FantasyFrame
          model="grand"
          useKenneyBorder={true}
          glow={true}
          className="bg-[#121c2e]/95 p-6 sm:p-9"
        >
          {/* Header Row */}
          <div className="flex items-start justify-between pb-3">
            <div>
              <div className="flex items-center gap-1.5 text-micro font-display text-[var(--color-accent-gold)] tracking-[0.2em] uppercase font-semibold mb-1">
                <span className="w-1.5 h-1.5 rotate-45 bg-[var(--color-accent-gold)]" />
                <span>{category}</span>
              </div>
              <h3 className="text-h2 font-display text-[var(--color-text-primary)]">
                {title}
              </h3>
              {subtitle && (
                <p className="mt-1 text-small text-[var(--color-text-secondary)]">
                  {subtitle}
                </p>
              )}
            </div>

            {/* Compact close control keeps the artwork and dialog frame in focus. */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#e6d19f]/50 bg-[#23424b] text-[var(--color-accent-gold)] hover:text-[var(--color-accent-gold-light)] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--color-accent-gold)]"
            >
              <span aria-hidden="true" className="relative z-[1] text-xl leading-none">×</span>
            </button>
          </div>

          <DecorativeDivider motif="star" size="md" useKenneyAsset={true} />

          {/* Modal Body */}
          <div className="py-2 text-body text-[var(--color-text-secondary)] leading-relaxed space-y-4">
            {children}
          </div>

          {/* Footer Action */}
          <div className="mt-6 pt-5 border-t border-[var(--color-border-subtle)] flex items-center justify-end gap-3">
            <GameButton variant="secondary" size="md" onClick={onClose}>
              Dismiss
            </GameButton>
            <GameButton
              variant="primary"
              size="md"
              onClick={onConfirm || onClose}
              rightIcon={<span>✦</span>}
            >
              {confirmText}
            </GameButton>
          </div>
        </FantasyFrame>
      </div>
    </div>
  );
}
