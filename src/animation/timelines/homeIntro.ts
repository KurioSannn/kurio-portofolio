import { gsap, isReducedMotionPreferred } from "../utilities/gsap";
import { EASING } from "../presets/easing";

export interface HomeIntroOptions {
  onComplete?: () => void;
}

/**
 * Builds the cinematic GSAP reveal timeline for HomeScene.
 * Sequenced in accordance with design.md §43 and task.md Task 08:
 * Background -> Midground -> Subject -> Ornaments -> Title -> CTA -> Features.
 */
export function buildHomeIntroTimeline(
  scope: HTMLElement,
  options: HomeIntroOptions = {}
): gsap.core.Timeline {
  // If user prefers reduced motion, reveal everything immediately
  if (isReducedMotionPreferred()) {
    gsap.set(
      scope.querySelectorAll(
        '[data-layer="background"], [data-layer="midground"], [data-layer="subject"], [data-layer="particles"], [data-layer="ornament"], [data-layer="title"], [data-layer="actions"], [data-layer="features"]'
      ),
      { opacity: 1, y: 0, scale: 1, clearProps: "all" }
    );
    options.onComplete?.();
    return gsap.timeline();
  }

  const tl = gsap.timeline({
    defaults: { ease: EASING.cinematicOut },
    onComplete: options.onComplete,
  });

  // 1. Far Background Sky Reveal
  const bg = scope.querySelector('[data-layer="background"]');
  if (bg) {
    tl.fromTo(bg, { opacity: 0 }, { opacity: 1, duration: 0.8 }, 0);
  }

  // 2. Midground Mountains & Clouds Drift
  const mid = scope.querySelector('[data-layer="midground"]');
  if (mid) {
    tl.fromTo(mid, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.0 }, 0.15);
  }

  // 3. Main Subject (Hero Character / Crest) Emerges
  const subject = scope.querySelector('[data-layer="subject"]');
  if (subject) {
    tl.fromTo(
      subject,
      { opacity: 0, scale: 0.88, rotate: -3 },
      { opacity: 1, scale: 1, rotate: 0, duration: 1.2, ease: EASING.expoOut },
      0.35
    );
  }

  // 4. Stardust Particles & Ornaments Fade In
  const particles = scope.querySelector('[data-layer="particles"]');
  const ornaments = scope.querySelector('[data-layer="ornament"]');
  if (particles || ornaments) {
    tl.fromTo(
      [particles, ornaments].filter(Boolean),
      { opacity: 0 },
      { opacity: 1, duration: 0.8 },
      0.55
    );
  }

  // 5. Chapter Header & Title Narrative Reveal
  const titles = scope.querySelectorAll('[data-layer="title"]');
  if (titles.length > 0) {
    tl.fromTo(
      titles,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.85, stagger: 0.12 },
      0.7
    );
  }

  // 6. Primary & Secondary CTA Buttons Reveal
  const actions = scope.querySelectorAll('[data-layer="actions"] button');
  if (actions.length > 0) {
    tl.fromTo(
      actions,
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 },
      1.0
    );
  }

  // 7. Bottom Feature Highlights Reveal
  const features = scope.querySelectorAll('[data-layer="features"] > *');
  if (features.length > 0) {
    tl.fromTo(
      features,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 },
      1.25
    );
  }

  return tl;
}
