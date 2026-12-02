import React from "react";

export interface SceneOverlayProps {
  active?: boolean;
  variant?: "dark" | "vignette" | "atmospheric";
  onClick?: () => void;
  className?: string;
  children?: React.ReactNode;
}

export function SceneOverlay({
  active = true,
  onClick,
  className = "",
  children,
}: SceneOverlayProps) {
  if (!active) return null;

  return (
    <div
      onClick={onClick}
      className={`fixed inset-0 z-[var(--z-overlay)] bg-slate-900/20 backdrop-blur-md transition-opacity duration-300 ${className}`}
    >
      {children}
    </div>
  );
}
