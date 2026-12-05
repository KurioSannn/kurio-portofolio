"use client";

/** Soft static non-blur edge atmospheric diffusion replacing heavy multi-span backdrop-blur layers. */
export function ProgressiveBlur({ position }: { position: "top" | "bottom" }) {
  return <div className={`viewport-blur viewport-blur-${position}`} aria-hidden="true" />;
}

export function ViewportAtmosphere() {
  return (
    <>
      <ProgressiveBlur position="top" />
      <ProgressiveBlur position="bottom" />
    </>
  );
}
