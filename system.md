# SYSTEM — Interactive 2D Portfolio

## 1. Project Identity

Build a premium interactive personal portfolio inspired by high-quality 2D game-event microsites.

The website must feel like an **interactive game event / visual experience**, not a conventional developer portfolio, SaaS landing page, dashboard, or generic React template.

The visual experience should prioritize:

- layered 2D illustrations
- cinematic scene transitions
- fantasy/game-inspired UI
- responsive parallax
- atmospheric effects
- subtle particles
- custom typography
- audio feedback
- strong art direction
- smooth transitions between sections
- reusable scene architecture
- excellent performance despite rich visuals

This project is **not a 3D website**.

Do not introduce Three.js, React Three Fiber, Spline, WebGL 3D scenes, or 3D models unless explicitly requested later.

Pseudo-depth should primarily be created using:

- layered 2D assets
- transforms
- perspective
- parallax
- blur
- scale
- masking
- lighting effects
- particles
- animation

---

# 2. Main Goal

Create a portfolio that feels closer to a polished game event microsite than a normal website.

The user should feel like they are entering a small interactive world.

The experience should communicate:

- identity
- personality
- technical ability
- design ability
- illustration ability
- projects
- professional journey
- skills
- creative work
- contact information

without reducing the portfolio into long sections of plain text.

Prefer visual storytelling over conventional portfolio layouts.

---

# 3. Core Technology Stack

Use the following stack unless there is a strong technical reason not to.

## Framework

- Next.js
- App Router
- React
- TypeScript

Use modern Next.js conventions.

Prefer Server Components by default.

Use Client Components only when browser APIs, state, animation, events, or interactive behavior require them.

Do not place `"use client"` at the top of large page trees unnecessarily.

---

# 4. Styling

Primary styling:

- Tailwind CSS
- CSS Modules
- CSS custom properties
- SVG

Use Tailwind primarily for:

- layout
- spacing
- typography
- responsive utilities
- simple component styling
- utility-level styling

Use CSS Modules for scene-specific art direction such as:

- complex absolute positioning
- visual layers
- masks
- decorative elements
- complex responsive composition
- pseudo-elements
- unusual transforms
- scene-specific layout logic

Avoid huge unreadable Tailwind class strings for cinematic scene positioning.

Example:

```text
HomeScene.tsx
HomeScene.module.css
```

---

# 5. UI Philosophy

The public-facing portfolio must use a custom visual language.

Avoid making the public site look like:

- shadcn demo
- SaaS dashboard
- admin panel
- Bootstrap site
- component-library showcase
- standard developer portfolio template

Headless primitives may be used internally when useful.

Preferred options:

- Base UI
- Radix primitives

Use them only for behavior/accessibility.

The visual skin should remain custom.

Examples of components that should visually feel custom:

- buttons
- cards
- tabs
- navigation
- popups
- project panels
- modals
- archive screens
- character/profile panels
- skill interfaces
- section selectors

---

# 6. Animation Stack

## GSAP

GSAP is the primary cinematic animation engine.

Use GSAP for:

- scene introductions
- scene exits
- complex timeline choreography
- layered parallax
- cinematic reveals
- scroll-controlled sequences
- image transitions
- masking transitions
- title reveals
- environmental movement
- camera-like 2D movement

Keep animation timelines organized.

Do not scatter complex GSAP logic throughout arbitrary components.

Prefer:

```text
src/animation/
├── timelines/
├── transitions/
├── presets/
└── utilities/
```

Each scene should expose clear lifecycle animation functions where appropriate.

Examples:

```text
enterHomeScene()
exitHomeScene()

enterWorksScene()
exitWorksScene()
```

---

# 7. Motion

Use Motion for React-native UI interactions.

Use Motion primarily for:

- button feedback
- hover states
- small card interaction
- dialogs
- menus
- tabs
- overlays
- layout transitions
- simple presence animation

Do not use Motion and GSAP to control the same property on the same element at the same time.

General responsibility:

```text
GSAP
→ cinematic scene animation

Motion
→ UI microinteraction
```

---

# 8. Smooth Scrolling

Lenis may be used if the final experience is scroll-driven.

Use Lenis only when it improves the experience.

If navigation becomes primarily scene-based instead of scroll-based, do not force Lenis into the application.

If using Lenis with GSAP:

- synchronize Lenis with GSAP correctly
- avoid multiple requestAnimationFrame loops
- ensure ScrollTrigger refreshes correctly
- respect reduced-motion preferences

---

# 9. 2D Rendering Strategy

The primary rendering strategy must remain:

```text
DOM
+
CSS
+
SVG
+
optimized raster assets
```

Use standard DOM layering whenever possible.

Example:

```text
Background

Cloud Back Layer

Environment Midground

Main Character

Decorative Elements

Foreground

Atmospheric Effects

HTML UI
```

Use absolute positioning and stacking contexts carefully.

Avoid unnecessary canvas usage.

---

# 10. PixiJS

PixiJS is allowed selectively.

Use:

- PixiJS
- @pixi/react

only when DOM rendering becomes inefficient or visually limiting.

Good PixiJS use cases:

- hundreds of particles
- magical dust
- fog effects
- petals
- sprite animation
- distortion
- interactive particle systems
- shader-like 2D effects
- dense environmental animation

Do not render normal text, buttons, navigation, project descriptions, or accessibility-critical content inside PixiJS.

Keep important content in HTML.

Preferred architecture:

```text
DOM Scene
│
├── background assets
├── illustration layers
│
├── Pixi canvas
│   └── environmental effects
│
└── HTML UI
```

---

# 11. Audio

Use Howler.js for audio.

Audio categories may include:

```text
audio/
├── bgm/
└── sfx/
```

Possible SFX:

- hover
- select
- scene open
- scene close
- paper flip
- sparkle
- transition
- notification

Possible BGM:

- home theme
- gallery theme
- project theme

Never autoplay loud audio before user interaction.

The user must have clear controls for:

- sound on/off
- BGM volume
- SFX volume if needed

Persist audio preference locally.

---

# 12. State Management

Use Zustand for lightweight client-side experience state.

Possible state:

```text
currentScene
selectedProject
menuOpen
audioEnabled
bgmVolume
introPlayed
loadingState
transitioning
reducedMotion
```

Do not place CMS/server data into Zustand unless there is a specific reason.

Server data should come from the backend/CMS.

---

# 13. Scene Architecture

The portfolio must be designed around reusable scenes.

Possible structure:

```text
src/scenes/
├── HomeScene/
├── ProfileScene/
├── JourneyScene/
├── WorksScene/
├── GalleryScene/
└── ContactScene/
```

Each scene may contain:

```text
Scene.tsx
Scene.module.css
animation.ts
types.ts
components/
```

Scenes should not become giant monolithic components.

Break visual elements into reusable subcomponents.

---

# 14. Core Portfolio Experience

Recommended high-level structure:

```text
INTRO / PRELOADER

↓

HOME

↓

PROFILE

↓

JOURNEY

↓

WORKS

↓

GALLERY

↓

CONTACT
```

The exact navigation does not need to be linear.

Scene-based navigation is encouraged.

Possible navigation language:

```text
Profile
Journey
Works
Gallery
Contact
```

Avoid unnecessary fantasy terminology if it hurts usability.

Game-inspired naming may be used only when users can still understand the destination.

---

# 15. Home Scene

The Home Scene should create the strongest first impression.

Potential layer structure:

```text
Sky Background

Distant Landscape

Cloud Back

Main Illustration / Character

Decorative Ornaments

Foreground Objects

Fog

Particles

Title

Primary CTA

Navigation
```

The homepage should not immediately dump large paragraphs.

Prefer:

- identity
- short descriptor
- strong illustration
- interaction prompt
- visual storytelling

---

# 16. Profile Scene

The profile should feel closer to a character/profile screen than a normal About section.

Possible tabs:

```text
Profile
Story
Capabilities
Experience
```

Possible content:

- name
- role
- short biography
- interests
- specialties
- selected achievements
- downloadable CV

Avoid percentage-based skill bars such as:

```text
React 90%
CSS 85%
```

Do not represent skills using arbitrary numeric proficiency unless the value has a meaningful basis.

---

# 17. Skills

Skills may be represented visually through:

- grouped categories
- constellation layout
- talent-tree-inspired structures
- interactive nodes
- technology clusters

Possible groups:

```text
Engineering
Design
Creative
Infrastructure
AI
Tools
```

Maintain readability.

Do not sacrifice usability merely to imitate a game UI.

---

# 18. Journey / Experience

Professional and educational history should feel like an interactive journey.

Possible presentation:

- map
- timeline
- archive
- scrapbook
- chapter list
- journey route

Timeline animations may draw paths progressively.

Each experience should support:

- title
- organization
- role
- time range
- short description
- highlights
- optional image/media

---

# 19. Works / Projects

Projects are one of the most important parts of the portfolio.

Each project should support:

```text
title
slug
short description
full description
cover
gallery
year
role
technology
category
demo URL
repository URL
featured status
presentation configuration
```

Each project should feel like opening an archive entry rather than a generic card.

Project detail pages must still have valid URLs.

Example:

```text
/works/clara
/works/manga-translator
```

This enables:

- direct sharing
- SEO
- fallback navigation
- OpenGraph metadata

---

# 20. Project Presentation Metadata

Projects may define presentation-related metadata.

Example:

```text
presentation:
  background
  foreground
  accentColor
  textColor
  ornamentStyle
  music
  transitionPreset
  animationPreset
```

Do not allow the CMS to control low-level animation parameters excessively.

Bad CMS fields:

```text
x: 141
y: -32
duration: 1.264
ease: power3.out
```

Instead expose higher-level presets:

```text
hero-left
hero-right
paper-reveal
cinematic-fade
archive-open
```

Animation implementation belongs in code.

Content selection belongs in CMS.

---

# 21. CMS

Use Payload CMS.

Payload should live in the same overall codebase where practical.

The CMS should provide:

- admin panel
- authentication
- media management
- draft support
- versions
- preview
- content modeling

The public website should never visually resemble the CMS.

---

# 22. Payload Collections

Recommended collections:

```text
Projects
Experiences
Skills
Awards
Galleries
Media
Audio
Users
```

Optional:

```text
Illustrations
Categories
Technologies
Articles
```

Avoid creating unnecessary collections.

---

# 23. Payload Globals

Recommended globals:

```text
SiteSettings
HomeScene
Profile
Navigation
Contact
SEO
```

Global content should contain site-wide configuration.

---

# 24. Media Collection

Media should support metadata such as:

```text
alt
caption
credit
width
height
mimeType
category
```

Where useful, classify assets:

```text
background
foreground
character
project
gallery
ornament
icon
texture
audio
```

Alt text should be required for meaningful public images.

---

# 25. Database

Use PostgreSQL.

Database responsibilities include:

- CMS records
- relationships
- content metadata
- publishing state
- authentication data

Do not store large media files directly in PostgreSQL.

---

# 26. Object Storage

Use Cloudflare R2 for media storage.

R2 should store:

- images
- illustrations
- project screenshots
- gallery artwork
- audio
- downloadable files where appropriate

PostgreSQL stores metadata.

R2 stores file objects.

---

# 27. Image Formats

Preferred image strategy:

## AVIF

Use where compression benefits are meaningful and compatibility is acceptable.

Good for:

- large backgrounds
- large photographic or painted assets

## WebP

Primary general-purpose raster format.

Good for:

- character illustrations
- foreground layers
- clouds
- decorative raster assets
- project artwork

## SVG

Use for:

- borders
- frames
- dividers
- icons
- ornaments
- logos
- scalable UI decoration

Avoid large PNG files where WebP/AVIF is appropriate.

PNG is acceptable when there is a specific technical reason.

---

# 28. Asset Organization

Keep assets organized by responsibility.

Example:

```text
public/
├── art/
│   ├── home/
│   ├── profile/
│   ├── journey/
│   ├── works/
│   └── contact/
│
├── ui/
│   ├── frames/
│   ├── buttons/
│   ├── ornaments/
│   └── icons/
│
├── textures/
├── effects/
├── fonts/
└── audio/
```

CMS-managed assets should live in object storage instead of the repository.

---

# 29. Asset Reuse

Do not create redundant visual assets unnecessarily.

Shared assets may include:

- cloud layers
- frames
- buttons
- particles
- ornaments
- textures
- sparkles
- dividers

Design scenes using reusable visual primitives.

The goal is high visual richness without excessive payload size.

---

# 30. Asset Licensing

Never assume an internet asset is legally reusable.

For every third-party visual asset, track:

```text
source
author
license
attribution requirement
```

Prefer:

- CC0
- permissive commercial licenses
- licensed asset packs

Do not use official Genshin Impact / HoYoverse copyrighted art, characters, logos, UI assets, or music in the final public portfolio unless usage is clearly allowed.

The portfolio may be inspired by the interaction philosophy and visual richness of game-event websites without copying protected assets.

---

# 31. Loading Strategy

The website will contain many visual assets.

Do not load everything during initial page load.

Prioritize:

```text
initial background
main illustration
logo
critical UI
critical fonts
```

Defer:

```text
project galleries
later scenes
high-resolution optional artwork
unused audio
secondary effects
```

Scene assets should load progressively.

Prefetch the next likely scene when appropriate.

---

# 32. Preloader

A preloader may be shown when initial critical assets genuinely need time to load.

The loader must communicate real progress when possible.

Avoid fake loading animations that delay an already-loaded page.

Possible visual:

```text
Loading

████████████████░░░░

82%
```

Once critical assets are available:

```text
ENTER
```

---

# 33. Performance

Visual quality is important, but performance is non-negotiable.

Targets:

- smooth animation
- minimal layout shift
- no unnecessary hydration
- no huge JS bundle for simple visual effects
- no hundreds of DOM particles when canvas would be better
- optimized images
- lazy-loaded media
- carefully controlled fonts
- minimized main-thread blocking

Prefer transforms and opacity for animation.

Avoid continuously animating expensive properties such as:

- width
- height
- top
- left
- large blur filters

unless justified.

Use:

```text
transform
opacity
```

whenever possible.

---

# 34. Responsive Design

The experience must work on:

- desktop
- laptop
- tablet
- mobile

Do not merely shrink desktop composition.

Mobile may require different art direction.

Examples:

```text
Desktop:
character on right
text on left

Mobile:
character centered
text below
different foreground crop
```

Support art-directed assets if required.

Scene positioning should use:

- percentages
- viewport units
- clamp()
- CSS variables
- container queries when useful

Avoid brittle pixel-only layouts.

---

# 35. Accessibility

Visual richness must not destroy usability.

Required:

- semantic HTML
- keyboard navigation
- meaningful alt text
- visible focus states
- screen-reader-compatible controls
- sufficient contrast
- logical heading structure

Respect:

```text
prefers-reduced-motion
```

When reduced motion is enabled:

- skip large parallax
- remove unnecessary continuous movement
- reduce timeline intensity
- preserve content visibility

The site must remain usable without animation.

---

# 36. SEO

Despite behaving like an interactive experience, the website must still be a proper website.

Implement:

- metadata
- canonical URLs
- OpenGraph metadata
- Twitter/X cards
- sitemap
- robots configuration
- structured page titles
- project-specific metadata

Project pages should be crawlable.

Important content must not exist exclusively inside canvas.

---

# 37. Audio Accessibility

Audio must always be optional.

Provide persistent controls.

Do not punish users who disable audio.

All important information must remain understandable without sound.

---

# 38. Error Handling

Visual errors must fail gracefully.

If:

- Pixi fails
- sound fails
- animation fails
- an image fails to load

the user should still be able to access the portfolio content.

Decorative systems must not become critical dependencies.

---

# 39. Content vs Presentation

Maintain strict separation.

## CMS controls:

```text
text
assets
order
theme
featured state
project metadata
scene content
animation preset selection
```

## Code controls:

```text
timeline implementation
parallax algorithm
scene transition implementation
responsive behavior
effects
performance strategy
accessibility behavior
```

Do not turn Payload CMS into a visual animation editor.

---

# 40. Code Quality

Use:

- TypeScript strict mode
- clear interfaces
- reusable components
- reusable animation helpers
- explicit naming
- feature-level organization

Avoid:

- unnecessary abstractions
- massive context providers
- massive page components
- deeply nested ternaries
- magic numbers scattered everywhere
- duplicate animation logic
- duplicate asset configuration

When magic values are intentionally art-directed, centralize them.

---

# 41. Configuration

Use environment variables for secrets.

Never expose:

- database passwords
- Payload secrets
- storage credentials
- admin secrets

to the client.

Provide:

```text
.env.example
```

with safe placeholders.

---

# 42. Admin Experience

The CMS should be optimized for the portfolio owner.

Editing a project should be straightforward.

Important fields should appear first.

Avoid forcing technical configuration on normal content editing.

Use good field descriptions.

Example:

```text
Animation Style

Choose how this project enters the scene.

Options:
- Cinematic Left
- Cinematic Right
- Paper Reveal
- Soft Fade
```

Do not expose implementation details such as GSAP easing strings.

---

# 43. Preview Workflow

Where practical, implement live preview.

Ideal editing experience:

```text
CMS Editor
          │
          │ changes
          ▼
Live Portfolio Preview
```

Editors should be able to preview:

- text
- selected assets
- color theme
- project presentation
- scene composition

before publishing.

---

# 44. Development Priorities

Build in this order.

## Phase 1 — Foundation

- Next.js architecture
- TypeScript
- styling foundation
- fonts
- scene system
- Zustand
- asset conventions

## Phase 2 — Home Scene

Build one polished scene first.

Validate:

- layering
- asset pipeline
- GSAP
- responsive strategy
- performance
- loading

Do not build all pages before proving the visual system.

## Phase 3 — Scene Navigation

Implement:

- transitions
- navigation
- scene lifecycle
- URL behavior

## Phase 4 — Core Content

Implement:

- Profile
- Journey
- Works
- Project details
- Contact

## Phase 5 — CMS

Integrate Payload.

Move appropriate content out of hardcoded files.

## Phase 6 — Media Infrastructure

Add:

- PostgreSQL
- R2
- media pipeline

## Phase 7 — Advanced Visual Effects

Only after the core works:

- PixiJS
- particles
- atmospheric effects
- richer transitions
- advanced masks

## Phase 8 — Audio

Add:

- BGM
- SFX
- audio preferences

## Phase 9 — Polish

Improve:

- accessibility
- mobile art direction
- SEO
- loading behavior
- Core Web Vitals
- error handling

---

# 45. Important Rule for Agents

Do not blindly introduce a new package whenever a problem appears.

Before installing a dependency, ask:

1. Can native React solve this?
2. Can CSS solve this?
3. Can an existing dependency solve this?
4. Is the new dependency actively maintained?
5. Does it significantly improve the project?

Avoid dependency bloat.

---

# 46. Design Rule for Agents

When implementing new UI, never default to generic component design.

Avoid automatically generating:

```text
rounded-xl
bg-white
shadow-lg
border
gradient
```

for every component.

This is not a generic AI-generated landing page.

Every major visual component should respect the project art direction.

Prefer:

- intentional shapes
- custom frames
- layered ornamentation
- visual hierarchy
- composition
- texture
- purposeful negative space

Avoid "AI slop" visual patterns.

---

# 47. Animation Rule for Agents

Animation must communicate hierarchy or atmosphere.

Do not animate everything.

Before adding an animation, identify its role:

```text
entrance
attention
feedback
transition
atmosphere
storytelling
```

If the animation has no clear role, do not add it.

---

# 48. Visual Performance Rule

Prefer a small number of high-quality visual elements over dozens of expensive effects.

Example:

Better:

```text
1 strong background
1 strong character illustration
3 depth layers
20 subtle particles
1 excellent timeline
```

than:

```text
8 shaders
400 particles
12 blur layers
constant mouse effects
5 simultaneous gradients
```

---

# 49. Inspiration Rule

The project may take inspiration from:

- game event microsites
- visual novels
- RPG menus
- character archives
- interactive storybooks
- cinematic landing experiences

Do not directly clone one specific website.

Do not copy:

- layouts pixel-for-pixel
- proprietary assets
- proprietary branding
- protected characters
- exact ornamental designs

Extract principles instead:

```text
layering
cinematic pacing
visual storytelling
interactive navigation
atmospheric animation
```

---

# 50. Definition of Done

The project is successful when visitors feel:

> "This feels like opening an interactive game event."

while still being able to easily understand:

- who the owner is
- what they do
- their work
- their experience
- their skills
- how to contact them

The final experience must combine:

```text
ART
+
ENGINEERING
+
MOTION
+
MUSIC
+
STORYTELLING
```

without sacrificing:

```text
USABILITY
+
PERFORMANCE
+
ACCESSIBILITY
+
MAINTAINABILITY
```

---

# 51. Final Engineering Principle

Treat this project as both:

1. a portfolio,
2. and a showcase of engineering capability.

The implementation itself should demonstrate:

- frontend architecture
- animation engineering
- component design
- media optimization
- CMS architecture
- database design
- object storage
- accessibility
- responsive design
- performance optimization

Do not merely make it visually impressive.

Make the underlying engineering equally impressive.

---

# FINAL DIRECTIVE

When choosing between:

```text
generic but quick
```

and:

```text
custom, intentional, maintainable
```

prefer the second option.

When choosing between:

```text
more visual effects
```

and:

```text
better art direction
```

prefer better art direction.

When choosing between:

```text
technology for novelty
```

and:

```text
technology that improves the experience
```

prefer the technology that improves the experience.

Build a portfolio that feels handcrafted, cinematic, interactive, and distinctly personal.