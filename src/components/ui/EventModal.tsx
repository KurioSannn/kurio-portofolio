"use client";

import { useEffect, useId, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { X } from "@phosphor-icons/react";
import { GameButton } from "./GameButton";

const emptySubscribe = () => () => {};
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

/** Native modal top layer supplies focus containment and makes the page inert. */
export function EventModal({
  isOpen, onClose, title, subtitle, category = "Detail",
  confirmText = "Konfirmasi", onConfirm, children,
}: EventModalProps) {
  const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  useEffect(() => {
    if (!isOpen || !isClient || !dialogRef.current) return;
    const dialog = dialogRef.current;
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      trigger?.focus({ preventScroll: true });
    };
  }, [isOpen, isClient]);

  if (!isClient || !isOpen) return null;
  return createPortal(
    <dialog
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      className="studio-dialog"
      aria-labelledby={titleId}
      aria-describedby={subtitle ? descriptionId : undefined}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="studio-dialog-panel" data-lenis-prevent="">
        <header className="studio-dialog-header">
          <div><span className="studio-eyebrow">{category}</span><h2 id={titleId}>{title}</h2>
            {subtitle && <p id={descriptionId}>{subtitle}</p>}
          </div>
          <button type="button" autoFocus onClick={onClose} aria-label="Tutup dialog" className="studio-icon-button"><X size={20} aria-hidden="true" /></button>
        </header>
        <div className="studio-dialog-content">{children}</div>
        <footer className="studio-dialog-footer">
          <GameButton variant="secondary" onClick={onClose}>Tutup</GameButton>
          <GameButton onClick={onConfirm || onClose}>{confirmText}</GameButton>
        </footer>
      </div>
    </dialog>,
    document.body
  );
}
