/**
 * Edge-only chromatic refraction adapted from rdev/liquid-glass-react (MIT).
 * The filter is applied to a separate backdrop layer, never to readable content.
 */
export function GlassOptics() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className="glass-filter-definitions">
      <defs>
        <filter id="kurio-liquid-refraction" x="-10%" y="-30%" width="120%" height="160%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.025" numOctaves="1" seed="4" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="7" xChannelSelector="R" yChannelSelector="G" result="red" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="9" xChannelSelector="R" yChannelSelector="G" result="blue" />
          <feColorMatrix in="red" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="rg" />
          <feColorMatrix in="blue" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="b" />
          <feBlend in="rg" in2="b" mode="screen" result="chromatic" />
          <feMorphology in="SourceAlpha" operator="erode" radius="3" result="center" />
          <feComposite in="SourceAlpha" in2="center" operator="out" result="rim" />
          <feComposite in="chromatic" in2="rim" operator="in" result="edge" />
          <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="edge" /></feMerge>
        </filter>
      </defs>
    </svg>
  );
}

export function GlassSheen() {
  return <span aria-hidden="true" className="liquid-glass-layer" />;
}
