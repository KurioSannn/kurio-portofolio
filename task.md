# TASKS — Interactive 2D Portfolio

## Task 01 — Initialize Project Foundation

Set up the main application.

Requirements:

- Next.js App Router
- TypeScript
- Tailwind CSS
- ESLint
- strict TypeScript
- clean `src/` structure
- environment configuration
- `.env.example`

Create base folders:

```text
src/
├── app/
├── components/
├── scenes/
├── animation/
├── stores/
├── lib/
├── styles/
└── types/
```

Acceptance criteria:

- project runs successfully
- no TypeScript errors
- no ESLint errors
- base route renders correctly

---

## Task 02 — Create Global Design System

Implement design tokens from `design.md`.

Create:

- color variables
- spacing variables
- typography scale
- z-index scale
- motion duration tokens
- radius tokens
- scene layer tokens

Set up:

- global background
- text colors
- text selection
- base typography
- responsive containers

Acceptance criteria:

- global visual foundation matches `design.md`
- tokens are reusable
- no random hardcoded design values without reason

---

## Task 03 — Implement Typography

Set up primary:

- display serif
- readable sans-serif

Create reusable typography styles for:

```text
Display
H1
H2
H3
Body Large
Body
Small
Micro
```

Use responsive `clamp()` where appropriate.

Acceptance criteria:

- typography works on desktop/mobile
- no layout shift caused by font loading
- body text remains readable

---

## Task 04 — Build Reusable Fantasy UI Primitives

Create visual components:

```text
FantasyFrame
GameButton
SceneTitle
DecorativeDivider
ArchiveCard
SoundToggle
SceneOverlay
```

Use existing fantasy border assets as temporary assets when needed.

Do not build generic SaaS cards.

Acceptance criteria:

- primitives are reusable
- hover/focus/disabled states exist
- keyboard focus is visible
- UI follows portfolio visual direction

---

## Task 05 — Build Scene Architecture

Create reusable scene system.

Implement:

```text
HomeScene
ProfileScene
JourneyScene
WorksScene
GalleryScene
ContactScene
```

Each scene should have isolated:

```text
Scene.tsx
Scene.module.css
animation.ts
```

Create shared scene lifecycle model:

```text
loading
ready
active
transitioning
```

Acceptance criteria:

- scenes can mount independently
- scenes do not contain unrelated global logic
- no giant monolithic page component

---

## Task 06 — Create Zustand Experience Store

Create global client store for:

```text
currentScene
selectedProject
menuOpen
audioEnabled
bgmVolume
introPlayed
transitioning
reducedMotion
```

Persist appropriate preferences.

Do not store CMS data here.

Acceptance criteria:

- scene state works consistently
- audio preferences persist
- state logic stays minimal

---

## Task 07 — Build Home Scene Prototype

Create first polished visual scene.

Required layers:

```text
background
midground
main illustration placeholder
foreground
ornaments
particles placeholder
UI
```

Required content:

- name
- main role
- short tagline
- ENTER CTA
- navigation access

Use temporary assets if final art is not ready.

Acceptance criteria:

- composition looks intentional
- desktop works
- mobile layout is separately art-directed
- all visual layers have clear responsibility

---

## Task 08 — Add GSAP Animation System

Install and configure GSAP.

Create centralized animation utilities.

Build Home intro timeline:

```text
background reveal
midground reveal
main illustration reveal
ornament reveal
title reveal
CTA reveal
```

Create enter/exit animation structure for future scenes.

Acceptance criteria:

- GSAP animations clean themselves up
- no duplicated timeline code
- no visible layout jump
- reduced-motion fallback exists

---

## Task 09 — Implement 2D Parallax

Create lightweight parallax system.

Support:

- mouse movement desktop
- subtle scroll response where relevant
- reduced movement on smaller screens
- disabled behavior under reduced motion

Example depth:

```text
far background
2px

midground
4px

subject
7px

foreground
10px
```

Acceptance criteria:

- effect stays subtle
- no motion sickness
- animation remains smooth
- touch devices do not emulate unnecessary cursor movement

---

## Task 10 — Build Global Navigation and Scene Transitions

Create navigation for:

```text
Home
Profile
Journey
Works
Gallery
Contact
```

Implement scene transition manager.

Support:

- browser history
- direct URLs where appropriate
- temporary navigation lock during transition
- keyboard interaction
- mobile menu

Create reusable transitions:

```text
Soft Fade
Directional Reveal
Paper Reveal
```

Acceptance criteria:

- repeated clicks cannot break transitions
- back/forward navigation works
- content stays reachable without animation

---

## Task 11 — Build Profile and Skills Scene

Build Profile Scene.

Include:

- portrait / illustration
- name
- short biography
- roles
- selected highlights
- resume access

Implement Skills using:

- grouped clusters
- talent-tree-inspired layout
or
- constellation-inspired layout

Do not use skill percentages.

Acceptance criteria:

- skill labels remain readable
- profile works on mobile
- decorative interaction does not hide content

---

## Task 12 — Build Journey Scene

Create interactive professional journey.

Support entries for:

```text
education
internship
employment
organization
award
program
achievement
```

Desktop may use:

- horizontal
- diagonal
- map-like route

Mobile must use a simplified vertical layout.

Acceptance criteria:

- chronological ordering works
- journey remains understandable without animation
- CMS integration can replace temporary data later

---

## Task 13 — Build Works Scene and Project Detail

Create Works Scene with:

- featured projects
- archive cards
- project-specific themes

Create dynamic route:

```text
/works/[slug]
```

Project page sections:

```text
Hero
Overview
Problem
Solution
Role
Process
Technology
Gallery
Outcome
Links
```

Acceptance criteria:

- direct project URLs work
- browser Back works correctly
- metadata architecture is ready
- project details remain readable

---

## Task 14 — Build Gallery and Contact Scenes

### Gallery

Implement:

- artwork grid/archive
- lazy loading
- fullscreen preview
- next/previous navigation
- keyboard controls

### Contact

Implement:

- final closing message
- email
- GitHub
- LinkedIn
- other relevant links

Keep Contact visually quiet.

Acceptance criteria:

- gallery remains performant
- contact links are obvious and functional
- both work on mobile

---

## Task 15 — Integrate Payload CMS

Install and configure Payload CMS.

Create protected admin route.

Set up collections:

```text
Projects
Experiences
Skills
Awards
Gallery
Media
Audio
Users
```

Set up globals:

```text
SiteSettings
HomeScene
Profile
Navigation
Contact
SEO
```

Acceptance criteria:

- admin login works
- entries can be created/updated/deleted
- public website can read Payload data

---

## Task 16 — Add PostgreSQL and CMS Content Models

Connect Payload to PostgreSQL.

Build schemas with appropriate relationships.

Project model should support:

```text
title
slug
summary
description
cover
hero
gallery
category
year
role
technologies
links
featured
presentation
publishing status
```

Implement:

- draft support
- versions
- preview-ready configuration

Acceptance criteria:

- migrations work
- relationships work
- no required content remains hardcoded unnecessarily

---

## Task 17 — Integrate Cloudflare R2 Media Storage

Configure Cloudflare R2.

Use object storage for:

```text
backgrounds
illustrations
project screenshots
gallery images
audio
documents
```

Store metadata in CMS/database.

Media records should include:

```text
alt
caption
credit
source
license
category
```

Acceptance criteria:

- upload from CMS works
- public assets load correctly
- credentials remain server-side
- external asset licensing information can be tracked

---

## Task 18 — Add Audio and Optional PixiJS Effects

### Audio

Integrate Howler.js.

Support:

- BGM
- SFX
- sound toggle
- persistent volume preference

Never autoplay before user interaction.

### PixiJS

Add PixiJS only for effects that justify canvas rendering.

Potential effects:

- particles
- fog
- petals
- magical dust
- sprite effects

Acceptance criteria:

- website functions with audio disabled
- website functions if Pixi effects fail
- effects do not replace semantic HTML content

---

## Task 19 — Performance, Accessibility, SEO

Perform optimization pass.

### Performance

Implement:

- responsive image loading
- WebP/AVIF usage
- SVG for scalable UI
- lazy loading
- scene prefetch
- code splitting
- minimized initial payload

### Accessibility

Implement:

- semantic markup
- alt text
- keyboard navigation
- focus states
- reduced motion
- sufficient contrast

### SEO

Implement:

- metadata
- OpenGraph
- canonical URLs
- sitemap
- robots
- project metadata

Acceptance criteria:

- no severe accessibility failures
- major scenes remain usable with motion disabled
- project pages are crawlable
- no unnecessary huge initial payload

---

## Task 20 — Final Polish, QA, and Production Release

Perform full project review.

### Visual QA

Check:

- desktop composition
- tablet composition
- mobile composition
- landscape mobile
- image cropping
- typography
- transition consistency

### Functional QA

Test:

- navigation
- project routes
- CMS
- media upload
- browser Back/Forward
- audio settings
- error states
- loading states

### Performance QA

Check:

- animation FPS
- image sizes
- JS bundle
- memory leaks
- repeated GSAP mounts
- Pixi cleanup

### Browser QA

Test recent:

- Chrome
- Edge
- Firefox
- Safari
- iOS Safari
- Android Chrome

### Release

Deploy:

```text
Next.js application
Payload CMS
PostgreSQL
Cloudflare R2
```

Verify production environment variables.

Final acceptance criteria:

- portfolio works without critical console errors
- CMS can update content without source-code modification
- major animations stay smooth
- public experience works on mobile
- direct project links work
- assets are optimized
- final result matches `system.md`, `PRD.md`, and `design.md`
- website feels like an interactive 2D game-event portfolio rather than a generic developer website