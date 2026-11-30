# DESIGN SYSTEM — Interactive 2D Portfolio

## 1. Design Intent

The portfolio should feel like a premium interactive 2D game-event microsite.

The visual experience should combine:

- fantasy-inspired visual language
- modern digital interface
- illustrated scenes
- cinematic composition
- subtle game-like interaction
- personal identity
- strong typography
- layered depth
- elegant motion

The design must not look like:

- generic SaaS
- dashboard UI
- bootstrap template
- default shadcn
- AI-generated landing page
- literal Genshin clone
- overly childish RPG interface

The goal is to create an original visual identity influenced by high-quality game-event web experiences.

---

# 2. Core Visual Direction

Primary aesthetic:

```text
Fantasy
+
Modern Digital
+
Illustrative
+
Elegant
+
Cinematic
```

Avoid going too far toward:

```text
Medieval UI
```

or:

```text
Cyberpunk UI
```

The preferred visual balance is:

```text
70% elegant fantasy
20% modern interface
10% experimental visual effects
```

---

# 3. Design Personality

The design should feel:

- calm
- premium
- artistic
- mysterious
- warm
- handcrafted
- expressive

It should not feel:

- noisy
- childish
- overly colorful
- cluttered
- aggressively futuristic
- excessively ornate

---

# 4. Design Inspiration Principles

Take inspiration from:

- interactive game event pages
- character archive screens
- visual novel interfaces
- fantasy books
- illustrated maps
- collectible card layouts
- museum/archive interfaces
- premium anime promotional sites

Do not copy exact:

- icons
- frames
- decorative shapes
- character layouts
- typography
- brand colors
- art assets

from existing games.

Extract principles only.

---

# 5. Core Visual Hierarchy

Every scene should visually prioritize:

```text
1. Main visual subject
2. Scene title / identity
3. Primary information
4. Navigation
5. Secondary detail
6. Decoration
```

Decoration must never compete with content.

If the eye notices the ornament before the title, the ornament is too dominant.

---

# 6. Scene Composition Model

Each major scene should be built using layered depth.

Recommended layer model:

```text
Layer 01 — Far Background
Layer 02 — Environment
Layer 03 — Midground
Layer 04 — Main Subject
Layer 05 — UI / Content
Layer 06 — Foreground
Layer 07 — Atmospheric Effects
```

Example:

```text
Sky
↓
Distant mountains
↓
Cloud layer
↓
Main character / illustration
↓
Profile panel
↓
Flowers / frame
↓
Sparkles / fog
```

Do not flatten the entire composition into a single large background image.

---

# 7. Visual Depth

Depth should come from:

- scale
- blur
- transparency
- overlapping
- parallax
- light
- shadow
- perspective
- environmental layers

Avoid fake 3D transformations unless subtle.

The portfolio should remain visually 2D.

---

# 8. Global Color Philosophy

Do not use one single flat palette for every scene.

Use:

```text
Global Brand Palette
+
Scene Accent Palette
```

The global palette maintains identity.

Scene accents provide variety.

---

# 9. Global Base Palette

Recommended base colors:

```text
Ink Navy
#111827

Midnight Blue
#182235

Deep Slate
#263246

Ivory
#F7F1E6

Warm Paper
#EDE2CE

Soft Gold
#D7B66F

Antique Gold
#A98445

Muted Silver
#B9C2CE
```

These values are initial design tokens and may be adjusted.

---

# 10. Light Theme Direction

Primary background tone:

```text
warm ivory
```

not pure white.

Preferred:

```text
#F7F1E6
```

Avoid:

```text
#FFFFFF
```

for major full-page surfaces.

Use pure white only for:

- highlights
- text contrast
- glow
- small surfaces

---

# 11. Dark Theme Direction

Dark scenes should use:

```text
blue-black
navy
charcoal-blue
```

instead of pure black.

Preferred:

```text
#101827
#121B2B
#172236
```

Avoid:

```text
#000000
```

except for overlays or shadows.

---

# 12. Accent Colors

Each major content category may use a controlled accent.

Example:

```text
Profile
Soft Gold

Journey
Muted Teal

Works
Warm Amber

Gallery
Muted Violet

Contact
Dusty Blue
```

Avoid rainbow UI.

At most one dominant accent should control each scene.

---

# 13. Color Usage Rule

Recommended ratio:

```text
70% neutral
20% secondary
10% accent
```

Accent colors should be used for:

- active states
- important icons
- selected navigation
- decorative highlights
- CTA emphasis

Do not fill the screen with accent color.

---

# 14. Typography Direction

Typography should combine:

```text
Display Serif
+
Clean Sans Serif
```

The serif creates storybook/fantasy character.

The sans maintains readability.

---

# 15. Display Typeface Role

Use display typography for:

- scene titles
- major headings
- chapter labels
- project names
- decorative numbers

Preferred characteristics:

- elegant
- slightly editorial
- readable
- not excessively medieval

Avoid fonts that look like:

```text
fantasy MMO logo
```

for body content.

---

# 16. Sans Serif Role

Use sans-serif for:

- body copy
- metadata
- navigation
- buttons
- labels
- technology tags

Preferred characteristics:

- clean
- modern
- slightly humanist
- high readability

---

# 17. Type Scale

Suggested desktop scale:

```text
Display XL
72–96 px

Display
52–64 px

H1
40–52 px

H2
30–40 px

H3
22–28 px

Body Large
18–20 px

Body
16–18 px

Small
13–14 px

Micro
11–12 px
```

Use `clamp()` for responsive scaling.

Example:

```css
font-size: clamp(3rem, 6vw, 6rem);
```

---

# 18. Typography Rule

Never use tiny fantasy text just for aesthetics.

All important content must remain readable.

Decorative typography may be stylized.

Functional typography must remain simple.

---

# 19. Line Length

Body text should generally remain within:

```text
55–75 characters
```

Avoid extremely wide paragraphs.

Use:

- columns
- panels
- progressive disclosure
- project sections

instead of giant walls of text.

---

# 20. UI Frame Language

The site should have a distinct framing system.

Frames may combine:

- thin gold lines
- subtle engraved corners
- asymmetric ornament
- transparent center
- layered inner stroke

Avoid heavy medieval frame borders around everything.

---

# 21. Frame Categories

Create three primary frame styles.

## Frame A — Primary

Used for:

- hero panels
- project archive
- profile panel

Characteristics:

- detailed corners
- stronger border
- premium appearance

---

## Frame B — Secondary

Used for:

- metadata
- side panels
- smaller cards

Characteristics:

- thin border
- subtle ornament

---

## Frame C — Minimal

Used for:

- buttons
- tags
- tabs
- small controls

Characteristics:

- simple lines
- understated

---

# 22. Kenney Assets

The existing fantasy UI border assets may be used as development placeholders or structural inspiration.

When used in final presentation:

- recolor when appropriate
- combine with custom SVG details
- avoid obvious stock-pack appearance
- maintain license metadata
- use selectively

Do not make every panel use the exact same border.

---

# 23. Border Image Strategy

Fantasy frames may use:

```css
border-image
```

when appropriate.

This allows small border assets to scale across panels.

Use this for:

- decorative project frames
- modal borders
- profile panel frames

Do not use border images on every UI element.

---

# 24. Ornament Language

Ornaments should use recurring motifs.

Possible motif system:

```text
star
diamond
crescent
leaf
constellation line
flower
arc
small crystal
```

Choose approximately:

```text
2–3 primary motifs
```

and reuse them consistently.

Do not mix unrelated decorative languages.

---

# 25. Signature Motif

The portfolio should eventually have one distinctive personal motif.

Possible direction:

```text
star + ink stroke
```

or:

```text
constellation + flower
```

or:

```text
crystal + line art
```

This motif should appear subtly across:

- dividers
- loading
- navigation
- project frames
- favicon
- scene transitions

---

# 26. Dividers

Avoid standard:

```text
<hr>
```

Instead use:

```text
──── ✦ ────
```

or custom SVG lines.

Dividers should remain subtle.

---

# 27. Buttons

Buttons should look like part of the world.

Primary CTA:

```text
[ ENTER JOURNEY ]
```

should feel custom.

Button structure may include:

- subtle frame
- inner line
- short icon
- hover highlight
- animated shine

---

# 28. Button States

Required states:

```text
default
hover
focus
pressed
disabled
loading
```

Hover should not simply:

```text
scale(1.1)
```

Preferred interaction:

```text
border glow
slight elevation
text tracking change
tiny ornament movement
```

Keep motion restrained.

---

# 29. Hover Language

Global hover behavior should feel coherent.

Recommended:

```text
100–250ms
```

for simple UI.

Examples:

- underline draws in
- icon moves 2–4px
- border brightens
- small sparkle appears
- background shifts subtly

Avoid every component zooming.

---

# 30. Cursor

Do not immediately replace the system cursor.

Default cursor is preferred for accessibility.

A subtle custom visual follower may be considered on desktop only.

If implemented:

- decorative only
- disable on touch
- respect reduced motion
- do not reduce click clarity

---

# 31. Background Composition

Backgrounds should feel illustrated rather than generic gradients.

Preferred:

```text
large painted background
+
small atmospheric layers
+
subtle CSS light
```

Instead of:

```text
gradient + blobs only
```

---

# 32. Background Quality

Main scene backgrounds should be among the highest-quality assets.

Priority custom assets:

```text
Home background
Home main illustration
Works background
Profile portrait
```

Supporting scenes may reuse global backgrounds with different overlays.

---

# 33. Foreground Elements

Foreground creates depth.

Possible elements:

- flowers
- leaves
- fabric
- clouds
- architecture fragments
- paper
- decorative frame fragments

Foreground should partially crop outside viewport.

This helps create a cinematic composition.

---

# 34. Atmospheric Layers

Atmosphere may include:

- fog
- dust
- sparkles
- floating petals
- slow cloud movement
- subtle grain
- light rays

Keep these effects low contrast.

Atmosphere should be felt, not constantly noticed.

---

# 35. Texture

Use texture to prevent sterile UI.

Possible textures:

```text
paper
fine noise
canvas
subtle grain
soft watercolor
```

Keep opacity approximately:

```text
2–8%
```

depending on texture.

Avoid obvious grunge.

---

# 36. Shadows

Avoid generic:

```css
box-shadow: 0 10px 30px rgba(...)
```

on every component.

Use shadows selectively.

Preferred:

- soft environmental shadow
- inner border shadow
- subtle depth beneath artwork
- ambient contact shadow

---

# 37. Glow

Glow should be rare.

Use for:

- active magic-like elements
- selected nodes
- interaction feedback
- small particles

Avoid glowing every text and border.

---

# 38. Glassmorphism

Use sparingly.

Do not create a generic glass dashboard.

Glass may be used for:

- temporary overlay
- audio controls
- compact navigation

Primary fantasy panels should rely on:

- texture
- border
- transparency
- shadow

instead of generic frosted glass.

---

# 39. Main Scene — Home

Home should feel spacious.

Recommended composition:

```text
LEFT / CENTER
Title / identity / CTA

RIGHT / CENTER
Main illustration

BACKGROUND
Landscape / atmosphere

FOREGROUND
Decorative layers
```

Alternative centered composition may be used if artwork demands it.

---

# 40. Home Layer Example

```text
01 sky
02 distant landscape
03 back clouds
04 character / hero artwork
05 text composition
06 frame elements
07 foreground foliage
08 particles
09 global UI
```

---

# 41. Home Main Illustration

Main illustration should be treated as hero artwork.

It should not look like:

```text
profile photo floating beside text
```

Instead compose it as part of the environment.

Consider:

- crop
- rim light
- foreground overlap
- background interaction

---

# 42. Home Animation Feeling

Home intro should feel:

```text
calm
elegant
cinematic
```

not:

```text
fast esports intro
```

Recommended total reveal:

```text
2–4 seconds
```

but allow immediate interaction where appropriate.

---

# 43. Home Entrance Sequence

Possible sequence:

```text
0.0
dark / blurred environment

0.4
background becomes visible

0.8
cloud layers drift

1.1
main illustration appears

1.5
ornaments draw in

1.8
title appears

2.2
tagline appears

2.5
CTA appears

2.8
navigation enabled
```

Do not block users unnecessarily.

---

# 44. Profile Scene Direction

Profile should resemble:

```text
character archive
+
editorial profile
```

Recommended:

```text
Portrait / Illustration
+
structured information panel
```

Possible composition:

```text
Portrait left

Name
Role
Bio
Details

Tabs below
```

or reverse depending on artwork.

---

# 45. Profile Decorative Elements

Potential:

- small constellation
- signature icon
- subtle character frame
- small timeline fragments
- skill icons

Avoid too much RPG statistics language.

---

# 46. Skills Visual System

Skills should not appear as normal tech logo cloud.

Preferred options:

```text
constellation
cluster map
node network
talent tree
```

Nodes should have:

- clear icon
- readable label
- hover/tap state

---

# 47. Skill Node Hierarchy

Example:

```text
Full Stack
│
├── Frontend
│   ├── React
│   ├── Next.js
│   └── TypeScript
│
├── Backend
│   ├── Node
│   └── PostgreSQL
│
└── Design
    ├── UI/UX
    └── Illustration
```

Do not turn skills into an unreadable massive graph.

---

# 48. Journey Scene Direction

Journey should feel:

```text
map
+
archive
+
memory
```

Possible visual elements:

- dotted route
- year markers
- stamps
- cards
- illustrated landmarks
- parchment fragments

Keep it refined.

Avoid making it look like pirate treasure map unless intentional.

---

# 49. Journey Timeline

Desktop:

```text
horizontal or diagonal narrative path
```

Mobile:

```text
vertical timeline
```

Do not force desktop path layout onto mobile.

---

# 50. Works Scene Direction

Works should feel like:

```text
archive collection
```

Featured project:

```text
large cinematic presentation
```

Secondary projects:

```text
smaller framed cards
```

---

# 51. Featured Work Composition

Possible:

```text
Project artwork
occupies 50–65%

Project information
occupies 35–50%
```

Avoid text dominating the art.

---

# 52. Project Art

Project visual material should be presented intentionally.

Do not simply paste:

```text
raw screenshot
```

inside a frame.

Consider:

- layered screenshots
- tilted UI fragments
- background treatments
- project-specific accent
- key feature callout

---

# 53. Project Card Hover

Possible interaction:

```text
card moves 4px
background image shifts
border highlights
small ornament rotates
VIEW ARCHIVE appears
```

Keep duration approximately:

```text
250–400ms
```

---

# 54. Project Detail Direction

Project pages may temporarily reduce fantasy decoration.

Reason:

```text
case study readability
```

Recommended balance:

```text
30% cinematic
70% editorial/readable
```

Hero can remain dramatic.

Long-form sections should become calmer.

---

# 55. Project Detail Hero

Hero may include:

- project artwork
- title
- short description
- role
- year
- technologies
- primary link

Below hero:

```text
clean content flow
```

---

# 56. Gallery Direction

Gallery should feel like:

```text
illustration archive
```

Possible formats:

- masonry
- framed grid
- carousel
- art wall

Avoid overly complex transitions for every image.

The artwork itself should dominate.

---

# 57. Gallery Lightbox

Fullscreen image preview should include:

- image
- title
- description
- optional tools/date
- close button
- previous/next

Navigation must work using keyboard.

---

# 58. Contact Scene Direction

Contact should feel like:

```text
quiet ending
```

Not another high-density section.

Recommended mood:

```text
night sky
paper
soft lights
letter
```

Possible CTA:

```text
Send a Message
```

or:

```text
Let's Create Something
```

---

# 59. Contact Composition

Use large negative space.

Example:

```text
small illustration
+
short closing statement
+
professional links
```

Do not overload the final scene.

---

# 60. Navigation Visual Design

Navigation should support immersion without becoming confusing.

Possible forms:

```text
top minimal nav
bottom scene selector
side chapter menu
```

Recommended desktop:

```text
compact top or bottom navigation
```

Recommended mobile:

```text
menu button
+
fullscreen menu overlay
```

---

# 61. Navigation Active State

Use:

- ornament
- underline
- small glow
- filled indicator

Do not rely only on color.

---

# 62. Navigation Transition

When switching scene:

```text
active indicator moves
current content exits
environment transitions
next content enters
```

Navigation itself should remain stable unless intentionally hidden.

---

# 63. Scene Transition Language

Define a small number of transition families.

Recommended:

```text
Soft Fade
Directional Reveal
Paper Reveal
Cloud Wipe
Light Sweep
```

Do not create unique unrelated transition for every section.

Consistency is important.

---

# 64. Transition A — Soft Fade

Used for:

- calm scene changes
- project content
- overlays

Behavior:

```text
opacity
small scale
small blur
```

---

# 65. Transition B — Directional Reveal

Used for:

- Profile
- Works
- Journey

Behavior:

```text
foreground movement
content slide
mask reveal
```

---

# 66. Transition C — Paper Reveal

Used for:

- archive
- project detail
- journey cards

Behavior:

```text
mask or clip reveal
slight paper motion
```

---

# 67. Transition D — Cloud Wipe

Optional signature transition.

Cloud or mist moves across viewport.

Use rarely.

Good for:

```text
Home → Profile
```

or major scene changes.

---

# 68. Motion Curves

Prefer:

```text
smooth
slightly weighted
not bouncy by default
```

Avoid overusing spring/bounce.

Suggested GSAP eases:

```text
power2.out
power3.out
expo.out
power2.inOut
```

Use stronger easing only for cinematic moments.

---

# 69. Motion Duration

Typical:

```text
Button
0.15–0.25s

Card
0.25–0.4s

Panel
0.4–0.7s

Scene element
0.6–1.2s

Major scene
1.0–2.0s
```

Avoid overly long transitions.

---

# 70. Parallax

Use layered parallax carefully.

Example mouse movement:

```text
Far background
2px

Midground
5px

Character
7px

Foreground
12px
```

Keep movement subtle.

Do not cause motion sickness.

---

# 71. Scroll Parallax

If used:

```text
background
moves slower

foreground
moves faster
```

Avoid extreme scroll hijacking.

---

# 72. Continuous Animation

Allowed:

- slow clouds
- small particles
- subtle floating ornament
- breathing light

Avoid:

- all cards moving constantly
- constant title motion
- intense looping transitions

Continuous movement should mostly exist in environmental layers.

---

# 73. Particles

Particles should vary by scene.

Possible:

```text
Home
sparkles / dust

Journey
small leaves

Works
tiny light fragments

Contact
stars
```

But use a shared particle engine.

---

# 74. Particle Density

Desktop:

```text
moderate
```

Mobile:

```text
reduced
```

Reduced motion:

```text
minimal or none
```

---

# 75. Audio Visual Feedback

Audio control icon should visually integrate into the UI.

Possible:

```text
♪ ON
```

or subtle icon.

Do not create giant audio player controls.

---

# 76. Loading Visual

Preloader should use the same motif system.

Possible:

```text
small constellation line
```

fills as progress increases.

Avoid generic spinner if possible.

---

# 77. Skeletons

Avoid standard gray dashboard skeletons.

For project content, prefer:

```text
soft framed placeholders
```

or immediate content with delayed imagery.

---

# 78. Empty States

If content is missing, hide the section where possible.

Admin may use normal empty states.

Public experience should avoid technical messages.

---

# 79. Modal Design

Modals should feel integrated.

Use:

- custom frame
- darkened backdrop
- subtle entrance
- clear close control

Do not make modal 95% screen width unless required.

Project details should preferably use dedicated routes rather than giant modal content.

---

# 80. Icons

Use one consistent icon language.

Possible:

- thin line icons
- slightly rounded geometry
- custom SVG accents

Avoid mixing:

```text
Lucide
Font Awesome
emoji
random fantasy PNG
```

inside the same visual system.

---

# 81. Logo

The portfolio should eventually have a simple personal mark.

Potential:

```text
CF monogram
+
signature motif
```

Logo should work in:

```text
full mark
icon
favicon
```

---

# 82. Desktop Layout Grid

Use flexible composition rather than rigid card grid.

Base layout:

```text
12-column grid
```

with scenes allowed to break the grid for artwork.

Content should still align to invisible shared axes.

---

# 83. Desktop Safe Area

Recommended content safe area:

```text
max-width: 1440–1600px
```

Large artwork may extend beyond.

Text should not touch viewport edges.

---

# 84. Mobile Design Philosophy

Mobile is not:

```text
desktop × 0.5
```

Mobile gets its own composition.

Potential simplifications:

- fewer layers
- fewer particles
- tighter text
- simpler navigation
- different image crops
- reduced parallax

---

# 85. Mobile Hero

Possible layout:

```text
Background

Main illustration
centered

Title
below or overlay

CTA

Menu
```

Avoid character being too small.

---

# 86. Mobile Typography

Suggested:

```text
Display
40–52px

H1
32–40px

H2
26–32px

Body
15–17px
```

Use `clamp()`.

---

# 87. Breakpoints

Use standard responsive breakpoints as baseline.

Suggested conceptual states:

```text
Mobile
< 640

Tablet
640–1024

Desktop
> 1024

Large Desktop
> 1440
```

Composition changes should be based on actual visual needs.

---

# 88. Landscape Mobile

Because cinematic sites may be opened in landscape, test:

```text
mobile landscape
```

Avoid UI being clipped by limited vertical height.

---

# 89. Safe Area

Support mobile safe area:

```css
env(safe-area-inset-top)
env(safe-area-inset-bottom)
```

especially for fullscreen navigation.

---

# 90. Asset Cropping

Each major image should define:

```text
desktop crop
mobile crop
```

Do not depend on automatic center cropping for important illustrations.

---

# 91. Character Art Positioning

Main character/portrait assets should provide enough transparent space for responsive positioning.

Preferred source:

```text
transparent WebP
```

with intentional crop margins.

---

# 92. Background Source Size

Background master assets should be high quality but optimized.

Suggested source target:

```text
2560px width
```

for desktop hero where needed.

Avoid unnecessary 4K+ source files unless required.

---

# 93. Raster Compression

Initial guidance:

```text
WebP quality
75–88

AVIF quality
50–70
```

Test visually.

Illustration assets may require higher quality than photographs.

---

# 94. SVG Usage

SVG should be preferred for:

- decorative borders
- lines
- icons
- logo
- small ornaments
- dividers

Complex painted art should remain raster.

---

# 95. CSS Effects

Use CSS for:

- gradients
- vignette
- glow
- light overlays
- noise
- simple geometric decorations
- masks

Do not create separate raster files for effects CSS can render efficiently.

---

# 96. Blend Modes

Allowed selectively:

```css
mix-blend-mode
background-blend-mode
```

Useful for:

- lights
- texture
- paper
- fog

Avoid unpredictable combinations that reduce readability.

---

# 97. Blur

Use blur to establish depth.

Example:

```text
foreground decoration
blur 1–3px

far background
blur 0–2px
```

Avoid huge animated blur radii.

---

# 98. Vignette

A subtle vignette may help focus composition.

Keep extremely subtle.

Do not make screens look like dark gameplay footage.

---

# 99. Grain

Optional global grain layer:

```text
fixed
pointer-events none
low opacity
```

Should not noticeably reduce image clarity.

---

# 100. Accessibility Visual Rules

Minimum requirements:

- clear focus states
- adequate contrast
- readable font sizes
- no content hidden solely by hover
- mobile tap targets large enough
- decorative assets marked appropriately

---

# 101. Focus Style

Focus styles should match aesthetic.

Example:

```text
thin gold outline
+
small outer glow
```

Do not remove browser focus without replacement.

---

# 102. Reduced Motion Design

Reduced-motion mode should preserve the same composition.

Instead of:

```text
character flies in
```

show:

```text
character immediately visible
```

Instead of:

```text
cloud wipe
```

use:

```text
short opacity transition
```

---

# 103. Content Readability Rule

Never place detailed text directly on visually busy art without support.

Use:

- gradient scrim
- panel
- dark overlay
- text shadow
- negative space

---

# 104. Scene Density

Each scene should have one clear hero idea.

Example:

```text
Home
Identity

Profile
Person

Journey
Timeline

Works
Projects

Gallery
Art

Contact
Connection
```

Avoid mixing all concepts in one scene.

---

# 105. Art Direction Consistency

Even if project scenes use different colors, maintain shared:

```text
typography
frame construction
navigation
icon language
spacing rhythm
motion language
```

This keeps the portfolio cohesive.

---

# 106. Spacing System

Base spacing tokens:

```text
4
8
12
16
24
32
48
64
96
128
```

Scene composition may use custom large spacing.

UI components should remain token-based.

---

# 107. Radius

Avoid excessive rounded rectangles.

Preferred:

```text
0–8px
```

for most fantasy panels.

Some floating modern controls may use:

```text
12–20px
```

Do not turn every surface into:

```text
rounded-3xl
```

---

# 108. UI Surface

Preferred panel surface:

```text
warm translucent dark
or
soft parchment
```

with texture.

Avoid plain:

```text
white card
```

unless the scene intentionally uses paper.

---

# 109. Tags

Technology tags should remain small and secondary.

Example:

```text
React
Next.js
PostgreSQL
```

They should not look like colorful SaaS badges.

Use:

- thin borders
- muted backgrounds
- small icons if necessary

---

# 110. Scrollbars

Default browser scrollbar is acceptable.

Custom scrollbar may be used if subtle and accessible.

Never hide scrollbar purely for aesthetics when page scroll exists.

---

# 111. Selection Color

Customize text selection to match accent.

Example:

```css
::selection {
  background: var(--accent);
  color: var(--selection-text);
}
```

---

# 112. Project-Specific Themes

Projects may define:

```text
accent
background
foreground
artwork
```

but global UI stays recognizable.

Example:

```text
CLARA
Warm Crimson

Manga Translator
Soft Blue

Game Project
Muted Violet
```

---

# 113. CMS Preview Design

Admin preview should show the actual public scene.

Do not create fake approximation inside CMS.

Use real portfolio rendering when practical.

---

# 114. Design Tokens

Recommended token groups:

```text
color
spacing
typography
radius
shadow
z-index
motion
scene
```

Example:

```css
--color-bg-dark
--color-paper
--color-gold
--color-text-primary
--color-text-muted

--space-xs
--space-sm
--space-md
--space-lg

--motion-fast
--motion-normal
--motion-scene
```

---

# 115. Z-Index System

Do not scatter random values like:

```text
9999
```

Use defined layers.

Example:

```text
background        0
environment      10
subject          20
foreground       30
scene UI         40
navigation       50
overlay          60
modal            70
debug            100
```

---

# 116. Scene Layer Tokens

Each scene should map to common depth groups.

Example:

```text
far
background
mid
subject
foreground
fx
ui
```

This helps GSAP and CSS remain predictable.

---

# 117. Design Component Library

Create reusable visual primitives.

Suggested:

```text
FantasyFrame
SceneTitle
DecorativeDivider
GameButton
ArchiveCard
CharacterPanel
SceneNavigation
SkillNode
JourneyMarker
ProjectFrame
SoundToggle
SceneOverlay
```

These should define the portfolio's visual identity.

---

# 118. Avoid Generic Component Names in Design Layer

Prefer:

```text
ArchiveCard
```

over:

```text
Card
```

when behavior and visual identity are specific.

Generic primitives may still exist internally.

---

# 119. Design Debug Mode

Optional development feature:

```text
?debug=layout
```

may show:

- grid
- scene bounds
- layer names
- asset dimensions

Useful for complex art direction.

Must not exist in normal production UI.

---

# 120. Design Review Checklist

Every major scene must pass:

## Composition

- clear focal point
- visual balance
- artwork and text do not compete
- correct negative space

## Typography

- readable
- consistent hierarchy
- correct line length

## Color

- sufficient contrast
- accent used intentionally

## Layers

- depth is visible
- foreground does not block interaction

## Motion

- purposeful
- smooth
- not distracting

## Mobile

- art direction adapted
- no accidental cropping
- readable text
- touch controls accessible

---

# 121. Anti-Patterns

Avoid:

```text
generic gradient orb background
generic glass card grid
rounded rectangle everywhere
huge neon glow
random particle overload
every element floating
every element animating
massive blur
game UI that hides functionality
tiny decorative text
fake RPG stats
huge text with no composition
stock fantasy border on every component
```

---

# 122. AI-Generated UI Prevention

Agents should not automatically produce:

```text
hero gradient
three cards
bento grid
feature section
testimonial
pricing-like cards
```

because those patterns are common landing-page defaults.

This portfolio should be composed as scenes, not template sections.

---

# 123. Asset Priority

When creating or sourcing assets, prioritize in this order:

```text
1. Home main background
2. Main character / hero illustration
3. Home foreground
4. Signature ornament
5. Profile artwork
6. Works visual system
7. Project covers
8. Journey decorations
9. Gallery framing
10. Minor particles
```

Do not spend excessive effort on tiny icons before hero art is established.

---

# 124. Placeholder Asset Strategy

During development, placeholders are allowed.

Use:

- Kenney UI assets
- permissively licensed fantasy assets
- temporary gradients
- temporary silhouettes

But clearly label:

```text
TEMP_ASSET
```

where replacement is required.

---

# 125. Final Identity Goal

The final visual identity should communicate:

```text
developer
+
designer
+
illustrator
+
creative technologist
```

without having to state all four repeatedly.

The experience itself should demonstrate these qualities.

---

# 126. Final Design Principle

When choosing between:

```text
more decoration
```

and:

```text
better composition
```

choose composition.

When choosing between:

```text
more animation
```

and:

```text
better motion timing
```

choose timing.

When choosing between:

```text
more assets
```

and:

```text
stronger hero assets
```

choose stronger hero assets.

When choosing between:

```text
visual similarity to another game
```

and:

```text
strong personal identity
```

choose personal identity.

---

# FINAL DESIGN DIRECTIVE

The portfolio should feel like a handcrafted interactive 2D world.

The visitor should notice:

```text
the atmosphere
the artwork
the interaction
the story
```

before noticing:

```text
the framework
the component library
the implementation
```

Technology supports the experience.

Art direction defines the experience.